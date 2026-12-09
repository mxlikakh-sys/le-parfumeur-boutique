// Avis clients — stockés dans une base Upstash Redis (gratuite, connectée depuis Vercel → Storage).
//   GET  /api/reviews                         → avis publiés (visibles par tous)
//   POST /api/reviews  {name,rating,text,product?}  → nouvel avis, en attente de validation
//   GET  /api/reviews?admin=1   (en-tête x-admin-password)          → avis en attente + publiés
//   POST /api/reviews?admin=1   {action:'approve'|'delete', id}     → valider / supprimer
//
// Variables d'environnement (Vercel → Settings → Environment Variables) :
//   KV_REST_API_URL + KV_REST_API_TOKEN   (ajoutées automatiquement quand on connecte Upstash Redis)
//   ADMIN_PASSWORD                        (mot de passe choisi par Romain pour valider les avis)

type Review = { id: string; name: string; rating: number; text: string; product?: string; date: string };

const PENDING = 'reviews:pending';
const APPROVED = 'reviews:approved';

function redisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ''), token } : null;
}

async function redis(cmd: (string | number)[]) {
  const cfg = redisConfig();
  if (!cfg) throw new Error('NO_DB');
  const r = await fetch(cfg.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${cfg.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd),
  });
  const data: any = await r.json();
  if (!r.ok || data.error) throw new Error(data.error || 'DB_ERROR');
  return data.result;
}

async function list(key: string): Promise<Review[]> {
  const flat: string[] = (await redis(['HGETALL', key])) || [];
  const out: Review[] = [];
  for (let i = 1; i < flat.length; i += 2) {
    try { out.push(JSON.parse(flat[i])); } catch { /* ignore */ }
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  const isAdmin = String(req.query?.admin ?? '') === '1';
  let body: any = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  try {
    if (isAdmin) {
      const pass = process.env.ADMIN_PASSWORD;
      if (!pass) return res.status(500).json({ error: 'Ajoutez ADMIN_PASSWORD dans Vercel pour activer la validation des avis.' });
      if (req.headers['x-admin-password'] !== pass) return res.status(401).json({ error: 'Mot de passe incorrect.' });

      if (req.method === 'GET') {
        return res.status(200).json({ pending: await list(PENDING), approved: await list(APPROVED) });
      }
      if (req.method === 'POST') {
        const id = clean(body.id, 40);
        if (!id) return res.status(400).json({ error: 'Avis introuvable.' });
        if (body.action === 'approve') {
          const raw = await redis(['HGET', PENDING, id]);
          if (!raw) return res.status(404).json({ error: 'Avis introuvable.' });
          await redis(['HSET', APPROVED, id, raw]);
          await redis(['HDEL', PENDING, id]);
          return res.status(200).json({ ok: true });
        }
        if (body.action === 'delete') {
          await redis(['HDEL', PENDING, id]);
          await redis(['HDEL', APPROVED, id]);
          return res.status(200).json({ ok: true });
        }
        return res.status(400).json({ error: 'Action inconnue.' });
      }
      res.setHeader('Allow', 'GET, POST');
      return res.status(405).json({ error: 'Méthode non autorisée' });
    }

    if (req.method === 'GET') {
      return res.status(200).json({ reviews: await list(APPROVED) });
    }

    if (req.method === 'POST') {
      if (body.website) return res.status(200).json({ ok: true }); // piège à robots (champ caché)
      const name = clean(body.name, 40);
      const text = clean(body.text, 600);
      const product = clean(body.product, 80);
      const rating = Math.round(Number(body.rating));
      if (name.length < 2) return res.status(400).json({ error: 'Indiquez votre prénom.' });
      if (!(rating >= 1 && rating <= 5)) return res.status(400).json({ error: 'Choisissez une note de 1 à 5 étoiles.' });
      if (text.length < 10) return res.status(400).json({ error: 'Votre avis doit faire au moins 10 caractères.' });
      const count = Number(await redis(['HLEN', PENDING])) || 0;
      if (count >= 200) return res.status(429).json({ error: 'Trop d’avis en attente, réessayez plus tard.' });
      const review: Review = {
        id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
        name, rating, text, ...(product ? { product } : {}),
        date: new Date().toISOString(),
      };
      await redis(['HSET', PENDING, review.id, JSON.stringify(review)]);
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Méthode non autorisée' });
  } catch (e: any) {
    if (e?.message === 'NO_DB') {
      return req.method === 'GET' && !isAdmin
        ? res.status(200).json({ reviews: [], notConfigured: true })
        : res.status(503).json({ error: 'Les avis ne sont pas encore activés (base de données à connecter dans Vercel).' });
    }
    return res.status(502).json({ error: 'Erreur temporaire, réessayez dans un instant.' });
  }
}
