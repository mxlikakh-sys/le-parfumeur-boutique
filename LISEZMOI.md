# Le ParfumeuR — mise en ligne sur Vercel

## 1. Mettre le site en ligne
1. Sur https://github.com, ouvre ton dépôt et remplace les fichiers par TOUT le contenu de ce dossier
   (index.html, package.json, api/, src/… — le contenu, pas le dossier lui-même).
   Supprime l'ancien fichier `vercel.json` s'il est encore dans le dépôt.
2. Vercel redéploie tout seul après chaque mise à jour du dépôt.

## 2. Brancher Stripe (obligatoire pour le bouton « Payer »)
1. Sur https://dashboard.stripe.com → Développeurs → Clés API → copie la **clé secrète** (`sk_live_…`).
   Pour essayer d'abord sans vrai argent : active le « mode test » et prends la clé `sk_test_…`.
2. Sur Vercel → ton projet → **Settings → Environment Variables** → ajoute :
   - Name : `STRIPE_SECRET_KEY`
   - Value : ta clé `sk_…`
3. Vercel → **Deployments** → sur le dernier déploiement, menu « ⋯ » → **Redeploy**.

⚠️ Ne mets JAMAIS la clé secrète dans le code ni sur GitHub : uniquement dans Vercel.

En mode test, paie avec la carte 4242 4242 4242 4242, date future, CVC au choix.

## 3. Voir les commandes
Chaque commande apparaît dans Stripe → **Paiements**. En ouvrant un paiement, tu vois
les articles, et dans « Métadonnées » : numéro LP-…, nom, téléphone, adresse, ville, code postal.
Pour que le client reçoive un reçu : Stripe → Paramètres → E-mails clients → « Paiements réussis ».
Bancontact / Apple Pay / Google Pay : à activer dans Stripe → Paramètres → Moyens de paiement.

## Gammes
- Classiques (Femme, Homme, Mixte) : 15 / 30 / 70 ml
- Luxe (Femme, Homme) : 15 / 30 / 70 ml
- Luxury (Femme, Homme, Mixte) : 15 / 50 ml, et 15 / 30 / 70 ml pour certains Mixte

## Modifier la boutique
- Produits et prix : `src/catalog.ts` (la boutique ET Stripe utilisent ces prix)
- Textes et mise en page : `src/App.tsx`
- Couleurs et polices : `src/index.css`
- Photos : `src/assets/` (fond de l'accueil : `hero-coffret-olfazeta.jpg`)

## Avis clients

Les avis sont stockés dans Upstash Redis (Vercel → Storage). Pour valider les avis : ouvrir le-parfumeur-boutique.vercel.app/#admin et entrer le mot de passe ADMIN_PASSWORD.
