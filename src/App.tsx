import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ShoppingBag, Plus, Minus, Trash2, X, ArrowRight, Sparkles, Truck, ShieldCheck, CreditCard, CheckCircle2, Check, MapPin, Phone, Mail, ChevronDown, Package, MessageCircle, Instagram, Wallet, SlidersHorizontal, Landmark, Smartphone, Clock } from 'lucide-react';
import rechargeImage from './assets/9c51e04fa8d765fd-img-u7534924030100325692-1.jpg';
import rechargeLuxeImage from './assets/9c51e04fa8d765fd-img-u7534961905179765387-1.jpg';
import etuiBeigeImage from './assets/3f1ed508508a4761-img-u7534924030100325692-2.jpg';
import etuiSaugeImage from './assets/66fe571676b9244c-img-u7534924030100325692-3.jpg';
import etuiLilasImage from './assets/40ce804e4c13adef-img-u7534924030100325692-4.jpg';
import etuiBlancImage from './assets/d9e647bd0f587de4-img-u7534924030100325692-5.jpg';
import etuiNoirImage from './assets/d3c891487fb912fb-img-u7534924030100325692-6.jpg';
import etuiBordeauxImage from './assets/b624ad0bc871fb06-img-u7534924030100325692-7.jpg';
import classicFemme70Image from './assets/641e1510ed04d582-img-u7534926500356907271-1.jpg';
import classicFemme30Image from './assets/ba0198f839e77a7a-img-u7534926500356907271-2.jpg';
import classicFemme15Image from './assets/a436284f431574c2-img-u7534926500356907271-3.jpg';
import classicHomme70Image from './assets/f9447a3e8fdb7dfe-img-u7534931310419955712-1.jpg';
import classicHomme30Image from './assets/043536d767f128d1-img-u7534931310419955712-2.jpg';
import classicHomme15Image from './assets/786769c45104852a-img-u7534931310419955712-3.jpg';
import classicMixte70Image from './assets/f9447a3e8fdb7dfe-img-u7534953411919240211-1.jpg';
import classicMixte30Image from './assets/043536d767f128d1-img-u7534953411919240211-2.jpg';
import classicMixte15Image from './assets/786769c45104852a-img-u7534953411919240211-3.jpg';
import luxeFemme15Image from './assets/f3306680de55aa0f-img-u7534933938804296533-1.jpg';
import luxeFemme30Image from './assets/854646b7ccd25308-img-u7534933938804296533-2.jpg';
import luxeFemme50Image from './assets/4b0bcf640b5c3f41-img-u7534933938804296533-3.jpg';
import luxeFemme70Image from './assets/c8f5297e58d9a2da-img-u7534933938804296533-4.jpg';
import luxeMixte50Image from './assets/c831ad3b8441902b-img-u7534936333030673594-1.jpg';
import luxeMixte30Image from './assets/cc44bee802e9c168-img-u7534936333030673594-2.jpg';
import luxeMixte15Image from './assets/6b14d839f504db68-img-u7534936333030673594-3.jpg';
import luxeMixte70Image from './assets/9bbb59e9226a1f15-img-u7534936333030673594-4.jpg';
import luxeHomme15Image from './assets/da3674400b6c96c8-img-u7534935108853254778-2.jpg';
import luxeHomme30Image from './assets/4e9b115d57903c4c-img-u7534935108853254778-3.jpg';
import luxeHomme50Image from './assets/2d29d5607d8963c3-img-u7534935108853254778-1.jpg';
import { CLASSIC_FEMME, CLASSIC_HOMME, CLASSIC_MIXTE, LUXE_30_70, LUXE_50, ALTERNATE_REFS, buildProducts, PRODUCTS, groupProducts, ALL_FAMILIES, CASE_PRODUCTS, RECHARGE_PRODUCT, RECHARGE_LUXE_PRODUCTS, RECHARGE_CLASSIQUE_PRODUCTS, isRechargeLuxe, rechargeLuxeLabel, FREE_SHIPPING_THRESHOLD, HANDOVER_CITIES, DELIVERY_PRICES, PRODUCTS_BY_ID } from './catalog';
import type { Gender, Tier, Product, CartItem, Family, Category, Luxe3070, Luxe50, DeliveryMethod } from './catalog';
import luxuryFemmeBlanc50Image from './assets/luxury-femme-blanc-50ml.jpg';
import luxuryMixteBlanc50Image from './assets/luxury-mixte-blanc-50ml.jpg';
import luxuryMixteNoir50Image from './assets/luxury-mixte-noir-50ml.jpg';
import heroCoffretImage from './assets/hero-coffret-olfazeta.jpg';
import luxeHomme70Image from './assets/7fd4f1c965a02d6f-img-u7534935108853254778-4.jpg';

const CLASSIC_FEMME_IMAGES: Record<number, string> = {
  70: classicFemme70Image,
  30: classicFemme30Image,
  15: classicFemme15Image,
};

const CLASSIC_HOMME_IMAGES: Record<number, string> = {
  70: classicHomme70Image,
  30: classicHomme30Image,
  15: classicHomme15Image,
};

const CLASSIC_MIXTE_IMAGES: Record<number, string> = {
  70: classicMixte70Image,
  30: classicMixte30Image,
  15: classicMixte15Image,
};

const LUXE_FEMME_IMAGES: Record<number, string> = {
  15: luxeFemme15Image,
  30: luxeFemme30Image,
  50: luxeFemme50Image,
  70: luxeFemme70Image,
};

// Luxury Femme : flacon blanc Olfazeta Luxury (photo envoyée par Romain) ; 15 ml = flacon blanc 15 ml.
const LUXURY_FEMME_IMAGES: Record<number, string> = {
  15: luxeMixte15Image,
  50: luxuryFemmeBlanc50Image,
};

// Luxury Mixte : flacon blanc Olfazeta Luxury seul (découpé de la photo blanc + noir).
const LUXURY_MIXTE_IMAGES: Record<number, string> = {
  15: luxeMixte15Image,
  30: luxuryMixteBlanc50Image,
  50: luxuryMixteBlanc50Image,
  70: luxuryMixteBlanc50Image,
};

// Luxury Mixte en noir (un parfum sur deux, pour varier).
const LUXURY_MIXTE_NOIR_IMAGES: Record<number, string> = {
  15: luxeHomme15Image,
  30: luxuryMixteNoir50Image,
  50: luxuryMixteNoir50Image,
  70: luxuryMixteNoir50Image,
};

const LUXE_HOMME_IMAGES: Record<number, string> = {
  15: luxeHomme15Image,
  30: luxeHomme30Image,
  50: luxeHomme50Image,
  70: luxeHomme70Image,
};

// Luxe Mixte — flacons blancs, classés par ml d'après l'étiquette :
// 15 ml -> fichier -3, 30 ml -> fichier -2, 50 ml -> fichier -1, 70 ml -> fichier -4.
const LUXE_MIXTE_IMAGES: Record<number, string> = {
  15: luxeMixte15Image,
  30: luxeMixte30Image,
  50: luxeMixte50Image,
  70: luxeMixte70Image,
};

const CASE_IMAGES: Record<string, string> = {
  'ETUI-BEIGE': etuiBeigeImage,
  'ETUI-SAUGE': etuiSaugeImage,
  'ETUI-LILAS': etuiLilasImage,
  'ETUI-BLANC': etuiBlancImage,
  'ETUI-NOIR': etuiNoirImage,
  'ETUI-BORDEAUX': etuiBordeauxImage,
};


const RECHARGE_LUXE_IMAGES: Record<Gender,string> = { Femme: rechargeLuxeImage, Homme: rechargeLuxeImage, Mixte: rechargeLuxeImage };
const RECHARGE_LUXE_GROUPS = ['Femme Classique','Homme Classique','Mixte Classique','Femme Luxe','Homme Luxe','Femme Luxury','Homme Luxury','Mixte Luxury'];
const ALL_RECHARGES = [...RECHARGE_CLASSIQUE_PRODUCTS, ...RECHARGE_LUXE_PRODUCTS];




