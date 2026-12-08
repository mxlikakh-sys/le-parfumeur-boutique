// Catalogue partagé entre la boutique (App.tsx) et le paiement (api/checkout.ts).
// Modifie les prix ICI : la boutique et Stripe utilisent les mêmes.

export type Gender = 'Femme' | 'Homme' | 'Mixte';
export type Tier = 'Classique' | 'Luxe' | 'Luxury' | 'Étui' | 'Recharge Luxe' | 'Recharge Classique';
export type Product = { id:string; ref:string; name:string; brand:string; gender:Gender; tier:Tier; size:number; price:number; tag?:string; group?:string };
export type CartItem = { product:Product; qty:number };
export type Family = { key:string; ref:string; name:string; brand:string; gender:Gender; tier:Tier; variants:Product[] };
export type Category = 'Tous' | 'Classique' | 'Classique Femme' | 'Classique Homme' | 'Classique Mixte' | 'Luxe Femme' | 'Luxe Homme' | 'Luxe Mixte' | 'Luxe' | 'Luxury Femme' | 'Luxury Homme' | 'Luxury Mixte' | 'Luxury' | 'Étuis';

export const CLASSIC_FEMME: [string,string,string][] = [
  ['006W','Opium','Yves Saint Laurent'],['007W',"J'Adore",'Dior'],['010W','Alien','Mugler'],['011W','Light Blue','Dolce & Gabbana'],['151W','Guilty','Gucci'],['014W','Manifesto','Yves Saint Laurent'],['019W','Lady Million','Paco Rabanne'],['023W','Hypnotic Poison','Dior'],['024W','Chanel N°5','Chanel'],['025W','For Her','Narciso Rodriguez'],['026W','Flower','Kenzo'],['027W','Trésor','Lancôme'],['028W','Angel','Mugler'],['029W',"L'Eau d'Issey",'Issey Miyake'],['030W','Miss Dior Chérie','Dior'],['040W','Hypnose','Lancôme'],['153W','Chloé','Chloé'],['142W','La Vie Est Belle','Lancôme'],['154W','Love Chloé','Chloé'],['166W','Crystal Noir','Versace'],['049W','Dolce','Dolce & Gabbana'],['051W','Coco Mademoiselle','Chanel'],['053W','Narciso','Narciso Rodriguez'],['055W','Black Opium','Yves Saint Laurent'],['056W','Ange ou Démon','Givenchy'],['057W','Omnia Améthyste','Bvlgari'],['136W','Hugo','Hugo Boss'],['064W','Omnia Indian Garnet','Bvlgari'],['067W','Olympéa','Paco Rabanne'],['070W','The One','Dolce & Gabbana'],['071W','Allure','Chanel'],['076W','Acqua di Gioia','Armani'],['158W','Flora','Gucci'],['080W','Si','Armani'],['081W','Classique Essence','Jean Paul Gaultier'],['082W','Signorina','Ferragamo'],['084W','Chance','Chanel'],['085W','Mon Paris','Yves Saint Laurent'],['090W','Poison Girl','Dior'],['159W','Burberry Women','Burberry'],['096W','Gabrielle','Chanel'],['097W','Amo','Ferragamo'],['098W','Joy','Dior'],['115W','Idole','Lancôme'],['116W','Yes I Am','Cacharel'],['119W','Scandal','Jean Paul Gaultier'],['120W','La Petite Robe Noire','Guerlain'],['121W',"L'Interdit",'Givenchy'],['133W','Paradoxe','Prada'],['145W','Dévotion','Dolce & Gabbana'],['148W','Goddess','Burberry'],['161W','Born In Roma Intense','Valentino'],
];
// Classiques — toutes les références : 15 ml 11,90 € / 30 ml 18 € / 70 ml 35 €. Pas de 50 ml pour les Classiques.
// Classique Mixte : 155U CK One, 054U Black Orchid, 072U Patchouli,
// 100U White Aoud, 105U Intense Café — catégorie Classique Mixte séparée.
export const CLASSIC_HOMME: [string,string,string][] = [
  ['001M','One Million','Paco Rabanne'],['002M','Acqua di Giò','Armani'],['003M','Fahrenheit','Dior'],['004M','The One','Dolce & Gabbana'],['150M','Hugo','Hugo Boss'],['012M','Eau Sauvage','Dior'],['015M','Roma','Laura Biagiotti'],['016M','Le Male','Jean Paul Gaultier'],['152M','Guilty','Gucci'],['018M','Déclaration','Cartier'],['020M',"La Nuit de l'Homme",'Yves Saint Laurent'],['021M','Light Blue','Dolce & Gabbana'],['022M',"Terre d'Hermès",'Hermès'],['030M','Black XS','Paco Rabanne'],['032M','Spice Bomb','Viktor & Rolf'],['033M','Black Code','Armani'],['037M','Man','Bvlgari'],['038M','Bleu','Chanel'],['048M','Allure Homme','Chanel'],['160M','Burberry For Men','Burberry'],['052M','Pasha 150','Cartier'],['061M','Invictus','Paco Rabanne'],['062M','Intenso','Dolce & Gabbana'],['157M','The Scent','Hugo Boss'],['069M','Acqua di Sale','Profumum Roma'],['079M','Myslf','Yves Saint Laurent'],['084M','Dylan Blue','Versace'],['086M','Legend','Montblanc'],['087M','Wanted','Azzaro'],['088M','Man In Black','Bvlgari'],['091M','Chrome','Azzaro'],['140M','Eros','Versace'],['147M','Bottled Absolu','Hugo Boss'],['162M','Born In Roma Intense','Valentino'],
];
export const CLASSIC_MIXTE: [string,string,string][] = [
  ['155U','CK One','Calvin Klein'],['054U','Black Orchid','Tom Ford'],['072U','Patchouli','Réminiscence'],['100U','White Aoud','Montale'],['105U','Intense Café','Montale'],
];
// LUXE — prix exacts des fiches. Prix 15 ml appliqués exactement d’après la fiche 15 ml.
// 30/70 ml : [ref, nom, maison, genre, prix 30 ml, prix 70 ml, prix 15 ml]
// 50 ml : [ref, nom, maison, genre, prix 50 ml, prix 15 ml]
export type Luxe3070 = [string,string,string,Gender,number,number,number];
export const LUXE_30_70: Luxe3070[] = [
  ['093W','Aventus For Her','Creed','Femme',29.5,57,17.9],['122W','Libre','Yves Saint Laurent','Femme',25.5,48,14.9],['131W','Good Girl','Carolina Herrera','Femme',25.5,48,14.9],['132W','My Way','Armani','Femme',23.5,45,13.9],['163W','Mutine','Miu Miu','Femme',23.5,45,13.9],
  ['068M','Aventus','Creed','Homme',29.5,57,17.9],['094M','Sauvage','Dior','Homme',25.5,48,14.9],['113M','Sur La Route','Louis Vuitton','Homme',29.5,57,17.9],['136M','Dior Homme Intense','Dior','Homme',23.5,45,13.9],['164M','Paradigme','Prada','Homme',23.5,45,13.9],
  ['044U','Silver Mountain','Creed','Mixte',25.5,48,14.9],['073U','Himalaya','Creed','Mixte',25.5,48,14.9],['099U','Mandarino di Amalfi','Tom Ford','Mixte',23.5,48,14.9],['110U','Kirke','Tiziana Terenzi','Mixte',25.5,48,14.9],['114U','Ombre Nomade','Louis Vuitton','Mixte',25.5,57,17.9],['135U','Bois d’Argent','Dior','Mixte',29.5,57,17.9],['142U','Ombre Leather','Tom Ford','Mixte',29.5,57,17.9],
];
export type Luxe50 = [string,string,string,Gender,number,number];
// SEULS les produits de LUXE_50 ont du 50 ml : 15 ml + 50 ml, pas de 30 ml ni 70 ml.
// Baccarat Rouge 540 est en une seule fiche 170U (pas de doublon 118U).
export const LUXE_50: Luxe50[] = [
  ['109W',"J'Adore L'Or",'Dior','Femme',52,19.9],['123W','Good Girl Gone Bad','Kilian','Femme',52,19.9],
  ['074M','Black Afgano','Nasomatto','Homme',52,19.9],['075M','X For Men','Clive Christian','Homme',52,19.9],
  ['101U','Velvet Amber Skin','Dolce & Gabbana','Mixte',52,19.9],['102U','Velvet Amber Sun','Dolce & Gabbana','Mixte',52,19.9],['106U','Fucking Fabulous','Tom Ford','Mixte',52,19.9],['111U','Lost Cherry','Tom Ford','Mixte',52,19.9],['112U','Neroli Portofino','Tom Ford','Mixte',52,19.9],['117U','Tobacco Vanille','Tom Ford','Mixte',52,19.9],['170U','Baccarat Rouge 540','Maison Francis Kurkdjian','Mixte',52,19.9],['124U','Zeta','Zeta Morph','Mixte',52,19.9],['125U','Sole di Positano Acqua','Tom Ford','Mixte',52,19.9],['126U','Soleil Blanc','Tom Ford','Mixte',52,19.9],['127U','Oud Wood','Tom Ford','Mixte',52,19.9],['128U','Vanille Fatale','Tom Ford','Mixte',52,19.9],['129U','Erba Pura','Xerjoff','Mixte',52,22.9],['130U','Megamare','Orto Parisi','Mixte',65,19.9],['134U','Bitter Peach','Tom Ford','Mixte',52,19.9],['137U','XJ 1861 Naxos','Xerjoff','Mixte',52,19.9],['138U','Wood Whisper','Ojar','Mixte',52,19.9],['139U','Les Sables Roses','Louis Vuitton','Mixte',65,22.9],['141U','Turath','The Spirit of Dubai','Mixte',65,19.9],['143U','Vanilla Powder','Matière Première','Mixte',52,19.9],['144U','Bianco Latte','Giardini di Toscana','Mixte',52,19.9],['146U','Rouge','Pierre Balmain','Mixte',52,19.9],
];

