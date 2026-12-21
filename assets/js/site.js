// Adresses sans « .html ». Quand le site est ouvert depuis un dossier, les liens ont besoin de l'extension
if (location.protocol === 'file:') {
  for (const a of document.querySelectorAll('a[href]')) {
    const h = a.getAttribute('href');
    if (h === './') a.setAttribute('href', 'index.html');
    else if (/^[a-z-]+(#.*)?$/.test(h)) a.setAttribute('href', h.replace(/^[a-z-]+/, '$&.html'));
  }
} else if (location.pathname.endsWith('.html')) {
  history.replaceState(history.state, '', location.pathname.replace(/(index)?\.html$/, '') + location.search + location.hash);
}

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
  document.querySelector('.saisons').dispatchEvent(new Event('tri'));
});

// Vidéo plein écran : chargée à l'approche, arrêtée hors de l'écran ou si le visiteur la met en pause
for (const film of document.querySelectorAll('.film')) {
  const video = film.querySelector('video'), bouton = film.querySelector('.lecture');
  let arret = matchMedia('(prefers-reduced-motion: reduce)').matches, vue = false;
  const regler = () => {
    bouton.textContent = arret ? 'Lire la vidéo' : 'Mettre en pause';
    if (arret || !vue) { video.pause(); return; }
    if (!video.src) video.src = innerWidth > 900 ? video.dataset.src : video.dataset.mobile;
    video.play().catch((e) => { if (e.name === 'NotAllowedError') { arret = true; regler(); } });
  };
  bouton.hidden = false;
  bouton.addEventListener('click', () => { arret = !arret; regler(); });
  new IntersectionObserver(([e]) => { vue = e.isIntersecting; regler(); }, { rootMargin: '200px' }).observe(film);
  regler();
}

// Histoire : l'étoile du logo suit la courbe, avec une traînée qui s'allonge avec la vitesse
const frise = document.querySelector('.saisons');
if (frise) {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, large = matchMedia('(min-width:1001px)');
  const svg = frise.querySelector('.trajectoire'), prevue = svg.querySelector('.prevue'), volee = svg.querySelector('.volee');
  const points = svg.querySelector('.points'), astre = svg.querySelector('.astre-vol'), sillage = svg.querySelector('.sillage');
  let etapes = [], table = [], y = 0, demande = 0, avant = 0, elan = 0;
  const tracer = () => {
    const cadre = frise.getBoundingClientRect(), visibles = [...frise.querySelectorAll('.saison:not([hidden])')];
    visibles.forEach((s, i) => s.classList.toggle('droite', i % 2 === 1));
    etapes = visibles.map((s) => {
      const r = s.getBoundingClientRect(), st = getComputedStyle(s), annee = s.firstElementChild.getBoundingClientRect(), projets = s.lastElementChild.getBoundingClientRect();
      const x = !large.matches ? 10 : (s.classList.contains('droite') ? (projets.right + annee.left) / 2 : (annee.right + projets.left) / 2) - cadre.left;
      return { s, x, haut: r.top - cadre.top + parseFloat(st.paddingTop), bas: r.bottom - cadre.top - parseFloat(st.paddingBottom) };
    });
    if (!etapes.length) return;
    let d = `M${etapes[0].x} ${etapes[0].haut}`;
    etapes.forEach((e, i) => {
      const n = etapes[i + 1];
      d += `V${e.bas}`;
      if (n) { const m = (e.bas + n.haut) / 2; d += `C${e.x} ${m} ${n.x} ${m} ${n.x} ${n.haut}`; }
    });
    prevue.setAttribute('d', d); volee.setAttribute('d', d);
    points.innerHTML = etapes.map((e) => `<g transform="translate(${e.x} ${e.haut + 22})"><circle r="5"/><use href="#etoile"/></g>`).join('');
    const total = prevue.getTotalLength();
    table = [];
    for (let l = 0; l <= total; l += 6) { const p = prevue.getPointAtLength(l); table.push([p.y, p.x, l]); }
    volee.style.strokeDasharray = `0 ${total}`; volee.dataset.total = total;
    placer(true);
  };
  const placer = (net) => {
    demande = 0;
    if (calme || !table.length) return;
    const but = Math.max(table[0][0] + 22, Math.min(table.at(-1)[0], innerHeight * 0.48 - frise.getBoundingClientRect().top));
    y = net === true ? but : y + (but - y) * 0.16;
    if (Math.abs(but - y) < 0.5) y = but;
    let a = 0, b = table.length - 1;
    while (a < b) { const m = (a + b) >> 1; if (table[m][0] < y) a = m + 1; else b = m; }
    const p = table[a], q = table[Math.max(0, a - 1)], r = p[0] > q[0] ? (y - q[0]) / (p[0] - q[0]) : 1;
    const px = q[1] + (p[1] - q[1]) * r, l = q[2] + (p[2] - q[2]) * r;
    // La vitesse donne la longueur de la traînée et l'inclinaison de l'étoile. À l'arrêt, elle se redresse
    elan = net === true ? 0 : elan * 0.7 + (l - avant) * 0.3; avant = l;
    const sens = elan > 0 ? -1 : 1, pas = Math.round(Math.min(Math.abs(elan) * 9, 320) / 6), gauche = [], droite = [];
    for (let i = 0; i <= pas; i++) {
      const c = i ? table[a - (sens < 0) + sens * i] : [y, px], o = table[a - (sens < 0) + sens * (i + 1)];
      if (!c || !o) break;
      const dx = o[1] - c[1], dy = o[0] - c[0], n = Math.hypot(dx, dy) || 1, e = 3.6 * (1 - i / pas);
      gauche.push(`${c[1] - dy / n * e} ${c[0] + dx / n * e}`); droite.unshift(`${c[1] + dy / n * e} ${c[0] - dx / n * e}`);
    }
    sillage.setAttribute('d', gauche.length > 1 ? `M${gauche.concat(droite).join('L')}Z` : '');
    astre.setAttribute('transform', `translate(${px} ${y}) rotate(${Math.max(-45, Math.min(45, elan * 2.2))})`);
    volee.style.strokeDasharray = `${l} ${volee.dataset.total}`;
    let actif = 0;
    etapes.forEach((e, i) => { const passe = e.haut + 20 <= y; points.children[i].classList.toggle('passe', passe); if (passe) actif = i; });
    etapes.forEach((e, i) => e.s.classList.toggle('active', i === actif));
    if (y !== but || Math.abs(elan) > 0.05) demande = requestAnimationFrame(placer);
  };
  if (!calme) {
    frise.classList.add('anime');
    addEventListener('scroll', () => { demande ||= requestAnimationFrame(placer); }, { passive: true });
    const guetteur = new IntersectionObserver((vus) => { for (const v of vus) if (v.isIntersecting || v.boundingClientRect.top < 0) { v.target.classList.remove('attend'); guetteur.unobserve(v.target); } }, { rootMargin: '0px 0px -8% 0px' });
    for (const e of frise.querySelectorAll('.engin')) if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('attend'); guetteur.observe(e); }
  }
  frise.addEventListener('tri', () => { for (const e of frise.querySelectorAll('.attend')) e.classList.remove('attend'); tracer(); });
  new ResizeObserver(tracer).observe(frise);
}
