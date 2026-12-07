// Fonction serveur Vercel : crée une session Stripe Checkout avec le montant exact du panier.
// Les prix sont recalculés ICI à partir du catalogue (le navigateur n'envoie que les ids et quantités),
// donc personne ne peut modifier le prix depuis son navigateur.
//
// À configurer dans Vercel → Settings → Environment Variables :
//   STRIPE_SECRET_KEY = sk_live_...   (ou sk_test_... pour tester)
import { PRODUCTS_BY_ID, FREE_SHIPPING_THRESHOLD, DELIVERY_PRICES, HANDOVER_CITIES, rechargeLuxeLabel } from '../src/catalog.js';

type Body = {
  numero?: string;
  items?: { id: string; qty: number }[];
  deliveryMethod?: string;
  customer?: Record<string, string>;
};

const cents = (n: number) => Math.round(n * 100);
const clip = (v: unknown, max = 450) => String(v ?? '').slice(0, max);

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return res.status(500).json({ error: 'Paiement non configuré : ajoutez STRIPE_SECRET_KEY dans Vercel.' });
  }

  let body: Body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length === 0 || items.length > 100) return res.status(400).json({ error: 'Panier vide.' });

  const deliveryMethod = body.deliveryMethod === 'main-propre' ? 'main-propre' : 'domicile';
  const c = body.customer || {};
  if (deliveryMethod === 'main-propre' && !HANDOVER_CITIES.includes(c.ville)) {
    return res.status(400).json({ error: 'Ville non disponible pour la remise en main propre.' });
  }

  const params = new URLSearchParams();
  let subtotal = 0;
  let i = 0;
  for (const it of items) {
    const p = PRODUCTS_BY_ID[it?.id];
    const qty = Math.floor(Number(it?.qty));
    if (!p || !(qty >= 1 && qty <= 99)) return res.status(400).json({ error: 'Produit invalide dans le panier.' });
    subtotal += p.price * qty;
    const size = p.tier === 'Étui' ? 'Étui' : `${p.size} ml`;
    params.append(`line_items[${i}][quantity]`, String(qty));
    params.append(`line_items[${i}][price_data][currency]`, 'eur');
    params.append(`line_items[${i}][price_data][unit_amount]`, String(cents(p.price)));
    params.append(`line_items[${i}][price_data][product_data][name]`, `${rechargeLuxeLabel(p)} — ${size}`);
    params.append(`line_items[${i}][price_data][product_data][description]`, `${p.brand} · ${p.tier} · Réf. ${p.ref}`);
    i++;
  }

  const delivery = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_PRICES[deliveryMethod];
  if (delivery > 0) {
    params.append(`line_items[${i}][quantity]`, '1');
    params.append(`line_items[${i}][price_data][currency]`, 'eur');
    params.append(`line_items[${i}][price_data][unit_amount]`, String(cents(delivery)));
    params.append(`line_items[${i}][price_data][product_data][name]`,
      deliveryMethod === 'main-propre' ? 'Livraison en main propre' : 'Livraison à domicile');
  }

  const numero = /^LP-\d{6}$/.test(body.numero || '') ? body.numero! : `LP-${Math.floor(100000 + Math.random() * 900000)}`;
  const origin = req.headers.origin || `https://${req.headers['x-forwarded-host'] || req.headers.host}`;

  params.append('mode', 'payment');
  params.append('locale', 'fr');
  params.append('client_reference_id', numero);
  if (c.email) params.append('customer_email', clip(c.email, 200));
  params.append('success_url', `${origin}/?paiement=ok&commande=${numero}`);
  params.append('cancel_url', `${origin}/?paiement=annule`);
  const meta: Record<string, string> = {
    commande: numero,
    nom: clip(c.nom), prenom: clip(c.prenom), telephone: clip(c.telephone),
    email: clip(c.email), adresse: clip(c.adresse), ville: clip(c.ville), code_postal: clip(c.codePostal),
    livraison: deliveryMethod,
  };
  for (const [k, v] of Object.entries(meta)) {
    params.append(`metadata[${k}]`, v);
    params.append(`payment_intent_data[metadata][${k}]`, v);
  }
  params.append('payment_intent_data[description]', `Commande ${numero} — ${clip(c.prenom, 60)} ${clip(c.nom, 60)}`);

  try {
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    const data: any = await r.json();
    if (!r.ok) return res.status(502).json({ error: data?.error?.message || 'Erreur Stripe.' });
    return res.status(200).json({ url: data.url, numero, total: subtotal + delivery });
  } catch {
    return res.status(502).json({ error: 'Impossible de joindre Stripe. Réessayez.' });
  }
}
