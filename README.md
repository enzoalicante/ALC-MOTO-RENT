# ALC Moto Rent - site vitrine

Site statique (HTML + CSS + JS), sans build, sans dépendance. Espagnol / anglais / français.

## Structure

```
alc-moto-rent/
├── index.html      Page unique + tous les textes en ESPAGNOL
├── css/style.css   Design (couleurs en haut du fichier, variable --neon)
├── js/main.js      Numéro de téléphone + textes en ANGLAIS et FRANÇAIS + logique
├── img/            photos, logo, drapeaux, favicon.svg
├── video/          3 vidéos (section En ruta) + leurs images d'aperçu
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
4. **Textes** : espagnol dans `index.html`, anglais (bloc `EN`) et français (bloc `FR`) dans `js/main.js`, même clé `data-i18n`.

## Photos et vidéos

- `img/moto-costa.jpg` : photo de l'accueil
- `img/moto-lateral.jpg` : section "La moto" (format paysage 4:3)
- `img/moto-piloto.jpg` : section livraison
- `img/moto-ruta.jpg`, `img/moto-atardecer.jpg`, `img/moto-detalle.jpg`, `img/moto-gasolinera.jpg` : bandeau "En ruta" (clic = agrandir)
- `video/ruta1.mp4`, `ruta2.mp4`, `ruta3.mp4` : vidéos du bandeau "En ruta" (lecture auto sans son, bouton son), `ruta1-3.jpg` = image d'aperçu
- `img/logo-white.png` : logo en blanc pour le fond sombre (menu, accueil, contact, pied de page)
- `img/logo.png` : logo original en noir (pour impression ou fond clair)
- `img/flag-es.svg`, `flag-gb.svg`, `flag-fr.svg` : drapeaux du choix de langue

Plaques d'immatriculation floutées. Pour changer une photo, remplace le fichier en gardant le même nom
(environ 1600 px de large max, moins de 500 Ko). Vidéos : MP4 H.264, courtes (moins de 5 Mo chacune).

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

`https://ton-site.com/?lang=en` ouvre le site directement en anglais, `?lang=fr` en français (pratique pour Google Ads ou les réseaux sociaux).
