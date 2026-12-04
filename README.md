# ALC Moto Rent - site vitrine

Site statique (HTML + CSS + JS), sans build, sans dépendance. Espagnol / anglais.

## Structure

```
alc-moto-rent/
├── index.html      Page unique + tous les textes en ESPAGNOL
├── css/style.css   Design (couleurs en haut du fichier, variable --neon)
├── js/main.js      Numéro de téléphone + textes en ANGLAIS + logique
├── img/            photos + favicon.svg
└── README.md
```

## A modifier en premier

1. **Numéro WhatsApp / téléphone** : en haut de `js/main.js`
   - `phone: "34612345678"` (indicatif pays + numéro, sans `+` ni espaces)
   - `phoneDisplay: "+34 612 345 678"` (tel qu'affiché sur le site)
   Tous les boutons (WhatsApp, Appeler, barre mobile, bouton flottant) utilisent ce numéro.
   Numéro actuel : +34 628 52 70 35.
2. **Prix** : pour l'instant "Consúltanos / Ask us" (section Alquiler). Pour afficher un prix, remplace ce texte dans `index.html` et dans `js/main.js` (clé `plan.ask`).
3. **Réseaux sociaux (TikTok, Instagram, Facebook)** : en haut de `js/main.js`, bloc `social`. Colle le lien complet de chaque profil. Une icône sans lien ne s'affiche pas.
4. **Textes** : espagnol dans `index.html`, anglais dans `js/main.js` (même clé `data-i18n`).
   Espagnol dans `index.html`, anglais dans `js/main.js` (même clé `data-i18n`).

## Photos

- `img/cb500x.jpg` : photo de l'accueil + galerie (vue avant)
- `img/cb500x-maletas.jpg` : section "La moto" + galerie (valises et top case)
- `img/flyer.jpg` : flyer, dans la galerie
- `img/cb500x-furgoneta.jpg` : section livraison + galerie (moto devant le fourgon)
- `img/logo-white.png` : logo en blanc pour le fond sombre (menu, accueil, contact, pied de page)
- `img/logo.png` : logo original en noir (pour impression ou fond clair)
Plaques d'immatriculation floutées. Pour changer une photo, remplace le fichier en gardant le même nom
(format portrait 3:4, environ 1200 x 1600 px, moins de 400 Ko).

## Tester en local

Double-clic sur `index.html`, il s'ouvre dans le navigateur.

## Mettre sur GitHub

```
git init
git add .
git commit -m "Site ALC Moto Rent"
git branch -M main
git remote add origin https://github.com/TON-COMPTE/alc-moto-rent.git
git push -u origin main
```

## Hébergement gratuit (au choix)

- **Netlify** (le plus simple) : app.netlify.com > Add new site > Import from GitHub > choisis le repo > Deploy. Pas de commande de build, dossier de publication : `/`.
- **Vercel** : vercel.com > Add New Project > Import le repo > Framework "Other" > Deploy.
- **GitHub Pages** : dans le repo, Settings > Pages > Source "Deploy from a branch" > `main` / `(root)` > Save.

Chaque `git push` met le site à jour automatiquement. Pour un domaine perso (ex. alcmotorent.com), ajoute-le dans les réglages "Domain" de l'hébergeur.

## Lien direct en anglais

`https://ton-site.com/?lang=en` ouvre le site directement en anglais (pratique pour Google Ads ou les réseaux sociaux).
