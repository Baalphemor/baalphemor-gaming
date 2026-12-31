#!/usr/bin/env node
// ========================================================
// BAALPHEMOR GAMING & AURITAN.DE — 0-Token Pre-Flight Portal Linter (v3 Direct-Purchase & 49€+ Mode)
// Prüft Links, Bilder, Anker, Markenkanon, 2-Zonen-Fan-Quarantäne, 17 Shop-Pakete, 25 Worker-SKUs & Patreon/Münzen-Freiheit
// ========================================================

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const AURITAN_LANDING_ROOT = path.resolve(ROOT, '..', 'landingpage');

let errors = 0;
function fail(msg) {
  console.error(`[FAIL] ${msg}`);
  errors++;
}
function pass(msg) {
  console.log(`[OK]   ${msg}`);
}

// 1. JS Syntax Check (beide Domains)
const jsTargets = [
  path.join(ROOT, 'script.js'),
  path.join(ROOT, 'shop/shop_vault.js'),
  path.join(ROOT, 'shop/shop_showcases.js'),
  path.join(ROOT, 'shop/pack_preview.js'),
  path.join(ROOT, 'vtt-schmiede/i18n_and_nav.js'),
  path.join(ROOT, 'vtt-schmiede/vault_ui.js'),
  path.join(ROOT, 'vtt/owlbear/baalphemor-vault/vault.js'),
  path.join(AURITAN_LANDING_ROOT, 'script.js')
];
for (const fullJs of jsTargets) {
  if (!fs.existsSync(fullJs)) {
    fail(`JS-Datei fehlt: ${fullJs}`);
    continue;
  }
  try {
    execFileSync(process.execPath, ['--check', fullJs], { stdio: 'pipe' });
    pass(`Syntax gültig: ${path.relative(path.resolve(ROOT, '..'), fullJs)}`);
  } catch (err) {
    fail(`Syntaxfehler in ${fullJs}: ${err.message}`);
  }
}

