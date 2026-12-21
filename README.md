# Site d'EirSpace

Site statique, sans dépendance. Ouvre `index.html` dans un navigateur pour le voir.

## Modifier le contenu

Il faut [Node.js](https://nodejs.org) 18 ou plus récent.

| Pour changer | Modifie |
|---|---|
| Un nouveau mandat ou un rôle | `source/equipes.mjs` |
| Une fusée, un drone, un résultat de vol | `source/histoire.mjs` |
| L’adresse de l’inventaire ou de la scannette | `INVENTAIRE` et `SCANNETTE`, en haut de `source/build.mjs` |
| Les liens vers le portfolio et le code de l'inventaire | `PORTFOLIO` et `CODE_INVENTAIRE`, au même endroit |
| Les textes des pages | `source/build.mjs` |
| Les couleurs et la mise en page | `assets/css/site.css` |

Lance ensuite :

    node source/build.mjs

Les pages `.html` à la racine sont régénérées : ne les modifie pas à la main. Le nombre de fusées lancées et le graphique des campagnes se calculent à partir de `histoire.mjs`.

Photos d'équipe : 480 x 600 px, `.webp`, dans `assets/img/equipe`.

## Modèle 3D de SkyFinder

`assets/3d` contient la visionneuse et les deux modèles (mode drone, mode avion). Le navigateur ne les charge que lorsque le modèle approche de l'écran. Si la 3D ne peut pas démarrer, un message et les images `skyfinder-mode-*.webp` la remplacent. Elles sont prises dans le modèle, sous l'angle de départ : à refaire si on change le modèle ou l'éclairage.

Le code de la visionneuse est dans `source/3d/viewer.js`. Pour la reconstruire après une modification, dans un dossier à part :

    npm install three@0.188.0 esbuild
    npx esbuild viewer.js --bundle --minify --format=iife --legal-comments=eof --outfile=skyfinder-3d.js

## Mise en ligne

Copie tout le contenu de ce dossier à la racine du dépôt GitHub Pages. Les anciennes adresses (`rocket.html`, `team.html`, etc.) renvoient vers les nouvelles pages.

Les liens s'écrivent sans `.html` (`href="histoire"`) : GitHub Pages trouve le fichier tout seul. Quand le site est ouvert depuis un dossier, `site.js` remet l'extension.

Police : Archivo, licence SIL OFL (`assets/fonts/ARCHIVO-LICENCE.txt`).
