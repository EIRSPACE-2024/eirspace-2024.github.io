// Visionneuse 3D de SkyFinder. Source : source/3d/viewer.js, assemblée avec three.js dans assets/js/skyfinder-3d.js
import { Scene, PerspectiveCamera, WebGLRenderer, Group, Box3, Vector3, DirectionalLight, HemisphereLight, PMREMGenerator, ACESFilmicToneMapping, PCFSoftShadowMap } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const base = document.currentScript.src.replace(/[^/]*$/, '');
const modeles = {};

// Chaque modèle est un fichier .js : il se charge aussi quand le site est ouvert depuis un dossier
const charger = (nom) => modeles[nom] ||= new Promise((ok, non) => {
  const s = document.createElement('script');
  s.src = `${base}skyfinder-${nom}.js`;
  s.onerror = non;
  s.onload = async () => {
    try {
      const octets = Uint8Array.from(atob(window.SKYFINDER_3D[nom]), (c) => c.charCodeAt(0));
      delete window.SKYFINDER_3D[nom];
      const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(octets.buffer, '');
      ok(gltf.scene);
    } catch (e) { non(e); }
  };
  document.head.append(s);
});

// Recentre le modèle et le met debout : dans la CAO, l'axe vertical est Z et le nez pointe vers X
function preparer(objet) {
  const g = new Group(), boite = new Box3().setFromObject(objet);
  const t = boite.getSize(new Vector3()), c = boite.getCenter(new Vector3());
  objet.position.sub(c);
  objet.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.material.roughness = 0.5; m.material.metalness = 0; } });
  const debout = new Group(); debout.add(objet); debout.rotation.x = -Math.PI / 2;
  debout.scale.setScalar((t.y > t.x ? 2.45 : 2.1) / Math.hypot(t.x, t.y));
  g.add(debout);
  return g;
}

window.skyfinder3d = async (bloc) => {
  const cadre = bloc.querySelector('.vues'), toile = document.createElement('canvas');
  const rendu = new WebGLRenderer({ canvas: toile, antialias: true, alpha: true });
  rendu.setPixelRatio(Math.min(devicePixelRatio, 2));
  rendu.toneMapping = ACESFilmicToneMapping; rendu.toneMappingExposure = 0.95;
  const scene = new Scene(), camera = new PerspectiveCamera(28, 1.3, 1, 12), pivot = new Group();
  scene.environment = new PMREMGenerator(rendu).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.22;
  const soleil = new DirectionalLight(0xfff1dc, 2.6); soleil.position.set(-2.6, 4, 2.2);
  rendu.shadowMap.enabled = true; rendu.shadowMap.type = PCFSoftShadowMap;
  soleil.castShadow = true; soleil.shadow.mapSize.set(2048, 2048); soleil.shadow.normalBias = 0.006; soleil.shadow.bias = -0.0004; soleil.shadow.radius = 4;
  Object.assign(soleil.shadow.camera, { left: -1.3, right: 1.3, top: 1.3, bottom: -1.3, near: 2, far: 9 });
  const contour = new DirectionalLight(0x9cc4ff, 1.5); contour.position.set(3, 1.5, -3.5);
  scene.add(soleil, contour, new HemisphereLight(0xdfe8ff, 0x20242c, 0.35), pivot);

  let lacet = -0.62, tangage = 0.5, visible = true, saisi = false, demande = 0, avant = 0, courant = '';
  const vues = {};
  const dessiner = () => {
    pivot.rotation.set(0, lacet, 0);
    camera.position.set(0, Math.sin(tangage) * 3.6, Math.cos(tangage) * 3.6).multiplyScalar(Math.max(1, 1.3 / camera.aspect));
    camera.lookAt(0, 0, 0);
    rendu.render(scene, camera);
  };
  const boucle = (t) => {
    demande = 0;
    if (!calme && !saisi) lacet += Math.min(t - avant, 50) * 0.00022;
    avant = t;
    dessiner();
    if (visible && !calme) relancer();
  };
  const relancer = () => { demande ||= requestAnimationFrame(boucle); };

  const montrer = async (mode) => {
    courant = mode;
    vues[mode] ||= preparer((await charger(mode)));
    if (courant !== mode) return;
    pivot.clear(); pivot.add(vues[mode]);
    relancer();
  };
  await montrer(bloc.dataset.mode);

  toile.className = 'toile'; toile.tabIndex = 0;
  toile.setAttribute('role', 'img');
  toile.setAttribute('aria-label', 'Modèle 3D de SkyFinder. Les flèches du clavier le font tourner.');
  cadre.append(toile); bloc.classList.add('en-3d');
  new ResizeObserver(() => {
    const l = cadre.clientWidth, h = cadre.clientHeight;
    if (!l) return;
    rendu.setSize(l, h, false); camera.aspect = l / h; camera.updateProjectionMatrix(); dessiner();
  }).observe(cadre);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) relancer(); }).observe(cadre);

  const tourner = (dx, dy) => { lacet += dx; tangage = Math.max(-0.5, Math.min(1.45, tangage + dy)); relancer(); };
  let x, y;
  toile.addEventListener('pointerdown', (e) => { saisi = true; x = e.clientX; y = e.clientY; toile.setPointerCapture(e.pointerId); });
  toile.addEventListener('pointermove', (e) => { if (!saisi) return; tourner((e.clientX - x) * 0.008, (e.clientY - y) * 0.006); x = e.clientX; y = e.clientY; });
  for (const f of ['pointerup', 'pointercancel']) toile.addEventListener(f, () => { saisi = false; });
  toile.addEventListener('keydown', (e) => {
    const p = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[e.key];
    if (p) { e.preventDefault(); tourner(...p); }
  });
  bloc.addEventListener('mode', () => montrer(bloc.dataset.mode).catch(() => bloc.classList.replace('en-3d', 'sans-3d')));
  // Refaire les images d'attente : poser l'appareil, puis enregistrer l'image
  bloc.vue3d = { poser: (a, b) => { lacet = a; tangage = b; dessiner(); return toile.toDataURL('image/png'); } };
};