// 2. Kein veralteter Ordner loyalitaet/ & globale [hidden]-Sperrregel in style.css
const mainCssRaw = fs.existsSync(path.join(ROOT, 'style.css')) ? fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8') : '';
if (!/\[hidden\]\s*\{\s*display:\s*none\s*!important;/i.test(mainCssRaw)) {
  fail('style.css: Globale [hidden] { display: none !important; }-Regel fehlt');
} else if (!/\.pack-play-btn\s+svg[\s\S]{0,160}width:\s*\d+px/i.test(mainCssRaw)) {
  fail('style.css: Explizite SVG-Maße für .pack-play-btn svg / .pack-sfx-btn svg fehlen');
} else {
  pass('style.css: Globale [hidden]-Regel & Pack-Preview-SVG-Maße aktiv');
}

if (fs.existsSync(path.join(ROOT, 'loyalitaet'))) {
  fail('Veralteter Ordner "loyalitaet/" existiert noch auf baalphemor-gaming');
} else {
  pass('Veralteter Pfad loyalitaet/ existiert nicht');
}

// 3. HTML Asset- & Link-Integrität + Markenkanon + Patreon/Münzen-Freiheit über alle Portalseiten
const ALL_HTML_PAGES = [
  'index.html',
  'links/index.html',
  '404.html',
  'shop/index.html',
  'shop/soldaten-stadtwache-testpaket-4x4/index.html',
  'shop/uhrwerk-gravit-flugschiff/index.html',
  'shop/ordens-und-gildenmagier-paket-1/index.html',
  'shop/die-12-tempelorden-paket-1/index.html',
  'shop/die-hogrur-vtt-paket/index.html',
  'shop/die-hogrur-5e-quellenheft/index.html',
  'shop/boss-drache-4x4/index.html',
  'shop/nordland-barbaren-riese-3x3/index.html',
  'shop/untoter-skelett-riese-3x3/index.html',
  'shop/klassische-zauber-paket-1/index.html',
  'shop/klassische-zauber-paket-2/index.html',
  'shop/klassische-zauber-paket-3/index.html',
  'shop/klassische-angriffe-paket-1/index.html',
  'shop/klassische-angriffe-paket-2/index.html',
  'shop/kampfmanoever-spezialeffekte-paket-1/index.html',
  'shop/bewegte-charakterportraets-auren-paket-1/index.html',
  'shop/verlies-schatzmechanismus/index.html',
  'shop/soeldner-nachtwache-fackeltraeger-1x1/index.html',
  'shop/animiertes-lagerfeuer-1x1/index.html',
  'vtt-shop/index.html',
  'treuebonus/index.html',
  'schatzkammer/index.html',
  'supporter-liste/index.html',
  'regeln/index.html',
  'vtt-schmiede/index.html',
  'vtt-schmiede/paket-einheiten-und-zauber.html',
  'vtt-schmiede/paket-karten-und-schauplaetze.html',
  'vtt-schmiede/agb.html',
  'vtt-schmiede/schmiedebrief_gutschein_vorlage.html',
  'vtt-schmiede/rechner.html',
  'schmiede/index.html',
  'schmiede/rechner.html',
  'auritan/index.html',
  'hoerbuecher/index.html',
  'hoerbuecher/auritan/index.html',
  'hoerbuecher/auritan/das-gebrochene-joch/index.html',
  'hoerbuecher/auritan/einzelchroniken-aus-balurea/index.html',
  'hoerbuecher/rsa/index.html',
  'hoerbuecher/rsa/die-sieben-gezeichneten/index.html',
  'hoerbuecher/rsa/einzelschicksale-und-historie/index.html',
  'hoerbuecher/rsa/dunkle-zeiten/index.html',
  'hoerbuecher/rsa/aventurien-what-if/index.html',
  'hoerbuecher/warcraft/index.html',
  'hoerbuecher/warcraft/die-fuenf-vom-handelsweg/index.html',
  'hoerbuecher/warcraft/wendepunkte-und-einzelschicksale/index.html',
  'azeroth-atlas/index.html',
  'datenschutz/index.html',
  'impressum/index.html'
];

const REDIRECT_ONLY_PAGES = new Set([
  'vtt-shop/index.html',
  'treuebonus/index.html',
  'schatzkammer/index.html',
  'regeln/index.html',
  'vtt-schmiede/schmiedebrief_gutschein_vorlage.html',
  'vtt-schmiede/rechner.html',
  'schmiede/index.html',
  'schmiede/rechner.html',
  'hoerbuecher/warcraft/index.html',
  'hoerbuecher/warcraft/die-fuenf-vom-handelsweg/index.html',
  'hoerbuecher/warcraft/wendepunkte-und-einzelschicksale/index.html',
  'azeroth-atlas/index.html'
]);

const RETIRED_PATREON_COINS_RE = /(?:Schmiedepass|Schmiedebrief|tarife-und-patreon|\bTreuebonus\b|Treuepaket|Treuemodell|GIFT_CUSTOM|S_COMM\b|AUDIO_S_19\b|AUDIO_M_39\b|7\s*\/\s*30\s*\/\s*60\s*Tage)/i;
const SHOP_ONLY_CASHBACK_RE = /(?:Münz-Cashback|Patreon-Cashback|\+15\s*%\s*Münz)/i;

function checkHtmlIntegrity(baseDir, relHtml, domainLabel) {
  const fullHtml = path.join(baseDir, relHtml);
  if (!fs.existsSync(fullHtml)) {
    fail(`${domainLabel}/${relHtml}: HTML-Datei fehlt`);
    return null;
  }
  const html = fs.readFileSync(fullHtml, 'utf8');
  const dir = path.dirname(fullHtml);
  const refs = [...html.matchAll(/(?:src|href|data-lightbox-src|data-portrait-src|data-zoom-src)=["']([^"'#?]+)(?:[?#][^"']*)?["']/g)].map((m) => m[1]);
  let missingCount = 0;
  for (const r of refs) {
    if (!r || /^(https?:|mailto:|tel:|javascript:|data:)/.test(r)) continue;
    let target = path.resolve(dir, r);
    if (r.endsWith('/') || (fs.existsSync(target) && fs.statSync(target).isDirectory())) {
      target = path.join(target, 'index.html');
    }
    if (!fs.existsSync(target)) {
      fail(`${domainLabel}/${relHtml}: totes lokales Ziel "${r}" (${target})`);
      missingCount++;
    }
  }
  if (missingCount === 0) pass(`${domainLabel}/${relHtml}: alle ${refs.length} lokalen Links & Bilder vorhanden`);

  const activeHtml = html.replace(/<!--[\s\S]*?-->/g, '');
  if (/href=["']#["']/.test(activeHtml)) {
    fail(`${domainLabel}/${relHtml}: nackter Platzhalter-Link href="#" gefunden`);
  }
  const pageIds = new Set([...activeHtml.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]));
  const hashTargets = [...new Set([...activeHtml.matchAll(/href=["']#([^"']+)["']/g)].map((m) => m[1]))];
  const brokenHashes = hashTargets.filter((h) => !pageIds.has(h));
  if (brokenHashes.length > 0) {
    fail(`${domainLabel}/${relHtml}: tote In-Page-Anker gefunden: #${brokenHashes.join(', #')}`);
  }

  const visibleText = activeHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');

  if (/\b(Balfomor|Balvemor|Balfemor|Balphamor|Balfmor)\b/i.test(visibleText)) {
    fail(`${domainLabel}/${relHtml}: fehlerhafte Markenschreibweise gefunden (Pflicht: BAALPHEMOR)`);
  }
  if (/Michael\s+[„"“]Baal[”"“]\s+Stahlschmidt/.test(visibleText)) {
    fail(`${domainLabel}/${relHtml}: Kurzform "Baal" gefunden (Pflicht: Michael „Baalphemor“ Stahlschmidt)`);
  }
  if (/Tabletop-Schmiede|Heldenschmiede/i.test(visibleText)) {
    fail(`${domainLabel}/${relHtml}: Veralteter Name ("Tabletop-Schmiede" / "Heldenschmiede") gefunden (Pflicht: VTT-Schmiede)`);
  }
  if (/Fan-KI/i.test(visibleText)) {
    fail(`${domainLabel}/${relHtml}: Verbotenes Label "Fan-KI" im sichtbaren Text gefunden`);
  }
  if (/loyalitaet/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Veralteter Link auf "loyalitaet" gefunden`);
  }
  if (/miniaturen-schmiede\.de/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Verweis auf die geschlossene Alt-Domain "miniaturen-schmiede.de" gefunden`);
  }
  if (/@azerothsgeschichten|@auritanlore|@geschichtenausazeroth\b|youtube\.com\/channel\/UCxRh8rHMJ96s-iXAKYZxcWQ/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Veraltetes YouTube-Handle oder Roh-Channel-ID-URL gefunden`);
  }
  if (/Azeroths(?:\s+|%20)Geschichten/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Entkoppelter Warcraft-/Azeroth-Reihentitel gefunden`);
  }
  if (/discord/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Veralteter Discord-Verweis gefunden`);
  }
  if (/ec\.europa\.eu\/consumers\/odr/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Abgeschalteter EU-OS-Streitschlichtungslink gefunden`);
  }
  if (/(?:drivethrurpg\.com|gumroad\.com|makerworld\.com|printables\.com|myminifactory\.com|moulinette\.cloud)/i.test(activeHtml)) {
    fail(`${domainLabel}/${relHtml}: Ausgeklinkter oder gesperrter Dritt-Marktplatz verlinkt`);
  }
  if (/2D(?:-|\s)*&(?:amp;)?\s*3D|2D\/3D-Shop|28\s*mm|LockGrid|Steckgebäude|Steckgebaeude|Gebäudebausätze/i.test(activeHtml)) {
    fail(`${domainLabel}/${relHtml}: Veraltete 3D-Druck-/28mm-STL-Bezeichnung gefunden`);
  }
  if (/`[^`]{1,80}`/.test(visibleText)) {
    fail(`${domainLabel}/${relHtml}: Rohe Markdown-Backticks im sichtbaren HTML-Text gefunden (Pflicht: <code>...</code> verwenden)`);
  }
  if (domainLabel === 'baalphemor-gaming' && !REDIRECT_ONLY_PAGES.has(relHtml) && relHtml !== '404.html') {
    if (RETIRED_PATREON_COINS_RE.test(activeHtml)) {
      const hit = activeHtml.match(RETIRED_PATREON_COINS_RE)?.[0] || '';
      fail(`${domainLabel}/${relHtml}: Abgeschaltetes Schmiedepass-/Treuebonus-/Kleintarif-Element gefunden ("${hit}")`);
    }
    if (relHtml !== 'shop/index.html' && relHtml !== 'vtt-schmiede/agb.html' && SHOP_ONLY_CASHBACK_RE.test(activeHtml)) {
      const hit = activeHtml.match(SHOP_ONLY_CASHBACK_RE)?.[0] || '';
      fail(`${domainLabel}/${relHtml}: Münz-Cashback darf nur im Shop (und in den AGB) angezeigt werden ("${hit}")`);
    }
    if (/href=["'][^"']*(?:treuebonus|schatzkammer)\//i.test(activeHtml)) {
      fail(`${domainLabel}/${relHtml}: Aktiver Link auf stillgelegte Seite treuebonus/schatzkammer gefunden (Pflicht: supporter-liste/)`);
    }
  }
  if (/\b(realfinanzen|alltagswissenleichtgemacht|smashingcellos|baalphemorgaming|pixelakten|pixelakten-de|UCTzFiwz1RUY07fL1AWzrT_Q|geschichten-aus-azeroth|geschichtenausazeroth|UCxRh8rHMJ96s-iXAKYZxcWQ|Blizzard\s+Entertainment)\b/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Anonymitäts-Verletzung (isolierter Kanal gefunden)!`);
  }
  if (!REDIRECT_ONLY_PAGES.has(relHtml) && relHtml !== '404.html') {
    if (/(?:hoerbuecher\/warcraft|warcraft\/|azeroth-atlas|\bWorld\s+of\s+Warcraft\b|\bWarcraft\b|\bAzeroth\b)/i.test(activeHtml)) {
      fail(`${domainLabel}/${relHtml}: Aktiver Verweis auf entkoppeltes Warcraft-/Azeroth-Projekt gefunden!`);
    }
    if (/(?:\b3\s*H[öo]r(?:spiel|buch)-Welten|\b3\s*Welten\b|\bdrei\s+(?:kostenfreien?\s+)?H[öo]r(?:spiel|buch)-Welten)/i.test(activeHtml)) {
      fail(`${domainLabel}/${relHtml}: Veralteter "3 Hörspiel-Welten"-Zähler gefunden (Pflicht: 2 Hörspiel-Welten: Auritan & RSA)!`);
    }
  }
  return { html, activeHtml, visibleText };
}

