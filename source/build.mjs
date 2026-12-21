// Fabrique le site : « node source/build.mjs » écrit les pages .html à la racine du dossier.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { saisons } from './histoire.mjs';
import { mandats, presidences } from './equipes.mjs';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://eirspace.fr/';
const MAIL = 'eirspaceteam@gmail.com';
const INSTA = 'https://www.instagram.com/eirspace_', LINKEDIN = 'https://www.linkedin.com/company/eirspace-em';
const TELEGRAM = 'https://t.me/Eirspace_EMMK', GITHUB = 'https://github.com/EIRSPACE-2024';

// Taille réelle des images .webp, pour réserver leur place et éviter les sauts de page
function taille(fichier) {
  const b = readFileSync(join(racine, 'assets/img', fichier)), t = b.toString('latin1', 12, 16);
  if (t === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
const img = (fichier, alt, plus = 'loading="lazy"') => {
  const [l, h] = taille(fichier);
  return `<img src="assets/img/${fichier}" alt="${alt}" width="${l}" height="${h}" ${plus}>`;
};
const photo = (nom, alt, plus) => img(`photos/${nom}.webp`, alt, plus);

// Le système d'inventaire tourne sur son propre serveur : le site n'en donne que la porte d'entrée
const INVENTAIRE = 'https://inventaire.eirspace.fr/', SCANNETTE = 'https://inventaire.eirspace.fr/scannette/';
// SkyFinder sur le portfolio d'Aamir Asmal, et le code du projet d'inventaire
const PORTFOLIO = 'https://portfolio.aamirasmal.fr/projet?p=skyfinder', CODE_INVENTAIRE = 'https://github.com/aamirasmal15/multi-inventory-system';

const projets = saisons.flatMap((s) => s.projets);
const vols = projets.filter((p) => p.vol);
const nominaux = vols.filter((p) => p.vol === 'nominal').length;

const onglets = [['skyfinder', 'SkyFinder'], ['fusees', 'Fusées'], ['drones', 'Drones'], ['astronomie', 'Astronomie'], ['histoire', 'Histoire'], ['equipe', 'Équipe'], ['contact', 'Contact'], ['inventaire', 'Inventaire']];

// Typographie française : apostrophes courbes, espaces insécables avant la ponctuation double et les unités
const typo = (t) => t.replace(/'/g, '’').replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d{3}\b|(?:m|s|kg|km|mm|cm³|MHz|GHz|m\/s|N·s)(?![\wéè]))/g, '$1\u00a0');
const typoHtml = (h) => h.replace(/>([^<]+)</g, (_, t) => `>${typo(t)}<`);

// ton : 'noir' pour un en-tête noir, accordé au haut de la page
// Données lues par Google (schema.org) : l'association, le site, la page, et la vidéo de SkyFinder
const association = {
  '@type': 'Organization', '@id': SITE + '#association', name: 'EirSpace', alternateName: ['EIRSPACE', 'EirSpace ENSEIRB-MATMECA'], url: SITE, logo: SITE + 'assets/img/manifest-icon-512.png', image: SITE + 'assets/img/partage.jpg',
  description: "Association aérospatiale étudiante de l'ENSEIRB-MATMECA : fusées, drones et astronomie.", email: MAIL, foundingDate: '2010', sameAs: [INSTA, LINKEDIN, GITHUB, TELEGRAM],
  parentOrganization: { '@type': 'CollegeOrUniversity', name: 'ENSEIRB-MATMECA', url: 'https://enseirb-matmeca.bordeaux-inp.fr/fr' },
  address: { '@type': 'PostalAddress', streetAddress: '1 avenue du Docteur Albert Schweitzer', postalCode: '33400', addressLocality: 'Talence', addressRegion: 'Nouvelle-Aquitaine', addressCountry: 'FR' },
};
const donnees = (nom, titre, description, url, image) => {
  const graphe = [association, { '@type': 'WebSite', '@id': SITE + '#site', name: 'EirSpace', url: SITE, inLanguage: 'fr-FR', publisher: { '@id': SITE + '#association' } },
    { '@type': 'WebPage', '@id': url + '#page', url, name: titre, description, inLanguage: 'fr-FR', isPartOf: { '@id': SITE + '#site' }, about: { '@id': SITE + '#association' }, primaryImageOfPage: image }];
  if (nom !== 'index') graphe.push({ '@type': 'BreadcrumbList', itemListElement: [['Accueil', SITE], [Object.fromEntries(onglets)[nom] || 'Mentions légales', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
  if (nom === 'skyfinder') graphe.push({ '@type': 'VideoObject', name: 'SkyFinder en vol', description: "Vol d'essai de SkyFinder en mode drone, les ailes repliées.", thumbnailUrl: SITE + 'assets/img/photos/skyfinder-vol.webp', contentUrl: SITE + 'assets/video/skyfinder-vol.mp4', uploadDate: '2026-12-21T23:30:00+01:00', duration: 'PT13S', publisher: { '@id': SITE + '#association' } });
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graphe })}</script>\n`;
};
// Image affichée quand on partage la page : partage-<page>.jpg si elle existe, sinon partage.jpg (1200 x 630)
const partage = { skyfinder: "SkyFinder en mode avion, image de synthèse", fusees: "Beaujol'Eirb quitte sa rampe de lancement", drones: 'Le drone EirSpace en vol à la finale DroneLoad 2026' };
const page = (nom, titre, description, corps, ton = '') => {
  const logo = ton === 'noir' ? 'blanc' : 'noir';
  titre = typo(titre); description = typo(description); corps = typoHtml(corps);
  const url = SITE + (nom === 'index' ? '' : nom), image = `${SITE}assets/img/partage${partage[nom] ? '-' + nom : ''}.jpg`;
  writeFileSync(join(racine, nom + '.html'), `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titre}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
${nom === '404' ? '' : '<meta name="robots" content="index,follow,max-image-preview:large">\n'}<meta property="og:type" content="website"><meta property="og:site_name" content="EirSpace"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${titre}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${typo(partage[nom] || "EirSpace, association aérospatiale de l'ENSEIRB-MATMECA")}">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#ffffff">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml"><link rel="icon" href="assets/img/favicon-32x32.png" sizes="32x32">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png"><link rel="manifest" href="manifest.webmanifest">
<link rel="stylesheet" href="assets/css/site.css?v=6">
${nom === '404' ? '' : donnees(nom, titre, description, url, image)}</head>
<body${ton ? ` class="ton-${ton}"` : ''}>
<a class="aller" href="#contenu">Aller au contenu</a>
<header class="tete"><div class="dans">
<a class="marque" href="./" aria-label="EirSpace, accueil"><img src="assets/img/embleme-${logo}.svg" alt="" width="40" height="44"><img src="assets/img/nom-${logo}.svg" alt="" width="160" height="11"></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav class="nav" id="nav" aria-label="Navigation principale">${onglets.map(([f, t]) => `<a href="${f}"${f === nom ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
</div></header>
<main id="contenu">
${corps}
</main>
<footer class="pied"><div class="dans">
<div class="haut">
<div><img src="assets/img/embleme-blanc.svg" alt="EirSpace" width="83" height="92" loading="lazy"></div>
<ul>${onglets.slice(0, 4).map(([f, t]) => `<li><a href="${f}">${t}</a></li>`).join('')}</ul>
<ul>${onglets.slice(4).map(([f, t]) => `<li><a href="${f}">${t}</a></li>`).join('')}<li><a href="mentions-legales">Mentions légales</a></li></ul>
<address>ENSEIRB-MATMECA<br>1 avenue du Docteur Albert Schweitzer<br>33400 Talence<br><a href="mailto:${MAIL}">${MAIL}</a></address>
</div>
<div class="bas"><span>EirSpace, association loi 1901</span><span><a href="${INSTA}">Instagram</a> &nbsp; <a href="${LINKEDIN}">LinkedIn</a> &nbsp; <a href="${TELEGRAM}">Telegram</a> &nbsp; <a href="${GITHUB}">GitHub</a></span></div>
</div></footer>
<script src="assets/js/site.js?v=6"></script>
</body>
</html>
`);
};

const AUDE = "Photo : Aude Meunier, Planète Sciences, C'Space 2026.";
const modes = {
  drone: 'Ailes repliées le long du fuselage. Il décolle à la verticale, comme un quadricoptère.',
  avion: 'Ailes déployées, 2,1 m d’envergure. Il vole comme un avion.',
};
// Modèle 3D de SkyFinder. Les images ne servent que de secours : elles s'affichent
// seulement si la 3D ne peut pas démarrer.
const rendus = `<div class="vues"><p class="attente" role="status">Chargement du modèle 3D…</p><p class="invite">Glisse pour le faire tourner</p>${photo('skyfinder-mode-avion', 'SkyFinder ailes déployées, en mode avion', 'class="avion" loading="lazy"')}${photo('skyfinder-mode-drone', 'SkyFinder ailes repliées, en mode drone', 'class="drone" loading="lazy"')}</div>`;
const reglage = `<div class="reglage"><div class="choix" role="group" aria-label="Mode de vol"><button type="button" data-mode="drone" data-dit="${modes.drone}" aria-pressed="false">Mode drone</button><button type="button" data-mode="avion" data-dit="${modes.avion}" aria-pressed="true">Mode avion</button></div>
<p class="dit" aria-live="polite">${modes.avion}</p></div>`;
const bascule = `<div class="bascule" data-mode="avion">${rendus}${reglage}</div>`;
const maquette = `<div class="bascule" data-mode="drone">${rendus}</div>`;
const titrePage = (h, p) => `<section class="titre"><div class="dans"><h1>${h}</h1><p class="intro">${p}</p></div></section>`;
const appel = `<section class="bande appel"><div class="dans"><div><h2>Soutenir EirSpace</h2><p>On cherche du matériel, des heures d'usinage, des conseils et des financements pour nos fusées et nos drones.</p></div><p class="boutons"><a class="bouton" href="contact#partenaires">Devenir partenaire</a></p></div></section>`;

/* ---------- Accueil ---------- */
page('index', "EirSpace, association aérospatiale ENSEIRB-MATMECA, Bordeaux", "EirSpace est l'association aérospatiale étudiante de l'ENSEIRB-MATMECA (Bordeaux INP), à Talence. Fusées, drones et astronomie depuis 2010.", `
<section class="ouverture">
<picture><source media="(max-width:900px)" srcset="assets/img/photos/hero-mobile.webp">${photo('hero-large', "La mini-fusée Beaujol'Eirb en vol au-dessus du camp de Ger", 'fetchpriority="high"')}</picture>
<div class="dans"><h1>On construit des fusées et des drones, puis on les fait voler.</h1>
<p>EirSpace est l'association aérospatiale de l'ENSEIRB-MATMECA, à Talence, près de Bordeaux.</p>
<p class="boutons"><a class="bouton" href="contact">Nous rejoindre</a><a class="bouton clair" href="contact#partenaires">Devenir partenaire</a></p>
<p class="vol">Beaujol'Eirb en vol, C'Space, 15 juillet 2026.<br>Photo : Aude Meunier, Planète Sciences</p></div>
</section>
<section class="bande"><div class="dans"><p class="enonce">Depuis 2010, EirSpace a lancé ${vols.length} fusées, dont ${nominaux} en vol nominal. Déméter, montée à 1 650 m, a reçu le Prix CNES 2017.</p></div></section>
<section class="bande noir"><div class="dans duo">
<div><h2>SkyFinder, un avion qui devient drone</h2>
<p class="intro">On est quatre à le construire. Il décolle comme un drone, puis doit ouvrir ses ailes en vol pour aller plus loin. On l'a imaginé pour chercher des victimes après un séisme.</p>
<a class="suite" href="skyfinder">Découvrir SkyFinder</a></div>
${bascule}
</div></section>
<section class="bande"><div class="dans"><h2>Nos trois pôles</h2>
<div class="poles">
<a class="pole" href="fusees">${photo('decollage-beaujoleirb', "Beaujol'Eirb quitte sa rampe de lancement")}<h3>Fusées</h3><p>Des mini-fusées construites en un an, et des fusées expérimentales qui en demandent deux ou trois. On les lance au C'Space.</p></a>
<a class="pole" href="drones">${photo('droneload-2026', 'Le drone EirSpace en vol à la finale DroneLoad 2026')}<h3>Drones</h3><p>Des drones autonomes pour le concours DroneLoad, et du pilotage FPV.</p></a>
<a class="pole" href="astronomie">${photo('light-painting', 'Le nom EirSpace écrit à la lumière pendant une soirée astronomie')}<h3>Astronomie</h3><p>Des soirées d'observation avec notre propre matériel, ouvertes aux débutants.</p></a>
</div></div></section>
<section class="bande"><div class="dans duo haut">
<figure>${photo('beaujoleirb', "Deux membres de l'équipe avec Beaujol'Eirb avant le lancement")}<figcaption class="credit">Beaujol'Eirb avant son lancement. ${AUDE}</figcaption></figure>
<div><h2>La saison 2025-2026</h2><ul class="liste">
<li><h3>Beaujol'Eirb a réussi son vol</h3><p>Notre fusée en forme de bouteille a volé le 15 juillet au C'Space, et son parachute s'est ouvert.</p></li>
<li><h3>Missile Sol-Eirb est retombée sans parachute</h3><p>Elle avait passé les qualifications et décollé le même jour que Beaujol'Eirb.</p></li>
<li><h3>Troisièmes à DroneLoad</h3><p>C'est le concours de drones autonomes de Planète Sciences et Safran. La finale avait lieu en juin.</p></li>
<li><h3>SkyFinder a décollé</h3><p>Il tient en l'air en mode drone. Le basculement des ailes marche au sol, pas encore en vol.</p></li>
</ul><a class="suite" href="histoire">Toute l'histoire depuis 2010</a></div>
</div></section>
<section class="bande"><div class="dans duo inverse">
<figure>${photo('equipe-2026', "L'équipe EirSpace devant l'école, avec le drapeau de l'association")}</figure>
<div><h2>Pas besoin de s'y connaître</h2><p class="intro">On fait de l'électronique, du code, de la mécanique. Tout ça s'apprend sur les projets, avec ceux qui sont là depuis plus longtemps. Écris-nous pour savoir quand passer au local.</p><a class="suite" href="equipe">Voir l'équipe</a></div>
</div></section>
${appel}`);

/* ---------- SkyFinder ---------- */
page('skyfinder', 'SkyFinder, le drone à ailes basculantes | EirSpace', "SkyFinder décolle à la verticale et doit déployer ses ailes en vol pour devenir un avion. Un projet étudiant d'EirSpace, à l'ENSEIRB-MATMECA.", `
<section class="scene noir bascule" data-mode="avion">${rendus}
<div class="dans"><div class="texte"><h1>SkyFinder</h1><p class="intro">Un drone décolle de n'importe où, mais ne va pas loin. Un avion va loin, mais il lui faut une piste. SkyFinder replie ses ailes pour faire les deux.</p>
<p class="boutons"><a class="bouton" href="#vol">Voir le vol d'essai</a></p></div>
${reglage}</div>
</section>
<section class="film" id="vol"><video muted loop playsinline preload="none" poster="assets/img/photos/skyfinder-vol.webp" width="1600" height="900" aria-label="SkyFinder en vol stationnaire, vu du dessous" data-src="assets/video/skyfinder-vol.mp4" data-mobile="assets/video/skyfinder-vol-mobile.mp4"></video>
<div class="dans"><h2>SkyFinder en vol</h2><p>Un vol d'essai en mode drone, les ailes repliées.</p>
<p class="boutons"><a class="bouton" href="https://youtu.be/XL2R9X-Kn7s">Voir la vidéo sur YouTube</a><button class="bouton clair lecture" type="button" hidden>Mettre en pause</button></p></div></section>
<section class="bande"><div class="dans"><p class="enonce">On l'a imaginé pour les premières heures après un séisme, quand il faut retrouver des victimes vite et sur une grande zone.</p>
<div class="colonnes">
<div><h3>Il vole en mode drone</h3><p>Le prototype décolle à la verticale et tient le stationnaire. On l'a commencé en octobre 2025, pour le Dassault UAV Challenge.</p></div>
<div><h3>Ses ailes basculent au sol</h3><p>Il leur faut six secondes pour passer d'un mode à l'autre. <a href="https://youtu.be/gKy4MuX4DOw">Voir le mécanisme en vidéo</a></p></div>
<div><h3>Il reste à le faire en vol</h3><p>On s'y prépare en simulation. L'essai réel est visé pour le printemps 2027, avant une mission en autonomie avec une caméra thermique.</p></div>
</div></div></section>
<section class="bande"><div class="dans"><figure class="large">${photo('skyfinder-rendu-nuages', 'SkyFinder en mode avion au-dessus des montagnes')}<figcaption class="credit">Image de synthèse, faite à partir de notre modèle Fusion 360.</figcaption></figure></div></section>
<section class="bande"><div class="dans"><h2>Le mécanisme des ailes</h2>
<p class="intro">Chaque aile tourne de 90 degrés autour d'un seul pivot. Il a fallu plusieurs essais pour trouver comment la tirer.</p>
<div class="colonnes legendes">
<figure>${photo('skyfinder-cable', 'Le servomoteur tire sur un câble noué au coulisseau')}<figcaption>D'abord avec un câble. Il se détendait dès 500 mm de course, et l'autre piste, une vis, était trop lente.</figcaption></figure>
<figure>${photo('skyfinder-banc-mecanisme', "Le banc d'essai du mécanisme, avec une seule aile")}<figcaption>On monte alors un banc avec une seule aile, pour régler le mouvement avant de fabriquer le reste.</figcaption></figure>
<figure>${photo('skyfinder-courroie', 'La courroie GT2 et son tendeur')}<figcaption>Une courroie GT2 avec un tendeur a remplacé le câble. C'est la solution qu'on a gardée.</figcaption></figure>
</div></div></section>
<section class="bande noir"><div class="dans duo haut">
<div><h2>Fiche technique</h2><dl class="fiche">
<div><dt>Envergure</dt><dd>2,1 m, ailes déployées</dd></div>
<div><dt>Basculement</dt><dd>6 s d'un mode à l'autre</dd></div>
<div><dt>Rotors</dt><dd>4, portés par les ailes</dd></div>
<div><dt>Matériaux</dt><dd>PLA, et PLA chargé de carbone au pivot</dd></div>
<div><dt>Contrôleur de vol</dt><dd>Pixhawk 6C, sous PX4</dd></div>
<div><dt>Calculateur</dt><dd>Raspberry Pi 5, ROS 2 Humble</dd></div>
<div><dt>Liaison au sol</dt><dd>MAVLink sur Wi-Fi, QGroundControl</dd></div>
<div><dt>Profil d'aile</dt><dd>NACA 4412</dd></div>
</dl></div>
<figure>${photo('skyfinder-chaine-de-vol', "SkyFinder vu de dessus, fuselage ouvert sur l'électronique de vol")}<figcaption class="credit">Le prototype vu de dessus, fuselage ouvert.</figcaption></figure>
</div></section>
<section class="bande"><div class="dans duo">
<div><h2>Le choix de l'aile</h2><p class="intro">Le moment délicat, c'est la transition. Les rotors ne portent plus assez, et l'avion n'a pas encore pris sa vitesse. On a retenu le profil NACA 4412 parce qu'il porte bien à basse vitesse. Louis Escot, élève à MATMECA, a fait les calculs, d'abord en 2D sur le profil, puis en 3D sur l'appareil complet.</p></div>
<figure>${photo('skyfinder-cfd-maillage', "Maillage de calcul autour de SkyFinder")}<figcaption class="credit">Le maillage de calcul, plus fin près de la surface. Calculs : Louis Escot.</figcaption></figure>
</div></section>
<section class="bande"><div class="dans duo inverse">
<figure>${photo('skyfinder-airexpo-equipe', "Six membres d'EirSpace autour de SkyFinder, devant le stand de l'association")}</figure>
<div><h2>À Airexpo</h2><p class="intro">En mai 2026, on a présenté SkyFinder sur notre stand, ailes ouvertes, à côté des fusées de l'association.</p></div>
</div></section>
<section class="bande"><div class="dans"><h2>L'équipe SkyFinder</h2><div class="membres quatuor">${[['Aamir Asmal', 'Chef de projet, mécatronique', 'aamir-asmal'], ['Ilona Leroy', 'Mécatronique', 'ilona-leroy'], ['Maxime Lesca', 'Informatique embarquée, PX4', 'maxime-lesca'], ['Tanguy Renaudin', 'Informatique embarquée, PX4', 'tanguy-renaudin']].map(([n, r, f]) => `<div>${img(`equipe/2026-2027-${f}.webp`, n)}<h3>${n}</h3><p>${r}</p></div>`).join('')}</div></div></section>
<section class="bande noir incruste"><div class="dans duo">
<div><h2>Le projet en détail</h2><p class="intro">Aamir, le chef de projet, raconte SkyFinder sur son portfolio, avec les calculs et les vidéos.</p><p class="boutons"><a class="bouton" href="${PORTFOLIO}">Voir son portfolio</a></p></div>
<a class="apercu" href="${PORTFOLIO}" tabindex="-1" aria-hidden="true">${photo('skyfinder-portfolio', '')}</a>
</div></section>
${appel}`, 'noir');

/* ---------- Fusées ---------- */
const fusee = (c) => `<svg class="${c}" viewBox="0 0 20 44" aria-hidden="true"><path d="M10 1.5C13.5 7 14 11 14 15v17l4.5 6v3.5L14 39H6l-4.5 2.5V38L6 32V15c0-4 .5-8 4-13.5z"/></svg>`;
const classe = { nominal: 'n', balistique: 'b', torche: 'b', lance: 'l' };
const ans = [...new Set(vols.map((v) => v.an))].sort();
const issues = ['nominal', 'lance', 'balistique', 'torche'];
const dit = { nominal: 'vol nominal', balistique: 'vol balistique', torche: 'parachute en torche', lance: 'vol réalisé, résultat non archivé' };
page('fusees', "Fusées étudiantes à Bordeaux : mini-fusées et fusex | EirSpace", "Mini-fusées et fusées expérimentales conçues par les étudiants d'EirSpace, à l'ENSEIRB-MATMECA, et lancées au C'Space avec le CNES et Planète Sciences.", `
${titrePage('Nos fusées', "On les dessine et on les fabrique pendant l'année scolaire. En juillet, on les emmène au C'Space, la campagne de lancement du CNES et de Planète Sciences. Il faut d'abord passer les qualifications, et ensuite seulement on lance.")}
<figure class="pleine">${photo('pas-de-tir', "Le pas de tir du C'Space au camp de Ger", 'fetchpriority="high"')}<figcaption class="credit">Le pas de tir au camp de Ger, près de Tarbes. ${AUDE}</figcaption></figure>
<section class="bande"><div class="dans duo haut">
<div><h2>La mini-fusée</h2><p class="intro">C'est souvent par là qu'on commence. Le plus dur, c'est d'ouvrir le parachute au bon moment, au sommet de la trajectoire.</p>
<dl class="fiche"><div><dt>Hauteur</dt><dd>1,20 m au maximum</dd></div><div><dt>Masse</dt><dd>2,4 kg au maximum</dd></div><div><dt>Propulseur</dt><dd>Cariacou, 150 N·s en 0,95 s</dd></div><div><dt>Sortie de rampe</dt><dd>20 m/s</dd></div></dl></div>
<div><h2>La fusée expérimentale</h2><p class="intro">Plus grande et plus lourde, elle emporte une expérience à bord. Une équipe y passe deux ou trois ans.</p>
<dl class="fiche"><div><dt>Première</dt><dd>Héra, 2,10 m et 12,4 kg, en 2013</dd></div><div><dt>Record mesuré</dt><dd>Déméter, 1 650 m en 2017</dd></div><div><dt>Distinction</dt><dd>Prix CNES 2017, pour Déméter</dd></div><div><dt>En cours</dt><dd>Tube carbone, jauges de déformation et télémétrie en direct</dd></div></dl></div>
</div></section>
<section class="bande"><div class="dans"><h2>${nominaux} vols nominaux sur ${vols.length} lancements</h2><p class="intro">Un vol est nominal quand la fusée monte comme prévu et redescend sous parachute. Quand ça rate, c'est en général le parachute.</p>
<ol class="campagnes">${ans.map((a) => { const v = vols.filter((x) => x.an === a).sort((x, y) => issues.indexOf(y.vol) - issues.indexOf(x.vol)); return `<li title="${v.map((x) => `${x.nom} : ${dit[x.vol]}`).join(', ')}">${v.map((x) => fusee(classe[x.vol])).join('')}<span><i>20</i>${a - 2000}</span></li>`; }).join('')}</ol>
<ul class="legende"><li>${fusee('n')}Vol nominal</li><li>${fusee('b')}Parachute non ouvert ou en torche</li><li>${fusee('l')}Résultat non archivé</li></ul>
<p class="credit">D'après nos attestations de vol et nos archives. Il manque les années pour lesquelles on n'a rien retrouvé.</p></div></section>
<section class="bande"><div class="dans"><h2>Riah quitte sa rampe</h2><div class="trois defile"><figure>${photo('riah-1', 'Riah en rampe')}<figcaption class="credit">En rampe</figcaption></figure><figure>${photo('riah-2', 'Mise à feu de Riah')}<figcaption class="credit">Mise à feu</figcaption></figure><figure>${photo('riah-3', 'Décollage de Riah')}<figcaption class="credit">Décollage</figcaption></figure></div>
<p class="credit">Vol nominal, C'Space 2016. Photos : Antoine Renaud.</p><a class="suite" href="histoire">Voir toutes nos fusées</a></div></section>
${appel}`);

/* ---------- Drones ---------- */
page('drones', "Drones autonomes et FPV à Bordeaux | EirSpace", "Le pôle drone d'EirSpace, à l'ENSEIRB-MATMECA : drones autonomes, troisième place à DroneLoad 2026, projet SkyFinder et pilotage FPV.", `
${titrePage('Nos drones', "On fabrique des drones autonomes pour le concours DroneLoad, on fait du FPV, et on développe SkyFinder, un drone qui se transforme en avion.")}
<figure class="pleine">${photo('droneload-2026', 'Le drone EirSpace en vol à la finale DroneLoad 2026', 'fetchpriority="high"')}<figcaption class="credit">Finale DroneLoad 2026, chez Safran.</figcaption></figure>
<section class="bande"><div class="dans duo haut">
<div><h2>DroneLoad</h2><p class="intro">Planète Sciences et Safran organisent chaque année ce concours de drones autonomes. EirSpace y participe depuis la première édition, en 2018.</p></div>
<ul class="liste" style="margin-top:0"><li><h3>2026 : troisième place</h3><p>Thème « Transporte, coopère et explore », avec une équipe menée par Maxime Lesca.</p></li><li><h3>2024 : participation</h3><p>L'équipe drone était au concours, mais on n'a pas gardé trace du résultat.</p></li><li><h3>2018 : troisième place</h3><p>Ikran était le seul drone du concours à voler entièrement en automatique.</p></li></ul>
</div></section>
<section class="bande noir"><div class="dans duo"><div><h2>SkyFinder</h2><p class="intro">C'est le plus gros projet du pôle. Ici, il est en mode drone, les ailes repliées le long du fuselage. L'étape suivante est de les ouvrir en plein vol.</p><a class="suite" href="skyfinder">Voir le projet SkyFinder</a></div>${maquette}</div></section>
<section class="bande"><div class="dans"><h2>À l'atelier et en vol</h2><div class="colonnes legendes">
<figure>${photo('atelier-drone', "Deux membres assemblent un drone")}<figcaption>On imprime les châssis en 3D, puis on soude, on câble et on règle les moteurs nous-mêmes.</figcaption></figure>
<figure>${photo('voliere', "La volière d'essais du concours")}<figcaption>La volière du concours. Le drone doit s'y repérer et accomplir sa mission sans pilote.</figcaption></figure>
<figure>${img('projets/hunter.webp', 'Le drone Hunter en vol')}<figcaption>Hunter, un drone de 2017. Cette année, Marco Cirou s'occupe du FPV, où l'on pilote avec des lunettes vidéo.</figcaption></figure>
</div><a class="suite" href="histoire">Tous nos drones depuis 2012</a></div></section>
${appel}`);

/* ---------- Astronomie ---------- */
page('astronomie', "Astronomie à Bordeaux et Talence | EirSpace", "Soirées d'observation, astrophotographie et sorties en observatoire avec EirSpace, l'association aérospatiale de l'ENSEIRB-MATMECA. Débutants bienvenus.", `
<section class="astre noir">${photo('lune', 'La Lune photographiée au télescope', 'fetchpriority="high"')}<div class="dans"><h1>Observer le ciel, loin de la ville</h1><p class="intro">On sort les télescopes le soir, là où il fait vraiment nuit. Tu peux venir sans rien y connaître, on t'explique sur place.</p><p class="credit">La Lune, photographiée par le pôle astronomie.</p></div></section>
<figure class="pleine noir">${photo('light-painting', 'Le nom EirSpace écrit à la lumière dans la nuit')}<figcaption class="credit" style="padding-bottom:16px">Pose longue pendant une soirée d'observation. Photo : Pixeirb, club photo de l'ENSEIRB-MATMECA.</figcaption></figure>
<section class="bande"><div class="dans duo inverse"><figure>${photo('observatoire', "Des membres d'EirSpace devant une coupole d'observatoire")}<figcaption class="credit">Sortie en observatoire.</figcaption></figure>
<div><h2>Ce qu'on y fait</h2><p class="intro">On observe surtout la Lune et les planètes, et le ciel profond quand la météo le permet. On a une monture équatoriale et plusieurs instruments.</p><p class="intro">Certains en profitent pour faire des photos, de la simple pose longue jusqu'à l'astrophotographie au télescope. On organise aussi des conférences. En avril 2026, c'était sur les pulsars.</p></div></div></section>
<section class="bande"><div class="dans"><h2>Venir à la prochaine soirée</h2><p class="intro">On annonce les dates sur Instagram et Telegram. Cette année, c'est Yannis Lefort qui s'occupe du pôle.</p><p class="boutons"><a class="bouton" href="${TELEGRAM}">Rejoindre le Telegram</a><a class="bouton clair" href="${INSTA}">Suivre sur Instagram</a></p></div></section>`, 'noir');

/* ---------- Histoire ---------- */
const types = { minif: 'Mini-fusée', fusex: 'Fusée expérimentale', drone: 'Drone', autre: 'Autre projet' };
const engin = (e) => {
  const im = e.photo ? photo(e.photo, e.nom) : e.img ? img(`projets/${e.img}.webp`, e.nom) : '';
  const etat = [e.vol && dit[e.vol], e.etat].filter(Boolean).join(', ');
  return `<article class="engin${im ? '' : ' sans'}${e.large ? ' grand' : ''}${e.vedette ? ' vedette' : ''}" data-type="${e.type}">${im}<div><h3>${e.lien ? `<a href="${e.lien}">${e.nom}</a>` : e.nom}</h3><p class="etat">${types[e.type]}${etat ? `, <b>${etat[0].toLowerCase() + etat.slice(1)}</b>` : ''}</p><p class="texte">${e.texte}</p></div></article>`;
};
page('histoire', "Histoire d'EirSpace : fusées et drones depuis 2010", "Toutes les fusées, tous les drones et les projets d'EirSpace, l'association aérospatiale de l'ENSEIRB-MATMECA, saison par saison depuis 2010.", `
${titrePage("Seize ans de projets", "Toni Youssef fonde le club en février 2010, avec Jérémie Prades et Khalil Sifeddine. Ils sont six, rangent leur matériel dans une armoire et construisent deux mini-fusées. Le club devient une association en avril 2017.")}
<section class="bande" style="padding-top:0"><div class="dans">
<div class="filtres" role="group" aria-label="Filtrer les projets" style="margin:0 0 clamp(36px,4vw,56px)">${[['tout', 'Tout'], ['minif', 'Mini-fusées'], ['fusex', 'Fusées expérimentales'], ['drone', 'Drones'], ['autre', 'Autres projets']].map(([t, n], i) => `<button type="button" data-type="${t}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
<div class="saisons"><svg class="trajectoire" aria-hidden="true" focusable="false"><defs><path id="etoile" d="M -0.2 -16.2 C -0.3 -15.9 -0.5 -14.8 -0.5 -13.9 C -0.9 -10.1 -2 -4.6 -2.8 -3.6 C -3.6 -2.4 -6.3 -1.6 -11 -1 C -14.4 -0.5 -15.7 -0.2 -15.4 0 C -14.9 0.3 -12.7 0.6 -10.2 0.8 C -4.3 1.3 -2.3 2.6 -1.7 6 C -1.2 8.8 -0.7 12 -0.3 15.7 C -0.1 17.2 0.3 16.6 0.4 14.6 C 0.9 9.2 1.7 4.4 2.5 3.3 C 3.4 2.1 6.7 0.8 9.3 0.8 C 10.7 0.8 15.2 0.1 15.4 -0.1 C 15.6 -0.2 12.8 -0.7 7.3 -1.6 C 2.3 -2.3 1.4 -3.9 0.6 -13.3 C 0.5 -14.8 0.3 -16.2 0.2 -16.4 L 0 -16.7 -0.2 -16.2Z"/></defs><path class="prevue"/><path class="volee"/><g class="points"></g><path class="sillage"/><use class="astre-vol" href="#etoile"/></svg>
${saisons.map((s, i) => `<section class="saison${i % 2 ? ' droite' : ''}" id="s${s.annee}"><div><h2>${s.annee}</h2><p>${s.titre}</p></div><div class="engins">${s.projets.map(engin).join('')}</div></section>`).join('\n')}
</div></div></section>
${appel}`);

/* ---------- Équipe ---------- */
const carte = (m) => `<div>${m.photo ? img(`equipe/${m.photo}.webp`, m.nom) : '<div class="vide"></div>'}<h3>${m.nom}</h3><p>${m.role}<br>${m.filiere}</p></div>`;
page('equipe', "L'équipe 2026-2027 | EirSpace, ENSEIRB-MATMECA", "Le bureau 2026-2027 d'EirSpace et les équipes précédentes : les étudiants qui font vivre l'association aérospatiale de l'ENSEIRB-MATMECA.", `
${titrePage(`L'équipe ${mandats[0].annee}`, "On est quinze à faire tourner l'association cette année, pour une soixantaine de membres actifs.")}
<section class="bande" style="padding-top:0"><div class="dans"><div class="membres" style="margin-top:0">${mandats[0].membres.map(carte).join('')}</div></div></section>
${mandats.slice(1).map((m, i) => `<section class="bande"><div class="dans"><h2>${m.annee}</h2><div class="membres petits">${m.membres.map(carte).join('')}</div></div></section>`).join('\n')}
<section class="bande"><div class="dans duo haut"><div><h2>Celles et ceux qui ont présidé EirSpace</h2><p class="intro">Tu as fait partie d'un bureau qui manque ici ? Écris-nous, on complète.</p></div><ul class="presidences" style="columns:1;margin:0">${presidences.map(([a, n]) => `<li><span>${a}</span>${n}</li>`).join('')}</ul></div></section>
${appel}`);

/* ---------- Contact ---------- */
page('contact', "Contact et partenariats | EirSpace, Talence", "Rejoindre EirSpace, poser une question ou devenir partenaire de nos projets étudiants de fusées et de drones, à Talence, près de Bordeaux.", `
${titrePage('Nous écrire', 'Pour rejoindre l’association, nous inviter ou parler d’un partenariat, tout passe par la même adresse.')}
<section class="bande" style="padding-top:0"><div class="dans"><p style="font-size:clamp(20px,3.4vw,44px);font-weight:600;overflow-wrap:anywhere"><a href="mailto:${MAIL}">${MAIL}</a></p>
<div class="colonnes"><div><h3>Nous suivre</h3><p><a href="${INSTA}">Instagram</a><br><a href="${LINKEDIN}">LinkedIn</a><br><a href="${GITHUB}">GitHub</a></p></div><div><h3>Discuter avec les membres</h3><p>Les annonces et les dates passent par <a href="${TELEGRAM}">le groupe Telegram</a>.</p></div><div><h3>Nous trouver</h3><p>ENSEIRB-MATMECA<br>1 avenue du Docteur Albert Schweitzer<br>33400 Talence</p></div></div></div></section>
<section class="bande appel" id="partenaires"><div class="dans"><div><h2>Devenir partenaire</h2><p>Vous pouvez nous aider avec du matériel, un accès à vos machines, des conseils ou un financement. On met votre logo sur nos fusées, nos drones et nos supports, et on vient volontiers vous présenter les projets.</p></div><p class="boutons"><a class="bouton" href="mailto:${MAIL}?subject=Partenariat%20EirSpace">Demander le dossier</a></p></div></section>
<section class="bande"><div class="dans duo haut"><h2>Ils nous soutiennent</h2><p class="enonce">Merci à l'ENSEIRB-MATMECA, à la Chaire Espace de la Fondation Bordeaux Université, à RS et à Akkodis, qui ont accompagné notre campagne C'Space 2026.</p></div><div class="dans"><ul class="logos"><li><a href="https://enseirb-matmeca.bordeaux-inp.fr/fr"><img class="ecole" src="assets/img/partenaires/enseirb-matmeca.svg" alt="ENSEIRB-MATMECA, Bordeaux INP" width="200" height="55" loading="lazy"></a></li><li><a href="https://www.fondation.univ-bordeaux.fr/projet/chaire-espace"><img class="fondation" src="assets/img/partenaires/fondation-bordeaux-universite.webp" alt="Chaire Espace, Fondation Bordeaux Université" width="439" height="175" loading="lazy"></a></li><li><a href="https://fr.rs-online.com/web/"><img class="rs" src="assets/img/partenaires/rs.svg" alt="RS" width="50" height="50" loading="lazy"></a></li><li><a href="https://www.akkodis.com/fr"><img class="akkodis" src="assets/img/partenaires/akkodis.webp" alt="Akkodis" width="192" height="24" loading="lazy"></a></li></ul></div></section>`);

/* ---------- Inventaire ---------- */
// Objets d'exemple de la démonstration : aucun lien avec le vrai stock
const objets = [['GoPro Hero 9', 'Étagère B, bac 3'], ['Multimètre', 'Établi, tiroir 2'], ['Fer à souder', 'Établi, tiroir 5']];
page('inventaire', "Multi-inventory, l'inventaire du local | EirSpace", "Multi-inventory, le système d'inventaire et de prêt de matériel développé par Aamir Asmal pour EirSpace.", `
<section class="titre stock"><div class="dans duo">
<div><h1>Multi-inventory</h1><p class="intro">C'est le système d'inventaire d'EirSpace. On scanne l'étiquette d'un objet avec son téléphone, et on sait où il se range et s'il est déjà emprunté.</p>
<p class="intro">Aamir Asmal l'a développé pendant l'été 2026.</p>
<p class="boutons"><a class="bouton" href="${SCANNETTE}">Ouvrir la scannette</a><a class="bouton clair" href="${INVENTAIRE}">Ouvrir l'inventaire</a></p>
<p class="credit">Pour les membres, avec un compte EirbConnect.</p></div>
<div class="demo">
<div class="etiquettes" role="group" aria-label="Étiquettes à scanner">${objets.map(([n, o], k) => `<button type="button" class="etiquette" data-nom="${n}" data-ou="${o}" aria-pressed="${!k}"><img src="assets/img/qr-inventaire.svg" alt="" width="29" height="29"><span><img src="assets/img/nom-noir.svg" alt="" width="160" height="11"><b>${n}</b></span></button>`).join('')}</div>
<div class="telephone"><div class="ecran" aria-live="polite"><p class="etat-objet">Disponible</p><h2>${objets[0][0]}</h2><p class="ou">${objets[0][1]}</p><button type="button" class="preter">Emprunter</button></div></div>
<p class="credit">Essaie : touche une étiquette pour la scanner. Ce sont des objets d'exemple.</p>
</div>
</div></section>
<section class="bande noir"><div class="dans duo haut">
<div><h2>Un projet libre, que d'autres associations peuvent reprendre</h2></div>
<div><p class="intro" style="margin-top:0">Tout repose sur InvenTree, un excellent logiciel libre de gestion de stock. Aamir a développé autour la scannette pour téléphone, les prêts avec une date de retour et les réservations.</p>
<p class="intro">Un seul serveur suffit pour plusieurs associations. Chacune garde son inventaire et ses comptes à part, et une commande installe le tout. Les membres se connectent avec leur compte de l'école. Le code est libre, sous licence MIT.</p>
<p class="boutons"><a class="bouton" href="${CODE_INVENTAIRE}">Voir le code sur GitHub</a></p></div>
</div></section>
<section class="bande"><div class="dans duo haut"><div><h2>Ta première connexion</h2></div><div>
<p class="intro" style="margin-top:0">Connecte-toi avec EirbConnect, ton compte se crée tout seul. Quelqu'un du bureau doit ensuite le valider. Tant que ce n'est pas fait, l'inventaire a l'air vide, c'est normal.</p>
<p class="intro">Au local, prends plutôt la scannette sur ton téléphone. Pour chercher dans tout le stock ou ajouter du matériel, l'inventaire complet est plus pratique sur un ordinateur.</p></div></div></section>`);

/* ---------- Mentions légales ---------- */
page('mentions-legales', 'Mentions légales | EirSpace', "Éditeur, hébergeur et données personnelles du site d'EirSpace.", `
<section class="titre"><div class="dans prose"><h1>Mentions légales</h1>
<h2>Éditeur</h2><p>EirSpace, association à but non lucratif régie par la loi du 1er juillet 1901, enregistrée au RNA sous le numéro W332021661.<br>ENSEIRB-MATMECA, 1 avenue du Docteur Albert Schweitzer, 33400 Talence.<br><a href="mailto:${MAIL}">${MAIL}</a></p><p>Le bureau de l'association est responsable de la publication.</p>
<h2>Hébergement</h2><p>Le site est hébergé par GitHub Pages : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p><p>Les visites passent par le réseau de Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis.</p>
<h2>Logo</h2><p>Le logo d'EirSpace a été réalisé par Tanguy Renaudin. Merci de nous demander l'autorisation avant de l'utiliser.</p>
<h2>Textes, photos et vidéos</h2><p>Sauf mention contraire, les textes, les photos, les vidéos et les modèles 3D appartiennent à EirSpace. Merci de nous écrire avant de les réutiliser.</p>
<ul><li>Photos du C'Space 2026 : Aude Meunier, pour Planète Sciences.</li><li>Photos de Riah et de Tiwaz : Antoine Renaud.</li><li>Pose longue de la page Astronomie : Pixeirb.</li><li>Calculs aérodynamiques de SkyFinder : Louis Escot.</li></ul>
<p>Les logos et les marques de nos partenaires appartiennent à leurs propriétaires.</p>
<h2>Données personnelles</h2><p>Ce site ne dépose pas de cookie, ne mesure pas l'audience et n'a pas de formulaire. Pour afficher les pages et protéger le site, GitHub et Cloudflare reçoivent des données techniques, comme l'adresse IP des visiteurs.</p><p>Si tu nous écris, on se sert de ton adresse uniquement pour te répondre.</p><p>Le site cite des membres et des anciens de l'association, parfois avec leur photo. Chacun peut demander à consulter, corriger ou retirer ce qui le concerne, en écrivant à <a href="mailto:${MAIL}">${MAIL}</a>. En cas de désaccord, il est possible de saisir la <a href="https://www.cnil.fr/fr/plaintes">CNIL</a>.</p>
<h2>Liens externes</h2><p>YouTube, les réseaux sociaux et les sites de nos partenaires ont leurs propres règles. EirSpace n'est pas responsable de leur contenu.</p>
<p class="credit">Dernière mise à jour : 21 décembre 2026.</p>
</div></section>`);

page('404', 'Page introuvable | EirSpace', 'Cette page n’existe pas ou plus.', `<section class="titre" style="min-height:60vh"><div class="dans"><h1>Cette page n'existe plus</h1><p class="intro">Le site a changé. Repars de l'accueil, ou cherche un projet dans l'histoire de l'association.</p><p class="boutons"><a class="bouton" href="/">Retour à l'accueil</a><a class="bouton clair" href="/histoire">Voir l'histoire</a></p></div></section>`);
// La page 404 est servie depuis n'importe quelle adresse : ses liens partent de la racine
writeFileSync(join(racine, '404.html'), readFileSync(join(racine, '404.html'), 'utf8').replace(/(href|src)="(?!\/|https?:|mailto:|#)/g, '$1="/').replaceAll('href="/./"', 'href="/"').replace(/<link rel="canonical"[^>]*>\n/, '<meta name="robots" content="noindex">\n'));

/* ---------- Anciennes adresses ---------- */
const anciennes = { rocket: 'fusees', rocket_history: 'histoire', drone: 'drones', drone_history: 'histoire', astronomy: 'astronomie', astronomy_pictures: 'astronomie', team: 'equipe', former_teams: 'equipe', partnership: 'contact', projects: 'skyfinder', video: 'skyfinder' };
for (const [a, n] of Object.entries(anciennes)) writeFileSync(join(racine, a + '.html'), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Page déplacée | EirSpace</title><link rel="canonical" href="${SITE}${n}"><meta http-equiv="refresh" content="0;url=${n}"></head><body><p>Cette page a déménagé : <a href="${n}">continuer</a>.</p></body></html>
`);
const pages = ['', ...onglets.map(([f]) => f), 'mentions-legales'];
writeFileSync(join(racine, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(racine, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
writeFileSync(join(racine, 'manifest.webmanifest'), JSON.stringify({ name: 'EirSpace', short_name: 'EirSpace', start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#ffffff', icons: [192, 512].map((t) => ({ src: `assets/img/manifest-icon-${t}.png`, sizes: `${t}x${t}`, type: 'image/png' })) }, null, 2));
console.log(`Site écrit : ${vols.length} vols, ${nominaux} nominaux, ${projets.length} projets.`);