const fmt = (n:number)=> new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n);
const fmtSize = (p:Product)=> p.tier==='Étui' ? 'Étui seul' : `${p.size} ml`;
const PHONE_DISPLAY = '06 73 49 15 85';
const EMAIL = 'romain.roussette@gmail.com';
const INSTA = 'le.parfumeur.chogan';
const CITY = 'Houilles';
const COUNTRY_CODES = [
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+32', country: 'Belgique', flag: '🇧🇪' },
  { code: '+41', country: 'Suisse', flag: '🇨🇭' },
  { code: '+49', country: 'Allemagne', flag: '🇩🇪' },
  { code: '+31', country: 'Pays-Bas', flag: '🇳🇱' },
  { code: '+39', country: 'Italie', flag: '🇮🇹' },
  { code: '+34', country: 'Espagne', flag: '🇪🇸' },
  { code: '+48', country: 'Pologne', flag: '🇵🇱' },
];
type PaymentMethod = 'Carte par Stripe';
// Paiement Stripe uniquement — Stripe Checkout dynamique.
// Le montant envoyé à Stripe est toujours le total du panier au moment de la commande.
// Clé publiable à remplacer au déploiement Vercel. Aucune clé secrète dans ce code.
const STRIPE_PUBLISHABLE_KEY = '[CLE PK_LIVE DE ROMAIN]';
const PAYMENT_METHODS: { id: PaymentMethod; label: string; provider: string }[] = [
  { id: 'Carte par Stripe', label: 'Carte par Stripe', provider: 'Carte, Apple Pay, Bancontact, Google Pay' },
];
function PaymentBadges(){
  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5" aria-label="Paiement : Carte par Stripe">
        <span className="text-sm font-bold tracking-wide text-[#B9B2A0]">Paiement :</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/50 bg-[#26201A] px-2 py-1 text-xs font-bold text-white"><CreditCard size={12}/> Carte par Stripe</span>
      </div>
      <p className="mt-1.5 text-xs text-[#8A7F62]">Stripe Checkout — le montant affiché est le total du panier.</p>
    </div>
  );
}
function PaymentOptions({ value, onChange, idPrefix }: { value: PaymentMethod; onChange: (v: PaymentMethod) => void; idPrefix: string }){
  return (
    <fieldset data-stripe-publishable-key={STRIPE_PUBLISHABLE_KEY}>
      <legend className="mb-2 text-sm font-bold text-white">Moyen de paiement</legend>
      <div className="grid grid-cols-1 gap-2" role="radiogroup" aria-label="Choisir un moyen de paiement">
        {PAYMENT_METHODS.map(m => (
          <label key={m.id} className={`flex items-start gap-2.5 rounded-xl border px-3 py-3 text-sm font-bold ${value === m.id ? 'cursor-pointer border-[#D4AF37] bg-[#26201A] text-[#E8C96A]' : 'cursor-pointer border-[#5C4B2E] text-white'}`}>
            <input type="radio" name={`paiement-${idPrefix}`} checked={value === m.id} onChange={() => onChange(m.id)} className="mt-0.5 shrink-0" />
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 [overflow-wrap:anywhere]"><CreditCard size={16}/>{m.label}</span>
              <span className="mt-0.5 block text-sm font-semibold text-[var(--muted)]">{m.provider}</span>
              <span className="mt-0.5 block text-xs font-semibold text-[var(--muted)]">Stripe Checkout dynamique — le montant du panier est envoyé automatiquement.</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
const FREE_SHIPPING_TEXT = "Livraison offerte dès 100 € d'achat - Sinon 4,50 € à domicile / 2 € en main propre - Livraison en 8 à 10 jours ouvrables via Chogan";
const HANDOVER_TEXT = "Livraison offerte dès 100 € d'achat - Sinon 4,50 € à domicile / 2 € en main propre — Houilles / Montesson / Sartrouville / Carrières-sur-Seine / Bezons / Maisons-Laffitte";
const DELIVERY_DELAY_TEXT = "Livraison en 8 à 10 jours ouvrables via Chogan";
const DELIVERY_DELAY_LONG = "Livraison en 8 à 10 jours ouvrables";


const BEST_SELLER_REFS = new Set(['001M','094M','007W','142W','055W','140M','122W','068M']);
const NOUVEAU_REFS = new Set(['133W','148W','163W','164M','145W']);
const TOP_VENTE_REFS = new Set(['019W','051W','002M','170U','111U','024W']);
function getBadges(f:Family){ const out:string[]=[]; if(BEST_SELLER_REFS.has(f.ref)) out.push('BEST-SELLER'); if(NOUVEAU_REFS.has(f.ref)) out.push('NOUVEAU'); if(TOP_VENTE_REFS.has(f.ref)) out.push('TOP VENTE'); return out; }
type NotesInfo = { description:string; notes:string[]; tete:string; coeur:string; fond:string; pourQui:string };
const NOTES: Record<string,NotesInfo> = {
  '094M':{description:"Un souffle frais et boisé, net et magnétique. La signature d’un quotidien qui a de l’allure.",notes:['Bergamote','Poivre','Ambre'],tete:'Bergamote calabraise, poivre',coeur:'Lavande, géranium, poivre rose',fond:'Ambre, cèdre, labdanum',pourQui:'Pour qui aime les parfums frais, boisés et faciles à porter tous les jours.'},
  '007W':{description:"Un bouquet lumineux et féminin, solaire sans être lourd. L’élégance qui se remarque en douceur.",notes:['Jasmin','Rose','Ylang-ylang'],tete:'Bergamote, ylang-ylang',coeur:'Jasmin sambac, rose de Damas',fond:'Musc, cèdre',pourQui:'Pour qui aime les floraux lumineux, chics et très féminins.'},
  '142W':{description:"Un sillage gourmand et joyeux, qui donne le sourire. Le parfum des belles journées.",notes:['Iris','Patchouli','Praliné'],tete:'Cassis, poire',coeur:'Iris, jasmin, fleur d’oranger',fond:'Praliné, vanille, patchouli',pourQui:'Pour qui aime les parfums gourmands, doux et positifs.'},
  '055W':{description:"Un café vanillé addictif, chaud et sensuel. Le parfum du soir qui ne passe pas inaperçu.",notes:['Café','Vanille','Fleur d’oranger'],tete:'Poivre rose, fleur d’oranger, poire',coeur:'Café, jasmin',fond:'Vanille, cèdre',pourQui:'Pour qui aime les parfums chauds, sucrés et magnétiques.'},
  '001M':{description:"Un oriental boisé qui sent la fête et la confiance. Doré, sucré, inoubliable.",notes:['Cannelle','Cuir','Ambre'],tete:'Cannelle, pamplemousse, menthe',coeur:'Cuir, rose',fond:'Ambre, bois blonds',pourQui:'Pour qui aime les parfums qui marquent, en soirée comme au quotidien.'},
  '140M':{description:"Un frais aquatique et boisé, puissant et propre. La fraîcheur qui tient toute la journée.",notes:['Menthe','Pomme verte','Vanille'],tete:'Menthe, pomme verte, citron',coeur:'Géranium, sauge, fève tonka',fond:'Vanille, cèdre, vétiver',pourQui:'Pour qui aime les parfums frais, propres et très masculins.'},
  '122W':{description:"Une lavande libre et lumineuse, moderne et élégante. La féminité qui s’affirme.",notes:['Lavande','Fleur d’oranger','Vanille'],tete:'Lavande, mandarine, cassis',coeur:'Fleur d’oranger, jasmin',fond:'Vanille, musc, cèdre',pourQui:'Pour qui aime les floraux modernes, frais et affirmés.'},
  '068M':{description:"Un fruité fumé d’exception, puissant et royal. Le parfum des grandes occasions.",notes:['Ananas','Bouleau','Vanille'],tete:'Ananas, cassis, pomme',coeur:'Bouleau, patchouli, jasmin',fond:'Vanille, musc, mousse',pourQui:'Pour qui aime les parfums puissants, raffinés et inoubliables.'},
  '133W':{description:"Un floral musqué, libre et contemporain. La nouveauté qui fait déjà parler d’elle.",notes:['Poire','Iris','Musc'],tete:'Poire, bergamote',coeur:'Iris, jasmin',fond:'Musc, ambre',pourQui:'Pour qui aime les nouveautés florales, douces et modernes.'},
  '148W':{description:"Une vanille solaire et crémeuse, comme un rayon de soleil en flacon.",notes:['Vanille','Lavande','Cacao'],tete:'Lavande, mandarine',coeur:'Vanille, gingembre',fond:'Cacao, musc',pourQui:'Pour qui aime les parfums solaires, doux et réconfortants.'},
  '163W':{description:"Une nouveauté audacieuse, florale et poudrée, pour celles qui n’ont peur de rien.",notes:['Pivoine','Iris','Musc'],tete:'Pivoine, bergamote',coeur:'Iris, rose',fond:'Musc, vanille',pourQui:'Pour qui aime les nouveautés, les floraux poudrés et le caractère.'},
  '164M':{description:"Une nouveauté boisée et fraîche, pensée pour les esprits libres.",notes:['Bergamote','Sauge','Cèdre'],tete:'Bergamote, gingembre',coeur:'Sauge, géranium',fond:'Cèdre, vétiver',pourQui:'Pour qui aime les parfums frais, boisés et contemporains.'},
  '145W':{description:"Une vanille gourmande et généreuse, douce comme une attention.",notes:['Vanille','Rhum','Fleur d’oranger'],tete:'Rhum, citron',coeur:'Fleur d’oranger, vanille',fond:'Baume, musc',pourQui:'Pour qui aime les parfums gourmands, chauds et généreux.'},
  '019W':{description:"Un floral oriental doré, glamour et joyeux.",notes:['Framboise','Jasmin','Patchouli'],tete:'Framboise, néroli',coeur:'Jasmin, fleur d’oranger',fond:'Patchouli, miel',pourQui:'Pour qui aime les parfums glamour, sucrés et lumineux.'},
  '051W':{description:"Un oriental frais et élégant, qui ne se démode jamais.",notes:['Orange','Jasmin','Vanille'],tete:'Orange, bergamote',coeur:'Jasmin, rose',fond:'Vanille, vétiver',pourQui:'Pour qui aime les classiques élégants, frais et intemporels.'},
  '002M':{description:"Un marin frais et lumineux, comme un air de vacances.",notes:['Citron','Gingembre','Cèdre'],tete:'Citron vert, bergamote',coeur:'Gingembre, muscade',fond:'Cèdre, patchouli',pourQui:'Pour qui aime les parfums frais, marins et faciles à porter.'},
  '118U':{description:"Un ambré floral cristallin, lumineux et rare.",notes:['Jasmin','Safran','Cèdre'],tete:'Jasmin, safran',coeur:'Ambre, cèdre',fond:'Résines, musc',pourQui:'Pour qui aime les parfums rares, lumineux et sophistiqués.'},
  '111U':{description:"Une cerise gourmande et sensuelle, qui fait tourner les têtes.",notes:['Cerise','Amande','Patchouli'],tete:'Cerise, amande amère',coeur:'Rose, jasmin',fond:'Patchouli, fève tonka',pourQui:'Pour qui aime les parfums gourmands, audacieux et sensuels.'},
  '024W':{description:"Un classique floral et mystérieux, qui traverse les années.",notes:['Tubéreuse','Jasmin','Vanille'],tete:'Bergamote, prune',coeur:'Tubéreuse, jasmin',fond:'Vanille, santal',pourQui:'Pour qui aime les classiques floraux, profonds et élégants.'},
};
function getNotes(f:Family): NotesInfo {
  if(NOTES[f.ref]) return NOTES[f.ref];
  const base = f.gender==='Femme'
    ? {description:`Une inspiration ${f.tier.toLowerCase()} pensée pour sublimer le quotidien, avec un sillage élégant et féminin.`,notes:['Fleurs','Musc','Vanille'],tete:'Bergamote, fleurs fraîches',coeur:'Bouquet floral, jasmin',fond:'Musc, vanille',pourQui:'Pour qui aime les parfums élégants, faciles à porter et féminins.'}
    : f.gender==='Homme'
    ? {description:`Une inspiration ${f.tier.toLowerCase()} au sillage net et masculin, pensée pour durer toute la journée.`,notes:['Bergamote','Bois','Ambre'],tete:'Bergamote, citron',coeur:'Notes boisées, épices douces',fond:'Ambre, cèdre',pourQui:'Pour qui aime les parfums nets, boisés et masculins.'}
    : {description:`Une inspiration ${f.tier.toLowerCase()} mixte, libre et contemporaine, qui se porte sans étiquette.`,notes:['Agrumes','Fleurs','Musc'],tete:'Agrumes frais, bergamote',coeur:'Fleurs, notes boisées',fond:'Musc, ambre',pourQui:'Pour qui aime les parfums mixtes, frais et sans étiquette.'};
  return base;
}
function getSimilar(f:Family): Family[] {
  const sameGenderTier = ALL_FAMILIES.filter(x=>x.ref!==f.ref && x.gender===f.gender && x.tier===f.tier);
  const sameGender = ALL_FAMILIES.filter(x=>x.ref!==f.ref && x.gender===f.gender);
  const merged = [...sameGenderTier, ...sameGender].filter((x,i,a)=>a.findIndex(y=>y.ref===x.ref)===i);
  return merged.slice(0,3);
}
const REVIEWS = [
  {name:'Léa',city:'Houilles',product:'Black Opium · 30 ml',text:'Livraison en main propre super rapide, le parfum sent trop bon ! On m’a demandé ce que je portais toute la journée.'},
  {name:'Karim',city:'Sartrouville',product:'Sauvage · 70 ml',text:'Commande simple, prix imbattable pour un 70 ml. La tenue est vraiment là, du matin au soir.'},
  {name:'Emma',city:'Montesson',product:'J’Adore · 15 ml',text:'J’ai pris le 15 ml pour tester, je suis conquise. Le flacon est superbe et l’accueil est adorable.'},
  {name:'Sofia',city:'Bezons',product:'La Vie Est Belle · 30 ml',text:'Enfin un parfum qui sent le luxe sans se ruiner. Livraison rapide, emballage soigné, je recommande.'},
  {name:'Mehdi',city:'Maisons-Laffitte',product:'One Million · 70 ml',text:'Mon classique préféré, au meilleur prix. Commande en main propre en 2 minutes, parfait.'},
];
const FAQS = [
  {q:'Comment commander ?',a:'Choisissez votre parfum et votre format (15, 30 ou 70 ml pour les Classiques, 15, 30, 50 ou 70 ml selon la référence pour le Luxe), ajoutez-le au panier, puis validez avec vos coordonnées. Vous recevez un numéro de commande.'},
  {q:'Combien de temps pour la livraison ?',a:'Livraison en 8 à 10 jours ouvrables via Chogan — comptez 8 à 10 jours ouvrables. Romain commande sur Chogan avec votre adresse, Chogan vous envoie directement en 8 à 10 jours ouvrables. Pas besoin de stock, pas de double envoi. Main propre 2 € à Houilles, Montesson, Sartrouville, Carrières-sur-Seine, Bezons ou Maisons-Laffitte. Domicile 4,50 €, gratuit dès 100 €.'},
  {q:'Comment payer ?',a:'Uniquement par Carte par Stripe — Carte, Apple Pay, Bancontact ou Google Pay. Le montant affiché sur la page de paiement Stripe est le total du panier, calculé automatiquement.'},
  {q:'Puis-je retourner un parfum ?',a:'Les parfums ouverts ne sont ni repris, ni échangés, pour des raisons d’hygiène. En cas de souci sur une commande, contactez Le ParfumeuR par e-mail.'},
];


function LogoMark({size=44}:{size?:number}){
  return (
    <span aria-hidden="true" className="relative grid shrink-0 place-items-center rounded-full border border-[#D4AF37] bg-[#26201A]" style={{width:size,height:size,boxShadow:'0 0 0 3px #000, 0 0 0 4px rgba(212,175,55,.55), 0 0 22px rgba(212,175,55,.28)'}}>
      <span className="relative flex flex-col items-center leading-none">
        <span className="block h-[3px] w-[14px] rounded-sm bg-[#D4AF37]" />
        <span className="mt-[1px] block h-[4px] w-[6px] bg-[#D4AF37]" />
        <span className="mt-[1px] grid h-[16px] w-[18px] place-items-center rounded-[3px] border-[2px] border-[#D4AF37] bg-[#26201A]"><span className="text-[7px] font-extrabold tracking-tighter text-[#D4AF37]">O</span></span>
      </span>
    </span>
  );
}

// Sans image : chaque emplacement visuel est un cadre noir et or vide,
// avec le nom du parfum. Les nouvelles photos seront ajoutées plus tard.
/* Emplacement sans image : cadre noir et or vide, avec juste le nom du parfum.
   Aucune photo, aucun flacon, aucune pastille de format. */
// Luxury Mixte : on alterne blanc / noir dans l'ordre d'affichage (1er blanc, 2e noir, 3e blanc…).
const LUXURY_MIXTE_NOIR_REFS = new Set(ALL_FAMILIES.filter(f=>f.tier==='Luxury' && f.gender==='Mixte').filter((_,i)=>i%2===1).map(f=>f.ref));

function BottleVisual({ f, refNumber, size }: { f: Family; refNumber: string; size?: number }) {
  const photo = size !== undefined
    ? (f.tier === 'Classique'
      ? (f.gender === 'Femme' ? CLASSIC_FEMME_IMAGES[size] : f.gender === 'Homme' ? CLASSIC_HOMME_IMAGES[size] : f.gender === 'Mixte' ? CLASSIC_MIXTE_IMAGES[size] : undefined)
      // Gamme Luxe : mêmes flacons que les Classiques (Femme = flacon blanc, Homme & Mixte = flacon noir).
      : f.tier === 'Luxe' && f.gender === 'Femme' ? CLASSIC_FEMME_IMAGES[size]
      : f.tier === 'Luxe' && f.gender === 'Homme' ? CLASSIC_HOMME_IMAGES[size]
      : f.tier === 'Luxe' && f.gender === 'Mixte' ? CLASSIC_MIXTE_IMAGES[size]
      // Gamme Luxury : Femme = flacon blanc Olfazeta Luxury, Homme = noir, Mixte = flacon blanc seul.
      : f.tier === 'Luxury' && f.gender === 'Femme' ? LUXURY_FEMME_IMAGES[size]
      : f.tier === 'Luxury' && f.gender === 'Homme' ? LUXE_HOMME_IMAGES[size]
      : f.tier === 'Luxury' && f.gender === 'Mixte' ? (LUXURY_MIXTE_NOIR_REFS.has(f.ref) ? LUXURY_MIXTE_NOIR_IMAGES[size] : LUXURY_MIXTE_IMAGES[size]) : undefined)
    : undefined;
  if (photo) {
    return (
      <div className="relative w-full overflow-hidden rounded-t-[20px] border-b border-[#D4AF37]/40 bg-[#26201A] [aspect-ratio:4/5]">
        <img src={photo} loading="lazy" decoding="async" alt={`${f.name} — ${size} ml`} className="h-full w-full object-cover [object-position:center_40%]" />
      </div>
    );
  }
  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden rounded-t-[20px] border-b border-[#D4AF37]/40 bg-[radial-gradient(circle_at_50%_40%,#1B1710_0%,#000000_68%)] [aspect-ratio:4/5]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[14px] border border-[#D4AF37]/50 sm:inset-4" />
      <div className="relative mx-auto flex max-w-[320px] flex-col items-center justify-center px-4 text-center">
        <span className="text-[10px] font-bold uppercase tracking-[.28em] text-[#C7B992]">N° {refNumber}</span>
        <span aria-hidden="true" className="mt-3 h-px w-10 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
        <span className="mt-3 font-serif-luxe text-[26px] font-semibold leading-tight text-white [overflow-wrap:anywhere] sm:text-[30px]">{f.name}</span>
        <span className="mt-1.5 text-xs font-bold uppercase tracking-[.18em] text-[#E8C96A] [overflow-wrap:anywhere]">{f.brand}</span>
        <span className="mt-2 text-[10px] font-bold uppercase tracking-[.22em] text-white/60">{f.tier} · {f.gender}</span>
      </div>
    </div>
  );
}

export default function App(){
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState<Category>('Tous');
  const [size,setSize]=useState<'Tous'|number>('Tous');
  const [sort,setSort]=useState<'pertinence'|'prix-asc'|'prix-desc'|'nom'>('pertinence');
  const [visible,setVisible]=useState(24);
  const [selectedSize,setSelectedSize]=useState<Record<string,number>>({});
  const [cart,setCart]=useState<CartItem[]>([]);
  const [cartOpen,setCartOpen]=useState(false);

  const [filterOpen,setFilterOpen]=useState(false);
  const [toast,setToast]=useState('');
  const [form,setForm]=useState({nom:'',prenom:'',ville:'',codePostal:'',whatsapp:'',indicatif:'+33',email:'',adresse:'',paiement:'Carte par Stripe' as PaymentMethod});
  const [phoneMenuOpen,setPhoneMenuOpen]=useState(false);
  const phoneMenuRef=useRef<HTMLDivElement|null>(null);
  const [deliveryMethod,setDeliveryMethod]=useState<DeliveryMethod>('domicile');

  const [errors,setErrors]=useState<Record<string,string>>({});
  const [saving,setSaving]=useState(false);

  const [orderResult,setOrderResult]=useState<{numero:string;total:number;subtotal:number;delivery:number;name:string;prenom:string;email:string;payment:string;deliveryMethod:DeliveryMethod;deliveryLabel:string;items:{name:string;brand:string;size:number;price:number;qty:number;tier:string}[]}|null>(null);
  const [apiError,setApiError]=useState('');
  const [savedOrders,setSavedOrders]=useState<{id:string;value:any}[]>([]);
  const [ordersLoadError,setOrdersLoadError]=useState('');

  const [detailFamily,setDetailFamily]=useState<Family|null>(null);
  const [detailSize,setDetailSize]=useState<number|undefined>(undefined);
  const [openFaq,setOpenFaq]=useState<number|null>(0);
  const selectedCountry = COUNTRY_CODES.find(c=>c.code===form.indicatif) ?? COUNTRY_CODES[0];

  useEffect(()=>{ if(toast){ const t=setTimeout(()=>setToast(''),2600); return ()=>clearTimeout(t); } },[toast]);
  useEffect(()=>{ if(!phoneMenuOpen) return; const onDown=(e:MouseEvent)=>{ if(phoneMenuRef.current && !phoneMenuRef.current.contains(e.target as Node)) setPhoneMenuOpen(false); }; const onKey=(e:KeyboardEvent)=>{ if(e.key==='Escape') setPhoneMenuOpen(false); }; document.addEventListener('mousedown',onDown); document.addEventListener('keydown',onKey); return ()=>{ document.removeEventListener('mousedown',onDown); document.removeEventListener('keydown',onKey); }; },[phoneMenuOpen]);
  useEffect(()=>{ if(deliveryMethod==='main-propre' && form.ville && !HANDOVER_CITIES.includes(form.ville)) setDeliveryMethod('domicile'); },[form.ville,deliveryMethod]);
  function changeDeliveryMethod(method:DeliveryMethod){
    setDeliveryMethod(method);
    if(method==='main-propre' && form.ville && !HANDOVER_CITIES.includes(form.ville)) setForm(prev=>({...prev,ville:''}));
  }
  function closeCart(){ setCartOpen(false); setOrderResult(null); setApiError(''); }

  function defaultVariant(f:Family){ /* Par défaut : 70 ml partout ; la gamme Luxury n'existe qu'en 15/50 ml → 50 ml. */ return f.variants.find(v=>v.size===70) ?? f.variants.find(v=>v.size===50) ?? f.variants[f.variants.length-1] ?? f.variants[0]; }
  function effectiveVariant(f:Family){
    const sel = selectedSize[f.key];
    if(sel!==undefined){ const found=f.variants.find(v=>v.size===sel); if(found) return found; }
    if(size!=='Tous'){ const found=f.variants.find(v=>v.size===size); if(found) return found; }
    return defaultVariant(f);
  }

  const filtered = useMemo(()=>{
    const q=query.trim().toLowerCase();
    let list = ALL_FAMILIES.filter(f=>{
      if(category==='Étuis') return false;
      if(category==='Classique' && f.tier!=='Classique') return false;
      if(category==='Luxe' && f.tier!=='Luxe') return false;
      if(category==='Classique Femme' && !(f.tier==='Classique' && f.gender==='Femme')) return false;
      if(category==='Classique Homme' && !(f.tier==='Classique' && f.gender==='Homme')) return false;
      if(category==='Classique Mixte' && !(f.tier==='Classique' && f.gender==='Mixte')) return false;
      if(category==='Luxe Femme' && !(f.tier==='Luxe' && f.gender==='Femme')) return false;
      if(category==='Luxe Homme' && !(f.tier==='Luxe' && f.gender==='Homme')) return false;
      if(category==='Luxe Mixte' && !(f.tier==='Luxe' && f.gender==='Mixte')) return false;
      if(category==='Luxury' && f.tier!=='Luxury') return false;
      if(category==='Luxury Femme' && !(f.tier==='Luxury' && f.gender==='Femme')) return false;
      if(category==='Luxury Homme' && !(f.tier==='Luxury' && f.gender==='Homme')) return false;
      if(category==='Luxury Mixte' && !(f.tier==='Luxury' && f.gender==='Mixte')) return false;
      if(size!=='Tous' && !f.variants.some(v=>v.size===size)) return false;
      if(q && !`${f.ref} ${f.name} ${f.brand}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if(sort==='prix-asc') list=[...list].sort((a,b)=>effectiveVariant(a).price-effectiveVariant(b).price);
    if(sort==='prix-desc') list=[...list].sort((a,b)=>effectiveVariant(b).price-effectiveVariant(a).price);
    if(sort==='nom') list=[...list].sort((a,b)=>a.name.localeCompare(b.name,'fr'));
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[query,category,size,sort,selectedSize]);

  const filteredCases = useMemo(()=>{
    const q = query.trim().toLowerCase();
    if(!q) return CASE_PRODUCTS;
    return CASE_PRODUCTS.filter(p=>`${p.ref} ${p.name} ${p.brand}`.toLowerCase().includes(q));
  },[query]);
  const filteredRechargeLuxe = useMemo(()=>{
    const q = query.trim().toLowerCase();
    if(!q) return ALL_RECHARGES;
    return ALL_RECHARGES.filter(p=>`recharge ${p.tier} ${p.ref} ${p.name} ${p.brand} ${p.group ?? ''}`.toLowerCase().includes(q));
  },[query]);
  const rechargeVisible = useMemo(()=>{
    const q = query.trim().toLowerCase();
    return false; // remplacée par une recharge Classique par parfum (voir RECHARGE_CLASSIQUE_PRODUCTS)
  },[query]);
  const displayCount = category==='Étuis' ? filteredCases.length + (rechargeVisible ? 1 : 0) + filteredRechargeLuxe.length : filtered.length;



  const count = cart.reduce((s,i)=>s+i.qty,0);
  const subtotal = cart.reduce((s,i)=>s+i.qty*i.product.price,0);
  const isFreeShipping = cart.length > 0 && subtotal >= FREE_SHIPPING_THRESHOLD;
  const delivery = cart.length ? (isFreeShipping ? 0 : (deliveryMethod==='main-propre' ? 2 : 4.5)) : 0;
  const deliveryLabel = isFreeShipping ? 'Livraison offerte' : (deliveryMethod==='main-propre' ? 'Livraison en main propre' : 'Livraison à domicile');
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const total = subtotal+delivery;
  const activeFilterCount = (query.trim() ? 1 : 0) + (category!=='Tous' ? 1 : 0) + (size!=='Tous' ? 1 : 0) + (sort!=='pertinence' ? 1 : 0);
  const resetFilters = ()=>{ setQuery(''); setCategory('Tous'); setSize('Tous'); setSort('pertinence'); setVisible(24); };

  function add(p:Product){ setCart(prev=>{ const f=prev.find(i=>i.product.id===p.id); if(f) return prev.map(i=>i.product.id===p.id?{...i,qty:i.qty+1}:i); return [...prev,{product:p,qty:1}]; }); setToast(`${rechargeLuxeLabel(p)} ajouté au panier`); }
  function changeQty(id:string,delta:number){ setCart(prev=>prev.map(i=>i.product.id===id?{...i,qty:Math.max(0,i.qty+delta)}:i).filter(i=>i.qty>0)); }
  function remove(id:string){ setCart(prev=>prev.filter(i=>i.product.id!==id)); }
  function goShop(){ document.getElementById('boutique')?.scrollIntoView({behavior:'smooth'}); }
  function goClassics(){ setCategory('Classique'); setSize('Tous'); setSort('pertinence'); goShop(); }
  function goGamme(c:Category){ setCategory(c); setSize('Tous'); setSort('pertinence'); goShop(); }

  function openDetail(f:Family){ setDetailFamily(f); setDetailSize(undefined); }

  function validate(){
    const e:Record<string,string>={};
    if(form.nom.trim().length<2) e.nom='Indiquez votre nom.';
    if(form.prenom.trim().length<2) e.prenom='Indiquez votre prénom.';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email='Indiquez un email valide.';
    if(deliveryMethod==='main-propre'){
      if(!HANDOVER_CITIES.includes(form.ville)) e.ville='Choisissez votre ville parmi les 6 villes en main propre.';
    } else if(form.ville.trim().length<2) e.ville='Indiquez votre ville.';
    if(form.whatsapp.replace(/\D/g,'').length<8) e.whatsapp='Indiquez un numéro de téléphone valide.';
    if(deliveryMethod==='domicile' && form.adresse.trim().length<8) e.adresse='Indiquez votre adresse complète.';
    if(deliveryMethod==='domicile' && form.codePostal.replace(/\D/g,'').length<4) e.codePostal='Indiquez votre code postal.';
    if(deliveryMethod==='main-propre' && form.codePostal && form.codePostal.replace(/\D/g,'').length<4) e.codePostal='Indiquez un code postal valide.';
    setErrors(e); return Object.keys(e).length===0;
  }

  async function submitOrder(){
    setApiError('');
    if(!validate() || cart.length===0) return;
    setSaving(true);
    const numero = `LP-${Math.floor(100000+Math.random()*900000)}`;
    const snapshotItems = cart.map(i=>({name:rechargeLuxeLabel(i.product),brand:i.product.brand,size:i.product.size,price:i.product.price,qty:i.qty,tier:i.product.tier}));
    const snapshot = {numero,total,subtotal,delivery,name:form.nom.trim(),prenom:form.prenom.trim(),email:form.email.trim(),payment:form.paiement,deliveryMethod,deliveryLabel,items:snapshotItems};
    const customer = {nom:form.nom.trim(),prenom:form.prenom.trim(),ville:form.ville,codePostal:form.codePostal,telephone:`${form.indicatif} ${form.whatsapp.trim()}`.trim(),email:form.email.trim(),adresse:form.adresse};
    try{
      // Le serveur (api/checkout.ts) recalcule les prix et crée la page de paiement Stripe.
      const res = await fetch('/api/checkout',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({numero,deliveryMethod,customer,items:cart.map(i=>({id:i.product.id,qty:i.qty}))})});
      const json = await res.json().catch(()=>({}));
      if(!res.ok || !json.url) throw new Error(json.error || `Erreur ${res.status}`);
      try{
        sessionStorage.setItem('lp-order',JSON.stringify(snapshot));
        sessionStorage.setItem('lp-cart',JSON.stringify(cart.map(i=>({id:i.product.id,qty:i.qty}))));
      }catch{}
      window.location.href = json.url;
    }catch(err){ setApiError(err instanceof Error?err.message:'Le paiement n’a pas pu démarrer. Réessayez.'); setSaving(false); }
  }
  // Retour depuis Stripe : ?paiement=ok (payé) ou ?paiement=annule (annulé, on remet le panier).
  useEffect(()=>{
    const params = new URLSearchParams(window.location.search);
    const status = params.get('paiement');
    if(!status) return;
    try{
      if(status==='ok'){
        const saved = sessionStorage.getItem('lp-order');
        if(saved){ setOrderResult(JSON.parse(saved)); setCartOpen(true); }
        sessionStorage.removeItem('lp-order'); sessionStorage.removeItem('lp-cart');
        setCart([]);
      } else if(status==='annule'){
        const saved = JSON.parse(sessionStorage.getItem('lp-cart') || '[]') as {id:string;qty:number}[];
        const restored = saved.map(s=>({product:PRODUCTS_BY_ID[s.id],qty:s.qty})).filter(i=>i.product);
        if(restored.length){ setCart(restored); setCartOpen(true); }
        setToast('Paiement annulé — votre panier est toujours là.');
      }
    }catch{}
    window.history.replaceState({},'',window.location.pathname);
  },[]);
  // Stripe Checkout dynamique : le total du panier (sous-total + livraison)
  // est le montant envoyé à Stripe. Clé publiable : STRIPE_PUBLISHABLE_KEY = '[CLE PK_LIVE DE ROMAIN]'.


  function renderRechargeCard(){
    const p = RECHARGE_PRODUCT;
    return (
      <article key={p.id} className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#D4AF37]/70 bg-[#26201A] shadow-[0_10px_30px_rgba(0,0,0,.55)]">
        <div className="relative w-full overflow-hidden rounded-t-[20px] border-b border-[#D4AF37]/40 bg-[#26201A] [aspect-ratio:4/5]">
          <img src={rechargeImage} loading="lazy" decoding="async" alt={p.name} className="h-full w-full object-cover [object-position:center_40%]" />
        </div>
        <div className="flex flex-1 flex-col px-3 pb-4 pt-3 text-center sm:px-4 sm:pb-5 sm:pt-4">
          <div className="flex min-h-[76px] flex-col items-center">
            <div className="flex min-h-[28px] flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-[#D4AF37]/70 bg-[#26201A] px-2.5 py-1 text-xs font-extrabold tracking-[.12em] text-[#E8C96A]">RECHARGE 15 ML</span>
            </div>
            <div className="mt-1 flex min-h-[18px] items-center justify-center" aria-hidden="true" />
            <div className="mt-2 flex min-h-[28px] flex-wrap items-center justify-center gap-1.5" aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm font-semibold leading-snug text-white [overflow-wrap:anywhere] sm:text-base">{p.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Recharge 15 ml à composer avec un étui au choix. 1 recharge 15 ml Classique 11,90€ + 1 étui 13€ ou 15€.</p>
          <div className="mt-auto pt-3">
            <p className="text-[30px] font-extrabold leading-none text-[#E8C96A] sm:text-[36px]">{fmt(p.price)}</p>
            <button type="button" onClick={()=>add(p)} className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full gold-btn px-3 py-3 text-sm font-extrabold sm:py-3.5"><Plus size={16}/> Ajouter</button>
          </div>
        </div>
      </article>
    );
  }

  function renderRechargeLuxeCard(p:Product){
    return (
      <article key={p.id} className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#D4AF37]/70 bg-[#26201A] shadow-[0_10px_30px_rgba(0,0,0,.55)]">
        <div className="relative w-full overflow-hidden rounded-t-[20px] border-b border-[#D4AF37]/40 bg-[#26201A] [aspect-ratio:4/5]">
          <img src={p.tier==='Recharge Classique' ? (p.gender==='Femme' ? CLASSIC_FEMME_IMAGES[15] : p.gender==='Homme' ? CLASSIC_HOMME_IMAGES[15] : CLASSIC_MIXTE_IMAGES[15]) : RECHARGE_LUXE_IMAGES[p.gender]} loading="lazy" decoding="async" alt={`${rechargeLuxeLabel(p)} — 15 ml`} className="h-full w-full object-cover [object-position:center_40%]" />
        </div>
        <div className="flex flex-1 flex-col px-3 pb-4 pt-3 text-center sm:px-4 sm:pb-5 sm:pt-4">
          <p className="text-sm font-bold uppercase tracking-[.12em] text-white/85">Inspiré de</p>
          <p className="mt-0.5 font-serif-luxe text-xl font-bold leading-tight text-[#E8C96A] [overflow-wrap:anywhere] sm:text-2xl">{p.name}</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[.12em] text-[var(--muted)] [overflow-wrap:anywhere]">{p.brand}</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{p.tier==='Recharge Classique' ? 'Recharge Classique' : 'Recharge Luxe'} · 15 ml</p>
          <div className="mt-auto pt-3">
            <p className="text-[30px] font-extrabold leading-none text-[#E8C96A] sm:text-[36px]">{fmt(p.price)}</p>
            <button type="button" onClick={()=>add(p)} className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full gold-btn px-3 py-3 text-sm font-extrabold sm:py-3.5"><Plus size={16}/> Ajouter</button>
          </div>
        </div>
      </article>
    );
  }
  function renderRechargeLuxeSection(){
    if(category!=='Étuis') return null;
    if(filteredRechargeLuxe.length===0) return null;
    return (
      <section aria-label="Recharges 15 ml" className="mt-10">
        <div className="rounded-[24px] border border-[#D4AF37]/70 bg-[#26201A] px-4 py-4 text-center sm:px-6 sm:py-5">
          <h2 className="font-serif-luxe text-2xl font-semibold leading-tight text-white sm:text-3xl">Tous nos parfums en 15 ml</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">Les 15 ml se commandent ici, en recharge à glisser dans un étui : Classiques 11,90 €, Luxe &amp; Luxury 17,90 €.</p>
        </div>
        {RECHARGE_LUXE_GROUPS.map(group=>{
          const items = filteredRechargeLuxe.filter(p=>p.group===group);
          if(items.length===0) return null;
          return (
            <div key={group} className="mt-8">
              <h3 className="text-lg font-extrabold uppercase tracking-[.14em] text-[#E8C96A]">{group}</h3>
              <div className="mt-4 grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-3">
                {items.map(p=>renderRechargeLuxeCard(p))}
              </div>
            </div>
          );
        })}
      </section>
    );
  }

  function renderCaseCard(p:Product){
    return (
      <article key={p.id} className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[#D4AF37]/70 bg-[#26201A] shadow-[0_10px_30px_rgba(0,0,0,.55)]">
        <div className="relative w-full overflow-hidden rounded-t-[20px] border-b border-[#D4AF37]/40 bg-[#26201A] [aspect-ratio:4/5]">
          <img src={CASE_IMAGES[p.id]} loading="lazy" decoding="async" alt={p.name} className="h-full w-full object-cover [object-position:center_40%]" />
        </div>
        <div className="flex flex-1 flex-col px-3 pb-4 pt-3 text-center sm:px-4 sm:pb-5 sm:pt-4">
          <div className="flex min-h-[76px] flex-col items-center">
            <div className="flex min-h-[28px] flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-[#D4AF37]/70 bg-[#26201A] px-2.5 py-1 text-xs font-extrabold tracking-[.12em] text-[#E8C96A]">ÉTUIS</span>
            </div>
            <div className="mt-1 flex min-h-[18px] items-center justify-center" aria-hidden="true" />
            <div className="mt-2 flex min-h-[28px] flex-wrap items-center justify-center gap-1.5" aria-hidden="true" />
          </div>
          <p className="mt-2 text-sm font-semibold leading-snug text-white [overflow-wrap:anywhere] sm:text-base">{p.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Étui seul, à combiner avec une recharge 15 ml</p>
          <div className="mt-auto pt-3">
            <p className="text-[30px] font-extrabold leading-none text-[#E8C96A] sm:text-[36px]">{fmt(p.price)}</p>
            <button type="button" onClick={()=>add(p)} className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full gold-btn px-3 py-3 text-sm font-extrabold sm:py-3.5"><Plus size={16}/> Ajouter</button>
          </div>
        </div>
      </article>
    );
  }

  function renderFamilyCard(f:Family){
    const p = effectiveVariant(f);
    const refNumber = f.ref.replace(/[WMU]/g,'');
    const badge = f.tier==='Luxe' ? `Luxe - ${f.gender}` : f.tier==='Luxury' ? `Luxury - ${f.gender}` : f.gender;
    const cardVariants = (f.variants.filter(v=>[30,50,70].includes(v.size)).length ? f.variants.filter(v=>[30,50,70].includes(v.size)) : f.variants);
    const open = ()=>openDetail(f);
    return (
      <article key={f.key} onClick={open} onKeyDown={(e)=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); open(); } }} tabIndex={0} role="button" aria-label={`Ouvrir la fiche de ${f.name}`} className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[20px] border border-[#D4AF37]/70 bg-[#26201A] shadow-[0_10px_30px_rgba(0,0,0,.55)] transition-shadow hover:border-[#E8C96A] hover:shadow-[0_18px_40px_rgba(212,175,55,.18)]">
        <BottleVisual f={f} refNumber={refNumber} size={p.size} />
        <div className="flex flex-1 flex-col px-3 pb-4 pt-3 text-center sm:px-4 sm:pb-5 sm:pt-4">
          <div className="flex min-h-[76px] flex-col items-center">
            <div className="flex min-h-[28px] flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-[#D4AF37]/70 bg-[#26201A] px-2.5 py-1 text-xs font-extrabold tracking-[.12em] text-[#E8C96A]">{badge.toUpperCase()}</span>
              <span className="font-serif-luxe text-lg font-semibold tracking-wide text-white">N° {refNumber}</span>
            </div>
            <div className="mt-1 flex min-h-[18px] items-center justify-center">{ALTERNATE_REFS[f.ref] ? <p className="text-xs font-semibold text-white/60">Aussi réf. {ALTERNATE_REFS[f.ref]}</p> : <span aria-hidden="true" />}</div>
            <div className="mt-2 flex min-h-[28px] flex-wrap items-center justify-center gap-1.5">{getBadges(f).length>0 ? getBadges(f).map(b=><span key={b} className="rounded-full border border-[#D4AF37]/70 bg-[#26201A] px-2 py-1 text-xs font-extrabold tracking-[.12em] text-[#E8C96A]">{b}</span>) : <span aria-hidden="true" />}</div>
          </div>
          <p className="mt-2 text-sm font-bold uppercase tracking-[.12em] text-white/85 sm:text-base">Inspiré de</p>
          <p className="mt-0.5 font-serif-luxe text-2xl font-bold leading-tight text-[#E8C96A] [overflow-wrap:anywhere] sm:text-3xl">{f.name}</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[.12em] text-[var(--muted)] [overflow-wrap:anywhere] sm:text-sm">{f.brand}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2" role="group" aria-label={`Choisir le format pour ${f.name}`}>
            {cardVariants.map(v=>(
              <button key={v.id} type="button" onClick={(e)=>{ e.stopPropagation(); setSelectedSize(prev=>({...prev,[f.key]:v.size})); }} aria-pressed={p.size===v.size} className={`flex min-h-[44px] min-w-[52px] items-center justify-center rounded-lg border px-2 text-sm font-extrabold sm:min-w-[56px] ${p.size===v.size?'border-[#D4AF37] bg-[#26201A] text-[#E8C96A] shadow-[inset_0_0_0_1px_rgba(212,175,55,.7)]':'border-[#D4AF37]/70 bg-[#26201A] text-white hover:bg-[#221C0F]'}`}>
                {`${v.size} ml`}
              </button>
            ))}
          </div>
          <div className="mt-auto pt-3">
            <p className="text-[30px] font-extrabold leading-none text-[#E8C96A] sm:text-[36px]">{fmt(p.price)}</p>
            <button type="button" onClick={(e)=>{ e.stopPropagation(); add(p); }} className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full gold-btn px-3 py-3 text-sm font-extrabold sm:py-3.5"><Plus size={16}/> Ajouter</button>
          </div>
        </div>
      </article>
    );
  }

  const CATEGORIES: Category[] = ['Tous','Classique Femme','Classique Homme','Classique Mixte','Luxe Femme','Luxe Homme','Luxury Femme','Luxury Homme','Luxury Mixte','Étuis'];

  return (
    <div data-safe-area-inset-root style={{boxSizing:'border-box',paddingTop:'var(--safe-area-inset-top)'}} className="min-h-screen overflow-x-clip bg-[#26201A] text-[var(--ink)]">
      {/* FINE BANDE NOIRE — LIVRAISON, AFFICHÉE UNE SEULE FOIS EN GRAND */}
      <div className="border-b border-[#D4AF37]/40 bg-[#26201A]">
        <p className="mx-auto max-w-7xl px-4 py-2 text-center text-sm font-bold tracking-wide text-[#E8C96A] [overflow-wrap:anywhere] sm:px-6">Livraison offerte dès 100 € · Main propre 2 € · Domicile 4,50 € · Livraison en 8 à 10 jours ouvrables via Chogan</p>
      </div>

      {/* HEADER */}
      <header data-safe-area-sticky-top style={{top:'var(--safe-area-inset-top)'}} className="sticky z-40 border-b border-[#5C4B2E] bg-[#1C1813]/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Le ParfumeuR — retour en haut">
            <LogoMark size={44}/>
            <span className="min-w-0 leading-none"><span className="gold-text block font-serif-luxe text-[24px] font-bold tracking-[.02em] sm:text-[28px]">Le ParfumeuR</span><span className="mt-1 block text-[9px] font-bold uppercase tracking-[.28em] text-white sm:text-[10px]">CHOGAN · OLFAZETA</span></span>
          </a>
          <nav className="hidden items-center gap-5 text-[12px] font-semibold tracking-wide lg:flex">
            <a href="#boutique" className="hover:text-[#E8C96A]">BOUTIQUE</a><button type="button" onClick={goClassics} className="font-semibold tracking-wide hover:text-[#E8C96A]">GAMME CLASSIQUE À 35 €</button><button type="button" onClick={()=>goGamme('Luxury')} className="font-semibold tracking-wide hover:text-[#E8C96A]">GAMME LUXURY</button><button type="button" onClick={()=>goGamme('Luxe')} className="font-semibold tracking-wide hover:text-[#E8C96A]">GAMME LUXE</button><a href="#commander" className="hover:text-[#E8C96A]">COMMENT COMMANDER</a><a href="#paiement" className="hover:text-[#E8C96A]">PAIEMENT &amp; LIVRAISON</a><a href="#contact" className="hover:text-[#E8C96A]">CONTACT</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={()=>setCartOpen(true)} className="gold-btn relative flex items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-bold sm:px-4" aria-label="Ouvrir le panier">
              <ShoppingBag size={18}/><span className="hidden sm:inline">Panier</span>{count>0 && <span className="absolute -right-1.5 -top-1.5 grid h-[22px] min-w-[22px] place-items-center rounded-full bg-white px-1 text-xs font-extrabold text-black">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="hero-pattern relative overflow-hidden border-b border-[#5C4B2E] bg-[#26201A]">
        {/* Photo de fond de l'accueil (coffret Olfazeta) + voile sombre pour garder le texte lisible */}
        <img src={heroCoffretImage} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_45%]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/50 to-[#1C1813]/90 sm:bg-gradient-to-r sm:from-black/85 sm:via-black/55 sm:to-black/15" />
        <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/70 bg-[#26201A] px-3 py-1.5 text-sm font-bold text-[#E8C96A]"><Sparkles size={13}/> PARFUMS INSPIRÉS · ORIGINAUX CHOGAN / OLFAZETA</span>
            <h1 className="gold-text mt-5 font-serif-luxe text-[clamp(3rem,8vw,5.4rem)] font-bold leading-[.92]">Le ParfumeuR</h1>
            <p className="mt-4 font-serif-luxe text-[clamp(1.6rem,4vw,2.5rem)] font-semibold leading-tight text-white">Parfumez-vous sans vous ruiner.</p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#B9B2A0] sm:text-lg">CHOGAN — <strong className="text-white">L’élégance peut être abordable.</strong> Des classiques à partir de <strong className="text-[#E8C96A]">11,90&nbsp;€ en 15 ml</strong> et une sélection luxe. Choisissez votre inspiration, votre format, et commandez en quelques minutes.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={goClassics} className="gold-btn inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold">Gamme classique à 35 € <ArrowRight size={16}/></button>
              <button onClick={()=>goGamme('Luxury')} className="rounded-full border border-[#D4AF37] px-5 py-3.5 text-sm font-bold text-[#E8C96A]">Gamme luxury</button>
              <button onClick={()=>goGamme('Luxe')} className="rounded-full border border-[#D4AF37] px-5 py-3.5 text-sm font-bold text-[#E8C96A]">Gamme luxe</button>
            </div>
            <div className="mt-7 grid max-w-lg grid-cols-3 divide-x divide-[#3A2F1B] border-y border-[#5C4B2E] py-4 text-center">
              <div><p className="font-serif-luxe text-2xl font-semibold text-[#E8C96A] sm:text-3xl">{ALL_FAMILIES.length}</p><p className="mt-1 text-sm uppercase tracking-widest text-[#B9B2A0]">Références</p></div>
              <div><p className="font-serif-luxe text-2xl font-semibold text-[#E8C96A] sm:text-3xl">11,90 €</p><p className="mt-1 text-sm uppercase tracking-widest text-[#B9B2A0]">Classique 15 ml</p></div>
              <div><p className="font-serif-luxe text-2xl font-semibold text-[#E8C96A] sm:text-3xl">23,50 €</p><p className="mt-1 text-sm uppercase tracking-widest text-[#B9B2A0]">Luxe dès</p></div>
            </div>
            <p className="mt-4 text-sm text-[#B9B2A0]"><MapPin className="mr-1 inline -mt-0.5 text-[#D4AF37]" size={15}/> {CITY} · <a href="tel:+33673491585" target="_blank" rel="noopener" className="font-semibold text-white underline">{PHONE_DISPLAY}</a></p>
          </div>
        </div>
      </section>

      {/* BOUTIQUE — LA GRILLE COMMENCE JUSTE APRÈS CE TITRE */}
      <section id="boutique" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-sm font-bold tracking-[.28em] text-[#E8C96A]">NOS BEST-SELLERS</p><h2 className="gold-text mt-1 font-serif-luxe text-3xl font-semibold sm:text-5xl">Trouvez votre signature.</h2></div>
          <p className="text-sm text-[var(--muted)]"><strong className="text-white">{displayCount}</strong> {category==='Étuis' ? `étui${displayCount>1?'s':''} affiché${displayCount>1?'s':''}` : <>parfum{displayCount>1?'s':''} affiché{displayCount>1?'s':''}</>}</p>
        </div>

        {/* Pastilles + Filtrer · Trier — une seule ligne horizontale qui défile */}
        <div className="no-scrollbar -mx-4 mt-5 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          <div className="flex flex-nowrap items-center gap-2" role="group" aria-label="Filtrer par catégorie">
            {CATEGORIES.map(v=>(
              <button key={v} type="button" onClick={()=>{setCategory(v);setVisible(24);}} aria-pressed={category===v} className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 text-sm font-bold ${category===v?'chip-active':'border-[#5C4B2E] bg-[#26201A] text-white'}`}>{v==='Tous'?'Tous':v}</button>
            ))}
          </div>
          <button type="button" onClick={()=>setFilterOpen(true)} className="flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF37] bg-[#26201A] px-4 text-sm font-bold text-[#E8C96A]" aria-label="Ouvrir les filtres et le tri">
            <SlidersHorizontal size={16}/> Filtrer · Trier {activeFilterCount>0 && <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-[#26201A] px-1 text-xs font-extrabold text-[#E8C96A] ring-1 ring-[#D4AF37]">{activeFilterCount}</span>}
          </button>
        </div>
        {activeFilterCount>0 && <button onClick={resetFilters} className="mt-3 text-sm font-bold text-[#E8C96A] underline">Effacer les filtres</button>}
      </section>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {category==='Étuis' ? (
          <>
            <div className="rounded-[24px] border border-[#D4AF37]/70 bg-[#26201A] px-4 py-4 text-center sm:px-6 sm:py-5">
              <h2 className="font-serif-luxe text-2xl font-semibold leading-tight text-white sm:text-3xl">Étuis &amp; Recharge à composer</h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">1 recharge 15 ml à partir de 11,90&nbsp;€ + 1 étui au choix parmi 6 modèles</p>
              <p className="mt-2 text-sm text-[#E8C96A]">Ajoutez un étui, puis votre parfum en recharge 15 ml : Classiques 11,90&nbsp;€, Luxe &amp; Luxury 17,90&nbsp;€. Le total se calcule dans le panier.</p>
            </div>
            {filteredCases.length===0 && !rechargeVisible && filteredRechargeLuxe.length===0 ? <div className="mt-6 rounded-3xl border border-dashed border-[#5C4B2E] bg-[#2E271F] py-16 text-center"><p className="font-serif-luxe text-3xl">Aucun étui trouvé.</p><p className="mt-2 text-sm text-[var(--muted)]">Essayez un autre nom ou effacez un filtre.</p><button onClick={resetFilters} className="mt-4 rounded-full border border-[#D4AF37] px-5 py-3 text-sm font-bold text-[#E8C96A]">Voir toute la boutique</button></div> :
            <><div className="mt-6 grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-3">
              {rechargeVisible && renderRechargeCard()}
              {filteredCases.map(p=>renderCaseCard(p))}
            </div>
            {renderRechargeLuxeSection()}</>}
          </>
        ) : (
          <>
            {filtered.length===0 && filteredRechargeLuxe.length===0 ? <div className="rounded-3xl border border-dashed border-[#5C4B2E] bg-[#2E271F] py-16 text-center"><p className="font-serif-luxe text-3xl">Aucune inspiration trouvée.</p><p className="mt-2 text-sm text-[var(--muted)]">Essayez un autre nom, une référence ou effacez un filtre.</p><button onClick={resetFilters} className="mt-4 rounded-full border border-[#D4AF37] px-5 py-3 text-sm font-bold text-[#E8C96A]">Voir toute la boutique</button></div> :
            <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5">
              {filtered.slice(0,visible).map(f=>renderFamilyCard(f))}
            </div>}
            {filtered.length>visible && <div className="mt-8 text-center"><button onClick={()=>setVisible(v=>v+24)} className="rounded-full border border-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#E8C96A]">Afficher plus de parfums ({filtered.length-visible} restants)</button></div>}
            {renderRechargeLuxeSection()}
          </>
        )}
      </main>



      {/* LUXE / CLASSIC STRIP */}
      <section id="classiques" className="mx-auto grid max-w-7xl gap-4 px-4 pb-8 sm:px-6 md:grid-cols-2">
        <button onClick={()=>{setCategory('Tous');setSize(70);goShop();}} className="rounded-[24px] border border-[#5C4B2E] bg-[#221D17] p-6 text-left text-white sm:p-7"><p className="text-sm font-bold tracking-[.25em] text-[#E8C96A]">LES CLASSIQUES</p><h3 className="mt-2 font-serif-luxe text-3xl sm:text-4xl">Les incontournables, <em className="gold-text">à 35 € en 70 ml.</em></h3><p className="mt-3 text-sm text-white/65">18 € en 30 ml, 35 € en 70 ml, et 11,90 € en recharge 15 ml dans les Étuis. La même élégance, le format qui vous ressemble.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#E8C96A]">Découvrir les classiques <ArrowRight size={16}/></span></button>
        <button id="luxe" onClick={()=>{setCategory('Luxe');setSize('Tous');goShop();}} className="gold-btn rounded-[24px] p-6 text-left sm:p-7"><p className="text-sm font-bold tracking-[.25em] text-black/70">LA SÉLECTION LUXE</p><h3 className="mt-2 font-serif-luxe text-3xl text-black sm:text-4xl">Des maisons d’exception, <em>de 23,50 € à 65 €.</em></h3><p className="mt-3 text-sm text-black/70">Creed, Tom Ford, Louis Vuitton, Xerjoff… en 30 ml, 50 ml ou 70 ml selon la référence, et en recharge 15 ml dans les Étuis.</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-black">Découvrir le luxe <ArrowRight size={16}/></span></button>
      </section>

      {/* HOW TO */}
      <section id="commander" className="border-y border-[#5C4B2E] bg-[#221D17]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="text-sm font-bold tracking-[.28em] text-[#E8C96A]">SIMPLE &amp; RAPIDE</p><h2 className="gold-text mt-2 font-serif-luxe text-3xl font-semibold sm:text-5xl">Comment commander ?</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[{n:'01',t:'Choisissez',d:'Explorez la boutique, filtrez par Classique (Femme, Homme ou Mixte), Luxe (Femme ou Homme) ou Luxury (Femme, Homme ou Mixte), puis choisissez votre format — 15, 30, 50 ou 70 ml selon la référence — le prix s’adapte automatiquement.'},{n:'02',t:'Ajoutez au panier',d:'Ajustez les quantités. Choisissez la livraison en main propre à 2 € ou à domicile à 4,50 €, et le total se recalcule instantanément.'},{n:'03',t:'Validez votre commande',d:'Indiquez vos coordonnées, choisissez votre moyen de paiement, puis validez. Vous recevez un numéro de commande.'}].map(s=><div key={s.n} className="rounded-[22px] border border-[#5C4B2E] bg-[#26201A] p-5"><span className="font-serif-luxe text-5xl text-[#D4AF37]">{s.n}</span><h3 className="mt-3 font-serif-luxe text-2xl font-semibold text-white">{s.t}</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{s.d}</p></div>)}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[#5C4B2E] bg-[#26201A] px-4 py-3.5 text-sm"><ShieldCheck className="text-[#E8C96A]" size={20}/><span><strong>Paiement par Stripe, avant la livraison :</strong> Carte, Apple Pay, Bancontact ou Google Pay. Le montant du panier est envoyé automatiquement à Stripe Checkout.</span></div>
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-[#D4AF37]/60 bg-[#26201A] px-4 py-3.5 text-sm"><Clock className="shrink-0 text-[#E8C96A]" size={20}/><span><strong>Livraison en 8 à 10 jours ouvrables via Chogan.</strong></span></div>
        </div>
      </section>

      {/* PAIEMENT & LIVRAISON */}
      <section id="paiement" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <p className="text-sm font-bold tracking-[.28em] text-[#E8C96A]">AIDE · PAIEMENT &amp; LIVRAISON</p>
        <h2 className="gold-text mt-2 font-serif-luxe text-3xl font-semibold sm:text-5xl">Paiement &amp; livraison, simplement.</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-1">
          <div className="rounded-[22px] border border-[#5C4B2E] bg-[#2E271F] p-5"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#D4AF37]/70 bg-[#26201A] text-[#E8C96A]"><CreditCard size={20}/></span><h3 className="mt-4 font-serif-luxe text-2xl font-semibold text-white">Carte par Stripe</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Carte, Apple Pay, Bancontact, Google Pay</p><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Stripe Checkout dynamique : le montant affiché sur la page de paiement est le total du panier — sous-total + livraison — sans créer un nouveau lien à chaque fois.</p></div>
        </div>
        <div className="mt-4">
          <div className="rounded-[22px] border border-[#5C4B2E] bg-[#2E271F] p-5"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#D4AF37]/70 bg-[#26201A] text-[#E8C96A]"><Truck size={20}/></span><h3 className="mt-4 font-serif-luxe text-2xl font-semibold text-white">Livraison</h3><ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--muted)]"><li>Main propre <strong className="text-white">2 €</strong> : Houilles, Montesson, Sartrouville, Carrières-sur-Seine, Bezons, Maisons-Laffitte.</li><li>Domicile <strong className="text-white">4,50 €</strong>, gratuit dès <strong className="text-white">100 €</strong>.</li></ul><p className="mt-3 text-sm text-[var(--muted)]">Livraison en 8 à 10 jours ouvrables via Chogan.</p></div>
        </div>
      </section>

      {/* POURQUOI LE PARFUMEUR */}
      <section id="pourquoi" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <p className="text-sm font-bold tracking-[.28em] text-[#E8C96A]">POURQUOI LE PARFUMEUR ?</p>
        <h2 className="gold-text mt-2 font-serif-luxe text-3xl font-semibold sm:text-5xl">Le luxe, sans vous ruiner.</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-[22px] border border-[#5C4B2E] bg-[#2E271F] p-5"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#D4AF37]/70 bg-[#26201A] text-[#E8C96A]"><Sparkles size={20}/></span><h3 className="mt-4 font-serif-luxe text-2xl font-semibold text-white">Parfums inspirés des plus grandes maisons</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Des inspirations fidèles aux grandes maisons, en produit original CHOGAN / OLFAZETA. Ni copies, ni contrefaçons.</p></div>
          <div className="rounded-[22px] border border-[#5C4B2E] bg-[#2E271F] p-5"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#D4AF37]/70 bg-[#26201A] text-[#E8C96A]"><Truck size={20}/></span><h3 className="mt-4 font-serif-luxe text-2xl font-semibold text-white">Petits prix sans vous ruiner</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Classiques dès 11,90 € en recharge 15 ml, 18 € en 30 ml, 35 € en 70 ml. Le format qui vous ressemble, au prix juste.</p></div>
          <div className="rounded-[22px] border border-[#5C4B2E] bg-[#2E271F] p-5"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#D4AF37]/70 bg-[#26201A] text-[#E8C96A]"><Truck size={20}/></span><h3 className="mt-4 font-serif-luxe text-2xl font-semibold text-white">Livraison rapide Houilles et alentours + envoi partout</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Main propre à 2 € à Houilles, Montesson, Sartrouville, Carrières-sur-Seine, Bezons et Maisons-Laffitte. Domicile à 4,50 € partout ailleurs. Offerte dès 100 €. Livraison en 8 à 10 jours ouvrables via Chogan.</p></div>
        </div>
      </section>

      {/* AVIS CLIENTS */}
      <section id="avis" className="border-y border-[#5C4B2E] bg-[#221D17]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="text-sm font-bold tracking-[.28em] text-[#E8C96A]">ILS NOUS FONT CONFIANCE</p><h2 className="gold-text mt-2 font-serif-luxe text-3xl font-semibold sm:text-5xl">Ils ont trouvé leur signature.</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map(r=>(
              <figure key={r.name+r.city} className="flex flex-col rounded-[22px] border border-[#5C4B2E] bg-[#26201A] p-5">
                <blockquote className="flex-1 text-sm leading-relaxed text-white [overflow-wrap:anywhere]">“{r.text}”</blockquote>
                <figcaption className="mt-4 border-t border-[#5C4B2E] pt-3"><p className="text-sm font-bold text-white">{r.name} · {r.city}</p><p className="mt-0.5 text-sm text-[var(--muted)]">A acheté : {r.product}</p></figcaption>
              </figure>
            ))}
            <div className="flex flex-col justify-center rounded-[22px] border border-dashed border-[#D4AF37]/70 bg-[#26201A] p-5 text-center">
              <p className="font-serif-luxe text-2xl font-semibold text-white">Votre avis compte.</p><p className="mt-2 text-sm text-[var(--muted)]">Après votre commande, racontez-nous votre parfum sur Instagram.</p><button onClick={goShop} className="mt-4 rounded-full border border-[#D4AF37] px-5 py-3 text-sm font-bold text-[#E8C96A]">Trouver mon parfum</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <p className="text-sm font-bold tracking-[.28em] text-[#E8C96A]">FAQ RAPIDE</p>
        <h2 className="gold-text mt-2 font-serif-luxe text-3xl font-semibold sm:text-5xl">Vos questions, nos réponses.</h2>
        <div className="mt-6 max-w-3xl space-y-3">
          {FAQS.map((item,idx)=>(
            <div key={item.q} className="overflow-hidden rounded-2xl border border-[#5C4B2E] bg-[#2E271F]">
              <button type="button" onClick={()=>setOpenFaq(openFaq===idx?null:idx)} aria-expanded={openFaq===idx} className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left font-bold text-white sm:px-5"><span className="[overflow-wrap:anywhere]">{item.q}</span><ChevronDown size={18} className={`shrink-0 text-[#E8C96A] transition-transform ${openFaq===idx?'rotate-180':''}`}/></button>
              {openFaq===idx && <p className="border-t border-[#5C4B2E] px-4 py-4 text-sm leading-relaxed text-[var(--muted)] sm:px-5">{item.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-sm font-bold tracking-[.28em] text-[#E8C96A]">CONTACT · {CITY.toUpperCase()}</p><h2 className="gold-text mt-2 font-serif-luxe text-3xl font-semibold sm:text-5xl">Parlons de votre parfum.</h2><p className="mt-3 max-w-xl text-sm text-[var(--muted)]">Une question sur une référence, un format ou une commande&nbsp;? Contactez Le ParfumeuR directement.</p></div>
          <div className="flex items-center gap-3 rounded-full border border-[#5C4B2E] bg-[#2E271F] px-4 py-2.5"><LogoMark size={34}/><span className="gold-text font-serif-luxe text-xl font-bold">Le ParfumeuR</span></div>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-[22px] border border-[#5C4B2E] bg-[#2E271F] p-5"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#D4AF37]/70 bg-[#26201A] text-[#E8C96A]"><Phone size={20}/></span><h3 className="mt-4 text-lg font-bold text-white">Appeler</h3><p className="mt-1 text-sm text-[var(--muted)] [overflow-wrap:anywhere]">{PHONE_DISPLAY}</p><a href="tel:+33673491585" target="_blank" rel="noopener" className="gold-btn mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold">Appeler <ArrowRight size={15}/></a></div>
          <div className="rounded-[22px] border border-[#5C4B2E] bg-[#2E271F] p-5"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#D4AF37]/70 bg-[#26201A] text-[#E8C96A]"><Mail size={20}/></span><h3 className="mt-4 text-lg font-bold text-white">Email</h3><p className="mt-1 text-sm text-[var(--muted)] [overflow-wrap:anywhere]">{EMAIL}</p><a href={`mailto:${EMAIL}`} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37] px-4 py-2.5 text-sm font-bold text-[#E8C96A]">Envoyer un email <ArrowRight size={15}/></a></div>
          <div className="rounded-[22px] border border-[#5C4B2E] bg-[#2E271F] p-5"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#D4AF37]/70 bg-[#26201A] text-[#E8C96A]"><Instagram size={20}/></span><h3 className="mt-4 text-lg font-bold text-white">Instagram</h3><p className="mt-1 text-sm text-[var(--muted)]">Retrouvez la boutique sur Instagram&nbsp;:</p><p className="mt-2 inline-flex items-center gap-2 font-bold text-[#E8C96A] [overflow-wrap:anywhere]"><Instagram size={16}/> {INSTA}</p><p className="mt-3 text-sm text-[var(--muted)]">Pseudo à rechercher dans Instagram.</p></div>
        </div>
      </section>

      {/* LEGAL */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <div className="max-w-4xl rounded-[22px] border border-[#5C4B2E] bg-[#2E271F] p-5 sm:p-6"><p className="text-sm font-bold tracking-[.28em] text-[#E8C96A]">TRANSPARENCE</p><h2 className="mt-2 font-serif-luxe text-3xl font-semibold text-white sm:text-4xl">Des parfums inspirés, jamais des copies.</h2><p className="mt-4 text-[15px] leading-relaxed text-[var(--muted)]">Tous les produits ont été créés à partir de parfums connus, en s’en inspirant. Toute référence aux marques ou noms est utilisée uniquement de façon descriptive. Les marques appartiennent à leurs propriétaires. Produit original CHOGAN / OLFAZETA, ce ne sont ni des copies ni des contrefaçons. Les parfums ouverts ne sont ni repris, ni échangés.</p></div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#5C4B2E] bg-[#26201A] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
          <div><div className="flex items-center gap-3"><LogoMark size={46}/><div><p className="gold-text font-serif-luxe text-3xl font-bold leading-none">Le ParfumeuR</p><p className="mt-1 text-sm font-bold tracking-[.25em] text-white">CHOGAN · OLFAZETA</p></div></div><p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">Parfumez-vous sans vous ruiner&nbsp;! CHOGAN — L’élégance peut être abordable. Classiques en 15, 30 et 70 ml ; Luxe en 15, 30, 50 ou 70 ml selon la référence.</p><p className="mt-3 flex items-center gap-2 text-sm text-white/65"><MapPin size={16} className="shrink-0 text-[#D4AF37]"/> {CITY}</p></div>
          <div><h3 className="text-sm font-bold tracking-widest text-[#E8C96A]">CONTACT</h3><ul className="mt-3 space-y-3 text-sm text-white/75"><li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-[#D4AF37]"/> <a href={`mailto:${EMAIL}`} target="_blank" rel="noopener" className="underline [overflow-wrap:anywhere]">{EMAIL}</a></li><li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-[#D4AF37]"/> <a href="tel:+33673491585" target="_blank" rel="noopener" className="underline">{PHONE_DISPLAY}</a></li><li className="flex gap-2"><Instagram size={16} className="mt-0.5 shrink-0 text-[#D4AF37]"/> <span className="[overflow-wrap:anywhere]">{INSTA}</span></li></ul><div className="mt-4 flex flex-wrap gap-2"><a href="tel:+33673491585" target="_blank" rel="noopener" className="gold-btn inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold"><Phone size={15}/> Appeler</a></div></div>
          <div><h3 className="text-sm font-bold tracking-widest text-[#E8C96A]">NOS PRIX</h3><ul className="mt-3 space-y-2 text-sm text-white/75"><li>Recharge Classique 15 ml — <strong className="text-white">11,90 €</strong></li><li>Classique 30 ml — <strong className="text-white">18 €</strong></li><li>Classique 70 ml — <strong className="text-white">35 €</strong></li><li>Luxe 30 ml — <strong className="text-white">23,50 € à 29,50 €</strong></li><li>Luxe 70 ml — <strong className="text-white">45 € à 57 €</strong></li><li>Luxury 50 ml — <strong className="text-white">52 € à 65 €</strong></li><li>Luxury Mixte 30 ml — <strong className="text-white">23,50 € à 29,50 €</strong></li><li>Luxury Mixte 70 ml — <strong className="text-white">48 € à 57 €</strong></li><li>Recharge Luxe &amp; Luxury 15 ml — <strong className="text-white">17,90 €</strong></li><li>Main propre — <strong className="text-white">2 €</strong></li><li>Livraison à domicile — <strong className="text-white">4,50 €</strong></li></ul><div className="mt-5 border-t border-[#5C4B2E] pt-4"><PaymentBadges/><p className="mt-2 text-sm text-white/50">Paiement avant la livraison, uniquement par Stripe : Carte, Apple Pay, Bancontact ou Google Pay.</p></div><button onClick={goShop} className="mt-4 rounded-full border border-[#D4AF37] px-4 py-2.5 text-sm font-bold text-[#E8C96A]">Retour à la boutique</button></div>
        </div>
        <div className="border-t border-[#5C4B2E]"><div className="mx-auto max-w-7xl px-4 py-4 sm:px-6"><p className="text-sm text-white/50">© {new Date().getFullYear()} Le ParfumeuR — CHOGAN / OLFAZETA · Produits originaux inspirés, ni copies ni contrefaçons.</p><p className="mt-1 text-sm text-white/50">Parfums inspirés des grandes maisons, non affiliés aux marques citées.</p></div></div>
      </footer>

      {/* TIROIR FILTRER · TRIER */}
      {filterOpen && <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 pt-[max(1rem,var(--safe-area-inset-top))] pb-4" role="dialog" aria-modal="true" aria-label="Filtrer et trier">
        <div className="flex min-h-full items-center justify-center px-3 sm:justify-end sm:px-5"><div className="w-full max-w-[430px] overflow-hidden rounded-[24px] border border-[#5C4B2E] bg-[#2E271F] shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#5C4B2E] px-5 py-4"><div><h2 className="font-serif-luxe text-2xl font-semibold text-white">Filtrer · Trier</h2><p className="text-sm text-[var(--muted)]">{displayCount} {category==='Étuis' ? `étui${displayCount>1?'s':''} trouvé${displayCount>1?'s':''}` : `parfum${displayCount>1?'s':''} trouvé${displayCount>1?'s':''}`}</p></div><button onClick={()=>setFilterOpen(false)} className="rounded-full bg-[#26201A] p-2 text-white" aria-label="Fermer les filtres"><X size={18}/></button></div>
          <div className="space-y-5 px-5 py-5">
            <div><label className="mb-2 block text-sm font-bold text-white" htmlFor="recherche-tiroir">Recherche</label><div className="relative"><Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"/><input id="recherche-tiroir" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Recherche par nom, référence ou maison…" className="w-full rounded-full border border-[#5C4B2E] bg-[#26201A] py-3 pl-10 pr-4 text-sm text-white placeholder:text-[#8A7F62]" /></div></div>
            <div><p className="mb-2 text-sm font-bold text-white">Catégorie</p><div className="flex flex-wrap gap-2">{CATEGORIES.map(v=><button key={v} type="button" onClick={()=>setCategory(v)} aria-pressed={category===v} className={`min-h-[44px] rounded-full border px-4 text-sm font-bold ${category===v?'chip-active':'border-[#5C4B2E] bg-[#26201A] text-white'}`}>{v==='Tous'?'Tous':v}</button>)}</div></div>
            <div><p className="mb-2 text-sm font-bold text-white">Luxe par genre</p><div className="flex flex-wrap gap-2">{(['Luxe','Luxe Femme','Luxe Homme'] as Category[]).map(v=><button key={v} type="button" onClick={()=>setCategory(v)} aria-pressed={category===v} className={`min-h-[44px] rounded-full border px-4 text-sm font-bold ${category===v?'chip-active':'border-[#5C4B2E] bg-[#26201A] text-white'}`}>{v==='Luxe'?'Tous Luxe':v}</button>)}</div><p className="mt-2 text-sm text-[var(--muted)]">Tous Luxe affiche les Luxe Femme et Luxe Homme.</p></div>
            <div><p className="mb-2 text-sm font-bold text-white">Luxury par genre</p><div className="flex flex-wrap gap-2">{(['Luxury','Luxury Femme','Luxury Homme','Luxury Mixte'] as Category[]).map(v=><button key={v} type="button" onClick={()=>setCategory(v)} aria-pressed={category===v} className={`min-h-[44px] rounded-full border px-4 text-sm font-bold ${category===v?'chip-active':'border-[#5C4B2E] bg-[#26201A] text-white'}`}>{v==='Luxury'?'Tous Luxury':v}</button>)}</div><p className="mt-2 text-sm text-[var(--muted)]">Tous Luxury affiche les Luxury Femme, Luxury Homme et Luxury Mixte.</p></div>
            <div><p className="mb-2 text-sm font-bold text-white">Format</p><div className="flex flex-wrap gap-2">{(['Tous',30,50,70] as const).map(v=><button key={String(v)} type="button" onClick={()=>setSize(v)} aria-pressed={size===v} className={`min-h-[44px] rounded-full border px-4 text-sm font-bold ${size===v?'chip-active':'border-[#5C4B2E] bg-[#26201A] text-white'}`}>{v==='Tous'?'Tous formats':`${v} ml`}</button>)}</div></div>
            <div><label className="mb-2 block text-sm font-bold text-white" htmlFor="tri-tiroir">Tri</label><div className="relative"><select id="tri-tiroir" value={sort} onChange={e=>setSort(e.target.value as any)} className="w-full appearance-none rounded-full border border-[#D4AF37]/70 bg-[#26201A] px-4 py-3 pr-9 text-sm font-bold text-white"><option value="pertinence">Meilleures ventes</option><option value="prix-asc">Prix croissant</option><option value="prix-desc">Prix décroissant</option><option value="nom">Nom A → Z</option></select><ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#E8C96A]"/></div></div>
          </div>
          <div className="flex gap-2 border-t border-[#5C4B2E] bg-[#26201A] px-5 py-4"><button onClick={resetFilters} className="min-h-[44px] flex-1 rounded-full border border-[#D4AF37] px-4 text-sm font-bold text-[#E8C96A]">Effacer</button><button onClick={()=>{setVisible(24);setFilterOpen(false);goShop();}} className="gold-btn min-h-[44px] flex-1 rounded-full px-4 text-sm font-bold">Voir les résultats</button></div>
        </div></div>
      </div>}

      {/* FICHE PRODUIT DÉTAILLÉE */}
      {detailFamily && (()=>{ const f = detailFamily; const info = getNotes(f); const chosen = detailSize!==undefined ? (f.variants.find(v=>v.size===detailSize) ?? effectiveVariant(f)) : effectiveVariant(f); const similar = getSimilar(f); const refNum = f.ref.replace(/[WMU]/g,''); return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 pb-4 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label={`Fiche de ${f.name}`}>
          <div className="flex min-h-full items-center justify-center px-3"><div className="w-full max-w-[860px] overflow-hidden rounded-[26px] border border-[#5C4B2E] bg-[#2E271F] shadow-2xl">
            <div className="flex items-start justify-between px-5 pt-5"><div><p className="text-sm font-bold tracking-[.25em] text-[#E8C96A]">FICHE PRODUIT · RÉF {f.ref}{ALTERNATE_REFS[f.ref] ? ` · AUSSI RÉF. ${ALTERNATE_REFS[f.ref]}` : ''}</p><p className="mt-1 text-sm text-[var(--muted)]">{f.tier==='Luxe' || f.tier==='Luxury' ? `${f.tier} - ${f.gender}` : `${f.tier} · ${f.gender}`}</p></div><button onClick={()=>setDetailFamily(null)} className="rounded-full bg-[#26201A] p-2 text-white" aria-label="Fermer la fiche produit"><X size={18}/></button></div>
            <div className="grid gap-5 px-5 py-5 sm:px-6 md:grid-cols-[.9fr_1.1fr]">
              <div className="overflow-hidden rounded-[22px] border border-[#D4AF37]/60"><BottleVisual f={f} refNumber={refNum} size={chosen.size} /><div className="bg-[#26201A] px-4 py-3 text-center"><p className="text-sm text-[var(--muted)]">Produit original CHOGAN / OLFAZETA</p></div></div>
              <div className="min-w-0">
                {getBadges(f).length>0 && <div className="flex flex-wrap gap-1.5">{getBadges(f).map(b=><span key={b} className="rounded-full border border-[#D4AF37]/70 bg-[#26201A] px-2.5 py-1 text-xs font-extrabold tracking-[.12em] text-[#E8C96A]">{b}</span>)}</div>}
                <p className="mt-2 text-lg font-bold uppercase tracking-[.12em] text-white/85">Inspiré de</p>
                <h2 className="mt-1 font-serif-luxe text-4xl font-bold leading-none text-[#E8C96A] [overflow-wrap:anywhere] sm:text-5xl">{f.name}</h2>
                <p className="mt-2 text-sm font-extrabold uppercase tracking-[.12em] text-[var(--muted)] [overflow-wrap:anywhere]">{f.brand}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{info.description}</p>
                <div className="mt-4"><p className="text-sm font-bold uppercase tracking-wider text-[var(--muted)]">Notes principales</p><div className="mt-2 flex flex-wrap gap-2">{info.notes.map(n=><span key={n} className="rounded-full border border-[#D4AF37]/70 bg-[#26201A] px-3 py-1.5 text-sm font-bold text-white">{n}</span>)}</div></div>
                <div className="mt-4 rounded-2xl border border-[#5C4B2E] bg-[#26201A] p-4"><p className="text-sm font-bold uppercase tracking-wider text-[#E8C96A]">Pyramide olfactive</p><ul className="mt-2 space-y-1.5 text-sm"><li><strong className="text-white">Tête :</strong> <span className="text-[var(--muted)]">{info.tete}</span></li><li><strong className="text-white">Cœur :</strong> <span className="text-[var(--muted)]">{info.coeur}</span></li><li><strong className="text-white">Fond :</strong> <span className="text-[var(--muted)]">{info.fond}</span></li></ul></div>
                <p className="mt-4 rounded-2xl border border-[#D4AF37]/50 bg-[#26201A] px-4 py-3 text-sm leading-relaxed text-[#E8C96A]"><strong>Pour qui ?</strong> {info.pourQui}</p>
                <div className="mt-4"><p className="text-sm font-bold uppercase tracking-wider text-[var(--muted)]">Choisissez votre format</p><div className="mt-2 flex flex-wrap gap-2">{f.variants.map(v=><button key={v.id} type="button" onClick={()=>setDetailSize(v.size)} aria-pressed={chosen.size===v.size} className={`min-h-[44px] rounded-xl border px-3 py-2.5 text-sm font-extrabold ${chosen.size===v.size?'border-[#D4AF37] bg-[#26201A] text-[#E8C96A] shadow-[inset_0_0_0_1px_rgba(212,175,55,.7)]':'border-[#D4AF37]/70 bg-[#26201A] text-white'}`}>{`${v.size} ml`} · {fmt(v.price)}</button>)}</div></div>
                <p className="mt-3 text-sm text-[var(--muted)]">Format {`${chosen.size} ml`} · <strong className="text-2xl text-[#E8C96A]">{fmt(chosen.price)}</strong></p>
                <button onClick={()=>{add(chosen); setDetailFamily(null);}} className="gold-btn mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-3.5 text-sm font-extrabold"><Plus size={16}/> Ajouter — {fmt(chosen.price)}</button>
              </div>
            </div>
            <div className="border-t border-[#5C4B2E] px-5 py-5 sm:px-6"><h3 className="font-serif-luxe text-2xl font-semibold text-white">Vous aimerez aussi</h3><div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">{similar.map(s=>{ const sv = s.variants.find(x=>x.size===(s.tier==='Luxury' ? 50 : 70)) ?? s.variants.find(x=>x.size===50) ?? s.variants[0]; return (<button key={s.ref} type="button" onClick={()=>{setDetailFamily(s); setDetailSize(undefined);}} className="overflow-hidden rounded-2xl border border-[#5C4B2E] bg-[#26201A] text-left"><span className="block"><BottleVisual f={s} refNumber={s.ref.replace(/[WMU]/g,'')} size={sv.size} /></span><span className="block px-2 pb-3 pt-2 text-center sm:px-3"><span className="block text-xs font-extrabold uppercase tracking-wider text-[#E8C96A] [overflow-wrap:anywhere]">{s.brand}</span><span className="mt-0.5 block font-serif-luxe text-[15px] font-semibold leading-tight text-white [overflow-wrap:anywhere] sm:text-lg">{s.name}</span><span className="mt-0.5 block text-sm font-extrabold text-[#E8C96A]">{fmt(sv.price)}</span></span></button>); })}</div></div>
          </div></div>
        </div>
      ); })()}

      {/* CART DRAWER */}
      {cartOpen && <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 pb-4 pt-[max(1rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label="Panier">
        <div className="flex min-h-full items-center justify-center px-3 sm:justify-end sm:px-5"><div className="w-full max-w-[430px] overflow-hidden rounded-[24px] border border-[#5C4B2E] bg-[#2E271F] shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#5C4B2E] px-5 py-4"><div><h2 className="font-serif-luxe text-2xl font-semibold text-white">Votre panier</h2><p className="text-sm text-[var(--muted)]">{count} article{count>1?'s':''} · {deliveryLabel} {fmt(delivery)}</p></div><button onClick={()=>setCartOpen(false)} className="rounded-full bg-[#26201A] p-2 text-white" aria-label="Fermer le panier"><X size={18}/></button></div>
          {cart.length>0 && !isFreeShipping && <div className="px-5 pt-4"><p className="text-sm text-[var(--muted)]">Plus que {fmt(remainingForFreeShipping)} pour la livraison offerte.</p></div>}
          <div className="max-h-[52vh] overflow-y-auto px-5 py-3">
            {cart.length===0 && !orderResult ? <div className="py-10 text-center"><ShoppingBag size={36} className="mx-auto text-[#D4AF37]"/><p className="mt-3 font-serif-luxe text-2xl text-white">Votre panier est vide.</p><p className="mt-1 text-sm text-[var(--muted)]">Ajoutez une inspiration pour commencer.</p><button onClick={()=>setCartOpen(false)} className="mt-4 rounded-full border border-[#D4AF37] px-4 py-2.5 text-sm font-bold text-[#E8C96A]">Explorer la boutique</button></div> : cart.length===0 ? null :
            cart.map(i=><div key={i.product.id} className="flex gap-3 border-b border-[#5C4B2E] py-3 last:border-0"><div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[#5C4B2E] bg-[#26201A] font-serif-luxe text-lg text-[#E8C96A]">{i.product.ref}</div><div className="min-w-0 flex-1"><p className="text-sm font-bold text-white [overflow-wrap:anywhere]">{rechargeLuxeLabel(i.product)}</p><p className="text-sm text-[var(--muted)]">{i.product.brand} · {fmtSize(i.product)}</p><div className="mt-2 flex items-center justify-between"><span className="inline-flex items-center rounded-full border border-[#5C4B2E]"><button onClick={()=>changeQty(i.product.id,-1)} className="p-1.5" aria-label="Diminuer la quantité"><Minus size={14}/></button><span className="px-2 text-sm font-bold">{i.qty}</span><button onClick={()=>changeQty(i.product.id,1)} className="p-1.5" aria-label="Augmenter la quantité"><Plus size={14}/></button></span><span className="font-bold text-[#E8C96A]">{fmt(i.product.price*i.qty)}</span></div></div><button onClick={()=>remove(i.product.id)} className="self-start p-1 text-[var(--muted)]" aria-label={`Supprimer ${i.product.name}`}><Trash2 size={17}/></button></div>)}
          </div>
          {(cart.length>0 || orderResult) && <div className="border-t border-[#5C4B2E] bg-[#26201A] px-5 py-4">
            {orderResult ? <div className="py-2">
              <div className="text-center"><CheckCircle2 size={44} className="mx-auto text-[#7BC49A]"/><h3 className="mt-3 font-serif-luxe text-3xl font-semibold leading-tight text-white">Merci pour votre achat !</h3><p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">Votre paiement est confirmé. Un reçu est envoyé à <strong className="text-white [overflow-wrap:anywhere]">{orderResult.email}</strong></p><div className="mt-4 inline-block rounded-2xl border border-[#5C4B2E] bg-[#2E271F] px-4 py-3 text-sm">Numéro de commande : <strong className="block text-lg text-[#E8C96A]">{orderResult.numero}</strong></div><p className="mt-3 text-sm text-[var(--muted)]">Livraison en 8 à 10 jours ouvrables via Chogan.</p></div>
              <div className="mt-4 rounded-2xl border border-[#5C4B2E] bg-[#2E271F] p-4 text-left"><p className="text-sm font-bold tracking-widest text-white">RÉCAPITULATIF</p><div className="mt-3 space-y-2">{orderResult.items.map((item,idx)=><div key={`${item.name}-${idx}`} className="flex justify-between gap-3 text-sm"><span className="min-w-0 [overflow-wrap:anywhere]">{item.qty} × {item.name} <span className="text-[var(--muted)]">· {item.brand} · {item.size===0?'Étui seul':`${item.size} ml`}</span></span><strong className="shrink-0">{fmt(item.price*item.qty)}</strong></div>)}</div><div className="mt-3 space-y-1.5 border-t border-[#5C4B2E] pt-3 text-sm"><div className="flex justify-between gap-3"><span>Livraison</span><strong className="text-right">{orderResult.deliveryMethod==='main-propre'?'Livraison en main propre':orderResult.deliveryLabel} · {fmt(orderResult.delivery)}</strong></div><div className="flex justify-between gap-3"><span>Moyen de paiement</span><strong className="text-right">{orderResult.payment}</strong></div><div className="flex justify-between gap-3 border-t border-[#5C4B2E] pt-2 text-base"><span>Total</span><strong className="text-[#E8C96A]">{fmt(orderResult.total)}</strong></div></div></div>


              <div className="mt-4 rounded-2xl border border-[#D4AF37]/70 bg-[#2E271F] p-4 text-left"><p className="font-bold text-white">Payé par Stripe — {fmt(orderResult.total)}</p><p className="mt-1 text-sm text-[var(--muted)]">Carte, Apple Pay, Bancontact, Google Pay</p><p className="mt-2 text-sm text-[var(--muted)]">Référence : <strong className="text-white">{orderResult.numero}</strong></p></div>
              <button onClick={()=>{closeCart(); goShop();}} className="gold-btn mt-4 w-full rounded-full py-3.5 text-sm font-bold">Retour à la boutique</button></div> : <>
            <fieldset className="space-y-2"><legend className="mb-1 text-sm font-bold text-white">Livraison</legend>
              <label className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-sm font-bold ${deliveryMethod==='domicile'?'border-[#D4AF37] bg-[#26201A] text-[#E8C96A]':'border-[#5C4B2E] text-white'}`}><input type="radio" name="livraison-panier" checked={deliveryMethod==='domicile'} onChange={()=>changeDeliveryMethod('domicile')}/><span className="flex-1">Livraison à domicile <span className="block text-sm font-semibold text-[var(--muted)]">Gratuit dès 100 €</span></span><strong>{isFreeShipping ? 'Offerte' : '4,50 €'}</strong></label>
              <label className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-sm font-bold ${deliveryMethod==='main-propre'?'border-[#D4AF37] bg-[#26201A] text-[#E8C96A]':'border-[#5C4B2E] text-white'}`}><input type="radio" name="livraison-panier" checked={deliveryMethod==='main-propre'} onChange={()=>changeDeliveryMethod('main-propre')}/><span className="flex-1">Livraison en main propre</span><strong>{isFreeShipping ? 'Offerte' : '2 €'}</strong></label>
            </fieldset>
            <p className="mt-2 text-sm text-[var(--muted)]">Livraison en 8 à 10 jours ouvrables via Chogan</p>
            <div className="mt-4"><PaymentOptions value={form.paiement} onChange={(v)=>setForm({...form,paiement:v})} idPrefix="panier" /></div>
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div><label className="mb-1.5 block text-sm font-bold text-white" htmlFor="nom-panier">Nom *</label><input id="nom-panier" value={form.nom} onChange={e=>setForm({...form,nom:e.target.value})} className="w-full rounded-xl border border-[#5C4B2E] bg-[#26201A] px-3.5 py-3 text-white placeholder:text-[#8A7F62]" placeholder="Martin"/>{errors.nom && <p className="mt-1 text-sm text-[#F08A7A]">{errors.nom}</p>}</div>
                <div><label className="mb-1.5 block text-sm font-bold text-white" htmlFor="prenom-panier">Prénom *</label><input id="prenom-panier" value={form.prenom} onChange={e=>setForm({...form,prenom:e.target.value})} className="w-full rounded-xl border border-[#5C4B2E] bg-[#26201A] px-3.5 py-3 text-white placeholder:text-[#8A7F62]" placeholder="Léa"/>{errors.prenom && <p className="mt-1 text-sm text-[#F08A7A]">{errors.prenom}</p>}</div>
              </div>
              <div><label className="mb-1.5 block text-sm font-bold text-white" htmlFor="email-panier">Email *</label><input id="email-panier" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full rounded-xl border border-[#5C4B2E] bg-[#26201A] px-3.5 py-3 text-white placeholder:text-[#8A7F62]" placeholder="vous@exemple.fr"/>{errors.email && <p className="mt-1 text-sm text-[#F08A7A]">{errors.email}</p>}</div>
              <div><label className="mb-1.5 block text-sm font-bold text-white" htmlFor="telephone-panier">Téléphone *</label><div className="flex gap-2"><select aria-label="Indicatif téléphonique" value={form.indicatif} onChange={e=>setForm({...form,indicatif:e.target.value})} className="w-[115px] shrink-0 rounded-xl border border-[#5C4B2E] bg-[#26201A] px-2 py-3 text-white">{COUNTRY_CODES.map(c=><option key={c.code} value={c.code}>{c.flag} {c.code} {c.country}</option>)}</select><input id="telephone-panier" type="tel" inputMode="tel" value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})} className="min-w-0 flex-1 rounded-xl border border-[#5C4B2E] bg-[#26201A] px-3.5 py-3 text-white placeholder:text-[#8A7F62]" placeholder="06 73 49 15 85"/></div>{errors.whatsapp && <p className="mt-1 text-sm text-[#F08A7A]">{errors.whatsapp}</p>}</div>
              <div><label className="mb-1.5 block text-sm font-bold text-white" htmlFor="adresse-panier">Adresse *</label><textarea id="adresse-panier" rows={2} value={form.adresse} onChange={e=>setForm({...form,adresse:e.target.value})} className="w-full resize-none rounded-xl border border-[#5C4B2E] bg-[#26201A] px-3.5 py-3 text-white placeholder:text-[#8A7F62]" placeholder="Rue, numéro, bâtiment"/>{errors.adresse && <p className="mt-1 text-sm text-[#F08A7A]">{errors.adresse}</p>}</div>
              <div className="grid grid-cols-2 gap-2">
                <div><label className="mb-1.5 block text-sm font-bold text-white" htmlFor="ville-panier">Ville *</label>{deliveryMethod==='main-propre' ? <select id="ville-panier" value={form.ville} onChange={e=>setForm({...form,ville:e.target.value})} className="w-full rounded-xl border border-[#5C4B2E] bg-[#26201A] px-3.5 py-3 text-white"><option value="">Choisissez votre ville…</option>{HANDOVER_CITIES.map(c=><option key={c} value={c}>{c}</option>)}</select> : <input id="ville-panier" value={form.ville} onChange={e=>setForm({...form,ville:e.target.value})} className="w-full rounded-xl border border-[#5C4B2E] bg-[#26201A] px-3.5 py-3 text-white placeholder:text-[#8A7F62]" placeholder="Ville"/>}{errors.ville && <p className="mt-1 text-sm text-[#F08A7A]">{errors.ville}</p>}</div>
                <div><label className="mb-1.5 block text-sm font-bold text-white" htmlFor="code-postal-panier">Code postal *</label><input id="code-postal-panier" inputMode="numeric" value={form.codePostal} onChange={e=>setForm({...form,codePostal:e.target.value})} className="w-full rounded-xl border border-[#5C4B2E] bg-[#26201A] px-3.5 py-3 text-white placeholder:text-[#8A7F62]" placeholder="78800"/>{errors.codePostal && <p className="mt-1 text-sm text-[#F08A7A]">{errors.codePostal}</p>}</div>
              </div>
            </div>
            <div className="mt-4 space-y-1.5 text-sm"><div className="flex justify-between"><span>Sous-total</span><strong>{fmt(subtotal)}</strong></div><div className="flex justify-between"><span>{deliveryLabel}</span><strong>{fmt(delivery)}</strong></div><div className="flex justify-between border-t border-[#5C4B2E] pt-2 text-base"><span>Total</span><strong className="text-[#E8C96A]">{fmt(total)}</strong></div></div>
            {apiError && <p role="alert" className="mt-3 rounded-xl border border-[#6B2A20] bg-[#3A1410] px-3 py-2.5 text-sm text-[#F8C7BE]">{apiError}</p>}
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">En cliquant sur Payer, vous êtes redirigé vers Stripe Checkout, qui affiche automatiquement le montant exact de votre panier — sans créer un nouveau lien à chaque fois.</p>
            <button onClick={submitOrder} disabled={saving || cart.length===0} className="gold-btn mt-4 w-full rounded-full py-3.5 text-sm font-bold disabled:opacity-50">{saving ? 'Paiement en cours…' : `Payer - ${fmt(total)}`}</button>
            <button onClick={()=>setCartOpen(false)} className="mt-2 w-full py-2 text-sm font-semibold text-white">Continuer mes achats</button>
            </>}
          </div>}
        </div></div>
      </div>}



      {toast && <div role="status" className="gold-btn fixed bottom-5 left-1/2 z-[60] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full px-4 py-3 text-center text-sm font-bold shadow-2xl [overflow-wrap:anywhere]">{toast}</div>}
    </div>
  );
}