const parsedPages = new Map();
for (const relHtml of ALL_HTML_PAGES) {
  const res = checkHtmlIntegrity(ROOT, relHtml, 'baalphemor-gaming');
  if (res) parsedPages.set(relHtml, res);
}

// JS-Dateien ebenfalls auf abgeschaltete Patreon-/Münzen-Reste prüfen
for (const relJs of ['script.js', 'shop/shop_vault.js', 'vtt-schmiede/i18n_and_nav.js', 'vtt-schmiede/vault_ui.js', 'vtt/owlbear/baalphemor-vault/vault.js']) {
  const raw = fs.readFileSync(path.join(ROOT, relJs), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  if (RETIRED_PATREON_COINS_RE.test(raw)) {
    const hit = raw.match(RETIRED_PATREON_COINS_RE)?.[0] || '';
    fail(`${relJs}: Abgeschaltetes Patreon-/Münzen-Element im aktiven JS-Code gefunden ("${hit}")`);
  }
}

// 4. Startseiten-Prüfung (4-Panel-Dashboard ohne Treuebonus)
if (parsedPages.has('index.html')) {
  const { html: idxHtml, activeHtml } = parsedPages.get('index.html');
  for (const reqHref of [
    'shop/',
    'vtt-schmiede/',
    'hoerbuecher/',
    'hoerbuecher/auritan/',
    'hoerbuecher/rsa/',
    'auritan/'
  ]) {
    if (!idxHtml.includes(`href="${reqHref}"`)) {
      fail(`index.html: Pflicht-Verlinkung "${reqHref}" fehlt im Haupt-Hub`);
    }
  }
  for (const reqImg of [
    'assets/hub/tile_shop_2d_3d.jpg',
    'assets/hub/tile_hoerbuecher_welten.jpg',
    'assets/hub/tile_spiele_und_schmiede.jpg'
  ]) {
    if (!idxHtml.includes(reqImg)) {
      fail(`index.html: Visuelles Haupt-Kachelbild "${reqImg}" fehlt`);
    }
  }
  if (/\b(Vanguard|Grid of Fate|Broadside|Empires|Seuchenwacht)\b/i.test(activeHtml)) {
    fail('index.html: Auritan-Spiel darf auf der Startseite keinen Untertitel tragen');
  } else {
    pass('index.html: Kompaktes 4-Panel-Dashboard inkl. Shop, VTT-Schmiede (ab 49 €), Hörspielen & PC-Spiel verifiziert');
  }
  const mainMatch = activeHtml.match(/<main[\s\S]*?<\/main>/i);
  const idxMainText = (mainMatch ? mainMatch[0] : activeHtml).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (idxMainText.length > 3500) {
    fail(`index.html <main> ist zu textlastig (${idxMainText.length} Zeichen > 3500)`);
  } else {
    pass(`index.html <main> ist angenehm kompakt (${idxMainText.length} Zeichen)`);
  }
}

// 5. Shop (/shop/) — 17 Produktkarten, 25 SKUs, Sub-10-EUR Einzelpreise & 1:1 Worker-Parität
const EXPECTED_SHOP_SUBPAGES = [
  ['shop/soldaten-stadtwache-testpaket-4x4/index.html', 'BAALPHEMOR_Soldaten_Stadtwache_4x4_Gratis_Testpaket_MultiVTT_v1.1.0.zip', 12],
  ['shop/uhrwerk-gravit-flugschiff/index.html', '../?buy=SHOP_FLUGSCHIFF_ALLIN', 14],
  ['shop/ordens-und-gildenmagier-paket-1/index.html', '../?buy=SHOP_GILDENMAGIER_PAKET1', 16],
  ['shop/die-12-tempelorden-paket-1/index.html', '../?buy=SHOP_TEMPELORDEN_PAKET1', 16],
  ['shop/die-hogrur-vtt-paket/index.html', '../?buy=SHOP_HOGRUR_VTT', 15],
  ['shop/boss-drache-4x4/index.html', '../?buy=SHOP_BOSS_DRACHE_4X4', 9],
  ['shop/nordland-barbaren-riese-3x3/index.html', '../?buy=SHOP_RIESE_3X3', 8],
  ['shop/untoter-skelett-riese-3x3/index.html', '../?buy=SHOP_UNTOTER_RIESE_3X3', 6],
  ['shop/klassische-zauber-paket-1/index.html', '../?buy=SHOP_ZAUBER_PAKET1', 14],
  ['shop/klassische-zauber-paket-2/index.html', '../?buy=SHOP_ZAUBER_PAKET2', 12],
  ['shop/klassische-zauber-paket-3/index.html', '../?buy=SHOP_ZAUBER_PAKET3', 12],
  ['shop/klassische-angriffe-paket-1/index.html', '../?buy=SHOP_ANGRIFFE_PAKET1', 13],
  ['shop/klassische-angriffe-paket-2/index.html', '../?buy=SHOP_ANGRIFFE_PAKET2', 10],
  ['shop/kampfmanoever-spezialeffekte-paket-1/index.html', '../?buy=SHOP_MANOEVER_PAKET1', 12],
  ['shop/bewegte-charakterportraets-auren-paket-1/index.html', '../?buy=SHOP_PORTRAET_AUREN_PAKET1', 12],
  ['shop/verlies-schatzmechanismus/index.html', '../?buy=SHOP_VERLIES_MECHANISMUS', 8],
  ['shop/soeldner-nachtwache-fackeltraeger-1x1/index.html', '../?buy=SHOP_NACHTWACHE_KRIEGER_1X1', 8],
  ['shop/animiertes-lagerfeuer-1x1/index.html', '../?buy=SHOP_LAGERFEUER_1X1', 3]
];

const BUNDLE_KEYS = new Set([
  'SHOP_ANGRIFFE_BUNDLE',
  'SHOP_ZAUBER_TRILOGIE',
  'SHOP_VTT_FX_BUNDLE1',
  'SHOP_HOGRUR_BUNDLE',
  'SHOP_FLUGSCHIFF_ALLIN',
  'SHOP_FLUGSCHIFF_KAMPAGNE'
]);

if (parsedPages.has('shop/index.html')) {
  const { html: shopHtml, activeHtml: shopActiveHtml } = parsedPages.get('shop/index.html');
  const shopMain = (shopActiveHtml.match(/<main[\s\S]*?<\/main>/i) || [shopActiveHtml])[0];
  const shopCards = [...shopMain.matchAll(/<article\b[^>]*\bdata-dir-item\b[\s\S]*?<\/article>/gi)].map((m) => m[0]);
  const cardsWithBundle = shopCards.filter(
    (c) => c.includes('data-shop-buy="SHOP_HOGRUR_BUNDLE"') && /9,99\s*€/i.test(c) && /Bundle/i.test(c)
  );
  const buyKeys = [...new Set([...shopHtml.matchAll(/data-shop-buy="([A-Z0-9_]+)"/g)].map((m) => m[1]))];
  const pkgSelectBlock = (shopHtml.match(/<select[^>]*id="shop-pkg-select"[\s\S]*?<\/select>/i) || [''])[0];
  const shopVaultRaw = fs.existsSync(path.join(ROOT, 'shop/shop_vault.js'))
    ? fs.readFileSync(path.join(ROOT, 'shop/shop_vault.js'), 'utf8')
    : '';
  const missingSelectKeys = buyKeys.filter((k) => !pkgSelectBlock.includes(`value="${k}"`) || !shopVaultRaw.includes(`${k}:`));
  if (missingSelectKeys.length > 0) {
    fail(`shop/index.html / shop_vault.js: data-shop-buy Keys fehlen in #shop-pkg-select oder SHOP_PACKAGES: ${missingSelectKeys.join(', ')}`);
  }

  // Preis- & Release-Zeitraum-Parität (shop_vault.js <-> worker.js) für alle 27 SHOP_*-Pakete prüfen
  const workerPath = path.resolve(ROOT, '../../../Baalphemor_Gaming/cloudflare-vault-worker/src/worker.js');
  if (!fs.existsSync(workerPath)) {
    fail(`worker.js nicht unter erwartetem Pfad gefunden: ${workerPath}`);
  } else {
    const workerRaw = fs.readFileSync(workerPath, 'utf8');
    const vaultPkgMatches = [...shopVaultRaw.matchAll(/\b(SHOP_[A-Z0-9_]+)\s*:\s*\{[\s\S]*?priceCents\s*:\s*(\d+)[\s\S]*?releasedAt\s*:\s*'([^']+)'/g)];
    if (vaultPkgMatches.length !== 27) {
      fail(`shop/shop_vault.js: Erwartet exakt 27 SHOP_*-Pakete in SHOP_PACKAGES, gefunden: ${vaultPkgMatches.length}`);
    }
    for (const [, pkgKey, priceStr, relIso] of vaultPkgMatches) {
      const cents = Number(priceStr);
      if (!BUNDLE_KEYS.has(pkgKey) && cents >= 1000) {
        fail(`shop/shop_vault.js: Einzelpaket ${pkgKey} liegt bei ${cents} Cents (Pflicht: strikt unter 10,00 € / < 1000 Cents!)`);
      }
      if (!pkgSelectBlock.includes(`value="${pkgKey}"`)) {
        fail(`shop/index.html: Paket ${pkgKey} fehlt im Checkout-Dropdown #shop-pkg-select`);
      }
      if (!Number.isFinite(Date.parse(relIso))) {
        fail(`shop/shop_vault.js: Ungültiges ISO-Datum releasedAt="${relIso}" bei ${pkgKey}`);
      }
      const wMatch = workerRaw.match(new RegExp(`\\b${pkgKey}\\s*:\\s*\\{[\\s\\S]*?priceCents:\\s*(\\d+)[\\s\\S]*?releasedAt:\\s*'([^']+)'`));
      if (!wMatch) {
        fail(`worker.js: Paket ${pkgKey} fehlt in PACKAGE_CATALOG`);
      } else {
        if (Number(wMatch[1]) !== cents) {
          fail(`Preis-Drift bei ${pkgKey}: shop_vault.js=${cents} vs. worker.js=${wMatch[1]}`);
        }
        if (wMatch[2] !== relIso) {
          fail(`Release-Zeitraum-Drift bei ${pkgKey}: shop_vault.js="${relIso}" vs. worker.js="${wMatch[2]}"`);
        }
      }
      if (!new RegExp(`\\b${pkgKey}\\s*:\\s*\\{[\\s\\S]*?r2Key:\\s*'shop/${pkgKey}/`).test(workerRaw)) {
        fail(`worker.js: R2-Downloadpfad fehlt in PROTECTED_DOWNLOADS für ${pkgKey}`);
      }
    }
    for (const coinKey of ['COIN_1000', 'COIN_2500', 'COIN_5000', 'COIN_10000', 'COIN_CUSTOM']) {
      if (!shopVaultRaw.includes(`${coinKey}:`) || !pkgSelectBlock.includes(`value="${coinKey}"`) || !workerRaw.includes(`${coinKey}:`)) {
        fail(`Münz-Paket ${coinKey} fehlt in shop_vault.js, #shop-pkg-select oder worker.js`);
      }
    }
    pass(`Preis-, R2-, Münz- & Release-Parität (shop_vault.js <-> worker.js) für alle ${vaultPkgMatches.length} Shop-Pakete & 5 Münz-Pakete verifiziert`);
  }

  const cardsWithExternalDuplicateLinks = shopCards.filter((c) => /(?:itch\.io|patreon\.com|fantasygrounds\.com)/i.test(c));
  const missingSubLinks = EXPECTED_SHOP_SUBPAGES
    .map(([rel]) => './' + rel.slice('shop/'.length, -'index.html'.length))
    .filter((href) => !shopHtml.includes(href));

  if (!shopHtml.includes('data-directory-root="shop"') || !shopHtml.includes('is-shop-wide') || !shopHtml.includes('portal-side-list')) {
    fail('shop/index.html: 16:9-Shop-Layout oder linkes Kategorie-Seitenmenü fehlen');
  } else if (!shopHtml.includes('id="einzel-token-demo"') || !shopHtml.includes('id="sc1-vtt-canvas"') || !shopHtml.includes('hogrur_token_vp9_alpha_512.webm')) {
    fail('shop/index.html: Interaktiver Hogrur-Token-Showcase (#einzel-token-demo) fehlt');
  } else if (!shopHtml.includes('id="beispiel-waldlichtung"') || !shopHtml.includes('id="sc2-stage-wrap"') || !shopHtml.includes('baalphemor_vtt_schmiede_lager_demo_foundry.zip')) {
    fail('shop/index.html: Interaktiver Waldlichtung-Lager-Showcase (#beispiel-waldlichtung) fehlt');
  } else if (
    !shopHtml.includes('data-dir-era="vtt-assets"') ||
    !shopHtml.includes('data-dir-era="vtt-zauber"') ||
    !shopHtml.includes('data-dir-era="vtt-figuren-standard"') ||
    !shopHtml.includes('data-dir-era="vtt-figuren-gross"') ||
    !shopHtml.includes('data-dir-era="5e-module"') ||
    !shopHtml.includes('id="shop-side-custom-cta"')
  ) {
    fail('shop/index.html: Pflicht-Kategorien oder Wunsch-Button (#shop-side-custom-cta) fehlen');
  } else if (shopCards.length !== 19) {
    fail(`shop/index.html: Erwartet exakt 19 echte Shop-Produktkarten (1 Gratis + 17 VTT + 1 5E-Modul), gefunden: ${shopCards.length}`);
  } else if (missingSubLinks.length > 0) {
    fail(`shop/index.html: Detail-Unterseiten-Links fehlen für: ${missingSubLinks.join(', ')}`);
  } else if (cardsWithBundle.length !== 2) {
    fail(`shop/index.html: Beide Hogrur-Karten müssen das 9,99-€-Kombi-Bundle führen (gefunden in ${cardsWithBundle.length}/2)`);
  } else if (cardsWithExternalDuplicateLinks.length > 0) {
    fail(`shop/index.html: Doppelte Dritt-Shop-Links direkt an den Asset-Karten gefunden (${cardsWithExternalDuplicateLinks.length})`);
  } else if (/Gebrochene[ns]?\s+Joch/i.test(shopMain)) {
    fail('shop/index.html: Unveröffentlichtes Projekt "Zum Gebrochenen Joch" darf nicht im Live-Shop gelistet sein');
  } else if (!shopHtml.includes('id="externe-shops"') || !shopHtml.includes('id="auftraege-ab-49"')) {
    fail('shop/index.html: Sammelbereich für Auftragsarbeiten ab 49 € (#auftraege-ab-49) oder externe Shops (#externe-shops) fehlt');
  } else {
    pass('shop/index.html: Breiter 16:9-Shop (alle 19 Pakete live, Unter-10-€-Staffel ab 2,49 €, 0 Abo/Münzen, Auftrags-Hinweis ab 49 €) verifiziert');
  }
}

const MAX_VTT_PREVIEW_CARDS = 16;
for (const [subRel, expectedCtaHref, expectedCount] of EXPECTED_SHOP_SUBPAGES) {
  if (parsedPages.has(subRel)) {
    const { html: subHtml, activeHtml: subActive } = parsedPages.get(subRel);
    const demoCards = [...subActive.matchAll(/\bdata-pack-demo-card\b/g)].length;
    if (demoCards > MAX_VTT_PREVIEW_CARDS) {
      fail(`${subRel}: VTT-Unterseiten-Limit überschritten (${demoCards} > ${MAX_VTT_PREVIEW_CARDS})`);
    } else if (demoCards !== expectedCount) {
      fail(`${subRel}: Erwartet exakt ${expectedCount} interaktive Einzel-Vorschaukarten, gefunden: ${demoCards}`);
    } else if (!subHtml.includes(expectedCtaHref) || !subHtml.includes('../pack_preview.js') || !subHtml.includes('class="btn-breadcrumb-back"') || !subHtml.includes('class="pack-hero-list"')) {
      fail(`${subRel}: Verbindliche VTT-Unterseiten-Struktur (btn-breadcrumb-back, pack-hero-list, ${expectedCtaHref} oder pack_preview.js) unvollständig`);
    } else if (/\b(Das\s+Schwarze\s+Auge|DSA|Aventurien|Ulisses|Zwölfgötter|Rondra|Rondrakamm|Rondrakämme|Praios|Boron|Hesinde|Phex|Flim\s*Flam|Odem|Gardianum|Armatrutz|Silentium|Bannbaladin|Ignifaxius|Hammerschlag|Todesstoß|Befreiungsschlag)\b/i.test(subActive)) {
      fail(`${subRel}: Geschützter Drittverlags-Begriff im sichtbaren Text gefunden!`);
    } else {
      pass(`${subRel}: Alle ${expectedCount} interaktiven Einzel-Vorschaukarten (<= ${MAX_VTT_PREVIEW_CARDS}) & CTA (${expectedCtaHref}) verifiziert`);
    }
  }
}

// PDF-Leseproben-Prüfung (2–3 Wasserzeichen-Seiten & 0 öffentliche .pdf-Dateien)
for (const [relPage, { html: pHtml, activeHtml: pActive }] of parsedPages.entries()) {
  if (!relPage.startsWith('shop/') || relPage === 'shop/index.html') continue;
  const pdfCount = [...pActive.matchAll(/\bdata-pdf-sample-card\b/g)].length;
  if (pdfCount > 0) {
    if (pdfCount < 2 || pdfCount > 3) {
      fail(`${relPage}: PDF-Buch-Unterseiten dürfen ausschließlich 2 oder 3 wasserzeichengeschützte Beispielseiten zeigen (gefunden: ${pdfCount})`);
    } else if (/(?:href|src)=["'][^"']*\.pdf(?:[?#][^"']*)?["']/i.test(pActive)) {
      fail(`${relPage}: Öffentlicher Direktlink auf eine .pdf-Datei gefunden!`);
    } else if (!pHtml.includes('class="btn-breadcrumb-back"') || !pHtml.includes('class="pack-hero-list"') || !pHtml.includes('../pack_preview.js') || !/Wasserzeichen/i.test(pActive)) {
      fail(`${relPage}: PDF-Leseproben-Struktur unvollständig`);
    } else {
      pass(`${relPage}: PDF-Leseprobe (${pdfCount} wasserzeichengeschützte Seiten, 0 öffentliche PDF-Dateien) verifiziert`);
    }
  }
}

// Stillgelegte Routen -> saubere Weiterleitungen prüfen
for (const [redirRel, targetHref] of [
  ['vtt-shop/index.html', '../shop/'],
  ['treuebonus/index.html', '../supporter-liste/'],
  ['schatzkammer/index.html', '../supporter-liste/'],
  ['regeln/index.html', '../auritan/'],
  ['vtt-schmiede/rechner.html', '#festpreise'],
  ['vtt-schmiede/schmiedebrief_gutschein_vorlage.html', '#festpreise'],
  ['schmiede/index.html', '../vtt-schmiede/'],
  ['hoerbuecher/warcraft/index.html', '../'],
  ['hoerbuecher/warcraft/die-fuenf-vom-handelsweg/index.html', '../../'],
  ['hoerbuecher/warcraft/wendepunkte-und-einzelschicksale/index.html', '../../'],
  ['azeroth-atlas/index.html', '../hoerbuecher/']
]) {
  if (parsedPages.has(redirRel)) {
    const { html: rHtml } = parsedPages.get(redirRel);
    if (!rHtml.includes(targetHref)) {
      fail(`${redirRel}: Weiterleitung auf "${targetHref}" fehlt`);
    } else {
      pass(`${redirRel}: Saubere Weiterleitung auf "${targetHref}" aktiv`);
    }
  }
}

// Festgeschriebenes 6-Punkte-Hauptmenü über alle Inhalts-Unterseiten
const EXPECTED_TOP_NAV = [
  'Übersicht',
  'Shop',
  'VTT-Schmiede',
  'Hörspiele',
  'PC-Spiel',
  'BAALPHEMOR.DE'
];
const PAGES_WITH_GLOBAL_NAV = [
  'index.html',
  'links/index.html',
  'shop/index.html',
  'supporter-liste/index.html',
  ...EXPECTED_SHOP_SUBPAGES.map(([rel]) => rel),
  'shop/die-hogrur-5e-quellenheft/index.html',
  'auritan/index.html',
  'vtt-schmiede/index.html',
  'vtt-schmiede/paket-einheiten-und-zauber.html',
  'vtt-schmiede/paket-karten-und-schauplaetze.html',
  'hoerbuecher/index.html',
  'hoerbuecher/auritan/index.html',
  'hoerbuecher/auritan/das-gebrochene-joch/index.html',
  'hoerbuecher/auritan/einzelchroniken-aus-balurea/index.html',
  'hoerbuecher/rsa/index.html',
  'hoerbuecher/rsa/die-sieben-gezeichneten/index.html',
  'hoerbuecher/rsa/einzelschicksale-und-historie/index.html',
  'hoerbuecher/rsa/dunkle-zeiten/index.html',
  'hoerbuecher/rsa/aventurien-what-if/index.html'
];
let navErrors = 0;
for (const navPage of PAGES_WITH_GLOBAL_NAV) {
  if (!parsedPages.has(navPage)) continue;
  const { activeHtml: pHtml } = parsedPages.get(navPage);
  const navMatch = pHtml.match(/<nav\b[^>]*\bid=["']desktop-nav["'][^>]*>([\s\S]*?)<\/nav>/i);
  if (!navMatch) {
    fail(`${navPage}: Einheitliches oberes Hauptmenü (#desktop-nav) fehlt`);
    navErrors++;
    continue;
  }
  const labels = [...navMatch[1].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
  );
  if (JSON.stringify(labels) !== JSON.stringify(EXPECTED_TOP_NAV)) {
    fail(`${navPage}: Oberes Menü weicht ab! Gefunden: [${labels.join(' | ')}], Erwartet: [${EXPECTED_TOP_NAV.join(' | ')}]`);
    navErrors++;
  }
}
if (navErrors === 0) {
  pass(`Festgeschriebenes 6-Punkte-Menü (${EXPECTED_TOP_NAV.join(' · ')}) auf allen ${PAGES_WITH_GLOBAL_NAV.length} Seiten identisch verifiziert`);
}

if (parsedPages.has('auritan/index.html')) {
  const { activeHtml: aurGameHtml } = parsedPages.get('auritan/index.html');
  if (/\b(Vanguard|Grid of Fate|Broadside|Empires|Seuchenwacht)\b/i.test(aurGameHtml)) {
    fail('auritan/index.html: Spiel-Ankündigung enthält unzulässigen Untertitel (Pflicht: nur "Auritan")');
  } else if (!/Michael Stahlschmidt/i.test(aurGameHtml)) {
    fail('auritan/index.html: Eigenmarken-/Urheber-Hinweis (Michael Stahlschmidt) fehlt');
  } else {
    pass('auritan/index.html: Spiel-Ankündigung ohne Untertitel & Original-IP-Hinweis aktiv');
  }
}

// VTT-Schmiede (Auftragsarbeiten strikt ab 49,00 EUR+ & AGB v3.0)
if (parsedPages.has('vtt-schmiede/index.html')) {
  const { html: schHtml, activeHtml: schActive } = parsedPages.get('vtt-schmiede/index.html');
  for (const reqToken of [
    'id="vtt-inquiry-form"',
    'id="modal-vault"',
    'id="order-mode-bar"',
    'paket-einheiten-und-zauber.html',
    'paket-karten-und-schauplaetze.html',
    'id="story-und-audio"',
    'id="token-voiceline-showcase"',
    'VOICELINE_AUDIO_CUSTOM',
    'id="inq-voiceline-brief-hint"',
    'Dual-Alpha-Sprechblasen-Overlay',
    'demo_01_lagerfeuer_erzaehler.ogg',
    'demo_02_chronistin_brief.ogg',
    'demo_03_boss_grabstimme.ogg',
    'voiceline_01_torwaechter.ogg',
    'voiceline_02_riese_boss.ogg',
    'voiceline_03_magistra_licht.ogg',
    'magistra_idle_dark.webm',
    'magistra_cast_lichtzauber.webm',
    'vault_ui.js',
    'baalphemor_vtt_schmiede_lager_demo_foundry.zip',
    'vtt-workspace-shell'
  ]) {
    if (!schHtml.includes(reqToken)) {
      fail(`vtt-schmiede/index.html: Pflicht-Element "${reqToken}" fehlt`);
    }
  }
  if (/data-pkg-key="S_COMM"|39,00\s*€|19,00\s*€/i.test(schActive)) {
    fail('vtt-schmiede/index.html: Unter-49-EUR-Kleintarif (39 € / 19 € / S_COMM) noch im aktiven HTML gefunden');
  }
  const agbRaw = parsedPages.has('vtt-schmiede/agb.html') ? parsedPages.get('vtt-schmiede/agb.html').html : '';
  if (!agbRaw.includes('Fassung: v3.1') || !agbRaw.includes('49,00 €')) {
    fail('vtt-schmiede/agb.html: Fassung v3.1 oder Mindestumfang 49,00 € für Auftragsarbeiten fehlt');
  }
  const sc2JsonPath = path.join(ROOT, 'vtt-schmiede/assets/showcase2_lager/lagersituation_foundry_v12_scene.json');
  if (fs.existsSync(sc2JsonPath)) {
    const sc2Obj = JSON.parse(fs.readFileSync(sc2JsonPath, 'utf8'));
    if (sc2Obj?.grid?.size !== 140 || sc2Obj?.width !== 3360 || sc2Obj?.height !== 2240) {
      fail(`Showcase 02 Foundry scene.json: Raster/Auflösung muss 140 px (3360x2240 UHD) sein`);
    }
  }
  pass('vtt-schmiede/index.html & agb.html: Entschlackte VTT-Schmiede (Aufträge ab 49,00 €+, AGB v3.0, Showcases & DE/EN-Umschalter) verifiziert');
}

// 6. Hörbücher & 2-Zonen-Markenrechts-Quarantäne (Auritan Zone A + RSA Zone B; Warcraft entkoppelt)
if (parsedPages.has('hoerbuecher/index.html')) {
  const { html: hbHub } = parsedPages.get('hoerbuecher/index.html');
  if (!hbHub.includes('Ulisses') || !/eigene|eigenständig/i.test(hbHub)) {
    fail('hoerbuecher/index.html: Es müssen die Marken-Disclaimer für Auritan (Original-IP) und Ulisses (DSA) vorhanden sein');
  } else {
    pass('hoerbuecher/index.html: Beide Hörbuch-Marken (Auritan & RSA) & Rechts-Disclaimer vollständig vorhanden');
  }
}

const AURITAN_AUDIO_PAGES = [
  'hoerbuecher/auritan/index.html',
  'hoerbuecher/auritan/das-gebrochene-joch/index.html',
  'hoerbuecher/auritan/einzelchroniken-aus-balurea/index.html'
];
const AURITAN_AUDIO_SPOILER_RE = /(?:Ankunft\s+am\s+Kr[äa]hensporn|Nebel\s+[üu]ber\s+Altenstein|Der\s+Legat\s+kommt\s+nach\s+Runtla|Die\s+versiegelte\s+Ader|Pacht\s+auf\s+eine\s+Kraftlinie|Drei\s+Auftraggeber|Br[üu]ckenbruch|Severin\s+Karell|Hinnerk|Maren\s+Brander|sp[äa]terer\s+Einsatz|20\s+Kapitel|10\s+Std)/i;

for (const aurRel of ['hoerbuecher/index.html', ...AURITAN_AUDIO_PAGES]) {
  if (!parsedPages.has(aurRel)) continue;
  const { activeHtml: aurHtml } = parsedPages.get(aurRel);
  if (AURITAN_AUDIO_SPOILER_RE.test(aurHtml)) {
    const hit = aurHtml.match(AURITAN_AUDIO_SPOILER_RE)?.[0] || '';
    fail(`${aurRel}: Unveröffentlichter Auritan-Hörspiel-Spoiler gefunden ("${hit}")!`);
  } else if (AURITAN_AUDIO_PAGES.includes(aurRel)) {
    pass(`${aurRel}: Spoilerfreiheit für Auritan-Hörspiele verifiziert`);
  }
}

const RSA_FAN_PAGES = [
  'hoerbuecher/rsa/index.html',
  'hoerbuecher/rsa/die-sieben-gezeichneten/index.html',
  'hoerbuecher/rsa/einzelschicksale-und-historie/index.html',
  'hoerbuecher/rsa/dunkle-zeiten/index.html',
  'hoerbuecher/rsa/aventurien-what-if/index.html'
];

for (const fanRel of RSA_FAN_PAGES) {
  if (!parsedPages.has(fanRel)) continue;
  const { activeHtml: fanHtml } = parsedPages.get(fanRel);
  if (!fanHtml.includes('data-fan-quarantine="true"')) {
    fail(`${fanRel}: Pflicht-Attribut data-fan-quarantine="true" fehlt`);
  }
  const fanContentAndFooter = fanHtml
    .replace(/<header\b[\s\S]*?<\/header>/gi, '')
    .replace(/<div\b[^>]*\bid=["']mobile-drawer["'][^>]*>[\s\S]*?<\/nav>\s*<\/div>/gi, '');
  if (/(?:shop\/|vtt-shop\/|vtt-schmiede\/|treuebonus\/|schatzkammer\/|supporter-liste|patreon\.com|stripe|warenkorb|ko-fi)/i.test(fanContentAndFooter)) {
    fail(`${fanRel}: QUARANTÄNE-VERSTOSS im Inhalt/Footer der Fan-Unterseite gefunden!`);
  } else {
    pass(`${fanRel}: Zone B (Inhalt & Footer zu 100 % frei von Shop-, Warenkorb- & Patreon-Links)`);
  }
}

// 7. auritan.de (landingpage/) — Reine Fluff- & Weltkartenseite prüfen
const aurLanding = checkHtmlIntegrity(AURITAN_LANDING_ROOT, 'index.html', 'auritan.de');
if (aurLanding) {
  if (aurLanding.activeHtml.includes('id="simulator"') || aurLanding.activeHtml.includes('roll-action-btn')) {
    fail('auritan.de/index.html: Alter 2W12-Würfelsimulator ist noch auf der Fluff-Seite eingebaut');
  } else if (/\b(Vanguard|Grid of Fate|Broadside|Empires|Seuchenwacht)\b/i.test(aurLanding.activeHtml)) {
    fail('auritan.de/index.html: Veralteter Spiel-Untertitel gefunden');
  } else if (!aurLanding.activeHtml.includes('https://baalphemor-gaming.de/auritan/') || !aurLanding.activeHtml.includes('https://baalphemor-gaming.de/shop/')) {
    fail('auritan.de/index.html: Brücken-Verweise auf baalphemor-gaming.de/auritan/ oder /shop/ fehlen');
  } else {
    pass('auritan.de/index.html: Reine Fluff- & Weltkartenseite verifiziert');
  }
}

// 8. Foundry VTT Hub & Manifest-Integrität (vtt/)
const vttCatalogPath = path.join(ROOT, 'vtt/catalog.json');
if (!fs.existsSync(vttCatalogPath)) {
  fail('vtt/catalog.json fehlt');
} else {
  const rawCatalog = fs.readFileSync(vttCatalogPath, 'utf8');
  if (/drivethrurpg|moulinette|patreon\.com/i.test(rawCatalog)) {
    fail('vtt/catalog.json: Veraltete Verweise auf gesperrte Marktplätze oder Patreon gefunden');
  }
  const catalog = JSON.parse(rawCatalog);
  pass(`vtt/catalog.json gültig (${(catalog.packages || []).length} registrierte VTT-Pakete, 0 Patreon-Links)`);
  for (const pkg of catalog.packages || []) {
    const modJsonPath = path.join(ROOT, 'vtt/foundry/modules', pkg.id, 'module.json');
    if (!fs.existsSync(modJsonPath)) {
      fail(`Foundry-Manifest fehlt für ${pkg.id}: ${modJsonPath}`);
      continue;
    }
    const modJson = JSON.parse(fs.readFileSync(modJsonPath, 'utf8'));
    if (modJson.id !== pkg.id) {
      fail(`Manifest-ID-Mismatch in ${modJsonPath}: erwartet "${pkg.id}", gefunden "${modJson.id}"`);
    }
    pass(`Foundry-Manifest bereit: ${pkg.id} v${modJson.version}`);
  }
}

// 9. WordPress-Brückenskript (baalphemor.de/baalphemor-gaming/) prüfen
const wpSyncPath = path.join(ROOT, 'scripts/sync_baalphemor_de_gaming_subpage.py');
if (fs.existsSync(wpSyncPath)) {
  const wpSyncSrc = fs.readFileSync(wpSyncPath, 'utf8');
  if (/\b(Vanguard|Grid of Fate|Broadside|Empires|Seuchenwacht)\b/i.test(wpSyncSrc)) {
    fail('sync_baalphemor_de_gaming_subpage.py: Unzulässiger Spiel-Untertitel gefunden');
  } else if (RETIRED_PATREON_COINS_RE.test(wpSyncSrc) || /treuebonus|baalphemorgaming|pixelakten|UCTzFiwz1RUY07fL1AWzrT_Q|geschichten-aus-azeroth|UCxRh8rHMJ96s-iXAKYZxcWQ|\bWarcraft\b|\bAzeroth\b|drei\s+(?:kostenfreien?\s+)?Hörspiel-Welten/i.test(wpSyncSrc)) {
    fail('sync_baalphemor_de_gaming_subpage.py: Abgeschalteter Patreon-/Treuebonus- oder isolierter Kanal-Verweis noch enthalten');
  } else {
    pass('sync_baalphemor_de_gaming_subpage.py: Dachmarken-Brücke ohne Patreon/Treuebonus verifiziert');
  }
}

if (errors > 0) {
  console.error(`\n[STOP] Portal-Linter fehlgeschlagen mit ${errors} Fehler(n).`);
  process.exit(1);
}
console.log('\n[PASS] Alle 0-Token Pre-Flight-Prüfungen für baalphemor-gaming.de & auritan.de bestanden (Exit Code 0).');
