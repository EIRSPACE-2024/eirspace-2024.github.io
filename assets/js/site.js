// Menu sur téléphone
const menu = document.querySelector('.menu'), nav = document.querySelector('.nav');
menu.addEventListener('click', () => {
  const ouvert = nav.classList.toggle('ouvert');
  menu.setAttribute('aria-expanded', ouvert);
  menu.textContent = ouvert ? 'Fermer' : 'Menu';
});

// SkyFinder : mode drone ou mode avion
for (const bloc of document.querySelectorAll('.bascule')) {
  const boutons = bloc.querySelectorAll('.choix button'), dit = bloc.querySelector('.dit');
  for (const b of boutons) b.addEventListener('click', () => {
    bloc.dataset.mode = b.dataset.mode;
    dit.textContent = b.dataset.dit;
    for (const x of boutons) x.setAttribute('aria-pressed', x === b);
    bloc.dispatchEvent(new Event('mode'));
  });
}

// SkyFinder en 3D : chargé quand le modèle approche de l'écran. Les images ne servent que si la 3D échoue
let moteur;
const lancer3d = (bloc) => {
  moteur ||= new Promise((ok, non) => {
    const s = document.createElement('script');
    s.src = 'assets/3d/skyfinder-3d.js?v=2'; s.onload = ok; s.onerror = non;
    document.head.append(s);
  });
  bloc.querySelector('.vues').addEventListener('pointerdown', () => bloc.classList.add('touche'), { once: true });
  moteur.then(() => window.skyfinder3d(bloc)).catch((e) => {
    console.warn('SkyFinder 3D :', e);
    bloc.classList.remove('en-3d'); bloc.classList.add('sans-3d');
    bloc.querySelector('.attente').textContent = "La 3D n'a pas pu démarrer. Vérifie l'accélération graphique du navigateur.";
  });
};
{
  const guet = new IntersectionObserver((vus) => {
    for (const v of vus) if (v.isIntersecting) { guet.unobserve(v.target); lancer3d(v.target); }
  }, { rootMargin: '300px' });
  for (const bloc of document.querySelectorAll('.bascule')) guet.observe(bloc);
}

// Inventaire : démonstration de la scannette, rien n'est envoyé
const demo = document.querySelector('.demo');
if (demo) {
  const ecran = demo.querySelector('.ecran'), etat = ecran.querySelector('.etat-objet'), action = ecran.querySelector('.preter');
  const etiquettes = demo.querySelectorAll('.etiquette'), pris = new Set();
  let actuelle = etiquettes[0];
  const retour = new Date(Date.now() + 7 * 864e5).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  const afficher = () => {
    const sorti = pris.has(actuelle);
    ecran.querySelector('h2').textContent = actuelle.dataset.nom;
    ecran.querySelector('.ou').textContent = sorti ? `À rendre le ${retour}` : actuelle.dataset.ou;
    etat.textContent = sorti ? "C'est toi qui l'as" : 'Disponible';
    action.textContent = sorti ? 'Rendre' : 'Emprunter';
    ecran.classList.toggle('sorti', sorti);
  };
  for (const e of etiquettes) e.addEventListener('click', () => {
    actuelle = e;
    for (const x of etiquettes) x.setAttribute('aria-pressed', x === e);
    ecran.classList.remove('scan'); void ecran.offsetWidth; ecran.classList.add('scan');
    afficher();
  });
  action.addEventListener('click', () => { if (!pris.delete(actuelle)) pris.add(actuelle); afficher(); });
}

// Histoire : filtres par type d'engin
const filtres = document.querySelectorAll('.filtres button');
for (const b of filtres) b.addEventListener('click', () => {
  for (const x of filtres) x.setAttribute('aria-pressed', x === b);
  for (const s of document.querySelectorAll('.saison')) {
    const engins = [...s.querySelectorAll('.engin')];
    for (const e of engins) e.hidden = b.dataset.type !== 'tout' && e.dataset.type !== b.dataset.type;
    s.hidden = engins.every((e) => e.hidden);
  }
});
