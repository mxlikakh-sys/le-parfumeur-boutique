import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// Avis clients : le client laisse son avis, Romain le valide (page /#admin), puis il s'affiche ici.

type Review = { id: string; name: string; rating: number; text: string; product?: string; date: string };

function Stars({ value, size = 'text-lg' }: { value: number; size?: string }) {
  return (
    <span className={`${size} leading-none tracking-[.08em]`} aria-label={`${value} sur 5`}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= value ? 'text-[#E8C96A]' : 'text-white/25'}>★</span>
      ))}
    </span>
  );
}

const fmtDate = (iso: string) => {
  try { return new Date(iso).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }); } catch { return ''; }
};

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState('');
  const [product, setProduct] = useState('');
  const [website, setWebsite] = useState(''); // champ caché anti-robots
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    fetch('/api/reviews').then(r => r.json()).then(d => setReviews(Array.isArray(d.reviews) ? d.reviews : [])).catch(() => setReviews([]));
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) return setError('Indiquez votre prénom.');
    if (!rating) return setError('Choisissez une note en cliquant sur les étoiles.');
    if (text.trim().length < 10) return setError('Votre avis doit faire au moins 10 caractères.');
    setSending(true);
    try {
      const r = await fetch('/api/reviews', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name, rating, text, product, website }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Envoi impossible, réessayez.');
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Envoi impossible, réessayez.');
    } finally { setSending(false); }
  }

  const count = reviews?.length ?? 0;
  const avg = count ? reviews!.reduce((s, r) => s + r.rating, 0) / count : 0;
  const field = 'mt-1 w-full rounded-2xl border border-[#5C4B2E] bg-[#1C1813] px-4 py-3 text-base text-white placeholder:text-white/35';

  return (
    <section id="avis" className="border-y border-[#5C4B2E] bg-[#221D17]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-sm font-bold tracking-[.28em] text-[#E8C96A]">AVIS CLIENTS</p>
        <h2 className="gold-text mt-2 font-serif-luxe text-3xl font-semibold sm:text-5xl">Ils ont trouvé leur signature.</h2>
        {count > 0 && (
          <p className="mt-3 flex items-center gap-3 text-white"><Stars value={Math.round(avg)} size="text-2xl" /><span className="text-base font-bold">{avg.toFixed(1).replace('.', ',')} / 5</span><span className="text-sm text-[var(--muted)]">· {count} avis</span></p>
        )}

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews === null && <p className="text-sm text-[var(--muted)]">Chargement des avis…</p>}
          {reviews?.map(r => (
            <figure key={r.id} className="flex flex-col rounded-[22px] border border-[#5C4B2E] bg-[#26201A] p-5">
              <Stars value={r.rating} />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-white [overflow-wrap:anywhere]">“{r.text}”</blockquote>
              <figcaption className="mt-4 border-t border-[#5C4B2E] pt-3">
                <p className="text-sm font-bold text-white">{r.name}<span className="font-normal text-[var(--muted)]"> · {fmtDate(r.date)}</span></p>
                {r.product && <p className="mt-0.5 text-sm text-[var(--muted)]">Parfum : {r.product}</p>}
              </figcaption>
            </figure>
          ))}

          <div className="rounded-[22px] border border-dashed border-[#D4AF37]/70 bg-[#26201A] p-5 sm:col-span-2 lg:col-span-1">
            {sent ? (
              <div className="flex h-full flex-col justify-center text-center">
                <p className="font-serif-luxe text-2xl font-semibold text-white">Merci pour votre avis !</p>
                <p className="mt-2 text-sm text-[var(--muted)]">Il sera publié sur la boutique après validation.</p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <p className="font-serif-luxe text-2xl font-semibold text-white">{count ? 'Laissez votre avis' : 'Soyez le premier à donner votre avis'}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">Votre note</p>
                <div className="mt-1 flex gap-1" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <button key={i} type="button" aria-label={`${i} étoile${i > 1 ? 's' : ''}`} onClick={() => setRating(i)} onMouseEnter={() => setHover(i)}
                      className={`text-3xl leading-none ${(hover || rating) >= i ? 'text-[#E8C96A]' : 'text-white/25'}`}>★</button>
                  ))}
                </div>
                <label className="mt-3 block text-sm text-[var(--muted)]">Prénom
                  <input value={name} onChange={e => setName(e.target.value)} maxLength={40} className={field} placeholder="Ex. Sarah" autoComplete="given-name" /></label>
                <label className="mt-3 block text-sm text-[var(--muted)]">Parfum acheté (facultatif)
                  <input value={product} onChange={e => setProduct(e.target.value)} maxLength={80} className={field} placeholder="Ex. Libre · 70 ml" /></label>
                <label className="mt-3 block text-sm text-[var(--muted)]">Votre avis
                  <textarea value={text} onChange={e => setText(e.target.value)} maxLength={600} rows={4} className={field} placeholder="Racontez-nous votre parfum, la livraison…" /></label>
                <input value={website} onChange={e => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                {error && <p role="alert" className="mt-3 text-sm text-[var(--danger)]">{error}</p>}
                <button type="submit" disabled={sending} className="gold-btn mt-4 w-full rounded-full px-5 py-3.5 text-sm font-bold disabled:opacity-60">{sending ? 'Envoi…' : 'Publier mon avis'}</button>
                <p className="mt-2 text-center text-xs text-[var(--muted)]">Les avis sont vérifiés avant publication.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Espace de validation pour Romain : ouvrir le site avec #admin à la fin (ex. le-parfumeur-boutique.vercel.app/#admin)
export function ReviewsAdmin() {
  const [open, setOpen] = useState(false);
  const [pass, setPass] = useState('');
  const [logged, setLogged] = useState(false);
  const [data, setData] = useState<{ pending: Review[]; approved: Review[] } | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const check = () => setOpen(window.location.hash === '#admin');
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, []);

  async function load(p = pass) {
    setError('');
    const r = await fetch('/api/reviews?admin=1', { headers: { 'x-admin-password': p } });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { setError(d.error || 'Erreur.'); setLogged(false); return; }
    setData(d); setLogged(true);
  }

  async function act(action: 'approve' | 'delete', id: string) {
    const r = await fetch('/api/reviews?admin=1', { method: 'POST', headers: { 'content-type': 'application/json', 'x-admin-password': pass }, body: JSON.stringify({ action, id }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return setError(d.error || 'Erreur.');
    load();
  }

  if (!open) return null;
  const close = () => { history.replaceState(null, '', window.location.pathname); setOpen(false); };
  const card = (r: Review, pending: boolean) => (
    <div key={r.id} className="rounded-2xl border border-[#5C4B2E] bg-[#26201A] p-4">
      <div className="flex items-center justify-between gap-2"><Stars value={r.rating} /><span className="text-xs text-[var(--muted)]">{new Date(r.date).toLocaleString('fr-FR')}</span></div>
      <p className="mt-2 text-sm text-white [overflow-wrap:anywhere]">“{r.text}”</p>
      <p className="mt-2 text-sm font-bold text-white">{r.name}{r.product ? <span className="font-normal text-[var(--muted)]"> · {r.product}</span> : null}</p>
      <div className="mt-3 flex gap-2">
        {pending && <button onClick={() => act('approve', r.id)} className="gold-btn rounded-full px-4 py-2 text-sm font-bold">Publier</button>}
        <button onClick={() => { if (window.confirm('Supprimer cet avis ?')) act('delete', r.id); }} className="rounded-full border border-[#F08A7A] px-4 py-2 text-sm font-bold text-[#F08A7A]">Supprimer</button>
      </div>
    </div>
  );

  // Affiché au-dessus de tout le site (en dehors de la page), pour que le bandeau du haut ne le recouvre pas.
  return createPortal(
    <div role="dialog" aria-label="Validation des avis" className="fixed inset-0 z-[1000] overflow-y-auto bg-black/80 p-4">
      <div className="mx-auto max-w-2xl rounded-[24px] border border-[#D4AF37]/60 bg-[#1C1813] p-5">
        <div className="flex items-center justify-between"><p className="font-serif-luxe text-2xl font-semibold text-white">Validation des avis</p><button onClick={close} className="rounded-full border border-[#5C4B2E] px-4 py-2 text-sm text-white">Fermer</button></div>
        {!logged ? (
          <form onSubmit={e => { e.preventDefault(); load(); }} className="mt-4">
            <label className="block text-sm text-[var(--muted)]">Mot de passe
              <input type="password" value={pass} onChange={e => setPass(e.target.value)} className="mt-1 w-full rounded-2xl border border-[#5C4B2E] bg-[#26201A] px-4 py-3 text-white" autoComplete="current-password" /></label>
            <button type="submit" className="gold-btn mt-3 rounded-full px-5 py-3 text-sm font-bold">Se connecter</button>
          </form>
        ) : (
          <div className="mt-4 space-y-6">
            <div><p className="text-sm font-bold tracking-[.2em] text-[#E8C96A]">EN ATTENTE ({data?.pending.length ?? 0})</p>
              <div className="mt-2 space-y-3">{data?.pending.length ? data.pending.map(r => card(r, true)) : <p className="text-sm text-[var(--muted)]">Aucun nouvel avis.</p>}</div></div>
            <div><p className="text-sm font-bold tracking-[.2em] text-[#E8C96A]">PUBLIÉS ({data?.approved.length ?? 0})</p>
              <div className="mt-2 space-y-3">{data?.approved.map(r => card(r, false))}</div></div>
          </div>
        )}
        {error && <p role="alert" className="mt-3 text-sm text-[#F08A7A]">{error}</p>}
      </div>
    </div>,
    document.body
  );
}