// Prix Luxe : uniquement ceux de LUXE_30_70 et LUXE_50 ci-dessus.
// Pas de calcul, pas de règle par gamme.
// 50 ml UNIQUEMENT pour LUXE_50 (Luxury). LUXE_30_70 n'a que 15 / 30 / 70 ml.
// Classiques : aucun 50 ml.
// Même parfum, deux références selon la liste (30 ml / 70 ml) : une seule fiche.
// La référence alternative est indiquée en complément, sans créer de doublon.
// 168M Dylan Blue = même parfum que 084M : une seule fiche 084M (voir CLASSIC_HOMME).
// 163W Mutine (aussi écrit Miutine sur une fiche) : une seule fiche 163W.
export const ALTERNATE_REFS: Record<string,string> = { '093W':'169W', '068M':'167M', '044U':'165U', '114U':'116U' };
export function buildProducts(): Product[]{
  const out:Product[]=[];
  // Classiques : 15 ml 11,90 € / 30 ml 18 € / 70 ml 35 € — toutes les références. Pas de 50 ml pour les Classiques.
  const addClassic=(list:[string,string,string][],g:Gender)=>{ list.forEach(([ref,name,brand])=>{ out.push({id:`${ref}-70`,ref,name,brand,gender:g,tier:'Classique',size:70,price:35}); out.push({id:`${ref}-30`,ref,name,brand,gender:g,tier:'Classique',size:30,price:18}); out.push({id:`${ref}-15`,ref,name,brand,gender:g,tier:'Classique',size:15,price:11.9}); }); };
  addClassic(CLASSIC_FEMME,'Femme'); addClassic(CLASSIC_HOMME,'Homme'); addClassic(CLASSIC_MIXTE,'Mixte');
  // Gamme Luxe (30/70 ml) : 15 ml + 30 ml + 70 ml. Gamme Luxury (50 ml) : 15 ml + 50 ml, tier 'Luxury'.
  LUXE_30_70.forEach(([ref,name,brand,g,price30,price70,price15])=>{ const tier:Tier = g==='Mixte' ? 'Luxury' : 'Luxe'; /* Les Mixte de cette liste passent en Luxury Mixte (demande de Romain), prix et formats inchangés. */ out.push({id:`${ref}-15`,ref,name,brand,gender:g,tier,size:15,price:price15}); out.push({id:`${ref}-30`,ref,name,brand,gender:g,tier,size:30,price:price30}); out.push({id:`${ref}-70`,ref,name,brand,gender:g,tier,size:70,price:price70}); });
  LUXE_50.forEach(([ref,name,brand,g,price,price15])=>{ out.push({id:`${ref}-15`,ref,name,brand,gender:g,tier:'Luxury',size:15,price:price15}); out.push({id:`${ref}-50`,ref,name,brand,gender:g,tier:'Luxury',size:50,price,tag:'Édition 50 ml'}); });
  return out;
}
// Les 15 ml ne sont plus proposés sur les fiches parfums : ils se commandent en recharge dans la rubrique Étuis.
export const PRODUCTS = buildProducts().filter(p=>p.size!==15);
export function groupProducts(list:Product[]): Family[]{
  const map = new Map<string,Family>();
  list.forEach(p=>{
    const existing = map.get(p.ref);
    if(existing){ existing.variants.push(p); }
    else { map.set(p.ref,{key:p.ref,ref:p.ref,name:p.name,brand:p.brand,gender:p.gender,tier:p.tier,variants:[p]}); }
  });
  return Array.from(map.values()).map(f=>({...f,variants:[...f.variants].sort((a,b)=>a.size-b.size)}));
}
export const ALL_FAMILIES = groupProducts(PRODUCTS);
// Étuis — produits à part, prix fixe, sans choix de ml. À combiner avec une recharge 15 ml.
export const CASE_PRODUCTS: Product[] = [
  { id:'ETUI-BEIGE', ref:'ETUI-01', name:'Étui Beige / Camel', brand:'Le ParfumeuR', gender:'Mixte', tier:'Étui', size:0, price:13 },
  { id:'ETUI-SAUGE', ref:'ETUI-02', name:'Étui Sauge / Vert', brand:'Le ParfumeuR', gender:'Mixte', tier:'Étui', size:0, price:13 },
  { id:'ETUI-LILAS', ref:'ETUI-03', name:'Étui Lilas / Violet', brand:'Le ParfumeuR', gender:'Mixte', tier:'Étui', size:0, price:13 },
  { id:'ETUI-BLANC', ref:'ETUI-04', name:'Étui Blanc / Gris', brand:'Le ParfumeuR', gender:'Mixte', tier:'Étui', size:0, price:13 },
  { id:'ETUI-NOIR', ref:'ETUI-05', name:'Étui Noir', brand:'Le ParfumeuR', gender:'Mixte', tier:'Étui', size:0, price:15 },
  { id:'ETUI-BORDEAUX', ref:'ETUI-06', name:'Étui Bordeaux', brand:'Le ParfumeuR', gender:'Mixte', tier:'Étui', size:0, price:15 },
];
// Recharge à composer avec un étui — uniquement 15 ml Classique, sans choix de ml.
export const RECHARGE_PRODUCT: Product = { id:'RECHARGE-15-CLASSIQUE', ref:'RECHARGE-15', name:'Recharge 15 ml Classique', brand:'Le ParfumeuR', gender:'Mixte', tier:'Classique', size:15, price:11.9 };
// Recharges Luxe & Luxury — 15 ml uniquement, toutes à 17,90 €. Produits à part, sans choix de format.
export const RECHARGE_LUXE_PRODUCTS: Product[] = [
  { id:'RECHARGE-LUXE-093W', ref:'093W', name:'Aventus For Her', brand:'Creed', gender:'Femme', tier:'Recharge Luxe', size:15, price:17.9, group:'Femme Luxe' },
  { id:'RECHARGE-LUXE-122W', ref:'122W', name:'Libre', brand:'YSL', gender:'Femme', tier:'Recharge Luxe', size:15, price:17.9, group:'Femme Luxe' },
  { id:'RECHARGE-LUXE-131W', ref:'131W', name:'Good Girl', brand:'Carolina Herrera', gender:'Femme', tier:'Recharge Luxe', size:15, price:17.9, group:'Femme Luxe' },
  { id:'RECHARGE-LUXE-132W', ref:'132W', name:'My Way', brand:'Armani', gender:'Femme', tier:'Recharge Luxe', size:15, price:17.9, group:'Femme Luxe' },
  { id:'RECHARGE-LUXE-163W', ref:'163W', name:'Miutine', brand:'Miu Miu', gender:'Femme', tier:'Recharge Luxe', size:15, price:17.9, group:'Femme Luxe' },
  { id:'RECHARGE-LUXE-068M', ref:'068M', name:'Aventus', brand:'Creed', gender:'Homme', tier:'Recharge Luxe', size:15, price:17.9, group:'Homme Luxe' },
  { id:'RECHARGE-LUXE-094M', ref:'094M', name:'Sauvage', brand:'Dior', gender:'Homme', tier:'Recharge Luxe', size:15, price:17.9, group:'Homme Luxe' },
  { id:'RECHARGE-LUXE-113M', ref:'113M', name:'Sur La Route', brand:'Louis Vuitton', gender:'Homme', tier:'Recharge Luxe', size:15, price:17.9, group:'Homme Luxe' },
  { id:'RECHARGE-LUXE-136M', ref:'136M', name:'Dior Homme Intense', brand:'Dior', gender:'Homme', tier:'Recharge Luxe', size:15, price:17.9, group:'Homme Luxe' },
  { id:'RECHARGE-LUXE-164M', ref:'164M', name:'Paradigme', brand:'Prada', gender:'Homme', tier:'Recharge Luxe', size:15, price:17.9, group:'Homme Luxe' },
  { id:'RECHARGE-LUXE-044U', ref:'044U', name:'Silver Mountain', brand:'Creed', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-073U', ref:'073U', name:'Himalaya', brand:'Creed', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-099U', ref:'099U', name:'Mandarino di Amalfi', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-110U', ref:'110U', name:'Kirke', brand:'Tiziana Terenzi', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-114U', ref:'114U', name:'Ombre Nomade', brand:'Louis Vuitton', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-135U', ref:'135U', name:"Bois D'Argent", brand:'Dior', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-142U', ref:'142U', name:'Ombre Leather', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-109W', ref:'109W', name:"J'Adore L'Or", brand:'Dior', gender:'Femme', tier:'Recharge Luxe', size:15, price:17.9, group:'Femme Luxury' },
  { id:'RECHARGE-LUXE-123W', ref:'123W', name:'Good Girl Gone Bad', brand:'Kilian', gender:'Femme', tier:'Recharge Luxe', size:15, price:17.9, group:'Femme Luxury' },
  { id:'RECHARGE-LUXE-074M', ref:'074M', name:'Black Afgano', brand:'Nasomatto', gender:'Homme', tier:'Recharge Luxe', size:15, price:17.9, group:'Homme Luxury' },
  { id:'RECHARGE-LUXE-075M', ref:'075M', name:'X For Men', brand:'Clive Christian', gender:'Homme', tier:'Recharge Luxe', size:15, price:17.9, group:'Homme Luxury' },
  { id:'RECHARGE-LUXE-101U', ref:'101U', name:'Velvet Amber Skin', brand:'D&G', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-102U', ref:'102U', name:'Velvet Amber Sun', brand:'D&G', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-106U', ref:'106U', name:'Fucking Fabulous', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-111U', ref:'111U', name:'Lost Cherry', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-112U', ref:'112U', name:'Neroli Portofino', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-117U', ref:'117U', name:'Tobacco Vanille', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-170U', ref:'170U', name:'Baccarat Rouge 540', brand:'Maison F. Kurkdjian', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-124U', ref:'124U', name:'Zeta', brand:'Morph', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-125U', ref:'125U', name:'Sole di Positano', brand:'Acqua Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-126U', ref:'126U', name:'Soleil Blanc', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-127U', ref:'127U', name:'Oud Wood', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-128U', ref:'128U', name:'Vanille Fatale', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-129U', ref:'129U', name:'Erba Pura', brand:'Xerjoff', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-130U', ref:'130U', name:'Megamare', brand:'Orto Parisi', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-134U', ref:'134U', name:'Bitter Peach', brand:'Tom Ford', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-137U', ref:'137U', name:'XJ 1861 Naxos', brand:'Xerjoff', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-138U', ref:'138U', name:'Wood Whisper', brand:'Ojar', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-139U', ref:'139U', name:'Les Sables Roses', brand:'Louis Vuitton', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-141U', ref:'141U', name:'Turath', brand:'The Spirit of Dubai', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-143U', ref:'143U', name:'Vanilla Powder', brand:'Matiere Premiere', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-144U', ref:'144U', name:'Bianco Latte', brand:'Giardini di Toscana', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
  { id:'RECHARGE-LUXE-146U', ref:'146U', name:'Rouge', brand:'Pierre Balmain', gender:'Mixte', tier:'Recharge Luxe', size:15, price:17.9, group:'Mixte Luxury' },
];

export function isRechargeLuxe(p:Product){ return p.id.startsWith('RECHARGE-LUXE-'); }
export function isRechargeClassique(p:Product){ return p.id.startsWith('RECHARGE-CL-'); }
export function rechargeLuxeLabel(p:Product){ return isRechargeLuxe(p) ? `Recharge Luxe - ${p.name}` : isRechargeClassique(p) ? `Recharge Classique - ${p.name}` : p.name; }
export const FREE_SHIPPING_THRESHOLD = 100;
export const HANDOVER_CITIES = ['Houilles','Montesson','Sartrouville','Carrières-sur-Seine','Bezons','Maisons-Laffitte'];
export const DELIVERY_PRICES = { domicile: 4.5, 'main-propre': 2 } as const;
export type DeliveryMethod = keyof typeof DELIVERY_PRICES;
/** Tous les produits vendables, indexés par id (utilisé par le serveur pour vérifier les prix). */
// Recharges Classiques — une par parfum Classique, 15 ml à 11,90 €.
export const RECHARGE_CLASSIQUE_PRODUCTS: Product[] = ([
  ...CLASSIC_FEMME.map(([ref,name,brand])=>({ref,name,brand,gender:'Femme' as Gender,group:'Femme Classique'})),
  ...CLASSIC_HOMME.map(([ref,name,brand])=>({ref,name,brand,gender:'Homme' as Gender,group:'Homme Classique'})),
  ...CLASSIC_MIXTE.map(([ref,name,brand])=>({ref,name,brand,gender:'Mixte' as Gender,group:'Mixte Classique'})),
]).map(r=>({ id:`RECHARGE-CL-${r.ref}`, ref:r.ref, name:r.name, brand:r.brand, gender:r.gender, tier:'Recharge Classique' as Tier, size:15, price:11.9, group:r.group }));
export const PRODUCTS_BY_ID: Record<string,Product> = Object.fromEntries([...PRODUCTS, ...CASE_PRODUCTS, RECHARGE_PRODUCT, ...RECHARGE_LUXE_PRODUCTS, ...RECHARGE_CLASSIQUE_PRODUCTS].map(p=>[p.id,p]));
