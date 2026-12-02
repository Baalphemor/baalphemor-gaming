// ========================================================
// BAALPHEMOR GAMING — VTT-SCHMIEDE & 3D-ERSCHAFFUNGSMODUL (baalphemor-gaming.de/vtt-schmiede/)
// 100 % Lokales Three.js ES-Modul · Marker, Flaggen, Möbel & Figuren-Vorschau
// Inkl. echtem .STL- (mm-Maßstab) & .GLB-Direktexport, Münzrechner & Beta-API
// ========================================================

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLExporter } from 'three/addons/exporters/STLExporter.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const WAITLIST_API_URL = 'https://www.band-portal.de/api/waitlist';
// Optionaler Cloudflare-R2-Basis-Pfad (z. B. "https://cdn.baalphemor-gaming.de") für schwere 3D-/Download-Pakete
const R2_ASSET_BASE = (typeof window !== 'undefined' && window.SCHMIEDE_R2_BASE)
  ? String(window.SCHMIEDE_R2_BASE).replace(/\/$/, '')
  : '';
export function resolveSchmiedeAsset(relPath) {
  const clean = String(relPath || '').replace(/^\.?\//, '');
  return R2_ASSET_BASE ? `${R2_ASSET_BASE}/${clean}` : `../${clean}`;
}

// Farb- & Oberflächen-Paletten für alle 4 Baukasten-Kategorien
const PALETTES = {
  glutrot: {
    label: 'Glutrot, Schmiedeeisen & Messing',
    base: 0x1d1b1a,
    baseRim: 0x3a322c,
    primary: 0xa62119,
    secondary: 0x303238,
    accent: 0xd9a84e,
    wood: 0x4b301d,
    glow: 0xff5e1a,
    clothBg: '#6e1410',
    clothTrim: '#e5b85c',
    clothInk: '#fff3d6',
    roughness: 0.45,
    metalness: 0.35,
  },
  sundrop: {
    label: 'Edles Knochen-Sundrop',
    base: 0x1c1916,
    baseRim: 0x4a3e31,
    primary: 0xd8c39e,
    secondary: 0x9b825c,
    accent: 0xe6c887,
    wood: 0x7d6546,
    glow: 0xffd27d,
    clothBg: '#bfa67a',
    clothTrim: '#4a3822',
    clothInk: '#261b0e',
    roughness: 0.58,
    metalness: 0.12,
  },
  blau_rot: {
    label: 'Königsblau, Karmesinrot & Gold',
    base: 0x181a20,
    baseRim: 0x353b4a,
    primary: 0x1e4ea8,
    secondary: 0xa81c24,
    accent: 0xebbd52,
    wood: 0x543622,
    glow: 0x5ca4ff,
    clothBg: '#183b82',
    clothTrim: '#f0c35b',
    clothInk: '#ffffff',
    roughness: 0.4,
    metalness: 0.38,
  },
  eiche_eisen: {
    label: 'Dunkle Eiche, Leder & Eisenbeschlag',
    base: 0x191613,
    baseRim: 0x362d25,
    primary: 0x5c3a21,
    secondary: 0x3c4047,
    accent: 0xc59a4a,
    wood: 0x4a2e19,
    glow: 0xff9d2e,
    clothBg: '#3e2918',
    clothTrim: '#c59a4a',
    clothInk: '#f5e6c8',
    roughness: 0.65,
    metalness: 0.22,
  },
  arkan_cyan: {
    label: 'Sci-Fi Titanstahl & Holo-Cyan',
    base: 0x111722,
    baseRim: 0x24364d,
    primary: 0x2c394b,
    secondary: 0x1a2433,
    accent: 0x00e5ff,
    wood: 0x243040,
    glow: 0x00f0ff,
    clothBg: '#0d2538',
    clothTrim: '#00e5ff',
    clothInk: '#d6fcff',
    roughness: 0.32,
    metalness: 0.62,
  },
  giftgruen: {
    label: 'Seuchen-/Giftgrün & Dunkelbronze',
    base: 0x151a14,
    baseRim: 0x2f3b2b,
    primary: 0x3b6e28,
    secondary: 0x2d2b26,
    accent: 0x998242,
    wood: 0x3b3123,
    glow: 0x7cff36,
    clothBg: '#25421b',
    clothTrim: '#b59c52',
    clothInk: '#e8ffd9',
    roughness: 0.52,
    metalness: 0.28,
  },
  roh_grau: {
    label: 'Unbemaltes Rein-Clay / Harz-Grau (Qualitäts-Check)',
    base: 0x5e6268,
    baseRim: 0x6c7077,
    primary: 0x82878f,
    secondary: 0x737880,
    accent: 0x9499a1,
    wood: 0x7b8087,
    glow: 0xaab0b8,
    clothBg: '#767b82',
    clothTrim: '#9da3ab',
    clothInk: '#232629',
    roughness: 0.55,
    metalness: 0.06,
  },
  original_tex: {
    label: 'Original-Textur behalten (bei .GLB)',
    base: 0x1c1916,
    baseRim: 0x4a3e31,
    primary: 0xd8c39e,
    secondary: 0x9b825c,
    accent: 0xe6c887,
    wood: 0x7d6546,
    glow: 0xffd27d,
    clothBg: '#bfa67a',
    clothTrim: '#4a3822',
    clothInk: '#261b0e',
    roughness: 0.5,
    metalness: 0.1,
  },
};

const COIN_PACKS = [
  { id: 'pack_600', name: 'Schnupper-Beutel (600 Münzen · 8,5 % Rabatt)', coins: 600, eur: 5.49, discountPct: 8.5 },
  { id: 'pack_1500', name: 'Heldengruppen-Beutel (1.500 Münzen · 10 % Rabatt)', coins: 1500, eur: 13.49, discountPct: 10.0 },
  { id: 'pack_5000', name: 'Schlachtzug-Truhe (5.000 Münzen · 16 % Rabatt)', coins: 5000, eur: 41.99, discountPct: 16.0 },
  { id: 'pack_20000', name: 'Armee-Schatzkammer (20.000 Münzen · 25,5 % Rabatt)', coins: 20000, eur: 149.00, discountPct: 25.5 },
];

// ========================================================
// HILFSFUNKTIONEN FÜR PROZEDURALE TEXTUREN (BESCHRIFTUNG & WAPPEN)
// ========================================================
function createPlaqueTexture(rawText, pal, isSciFi = false) {
  const text = (rawText || '').trim().toUpperCase() || 'MARKER';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isSciFi ? '#071826' : pal.clothBg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = isSciFi ? '#00f0ff' : pal.clothTrim;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, canvas.width - 44, canvas.height - 44);

  // Nieten in den Ecken
  const rivets = [
    [30, 30], [canvas.width - 30, 30],
    [30, canvas.height - 30], [canvas.width - 30, canvas.height - 30],
  ];
  ctx.fillStyle = isSciFi ? '#00f0ff' : pal.clothTrim;
  for (const [rx, ry] of rivets) {
    ctx.beginPath();
    ctx.arc(rx, ry, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  const fontSize = text.length > 12 ? 42 : (text.length > 8 ? 52 : 64);
  ctx.font = `700 ${fontSize}px "Oswald", "Cinzel", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.75)';
  ctx.shadowBlur = 8;
  ctx.fillStyle = isSciFi ? '#d8ffff' : pal.clothInk;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawEmblemIcon(ctx, cx, cy, emblem, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (emblem === 'swords') {
    // Gekreuzte Schwerter + Lorbeerkranz
    ctx.beginPath();
    ctx.moveTo(-65, 65); ctx.lineTo(65, -65);
    ctx.moveTo(-45, 25); ctx.lineTo(-25, 45);
    ctx.moveTo(65, 65); ctx.lineTo(-65, -65);
    ctx.moveTo(45, 25); ctx.lineTo(25, 45);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 5, 84, 0.25 * Math.PI, 0.75 * Math.PI);
    ctx.stroke();
  } else if (emblem === 'lion') {
    // Stilisiertes Wappen-Löwenhaupt mit Krone
    ctx.beginPath();
    ctx.moveTo(-48, -52);
    ctx.lineTo(-32, -82);
    ctx.lineTo(0, -60);
    ctx.lineTo(32, -82);
    ctx.lineTo(48, -52);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 6, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-18, -4, 7, 0, Math.PI * 2);
    ctx.arc(18, -4, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-22, 28);
    ctx.quadraticCurveTo(0, 46, 22, 28);
    ctx.stroke();
  } else if (emblem === 'skull_crown') {
    ctx.beginPath();
    ctx.arc(0, -8, 46, Math.PI, 0, false);
    ctx.lineTo(34, 36);
    ctx.lineTo(14, 36);
    ctx.lineTo(14, 54);
    ctx.lineTo(-14, 54);
    ctx.lineTo(-14, 36);
    ctx.lineTo(-34, 36);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-16, -6, 10, 0, Math.PI * 2);
    ctx.arc(16, -6, 10, 0, Math.PI * 2);
    ctx.fill();
  } else if (emblem === 'flame_chalice') {
    ctx.beginPath();
    ctx.moveTo(-44, 24);
    ctx.quadraticCurveTo(0, 68, 44, 24);
    ctx.lineTo(-44, 24);
    ctx.fill();
    ctx.fillRect(-10, 42, 20, 32);
    ctx.fillRect(-34, 70, 68, 12);
    ctx.beginPath();
    ctx.moveTo(0, -78);
    ctx.bezierCurveTo(42, -32, 34, 14, 0, 18);
    ctx.bezierCurveTo(-34, 14, -42, -32, 0, -78);
    ctx.fill();
  } else if (emblem === 'star_wing') {
    // Sci-Fi Sternenemblem
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? 76 : 36;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Zwergische Schutzrune / Schild
    ctx.beginPath();
    ctx.moveTo(0, -76);
    ctx.lineTo(64, -32);
    ctx.lineTo(44, 52);
    ctx.lineTo(0, 82);
    ctx.lineTo(-44, 52);
    ctx.lineTo(-64, -32);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -48); ctx.lineTo(0, 52);
    ctx.moveTo(-34, -8); ctx.lineTo(34, -8);
    ctx.stroke();
  }

  ctx.restore();
}

function createBannerTexture(emblem, mottoRaw, pal, isSciFi = false) {
  const motto = (mottoRaw || '').trim().toUpperCase() || 'AURITAN';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isSciFi ? '#071c2c' : pal.clothBg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (isSciFi) {
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.16)';
    ctx.lineWidth = 2;
    for (let y = 0; y < canvas.height; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  ctx.strokeStyle = isSciFi ? '#00f0ff' : pal.clothTrim;
  ctx.lineWidth = 18;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  ctx.lineWidth = 4;
  ctx.strokeRect(46, 46, canvas.width - 92, canvas.height - 92);

  drawEmblemIcon(ctx, canvas.width / 2, 300, emblem, isSciFi ? '#00f0ff' : pal.clothTrim);

  // Spruchband
  ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
  ctx.fillRect(62, 500, canvas.width - 124, 96);
  ctx.strokeStyle = isSciFi ? '#00f0ff' : pal.clothTrim;
  ctx.lineWidth = 5;
  ctx.strokeRect(62, 500, canvas.width - 124, 96);

  const fontSize = motto.length > 11 ? 40 : 52;
  ctx.font = `700 ${fontSize}px "Cinzel", "Oswald", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isSciFi ? '#e0ffff' : pal.clothInk;
  ctx.fillText(motto, canvas.width / 2, 550);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ========================================================
// HAUPT-INITIALISIERUNG (ES-MODUL-SICHER GEGEN DOMCONTENTLOADED-RACE)
// ========================================================
function initSchmiede() {
  const canvas = document.getElementById('forge-3d-canvas');
  if (!canvas) return;

  // Zustand des 3D-Baukastens & Kundendatei-Inspektors
  const state = {
    activeTab: 'kundendatei',
    autoSpin: true,
    wireframe: false,
    quadView: true,
    promoBonusPct: 0,
    promoCodeName: '',
    customerModel: null,
  };

  // Three.js Renderer, Szene & Kamera
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
    alpha: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x121114);

  // Prozedurale HDR-Studio-Environment-Map (PMREM) für klare Metall- & PBR-Reflexionen in Quadrant 3 & 4
  function createForgeStudioEnvTexture(glRenderer) {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x282a34);

    const addSoftbox = (w, h, r, g, b, x, y, z) => {
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), side: THREE.DoubleSide })
      );
      panel.position.set(x, y, z);
      panel.lookAt(0, 0.8, 0);
      envScene.add(panel);
    };

    // Warme Haupt-Softbox oben/vorne + breiter Front-Aufheller + kühle Stahl-Kante + warmer Schmiede-Akzent
    addSoftbox(7.5, 5.5, 3.6, 3.35, 2.95, 2.6, 5.2, 4.8);
    addSoftbox(8.0, 4.8, 2.35, 2.40, 2.52, -2.8, 2.4, 5.2);
    addSoftbox(6.5, 4.5, 2.15, 2.65, 3.45, -4.4, 3.6, -4.0);
    addSoftbox(5.5, 3.8, 2.60, 1.85, 1.15, 4.2, 1.9, -3.5);
    addSoftbox(9.0, 9.0, 0.55, 0.52, 0.48, 0, -3.2, 0);

    const pmrem = new THREE.PMREMGenerator(glRenderer);
    pmrem.compileEquirectangularShader();
    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  const studioEnvTex = createForgeStudioEnvTexture(renderer);
  scene.environment = studioEnvTex;

  const camera = new THREE.PerspectiveCamera(36, 1.4, 0.1, 100);
  camera.position.set(0, 2.35, 4.35);

  // Sanftes kamera-gekoppeltes Aufhelllicht (verhindert abgesoffene Frontschatten auf dunklen Rüstungen)
  const camFillLight = new THREE.DirectionalLight(0xfaf3e8, 1.35);
  camFillLight.position.set(-0.55, 0.45, 1.25);
  camera.add(camFillLight);
  scene.add(camera);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 0.78, 0);
  controls.minDistance = 1.8;
  controls.maxDistance = 9.0;
  controls.maxPolarAngle = Math.PI * 0.49;

  // Beleuchtung (Warmes Schmiede-Keylight + kühles Rimlight + aufgehelltes Boden-Indirektlicht)
  const hemiLight = new THREE.HemisphereLight(0xfff6e5, 0x3b3733, 1.42);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff2dc, 2.25);
  keyLight.position.set(3.6, 5.8, 3.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 18;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x7cb4ff, 1.25);
  rimLight.position.set(-4.2, 3.2, -3.5);
  scene.add(rimLight);

  const warmFill = new THREE.PointLight(0xff9b4e, 0.92, 11);
  warmFill.position.set(-2.2, 1.2, 2.6);
  scene.add(warmFill);

  // Prozedurale Battlemap-Grid-Textur für Quadrant 4 (Foundry VTT)
  function createFoundryGridTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#1c1815';
    g.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        g.fillStyle = (x + y) % 2 === 0 ? '#241f1b' : '#1b1714';
        g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60);
      }
    }
    g.strokeStyle = 'rgba(226, 176, 86, 0.52)';
    g.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.2, 2.2);
    return tex;
  }

  const foundryGridTex = createFoundryGridTexture();

  // Studio-Drehteller (bleibt außerhalb der Export-Gruppe!)
  const studioStageGroup = new THREE.Group();
  const stageDiscMat = new THREE.MeshStandardMaterial({ color: 0x121115, roughness: 0.85, metalness: 0.15 });
  const stageDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(2.45, 2.6, 0.06, 64),
    stageDiscMat
  );
  stageDisc.position.y = -0.03;
  stageDisc.receiveShadow = true;
  studioStageGroup.add(stageDisc);

  const stageRingMat = new THREE.MeshBasicMaterial({ color: 0x5c4928, side: THREE.DoubleSide });
  const stageRing = new THREE.Mesh(
    new THREE.RingGeometry(1.98, 2.04, 64),
    stageRingMat
  );
  stageRing.rotation.x = -Math.PI / 2;
  stageRing.position.y = 0.003;
  studioStageGroup.add(stageRing);
  scene.add(studioStageGroup);

  // Reine Werkstück-Gruppe (exakt diese wird als .STL / .GLB exportiert!)
  const workpieceGroup = new THREE.Group();
  workpieceGroup.name = 'BAALPHEMOR_Schmiede_Werkstueck';
  scene.add(workpieceGroup);

  let viewportW = 800;
  let viewportH = 560;

  function resizeViewport() {
    const rect = canvas.parentElement.getBoundingClientRect();
    viewportW = Math.max(320, Math.floor(rect.width));
    viewportH = Math.max(430, Math.floor(rect.height || 520));
    renderer.setSize(viewportW, viewportH, false);
    camera.aspect = viewportW / viewportH;
    camera.updateProjectionMatrix();
  }
  resizeViewport();
  window.addEventListener('resize', resizeViewport);

  // Hilfsfunktionen zum sauberen Aufräumen alter Meshes/Texturen (schont gecachte .GLB-Muster!)
  function clearGroup(group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.children && child.children.length) clearGroup(child);
      if (child.geometry && !child.userData?.sharedAsset) {
        child.geometry.dispose();
      }
      const stdM = child.userData && child.userData.stdMat ? child.userData.stdMat : child.material;
      if (stdM) {
        const mats = Array.isArray(stdM) ? stdM : [stdM];
        mats.forEach((m) => {
          if (m && !m.userData?.sharedAsset) {
            if (m.map && !m.map.userData?.sharedAsset) m.map.dispose();
            m.dispose();
          }
        });
      }
    }
  }

  function tagSlot(mesh, slotIdx) {
    mesh.userData.colorSlot = slotIdx;
    return mesh;
  }

  function makeMat(color, pal, opts = {}) {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: opts.roughness !== undefined ? opts.roughness : pal.roughness,
      metalness: opts.metalness !== undefined ? opts.metalness : pal.metalness,
      emissive: opts.emissive !== undefined ? opts.emissive : 0x000000,
      emissiveIntensity: opts.emissiveIntensity || 0,
      wireframe: state.wireframe,
      map: opts.map || null,
      side: opts.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
    });
  }

  // Skulptierte, S-förmig gewundene 3D-Flammenzunge mit Längsrippen (statt spitzem Kegel!)
  function createSculptedFlameGeometry(rad, height, phase) {
    const segU = 22;
    const segV = 24;
    const positions = [];
    const indices = [];

    for (let iv = 0; iv <= segV; iv++) {
      const t = iv / segV;
      let rT = rad * Math.sin(Math.min(1.0, t * 1.15) * Math.PI * 0.88) * (1.0 - t * 0.74) + 0.006 * (1.0 - t);
      if (t < 0.18) rT = rad * (0.56 + 0.44 * (t / 0.18));
      const swirlX = Math.sin(t * Math.PI * 1.75 + phase) * 0.095 * t;
      const swirlZ = Math.cos(t * Math.PI * 1.55 + phase) * 0.08 * t;

      for (let iu = 0; iu <= segU; iu++) {
        const a = (iu / segU) * Math.PI * 2;
        const ridge = 1.0 + 0.20 * Math.sin(a * 5.0 + t * 4.6 + phase);
        const vx = swirlX + Math.cos(a) * rT * ridge;
        const vy = t * height;
        const vz = swirlZ + Math.sin(a) * rT * ridge;
        positions.push(vx, vy, vz);
      }
    }

    const ringStride = segU + 1;
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * ringStride + iu;
        const b = a + 1;
        const c = (iv + 1) * ringStride + iu;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    // Geschlossene Bodenkappe (wasserdicht für .STL-Export!)
    const botCenterIdx = positions.length / 3;
    positions.push(0, 0, 0);
    for (let iu = 0; iu < segU; iu++) {
      indices.push(botCenterIdx, iu, iu + 1);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // Wasserdichtes 3D-Schwalbenschwanz-Fahnentuch mit echten Vertikalfalten & Windbauch
  function createSwallowtailClothGeometry(w, h, thickness, windAmp, isSwallowtail = true) {
    const nx = 28;
    const ny = 34;
    const positions = [];
    const uvs = [];
    const indices = [];

    function sampleSurface(ix, iy, zSign) {
      const u = ix / nx; // 0..1
      const v = iy / ny; // 0 (oben) .. 1 (unten)
      const uSym = (u - 0.5) * 2.0; // -1..+1
      let notch = 0;
      if (isSwallowtail && v > 0.74) {
        const nt = (v - 0.74) / 0.26;
        notch = (1.0 - Math.min(1.0, Math.abs(uSym) * 1.35)) * (h * 0.19) * nt;
      }
      const x = uSym * (w * 0.5) * (1.0 - 0.04 * v);
      const y = (0.5 - v) * h + notch;
      const drape = Math.sin(uSym * Math.PI * 2.5) * (0.028 + windAmp * 0.16) * (0.25 + 0.75 * v);
      const billow = Math.sin(v * Math.PI) * (0.04 + windAmp * 0.35);
      const z = billow + drape + zSign * (thickness * 0.5);
      return [x, y, z, u, 1.0 - v];
    }

    const stride = nx + 1;
    // Vorderseite
    for (let iy = 0; iy <= ny; iy++) {
      for (let ix = 0; ix <= nx; ix++) {
        const [x, y, z, u, v] = sampleSurface(ix, iy, 1);
        positions.push(x, y, z);
        uvs.push(u, v);
      }
    }
    const backOffset = (nx + 1) * (ny + 1);
    // Rückseite
    for (let iy = 0; iy <= ny; iy++) {
      for (let ix = 0; ix <= nx; ix++) {
        const [x, y, z, u, v] = sampleSurface(ix, iy, -1);
        positions.push(x, y, z);
        uvs.push(1.0 - u, v);
      }
    }

    for (let iy = 0; iy < ny; iy++) {
      for (let ix = 0; ix < nx; ix++) {
        const a = iy * stride + ix;
        const b = a + 1;
        const c = (iy + 1) * stride + ix;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);

        const ba = backOffset + a;
        const bb = backOffset + b;
        const bc = backOffset + c;
        const bd = backOffset + d;
        indices.push(ba, bb, bc, bb, bd, bc);
      }
    }

    // 4 Seitenränder wasserdicht schließen
    for (let ix = 0; ix < nx; ix++) {
      const f0 = ix, f1 = ix + 1, b0 = backOffset + ix, b1 = backOffset + ix + 1;
      indices.push(f0, f1, b0, f1, b1, b0);
      const rowB = ny * stride;
      const bf0 = rowB + ix, bf1 = rowB + ix + 1, bb0 = backOffset + rowB + ix, bb1 = backOffset + rowB + ix + 1;
      indices.push(bf0, bb0, bf1, bf1, bb0, bb1);
    }
    for (let iy = 0; iy < ny; iy++) {
      const f0 = iy * stride, f1 = (iy + 1) * stride, b0 = backOffset + f0, b1 = backOffset + f1;
      indices.push(f0, b0, f1, f1, b0, b1);
      const fR0 = iy * stride + nx, fR1 = (iy + 1) * stride + nx, bR0 = backOffset + fR0, bR1 = backOffset + fR1;
      indices.push(fR0, fR1, bR0, fR1, bR1, bR0);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  function buildWargameBase(shape, radiusUnits, pal) {
    const baseGroup = new THREE.Group();
    const segs = shape === 'hex' ? 6 : (shape === 'octagon' ? 8 : 48);
    const rotY = shape === 'hex' ? Math.PI / 6 : (shape === 'octagon' ? Math.PI / 8 : 0);

    const lowerLip = tagSlot(new THREE.Mesh(
      new THREE.CylinderGeometry(radiusUnits * 0.94, radiusUnits, 0.11, segs),
      makeMat(pal.base, pal, { roughness: 0.72, metalness: 0.15 })
    ), 0);
    lowerLip.position.y = 0.055;
    lowerLip.rotation.y = rotY;
    lowerLip.castShadow = true;
    lowerLip.receiveShadow = true;
    baseGroup.add(lowerLip);

    const upperTop = tagSlot(new THREE.Mesh(
      new THREE.CylinderGeometry(radiusUnits * 0.85, radiusUnits * 0.93, 0.055, segs),
      makeMat(pal.baseRim, pal, { roughness: 0.65, metalness: 0.22 })
    ), 0);
    upperTop.position.y = 0.135;
    upperTop.rotation.y = rotY;
    upperTop.castShadow = true;
    upperTop.receiveShadow = true;
    baseGroup.add(upperTop);

    return baseGroup;
  }

  // ========================================================
  // GENERATOR 1: TABLETOP-MARKER & MISSIONS-TOKENS (SKULPTIERT!)
  // ========================================================
  function buildMarkerModel(pal) {
    const symbol = document.getElementById('marker-symbol').value;
    const baseShape = document.getElementById('marker-base-shape').value;
    const labelText = document.getElementById('marker-label-text').value;
    const sizeMm = parseInt(document.getElementById('marker-size-mm').value, 10) || 32;
    const schemeVal = document.getElementById('ctrl-color-scheme').value;
    const isSciFi = symbol === 'scifi_beacon' || schemeVal === 'arkan_cyan';
    const isRawGrey = schemeVal === 'roh_grau';

    const scaleRatio = sizeMm / 32;
    const root = new THREE.Group();
    const radius = 0.76 * scaleRatio;

    const base = buildWargameBase(baseShape, radius, pal);
    root.add(base);

    // Beschriftete Messing-Frontplakette mit Nietenrahmen
    const plaqueTex = createPlaqueTexture(labelText, pal, isSciFi);
    const plaqueHolder = new THREE.Group();
    plaqueHolder.position.set(0, 0.23, radius * 0.78);
    plaqueHolder.rotation.x = -0.45;

    const plaqueBack = tagSlot(new THREE.Mesh(
      new THREE.BoxGeometry(0.88 * scaleRatio, 0.28 * scaleRatio, 0.075),
      makeMat(pal.accent, pal, { metalness: 0.62, roughness: 0.30 })
    ), 3);
    plaqueBack.castShadow = true;
    plaqueHolder.add(plaqueBack);

    const plaqueFace = tagSlot(new THREE.Mesh(
      new THREE.PlaneGeometry(0.82 * scaleRatio, 0.24 * scaleRatio),
      makeMat(0xffffff, pal, {
        map: plaqueTex,
        roughness: 0.35,
        metalness: 0.1,
        emissive: isSciFi ? 0x004455 : 0x000000,
        emissiveIntensity: isSciFi ? 0.5 : 0,
      })
    ), 3);
    plaqueFace.userData.keepPlaqueTexIn4Col = true;
    plaqueFace.position.z = 0.04;
    plaqueHolder.add(plaqueFace);
    root.add(plaqueHolder);

    const topper = new THREE.Group();
    topper.position.y = 0.16;

    if (symbol === 'fire') {
      // 10-teiliger Feldstein-Feuerring
      const stoneMat = makeMat(isRawGrey ? 0x7b8087 : 0x3b3d42, pal, { roughness: 0.82, metalness: 0.06 });
      for (let k = 0; k < 10; k++) {
        const ang = (k / 10) * Math.PI * 2;
        const stone = tagSlot(new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.115 * scaleRatio, 1),
          stoneMat
        ), 0);
        stone.position.set(Math.cos(ang) * 0.44 * scaleRatio, 0.06, Math.sin(ang) * 0.44 * scaleRatio);
        stone.scale.set(1.15, 0.72, 0.92);
        stone.rotation.set(k * 0.5, ang, k * 0.3);
        stone.castShadow = true;
        topper.add(stone);
      }

      // 4 gekreuzte verkohlte Holzscheite + glühendes Glutbett
      const logMat = makeMat(isRawGrey ? 0x767b82 : 0x3d2414, pal, { roughness: 0.86, metalness: 0.04 });
      for (let i = 0; i < 4; i++) {
        const log = tagSlot(new THREE.Mesh(
          new THREE.CylinderGeometry(0.062 * scaleRatio, 0.072 * scaleRatio, 0.74 * scaleRatio, 12),
          logMat
        ), 1);
        log.position.y = 0.08 + (i % 2) * 0.035;
        log.rotation.z = Math.PI / 2 + (i % 2 === 0 ? 0.09 : -0.09);
        log.rotation.y = (i * Math.PI) / 4 + 0.25;
        log.castShadow = true;
        topper.add(log);
      }

      const emberBed = tagSlot(new THREE.Mesh(
        new THREE.SphereGeometry(0.32 * scaleRatio, 18, 12),
        makeMat(isRawGrey ? 0x82878f : (isSciFi ? 0x0088cc : 0xc42808), pal, {
          emissive: isRawGrey ? 0x000000 : (isSciFi ? 0x00c8ff : 0xff3b00),
          emissiveIntensity: isRawGrey ? 0 : 0.75,
          roughness: 0.55,
        })
      ), 2);
      emberBed.scale.set(1.0, 0.35, 1.0);
      emberBed.position.y = 0.05;
      topper.add(emberBed);

      // Echte Feuerfarben (Glutrot / Flammenorange / Sonnengelb, bzw. Plasma-Cyan bei Sci-Fi)
      const colCore = isRawGrey ? pal.primary : (isSciFi ? 0x0088dd : 0xd93409);
      const colMid  = isRawGrey ? pal.accent  : (isSciFi ? 0x00d8ff : 0xff6e14);
      const colTip  = isRawGrey ? pal.glow    : (isSciFi ? 0xa8ffff : 0xffcb2e);
      const emGlow  = isRawGrey ? 0x000000    : (isSciFi ? 0x00d8ff : 0xff5500);

      const tongues = [
        { ox: 0.00, oz: 0.00, r: 0.27, h: 1.24, ph: 0.0, col: colCore, slot: 2, em: 0.52 },
        { ox: -0.14, oz: 0.07, r: 0.19, h: 0.96, ph: 0.9, col: colMid, slot: 2, em: 0.62 },
        { ox: 0.15, oz: -0.06, r: 0.18, h: 0.90, ph: 2.1, col: colTip, slot: 3, em: 0.72 },
        { ox: -0.08, oz: -0.13, r: 0.17, h: 0.82, ph: 3.2, col: colCore, slot: 2, em: 0.55 },
        { ox: 0.11, oz: 0.12, r: 0.16, h: 0.76, ph: 4.3, col: colTip, slot: 3, em: 0.75 },
        { ox: 0.00, oz: 0.16, r: 0.13, h: 0.62, ph: 5.1, col: colTip, slot: 3, em: 0.78 },
        { ox: -0.17, oz: -0.03, r: 0.12, h: 0.56, ph: 2.6, col: colMid, slot: 3, em: 0.65 },
      ];

      for (const t of tongues) {
        const fMesh = tagSlot(new THREE.Mesh(
          createSculptedFlameGeometry(t.r * scaleRatio, t.h * scaleRatio, t.ph),
          makeMat(t.col, pal, {
            emissive: emGlow,
            emissiveIntensity: isRawGrey ? 0 : t.em,
            roughness: 0.28,
            metalness: 0.02,
          })
        ), t.slot);
        fMesh.position.set(t.ox * scaleRatio, 0.07, t.oz * scaleRatio);
        fMesh.castShadow = true;
        topper.add(fMesh);
      }
    } else if (symbol === 'label_sign') {
      // Geschmiedeter Doppel-Aufsteller mit Zierknäufen & Querkette
      for (const side of [-1, 1]) {
        const post = tagSlot(new THREE.Mesh(
          new THREE.CylinderGeometry(0.052, 0.068, 1.16, 16),
          makeMat(pal.secondary, pal, { metalness: 0.62, roughness: 0.36 })
        ), 0);
        post.position.set(side * 0.44 * scaleRatio, 0.58, 0);
        post.castShadow = true;
        topper.add(post);

        const finial = tagSlot(new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 16, 16),
          makeMat(pal.accent, pal, { metalness: 0.75, roughness: 0.26 })
        ), 3);
        finial.position.set(side * 0.44 * scaleRatio, 1.20, 0);
        topper.add(finial);
      }

      const boardFrame = tagSlot(new THREE.Mesh(
        new THREE.BoxGeometry(1.08 * scaleRatio, 0.58, 0.11),
        makeMat(pal.wood, pal, { roughness: 0.72 })
      ), 1);
      boardFrame.position.set(0, 0.80, 0);
      boardFrame.castShadow = true;
      topper.add(boardFrame);

      const trimBarTop = tagSlot(new THREE.Mesh(
        new THREE.BoxGeometry(1.12 * scaleRatio, 0.055, 0.13),
        makeMat(pal.accent, pal, { metalness: 0.7, roughness: 0.3 })
      ), 3);
      trimBarTop.position.set(0, 1.09, 0);
      topper.add(trimBarTop);

      const bigFaceFront = tagSlot(new THREE.Mesh(
        new THREE.PlaneGeometry(0.96 * scaleRatio, 0.46),
        makeMat(0xffffff, pal, { map: plaqueTex, roughness: 0.35 })
      ), 2);
      bigFaceFront.userData.keepPlaqueTexIn4Col = true;
      bigFaceFront.position.set(0, 0.80, 0.058);
      const bigFaceBack = bigFaceFront.clone();
      bigFaceBack.userData.keepPlaqueTexIn4Col = true;
      bigFaceBack.position.z = -0.058;
      bigFaceBack.rotation.y = Math.PI;
      topper.add(bigFaceFront, bigFaceBack);
    } else if (symbol === 'skull') {
      // Skulptierter Totenschädel auf geschichtetem Felsaltar + Ritualkerzen
      for (let r = 0; r < 3; r++) {
        const slab = tagSlot(new THREE.Mesh(
          new THREE.DodecahedronGeometry((0.38 - r * 0.06) * scaleRatio, 1),
          makeMat(pal.secondary, pal, { roughness: 0.82 })
        ), 1);
        slab.position.set((r - 1) * 0.06, 0.12 + r * 0.08, 0);
        slab.scale.set(1.25, 0.55, 1.05);
        slab.castShadow = true;
        topper.add(slab);
      }

      const boneCol = isRawGrey ? 0x82878f : 0xdccfB4;
      const cranium = tagSlot(new THREE.Mesh(
        new THREE.SphereGeometry(0.31 * scaleRatio, 24, 20),
        makeMat(boneCol, pal, { roughness: 0.48, metalness: 0.05 })
      ), 2);
      cranium.position.set(0, 0.68, -0.02);
      cranium.scale.set(0.92, 1.04, 1.08);
      cranium.castShadow = true;
      topper.add(cranium);

      const brow = tagSlot(new THREE.Mesh(
        new THREE.TorusGeometry(0.18 * scaleRatio, 0.045 * scaleRatio, 10, 20, Math.PI),
        makeMat(boneCol, pal, { roughness: 0.5 })
      ), 2);
      brow.position.set(0, 0.67, 0.22 * scaleRatio);
      brow.rotation.x = Math.PI * 0.45;
      topper.add(brow);

      const jaw = tagSlot(new THREE.Mesh(
        new THREE.CylinderGeometry(0.18 * scaleRatio, 0.14 * scaleRatio, 0.22 * scaleRatio, 10),
        makeMat(boneCol, pal, { roughness: 0.52 })
      ), 2);
      jaw.position.set(0, 0.44, 0.09 * scaleRatio);
      jaw.castShadow = true;
      topper.add(jaw);

      const eyeMat = makeMat(0x141414, pal, {
        emissive: pal.glow,
        emissiveIntensity: isRawGrey ? 0 : 0.95,
      });
      for (const sx of [-1, 1]) {
        const eye = tagSlot(new THREE.Mesh(new THREE.SphereGeometry(0.068 * scaleRatio, 14, 14), eyeMat), 3);
        eye.position.set(sx * 0.11 * scaleRatio, 0.62, 0.25 * scaleRatio);
        topper.add(eye);
      }
    } else if (symbol === 'obelisk') {
      // Arkaner Runen-Obelisk mit gestuftem Steinsockel & 4 Eckkristallen
      const plinth = tagSlot(new THREE.Mesh(
        new THREE.CylinderGeometry(0.36 * scaleRatio, 0.48 * scaleRatio, 0.24, 6),
        makeMat(pal.secondary, pal, { roughness: 0.72 })
      ), 1);
      plinth.position.y = 0.12;
      plinth.castShadow = true;
      topper.add(plinth);

      const shaft = tagSlot(new THREE.Mesh(
        new THREE.CylinderGeometry(0.15 * scaleRatio, 0.28 * scaleRatio, 1.12, 4),
        makeMat(pal.primary, pal, {
          metalness: 0.35,
          roughness: 0.22,
          emissive: pal.glow,
          emissiveIntensity: isRawGrey ? 0 : 0.28,
        })
      ), 2);
      shaft.position.y = 0.78;
      shaft.rotation.y = Math.PI / 4;
      shaft.castShadow = true;
      topper.add(shaft);

      const tip = tagSlot(new THREE.Mesh(
        new THREE.ConeGeometry(0.212 * scaleRatio, 0.32, 4),
        makeMat(pal.accent, pal, { metalness: 0.72, roughness: 0.22 })
      ), 3);
      tip.position.y = 1.50;
      tip.rotation.y = Math.PI / 4;
      tip.castShadow = true;
      topper.add(tip);

      for (let c = 0; c < 4; c++) {
        const a = (c * Math.PI) / 2 + Math.PI / 4;
        const shard = tagSlot(new THREE.Mesh(
          new THREE.ConeGeometry(0.075 * scaleRatio, 0.38, 5),
          makeMat(pal.accent, pal, {
            emissive: pal.glow,
            emissiveIntensity: isRawGrey ? 0 : 0.55,
            roughness: 0.2,
          })
        ), 3);
        shard.position.set(Math.cos(a) * 0.36 * scaleRatio, 0.34, Math.sin(a) * 0.36 * scaleRatio);
        shard.rotation.z = -Math.cos(a) * 0.25;
        shard.rotation.x = Math.sin(a) * 0.25;
        topper.add(shard);
      }
    } else if (symbol === 'shield') {
      // Gewölbter Wappenschild mit Messingrand, Schildbuckel & gekreuzten Speeren
      for (const s of [-1, 1]) {
        const spear = tagSlot(new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.038, 1.42, 12),
          makeMat(pal.wood, pal)
        ), 1);
        spear.position.set(0, 0.68, -0.08);
        spear.rotation.z = s * 0.36;
        spear.castShadow = true;
        topper.add(spear);

        const tip = tagSlot(new THREE.Mesh(
          new THREE.ConeGeometry(0.068, 0.22, 8),
          makeMat(pal.accent, pal, { metalness: 0.78, roughness: 0.25 })
        ), 3);
        tip.position.set(-Math.sin(s * 0.36) * 0.76, 0.68 + Math.cos(s * 0.36) * 0.76, -0.08);
        tip.rotation.z = s * 0.36;
        topper.add(tip);
      }

      const shieldRim = tagSlot(new THREE.Mesh(
        new THREE.CylinderGeometry(0.46 * scaleRatio, 0.24 * scaleRatio, 0.84, 6),
        makeMat(pal.accent, pal, { metalness: 0.68, roughness: 0.28 })
      ), 3);
      shieldRim.scale.set(1.0, 1.0, 0.22);
      shieldRim.position.set(0, 0.66, 0.04);
      shieldRim.castShadow = true;
      topper.add(shieldRim);

      const shieldBody = tagSlot(new THREE.Mesh(
        new THREE.CylinderGeometry(0.40 * scaleRatio, 0.20 * scaleRatio, 0.76, 6),
        makeMat(pal.primary, pal, { roughness: 0.42 })
      ), 2);
      shieldBody.scale.set(1.0, 1.0, 0.25);
      shieldBody.position.set(0, 0.66, 0.055);
      shieldBody.castShadow = true;
      topper.add(shieldBody);

      const boss = tagSlot(new THREE.Mesh(
        new THREE.SphereGeometry(0.14 * scaleRatio, 18, 18),
        makeMat(pal.accent, pal, { metalness: 0.78, roughness: 0.22 })
      ), 3);
      boss.position.set(0, 0.68, 0.14);
      topper.add(boss);
    } else {
      // Sci-Fi Sektor-Bake mit Kühlrippen & Energieringen
      const emitterBase = tagSlot(new THREE.Mesh(
        new THREE.CylinderGeometry(0.40 * scaleRatio, 0.48 * scaleRatio, 0.28, 8),
        makeMat(pal.secondary, pal, { metalness: 0.68, roughness: 0.28 })
      ), 1);
      emitterBase.position.y = 0.14;
      topper.add(emitterBase);

      const core = tagSlot(new THREE.Mesh(
        new THREE.CylinderGeometry(0.17 * scaleRatio, 0.17 * scaleRatio, 1.02, 20),
        makeMat(pal.accent, pal, {
          emissive: pal.glow,
          emissiveIntensity: isRawGrey ? 0 : 0.85,
          roughness: 0.16,
        })
      ), 3);
      core.position.y = 0.72;
      topper.add(core);

      for (let r = 0; r < 4; r++) {
        const torus = tagSlot(new THREE.Mesh(
          new THREE.TorusGeometry(0.30 * scaleRatio, 0.038, 12, 28),
          makeMat(pal.primary, pal, { metalness: 0.72, roughness: 0.24 })
        ), 2);
        torus.rotation.x = Math.PI / 2;
        torus.position.y = 0.38 + r * 0.24;
        topper.add(torus);
      }
    }

    root.add(topper);
    root.rotation.y = -0.22;

    const symSelect = document.getElementById('marker-symbol');
    const symName = symSelect.options[symSelect.selectedIndex].text.replace(/^[^\s]+\s/, '');
    return {
      mesh: root,
      targetY: 0.68,
      camDist: 3.95,
      mmReferenceRadius: radius,
      targetBaseMm: sizeMm,
      summary: `Marker: ${symName} („${(labelText || 'MARKER').toUpperCase()}“, ${sizeMm} mm)`,
      coins: 150,
    };
  }

  // ========================================================
  // GENERATOR 2: LANDMARKEN & WAPPEN-FLAGGEN (HERALDISCH SKULPTIERT!)
  // ========================================================
  function buildFlagModel(pal) {
    const style = document.getElementById('flag-style').value;
    const emblem = document.getElementById('flag-emblem').value;
    const motto = document.getElementById('flag-motto').value;
    const windPct = parseInt(document.getElementById('flag-wind').value, 10) || 45;
    const schemeVal = document.getElementById('ctrl-color-scheme').value;
    const isSciFi = style === 'scifi_holo' || schemeVal === 'arkan_cyan';

    const root = new THREE.Group();
    const base = buildWargameBase(isSciFi ? 'octagon' : 'round', 0.88, pal);
    root.add(base);

    // Zweistufiger gemeißelter Schiefersockel + Feldsteine
    const plinthLow = tagSlot(new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.54, 0.18, 8),
      makeMat(pal.secondary, pal, { roughness: 0.74 })
    ), 1);
    plinthLow.position.y = 0.22;
    plinthLow.castShadow = true;
    root.add(plinthLow);

    const plinthTop = tagSlot(new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.38, 0.16, 8),
      makeMat(pal.secondary, pal, { roughness: 0.68 })
    ), 1);
    plinthTop.position.y = 0.38;
    plinthTop.castShadow = true;
    root.add(plinthTop);

    // Beschlagener Lanzenschaft mit 4 geschmiedeten Zierringen
    const poleHeight = 2.38;
    const pole = tagSlot(new THREE.Mesh(
      new THREE.CylinderGeometry(0.046, 0.062, poleHeight, 18),
      makeMat(isSciFi ? pal.secondary : pal.wood, pal, { metalness: isSciFi ? 0.68 : 0.18, roughness: 0.58 })
    ), 1);
    pole.position.y = 0.22 + poleHeight / 2;
    pole.castShadow = true;
    root.add(pole);

    for (const ry of [0.56, 1.12, 1.72, 2.28]) {
      const band = tagSlot(new THREE.Mesh(
        new THREE.TorusGeometry(0.062, 0.016, 10, 22),
        makeMat(pal.accent, pal, { metalness: 0.78, roughness: 0.24 })
      ), 3);
      band.rotation.x = Math.PI / 2;
      band.position.y = ry;
      root.add(band);
    }

    // Geflügelte Hellebarden-/Adler-Lanzenspitze + Lorbeerkranz oben
    const wreath = tagSlot(new THREE.Mesh(
      new THREE.TorusGeometry(0.105, 0.02, 10, 24),
      makeMat(pal.accent, pal, { metalness: 0.80, roughness: 0.22 })
    ), 3);
    wreath.position.y = 2.66;
    root.add(wreath);

    const finial = tagSlot(new THREE.Mesh(
      new THREE.ConeGeometry(0.115, 0.34, 12),
      makeMat(pal.accent, pal, { metalness: 0.82, roughness: 0.20 })
    ), 3);
    finial.scale.set(1.0, 1.0, 0.45);
    finial.position.y = 2.86;
    finial.castShadow = true;
    root.add(finial);

    // Skulptiertes 3D-Schwalbenschwanz-Fahnentuch mit echten Falten & Wappentextur
    const bannerTex = createBannerTexture(emblem, motto, pal, isSciFi);
    const clothW = style === 'war_standard' ? 1.16 : 0.98;
    const clothH = style === 'war_standard' ? 0.96 : 1.38;
    const windAmp = (windPct / 100) * 0.24;
    const clothGeo = createSwallowtailClothGeometry(clothW, clothH, 0.048, windAmp, style !== 'scifi_holo');

    const faceMat = makeMat(0xffffff, pal, {
      map: bannerTex,
      roughness: isSciFi ? 0.22 : 0.58,
      metalness: isSciFi ? 0.32 : 0.06,
      emissive: isSciFi ? 0x004d66 : 0x000000,
      emissiveIntensity: isSciFi ? 0.55 : 0,
    });

    const clothMesh = tagSlot(new THREE.Mesh(clothGeo, faceMat), 2);
    clothMesh.castShadow = true;

    // Echtes 3D-erhabenes Wappen-Relief auf dem Tuch (damit auch Weiß-STL & 4-Farb-PLA-Druck plastische Heraldik tragen!)
    const reliefZ = 0.04 + windAmp * 0.35 + 0.032;
    const reliefGroup = new THREE.Group();
    reliefGroup.position.set(0, 0.08, reliefZ);
    const reliefMat = makeMat(pal.accent, pal, { metalness: 0.78, roughness: 0.24 });

    const laurelRing = tagSlot(new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 10, 28), reliefMat), 3);
    reliefGroup.add(laurelRing);

    if (emblem === 'swords') {
      for (const s of [-1, 1]) {
        const blade = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.42, 0.022), reliefMat), 3);
        blade.rotation.z = s * 0.68;
        reliefGroup.add(blade);
      }
      const centerGem = tagSlot(new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), reliefMat), 3);
      reliefGroup.add(centerGem);
    } else if (emblem === 'flame_chalice') {
      const chalice = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.05, 0.14, 12), reliefMat), 3);
      chalice.position.y = -0.08;
      reliefGroup.add(chalice);
      const flameRel = tagSlot(new THREE.Mesh(createSculptedFlameGeometry(0.085, 0.24, 0.4), reliefMat), 3);
      flameRel.position.y = -0.02;
      reliefGroup.add(flameRel);
    } else {
      const shieldRel = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.08, 0.28, 6), reliefMat), 3);
      shieldRel.scale.set(1.0, 1.0, 0.26);
      reliefGroup.add(shieldRel);
      const crownBoss = tagSlot(new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 14), reliefMat), 3);
      crownBoss.position.z = 0.025;
      reliefGroup.add(crownBoss);
    }

    for (const railY of [-0.20, -0.40]) {
      const scrollRail = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(clothW * 0.72, 0.024, 0.026), reliefMat), 3);
      scrollRail.position.set(0, railY, reliefZ * 0.88);
      clothMesh.add(scrollRail);
    }
    clothMesh.add(reliefGroup);

    if (style === 'cross_banner') {
      const crossbar = tagSlot(new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.038, clothW + 0.32, 16),
        makeMat(pal.accent, pal, { metalness: 0.76, roughness: 0.26 })
      ), 3);
      crossbar.rotation.z = Math.PI / 2;
      crossbar.position.set(0, 2.38, 0.07);
      crossbar.castShadow = true;
      root.add(crossbar);

      for (const sx of [-1, 1]) {
        const knob = tagSlot(new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 14, 14),
          makeMat(pal.accent, pal, { metalness: 0.8, roughness: 0.24 })
        ), 3);
        knob.position.set(sx * (clothW / 2 + 0.17), 2.38, 0.07);
        root.add(knob);

        // Seitliche Kordeln + modellierte Quasten
        const cord = tagSlot(new THREE.Mesh(
          new THREE.CylinderGeometry(0.016, 0.016, 0.64, 10),
          makeMat(pal.accent, pal, { metalness: 0.65, roughness: 0.32 })
        ), 3);
        cord.position.set(sx * (clothW / 2 + 0.08), 2.04, 0.08);
        root.add(cord);

        const tassel = tagSlot(new THREE.Mesh(
          new THREE.ConeGeometry(0.052, 0.16, 14),
          makeMat(pal.accent, pal, { metalness: 0.68, roughness: 0.30 })
        ), 3);
        tassel.position.set(sx * (clothW / 2 + 0.08), 1.68, 0.08);
        root.add(tassel);
      }

      clothMesh.position.set(0, 1.66, 0.09);
    } else {
      clothMesh.position.set(clothW / 2 + 0.05, 1.90, 0);
      const topArm = tagSlot(new THREE.Mesh(
        new THREE.BoxGeometry(clothW + 0.10, 0.07, 0.09),
        makeMat(isSciFi ? pal.secondary : pal.accent, pal, { metalness: 0.75, roughness: 0.25 })
      ), 3);
      topArm.position.set(clothW / 2 + 0.03, 2.40, 0);
      root.add(topArm);
    }
    root.add(clothMesh);

    // Leicht schräg frontal zur Kamera ausrichten (niemals dünne Seitenkante!)
    root.rotation.y = -0.28;

    return {
      mesh: root,
      targetY: 1.48,
      camDist: 5.55,
      mmReferenceRadius: 0.88,
      targetBaseMm: 40,
      summary: `Landmarke: Flagge „${(motto || 'AURITAN').toUpperCase()}“ (${windPct} % Wind)`,
      coins: 150,
    };
  }

  // ========================================================
  // GENERATOR 3: SCHREIBTISCHE, SCHRÄNKE & SCI-FI-MÖBEL
  // ========================================================
  function buildFurnitureModel(pal) {
    const type = document.getElementById('furn-type').value;
    const widthPct = parseInt(document.getElementById('furn-width').value, 10) || 100;
    const levels = parseInt(document.getElementById('furn-height').value, 10) || 3;
    const clutter = parseInt(document.getElementById('furn-clutter').value, 10);

    const wScale = widthPct / 100;
    const root = new THREE.Group();

    const woodMat = makeMat(pal.wood, pal, { roughness: 0.68, metalness: 0.12 });
    const ironMat = makeMat(pal.secondary, pal, { roughness: 0.42, metalness: 0.58 });
    const brassMat = makeMat(pal.accent, pal, { roughness: 0.3, metalness: 0.72 });
    const primaryMat = makeMat(pal.primary, pal);

    if (type === 'scholar_desk') {
      const deskW = 1.65 * wScale;
      const deskD = 0.88;
      const deskH = 0.82;

      // Tischplatte
      const top = new THREE.Mesh(new THREE.BoxGeometry(deskW, 0.09, deskD), woodMat);
      top.position.y = deskH;
      top.castShadow = true;
      top.receiveShadow = true;
      root.add(top);

      // Linker & Rechter Schubladen-Korpus
      const pedW = Math.min(0.42, deskW * 0.27);
      for (const side of [-1, 1]) {
        const ped = new THREE.Mesh(new THREE.BoxGeometry(pedW, deskH - 0.06, deskD * 0.88), woodMat);
        ped.position.set(side * (deskW / 2 - pedW / 2 - 0.05), (deskH - 0.06) / 2, 0);
        ped.castShadow = true;
        root.add(ped);

        for (let d = 0; d < 3; d++) {
          const handle = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), brassMat);
          handle.position.set(ped.position.x, 0.20 + d * 0.22, deskD * 0.45);
          root.add(handle);
        }
      }

      // Optionaler Sekretär-Aufsatz (über Stufen-Regler 2..5)
      if (levels >= 3) {
        const hutchH = 0.22 + (levels - 2) * 0.13;
        const hutch = new THREE.Mesh(new THREE.BoxGeometry(deskW * 0.94, hutchH, 0.26), woodMat);
        hutch.position.set(0, deskH + 0.045 + hutchH / 2, -deskD * 0.32);
        hutch.castShadow = true;
        root.add(hutch);
      }

      // Tisch-Ausstattung (Folianten, Schriftrolle, Kerze)
      if (clutter >= 25) {
        const mapScroll = new THREE.Mesh(
          new THREE.BoxGeometry(deskW * 0.38, 0.02, 0.42),
          makeMat(0xdcc89e, pal, { roughness: 0.78, metalness: 0.02 })
        );
        mapScroll.position.set(0, deskH + 0.055, 0.08);
        mapScroll.rotation.y = 0.08;
        root.add(mapScroll);
      }
      if (clutter >= 50) {
        for (let b = 0; b < 3; b++) {
          const book = new THREE.Mesh(
            new THREE.BoxGeometry(0.24, 0.065, 0.32),
            b % 2 === 0 ? primaryMat : brassMat
          );
          book.position.set(-deskW * 0.30, deskH + 0.08 + b * 0.068, 0.05);
          book.rotation.y = b * 0.18 - 0.1;
          book.castShadow = true;
          root.add(book);
        }
      }
      if (clutter >= 75) {
        const candle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.042, 0.22, 12),
          makeMat(0xf0e4c8, pal, { roughness: 0.6 })
        );
        candle.position.set(deskW * 0.32, deskH + 0.15, 0.12);
        root.add(candle);

        const flame = new THREE.Mesh(
          new THREE.ConeGeometry(0.035, 0.11, 10),
          makeMat(0xffaa22, pal, { emissive: 0xff6600, emissiveIntensity: 0.9 })
        );
        flame.position.set(deskW * 0.32, deskH + 0.30, 0.12);
        root.add(flame);
      }
    } else if (type === 'scifi_desk') {
      // Sci-Fi Holo-Kommandotisch
      const deskW = 1.75 * wScale;
      const baseConsole = new THREE.Mesh(
        new THREE.CylinderGeometry(deskW * 0.46, deskW * 0.54, 0.76, 8),
        ironMat
      );
      baseConsole.scale.set(1.0, 1.0, 0.62);
      baseConsole.position.y = 0.38;
      baseConsole.castShadow = true;
      root.add(baseConsole);

      const topRim = new THREE.Mesh(
        new THREE.CylinderGeometry(deskW * 0.52, deskW * 0.48, 0.12, 8),
        primaryMat
      );
      topRim.scale.set(1.0, 1.0, 0.64);
      topRim.position.y = 0.82;
      topRim.castShadow = true;
      root.add(topRim);

      const holoMat = makeMat(0x00e5ff, pal, {
        emissive: 0x00c8ff,
        emissiveIntensity: document.getElementById('ctrl-color-scheme').value === 'roh_grau' ? 0 : 0.75,
        roughness: 0.15,
      });

      const holoWell = new THREE.Mesh(new THREE.CylinderGeometry(deskW * 0.32, deskW * 0.32, 0.04, 24), holoMat);
      holoWell.scale.set(1.0, 1.0, 0.6);
      holoWell.position.y = 0.88;
      root.add(holoWell);

      if (clutter >= 25) {
        const screenCount = Math.min(levels, 4);
        for (let s = 0; s < screenCount; s++) {
          const ang = ((s - (screenCount - 1) / 2) * 0.52);
          const screen = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.30, 0.03), holoMat);
          screen.position.set(Math.sin(ang) * (deskW * 0.38), 1.14, -Math.cos(ang) * 0.28);
          screen.rotation.y = -ang;
          screen.rotation.x = 0.18;
          root.add(screen);
        }
      }
      if (clutter >= 75) {
        const planet = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18, 1), holoMat);
        planet.position.set(0, 1.18, 0.04);
        root.add(planet);
      }
    } else if (type === 'bookcase') {
      // Großer Folianten- & Bücherschrank
      const cabW = 1.42 * wScale;
      const cabH = 0.85 + levels * 0.34;
      const cabD = 0.52;

      const backWall = new THREE.Mesh(new THREE.BoxGeometry(cabW, cabH, 0.07), woodMat);
      backWall.position.set(0, cabH / 2, -cabD / 2 + 0.035);
      backWall.castShadow = true;
      root.add(backWall);

      for (const side of [-1, 1]) {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(0.09, cabH, cabD), woodMat);
        wall.position.set(side * (cabW / 2 - 0.045), cabH / 2, 0);
        wall.castShadow = true;
        root.add(wall);
      }

      const crown = new THREE.Mesh(new THREE.BoxGeometry(cabW + 0.12, 0.11, cabD + 0.08), woodMat);
      crown.position.set(0, cabH + 0.05, 0);
      crown.castShadow = true;
      root.add(crown);

      for (let l = 0; l <= levels; l++) {
        const sy = 0.08 + (l / levels) * (cabH - 0.14);
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(cabW - 0.12, 0.06, cabD - 0.04), woodMat);
        shelf.position.set(0, sy, 0.01);
        shelf.castShadow = true;
        root.add(shelf);

        if (l < levels && clutter > 0) {
          const innerW = cabW - 0.26;
          const maxBooks = Math.max(2, Math.floor((innerW / 0.11) * (clutter / 100)));
          for (let b = 0; b < maxBooks; b++) {
            const bh = 0.19 + ((b * 7 + l * 3) % 5) * 0.022;
            const bMat = (b + l) % 3 === 0 ? primaryMat : ((b + l) % 3 === 1 ? brassMat : ironMat);
            const book = new THREE.Mesh(new THREE.BoxGeometry(0.082, bh, 0.28), bMat);
            const bx = -innerW / 2 + 0.06 + b * 0.105;
            if (bx < innerW / 2 - 0.04) {
              book.position.set(bx, sy + 0.03 + bh / 2, 0.02);
              book.castShadow = true;
              root.add(book);
            }
          }
        }
      }
    } else {
      // Massiver Rüstungs-/Doppelschrank ODER Sci-Fi Stase-/Waffenspind
      const isSciFiCab = type === 'scifi_locker';
      const cabW = 1.36 * wScale;
      const cabH = 0.95 + levels * 0.28;
      const cabD = 0.62;
      const bodyMat = isSciFiCab ? ironMat : woodMat;

      const body = new THREE.Mesh(new THREE.BoxGeometry(cabW, cabH, cabD), bodyMat);
      body.position.y = cabH / 2 + 0.06;
      body.castShadow = true;
      body.receiveShadow = true;
      root.add(body);

      // Standfüße
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const foot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, 0.14), ironMat);
          foot.position.set(sx * (cabW / 2 - 0.1), 0.05, sz * (cabD / 2 - 0.1));
          root.add(foot);
        }
      }

      // Doppeltüren mit Beschlägen bzw. Sci-Fi-Energiekern
      for (const side of [-1, 1]) {
        const doorW = cabW * 0.44;
        const door = new THREE.Mesh(
          new THREE.BoxGeometry(doorW, cabH * 0.86, 0.05),
          isSciFiCab ? primaryMat : bodyMat
        );
        door.position.set(side * (doorW / 2 + 0.02), cabH / 2 + 0.06, cabD / 2 + 0.02);
        door.castShadow = true;
        root.add(door);

        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.06), brassMat);
        handle.position.set(side * 0.09, cabH / 2 + 0.06, cabD / 2 + 0.06);
        root.add(handle);

        if (!isSciFiCab && clutter >= 25) {
          for (const hy of [-0.32, 0.32]) {
            const hinge = new THREE.Mesh(new THREE.BoxGeometry(doorW * 0.65, 0.055, 0.03), ironMat);
            hinge.position.set(side * (cabW * 0.28), cabH / 2 + 0.06 + hy * cabH, cabD / 2 + 0.045);
            root.add(hinge);
          }
        }
      }

      if (isSciFiCab && clutter >= 25) {
        const ledMat = makeMat(0x00f0ff, pal, {
          emissive: pal.glow,
          emissiveIntensity: document.getElementById('ctrl-color-scheme').value === 'roh_grau' ? 0 : 0.85,
        });
        for (let i = 0; i < levels; i++) {
          const strip = new THREE.Mesh(new THREE.BoxGeometry(cabW * 0.72, 0.045, 0.04), ledMat);
          strip.position.set(0, 0.34 + i * ((cabH - 0.45) / Math.max(1, levels - 1)), cabD / 2 + 0.055);
          root.add(strip);
        }
      }
    }

    const typeSel = document.getElementById('furn-type');
    const typeName = typeSel.options[typeSel.selectedIndex].text.replace(/^[^\s]+\s/, '');
    return {
      mesh: root,
      targetY: 0.86,
      camDist: 4.4,
      mmReferenceRadius: 0.8,
      targetBaseMm: 45,
      summary: `Möbel: ${typeName} (Breite ${widthPct} %, Stufe ${levels})`,
      coins: 150,
    };
  }

  // ========================================================
  // GENERATOR 4: HOCHDETAILLIERTER FIGUREN- & FAHRZEUG-BAUKASTEN (~16k–34k TRIS)
  // ========================================================
  const PRESET_DEMO_MODELS = {
    stadtwache: {
      url: 'assets/models/demo_stadtwache_hero.glb?v=20261113_alpha5',
      filename: 'Stadtwache_Held_v3.glb',
      targetHeight: 1.72,
      spools: [0x242730, 0x624026, 0x264e98, 0xdcaa3e],
    },
    scifi_panzer: {
      url: 'assets/models/demo_scifi_panzer_aegis.glb?v=20261113_alpha5',
      filename: 'Aegis_IV_Sturmlaeufer_Mech.glb',
      targetHeight: 1.68,
      spools: [0x242830, 0x48647e, 0xd49e38, 0x38d8f5],
    },
    warrok: {
      url: 'assets/models/demo_warrok_monster.glb?v=20261113_alpha5',
      filename: 'Boss_Monster_FelsUnhold.glb',
      targetHeight: 1.74,
      spools: [0x22201e, 0x46583e, 0x9c281c, 0xd8c8a8],
    },
    skelett: {
      url: 'assets/models/demo_skelett_krieger.glb?v=20261113_alpha5',
      filename: 'Skelett_Krieger_Rundschild.glb',
      targetHeight: 1.72,
      spools: [0x26262c, 0x583823, 0xc4baa0, 0xce9b3a],
    },
  };
  const presetModelCache = {};
  const presetLoadingPromises = {};

  function tagPresetColorSlots(rootObj, presetKey) {
    let idx = 0;
    rootObj.traverse((n) => {
      if (!n.isMesh) return;
      n.userData.sharedAsset = true;
      if (n.geometry) n.geometry.userData = { sharedAsset: true };
      const mats = Array.isArray(n.material) ? n.material : [n.material];
      mats.forEach((m) => {
        if (!m) return;
        m.userData = { sharedAsset: true };
        if (m.map) m.map.userData = { sharedAsset: true };
      });
      const nm = `${n.name || ''} ${n.parent?.name || ''}`.toLowerCase();
      if (nm.includes('slot0') || nm.includes('base') || nm.includes('rim') || nm.includes('cylinder') || nm.includes('helm') || nm.includes('iron') || nm.includes('blade')) {
        n.userData.colorSlot = 0;
      } else if (nm.includes('slot1') || nm.includes('coif') || nm.includes('cap') || nm.includes('cuff') || nm.includes('bracer') || nm.includes('boot') || nm.includes('sole') || nm.includes('strap') || nm.includes('wood') || nm.includes('belt') || nm.includes('loincloth') || nm.includes('sword_grip')) {
        n.userData.colorSlot = 1;
      } else if (nm.includes('slot2') || nm.includes('wappenschild') || nm.includes('shieldbody') || nm.includes('aegisiv_mech')) {
        n.userData.colorSlot = 2;
      } else if (nm.includes('slot3') || nm.includes('slot4') || nm.includes('hand') || nm.includes('hiltbrass') || nm.includes('buckle') || nm.includes('schwert')) {
        n.userData.colorSlot = 3;
      } else {
        n.userData.colorSlot = presetKey === 'skelett' ? 2 : (presetKey === 'stadtwache' ? 1 : (idx % 4));
        idx++;
      }
    });
  }

  function ensurePresetCached(presetKey) {
    const cfg = PRESET_DEMO_MODELS[presetKey] || PRESET_DEMO_MODELS.stadtwache;
    if (presetModelCache[presetKey]) return Promise.resolve(presetModelCache[presetKey]);
    if (presetLoadingPromises[presetKey]) return presetLoadingPromises[presetKey];

    const loader = new GLTFLoader();
    presetLoadingPromises[presetKey] = new Promise((resolve, reject) => {
      const tryLoad = (attempt) => {
        loader.load(
          resolveSchmiedeAsset(cfg.url),
          (gltf) => {
            tagPresetColorSlots(gltf.scene, presetKey);
            presetModelCache[presetKey] = gltf.scene;
            resolve(gltf.scene);
          },
          undefined,
          (err) => {
            if (attempt < 3) {
              setTimeout(() => tryLoad(attempt + 1), 280 * attempt);
            } else {
              delete presetLoadingPromises[presetKey];
              reject(err);
            }
          }
        );
      };
      setTimeout(() => tryLoad(1), document.readyState === 'complete' ? 0 : 120);
    });
    return presetLoadingPromises[presetKey];
  }

  function loadPresetCustomerModel(presetKey, resetCam = true) {
    const cfg = PRESET_DEMO_MODELS[presetKey] || PRESET_DEMO_MODELS.stadtwache;
    const verEl = document.getElementById('cust-vtt-verdict');
    if (verEl && !presetModelCache[presetKey]) {
      verEl.style.color = 'var(--gold-bright)';
      verEl.textContent = `Lade Studio-3D-Modell (${cfg.filename})...`;
    }
    ensurePresetCached(presetKey)
      .then((sceneTemplate) => {
        const cloned = sceneTemplate.clone(true);
        cloned.traverse((n) => {
          if (n.isMesh) {
            n.userData.sharedAsset = true;
          }
        });
        processLoadedModel(cloned, cfg.filename, 'glb', cfg.targetHeight, presetKey);
        if (!resetCam) rebuildWorkpiece(false);
      })
      .catch((err) => {
        console.warn('Preset-GLB konnte nicht geladen werden, nutze Baukasten-Fallback:', err);
      });
  }

  // Gewölbter 3D-Ritterschild (Heater Shield) mit Randwulst statt flachem Sechseck
  function createCurvedHeaterShieldGeo(w, h, depthCurve, thick) {
    const nx = 18;
    const ny = 22;
    const pos = [];
    const idx = [];
    function samplePt(ix, iy, zOff) {
      const u = (ix / nx - 0.5) * 2.0; // -1..+1
      const v = iy / ny; // 0 (oben) .. 1 (Spitze unten)
      const widthScale = v < 0.35 ? 1.0 : Math.pow(Math.max(0.04, 1.0 - (v - 0.35) / 0.65), 0.78);
      const topArch = -Math.cos(u * Math.PI * 0.5) * 0.035 * (1.0 - v);
      const x = u * (w * 0.5) * widthScale;
      const y = (0.5 - v) * h + topArch;
      const curveZ = Math.cos(u * widthScale * Math.PI * 0.48) * depthCurve + zOff;
      return [x, y, curveZ];
    }
    const stride = nx + 1;
    for (let iy = 0; iy <= ny; iy++) {
      for (let ix = 0; ix <= nx; ix++) {
        pos.push(...samplePt(ix, iy, thick * 0.5));
      }
    }
    const backOff = (nx + 1) * (ny + 1);
    for (let iy = 0; iy <= ny; iy++) {
      for (let ix = 0; ix <= nx; ix++) {
        pos.push(...samplePt(ix, iy, -thick * 0.5));
      }
    }
    for (let iy = 0; iy < ny; iy++) {
      for (let ix = 0; ix < nx; ix++) {
        const a = iy * stride + ix, b = a + 1, c = (iy + 1) * stride + ix, d = c + 1;
        idx.push(a, c, b, b, c, d);
        const ba = backOff + a, bb = backOff + b, bc = backOff + c, bd = backOff + d;
        idx.push(ba, bb, bc, bb, bd, bc);
      }
    }
    for (let ix = 0; ix < nx; ix++) {
      idx.push(ix, ix + 1, backOff + ix, ix + 1, backOff + ix + 1, backOff + ix);
      const rb = ny * stride;
      idx.push(rb + ix, backOff + rb + ix, rb + ix + 1, rb + ix + 1, backOff + rb + ix, backOff + rb + ix + 1);
    }
    for (let iy = 0; iy < ny; iy++) {
      const f0 = iy * stride, f1 = (iy + 1) * stride;
      idx.push(f0, backOff + f0, f1, f1, backOff + f0, backOff + f1);
      const r0 = iy * stride + nx, r1 = (iy + 1) * stride + nx;
      idx.push(r0, r1, backOff + r0, r1, backOff + r1, backOff + r0);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function createLatheArmor(pts2d, segs = 28) {
    const v2 = pts2d.map(([r, y]) => new THREE.Vector2(r, y));
    const g = new THREE.LatheGeometry(v2, segs);
    g.computeVertexNormals();
    return g;
  }

  function buildCharacterModel(pal) {
    const bodyType = document.getElementById('char-body').value;
    const weapon = document.getElementById('char-weapon').value;
    const offhand = document.getElementById('char-offhand').value;
    const pose = document.getElementById('char-pose').value;
    const isRawGrey = document.getElementById('ctrl-color-scheme').value === 'roh_grau';

    // Spezialfall im Baukasten: Schwerer Sci-Fi Sturm-Panzer (Gefährt) mit Live-Wunschfarben!
    if (bodyType === 'scifi_tank') {
      const root = new THREE.Group();
      root.add(buildWargameBase('octagon', 1.18, pal));
      if (presetModelCache.scifi_panzer) {
        const tankClone = presetModelCache.scifi_panzer.clone(true);
        tankClone.position.y = 0.16;
        const mSteel = makeMat(0x23262c, pal, { metalness: 0.82, roughness: 0.34 });
        const mSub = makeMat(pal.secondary, pal, { metalness: 0.45, roughness: 0.50 });
        const mHull = makeMat(pal.primary, pal, { metalness: 0.38, roughness: 0.42 });
        const mBrass = makeMat(pal.accent, pal, { metalness: 0.82, roughness: 0.24 });
        const mGlow = makeMat(isRawGrey ? 0x8a9098 : 0x28f0ff, pal, {
          emissive: isRawGrey ? 0x000000 : pal.glow,
          emissiveIntensity: isRawGrey ? 0 : 1.35,
          roughness: 0.16,
        });
        tankClone.traverse((n) => {
          if (!n.isMesh) return;
          n.userData.sharedAsset = true;
          n.castShadow = true;
          n.receiveShadow = true;
          const nm = (n.name || '').toLowerCase();
          if (nm.includes('slot0')) { n.material = mSteel; n.userData.colorSlot = 0; }
          else if (nm.includes('slot1')) { n.material = mSub; n.userData.colorSlot = 1; }
          else if (nm.includes('slot2')) { n.material = mHull; n.userData.colorSlot = 2; }
          else if (nm.includes('slot4')) { n.material = mGlow; n.userData.colorSlot = 3; }
          else { n.material = mBrass; n.userData.colorSlot = 3; }
        });
        root.add(tankClone);
      } else {
        ensurePresetCached('scifi_panzer').then(() => rebuildWorkpiece(true));
      }
      return {
        mesh: root,
        targetY: 0.68,
        camDist: 4.55,
        mmReferenceRadius: 1.18,
        targetBaseMm: 60,
        summary: 'Fahrzeug-Entwurf: Sci-Fi Sturm-Panzer „Aegis Mk-IV“',
        coins: 250,
      };
    }

    const isOgre = bodyType === 'ogre';
    const isDwarf = bodyType === 'dwarf';
    const isElf = bodyType === 'elf';
    const isLion = bodyType === 'lionfolk';
    const isSciFi = bodyType === 'scifi_trooper';

    const root = new THREE.Group();
    const baseRadius = isOgre ? 0.94 : 0.76;
    const baseGrp = buildWargameBase(isSciFi ? 'octagon' : 'round', baseRadius, pal);
    // Gemeißelte Schieferplatten auf dem Sockel für echten Tabletop-Detailgrad
    const slateMat = makeMat(0x2c2e34, pal, { roughness: 0.82, metalness: 0.08 });
    for (let s = 0; s < 5; s++) {
      const a = (s / 5) * Math.PI * 2 + 0.3;
      const tile = tagSlot(new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 1), slateMat), 0);
      tile.scale.set(1.35, 0.24, 1.1);
      tile.position.set(Math.cos(a) * baseRadius * 0.48, 0.165, Math.sin(a) * baseRadius * 0.48);
      tile.rotation.y = a;
      baseGrp.add(tile);
    }
    root.add(baseGrp);

    const armorMat = makeMat(pal.primary, pal, { metalness: 0.52, roughness: 0.34 });
    const darkSteelMat = makeMat(0x282b32, pal, { metalness: 0.76, roughness: 0.32 });
    const brightSteelMat = makeMat(0xcfd6e2, pal, { metalness: 0.86, roughness: 0.20 });
    const leatherMat = makeMat(pal.wood || 0x4b301d, pal, { roughness: 0.72, metalness: 0.08 });
    const clothMat = makeMat(pal.secondary, pal, { roughness: 0.64, metalness: 0.08 });
    const goldMat = makeMat(pal.accent, pal, { metalness: 0.80, roughness: 0.24 });
    const glowMat = makeMat(isRawGrey ? 0x8a9098 : 0x26f2ff, pal, {
      emissive: isRawGrey ? 0x000000 : pal.glow,
      emissiveIntensity: isRawGrey ? 0 : 1.15,
      roughness: 0.18,
    });
    const skinMat = makeMat(
      isRawGrey ? 0x82878f : (isOgre ? 0x788560 : (isLion ? 0xc58d46 : (isElf ? 0xe6c6a8 : 0xd6ad88))),
      pal,
      { roughness: 0.60, metalness: 0.04 }
    );

    const fig = new THREE.Group();
    fig.position.y = 0.16;

    const hM = isDwarf ? 0.80 : (isElf ? 1.07 : (isOgre ? 1.28 : 1.0));
    const wM = isDwarf ? 1.20 : (isElf ? 0.88 : (isOgre ? 1.40 : (isLion ? 1.12 : 1.0)));

    // 1. AUSMODELLIERTE PLATTENSTIEFEL (SABATONS), BEINSCHIENEN (GREAVES), KNIEKACHELN & SCHENKEL
    const greaveGeo = createLatheArmor([
      [0.068 * wM, 0.0], [0.078 * wM, 0.08 * hM], [0.098 * wM, 0.22 * hM],
      [0.086 * wM, 0.34 * hM], [0.092 * wM, 0.38 * hM],
    ], 26);
    const thighGeo = createLatheArmor([
      [0.086 * wM, 0.0], [0.112 * wM, 0.14 * hM], [0.122 * wM, 0.28 * hM], [0.105 * wM, 0.33 * hM],
    ], 26);

    for (const side of [-1, 1]) {
      const legGrp = new THREE.Group();
      const strideZ = pose === 'march' ? side * 0.12 : (pose === 'heroic' ? side * 0.04 : 0);
      legGrp.position.set(side * 0.175 * wM, 0, strideZ);
      if (pose === 'march') legGrp.rotation.x = side * -0.14;

      // Gepanzerter Sabaton-Stiefel mit Sohle & Zehenkappe
      const bootSole = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.145 * wM, 0.045, 0.26 * wM), darkSteelMat), 0);
      bootSole.position.set(0, 0.022, 0.035);
      legGrp.add(bootSole);

      const bootVamp = tagSlot(new THREE.Mesh(new THREE.SphereGeometry(0.082 * wM, 20, 14), darkSteelMat), 0);
      bootVamp.scale.set(0.92, 0.62, 1.55);
      bootVamp.position.set(0, 0.065, 0.055);
      legGrp.add(bootVamp);

      // Konturierte Beinschiene + Wadenriemen
      const greave = tagSlot(new THREE.Mesh(greaveGeo, isOgre ? leatherMat : armorMat), 2);
      greave.position.y = 0.06;
      greave.castShadow = true;
      legGrp.add(greave);

      for (const strapY of [0.16 * hM, 0.30 * hM]) {
        const strap = tagSlot(new THREE.Mesh(new THREE.TorusGeometry(0.088 * wM, 0.011, 10, 22), leatherMat), 1);
        strap.rotation.x = Math.PI / 2;
        strap.position.y = strapY;
        legGrp.add(strap);
      }

      // Kniekachel (Poleyn) mit seitlicher Messing-Rondelle
      const kneeCop = tagSlot(new THREE.Mesh(new THREE.SphereGeometry(0.086 * wM, 20, 16), goldMat), 3);
      kneeCop.scale.set(0.95, 1.08, 0.78);
      kneeCop.position.set(0, 0.42 * hM, 0.055 * wM);
      legGrp.add(kneeCop);

      // Oberschenkel-Hose / Cuisse
      const thigh = tagSlot(new THREE.Mesh(thighGeo, clothMat), 1);
      thigh.position.y = 0.41 * hM;
      thigh.castShadow = true;
      legGrp.add(thigh);

      // 3-stufig geschichtete Hüft-/Beinkacheln (Tassets)
      for (let ti = 0; ti < 3; ti++) {
        const tasset = tagSlot(new THREE.Mesh(
          new THREE.BoxGeometry(0.14 * wM, 0.075 * hM, 0.032),
          ti === 2 ? goldMat : armorMat
        ), ti === 2 ? 3 : 2);
        tasset.position.set(side * 0.065 * wM, (0.66 - ti * 0.062) * hM, 0.095 * wM);
        tasset.rotation.z = side * -0.18;
        tasset.rotation.x = -0.14;
        legGrp.add(tasset);
      }

      fig.add(legGrp);
    }

    // 2. ANATOMISCHER BRUSTHARNISCH (CUIRASS), WAFFENROCK (TABARD), KRIEGSGÜRTEL & HALSBERGE
    const pelvis = tagSlot(new THREE.Mesh(
      new THREE.CylinderGeometry(0.21 * wM, 0.18 * wM, 0.18 * hM, 24),
      darkSteelMat
    ), 0);
    pelvis.scale.set(1.05, 1.0, 0.80);
    pelvis.position.y = 0.70 * hM;
    fig.add(pelvis);

    const cuirassGeo = createLatheArmor([
      [0.185 * wM, 0.0],
      [0.205 * wM, 0.10 * hM],
      [0.258 * wM, 0.28 * hM],
      [0.272 * wM, 0.40 * hM],
      [0.215 * wM, 0.50 * hM],
      [0.145 * wM, 0.53 * hM],
    ], 30);
    const cuirass = tagSlot(new THREE.Mesh(cuirassGeo, armorMat), 2);
    cuirass.scale.set(1.06, 1.0, 0.82);
    cuirass.position.y = 0.74 * hM;
    cuirass.castShadow = true;
    fig.add(cuirass);

    // Erhabener Brustgrat + Ordens-Brustmedaillon
    const chestRidge = tagSlot(new THREE.Mesh(
      new THREE.CylinderGeometry(0.032 * wM, 0.055 * wM, 0.40 * hM, 6),
      goldMat
    ), 3);
    chestRidge.position.set(0, 1.00 * hM, 0.195 * wM);
    chestRidge.rotation.x = -0.08;
    fig.add(chestRidge);

    const chestStar = tagSlot(new THREE.Mesh(new THREE.OctahedronGeometry(0.058 * wM, 0), isSciFi ? glowMat : goldMat), 3);
    chestStar.position.set(0, 1.06 * hM, 0.225 * wM);
    fig.add(chestStar);

    if (isOgre) {
      // Massiver Oger-Wanstschild mit Stachelnabe
      const gutPlate = tagSlot(new THREE.Mesh(new THREE.SphereGeometry(0.24 * wM, 22, 18), goldMat), 3);
      gutPlate.scale.set(1.05, 0.88, 0.55);
      gutPlate.position.set(0, 0.86 * hM, 0.16 * wM);
      fig.add(gutPlate);
    }

    // Skulptierter Front- & Rück-Waffenrock (Tabard) mit echtem Faltenwurf!
    const tabardGeo = createSwallowtailClothGeometry(0.25 * wM, 0.46 * hM, 0.022, 0.04, true);
    const frontTabard = tagSlot(new THREE.Mesh(tabardGeo, clothMat), 1);
    frontTabard.position.set(0, 0.50 * hM, 0.145 * wM);
    frontTabard.rotation.x = -0.06;
    fig.add(frontTabard);

    const backCapeGeo = createSwallowtailClothGeometry(0.50 * wM, 0.84 * hM, 0.024, 0.09, false);
    const backCape = tagSlot(new THREE.Mesh(backCapeGeo, clothMat), 1);
    backCape.position.set(0, 0.82 * hM, -0.21 * wM);
    backCape.rotation.x = 0.15;
    fig.add(backCape);

    // Beschlagener Kriegsgürtel + Schnalle + Gürteltasche
    const warBelt = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.215 * wM, 0.222 * wM, 0.085, 28), leatherMat), 1);
    warBelt.scale.set(1.07, 1.0, 0.85);
    warBelt.position.y = 0.74 * hM;
    fig.add(warBelt);

    const buckleFrame = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.11 * wM, 0.105, 0.045), goldMat), 3);
    buckleFrame.position.set(0, 0.74 * hM, 0.188 * wM);
    fig.add(buckleFrame);

    const hipPouch = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.11, 0.075), leatherMat), 1);
    hipPouch.position.set(-0.22 * wM, 0.70 * hM, 0.08 * wM);
    hipPouch.rotation.z = 0.18;
    fig.add(hipPouch);

    // Halsberge (Gorget) mit Nietensaum
    const gorget = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.135 * wM, 0.195 * wM, 0.09, 24), darkSteelMat), 0);
    gorget.position.y = 1.26 * hM;
    fig.add(gorget);

    const gorgetRim = tagSlot(new THREE.Mesh(new THREE.TorusGeometry(0.142 * wM, 0.015, 10, 24), goldMat), 3);
    gorgetRim.rotation.x = Math.PI / 2;
    gorgetRim.position.y = 1.29 * hM;
    fig.add(gorgetRim);

    // 3. DREISTUFIG GESCHICHTETE SCHULTERPANZER (PAULDRONS) LINKS & RECHTS
    for (const side of [-1, 1]) {
      const pGrp = new THREE.Group();
      pGrp.position.set(side * 0.30 * wM, 1.20 * hM, 0);
      pGrp.rotation.z = side * -0.22;

      for (let layer = 0; layer < 3; layer++) {
        const sc = 1.0 - layer * 0.13;
        const dome = tagSlot(new THREE.Mesh(
          new THREE.SphereGeometry(0.155 * wM * sc, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58),
          layer === 0 ? armorMat : (layer === 1 ? darkSteelMat : goldMat)
        ), layer === 2 ? 3 : 2);
        dome.position.y = -layer * 0.048 * hM;
        dome.scale.set(1.08, 0.88, 1.12);
        dome.castShadow = true;
        pGrp.add(dome);

        const rim = tagSlot(new THREE.Mesh(new THREE.TorusGeometry(0.145 * wM * sc, 0.012, 10, 24), goldMat), 3);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = -layer * 0.048 * hM - 0.015;
        pGrp.add(rim);
      }

      // Aufrechter Klingenbrecher-Kragen (Haute-Piece) auf der Schulter
      const bladeGuard = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.12 * hM, 0.20 * wM), goldMat), 3);
      bladeGuard.position.set(side * -0.07 * wM, 0.08 * hM, 0);
      bladeGuard.rotation.z = side * 0.25;
      pGrp.add(bladeGuard);

      fig.add(pGrp);
    }

    // 4. RASSE-SPEZIFISCHE KÖPFE, VISIERHELME, ZOPFBÄRTE, LÖWENMÄHNE & SCI-FI-REAKTOR
    const headY = 1.44 * hM;
    const headGrp = new THREE.Group();
    headGrp.position.y = headY;
    if (pose === 'heroic') headGrp.rotation.y = -0.14;

    const cranium = tagSlot(new THREE.Mesh(
      new THREE.SphereGeometry(0.148 * (isOgre ? 1.18 : 1.0), 26, 22),
      isSciFi ? armorMat : skinMat
    ), isSciFi ? 2 : 1);
    cranium.scale.set(0.94, 1.06, 0.98);
    cranium.castShadow = true;
    headGrp.add(cranium);

    // Ausmodellierte Gesichtszüge (Kiefer, Nase, Brauenbogen) für unbedeckte Gesichter
    if (!isSciFi) {
      const jaw = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.078, 0.11, 16), skinMat), 1);
      jaw.position.set(0, -0.065, 0.035);
      headGrp.add(jaw);
      const nose = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.068, 8), skinMat), 1);
      nose.rotation.x = Math.PI * 0.42;
      nose.position.set(0, -0.005, 0.148);
      headGrp.add(nose);
    }

    if (isLion) {
      // 16-teiliger radialer Löwenmähnen-Kranz + Raubtier-Schnauze, Fangzähne & Ohren
      for (let m = 0; m < 16; m++) {
        const ang = (m / 16) * Math.PI * 2;
        const lock = tagSlot(new THREE.Mesh(createSculptedFlameGeometry(0.072, 0.24, m * 0.7), goldMat), 3);
        lock.position.set(Math.cos(ang) * 0.135, -0.04 + Math.sin(ang) * 0.135, -0.03);
        lock.rotation.z = ang - Math.PI / 2;
        lock.rotation.x = -0.35;
        headGrp.add(lock);
      }
      const muzzle = tagSlot(new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 14), skinMat), 1);
      muzzle.scale.set(0.95, 0.78, 1.25);
      muzzle.position.set(0, -0.04, 0.135);
      headGrp.add(muzzle);
      for (const sx of [-1, 1]) {
        const ear = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.09, 10), skinMat), 1);
        ear.position.set(sx * 0.12, 0.14, 0.0);
        ear.rotation.z = sx * -0.35;
        headGrp.add(ear);
      }
    } else if (isDwarf) {
      // Zwergischer Runen-Hörnerhelm + dreifach geflochtener Kriegsbart mit Goldringen
      const dHelm = tagSlot(new THREE.Mesh(
        new THREE.SphereGeometry(0.162, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.56),
        darkSteelMat
      ), 0);
      dHelm.position.y = 0.02;
      headGrp.add(dHelm);
      const nasal = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.12, 0.04), goldMat), 3);
      nasal.position.set(0, 0.01, 0.155);
      headGrp.add(nasal);
      for (const sx of [-1, 1]) {
        const horn = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.24, 14), goldMat), 3);
        horn.position.set(sx * 0.19, 0.11, 0.0);
        horn.rotation.z = sx * -0.85;
        headGrp.add(horn);
      }
      // 3 Zopfbärte + Goldklammern
      for (const bx of [-0.068, 0, 0.068]) {
        const len = bx === 0 ? 0.36 : 0.29;
        const braid = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.048, len, 12), leatherMat), 1);
        braid.rotation.x = Math.PI - 0.12;
        braid.position.set(bx, -0.19, 0.115);
        headGrp.add(braid);
        const clasp = tagSlot(new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.010, 8, 16), goldMat), 3);
        clasp.rotation.x = Math.PI / 2;
        clasp.position.set(bx, -0.24, 0.125);
        headGrp.add(clasp);
      }
    } else if (isElf) {
      // Hohelfen-Spitzhelm mit geschwungenen Adlerflügeln & Stirnjuwel
      const spireHelm = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.152, 0.34, 24), goldMat), 3);
      spireHelm.position.y = 0.15;
      headGrp.add(spireHelm);
      for (const sx of [-1, 1]) {
        const wing = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.24, 0.14), goldMat), 3);
        wing.position.set(sx * 0.155, 0.09, -0.01);
        wing.rotation.z = sx * -0.28;
        wing.rotation.x = 0.25;
        headGrp.add(wing);
        const ear = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.11, 8), skinMat), 1);
        ear.position.set(sx * 0.155, -0.01, 0.02);
        ear.rotation.z = sx * -1.15;
        headGrp.add(ear);
      }
    } else if (isOgre) {
      // Brutaler Eisen-Kieferschutz + zwei vorstehende Hauer
      const jawIron = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.135, 0.11, 10), darkSteelMat), 0);
      jawIron.position.set(0, -0.085, 0.04);
      headGrp.add(jawIron);
      for (const sx of [-1, 1]) {
        const tusk = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.13, 10), goldMat), 3);
        tusk.position.set(sx * 0.075, -0.04, 0.165);
        tusk.rotation.x = 0.35;
        tusk.rotation.z = sx * -0.2;
        headGrp.add(tusk);
      }
    } else if (isSciFi) {
      // Sci-Fi Mk-VIII Gefechtshelm mit leuchtendem T-Visier, Atemfiltern & Rücken-Sprungreaktor!
      const domeRidge = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.08, 0.26), goldMat), 3);
      domeRidge.position.set(0, 0.135, -0.01);
      headGrp.add(domeRidge);

      const visorBar = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.052, 0.08), glowMat), 3);
      visorBar.position.set(0, 0.02, 0.125);
      headGrp.add(visorBar);

      const mouthGrille = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 0.10, 8), darkSteelMat), 0);
      mouthGrille.position.set(0, -0.055, 0.115);
      mouthGrille.rotation.x = 0.25;
      headGrp.add(mouthGrille);

      for (const sx of [-1, 1]) {
        const filterCan = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.10, 14), darkSteelMat), 0);
        filterCan.position.set(sx * 0.105, -0.055, 0.095);
        filterCan.rotation.z = sx * 0.45;
        filterCan.rotation.x = Math.PI / 2;
        headGrp.add(filterCan);
      }

      // Schwerer Rücken-Fusionsreaktor mit Zwillings-Schubdüsen & Antenne
      const packGrp = new THREE.Group();
      packGrp.position.set(0, 1.04 * hM, -0.24 * wM);
      const packCore = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.36 * wM, 0.44 * hM, 0.18), armorMat), 2);
      packGrp.add(packCore);
      const reactorOrb = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.20, 18), glowMat), 3);
      reactorOrb.rotation.x = Math.PI / 2;
      packGrp.add(reactorOrb);
      for (const sx of [-1, 1]) {
        const thruster = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.22, 18), darkSteelMat), 0);
        thruster.position.set(sx * 0.17 * wM, 0.12 * hM, -0.04);
        thruster.rotation.z = sx * -0.18;
        packGrp.add(thruster);
      }
      fig.add(packGrp);
    } else {
      // Menschlicher Ordensritter: Geschlossener Barbuta-/Sallet-Visierhelm mit Helmkamm & Federbusch!
      const helmShell = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.162, 0.25, 24), brightSteelMat), 0);
      helmShell.position.y = 0.02;
      headGrp.add(helmShell);
      const helmDome = tagSlot(new THREE.Mesh(
        new THREE.SphereGeometry(0.150, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52),
        brightSteelMat
      ), 0);
      helmDome.position.y = 0.13;
      headGrp.add(helmDome);
      const visorSlit = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.028, 0.06), darkSteelMat), 1);
      visorSlit.position.set(0, 0.035, 0.138);
      headGrp.add(visorSlit);
      const crossFace = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.19, 0.025), goldMat), 3);
      crossFace.position.set(0, 0.0, 0.158);
      headGrp.add(crossFace);
      const crestPlume = tagSlot(new THREE.Mesh(createSculptedFlameGeometry(0.055, 0.28, 0.2), armorMat), 2);
      crestPlume.position.set(0, 0.24, -0.02);
      crestPlume.rotation.x = -0.65;
      headGrp.add(crestPlume);
    }
    fig.add(headGrp);

    // 5. GEGLIEDERTE PANZERARME MIT ELLBOGENKACHELN, PANZERHANDSCHUHEN & MEISTERWAFFEN
    function buildArticulatedArm(sideSign) {
      const armGrp = new THREE.Group();
      armGrp.position.set(sideSign * 0.33 * wM, 1.14 * hM, 0);

      const upper = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.072 * wM, 0.064 * wM, 0.26 * hM, 18), darkSteelMat), 0);
      upper.position.y = -0.13 * hM;
      armGrp.add(upper);

      const elbow = tagSlot(new THREE.Mesh(new THREE.SphereGeometry(0.072 * wM, 16, 14), goldMat), 3);
      elbow.position.y = -0.26 * hM;
      armGrp.add(elbow);

      const foreGrp = new THREE.Group();
      foreGrp.position.y = -0.26 * hM;
      const vambrace = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.068 * wM, 0.056 * wM, 0.24 * hM, 18), armorMat), 2);
      vambrace.position.y = -0.12 * hM;
      foreGrp.add(vambrace);

      // Ausmodellierte Panzerfaust (Gauntlet + Fingerknöchel)
      const gauntlet = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.095 * wM, 0.10, 0.105 * wM), darkSteelMat), 0);
      gauntlet.position.set(0, -0.26 * hM, 0.015);
      foreGrp.add(gauntlet);

      armGrp.add(foreGrp);
      return { armGrp, foreGrp };
    }

    // Rechter Waffenarm + detaillierte Hauptwaffe
    const rightArm = buildArticulatedArm(1);
    rightArm.armGrp.rotation.x = pose === 'heroic' ? -0.45 : (pose === 'guard' ? -0.25 : -0.68);
    rightArm.armGrp.rotation.z = 0.14;
    rightArm.foreGrp.rotation.x = pose === 'heroic' ? -0.52 : -0.38;

    const wpn = new THREE.Group();
    wpn.position.set(0, -0.27 * hM, 0.04);
    wpn.rotation.x = Math.PI * 0.44;

    // Geriffelter Ledergriff + Scheibenknauf für Nahkampfwaffen
    if (weapon !== 'plasma_rifle') {
      const grip = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.24, 14), leatherMat), 1);
      grip.position.y = -0.02;
      wpn.add(grip);
      const pommel = tagSlot(new THREE.Mesh(new THREE.OctahedronGeometry(0.048, 1), goldMat), 3);
      pommel.position.y = -0.15;
      wpn.add(pommel);
    }

    if (weapon === 'sword') {
      // Ritter-Breitschwert mit Parierstange, Hohlkehle (Fuller) & geschliffener Klingenspitze
      const crossguard = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.042, 0.058), goldMat), 3);
      crossguard.position.y = 0.10;
      wpn.add(crossguard);
      for (const qx of [-0.165, 0.165]) {
        const finial = tagSlot(new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12), goldMat), 3);
        finial.position.set(qx, 0.10, 0);
        wpn.add(finial);
      }
      const bladeBody = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.86, 0.024), brightSteelMat), 0);
      bladeBody.position.y = 0.54;
      bladeBody.castShadow = true;
      wpn.add(bladeBody);
      const fuller = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.66, 0.030), goldMat), 3);
      fuller.position.y = 0.46;
      wpn.add(fuller);
      const bladeTip = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.22, 4), brightSteelMat), 0);
      bladeTip.scale.set(1.0, 1.0, 0.28);
      bladeTip.rotation.y = Math.PI / 4;
      bladeTip.position.y = 1.08;
      wpn.add(bladeTip);
    } else if (weapon === 'hammer') {
      const haft = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 1.18, 14), leatherMat), 1);
      haft.position.y = 0.46;
      wpn.add(haft);
      const headCore = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.20, 0.36), darkSteelMat), 0);
      headCore.position.y = 0.96;
      wpn.add(headCore);
      const facePad = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.08, 8), goldMat), 3);
      facePad.rotation.x = Math.PI / 2;
      facePad.position.set(0, 0.96, 0.20);
      wpn.add(facePad);
      const rearSpike = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.22, 8), brightSteelMat), 0);
      rearSpike.rotation.x = -Math.PI / 2;
      rearSpike.position.set(0, 0.96, -0.26);
      wpn.add(rearSpike);
      const topSpike = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.18, 8), goldMat), 3);
      topSpike.position.y = 1.15;
      wpn.add(topSpike);
    } else if (weapon === 'axe') {
      const haft = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 1.12, 14), leatherMat), 1);
      haft.position.y = 0.44;
      wpn.add(haft);
      const collar = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.22, 12), goldMat), 3);
      collar.position.y = 0.90;
      wpn.add(collar);
      for (const sideB of [-1, 1]) {
        const axeWing = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.036, 20, 1, false, 0, Math.PI * 0.72), brightSteelMat), 0);
        axeWing.rotation.z = Math.PI / 2;
        axeWing.rotation.y = sideB === 1 ? 0.4 : Math.PI + 0.4;
        axeWing.position.set(0, 0.90, sideB * 0.08);
        wpn.add(axeWing);
      }
      const spearTop = tagSlot(new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.18, 8), goldMat), 3);
      spearTop.position.y = 1.08;
      wpn.add(spearTop);
    } else if (weapon === 'staff') {
      const pole = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.034, 1.48, 16), leatherMat), 1);
      pole.position.y = 0.56;
      wpn.add(pole);
      const cradle = tagSlot(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.022, 12, 24, Math.PI * 1.45), goldMat), 3);
      cradle.position.y = 1.36;
      cradle.rotation.z = -Math.PI * 0.22;
      wpn.add(cradle);
      const crystal = tagSlot(new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), glowMat), 3);
      crystal.scale.set(0.85, 1.45, 0.85);
      crystal.position.y = 1.38;
      wpn.add(crystal);
    } else {
      // Sci-Fi Impuls- & Plasmagewehr mit Kühlrippen, Laufmantel & Zieloptik
      const receiver = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.62, 0.17), darkSteelMat), 0);
      receiver.position.y = 0.24;
      wpn.add(receiver);
      const shroud = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.36, 0.14), armorMat), 2);
      shroud.position.set(0, 0.44, 0.02);
      wpn.add(shroud);
      const plasmaCore = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.26, 0.085), glowMat), 3);
      plasmaCore.position.set(0, 0.38, 0.065);
      wpn.add(plasmaCore);
      const barrel = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.30, 14), brightSteelMat), 0);
      barrel.position.set(0, 0.72, 0.02);
      wpn.add(barrel);
      const scope = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.18, 14), goldMat), 3);
      scope.position.set(0, 0.24, 0.12);
      wpn.add(scope);
      const mag = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.14, 0.16), goldMat), 3);
      mag.position.set(0, 0.20, -0.13);
      mag.rotation.x = 0.28;
      wpn.add(mag);
    }
    rightArm.foreGrp.add(wpn);
    fig.add(rightArm.armGrp);

    // Linker Arm + gewölbter 3D-Wappenschild / Fackel / Rücken-Standarte
    const leftArm = buildArticulatedArm(-1);
    leftArm.armGrp.rotation.x = pose === 'guard' ? -0.58 : -0.34;
    leftArm.armGrp.rotation.z = -0.16;
    leftArm.foreGrp.rotation.x = pose === 'guard' ? -0.52 : -0.35;

    if (offhand === 'shield') {
      const shGrp = new THREE.Group();
      shGrp.position.set(-0.08 * wM, -0.20 * hM, 0.13 * wM);
      shGrp.rotation.y = -0.38;
      shGrp.rotation.x = 0.32;

      const shieldBody = tagSlot(new THREE.Mesh(createCurvedHeaterShieldGeo(0.56 * wM, 0.74 * hM, 0.09, 0.036), armorMat), 2);
      shieldBody.castShadow = true;
      shGrp.add(shieldBody);

      // Erhabener goldener Schildbuckel + Ordenskreuz auf der gewölbten Vorderseite
      const boss = tagSlot(new THREE.Mesh(new THREE.SphereGeometry(0.085 * wM, 18, 16), isSciFi ? glowMat : goldMat), 3);
      boss.position.set(0, 0.05 * hM, 0.105);
      shGrp.add(boss);
      const vBar = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.48 * hM, 0.025), goldMat), 3);
      vBar.position.set(0, 0.02 * hM, 0.098);
      shGrp.add(vBar);
      const hBar = tagSlot(new THREE.Mesh(new THREE.BoxGeometry(0.34 * wM, 0.038, 0.025), goldMat), 3);
      hBar.position.set(0, 0.06 * hM, 0.092);
      shGrp.add(hBar);

      leftArm.foreGrp.add(shGrp);
    } else if (offhand === 'torch') {
      const tGrp = new THREE.Group();
      tGrp.position.set(0, -0.26 * hM, 0.05);
      tGrp.rotation.x = Math.PI * 0.35;
      const stick = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.56, 12), leatherMat), 1);
      stick.position.y = 0.18;
      tGrp.add(stick);
      const brazier = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.04, 0.12, 10), darkSteelMat), 0);
      brazier.position.y = 0.46;
      tGrp.add(brazier);
      const flame = tagSlot(new THREE.Mesh(
        createSculptedFlameGeometry(0.095, 0.30, 0.5),
        makeMat(0xff7700, pal, { emissive: 0xff4800, emissiveIntensity: isRawGrey ? 0 : 1.15 })
      ), 3);
      flame.position.y = 0.50;
      tGrp.add(flame);
      leftArm.foreGrp.add(tGrp);
    } else if (offhand === 'back_banner') {
      const bPole = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 1.55, 14), goldMat), 3);
      bPole.position.set(0, 1.58 * hM, -0.22 * wM);
      fig.add(bPole);
      const crossB = tagSlot(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.62, 12), goldMat), 3);
      crossB.rotation.z = Math.PI / 2;
      crossB.position.set(0, 2.28 * hM, -0.22 * wM);
      fig.add(crossB);
      const bCloth = tagSlot(new THREE.Mesh(createSwallowtailClothGeometry(0.54, 0.72, 0.028, 0.10, true), armorMat), 2);
      bCloth.position.set(0, 1.90 * hM, -0.20 * wM);
      fig.add(bCloth);
    }

    fig.add(leftArm.armGrp);
    fig.rotation.y = -0.18;
    root.add(fig);

    const bodySel = document.getElementById('char-body');
    const bodyLabel = bodySel.options[bodySel.selectedIndex].text.replace(/^[^\s]+\s/, '');
    const coinVal = isOgre ? 150 : 100;

    return {
      mesh: root,
      targetY: 0.94 * hM,
      camDist: isOgre ? 4.95 : 4.25,
      mmReferenceRadius: baseRadius,
      targetBaseMm: isOgre ? 40 : 32,
      summary: `Figur-Entwurf: ${bodyLabel}`,
      coins: coinVal,
    };
  }

  // ========================================================
  // KUNDENDATEI-INSPEKTOR (.STL, .OBJ, .GLB + ECHT-3D STUDIO-MUSTER)
  // ========================================================
  function buildCustomerModel(pal, schemeKey) {
    if (!state.customerModel) {
      // Sofortiger Start des gewählten Studio-3D-Modells beim ersten Frame (inkl. URL-Parameter ?preset=...)
      const urlPreset = new URLSearchParams(window.location.search).get('preset');
      const initialPreset = PRESET_DEMO_MODELS[urlPreset] ? urlPreset : 'stadtwache';
      const presetSel = document.getElementById('cust-preset-model');
      if (presetSel && presetSel.value !== initialPreset) {
        presetSel.value = initialPreset;
      }
      loadPresetCustomerModel(initialPreset, true);
      const pedestalOnly = new THREE.Group();
      pedestalOnly.add(buildWargameBase('round', 0.85, pal));
      return {
        mesh: pedestalOnly,
        summary: 'Lade Studio-Miniatur (Stadtwächter)...',
        coins: 100,
        targetY: 0.94,
        camDist: 4.15,
        targetBaseMm: 32,
        mmReferenceRadius: 0.85,
      };
    }

    const root = new THREE.Group();
    const baseChoice = document.getElementById('cust-base-plate')?.value || 'round_stone';
    const isVehicle = state.customerModel.presetKey === 'scifi_panzer';
    const hasOwnBase = Boolean(state.customerModel.presetKey);
    const baseRadius = isVehicle ? 1.05 : 0.85;
    let baseY = 0;

    if (!hasOwnBase && baseChoice === 'round_stone') {
      const b = buildWargameBase(isVehicle ? 'octagon' : 'round', baseRadius, pal);
      root.add(b);
      baseY = 0.16;
    } else if (baseChoice === 'hex_slate') {
      const b = buildWargameBase('hex', baseRadius, pal);
      root.add(b);
      baseY = 0.16;
    }

    const modelClone = state.customerModel.object.clone(true);
    modelClone.position.y += baseY;

    const keepOriginalMaterials = schemeKey === 'original_tex' && (state.customerModel.hasTextures || state.customerModel.presetKey);

    if (keepOriginalMaterials) {
      modelClone.traverse((node) => {
        if (node.isMesh) {
          node.userData.sharedAsset = true;
          node.castShadow = true;
          node.receiveShadow = true;
          if (state.wireframe && node.material) {
            const m = Array.isArray(node.material)
              ? node.material.map((mat) => { const c = mat.clone(); c.wireframe = true; return c; })
              : (() => { const c = node.material.clone(); c.wireframe = true; return c; })();
            node.material = m;
          }
        }
      });
    } else {
      const slotCustomMats = [
        makeMat(pal.base || 0x24262c, pal, { roughness: 0.55, metalness: 0.55 }),
        makeMat(pal.wood || 0x5c3820, pal, { roughness: 0.62, metalness: 0.20 }),
        makeMat(pal.primary, pal, { roughness: pal.roughness, metalness: pal.metalness }),
        makeMat(pal.accent, pal, { roughness: 0.28, metalness: 0.75 }),
      ];

      modelClone.traverse((node) => {
        if (node.isMesh) {
          node.userData.sharedAsset = true;
          const sIdx = node.userData.colorSlot !== undefined ? (node.userData.colorSlot % 4) : 2;
          node.material = state.customerModel.presetKey === 'scifi_panzer' ? slotCustomMats[sIdx] : slotCustomMats[2];
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });
    }

    root.add(modelClone);

    const filename = state.customerModel.filename;
    const tris = state.customerModel.tris;
    const summary = `${filename} (${tris.toLocaleString('de-DE')} Tris)`;
    const coins = state.customerModel.coins || 100;

    return {
      mesh: root,
      summary,
      coins,
      targetY: (isVehicle ? 0.84 : 0.88) + baseY,
      camDist: isVehicle ? 4.15 : 3.95,
      targetBaseMm: isVehicle ? 50 : 32,
      mmReferenceRadius: baseRadius,
    };
  }

  function processLoadedModel(objGroup, filename, filetype, customTargetHeight = null, presetKey = null) {
    const box = new THREE.Box3().setFromObject(objGroup);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetHeight = customTargetHeight || 1.72;
    const scaleFactor = targetHeight / (size.y > 0.05 ? size.y : maxDim);

    objGroup.position.x = -center.x * scaleFactor;
    objGroup.position.z = -center.z * scaleFactor;
    objGroup.position.y = -box.min.y * scaleFactor;
    objGroup.scale.setScalar(scaleFactor);

    const container = new THREE.Group();
    container.add(objGroup);

    const tris = countTriangles(container);

    const normX = size.x || 1;
    const ratioD = (size.z / normX).toFixed(1).replace('.', ',');
    const ratioH = (size.y / normX).toFixed(1).replace('.', ',');
    const dimStr = `1,0 : ${ratioD} : ${ratioH}`;

    let sizeClass, recommendedCategory, coins;
    if (presetKey === 'scifi_panzer') {
      sizeClass = 'Schwerer Kampf-Mech (50–60 mm) · 150 Münzen';
      recommendedCategory = 'large';
      coins = 150;
    } else if (presetKey === 'warrok' || tris > 150000 || size.y > size.x * 2.6) {
      sizeClass = 'Koloss / Boss-Monster (>60 mm) · 250 Münzen';
      recommendedCategory = 'colossus';
      coins = 250;
    } else if (tris > 45000 || size.x > 1.25 * size.z) {
      sizeClass = 'Groß / Oger (40–50 mm) · 150 Münzen';
      recommendedCategory = 'large';
      coins = 150;
    } else {
      sizeClass = 'Standard-Held (25–32 mm) · 100 Münzen';
      recommendedCategory = 'standard';
      coins = 100;
    }

    let verdict, verdictColor;
    if (tris <= 38000) {
      verdict = 'VTT-ideal (Bereit für Tabletop Simulator & Foundry VTT)';
      verdictColor = '#4ade80';
    } else if (tris <= 85000) {
      verdict = 'Mittlere Dichte — VTT-Polygonreduktion empfohlen';
      verdictColor = 'var(--gold-bright)';
    } else {
      verdict = `High-Poly Rohdatei (${tris.toLocaleString('de-DE')} Tris) — VTT-Reduktion nötig`;
      verdictColor = '#fca5a5';
    }

    let hasTextures = false;
    objGroup.traverse((n) => {
      if (n.isMesh && n.material) {
        n.userData.sharedAsset = true;
        if (n.geometry) n.geometry.userData = { sharedAsset: true };
        const mats = Array.isArray(n.material) ? n.material : [n.material];
        mats.forEach((m) => {
          if (!m) return;
          m.userData = { sharedAsset: true };
          if (m.map) {
            m.map.userData = { sharedAsset: true };
            hasTextures = true;
          }
        });
      }
    });

    state.customerModel = {
      object: container,
      rawSize: size,
      filename,
      filetype,
      presetKey,
      tris,
      dimStr,
      sizeClass,
      recommendedCategory,
      coins,
      verdict,
      verdictColor,
      hasTextures,
    };

    const triEl = document.getElementById('cust-tri-count');
    if (triEl) triEl.textContent = `${tris.toLocaleString('de-DE')} Tris`;
    const dimEl = document.getElementById('cust-dimensions');
    if (dimEl) dimEl.textContent = dimStr;
    const sizeEl = document.getElementById('cust-size-class');
    if (sizeEl) sizeEl.textContent = sizeClass;
    const verEl = document.getElementById('cust-vtt-verdict');
    if (verEl) {
      verEl.style.color = verdictColor;
      verEl.textContent = verdict;
    }

    if (presetKey) {
      state.lastInspectedRawFile = null;
      state.lastInspectedFileSizeMb = null;
    }
    syncInspectedFileHandoffBadge();

    rebuildWorkpiece(true);
  }

  function handleLoadedGeometry(geometry, filename, filetype) {
    const pal = PALETTES[document.getElementById('ctrl-color-scheme')?.value || 'sundrop'] || PALETTES.sundrop;
    const mesh = new THREE.Mesh(geometry, makeMat(pal.primary, pal));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const group = new THREE.Group();
    group.add(mesh);
    processLoadedModel(group, filename, filetype);
  }

  function handleLoadedObject(obj, filename, filetype) {
    processLoadedModel(obj, filename, filetype);
  }

  function handleLoadError(err, filename) {
    console.error('Fehler beim Laden von', filename, err);
    const verEl = document.getElementById('cust-vtt-verdict');
    if (verEl) {
      verEl.style.color = '#fca5a5';
      verEl.textContent = `Fehler beim Lesen von ${filename}`;
    }
  }

  // ========================================================
  // REBUILD & DREIECKS-ZÄHLER
  // ========================================================
  let currentBuildInfo = null;

  function countTriangles(obj) {
    let tris = 0;
    obj.traverse((node) => {
      if (node.isMesh && node.geometry) {
        const g = node.geometry;
        tris += g.index ? g.index.count / 3 : g.attributes.position.count / 3;
      }
    });
    return Math.round(tris);
  }

  // Vorbereitete Materialien für Live-4-Teilung (Weiß-Druck & 4-Farb-PLA)
  const whitePrintMat = new THREE.MeshStandardMaterial({
    color: 0xeae8e1,
    roughness: 0.52,
    metalness: 0.02,
  });
  const plaSlotMats = [
    new THREE.MeshStandardMaterial({ color: 0x26282e, roughness: 0.60, metalness: 0.0 }),
    new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.60, metalness: 0.0 }),
    new THREE.MeshStandardMaterial({ color: 0xa62119, roughness: 0.60, metalness: 0.0 }),
    new THREE.MeshStandardMaterial({ color: 0xe2b24a, roughness: 0.60, metalness: 0.0 }),
  ];
  const bgWhitePrint = new THREE.Color(0x13151a);
  const bgFourColor = new THREE.Color(0x161514);
  const bgTtsTable = new THREE.Color(0x0f1c14);
  const bgFoundryVtt = new THREE.Color(0x110f0d);
  const bgSingle = new THREE.Color(0x121114);

  let activePlaHexes = [0x383c46, 0x6e472b, 0x2a5cb5, 0xe5b84c];
  const quantized4ColTexCache = new Map();
  const normalizedVttMatCache = new Map();

  // Hebt zu dunkel gebackene Scan-/Tripo-PBR-Texturen (sRGB mean < 92) sanft in den Studio-Kontrastbereich,
  // ohne helle Glanzlichter auszubrennen oder Original-Exportdaten zu verändern.
  function getNormalizedVttMat(stdMat) {
    if (!stdMat) return null;
    const cacheKey = `${stdMat.uuid}_${state.wireframe ? 1 : 0}`;
    if (normalizedVttMatCache.has(cacheKey)) {
      return normalizedVttMatCache.get(cacheKey);
    }

    const vMat = stdMat.clone();
    vMat.wireframe = state.wireframe;
    vMat.envMapIntensity = 1.68;
    vMat.userData = { sharedAsset: true };

    if (typeof vMat.metalness === 'number') {
      vMat.metalness = vMat.metalnessMap ? Math.min(vMat.metalness, 0.72) : Math.min(vMat.metalness, 0.62);
    }
    if (typeof vMat.roughness === 'number') {
      vMat.roughness = Math.max(0.24, Math.min(0.88, vMat.roughness));
    }

    const srcTex = stdMat.map;
    const img = srcTex && srcTex.image;
    if (img && (img.width || img.videoWidth)) {
      try {
        const sz = Math.min(512, img.width || 512);
        const cnv = document.createElement('canvas');
        cnv.width = sz;
        cnv.height = sz;
        const ctx = cnv.getContext('2d');
        ctx.drawImage(img, 0, 0, sz, sz);
        const imd = ctx.getImageData(0, 0, sz, sz);
        const d = imd.data;

        let lumSum = 0;
        const pxCount = d.length / 4;
        for (let i = 0; i < d.length; i += 4) {
          lumSum += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        }
        const meanLum = lumSum / Math.max(1, pxCount);

        if (meanLum < 88) {
          const gamma = meanLum < 26 ? 0.62 : (meanLum < 55 ? 0.72 : 0.82);
          const gain = meanLum < 26 ? 1.22 : (meanLum < 55 ? 1.12 : 1.06);
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i] / 255;
            const g = d[i + 1] / 255;
            const b = d[i + 2] / 255;
            const lum = Math.max(0.004, 0.299 * r + 0.587 * g + 0.114 * b);
            const curved = Math.pow(lum, gamma);
            const targetLum = Math.min(0.92, (curved / (1 + 0.22 * curved)) * gain);
            const scale = targetLum / lum;
            // Sättigungs-Erhalt für satte Leder-, Wappenblau- & Goldtöne ohne milchiges Ausgrauen
            const nr = targetLum + (r * scale - targetLum) * 1.16;
            const ng = targetLum + (g * scale - targetLum) * 1.16;
            const nb = targetLum + (b * scale - targetLum) * 1.16;
            d[i] = Math.max(6, Math.min(255, Math.round(nr * 255)));
            d[i + 1] = Math.max(6, Math.min(255, Math.round(ng * 255)));
            d[i + 2] = Math.max(6, Math.min(255, Math.round(nb * 255)));
          }
          ctx.putImageData(imd, 0, 0);
          const liftedTex = new THREE.CanvasTexture(cnv);
          liftedTex.colorSpace = THREE.SRGBColorSpace;
          liftedTex.flipY = srcTex.flipY;
          liftedTex.wrapS = srcTex.wrapS;
          liftedTex.wrapT = srcTex.wrapT;
          liftedTex.userData = { sharedAsset: true };
          vMat.map = liftedTex;
        }
      } catch (_) {}
    } else if (vMat.color) {
      const hsl = { h: 0, s: 0, l: 0 };
      vMat.color.getHSL(hsl);
      if (hsl.l < 0.14) {
        vMat.color.setHSL(hsl.h, hsl.s, Math.min(0.32, hsl.l * 2.1 + 0.06));
      }
    }

    normalizedVttMatCache.set(cacheKey, vMat);
    return vMat;
  }

  function getQuantized4ColorMat(stdMat) {
    const srcTex = stdMat && stdMat.map;
    const img = srcTex && srcTex.image;
    if (!img || (!img.width && !img.videoWidth)) return null;

    const hexKey = `${srcTex.uuid}_${activePlaHexes.map((h) => h.toString(16)).join('_')}_${state.wireframe ? 1 : 0}`;
    if (quantized4ColTexCache.has(hexKey)) {
      return quantized4ColTexCache.get(hexKey);
    }

    try {
      const sz = 256;
      const cnv = document.createElement('canvas');
      cnv.width = sz;
      cnv.height = sz;
      const ctx = cnv.getContext('2d');
      ctx.drawImage(img, 0, 0, sz, sz);
      const imd = ctx.getImageData(0, 0, sz, sz);
      const d = imd.data;
      const rgbSlots = activePlaHexes.map((h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255]);

      // Adaptive Helligkeits-Perzentile statt starrer Schwellen (verhindert schwarzes Absumpfen dunkler Bakes)
      const hist = new Uint32Array(256);
      let validCount = 0;
      for (let i = 0; i < d.length; i += 4) {
        const l = Math.min(255, Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]));
        if (l > 4) {
          hist[l]++;
          validCount++;
        }
      }
      const percentile = (frac, fallback) => {
        if (validCount < 64) return fallback;
        const target = validCount * frac;
        let acc = 0;
        for (let k = 0; k < 256; k++) {
          acc += hist[k];
          if (acc >= target) return k;
        }
        return fallback;
      };
      const t0 = Math.max(12, percentile(0.30, 38));
      const t1 = Math.max(t0 + 8, percentile(0.66, 78));
      const t2 = Math.max(t1 + 8, percentile(0.88, 128));

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const chroma = maxC - minC;
        let s;
        if (b - Math.max(r, g) >= 14 && b > 34) {
          s = 2; // Echtes Schild-/Wappenblau gezielt auf Spule 3
        } else if (r - b >= 16 && g >= b && lum >= t1 * 0.85 && chroma >= 18) {
          s = 3; // Gold, Messing, Knochen & warme Haut gezielt auf Spule 4
        } else if (chroma < 16 && lum >= t1 * 0.78) {
          s = 0; // Neutrales Stahl-/Eisenmetall (Helm, Brustpanzer, Klinge) auf Spule 1 (Stahlgrau)
        } else {
          s = lum < t0 ? 0 : (lum < t2 ? 1 : 3);
        }
        d[i] = rgbSlots[s][0];
        d[i + 1] = rgbSlots[s][1];
        d[i + 2] = rgbSlots[s][2];
      }
      ctx.putImageData(imd, 0, 0);
      const qTex = new THREE.CanvasTexture(cnv);
      qTex.colorSpace = THREE.SRGBColorSpace;
      qTex.flipY = srcTex.flipY;
      qTex.userData = { sharedAsset: true };

      const qMat = new THREE.MeshStandardMaterial({
        map: qTex,
        roughness: 0.58,
        metalness: 0.04,
        wireframe: state.wireframe,
      });
      qMat.userData = { sharedAsset: true };
      quantized4ColTexCache.set(hexKey, qMat);
      return qMat;
    } catch (_) {
      return null;
    }
  }

  function syncPlaSpoolsFromPalette(pal, schemeKey) {
    const isFireMarker = state.activeTab === 'marker' && document.getElementById('marker-symbol')?.value === 'fire';
    const presetKey = state.activeTab === 'kundendatei' && state.customerModel?.presetKey;
    let hexes;
    if (presetKey && schemeKey === 'original_tex' && PRESET_DEMO_MODELS[presetKey]?.spools) {
      hexes = PRESET_DEMO_MODELS[presetKey].spools.slice();
      // Erste Spule von Tiefschwarz auf lesbares Schmiedestahl-Anthrazit heben
      if (hexes[0] === 0x242730 || hexes[0] === 0x22201e || hexes[0] === 0x242830 || hexes[0] === 0x26262c) {
        hexes[0] = 0x3c414d;
      }
      if (presetKey === 'stadtwache') {
        hexes = [0x626a78, 0x6b4327, 0x2453b3, 0xe2b44b];
      }
    } else {
      const isMonochromeScheme = schemeKey === 'sundrop' || schemeKey === 'roh_grau' || schemeKey === 'original_tex';
      const c0 = isMonochromeScheme ? 0x3c404a : (pal.base || 0x363942);
      const c1 = isMonochromeScheme ? 0x73482a : (pal.wood || 0x6e4528);
      const c2 = isFireMarker ? 0xd93409 : (isMonochromeScheme ? 0xa62119 : (pal.primary || 0xa62119));
      const c3 = isFireMarker ? 0xffcb2e : (isMonochromeScheme ? 0xe5b54c : (pal.accent || 0xe2b24a));
      hexes = [c0, c1, c2, c3];
    }
    activePlaHexes = hexes;
    hexes.forEach((hex, idx) => {
      plaSlotMats[idx].color.setHex(hex);
      plaSlotMats[idx].wireframe = state.wireframe;
    });
    whitePrintMat.wireframe = state.wireframe;

    const dotsWrap = document.getElementById('quad-spools-dots');
    if (dotsWrap) {
      dotsWrap.innerHTML = hexes
        .map((h) => `<span class="spool-dot" style="background:#${h.toString(16).padStart(6, '0')};"></span>`)
        .join('');
    }
  }

  function applyVariantMaterials(mode) {
    workpieceGroup.traverse((node) => {
      if (!node.isMesh || !node.userData.stdMat) return;
      if (mode === 'white') {
        node.material = whitePrintMat;
      } else if (mode === '4color') {
        if (node.userData.keepPlaqueTexIn4Col) {
          node.material = node.userData.stdMat;
        } else {
          const singleStd = Array.isArray(node.userData.stdMat) ? node.userData.stdMat[0] : node.userData.stdMat;
          const qMat = singleStd && singleStd.map ? getQuantized4ColorMat(singleStd) : null;
          if (qMat) {
            node.material = qMat;
          } else {
            const slot = node.userData.colorSlot !== undefined ? node.userData.colorSlot : 2;
            node.material = plaSlotMats[slot % 4];
          }
        }
      } else if (mode === 'tts' || mode === 'foundry' || mode === 'single') {
        if (Array.isArray(node.userData.stdMat)) {
          node.material = node.userData.stdMat.map((m) => getNormalizedVttMat(m) || m);
        } else {
          node.material = getNormalizedVttMat(node.userData.stdMat) || node.userData.stdMat;
        }
      } else {
        node.material = node.userData.stdMat;
      }
    });

    if (mode === 'white') {
      scene.environment = null;
      renderer.toneMappingExposure = 1.06;
      camFillLight.intensity = 0.38;
      hemiLight.intensity = 0.94;
      scene.background = bgWhitePrint;
      stageDiscMat.map = null;
      stageDiscMat.color.setHex(0x1b1e24);
      stageRingMat.color.setHex(0x88909c);
    } else if (mode === '4color') {
      scene.environment = studioEnvTex;
      renderer.toneMappingExposure = 1.14;
      camFillLight.intensity = 0.68;
      hemiLight.intensity = 1.12;
      scene.background = bgFourColor;
      stageDiscMat.map = null;
      stageDiscMat.color.setHex(0x1d1b19);
      stageRingMat.color.setHex(0xd96b27);
    } else if (mode === 'tts') {
      scene.environment = studioEnvTex;
      renderer.toneMappingExposure = 1.28;
      camFillLight.intensity = 0.96;
      hemiLight.intensity = 1.28;
      scene.background = bgTtsTable;
      stageDiscMat.map = null;
      stageDiscMat.color.setHex(0x11281b);
      stageRingMat.color.setHex(0xe0ae4c);
    } else if (mode === 'foundry') {
      scene.environment = studioEnvTex;
      renderer.toneMappingExposure = 1.32;
      camFillLight.intensity = 1.02;
      hemiLight.intensity = 1.32;
      scene.background = bgFoundryVtt;
      stageDiscMat.map = foundryGridTex;
      stageDiscMat.color.setHex(0xffffff);
      stageRingMat.color.setHex(0xff7a29);
    } else {
      scene.environment = studioEnvTex;
      renderer.toneMappingExposure = 1.28;
      camFillLight.intensity = 0.96;
      hemiLight.intensity = 1.28;
      scene.background = bgSingle;
      stageDiscMat.map = null;
      stageDiscMat.color.setHex(0x151318);
      stageRingMat.color.setHex(0x8a6d3b);
    }
    stageDiscMat.needsUpdate = true;
  }

  // Synchroner Münz-Kalkulator für Tab 01 (Figuren & Kreaturen rein für VTT)
  function computeWorkbenchCustomerCoins(category, transformValue) {
    const baseCoins = category === 'colossus' ? 250 : (category === 'large' ? 150 : 100);
    if (transformValue === 'living_mini') {
      return baseCoins + 150;
    }
    if (transformValue === 'custom_paint') {
      return category === 'colossus' ? 550 : (category === 'large' ? 400 : 350);
    }
    if (transformValue === 'full_package') {
      return category === 'colossus' ? 600 : (category === 'large' ? 450 : 400);
    }
    return baseCoins;
  }

  // Figuren in Tab 01 sind rein für VTT (kein .STL-Export); Studio-Referenzen zusätzlich ohne Gratis-.GLB-Export
  function isStudioPresetProtected() {
    return state.activeTab === 'kundendatei' && Boolean(!state.customerModel || state.customerModel.presetKey);
  }

  function syncExportButtonsProtection() {
    const isCharTab = state.activeTab === 'kundendatei';
    const studioLocked = isStudioPresetProtected();
    const stlBtn = document.getElementById('btn-export-stl');
    const glbBtn = document.getElementById('btn-export-glb');
    const lockBadge = document.getElementById('studio-ref-export-lock');
    // 3D-Druck (.STL) nur für Gegenstände, Marker, Banner & Gelände (Tabs 02–04)
    if (stlBtn) stlBtn.style.display = isCharTab ? 'none' : 'inline-flex';
    if (glbBtn) glbBtn.style.display = studioLocked ? 'none' : 'inline-flex';
    if (lockBadge) {
      lockBadge.textContent = studioLocked ? 'Studio-Referenz (VTT)' : '';
      lockBadge.classList.toggle('is-visible', studioLocked);
    }
  }

  // Rendert einmalig pro Modellwechsel ein scharfes 96x96 Top-Down 2D-Token für das Quadrant-4-Badge
  const tokenOrthoCam = new THREE.OrthographicCamera(-1.15, 1.15, 1.15, -1.15, 0.05, 12);
  function renderTopDownMiniToken() {
    const miniCnv = document.getElementById('quad-token-mini-canvas');
    if (!miniCnv) return;
    const prevRot = workpieceGroup.rotation.y;
    const prevStageVis = studioStageGroup.visible;
    try {
      studioStageGroup.visible = false;
      workpieceGroup.rotation.y = 0;
      applyVariantMaterials('foundry');
      const box = new THREE.Box3().setFromObject(workpieceGroup);
      const sz = new THREE.Vector3();
      const ctr = new THREE.Vector3();
      box.getSize(sz);
      box.getCenter(ctr);
      const halfSpan = Math.max(0.55, Math.max(sz.x, sz.z) * 0.56);
      tokenOrthoCam.left = -halfSpan;
      tokenOrthoCam.right = halfSpan;
      tokenOrthoCam.top = halfSpan;
      tokenOrthoCam.bottom = -halfSpan;
      tokenOrthoCam.position.set(ctr.x, box.max.y + 3.5, ctr.z + 0.35);
      tokenOrthoCam.lookAt(ctr.x, ctr.y, ctr.z);
      tokenOrthoCam.updateProjectionMatrix();

      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, 96, 96);
      renderer.render(scene, tokenOrthoCam);

      const ctx2d = miniCnv.getContext('2d');
      ctx2d.clearRect(0, 0, 96, 96);
      ctx2d.drawImage(
        canvas,
        0,
        Math.max(0, canvas.height - Math.round(96 * renderer.getPixelRatio())),
        Math.round(96 * renderer.getPixelRatio()),
        Math.round(96 * renderer.getPixelRatio()),
        0,
        0,
        96,
        96
      );
    } catch (_) {
    } finally {
      studioStageGroup.visible = prevStageVis;
      workpieceGroup.rotation.y = prevRot;
      renderer.setViewport(0, 0, viewportW, viewportH);
    }
  }

  function rebuildWorkpiece(resetCamera = false) {
    clearGroup(workpieceGroup);
    const schemeKey = document.getElementById('ctrl-color-scheme').value || 'original_tex';
    const pal = PALETTES[schemeKey] || PALETTES.glutrot;

    let built;
    if (state.activeTab === 'marker') {
      built = buildMarkerModel(pal);
    } else if (state.activeTab === 'flagge') {
      built = buildFlagModel(pal);
    } else if (state.activeTab === 'moebel') {
      built = buildFurnitureModel(pal);
    } else {
      built = buildCustomerModel(pal, schemeKey);
    }

    currentBuildInfo = built;
    workpieceGroup.add(built.mesh);

    // Standard-Materialien & 4-Farb-Slots auf jedem Sub-Mesh sichern
    let autoIdx = 0;
    workpieceGroup.traverse((node) => {
      if (node.isMesh) {
        node.userData.stdMat = node.material;
        if (node.userData.colorSlot === undefined) {
          node.userData.colorSlot = autoIdx % 4;
          autoIdx++;
        }
      }
    });
    syncPlaSpoolsFromPalette(pal, schemeKey);

    const triCount = countTriangles(workpieceGroup);
    const triFormatted = triCount.toLocaleString('de-DE');
    const triEl = document.getElementById('hud-tri-count');
    if (triEl) triEl.textContent = triFormatted;
    const quadTriEl = document.getElementById('quad-hud-tris');
    if (quadTriEl) quadTriEl.textContent = triFormatted;

    const summaryEl = document.getElementById('creator-item-summary');
    if (summaryEl) summaryEl.textContent = built.summary;

    const coinEl = document.getElementById('creator-coin-cost');
    if (coinEl) {
      if (state.activeTab === 'kundendatei') {
        const cat = state.customerModel ? state.customerModel.recommendedCategory : 'standard';
        const transVal = document.getElementById('cust-target-transform')?.value || 'stl_to_vtt';
        const liveCoins = computeWorkbenchCustomerCoins(cat, transVal);
        coinEl.textContent = `${liveCoins} Münzen (${(liveCoins / 100).toFixed(2).replace('.', ',')} €)`;
      } else if (state.activeTab === 'figur') {
        coinEl.textContent = `ab ${built.coins} Münzen / Figur`;
      } else {
        coinEl.textContent = `${built.coins} Münzen / Set`;
      }
    }

    syncExportButtonsProtection();

    if (resetCamera) {
      controls.target.set(0, built.targetY, 0);
      camera.position.set(0, built.targetY + 1.15, built.camDist);
      controls.update();
    }

    renderTopDownMiniToken();
  }

  // ========================================================
  // TAB-WECHSEL DER 4 AKTIVEN ALPHA-WERKBANK-MODULE
  // ========================================================
  const tabLabels = {
    kundendatei: 'Eigene Datei prüfen (Alpha)',
    marker: 'Marker & Tokens (Alpha)',
    flagge: 'Banner & Flaggen (Alpha)',
    moebel: 'Möbel & Gelände (Alpha)',
  };

  function activateCreatorTab(nextTab) {
    if (!nextTab || !tabLabels[nextTab]) return;

    document.querySelectorAll('.creator-tab-btn').forEach((b) => {
      const active = b.getAttribute('data-tab') === nextTab;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    state.activeTab = nextTab;

    ['kundendatei', 'marker', 'flagge', 'moebel'].forEach((key) => {
      const panel = document.getElementById(`panel-${key}`);
      if (panel) panel.style.display = key === nextTab ? 'flex' : 'none';
    });

    const modeEl = document.getElementById('hud-active-mode');
    if (modeEl) modeEl.textContent = tabLabels[nextTab] || nextTab;
    const quadModeEl = document.getElementById('quad-hud-mode');
    if (quadModeEl) quadModeEl.textContent = tabLabels[nextTab] || nextTab;

    syncQuadUi();
    rebuildWorkpiece(true);
  }

  document.querySelectorAll('.creator-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activateCreatorTab(btn.getAttribute('data-tab'));
    });
  });

  // Direktsprung aus Shop / Portal (?tab=marker|flagge|moebel)
  const initialUrlTab = new URLSearchParams(window.location.search).get('tab');
  if (initialUrlTab && ['kundendatei', 'marker', 'flagge', 'moebel'].includes(initialUrlTab)) {
    activateCreatorTab(initialUrlTab);
  }

  // Slider-Anzeigewerte live aktualisieren
  const sliderBindings = [
    ['marker-size-mm', 'val-marker-size', (v) => `${v} mm`],
    ['flag-wind', 'val-flag-wind', (v) => `${v} %`],
    ['furn-width', 'val-furn-width', (v) => `${v} %`],
    ['furn-height', 'val-furn-height', (v) => `${v} Ebenen`],
    ['furn-clutter', 'val-furn-clutter', (v) => `${v} %`],
  ];
  for (const [inputId, labelId, fmt] of sliderBindings) {
    const inp = document.getElementById(inputId);
    const lbl = document.getElementById(labelId);
    if (inp && lbl) {
      inp.addEventListener('input', () => {
        lbl.textContent = fmt(inp.value);
        rebuildWorkpiece(false);
      });
    }
  }

  // Alle übrigen Selects und Textfelder im Baukasten beobachten
  document.querySelectorAll('.creator-controls-panel select, .creator-controls-panel input[type="text"]').forEach((el) => {
    if (el.id === 'cust-preset-model') return;
    const evt = el.tagName === 'SELECT' ? 'change' : 'input';
    el.addEventListener(evt, () => {
      const resetCam = el.id === 'char-body';
      rebuildWorkpiece(resetCam);
    });
  });

  // Schnellwahl für echte High-Detail Studio-3D-Muster in Punkt 1 (Stadtwächter, Sci-Fi Panzer, Boss-Monster, Skelett)
  const custPresetSelect = document.getElementById('cust-preset-model');
  custPresetSelect?.addEventListener('change', () => {
    const fileInp = document.getElementById('cust-file-input');
    if (fileInp) fileInp.value = '';
    loadPresetCustomerModel(custPresetSelect.value, true);
  });

  // Kundendatei-Loader (.STL / .OBJ / .GLB) + automatische Übergabe-Vormerkung im Formular
  function syncInspectedFileHandoffBadge() {
    const badgeEl = document.getElementById('handoff-inspected-badge');
    if (!badgeEl) return;
    if (state.customerModel && !state.customerModel.presetKey) {
      const mbTxt = state.lastInspectedFileSizeMb ? ` · ${state.lastInspectedFileSizeMb} MB` : '';
      badgeEl.textContent = `Geprüft: ${state.customerModel.filename} (${state.customerModel.tris.toLocaleString('de-DE')} Tris${mbTxt})`;
      badgeEl.style.color = 'var(--emerald)';
      badgeEl.style.borderColor = 'rgba(74, 222, 128, 0.42)';
    } else {
      badgeEl.textContent = 'Noch keine lokale Datei geprüft';
      badgeEl.style.color = '';
      badgeEl.style.borderColor = '';
    }
  }

  document.getElementById('beta-file-delivery-mode')?.addEventListener('change', (ev) => {
    const wrap = document.getElementById('beta-cloud-url-wrap');
    if (wrap) {
      wrap.style.opacity = ev.target.value.includes('Kein eigener Datei-Upload') ? '0.45' : '1';
    }
  });

  const custFileInput = document.getElementById('cust-file-input');
  custFileInput?.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    state.lastInspectedRawFile = file;
    state.lastInspectedFileSizeMb = (file.size / (1024 * 1024)).toFixed(1).replace('.', ',');

    const filename = file.name;
    const ext = filename.split('.').pop().toLowerCase();
    const reader = new FileReader();

    const verEl = document.getElementById('cust-vtt-verdict');
    if (verEl) {
      verEl.style.color = 'var(--gold-bright)';
      verEl.textContent = `Lese ${filename}...`;
    }

    if (ext === 'stl') {
      reader.readAsArrayBuffer(file);
      reader.onload = (evt) => {
        try {
          const loader = new STLLoader();
          const geometry = loader.parse(evt.target.result);
          geometry.computeVertexNormals();
          geometry.center();
          handleLoadedGeometry(geometry, filename, 'stl');
        } catch (err) {
          handleLoadError(err, filename);
        }
      };
      reader.onerror = (err) => handleLoadError(err, filename);
    } else if (ext === 'obj') {
      reader.readAsText(file);
      reader.onload = (evt) => {
        try {
          const loader = new OBJLoader();
          const objGroup = loader.parse(evt.target.result);
          handleLoadedObject(objGroup, filename, 'obj');
        } catch (err) {
          handleLoadError(err, filename);
        }
      };
      reader.onerror = (err) => handleLoadError(err, filename);
    } else if (ext === 'glb' || ext === 'gltf') {
      reader.readAsArrayBuffer(file);
      reader.onload = (evt) => {
        try {
          const loader = new GLTFLoader();
          loader.parse(
            evt.target.result,
            '',
            (gltf) => {
              handleLoadedObject(gltf.scene, filename, 'glb');
            },
            (err) => handleLoadError(err, filename)
          );
        } catch (err) {
          handleLoadError(err, filename);
        }
      };
      reader.onerror = (err) => handleLoadError(err, filename);
    } else {
      alert('Unterstützte Dateiformate sind .stl, .obj, .glb und .gltf');
    }
  });

  document.getElementById('btn-cust-reset-demo')?.addEventListener('click', () => {
    const fileInp = document.getElementById('cust-file-input');
    if (fileInp) fileInp.value = '';
    const chosenPreset = document.getElementById('cust-preset-model')?.value || 'stadtwache';
    loadPresetCustomerModel(chosenPreset, true);
  });

  // ========================================================
  // TOOLBAR: KAMERA, DREHTELLER, GITTERNETZ & ECHTE DATEI-EXPORTE
  // ========================================================
  document.getElementById('btn-cam-reset')?.addEventListener('click', () => {
    if (!currentBuildInfo) return;
    workpieceGroup.rotation.y = 0;
    controls.target.set(0, currentBuildInfo.targetY, 0);
    camera.position.set(0, currentBuildInfo.targetY + 1.35, currentBuildInfo.camDist);
    controls.update();
  });

  const spinBtn = document.getElementById('btn-toggle-spin');
  spinBtn?.addEventListener('click', () => {
    state.autoSpin = !state.autoSpin;
    spinBtn.textContent = state.autoSpin ? 'Drehteller: An' : 'Drehteller: Aus';
  });

  const quadBtn = document.getElementById('btn-toggle-quad');
  const quadOverlay = document.getElementById('quad-view-overlay');
  const topHud = document.getElementById('viewport-hud-top');
  function syncQuadUi() {
    const isTri = state.activeTab === 'kundendatei';
    if (quadBtn) {
      const splitLabel = isTri ? '3er-Split: <strong>An</strong>' : '4-Teilung: <strong>An</strong>';
      quadBtn.innerHTML = state.quadView ? splitLabel : 'Einzelansicht';
      quadBtn.classList.toggle('is-quad-active', state.quadView);
    }
    if (quadOverlay) {
      quadOverlay.style.display = state.quadView ? 'block' : 'none';
      quadOverlay.classList.toggle('is-tri-split', isTri);
    }
    const lbl1 = document.getElementById('quad-label-1');
    const lbl2 = document.getElementById('quad-label-2');
    const lbl3 = document.getElementById('quad-label-3');
    const badge4 = document.getElementById('quad-badge-4');
    const spoolDots = document.getElementById('quad-spools-dots');
    if (isTri) {
      if (lbl1) lbl1.innerHTML = 'Roh-Geometrie <small>(Mesh-Check)</small>';
      if (lbl2) lbl2.innerHTML = 'Tabletop Simulator <small>(TTS)</small>';
      if (lbl3) lbl3.innerHTML = 'Foundry VTT <small>(3D-Battlemap &amp; 2D-Token)</small>';
      if (badge4) badge4.style.display = 'none';
      if (spoolDots) spoolDots.style.display = 'none';
    } else {
      if (lbl1) lbl1.innerHTML = 'Druckdatei Weiß <small>(PLA / Resin)</small>';
      if (lbl2) lbl2.textContent = '4-Farben-Druck';
      if (lbl3) lbl3.innerHTML = 'Tabletop Simulator <small>(TTS)</small>';
      if (badge4) badge4.style.display = 'inline-flex';
      if (spoolDots) spoolDots.style.display = 'inline-flex';
    }
    if (topHud) {
      topHud.style.display = 'flex';
    }
  }
  quadBtn?.addEventListener('click', () => {
    state.quadView = !state.quadView;
    syncQuadUi();
  });
  syncQuadUi();

  const wireBtn = document.getElementById('btn-toggle-wire');
  wireBtn?.addEventListener('click', () => {
    state.wireframe = !state.wireframe;
    wireBtn.textContent = state.wireframe ? 'Vollmodell' : 'Gitternetz';
    rebuildWorkpiece(false);
  });

  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function makeSafeSlug() {
    const base = (currentBuildInfo?.summary || state.activeTab)
      .toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_|_$/g, '');
    return `miniaturen_schmiede_${base.slice(0, 38) || 'modell'}`;
  }

  // .STL-Export im exakten Millimeter-Maßstab für Gegenstände, Marker, Banner & Gelände (Tabs 02–04)
  document.getElementById('btn-export-stl')?.addEventListener('click', () => {
    if (!currentBuildInfo || state.activeTab === 'kundendatei' || isStudioPresetProtected()) return;
    applyVariantMaterials('single');
    const exporter = new STLExporter();
    const clone = workpieceGroup.clone(true);
    const mmFactor = (currentBuildInfo.targetBaseMm / 2) / (currentBuildInfo.mmReferenceRadius || 0.72);
    clone.scale.setScalar(mmFactor);
    // Three.js Y-up -> Slicer +Z-up ((0,+1,0) -> (0,0,+1))
    clone.rotation.set(Math.PI / 2, 0, 0);
    clone.updateMatrixWorld(true);

    const binaryStl = exporter.parse(clone, { binary: true });
    const blob = new Blob([binaryStl], { type: 'application/octet-stream' });
    triggerBlobDownload(blob, `${makeSafeSlug()}.stl`);
  });

  // .GLB-Export (kompatibel mit Foundry VTT 3D-Modulen & Blender)
  document.getElementById('btn-export-glb')?.addEventListener('click', () => {
    if (!currentBuildInfo || isStudioPresetProtected()) return;
    applyVariantMaterials('single');
    const exporter = new GLTFExporter();
    const clone = workpieceGroup.clone(true);
    clone.rotation.set(0, 0, 0);
    clone.updateMatrixWorld(true);

    exporter.parse(
      clone,
      (result) => {
        const blob = new Blob([result], { type: 'model/gltf-binary' });
        triggerBlobDownload(blob, `${makeSafeSlug()}.glb`);
      },
      (err) => console.error('GLB-Export-Fehler:', err),
      { binary: true }
    );
  });

  // .PNG-Schnappschuss
  document.getElementById('btn-export-png')?.addEventListener('click', () => {
    if (!currentBuildInfo) return;
    renderFrame();
    canvas.toBlob((blob) => {
      if (blob) triggerBlobDownload(blob, `${makeSafeSlug()}_vorschau.png`);
    }, 'image/png');
  });

  // ========================================================
  // STRUKTURIERTE ARBEITSAUFTRÄGE (POS. 1..N MIT KLAREM „WOFÜR“)
  // ========================================================
  state.workOrders = [];
  let autoGeneratedProjectTitle = '';

  const escOrderHtml = (s) =>
    String(s || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));

  function generateOrderId() {
    const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    const timeSeed = Date.now().toString(36).toUpperCase().slice(-2);
    let randPart = '';
    for (let i = 0; i < 2; i++) {
      randPart += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return `MS-2026-${timeSeed}${randPart}`;
  }

  function maybePrefillProjectTitle(suggested) {
    const titleEl = document.getElementById('beta-project-title');
    if (!titleEl || !suggested) return;
    const cur = titleEl.value.trim();
    if (!cur || cur === autoGeneratedProjectTitle) {
      titleEl.value = suggested;
      autoGeneratedProjectTitle = suggested;
    }
  }

  function renderWorkOrdersList() {
    const listEl = document.getElementById('work-orders-list');
    const badgeEl = document.getElementById('work-orders-summary-badge');
    const clearBtn = document.getElementById('btn-clear-work-orders');
    if (!listEl) return;

    const count = state.workOrders.length;
    const totalCoins = state.workOrders.reduce((sum, w) => sum + (Number(w.coins) || 0), 0);

    if (badgeEl) {
      badgeEl.textContent =
        count === 0
          ? '0 Arbeitsaufträge'
          : `${count} ${count === 1 ? 'Arbeitsauftrag' : 'Arbeitsaufträge'} · ${totalCoins.toLocaleString('de-DE')} M. Richtwert`;
    }
    if (clearBtn) {
      clearBtn.style.display = count > 0 ? 'inline-flex' : 'none';
    }

    const floatDock = document.getElementById('floating-order-dock');
    const floatText = document.getElementById('floating-order-dock-text');
    if (floatDock) {
      floatDock.classList.toggle('is-visible', count > 0);
      if (floatText && count > 0) {
        floatText.textContent = `${count} ${count === 1 ? 'Arbeitsauftrag' : 'Arbeitsaufträge'} · ${totalCoins.toLocaleString('de-DE')} M.`;
      }
    }

    if (count === 0) {
      listEl.innerHTML =
        '<div class="work-order-empty">Noch keine einzelne Position in der Liste. Du kannst geprüfte Modelle oben aus der <strong>3D-Werkbank</strong>, deine Auswahl aus der <strong>Preistabelle / dem Beispielrechner</strong> oder direkt über die Felder unten als konkrete <strong>Arbeitsaufträge (inkl. Wofür)</strong> hinzufügen.</div>';
      return;
    }

    listEl.innerHTML = state.workOrders
      .map(
        (wo, idx) => `<div class="work-order-card" data-wo-id="${escOrderHtml(wo.id)}">
          <span class="work-order-pos">Pos. ${idx + 1}</span>
          <div class="work-order-field">
            <span class="work-order-field-label">Was (Modell / Menge)</span>
            <span class="work-order-field-val">${escOrderHtml(wo.itemLabel)}</span>
          </div>
          <div class="work-order-field">
            <span class="work-order-field-label">Arbeitsauftrag (Leistung)</span>
            <span class="work-order-field-val">${escOrderHtml(wo.taskLabel)}</span>
          </div>
          <div class="work-order-field">
            <span class="work-order-field-label">Wofür (Zielformat / Einsatz)</span>
            <span class="work-order-field-val is-for">${escOrderHtml(wo.targetFor)}</span>
          </div>
          <span class="work-order-coins">${(Number(wo.coins) || 0).toLocaleString('de-DE')} M.</span>
          <button type="button" class="work-order-remove" data-remove-wo="${escOrderHtml(wo.id)}" title="Diesen Arbeitsauftrag entfernen" aria-label="Position ${idx + 1} entfernen">&times;</button>
        </div>`
      )
      .join('');

    listEl.querySelectorAll('[data-remove-wo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-remove-wo');
        state.workOrders = state.workOrders.filter((w) => w.id !== targetId);
        renderWorkOrdersList();
      });
    });
  }

  function pushWorkOrder(entry) {
    state.workOrders.push({
      id: `wo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      itemLabel: entry.itemLabel || '1× 3D-Modell',
      taskLabel: entry.taskLabel || 'Digitale 3D-Aufbereitung',
      targetFor: entry.targetFor || 'Beides: Tabletop Simulator + Foundry VTT',
      coins: Math.max(0, Number(entry.coins) || 0),
      source: entry.source || 'manuell',
    });
    renderWorkOrdersList();
  }

  // Schnell-Zeile im Formular (Leistungs-Wechsel schlägt passende Münzen & Wofür vor)
  const woTaskSel = document.getElementById('wo-task-type');
  const woTargetSel = document.getElementById('wo-target-for');
  const woCoinsInp = document.getElementById('wo-coins-est');
  woTaskSel?.addEventListener('change', () => {
    const opt = woTaskSel.options[woTaskSel.selectedIndex];
    if (!opt) return;
    const defCoins = opt.getAttribute('data-coins');
    const defTarget = opt.getAttribute('data-default-target');
    if (woCoinsInp && defCoins) woCoinsInp.value = defCoins;
    if (woTargetSel && defTarget) woTargetSel.value = defTarget;
  });

  document.getElementById('beta-vtt-target')?.addEventListener('change', (ev) => {
    const val = ev.target.value;
    if (woTargetSel) {
      const match = Array.from(woTargetSel.options).find((o) => o.value === val);
      if (match) woTargetSel.value = val;
    }
  });

  document.getElementById('btn-add-work-order')?.addEventListener('click', () => {
    const nameInp = document.getElementById('wo-item-name');
    const rawName = (nameInp?.value || '').trim();
    const itemLabel = rawName || `1× Kundenmodell (Position ${state.workOrders.length + 1})`;
    const taskLabel = woTaskSel ? woTaskSel.value : 'VTT-Aufbereitung inkl. Knochen-Sundrop';
    const targetFor = woTargetSel
      ? woTargetSel.options[woTargetSel.selectedIndex].text
      : 'Beides (Tabletop Simulator + Foundry VTT)';
    const coins = Math.max(0, parseInt(woCoinsInp?.value, 10) || 0);

    pushWorkOrder({
      itemLabel,
      taskLabel,
      targetFor,
      coins,
      source: 'manuell',
    });

    if (rawName) {
      maybePrefillProjectTitle(
        state.workOrders.length === 1 ? `Auftrag: ${rawName}` : `Sammelauftrag (${state.workOrders.length} Arbeitsaufträge)`
      );
    }
    if (nameInp) nameInp.value = '';
  });

  document.getElementById('btn-clear-work-orders')?.addEventListener('click', () => {
    state.workOrders = [];
    renderWorkOrdersList();
  });

  // Entwurf / Prüfung aus 3D-Werkbank als strukturierten Arbeitsauftrag übernehmen
  document.getElementById('btn-add-to-order')?.addEventListener('click', () => {
    if (!currentBuildInfo) return;
    const addedFb = document.getElementById('creator-added-feedback');

    if (state.activeTab === 'kundendatei') {
      const transformSel = document.getElementById('cust-target-transform');
      const transVal = transformSel ? transformSel.value : 'stl_to_vtt';
      const transformLabel = transformSel ? transformSel.options[transformSel.selectedIndex].text : 'All-VTT Umbau';
      const baseSel = document.getElementById('cust-base-plate');
      const baseLabel = baseSel ? baseSel.options[baseSel.selectedIndex].text.split('(')[0].trim() : 'Rund-Base';
      const presetSel = document.getElementById('cust-preset-model');
      const presetTitle = presetSel
        ? presetSel.options[presetSel.selectedIndex].text.split('(')[0].trim()
        : 'Referenz-Miniatur';
      const modelName = state.customerModel ? state.customerModel.filename : presetTitle;
      const triCount = state.customerModel ? state.customerModel.tris : countTriangles(workpieceGroup);
      const cat = state.customerModel ? state.customerModel.recommendedCategory : 'standard';
      const posCoins = computeWorkbenchCustomerCoins(cat, transVal);

      let targetFor = 'Beides (Tabletop Simulator + Foundry VTT)';
      if (transVal === 'living_mini') {
        targetFor = 'Foundry VTT & 3D-Spieltische (Living-Miniature .GLB)';
      } else if (transVal === 'custom_paint') {
        targetFor = 'Tabletop Simulator & Foundry VTT (Digitaler Malkasten)';
      } else if (transVal === 'full_package') {
        targetFor = 'Alle VTTs (Wunschfarben + Living Miniature + TTS + Foundry VTT + 2D-Token)';
      }

      pushWorkOrder({
        itemLabel: `${modelName} (${triCount.toLocaleString('de-DE')} Tris · ${baseLabel})`,
        taskLabel: transformLabel,
        targetFor,
        coins: posCoins,
        source: 'werkbank',
      });

      const cleanBaseName = modelName.replace(/\.(stl|obj|glb|gltf)$/i, '');
      maybePrefillProjectTitle(
        state.workOrders.length === 1
          ? `Aufbereitung: ${cleanBaseName}`
          : ` Figurenpaket (${state.workOrders.length} Arbeitsaufträge)`.trim()
      );

      const mappedRowId =
        transVal === 'living_mini'
          ? 'living_mini'
          : cat === 'colossus'
            ? 'colossus_vtt'
            : cat === 'large'
              ? 'large_vtt'
              : 'std_vtt';
      const mappedTier =
        transVal === 'custom_paint'
          ? 'full_recolor'
          : transVal === 'full_package'
            ? 'extra_colors'
            : 'sundrop';
      bumpTableSelection(mappedRowId, mappedTier, 1);

      const orderMode = document.getElementById('beta-order-mode');
      if (orderMode && state.workOrders.length > 5) {
        orderMode.value = 'Reguläre Auftrags-Anfrage / Münzpaket';
      }

      if (addedFb) {
        addedFb.textContent = `Als Pos. ${state.workOrders.length} (${modelName} -> ${targetFor}) deiner Auftragsliste unten hinzugefügt.`;
        addedFb.classList.add('is-visible');
      }

      document.getElementById('alpha-test')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const schemeSel = document.getElementById('ctrl-color-scheme');
    const schemeLabel = schemeSel ? schemeSel.options[schemeSel.selectedIndex].text : 'Standard';
    pushWorkOrder({
      itemLabel: currentBuildInfo.summary,
      taskLabel: `Tisch-Zubehör-Ausarbeitung (${schemeLabel})`,
      targetFor: 'Eigener 3D-Drucker (.STL) + Tabletop Simulator & Foundry VTT',
      coins: 150,
      source: 'werkbank',
    });

    maybePrefillProjectTitle(
      state.workOrders.length === 1
        ? `Tisch-Zubehör: ${currentBuildInfo.summary}`
        : `Sammelauftrag (${state.workOrders.length} Arbeitsaufträge)`
    );

    if (state.activeTab !== 'figur') {
      bumpTableSelection('tisch_set', 'sundrop', 1);
    }

    const orderMode = document.getElementById('beta-order-mode');
    if (orderMode && state.workOrders.every((w) => w.taskLabel.includes('Tisch-Zubehör'))) {
      orderMode.value = 'Tisch-Zubehör Wunsch (Marker / Flaggen / Möbel)';
    }

    if (addedFb) {
      addedFb.textContent = `Als Pos. ${state.workOrders.length} (${currentBuildInfo.summary}) deiner Auftragsliste unten hinzugefügt.`;
      addedFb.classList.add('is-visible');
    }

    document.getElementById('alpha-test')?.scrollIntoView({ behavior: 'smooth' });
  });

  // ========================================================
  // 4. LEISTUNGS- & PREISTABELLE + KOMPAKTER AUSWAHL-RECHNER
  // ========================================================
  const DRAFT_CALC_KEY = 'miniaturen_schmiede_calc_draft_v1';
  const PENDING_WORKORDERS_KEY = 'miniaturen_schmiede_pending_calc_v1';

  const TIER_META = {
    base: { short: 'Grundpreis (Basis)', extraHours: 0 },
    sundrop: { short: 'Mit Knochen-Sundrop', extraHours: 0 },
    extra_colors: { short: '+ Zusatzfarben (2–4 Zonen)', extraHours: 24 },
    full_recolor: { short: 'Komplette Farbumgestaltung', extraHours: 48 },
    remodel_pose: { short: 'Umbau: Armhaltung / Waffe / Pose', extraHours: 72 },
  };

  const PRICE_TABLE_SERVICES = {
    std_vtt: {
      shortTitle: 'Standard-Figur (25–32 mm) -> VTT',
      itemUnit: 'Standard-Helden / Infanterie (25–32 mm)',
      targetFor: 'Foundry VTT & Tabletop Simulator (.GLB + 2D-Token)',
      isFigure: true,
      tiers: { base: 100, sundrop: 100, extra_colors: 200, full_recolor: 350, remodel_pose: 500 },
    },
    large_vtt: {
      shortTitle: 'Große Kreatur (40–50 mm) -> VTT',
      itemUnit: 'Oger / Kavallerie / Große Kreaturen (40–50 mm)',
      targetFor: 'Foundry VTT & Tabletop Simulator (.GLB + 2D-Token)',
      isFigure: true,
      tiers: { base: 150, sundrop: 150, extra_colors: 250, full_recolor: 400, remodel_pose: 600 },
    },
    colossus_vtt: {
      shortTitle: 'Riesen & Drachen (>60 mm) -> VTT',
      itemUnit: 'Riesen / Drachen / Großmodelle (>60 mm)',
      targetFor: 'Foundry VTT & Tabletop Simulator (2K-Boss-Aufbereitung)',
      isFigure: true,
      tiers: { base: 250, sundrop: 250, extra_colors: 400, full_recolor: 550, remodel_pose: 850 },
    },
    living_mini: {
      shortTitle: 'Living-Miniature Animation (3D)',
      itemUnit: 'Figuren mit Living-Miniature Animation',
      targetFor: 'Foundry VTT (3D-Canvas .GLB inkl. Atem & Waffenruhe)',
      isFigure: true,
      tiers: { base: 150, sundrop: 250, extra_colors: 350, full_recolor: 500, remodel_pose: 650 },
    },
    tisch_set: {
      shortTitle: 'Tisch-Zubehör-Set (Marker/Flagge/Möbel)',
      itemUnit: 'Tisch-Zubehör-Set (Marker / Flaggen / Möbel)',
      targetFor: 'Eigener 3D-Drucker (.STL) + Foundry VTT & Tabletop Simulator',
      isFigure: false,
      tiers: { base: 100, sundrop: 150, extra_colors: 200, full_recolor: 300, remodel_pose: 450 },
    },
    prop_stl: {
      shortTitle: 'Gegenstände & Gelände (VTT + .STL)',
      itemUnit: 'Gegenstände / Gelände-Props (VTT + .STL)',
      targetFor: 'Gegenstände & Gelände: Eigener 3D-Drucker (.STL) + VTT',
      isFigure: false,
      tiers: { base: 150, sundrop: 200, extra_colors: 250, full_recolor: 400, remodel_pose: 550 },
    },
  };

  const tableSelection = {
    std_vtt: { checked: true, tier: 'sundrop', qty: 1 },
    large_vtt: { checked: false, tier: 'sundrop', qty: 0 },
    colossus_vtt: { checked: false, tier: 'sundrop', qty: 0 },
    living_mini: { checked: false, tier: 'sundrop', qty: 0 },
    tisch_set: { checked: false, tier: 'sundrop', qty: 0 },
    prop_stl: { checked: false, tier: 'base', qty: 0 },
  };

  function bumpTableSelection(serviceId, tierKey, deltaQty = 1) {
    const entry = tableSelection[serviceId];
    if (!entry) return;
    if (tierKey && PRICE_TABLE_SERVICES[serviceId]?.tiers[tierKey]) {
      entry.tier = tierKey;
    }
    entry.qty = Math.max(0, Math.min(200, (entry.checked ? entry.qty : 0) + deltaQty));
    entry.checked = entry.qty > 0;
    updateCoinCalculator();
  }

  function serializeSelectionQuery() {
    const parts = [];
    Object.entries(tableSelection).forEach(([sid, cfg]) => {
      if (cfg.checked && cfg.qty > 0) {
        parts.push(`${sid}:${cfg.tier}:${cfg.qty}`);
      }
    });
    return parts.join(',');
  }

  function syncTableDom() {
    Object.entries(tableSelection).forEach(([sid, cfg]) => {
      const rowEl = document.querySelector(`tr[data-service-id="${sid}"]`);
      const cbEl = document.querySelector(`.price-row-checkbox[data-row-check="${sid}"]`);
      if (rowEl) rowEl.classList.toggle('is-row-selected', Boolean(cfg.checked && cfg.qty > 0));
      if (cbEl) cbEl.checked = Boolean(cfg.checked && cfg.qty > 0);

      document.querySelectorAll(`.price-tier-cell[data-service="${sid}"]`).forEach((btn) => {
        const isCurrentTier = btn.getAttribute('data-tier') === cfg.tier;
        btn.classList.toggle('is-tier-active', isCurrentTier);
      });
    });
  }

  function renderCompactSelectedList() {
    const listEl = document.getElementById('compact-selected-list');
    if (!listEl) return;

    const activeEntries = Object.entries(tableSelection).filter(([, cfg]) => cfg.checked && cfg.qty > 0);
    if (activeEntries.length === 0) {
      listEl.innerHTML =
        '<div class="compact-selected-empty">Kreuze links in der Tabelle mindestens eine Zeile an oder klicke auf eine Preis-Stufe, um deinen Richtpreis zu sehen.</div>';
      return;
    }

    listEl.innerHTML = activeEntries
      .map(([sid, cfg]) => {
        const meta = PRICE_TABLE_SERVICES[sid];
        const unitCoins = meta.tiers[cfg.tier] || 100;
        const lineCoins = unitCoins * cfg.qty;
        const lineEur = (lineCoins / 100).toFixed(2).replace('.', ',');
        const tierLabel = TIER_META[cfg.tier]?.short || cfg.tier;
        return `
          <div class="compact-sel-item" data-sel-row="${sid}">
            <div class="compact-sel-info">
              <strong title="${escOrderHtml(meta.shortTitle)}">${escOrderHtml(meta.shortTitle)}</strong>
              <span title="${escOrderHtml(tierLabel)}">${escOrderHtml(tierLabel)}</span>
            </div>
            <div class="compact-qty-ctrl" aria-label="Stückzahl anpassen">
              <button type="button" class="compact-qty-btn" data-qty-step="-1" data-sid="${sid}" aria-label="Eins weniger">&minus;</button>
              <span class="compact-qty-val">${cfg.qty}</span>
              <button type="button" class="compact-qty-btn" data-qty-step="1" data-sid="${sid}" aria-label="Eins mehr">+</button>
            </div>
            <div class="compact-sel-price">${lineEur} &euro;</div>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('.compact-qty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.getAttribute('data-sid');
        const step = parseInt(btn.getAttribute('data-qty-step') || '0', 10);
        const entry = tableSelection[sid];
        if (!entry) return;
        entry.qty = Math.max(0, Math.min(200, entry.qty + step));
        entry.checked = entry.qty > 0;
        updateCoinCalculator();
      });
    });
  }

  function updateCoinCalculator() {
    syncTableDom();
    renderCompactSelectedList();

    let totalFigures = 0;
    let totalSets = 0;
    let totalCoins = 0;
    let hasFullRecolor = false;
    let hasExtraColors = false;
    let hasRemodel = false;
    let hasLiving = false;
    let hasSupports = false;

    Object.entries(tableSelection).forEach(([sid, cfg]) => {
      if (!cfg.checked || cfg.qty <= 0) return;
      const meta = PRICE_TABLE_SERVICES[sid];
      const unitCoins = meta.tiers[cfg.tier] || 100;
      totalCoins += unitCoins * cfg.qty;
      if (meta.isFigure) totalFigures += cfg.qty;
      else totalSets += cfg.qty;

      if (cfg.tier === 'full_recolor') hasFullRecolor = true;
      if (cfg.tier === 'extra_colors') hasExtraColors = true;
      if (cfg.tier === 'remodel_pose') hasRemodel = true;
      if (sid === 'living_mini') hasLiving = true;
      if (sid === 'prop_stl') hasSupports = true;
    });

    const totalWorkpieces = totalFigures + totalSets;
    const directEur = totalCoins === 0 ? 0 : Math.max(2.99, totalCoins / 100);

    const bonusMul = 1 + state.promoBonusPct / 100;
    let chosenPack = COIN_PACKS[0];
    let packMultiplier = 1;

    if (totalCoins > 0) {
      const fitting = COIN_PACKS.find((p) => Math.floor(p.coins * bonusMul) >= totalCoins);
      if (fitting) {
        chosenPack = fitting;
      } else {
        chosenPack = COIN_PACKS[COIN_PACKS.length - 1];
        packMultiplier = Math.ceil(totalCoins / Math.floor(chosenPack.coins * bonusMul));
      }
    }

    const totalPackCoins = Math.floor(chosenPack.coins * packMultiplier * bonusMul);
    const totalPackEur = chosenPack.eur * packMultiplier;
    const leftoverCoins = Math.max(0, totalPackCoins - totalCoins);
    const effPer100 = (totalPackEur / (totalPackCoins / 100)).toFixed(2).replace('.', ',');

    const modelsEl = document.getElementById('calc-total-models');
    if (modelsEl) {
      modelsEl.textContent = `${totalWorkpieces} ${totalWorkpieces === 1 ? 'Position' : 'Modelle / Sets'}`;
    }
    const coinsEl = document.getElementById('calc-total-coins');
    if (coinsEl) coinsEl.textContent = `${totalCoins.toLocaleString('de-DE')} Münzen`;
    const directEl = document.getElementById('calc-direct-eur');
    if (directEl) directEl.textContent = `${directEur.toFixed(2).replace('.', ',')} €`;
    const packEurEl = document.getElementById('calc-pack-eur');
    if (packEurEl) packEurEl.textContent = `${totalPackEur.toFixed(2).replace('.', ',')} €`;

    const packLabelPrefix = packMultiplier > 1 ? `${packMultiplier}× ` : '';
    const packNameEl = document.getElementById('calc-pack-name');
    if (packNameEl) {
      packNameEl.textContent = `Spar-Paket: ${packLabelPrefix}${chosenPack.name}`;
    }
    const packSavEl = document.getElementById('calc-pack-savings');
    if (packSavEl) {
      packSavEl.innerHTML =
        `effektiv <strong>${effPer100} €</strong> je 100 M. (<strong>${leftoverCoins.toLocaleString('de-DE')} M.</strong> Restguthaben)`;
    }

    const timeParts = ['bis zu 72 Std. Regelzeit'];
    if (hasExtraColors && !hasFullRecolor) timeParts.push('+ 24 Std. (Zusatzfarben)');
    if (hasFullRecolor) timeParts.push('+ 48 Std. (manuelle Wunschfarben-Prüfung)');
    if (hasRemodel) timeParts.push('+ 48–72 Std. (3D-Umbau Armhaltung/Pose)');
    if (hasLiving) timeParts.push('+ Living-Miniature Rigging');
    if (hasSupports) timeParts.push('+ Druck-Meshprüfung (Gegenstände/Gelände)');
    if (totalFigures > 15) {
      const extraWaves = Math.ceil((totalFigures - 15) / 25);
      timeParts.push(`+ ${extraWaves * 24}–${extraWaves * 48} Std. (Großauftrag in Wellen)`);
    }
    const turnEl = document.getElementById('calc-turnaround-text');
    if (turnEl) turnEl.textContent = timeParts.join(' ');

    const bulkWarn = document.getElementById('calc-bulk-warning');
    if (bulkWarn) {
      bulkWarn.classList.toggle('is-visible', totalFigures > 15 || totalCoins >= 5000);
    }

    // Links zum separaten Beispielrechner (rechner.html) aktuell halten
    const selQuery = serializeSelectionQuery();
    const targetHref = selQuery ? `rechner.html?sel=${encodeURIComponent(selQuery)}` : 'rechner.html';
    ['btn-open-example-calc', 'btn-footer-open-rechner', 'sidenav-link-rechner'].forEach((id) => {
      const linkEl = document.getElementById(id);
      if (linkEl) linkEl.setAttribute('href', targetHref);
    });

    try {
      sessionStorage.setItem(DRAFT_CALC_KEY, JSON.stringify(tableSelection));
    } catch (_) {}
  }

  // Checkboxen & Preis-Kacheln in der Leistungs-Tabelle verdrahten
  document.querySelectorAll('.price-row-checkbox').forEach((cb) => {
    cb.addEventListener('change', () => {
      const sid = cb.getAttribute('data-row-check');
      const entry = tableSelection[sid];
      if (!entry) return;
      entry.checked = cb.checked;
      if (cb.checked && entry.qty <= 0) entry.qty = 1;
      if (!cb.checked) entry.qty = 0;
      updateCoinCalculator();
    });
  });

  document.querySelectorAll('.price-tier-cell').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sid = btn.getAttribute('data-service');
      const tier = btn.getAttribute('data-tier');
      const entry = tableSelection[sid];
      if (!entry || !tier) return;

      if (entry.checked && entry.qty > 0 && entry.tier === tier) {
        // Erneuter Klick auf aktive Stufe wählt die Zeile wieder ab
        entry.checked = false;
        entry.qty = 0;
      } else {
        entry.tier = tier;
        entry.checked = true;
        if (entry.qty <= 0) entry.qty = 1;
      }
      updateCoinCalculator();
    });
  });

  function buildCalculatorSummaryLine() {
    const parts = [];
    let totalFigures = 0;
    Object.entries(tableSelection).forEach(([sid, cfg]) => {
      if (!cfg.checked || cfg.qty <= 0) return;
      const meta = PRICE_TABLE_SERVICES[sid];
      if (meta.isFigure) totalFigures += cfg.qty;
      parts.push(`${cfg.qty}× ${meta.shortTitle} (${TIER_META[cfg.tier]?.short || cfg.tier})`);
    });
    const coinsTxt = document.getElementById('calc-total-coins')?.textContent || '0 Münzen';
    return {
      totalFigures,
      summaryLine: parts.length
        ? `[Auswahl aus Preistabelle: ${parts.join(', ')} = ${coinsTxt}]`
        : `[Anfrage aus Preistabelle]`,
    };
  }

  function transferCalculatorToWorkOrders() {
    const vttSel = document.getElementById('beta-vtt-target');
    const chosenVttText = vttSel
      ? vttSel.options[vttSel.selectedIndex].text
      : 'Beides (Tabletop Simulator + Foundry VTT)';

    state.workOrders = state.workOrders.filter((w) => w.source !== 'rechner');

    let totalFigures = 0;
    let totalSets = 0;
    let hasRemodel = false;

    Object.entries(tableSelection).forEach(([sid, cfg]) => {
      if (!cfg.checked || cfg.qty <= 0) return;
      const meta = PRICE_TABLE_SERVICES[sid];
      const unitCoins = meta.tiers[cfg.tier] || 100;
      const tierInfo = TIER_META[cfg.tier]?.short || cfg.tier;

      if (meta.isFigure) totalFigures += cfg.qty;
      else totalSets += cfg.qty;
      if (cfg.tier === 'remodel_pose') hasRemodel = true;

      const resolvedTarget =
        sid === 'prop_stl' || sid === 'living_mini' || sid === 'tisch_set'
          ? meta.targetFor
          : chosenVttText;

      pushWorkOrder({
        itemLabel: `${cfg.qty}× ${meta.itemUnit}`,
        taskLabel: `${meta.shortTitle} · ${tierInfo}`,
        targetFor: resolvedTarget,
        coins: unitCoins * cfg.qty,
        source: 'rechner',
      });
    });

    renderWorkOrdersList();

    const titleParts = [];
    if (totalFigures > 0) titleParts.push(`${totalFigures} ${totalFigures === 1 ? 'Figur' : 'Figuren'}`);
    if (totalSets > 0) titleParts.push(`${totalSets} Zubehör-Set${totalSets > 1 ? 's' : ''}`);
    if (titleParts.length > 0) {
      maybePrefillProjectTitle(`Auftrag: ${titleParts.join(' + ')}`);
    }

    const modeEl = document.getElementById('beta-order-mode');
    if (modeEl) {
      if (totalFigures > 15 || hasRemodel) {
        modeEl.value = 'Großauftrag / Spezialanfrage (Individuelles Angebot)';
      } else if (totalFigures + totalSets > 5) {
        modeEl.value = 'Reguläre Auftrags-Anfrage / Münzpaket';
      }
    }
    if (hasRemodel) {
      const scopeEl = document.getElementById('beta-special-scope');
      if (scopeEl && !scopeEl.value) {
        scopeEl.value = 'Spezialumbau (Waffen-/Schild-Tausch, Sonder-Sockel, Reparatur)';
      }
    }
    syncSpecialInquiryHighlight();
  }

  // Rückübernahme aus dem separaten Beispielrechner (rechner.html -> index.html#alpha-test)
  function importPendingWorkOrdersFromCalculatorPage() {
    try {
      const raw = sessionStorage.getItem(PENDING_WORKORDERS_KEY);
      if (!raw) return;
      sessionStorage.removeItem(PENDING_WORKORDERS_KEY);
      const payload = JSON.parse(raw);
      if (!payload || !Array.isArray(payload.workOrders) || payload.workOrders.length === 0) return;

      state.workOrders = state.workOrders.filter((w) => w.source !== 'rechner');
      payload.workOrders.forEach((wo) => {
        pushWorkOrder({
          itemLabel: wo.itemLabel,
          taskLabel: wo.taskLabel,
          targetFor: wo.targetFor,
          coins: Number(wo.coins) || 0,
          source: 'rechner',
        });
      });
      renderWorkOrdersList();

      if (payload.projectTitle) {
        maybePrefillProjectTitle(payload.projectTitle);
      }
      if (payload.notesAppend) {
        const notesEl = document.getElementById('beta-model-notes');
        if (notesEl && !notesEl.value.includes(payload.notesAppend)) {
          notesEl.value = notesEl.value.trim()
            ? `${notesEl.value.trim()}\n${payload.notesAppend}`
            : payload.notesAppend;
        }
      }
      const modeEl = document.getElementById('beta-order-mode');
      if (modeEl) {
        if (payload.totalFigures > 15 || payload.hasRemodel) {
          modeEl.value = 'Großauftrag / Spezialanfrage (Individuelles Angebot)';
        } else if ((payload.totalWorkpieces || 0) > 5) {
          modeEl.value = 'Reguläre Auftrags-Anfrage / Münzpaket';
        }
      }
      if (payload.hasRemodel) {
        const scopeEl = document.getElementById('beta-special-scope');
        if (scopeEl && !scopeEl.value) {
          scopeEl.value = 'Spezialumbau (Waffen-/Schild-Tausch, Sonder-Sockel, Reparatur)';
        }
      }
      syncSpecialInquiryHighlight();
      setTimeout(() => {
        document.getElementById('alpha-test')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } catch (_) {}
  }

  // Kalkulation als strukturierte Arbeitsaufträge ins Auftragsformular übernehmen
  document.getElementById('btn-transfer-calc-to-beta')?.addEventListener('click', () => {
    transferCalculatorToWorkOrders();
    document.getElementById('alpha-test')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Direkt-Sprung für Großaufträge & Spezialanfragen (aus Münz-Rechner & Großauftrags-Hinweis)
  function syncSpecialInquiryHighlight() {
    const box = document.getElementById('special-inquiry-box');
    if (!box) return;
    const modeVal = document.getElementById('beta-order-mode')?.value || '';
    const scopeVal = document.getElementById('beta-special-scope')?.value || '';
    const specialTxt = (document.getElementById('beta-special-notes')?.value || '').trim();
    const active =
      modeVal.includes('Großauftrag') ||
      modeVal.includes('Spezialanfrage') ||
      Boolean(scopeVal) ||
      Boolean(specialTxt);
    box.classList.toggle('is-active', active);
    if (active && 'open' in box) {
      box.open = true;
    }
  }

  ['beta-order-mode', 'beta-special-scope', 'beta-special-notes'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', syncSpecialInquiryHighlight);
      el.addEventListener('input', syncSpecialInquiryHighlight);
    }
  });

  function jumpToSpecialInquiry(e) {
    if (e) e.preventDefault();
    transferCalculatorToWorkOrders();
    const { totalFigures, summaryLine } = buildCalculatorSummaryLine();
    const modeEl = document.getElementById('beta-order-mode');
    if (modeEl) {
      modeEl.value = 'Großauftrag / Spezialanfrage (Individuelles Angebot)';
    }
    const scopeEl = document.getElementById('beta-special-scope');
    if (scopeEl && !scopeEl.value) {
      scopeEl.value =
        totalFigures > 15
          ? 'Großauftrag / Armee-Paket (ab 16 bis 50+ Miniaturen)'
          : 'Spezialumbau (Waffen-/Schild-Tausch, Sonder-Sockel, Reparatur)';
    }
    const specialEl = document.getElementById('beta-special-notes');
    if (specialEl && totalFigures > 0 && !specialEl.value.includes('Münz-Rechner:')) {
      specialEl.value = specialEl.value.trim()
        ? `${specialEl.value.trim()}\n${summaryLine}`
        : `${summaryLine}\n`;
    }
    syncSpecialInquiryHighlight();
    const box = document.getElementById('special-inquiry-box') || document.getElementById('alpha-test');
    box?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => specialEl?.focus(), 350);
  }

  document.getElementById('btn-jump-special-inquiry')?.addEventListener('click', jumpToSpecialInquiry);
  document.getElementById('btn-jump-bulk-warning')?.addEventListener('click', jumpToSpecialInquiry);

  // ========================================================
  // 5. ALPHA-, GROSSAUFTRAGS- & SPEZIALANFRAGE-FORMULAR ABSENDEN
  // ========================================================
  const orderForm = document.getElementById('schmiede-order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('beta-name')?.value || '').trim();
      const email = (document.getElementById('beta-email')?.value || '').trim();
      const rawProjectTitle = (document.getElementById('beta-project-title')?.value || '').trim();
      const vttSelEl = document.getElementById('beta-vtt-target');
      const targetVtt = vttSelEl?.value || 'Tabletop Simulator';
      const targetVttLabel = vttSelEl
        ? vttSelEl.options[vttSelEl.selectedIndex].text
        : targetVtt;
      const rawOrderMode = document.getElementById('beta-order-mode')?.value || 'Kostenloser Alpha-Test';
      const modelNotes = (document.getElementById('beta-model-notes')?.value || '').trim();
      const specialScope = (document.getElementById('beta-special-scope')?.value || '').trim();
      const specialNotes = (document.getElementById('beta-special-notes')?.value || '').trim();
      const hpWebsite = (document.getElementById('beta-hp-website')?.value || '').trim();
      const feedbackEl = document.getElementById('beta-form-feedback');

      if (!email || !feedbackEl) return;

      const orderId = generateOrderId();
      const projectTitle = rawProjectTitle || `3D-Auftrag (${targetVtt})`;

      const isSpecialOrBulk =
        rawOrderMode.includes('Großauftrag') ||
        rawOrderMode.includes('Spezialanfrage') ||
        Boolean(specialScope) ||
        Boolean(specialNotes);

      const effectiveOrderMode =
        isSpecialOrBulk && !rawOrderMode.includes('Großauftrag')
          ? `${rawOrderMode} + Großauftrag / Spezialanfrage`
          : rawOrderMode;

      const effectiveWorkOrders =
        state.workOrders.length > 0
          ? state.workOrders.map((wo, idx) => ({
              pos: idx + 1,
              itemLabel: wo.itemLabel,
              taskLabel: wo.taskLabel,
              targetFor: wo.targetFor,
              coins: Math.max(0, Number(wo.coins) || 0),
            }))
          : [
              {
                pos: 1,
                itemLabel: projectTitle,
                taskLabel: specialScope || effectiveOrderMode,
                targetFor: targetVttLabel,
                coins: 0,
              },
            ];

      const totalCoins = effectiveWorkOrders.reduce((sum, w) => sum + (Number(w.coins) || 0), 0);

      const sourceTag = isSpecialOrBulk
        ? 'baalphemor-gaming.de/vtt-schmiede (Großauftrag / Spezialanfrage)'
        : 'baalphemor-gaming.de/vtt-schmiede (Alpha)';

      const submitBtn = orderForm.querySelector('button[type="submit"]');
      const origHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Wird übertragen...</span>';
      }

      const fileDeliveryMode = (document.getElementById('beta-file-delivery-mode')?.value || '').trim();
      const cloudFileUrl = (document.getElementById('beta-cloud-file-url')?.value || '').trim();
      const chosenSchemeKey = document.getElementById('ctrl-color-scheme')?.value || 'sundrop';
      const waiverChecked = Boolean(document.getElementById('beta-waiver-confirm')?.checked);
      const consentTs = new Date().toISOString();
      const waiverTag = waiverChecked
        ? `[Widerrufs-Erlöschen gem. § 356 Abs. 4 & 5 BGB aktiv bestätigt am ${consentTs}]`
        : '[Widerrufs-Erlöschen nicht bestätigt]';

      // Maschinenlesbares Blender-Auftragsmanifest (vtt_schmiede_manifest_v1) für 1-Klick-Verarbeitung
      function buildOrderManifest() {
        const mapBemalung = ['sundrop', 'blau_rot', 'glutrot', 'giftgruen', 'arkan_cyan'].includes(chosenSchemeKey)
          ? chosenSchemeKey
          : (chosenSchemeKey === 'original_tex' ? 'original' : 'sundrop');
        const inspectedUserFile =
          state.customerModel && !state.customerModel.presetKey
            ? {
                filename: state.customerModel.filename,
                filetype: state.customerModel.filetype,
                sizeMb: state.lastInspectedFileSizeMb || null,
                tris: state.customerModel.tris,
                recommendedCategory: state.customerModel.recommendedCategory,
              }
            : null;

        const blenderJobs = effectiveWorkOrders.map((w) => {
          const lowTask = `${w.taskLabel} ${w.targetFor}`.toLowerCase();
          const groesse = lowTask.includes('koloss') || lowTask.includes('drache') || lowTask.includes('riese')
            ? 'koloss'
            : (lowTask.includes('groß') || lowTask.includes('oger') || lowTask.includes('kavallerie') ? 'gross' : 'standard');
          const isPropOrTerrain = lowTask.includes('zubehör') || lowTask.includes('gegenstand') || lowTask.includes('gegenstände') || lowTask.includes('gelände') || lowTask.includes('marker') || lowTask.includes('flagge') || lowTask.includes('möbel');
          const keinVtt = false;
          // 3D-Druck (.STL) ausschließlich für Gegenstände, Marker, Banner & Gelände — niemals für Figuren!
          const keinDruck = !isPropOrTerrain;
          const keinLiving = isPropOrTerrain || (!lowTask.includes('living') && !lowTask.includes('komplett'));
          return {
            pos: w.pos,
            itemLabel: w.itemLabel,
            taskLabel: w.taskLabel,
            targetFor: w.targetFor,
            coins: w.coins,
            groesse,
            bemalung: mapBemalung,
            kein_vtt: keinVtt,
            kein_living: keinLiving,
            kein_druck: keinDruck,
            keine_stuetzen: false,
          };
        });

        return {
          schema: 'vtt_schmiede_manifest_v1',
          orderId,
          createdAt: consentTs,
          customerName: name || email.split('@')[0],
          customerEmail: email,
          projectTitle,
          orderMode: effectiveOrderMode,
          primaryTarget: targetVtt,
          fileDeliveryMode,
          cloudFileUrl: cloudFileUrl || null,
          inspectedFile: inspectedUserFile,
          totalCoins,
          blenderJobs,
          cliHint: `& "C:\\Program Files\\Blender Foundation\\Blender 5.2\\blender.exe" --background --python "H:\\3D-Modelle\\miniaturen_schmiede\\miniaturen_schmiede_auftrag.py" -- --manifest "${orderId}_manifest.json"`,
        };
      }

      const auftragManifest = buildOrderManifest();

      // Optionaler Presigned-Direktupload nach Cloudflare R2 EU, sobald SCHMIEDE_R2_UPLOAD_URL gesetzt ist
      let uploadedR2Key = null;
      const r2UploadEndpoint = typeof window !== 'undefined' && window.SCHMIEDE_R2_UPLOAD_URL;
      if (r2UploadEndpoint && state.lastInspectedRawFile) {
        try {
          const upRes = await fetch(
            `${String(r2UploadEndpoint).replace(/\/$/, '')}/${encodeURIComponent(orderId)}/${encodeURIComponent(state.lastInspectedRawFile.name)}`,
            { method: 'PUT', body: state.lastInspectedRawFile }
          );
          if (upRes.ok) {
            uploadedR2Key = `${orderId}/${state.lastInspectedRawFile.name}`;
            auftragManifest.uploadedR2Key = uploadedR2Key;
          }
        } catch (_) {}
      }

      const woFormattedLines = effectiveWorkOrders
        .map(
          (w) =>
            `  Pos. ${w.pos}: WAS: ${w.itemLabel} | ARBEITSAUFTRAG: ${w.taskLabel} | WOFÜR: ${w.targetFor}${
              w.coins > 0 ? ` | Richtwert: ${w.coins} M.` : ''
            }`
        )
        .join('\n');

      const fileDeliverySummary = [
        `[Datei-Übergabe: ${fileDeliveryMode || 'Standard'}]`,
        auftragManifest.inspectedFile
          ? `Geprüfte Lokal-Datei: ${auftragManifest.inspectedFile.filename} (${auftragManifest.inspectedFile.tris.toLocaleString('de-DE')} Tris${auftragManifest.inspectedFile.sizeMb ? ', ' + auftragManifest.inspectedFile.sizeMb + ' MB' : ''})`
          : null,
        cloudFileUrl ? `Cloud-Link: ${cloudFileUrl}` : null,
        uploadedR2Key ? `R2-Direktupload: ${uploadedR2Key}` : null,
      ]
        .filter(Boolean)
        .join(' | ');

      const noteBlocks = [
        `[Auftrags-ID: #${orderId}] [Auftragsname: ${projectTitle}]`,
        `[Rahmen: ${effectiveOrderMode}] [Standard-Wofür: ${targetVtt}] ${waiverTag}`,
        fileDeliverySummary,
        `[Enthaltene Arbeitsaufträge (${effectiveWorkOrders.length})${totalCoins > 0 ? ` · Summe Richtwert: ${totalCoins} Münzen` : ''}]\n${woFormattedLines}`,
      ];
      if (isSpecialOrBulk) {
        noteBlocks.push(
          `[GROSSAUFTRAG / SPEZIALANFRAGE${specialScope ? ' — ' + specialScope : ''}]\n${specialNotes || '(Sonderanfrage über Kategorie markiert — Details siehe Arbeitsaufträge / per Antwortmail)'}`
        );
      }
      if (modelNotes) {
        noteBlocks.push(`[Ergänzende Hinweise]\n${modelNotes}`);
      }
      noteBlocks.push(`[Blender-Manifest CLI]\n${auftragManifest.cliHint}`);
      const fullNote = noteBlocks.join('\n\n');

      const interestTags = [
        `#${orderId}: ${projectTitle}`,
        effectiveOrderMode,
        `Spieltisch: ${targetVtt}`,
      ];
      if (specialScope) {
        interestTags.push(`Sonderkategorie: ${specialScope}`);
      }

      let apiOk = false;
      try {
        const res = await fetch(WAITLIST_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            source: sourceTag,
            interests: interestTags,
            games: ['VTT-Schmiede'],
            note: fullNote,
            website: hpWebsite,
          }),
        });
        apiOk = res.ok;
      } catch (err) {
        console.warn('Schmiede-API offline, sichere lokal:', err);
      }

      try {
        const raw = localStorage.getItem('miniaturen_schmiede_leads');
        const list = raw ? JSON.parse(raw) : [];
        list.push({
          orderId,
          projectTitle,
          orderMode: effectiveOrderMode,
          primaryTarget: targetVttLabel,
          totalCoins,
          workOrders: effectiveWorkOrders,
          specialScope,
          specialNotes,
          userNotes: modelNotes,
          cloudFileUrl,
          fileDeliveryMode,
          manifest: auftragManifest,
          name,
          email,
          types: interestTags,
          games: ['VTT-Schmiede'],
          note: fullNote,
          timestamp: new Date().toISOString(),
          source: sourceTag,
          forwardedAt: apiOk ? new Date().toISOString() : null,
        });
        localStorage.setItem('miniaturen_schmiede_leads', JSON.stringify(list));
        if (!localStorage.getItem('miniaturen_schmiede_session_v1')) {
          localStorage.setItem(
            'miniaturen_schmiede_session_v1',
            JSON.stringify({
              email,
              name: name || email.split('@')[0],
              mode: 'preview',
              loginAt: new Date().toISOString(),
            })
          );
        }
        window.dispatchEvent(new CustomEvent('schmiede:leads-updated'));
      } catch (_) {}

      const subjectPrefix = isSpecialOrBulk
        ? `[#${orderId}] VTT-Schmiede GROSSAUFTRAG`
        : `[#${orderId}] VTT-Schmiede Auftrag`;
      const mailSubject = encodeURIComponent(`${subjectPrefix}: ${projectTitle} — ${name || email}`);
      const mailBody = encodeURIComponent(
        `Hallo Baal,\n\nhier sind die Rohdateien / ergänzenden Details zu meinem Auftrag:\n- Auftrags-ID: #${orderId}\n- Projekt / Auftragsname: ${projectTitle}\n- Auftragsrahmen: ${effectiveOrderMode}\n- Datei-Übergabe: ${fileDeliveryMode}` +
          (cloudFileUrl ? `\n- Cloud-Link: ${cloudFileUrl}` : '') +
          `\n\nEnthaltene Arbeitsaufträge:\n${woFormattedLines}` +
          (specialScope ? `\n\nSonderkategorie: ${specialScope}` : '') +
          (specialNotes ? `\nGroßauftrag / Spezialwunsch: ${specialNotes}` : '') +
          (modelNotes ? `\nErgänzende Hinweise: ${modelNotes}` : '') +
          `\n\nViele Grüße\n${name || email}`
      );
      const mailHref = `mailto:info@baalphemor.de?subject=${mailSubject}&body=${mailBody}`;

      const escHtml = escOrderHtml;

      feedbackEl.innerHTML = `<strong>Auftrag <code>#${escHtml(orderId)}</code> („${escHtml(projectTitle)}“) mit ${effectiveWorkOrders.length} ${
        effectiveWorkOrders.length === 1 ? 'Arbeitsauftrag' : 'Arbeitsaufträgen'
      } eingegangen.</strong> Vielen Dank, <strong>${escHtml(name || email)}</strong> (${escHtml(effectiveOrderMode)}). ${
        apiOk
          ? 'Deine strukturierte Auftragsübersicht wurde direkt an <strong>info@baalphemor.de</strong> übermittelt.'
          : 'Dein Auftrag ist lokal gesichert und wird automatisch synchronisiert.'
      }<br><span style="display:inline-flex; flex-wrap:wrap; gap:12px; margin-top:6px;"><a href="#modal-account-panel" id="inline-open-acct-orders" style="color:var(--theme-accent-bright); font-weight:700; text-decoration:underline;">Auftrag im Kundenkonto ansehen &rarr;</a> <a href="#" id="inline-download-manifest" style="color:var(--emerald); font-weight:600; text-decoration:underline;">Auftrags-Steckbrief (.JSON) speichern</a> <a href="${mailHref}" style="color:#fff; font-weight:600; text-decoration:underline;">Rohdatei / Cloud-Link zu #${escHtml(orderId)} per E-Mail senden &rarr;</a></span>`;
      feedbackEl.style.display = 'block';

      document.getElementById('inline-open-acct-orders')?.addEventListener('click', (ev) => {
        ev.preventDefault();
        document.getElementById('header-login-btn')?.click();
      });

      document.getElementById('inline-download-manifest')?.addEventListener('click', (ev) => {
        ev.preventDefault();
        const mBlob = new Blob([JSON.stringify(auftragManifest, null, 2)], { type: 'application/json' });
        triggerBlobDownload(mBlob, `${orderId}_manifest.json`);
      });

      state.workOrders = [];
      autoGeneratedProjectTitle = '';
      const projInputEl = document.getElementById('beta-project-title');
      if (projInputEl) projInputEl.value = '';
      renderWorkOrdersList();

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origHtml;
      }
    });
  }

  renderWorkOrdersList();
  importPendingWorkOrdersFromCalculatorPage();

  // ========================================================
  // RENDER-SCHLEIFE STARTEN (EINZELANSICHT & LIVE-4-FACH-SPLITSCREEN)
  // ========================================================
  rebuildWorkpiece(true);
  updateCoinCalculator();

  function renderFrame() {
    if (!state.quadView) {
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, viewportW, viewportH);
      camera.aspect = viewportW / viewportH;
      camera.updateProjectionMatrix();
      applyVariantMaterials('single');
      renderer.render(scene, camera);
      return;
    }

    const wLeft = Math.floor(viewportW / 2);
    const wRight = viewportW - wLeft;
    const hBottom = Math.floor(viewportH / 2);
    const hTop = viewportH - hBottom;

    renderer.setScissorTest(true);

    // Tab 01 (Figuren & Kreaturen): 3er-VTT-Split (1 Roh-Geometrie | 2 Tabletop Simulator | 3 Breite Foundry-VTT-Battlemap)
    if (state.activeTab === 'kundendatei') {
      camera.aspect = wLeft / Math.max(1, hTop);
      camera.updateProjectionMatrix();

      // Panel 1 (Oben Links): Roh-Geometrie (Mesh-Check)
      renderer.setViewport(0, hBottom, wLeft, hTop);
      renderer.setScissor(0, hBottom, wLeft, hTop);
      applyVariantMaterials('white');
      renderer.render(scene, camera);

      // Panel 2 (Oben Rechts): Tabletop Simulator (TTS)
      renderer.setViewport(wLeft, hBottom, wRight, hTop);
      renderer.setScissor(wLeft, hBottom, wRight, hTop);
      applyVariantMaterials('tts');
      renderer.render(scene, camera);

      // Panel 3 (Unten über volle Breite): Foundry VTT (3D-Battlemap & 2D-Token)
      camera.aspect = viewportW / Math.max(1, hBottom);
      camera.updateProjectionMatrix();
      renderer.setViewport(0, 0, viewportW, hBottom);
      renderer.setScissor(0, 0, viewportW, hBottom);
      applyVariantMaterials('foundry');
      renderer.render(scene, camera);

      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, viewportW, viewportH);
      return;
    }

    // Tabs 02–04 (Gegenstände, Marker, Banner & Gelände): 4er-Split inkl. Weiß-STL & sauberem 4-Farben-Bauteildruck
    camera.aspect = wLeft / Math.max(1, hTop);
    camera.updateProjectionMatrix();

    // Quadrant 1 (Oben Links): Druckdatei in Weiß (PLA / Resin)
    renderer.setViewport(0, hBottom, wLeft, hTop);
    renderer.setScissor(0, hBottom, wLeft, hTop);
    applyVariantMaterials('white');
    renderer.render(scene, camera);

    // Quadrant 2 (Oben Rechts): Druckdatei in 4 Farben (AMS / Multicolor PLA)
    renderer.setViewport(wLeft, hBottom, wRight, hTop);
    renderer.setScissor(wLeft, hBottom, wRight, hTop);
    applyVariantMaterials('4color');
    renderer.render(scene, camera);

    // Quadrant 3 (Unten Links): Grafik für Tabletop Simulator (TTS)
    renderer.setViewport(0, 0, wLeft, hBottom);
    renderer.setScissor(0, 0, wLeft, hBottom);
    applyVariantMaterials('tts');
    renderer.render(scene, camera);

    // Quadrant 4 (Unten Rechts): Grafik für Foundry VTT (auf Battlemap-Grid)
    renderer.setViewport(wLeft, 0, wRight, hBottom);
    renderer.setScissor(wLeft, 0, wRight, hBottom);
    applyVariantMaterials('foundry');
    renderer.render(scene, camera);

    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, viewportW, viewportH);
  }

  function animate() {
    requestAnimationFrame(animate);
    if (state.autoSpin) {
      workpieceGroup.rotation.y += 0.0045;
    }
    controls.update();
    renderFrame();
  }
  animate();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSchmiede);
} else {
  initSchmiede();
}
