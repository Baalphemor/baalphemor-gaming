#!/usr/bin/env node
// ========================================================
// BAALPHEMOR GAMING & AURITAN.DE — 0-Token Pre-Flight Portal Linter (v2 Hub)
// Prüft Links, Bilder, Anker, Markenkanon, 2-Zonen-Fan-Quarantäne, Shop, Schatzkammer, Regeln & Fluff-Brücke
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
  console.error(`❌ [FAIL] ${msg}`);
  errors++;
}
function pass(msg) {
  console.log(`✅ [OK]   ${msg}`);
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
  fail('style.css: Globale [hidden] { display: none !important; }-Regel fehlt (Pflicht für Showcases & Tresor-Modals)');
} else if (!/\.pack-play-btn\s+svg[\s\S]{0,160}width:\s*\d+px/i.test(mainCssRaw)) {
  fail('style.css: Explizite SVG-Maße für .pack-play-btn svg / .pack-sfx-btn svg fehlen (verhindert 300x150 Browser-Fallback)');
} else {
  pass('style.css: Globale [hidden]-Regel & Pack-Preview-SVG-Maße aktiv');
}

if (fs.existsSync(path.join(ROOT, 'loyalitaet'))) {
  fail('Veralteter Ordner "loyalitaet/" existiert noch auf baalphemor-gaming (Pflicht: treuebonus/)');
} else {
  pass('Veralteter Pfad loyalitaet/ existiert nicht (ersetzt durch treuebonus/)');
}

// 3. HTML Asset- & Link-Integrität + Markenkanon über alle Portalseiten
const ALL_HTML_PAGES = [
  'index.html',
  'links/index.html',
  '404.html',
  'shop/index.html',
  'shop/soldaten-stadtwache-testpaket-4x4/index.html',
  'shop/die-hogrur-vtt-paket/index.html',
  'shop/die-hogrur-5e-quellenheft/index.html',
  'shop/klassische-zauber-paket-1/index.html',
  'shop/klassische-angriffe-paket-1/index.html',
  'shop/kampfmanoever-spezialeffekte-paket-1/index.html',
  'shop/nordland-barbaren-riese-3x3/index.html',
  'shop/uhrwerk-gravit-flugschiff/index.html',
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
    fail(`${domainLabel}/${relHtml}: nackter Platzhalter-Link href="#" gefunden (bitte <button type="button"> oder echtes #ziel nutzen)`);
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
    fail(`${domainLabel}/${relHtml}: Verweis auf die geschlossene Alt-Domain "miniaturen-schmiede.de" gefunden (Pflicht: /vtt-schmiede/)`);
  }
  if (/baalphemor\.de\/supporter-liste/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Veralteter Verweis auf "baalphemor.de/supporter-liste/" gefunden (Pflicht: baalphemor-gaming.de/treuebonus/#supporter-liste)`);
  }
  if (!['schatzkammer/index.html', '404.html'].includes(relHtml)) {
    if (/\bSchatzkammer\b/i.test(visibleText)) {
      fail(`${domainLabel}/${relHtml}: Veraltete Bezeichnung "Schatzkammer" im sichtbaren Text gefunden (Pflicht: "Treuebonus")`);
    }
    if (/href=["'][^"']*schatzkammer\//i.test(activeHtml)) {
      fail(`${domainLabel}/${relHtml}: Veralteter Link auf "schatzkammer/" gefunden (Pflicht: "treuebonus/")`);
    }
  }
  if (/@azerothsgeschichten|@auritanlore|@geschichtenausazeroth\b|youtube\.com\/channel\/UCxRh8rHMJ96s-iXAKYZxcWQ/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Veraltetes YouTube-Handle oder Roh-Channel-ID-URL gefunden (Pflicht: https://www.youtube.com/@geschichten-aus-azeroth oder @Baalphemorgaming)`);
  }
  if (/Azeroths(?:\s+|%20)Geschichten/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Veralteter Reihentitel "Azeroths Geschichten" gefunden (Pflicht: Geschichten aus Azeroth)`);
  }
  if (/discord/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Veralteter Discord-Verweis gefunden`);
  }
  if (/ec\.europa\.eu\/consumers\/odr/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Abgeschalteter EU-OS-Streitschlichtungslink gefunden`);
  }
  if (/(?:drivethrurpg\.com|gumroad\.com|makerworld\.com|printables\.com|myminifactory\.com|moulinette\.cloud)/i.test(activeHtml)) {
    fail(`${domainLabel}/${relHtml}: Ausgeklinkter oder gesperrter Dritt-Marktplatz verlinkt (nur eigener Shop, Patreon, Kickstarter, Itch.io & FG Forge erlaubt)`);
  }
  if (/2D(?:-|\s)*&(?:amp;)?\s*3D|2D\/3D-Shop|28\s*mm|LockGrid|Steckgebäude|Steckgebaeude|Gebäudebausätze/i.test(activeHtml)) {
    fail(`${domainLabel}/${relHtml}: Veraltete 3D-Druck-/28mm-STL-Bezeichnung gefunden (Pflicht: schlicht "Shop" bzw. "Tabletop- & VTT-Shop")`);
  }
  if (/\+12\s*(?:Bonus-)?LP|Jahresbonus|Jahres-Treuebonus|annual bonus/i.test(activeHtml)) {
    fail(`${domainLabel}/${relHtml}: Gestrichener +12 Jahresbonus noch im aktiven HTML enthalten`);
  }
  if (/\b(realfinanzen|alltagswissenleichtgemacht|smashingcellos)\b/i.test(html)) {
    fail(`${domainLabel}/${relHtml}: Anonymitäts-Verletzung (isolierter Kanal gefunden)!`);
  }
  return { html, activeHtml, visibleText };
}

const parsedPages = new Map();
for (const relHtml of ALL_HTML_PAGES) {
  const res = checkHtmlIntegrity(ROOT, relHtml, 'baalphemor-gaming');
  if (res) parsedPages.set(relHtml, res);
}

// 4. Startseiten- & Fachseiten-Prüfungen (baalphemor-gaming.de)
if (parsedPages.has('index.html')) {
  const { html: idxHtml, activeHtml } = parsedPages.get('index.html');
  for (const reqHref of [
    'shop/',
    'treuebonus/',
    'hoerbuecher/',
    'hoerbuecher/auritan/',
    'hoerbuecher/rsa/',
    'hoerbuecher/warcraft/',
    'auritan/',
    'vtt-schmiede/'
  ]) {
    if (!idxHtml.includes(`href="${reqHref}"`)) {
      fail(`index.html: Pflicht-Verlinkung "${reqHref}" fehlt im Haupt-Hub`);
    }
  }
  for (const reqImg of [
    'assets/hub/tile_shop_2d_3d.jpg',
    'assets/hub/tile_schatzkammer_rangliste.jpg',
    'assets/hub/tile_hoerbuecher_welten.jpg',
    'assets/hub/tile_streams_yt_twitch.jpg',
    'assets/hub/tile_spiele_und_schmiede.jpg'
  ]) {
    if (!idxHtml.includes(reqImg)) {
      fail(`index.html: Visuelles Haupt-Kachelbild "${reqImg}" fehlt`);
    }
  }
  if (!idxHtml.includes('VTT-Schmiede')) {
    fail('index.html: Kanonischer Name "VTT-Schmiede" fehlt im Haupt-Hub');
  }
  if (/\b(Vanguard|Grid of Fate|Broadside|Empires|Seuchenwacht)\b/i.test(activeHtml)) {
    fail('index.html: Auritan-Spiel darf auf der Startseite keinen Untertitel tragen');
  } else if (/Gratis-Proben/i.test(activeHtml)) {
    fail('index.html: Veraltetes Badge "Gratis-Proben" auf dem Startseiten-Shop-Panel gefunden');
  } else {
    pass('index.html: Kompaktes 5-Panel-Dashboard inkl. 5 Kachelbildern, VTT-Schmiede & sauberer Markenführung verifiziert');
  }
  const mainMatch = activeHtml.match(/<main[\s\S]*?<\/main>/i);
  const idxMainText = (mainMatch ? mainMatch[0] : activeHtml)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (idxMainText.length > 3500) {
    fail(`index.html <main> ist zu textlastig (${idxMainText.length} Zeichen > 3500) — Bild schlägt Text!`);
  } else {
    pass(`index.html <main> ist angenehm kompakt (${idxMainText.length} Zeichen)`);
  }
}

// Shop (/shop/) & Weiterleitung (/vtt-shop/)
if (parsedPages.has('shop/index.html')) {
  const { html: shopHtml, activeHtml: shopActiveHtml } = parsedPages.get('shop/index.html');
  const shopMain = (shopActiveHtml.match(/<main[\s\S]*?<\/main>/i) || [shopActiveHtml])[0];
  const shopCards = [...shopMain.matchAll(/<article\b[^>]*\bdata-dir-item\b[\s\S]*?<\/article>/gi)].map((m) => m[0]);
  const cardsWithBundle = shopCards.filter(
    (c) => c.includes('data-shop-buy="SHOP_HOGRUR_BUNDLE"') && /18,99\s*€/i.test(c) && /Bundle/i.test(c)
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
  // Release-Zeitraum („Bald im Shop“) & Worker-Parität für releasedAt prüfen
  const workerPath = path.resolve(ROOT, '../../../Baalphemor_Gaming/cloudflare-vault-worker/src/worker.js');
  if (fs.existsSync(workerPath)) {
    const workerRaw = fs.readFileSync(workerPath, 'utf8');
    const vaultRelMatches = [...shopVaultRaw.matchAll(/\b(SHOP_[A-Z0-9_]+)\s*:\s*\{[\s\S]*?releasedAt\s*:\s*'([^']+)'/g)];
    if (vaultRelMatches.length === 0) {
      fail('shop/shop_vault.js: Keine releasedAt-Zeitstempel in SHOP_PACKAGES gefunden');
    }
    for (const [, pkgKey, relIso] of vaultRelMatches) {
      if (!Number.isFinite(Date.parse(relIso))) {
        fail(`shop/shop_vault.js: Ungültiges ISO-Datum releasedAt="${relIso}" bei ${pkgKey}`);
      }
      const wMatch = workerRaw.match(new RegExp(`\\b${pkgKey}\\s*:\\s*\\{[^\\n]*releasedAt:\\s*'([^']+)'`));
      if (!wMatch || wMatch[1] !== relIso) {
        fail(`Release-Zeitraum-Drift bei ${pkgKey}: shop_vault.js="${relIso}" vs. worker.js="${wMatch ? wMatch[1] : 'FEHLT'}"`);
      }
    }
    if (!workerRaw.includes('isUpcomingRelease') || !shopVaultRaw.includes('syncReleaseWindowsUI')) {
      fail('Release-Zeitraum-Mechanik (isUpcomingRelease im Worker / syncReleaseWindowsUI in shop_vault.js) fehlt');
    } else {
      pass(`Release-Zeitraum-Parität (shop_vault.js <-> worker.js) für ${vaultRelMatches.length} Shop-Pakete verifiziert`);
    }
  }
  for (const c of shopCards) {
    if (/Bald\s+im\s+Shop/i.test(c)) {
      if (!/data-release-at="[^"]+"/.test(c)) {
        fail('shop/index.html: Karte mit "Bald im Shop" benötigt ein maschinenlesbares data-release-at-Attribut für die automatische Stichtags-Freischaltung');
      }
      if (/für\s+(?:alle\s+)?Patreons\s+kostenlos/i.test(c) && !/ab\s+4\s*€/i.test(c)) {
        fail('shop/index.html: Irreführende Pauschalaussage "für Patreons kostenlos" ohne Nennung der Mindeststufe "ab 4 €" (1-€-Stufe ist reiner LP-Basis-Support)');
      }
    }
  }
  const cardsWithExternalDuplicateLinks = shopCards.filter(
    (c) => /(?:itch\.io|patreon\.com|fantasygrounds\.com)/i.test(c)
  );
  if (!shopHtml.includes('data-directory-root="shop"')) {
    fail('shop/index.html: Kategorie-Wurzel (data-directory-root="shop") fehlt');
  } else if (!shopHtml.includes('is-shop-wide') || !shopHtml.includes('portal-side-list')) {
    fail('shop/index.html: Breites 16:9-Layout (is-shop-wide) oder linkes Kategorie-Seitenmenü (portal-side-list) fehlen');
  } else if (/Kategorien\s+öffnen/i.test(shopMain)) {
    fail('shop/index.html: Überflüssiger gelber Hero-Button "Kategorien öffnen" muss entfernt sein');
  } else if (/baalphemor-hogrur-5e-starter|Starter_2x2_v1|Starter_v1\.1\.0\.mod|Gratis-Proben/i.test(shopActiveHtml)) {
    fail('shop/index.html: Alte mehrteilige Gratis-Starter-Pakete dürfen nicht mehr verlinkt sein (nur 1 einzelnes Hogrur-Demo-Token erlaubt)');
  } else if (!shopHtml.includes('id="einzel-token-demo"') || !shopHtml.includes('id="sc1-vtt-canvas"') || !shopHtml.includes('hogrur_token_vp9_alpha_512.webm')) {
    fail('shop/index.html: Interaktiver Hogrur-Token-Showcase (#einzel-token-demo / #sc1-vtt-canvas) fehlt');
  } else if (!shopHtml.includes('id="beispiel-waldlichtung"') || !shopHtml.includes('id="sc2-stage-wrap"') || !shopHtml.includes('baalphemor_vtt_schmiede_lager_demo_foundry.zip')) {
    fail('shop/index.html: Interaktiver Waldlichtung-Lager-Showcase (#beispiel-waldlichtung / #sc2-stage-wrap) fehlt');
  } else if (
    !shopHtml.includes('Patreon (+ Treuebonus)') ||
    !shopHtml.includes('Weitere externe Shops') ||
    !(shopHtml.indexOf('Patreon (+ Treuebonus)') < shopHtml.indexOf('>VTT-Schmiede<') || shopHtml.indexOf('Patreon (+ Treuebonus)') < shopHtml.indexOf('<span>VTT-Schmiede</span>')) ||
    !(shopHtml.indexOf('<span>VTT-Schmiede</span>') < shopHtml.indexOf('Weitere externe Shops'))
  ) {
    fail('shop/index.html: Linkes Seitenmenü muss in exakter Reihenfolge "Patreon (+ Treuebonus)", "VTT-Schmiede" und "Weitere externe Shops" führen');
  } else if (
    !shopHtml.includes('data-dir-era="vtt-assets"') ||
    !shopHtml.includes('data-dir-era="vtt-zauber"') ||
    !shopHtml.includes('data-dir-era="vtt-figuren-standard"') ||
    !shopHtml.includes('data-dir-era="vtt-figuren-gross"') ||
    !shopHtml.includes('data-dir-era="5e-module"') ||
    !shopHtml.includes('data-subcat-toggle="shop-sub-vtt-assets"') ||
    !shopHtml.includes('id="shop-sub-vtt-assets"')
  ) {
    fail('shop/index.html: Pflicht-Kategorien oder ein-/ausklappbares VTT-Untermenü (data-subcat-toggle / #shop-sub-vtt-assets) fehlen');
  } else if (
    !shopHtml.includes('id="shop-side-custom-cta"') ||
    !/id="shop-side-custom-cta"[^>]*target="_blank"/i.test(shopHtml) ||
    !shopHtml.includes('Euer Asset nach Wunsch') ||
    !shopHtml.includes('Modell, Sound oder Ambientsituation') ||
    !/data-dir-era="5e-module"[\s\S]{0,450}portal-side-divider[\s\S]{0,220}id="shop-side-custom-cta"/i.test(shopHtml)
  ) {
    fail('shop/index.html: Wunsch-Button (#shop-side-custom-cta mit Trennstrich nach 5E-Module, "Euer Asset nach Wunsch", "Modell, Sound oder Ambientsituation" & target="_blank") fehlt');
  } else if (
    shopHtml.indexOf('Live-Beispiele') !== -1 &&
    /Live-Beispiele[\s\S]{0,900}Alle 14 Zauber testen/i.test(shopHtml)
  ) {
    fail('shop/index.html: Überzählige Einzelpaket-Links ("Alle 14 Zauber testen") müssen aus der Live-Beispiele-Seitenleiste gekürzt sein');
  } else if (shopHtml.includes('data-dir-search')) {
    fail('shop/index.html: Überdimensionierte Such-/18-Button-Filterwand darf bei kompaktem 2-Kategorien-Shop nicht mehr aktiv sein');
  } else if (shopCards.length !== 8) {
    fail(`shop/index.html: Erwartet exakt 8 echte Shop-Produktkarten (Soldaten 4x4 Gratis-Testpaket, Hogrur VTT, Zauberpaket I, Angriffspaket I, Kampfmanöver I, Nordland-Riese 3x3, Uhrwerk-Flugschiff, Hogrur 5E-Modul), gefunden: ${shopCards.length}`);
  } else if (!shopHtml.includes('data-shop-buy="SHOP_ZAUBER_PAKET1"') || !shopHtml.includes('data-shop-buy="SHOP_ANGRIFFE_PAKET1"') || !shopHtml.includes('data-shop-buy="SHOP_MANOEVER_PAKET1"') || !shopHtml.includes('data-shop-buy="SHOP_VTT_FX_BUNDLE1"') || !shopHtml.includes('data-shop-buy="SHOP_RIESE_3X3"')) {
    fail('shop/index.html: Kauf-Buttons für Zauber I, Angriffe I, Kampfmanöver I, das 11,99-€-Starter-Bundle (SHOP_VTT_FX_BUNDLE1) oder den Nordland-Riesen 3x3 (SHOP_RIESE_3X3) fehlen');
  } else if (!shopHtml.includes('./soldaten-stadtwache-testpaket-4x4/') || !shopHtml.includes('./die-hogrur-vtt-paket/') || !shopHtml.includes('./die-hogrur-5e-quellenheft/') || !shopHtml.includes('./klassische-zauber-paket-1/') || !shopHtml.includes('./klassische-angriffe-paket-1/') || !shopHtml.includes('./kampfmanoever-spezialeffekte-paket-1/') || !shopHtml.includes('./nordland-barbaren-riese-3x3/') || !shopHtml.includes('./uhrwerk-gravit-flugschiff/')) {
    fail('shop/index.html: Verlinkungen auf die Detail-Unterseiten (./soldaten-stadtwache-testpaket-4x4/, ./die-hogrur-vtt-paket/, ./die-hogrur-5e-quellenheft/, ./klassische-zauber-paket-1/, ./klassische-angriffe-paket-1/, ./kampfmanoever-spezialeffekte-paket-1/, ./nordland-barbaren-riese-3x3/ & ./uhrwerk-gravit-flugschiff/) fehlen');
  } else if (cardsWithBundle.length !== 2) {
    fail(`shop/index.html: Beide Hogrur-Karten müssen den Kombi-Bundle-Kauf (18,99 € via Portal-Tresor) enthalten (gefunden in ${cardsWithBundle.length}/2 Hogrur-Karten)`);
  } else if (cardsWithExternalDuplicateLinks.length > 0) {
    fail(`shop/index.html: Doppelte Patreon-/Itch.io-/FG-Forge-Links direkt an den Asset-Karten gefunden (${cardsWithExternalDuplicateLinks.length} Karten) — gehören gebündelt in den Sammelbereich!`);
  } else if (/Gebrochene[ns]?\s+Joch/i.test(shopMain)) {
    fail('shop/index.html: Unveröffentlichtes Kickstarter-Projekt "Zum Gebrochenen Joch" darf noch nicht im Live-Shop gelistet sein!');
  } else if (!shopHtml.includes('id="plattformen-und-patreon"') || !/\+2\s*%/.test(shopMain) || !/\+5\s*%/.test(shopMain) || !/\+8\s*%/.test(shopMain)) {
    fail('shop/index.html: Sammelbereich (#plattformen-und-patreon) oder 2 % / 5 % / 8 % Schmiedemünzen-Cashback-Staffel fehlt');
  } else if (
    !shopHtml.includes('assets/shop_previews/soldaten_4x4_baked_preview.webm') ||
    !shopHtml.includes('assets/shop_previews/riese_3x3_baked_preview.webm') ||
    !shopHtml.includes('assets/shop_previews/hogrur_vtt_baked_preview.webm') ||
    ([...shopMain.matchAll(/\bdata-card-sfx=/g)].length < 3) ||
    ([...shopMain.matchAll(/class="shop-visual-media\s+is-tri-panel"/g)].length < 3)
  ) {
    fail('shop/index.html: Dreigeteilte Komplettpaket-Panels (is-tri-panel + soldaten_4x4_baked_preview.webm + hogrur_vtt_baked_preview.webm + riese_3x3_baked_preview.webm + data-card-sfx Tonvorschau) fehlen bei Soldaten 4x4, Hogrur oder Nordland-Riese');
  } else {
    pass('shop/index.html: Breiter 16:9-Shop (8 Produkte inkl. Soldaten 4x4 Gratis-Testpaket, Flugschiff Release-Vorlauf, 3-teiligen Komplettpaket-Panels, Tonvorschau, Detail-Unterseiten, Portal-Tresor-Checkout & Schmiedepass/Cashback) verifiziert');
  }
}

const MAX_VTT_PREVIEW_CARDS = 16;
for (const [subRel, expectedCtaHref, expectedCount] of [
  ['shop/soldaten-stadtwache-testpaket-4x4/index.html', 'BAALPHEMOR_Soldaten_Stadtwache_4x4_Gratis_Testpaket_MultiVTT_v1.1.0.zip', 12],
  ['shop/die-hogrur-vtt-paket/index.html', '../?buy=SHOP_HOGRUR_VTT', 15],
  ['shop/klassische-zauber-paket-1/index.html', '../?buy=SHOP_ZAUBER_PAKET1', 14],
  ['shop/klassische-angriffe-paket-1/index.html', '../?buy=SHOP_ANGRIFFE_PAKET1', 13],
  ['shop/kampfmanoever-spezialeffekte-paket-1/index.html', '../?buy=SHOP_MANOEVER_PAKET1', 12],
  ['shop/nordland-barbaren-riese-3x3/index.html', '../?buy=SHOP_RIESE_3X3', 8],
  ['shop/uhrwerk-gravit-flugschiff/index.html', '../?buy=SHOP_FLUGSCHIFF_BASIS', 14]
]) {
  if (parsedPages.has(subRel)) {
    const { html: subHtml, activeHtml: subActive } = parsedPages.get(subRel);
    const demoCards = [...subActive.matchAll(/\bdata-pack-demo-card\b/g)].length;
    if (demoCards > MAX_VTT_PREVIEW_CARDS) {
      fail(`${subRel}: VTT-Unterseiten-Limit überschritten (${demoCards} > ${MAX_VTT_PREVIEW_CARDS} Vorschau-Assets)! Bei Paketen mit mehr als 16 Assets zwingend auf max. 16 kuratieren.`);
    } else if (demoCards !== expectedCount) {
      fail(`${subRel}: Erwartet exakt ${expectedCount} interaktive Einzel-Vorschaukarten (data-pack-demo-card), gefunden: ${demoCards}`);
    } else if (!subHtml.includes(expectedCtaHref) || !subHtml.includes('../pack_preview.js') || !subHtml.includes('class="btn-breadcrumb-back"') || !subHtml.includes('class="pack-hero-list"')) {
      fail(`${subRel}: Verbindliche VTT-Unterseiten-Struktur (btn-breadcrumb-back, pack-hero-list, ${expectedCtaHref} oder pack_preview.js) unvollständig`);
    } else if (/\b(Das\s+Schwarze\s+Auge|DSA|Aventurien|Ulisses|Zwölfgötter|Rondra|Rondrakamm|Rondrakämme|Praios|Boron|Hesinde|Phex|Flim\s*Flam|Odem|Gardianum|Armatrutz|Silentium|Bannbaladin|Ignifaxius|Hammerschlag|Todesstoß|Befreiungsschlag)\b/i.test(subActive)) {
      fail(`${subRel}: Geschützter Drittverlags-Begriff im sichtbaren Text gefunden!`);
    } else {
      pass(`${subRel}: Alle ${expectedCount} interaktiven Einzel-Vorschaukarten (<= ${MAX_VTT_PREVIEW_CARDS}) & CTA (${expectedCtaHref}) verifiziert`);
    }
  }
}

// Generische Obergrenze für alle künftigen Shop-Unterseiten (VTT <= 16 Karten · PDF 2–3 Wasserzeichen-Seiten & 0 öffentliche .pdf-Dateien)
for (const [relPage, { html: pHtml, activeHtml: pActive }] of parsedPages.entries()) {
  if (!relPage.startsWith('shop/') || relPage === 'shop/index.html') continue;
  const vttCount = [...pActive.matchAll(/\bdata-pack-demo-card\b/g)].length;
  const pdfCount = [...pActive.matchAll(/\bdata-pdf-sample-card\b/g)].length;
  if (vttCount > MAX_VTT_PREVIEW_CARDS) {
    fail(`${relPage}: Mehr als ${MAX_VTT_PREVIEW_CARDS} VTT-Vorschaukarten (${vttCount}) sind auf Shop-Unterseiten verboten`);
  }
  if (pdfCount > 0) {
    if (pdfCount < 2 || pdfCount > 3) {
      fail(`${relPage}: PDF-Buch-Unterseiten dürfen ausschließlich 2 oder 3 wasserzeichengeschützte Beispielseiten zeigen (gefunden: ${pdfCount})`);
    } else if (/(?:href|src)=["'][^"']*\.pdf(?:[?#][^"']*)?["']/i.test(pActive)) {
      fail(`${relPage}: Öffentlicher Direktlink auf eine .pdf-Datei gefunden — es dürfen nur 2–3 wasserzeichengeschützte Bildauszüge gezeigt werden!`);
    } else if (!pHtml.includes('class="btn-breadcrumb-back"') || !pHtml.includes('class="pack-hero-list"') || !pHtml.includes('../pack_preview.js') || !/ Wasserzeichen/i.test(pActive)) {
      fail(`${relPage}: PDF-Leseproben-Struktur (btn-breadcrumb-back, pack-hero-list, pack_preview.js oder Wasserzeichen-Hinweis) unvollständig`);
    } else {
      pass(`${relPage}: PDF-Leseprobe (${pdfCount} wasserzeichengeschützte Seiten, 0 öffentliche PDF-Dateien) verifiziert`);
    }
  }
}

if (parsedPages.has('vtt-shop/index.html')) {
  const { html: vttRedirect } = parsedPages.get('vtt-shop/index.html');
  if (!vttRedirect.includes('../shop/')) {
    fail('vtt-shop/index.html: Weiterleitung auf ../shop/ fehlt');
  } else {
    pass('vtt-shop/index.html: Saubere Weiterleitung auf ../shop/ aktiv');
  }
}

// Treuebonus (/treuebonus/) — Patreon + Supporter-Liste + Exklusives Patreon-LP-Modell (1 € = 1 LP ohne Jahresbonus, 0 LP für Shop-Käufe)
if (parsedPages.has('treuebonus/index.html')) {
  const { html: tbHtml, activeHtml: tbActive } = parsedPages.get('treuebonus/index.html');
  if (!tbHtml.includes('id="loyalty-simulator"') || !tbHtml.includes('id="sim-tier-select"') || !tbHtml.includes('id="sim-months-range"')) {
    fail('treuebonus/index.html: Interaktiver Patreon-LP-Simulator (#loyalty-simulator / #sim-tier-select / #sim-months-range) fehlt');
  } else if (tbHtml.includes('id="sim-direct-select"') || tbHtml.includes('id="sim-direct-lp"')) {
    fail('treuebonus/index.html: Veraltete Direktkauf-/Shop-LP-Auswahl (#sim-direct-select / #sim-direct-lp) noch vorhanden — LP gibt es exklusiv über Patreon!');
  } else if (tbHtml.includes('id="sim-onetime-select"') || tbHtml.includes('id="sim-onetime-lp"')) {
    fail('treuebonus/index.html: Entfernte Einmal-Support-Auswahl (#sim-onetime-select / #sim-onetime-lp) noch im LP-Simulator vorhanden');
  } else if (!tbHtml.includes('id="patreon"') || !tbHtml.includes('patreon.com/baalphemor') || !/\+2\s*%/.test(tbActive) || !/\+5\s*%/.test(tbActive) || !/\+8\s*%/.test(tbActive) || !/7-Tage-Schmiedepass/.test(tbActive) || !/30-Tage-Schmiedepass/.test(tbActive) || !/60-Tage-Schmiedepass/.test(tbActive) || !/\+4\s*%/.test(tbActive) || !/\+10\s*%/.test(tbActive) || !/\+16\s*%/.test(tbActive)) {
    fail('treuebonus/index.html: Eingebundener Patreon-Bereich (#patreon inkl. Schmiedepass 7/30/60 Tage sowie +2/+5/+8 % & doppeltes +4/+10/+16 % Neuheiten-Cashback) unvollständig');
  } else if (!tbHtml.includes('Ewige Garde') || !tbHtml.includes('Ordensmeister')) {
    fail('treuebonus/index.html: 8-Stufen-Ordensrang-Tafel unvollständig');
  } else if (!tbHtml.includes('id="supporter-liste"') || !['272 LP', '68 LP', '60 LP', '56 LP', '45 LP', '11 LP'].every((lp) => tbHtml.includes(lp))) {
    fail('treuebonus/index.html: Öffentliche Supporter-Liste (#supporter-liste inkl. bestehender LP-Einträge) fehlt');
  } else if (
    ([...tbActive.matchAll(/class="supporter-tier-bonus"/g)].length !== 6) ||
    !['id="treue-lp10-lagerfeuer"', 'id="treue-lp50-untoter-riese"', 'id="treue-lp100-boss-drache"'].every((idAttr) => tbActive.includes(idAttr)) ||
    !['href="#treue-lp10-lagerfeuer"', 'href="#treue-lp50-untoter-riese"', 'href="#treue-lp100-boss-drache"'].every((hrefAttr) => tbActive.includes(hrefAttr))
  ) {
    fail('treuebonus/index.html: Supporter-Liste muss in allen 6 LP-Stufen den jeweiligen Treue-Bonus (.supporter-tier-bonus) samt Direktlink auf #treue-lp10-lagerfeuer, #treue-lp50-untoter-riese & #treue-lp100-boss-drache ausweisen');
  } else {
    pass('treuebonus/index.html: Patreon-Einbindung (+2/5/8 % Cashback), öffentliche Supporter-Liste (#supporter-liste inkl. verlinkter LP-Treue-Assets), exklusive Patreon-LP-Zählung (0 LP für Shop-Käufe) & 8 Ordensränge verifiziert');
  }
  if (/Hausrabatt|LP-Booster|Zusatz-Booster|gegen freie Patreon-LP/i.test(tbActive)) {
    fail('treuebonus/index.html: Entfernte Rabatt-/Booster-Zusagen noch im aktiven HTML enthalten');
  }
}

if (parsedPages.has('schatzkammer/index.html')) {
  const { html: skRedirect } = parsedPages.get('schatzkammer/index.html');
  if (!skRedirect.includes('../treuebonus/')) {
    fail('schatzkammer/index.html: Weiterleitung auf ../treuebonus/ fehlt');
  } else {
    pass('schatzkammer/index.html: Saubere Weiterleitung auf ../treuebonus/ aktiv');
  }
}

if (parsedPages.has('supporter-liste/index.html')) {
  const { html: slRedirect } = parsedPages.get('supporter-liste/index.html');
  if (!slRedirect.includes('../treuebonus/#supporter-liste')) {
    fail('supporter-liste/index.html: Weiterleitung auf ../treuebonus/#supporter-liste fehlt');
  } else {
    pass('supporter-liste/index.html: Saubere Weiterleitung auf ../treuebonus/#supporter-liste aktiv');
  }
}

const STALE_SHOP_LP_RE = /1\s*€\s*=\s*1\s*LP\s*·\s*Patreon\s*·\s*Shop|Patreon\s*·\s*Shop\s*·\s*Kickstarter|Ein\s+gemeinsames\s+Treuekonto|Wunschname\s+für\s+die\s+Supporter-Liste|gemeinsame[ns]\s+Konto\s+mit\s+Shop|shared\s+across\s+Patreon,\s*Shop|gemeinsam\s+mit\s+Direktkäufen|Auch\s+Direktkäufe\s+hier\s+auf[^<]{0,120}als\s+LP|Jeder\s+Euro\s+aus\s+Patreon,\s*Direktkäufen/i;
for (const [relPage, { activeHtml: pActive }] of parsedPages.entries()) {
  if (/Hausrabatt|LP-Booster|gegen freie Patreon-LP/i.test(pActive)) {
    fail(`${relPage}: Veraltete Hausrabatt- oder LP-Booster-Zusage gefunden (LP-System ist aktuell reine Rangliste & Treue-Freischaltung)`);
  }
  if (/60-Tage-Schmiedekammer|Patreon-Schmiedekammer|60-day\s+Forge\s+Vault/i.test(pActive)) {
    fail(`${relPage}: Veraltete "Schmiedekammer" gefunden (Pflicht: gestaffelter Stichtags-Schmiedepass 7 / 30 / 60 Tage zentral auf baalphemor-gaming.de)`);
  }
  const pVisible = parsedPages.get(relPage)?.visibleText || '';
  if (/`[^`]{1,80}`/.test(pVisible)) {
    fail(`${relPage}: Rohe Markdown-Backticks im sichtbaren HTML-Text gefunden (Pflicht: <code>...</code> verwenden)`);
  }
  if (/Einmal-Support|patreon\.com\/c\/baalphemor\/shop/i.test(pActive)) {
    fail(`${relPage}: Entfernter Patreon-Einmal-Support oder toter Link auf patreon.com/c/baalphemor/shop gefunden`);
  }
  if (STALE_SHOP_LP_RE.test(pActive)) {
    fail(`${relPage}: Veraltete Zusage für Loyalitätspunkte (LP) auf Shop-Direktkäufe gefunden — nur Patreons verdienen LP!`);
  }
}

// Stillgelegte 2W12-Regelseite (/regeln/ -> Weiterleitung auf ../auritan/, 0 Menü-/Seiten-Links auf regeln/)
if (parsedPages.has('regeln/index.html')) {
  const { html: regRedir } = parsedPages.get('regeln/index.html');
  if (!regRedir.includes('../auritan/')) {
    fail('regeln/index.html: Weiterleitung auf ../auritan/ fehlt');
  } else {
    pass('regeln/index.html: Stillgelegte 2W12-Regelseite leitet sauber auf ../auritan/ weiter');
  }
}

for (const [relPage, { activeHtml: pActive }] of parsedPages.entries()) {
  if (relPage === 'regeln/index.html') continue;
  if (/(?:href=["'][^"']*regeln\/|2W12\s*&(?:amp;)?\s*Regeln|2W12-Würfel-App|2W12-App)/i.test(pActive)) {
    fail(`${relPage}: Veralteter Link oder Menüpunkt auf die herausgenommene 2W12-Regelseite gefunden`);
  }
}

// Festgeschriebenes oberes Hauptmenü über alle Inhalts-Unterseiten (identische Reihenfolge & Benennung)
const EXPECTED_TOP_NAV = [
  'Übersicht',
  'Shop',
  'VTT-Schmiede',
  'Hörspiele',
  'Treuebonus',
  'PC-Spiel',
  'BAALPHEMOR.DE'
];
const PAGES_WITH_GLOBAL_NAV = [
  'index.html',
  'links/index.html',
  'shop/index.html',
  'shop/soldaten-stadtwache-testpaket-4x4/index.html',
  'shop/die-hogrur-vtt-paket/index.html',
  'shop/die-hogrur-5e-quellenheft/index.html',
  'shop/klassische-zauber-paket-1/index.html',
  'shop/klassische-angriffe-paket-1/index.html',
  'shop/kampfmanoever-spezialeffekte-paket-1/index.html',
  'shop/nordland-barbaren-riese-3x3/index.html',
  'shop/uhrwerk-gravit-flugschiff/index.html',
  'treuebonus/index.html',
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
  'hoerbuecher/rsa/aventurien-what-if/index.html',
  'hoerbuecher/warcraft/index.html',
  'hoerbuecher/warcraft/die-fuenf-vom-handelsweg/index.html',
  'hoerbuecher/warcraft/wendepunkte-und-einzelschicksale/index.html'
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
  pass(`Festgeschriebenes oberes Menü (${EXPECTED_TOP_NAV.join(' · ')}) auf allen ${PAGES_WITH_GLOBAL_NAV.length} Seiten identisch verifiziert`);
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

if (parsedPages.has('vtt-schmiede/index.html')) {
  const { html: schHtml } = parsedPages.get('vtt-schmiede/index.html');
  for (const reqToken of [
    'id="vtt-inquiry-form"',
    'id="modal-vault"',
    'id="order-mode-bar"',
    'id="coin-voucher-strip"',
    'paket-einheiten-und-zauber.html',
    'paket-karten-und-schauplaetze.html',
    'id="story-und-audio"',
    'id="token-voiceline-showcase"',
    'VOICELINE_AUDIO_CUSTOM',
    'id="inq-voiceline-brief-hint"',
    'kostenlosen Vorgespräch',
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
      fail(`vtt-schmiede/index.html: Pflicht-Element der neuen VTT-Schmiede "${reqToken}" fehlt`);
    }
  }
  const i18nRaw = fs.existsSync(path.join(ROOT, 'vtt-schmiede/i18n_and_nav.js'))
    ? fs.readFileSync(path.join(ROOT, 'vtt-schmiede/i18n_and_nav.js'), 'utf8')
    : '';
  const vaultUiRaw = fs.existsSync(path.join(ROOT, 'vtt-schmiede/vault_ui.js'))
    ? fs.readFileSync(path.join(ROOT, 'vtt-schmiede/vault_ui.js'), 'utf8')
    : '';
  const schatzRaw = parsedPages.has('treuebonus/index.html') ? parsedPages.get('treuebonus/index.html').html : '';
  const agbRaw = parsedPages.has('vtt-schmiede/agb.html') ? parsedPages.get('vtt-schmiede/agb.html').html : '';
  const phRe = /bald freigeschaltet|unlocked soon|baldiger Benefit|upcoming benefit/i;
  if (phRe.test(schHtml) || phRe.test(i18nRaw) || phRe.test(vaultUiRaw) || phRe.test(schatzRaw)) {
    fail('vtt-schmiede / treuebonus: Unfertiger Patreon-Platzhalter ("bald freigeschaltet" / "baldiger Benefit") gefunden');
  }
  if (/annual bonus|Jahresbonus|\+12\s*(?:Bonus-)?LP/i.test(i18nRaw)) {
    fail('vtt-schmiede/i18n_and_nav.js: Gestrichener Jahresbonus noch in Übersetzung enthalten');
  }
  if (STALE_SHOP_LP_RE.test(i18nRaw)) {
    fail('vtt-schmiede/i18n_and_nav.js: Veraltete Shop-LP-Zusage noch in EN-Übersetzung enthalten');
  }
  if (/60-Tage-Schmiedekammer|60-day\s+Forge\s+Vault/i.test(i18nRaw) || /60-Tage-Schmiedekammer|60-day\s+Forge\s+Vault/i.test(vaultUiRaw)) {
    fail('vtt-schmiede/i18n_and_nav.js oder vault_ui.js: Veralteter Begriff "60-Tage-Schmiedekammer / 60-day Forge Vault" noch enthalten (Pflicht: Schmiedepass / Forge Pass 7/30/60 Tage)');
  }
  if (!i18nRaw.includes('7-day Forge Pass') || !i18nRaw.includes('30-day Forge Pass') || !i18nRaw.includes('60-day Forge Pass')) {
    fail('vtt-schmiede/i18n_and_nav.js: EN-Parität für 7-day / 30-day / 60-day Forge Pass fehlt');
  }
  if (!agbRaw.includes('12,00 € / Monat') || !agbRaw.includes('ab <code>10,00 €</code>') || !agbRaw.includes('2.625 Schmiedemünzen') || !agbRaw.includes('5.500 Schmiedemünzen') || !agbRaw.includes('11.200 Schmiedemünzen')) {
    fail('vtt-schmiede/agb.html: 12-EUR-Patreon-Stufe (§ 7) oder Bonus-Schmiedemünzen-Staffel ab 10/25/50/100 EUR (2.625 / 5.500 / 11.200 M., § 3 Abs. 3) fehlt');
  }
  if (!agbRaw.includes('Fassung: v2.8') || !agbRaw.includes('7 Kalendertage') || !agbRaw.includes('30 Kalendertage') || !agbRaw.includes('60 Kalendertage') || !agbRaw.includes('+16 %')) {
    fail('vtt-schmiede/agb.html: Fassung v2.8 mit Stichtags-Schmiedepass (7 / 30 / 60 Kalendertage) oder stufengebundenem doppeltem Cashback (+4 % / +10 % / +16 %) fehlt');
  }
  const certRaw = parsedPages.has('vtt-schmiede/schmiedebrief_gutschein_vorlage.html')
    ? parsedPages.get('vtt-schmiede/schmiedebrief_gutschein_vorlage.html').html
    : '';
  if (!vaultUiRaw.includes('calcCoinsForEur') || !certRaw.includes('calcCoins')) {
    fail('vtt-schmiede/vault_ui.js oder schmiedebrief_gutschein_vorlage.html: Bonus-Schmiedemünzen-Berechnung (calcCoinsForEur / calcCoins) fehlt');
  }
  if (/ab Ende Januar/i.test(agbRaw) || /ab Ende Januar/i.test(certRaw) || /ab Ende Januar/i.test(schHtml)) {
    fail('vtt-schmiede: Veraltete Einlösesperre "ab Ende Januar" gefunden (Anfragen müssen sofort möglich sein)');
  }
  if (!certRaw.includes('id="inp-eur"') || !certRaw.includes('chk-handwrite-quote') || !schHtml.includes('id="gift-eur-input"')) {
    fail('vtt-schmiede: Einheitlicher Schmiedebrief ab 10 EUR (inp-eur / gift-eur-input) oder persönliche Widmungs-Option fehlt');
  }
  const sc2JsonPath = path.join(ROOT, 'vtt-schmiede/assets/showcase2_lager/lagersituation_foundry_v12_scene.json');
  if (fs.existsSync(sc2JsonPath)) {
    const sc2Obj = JSON.parse(fs.readFileSync(sc2JsonPath, 'utf8'));
    if (sc2Obj?.grid?.size !== 140 || sc2Obj?.width !== 3360 || sc2Obj?.height !== 2240) {
      fail(`Showcase 02 Foundry scene.json: Raster/Auflösung muss 140 px (3360x2240 UHD) sein, ist ${sc2Obj?.grid?.size} px (${sc2Obj?.width}x${sc2Obj?.height})`);
    }
    if (!String(sc2Obj?.background?.src || '').startsWith('modules/baalphemor-vtt-schmiede-demo/')) {
      fail(`Showcase 02 Foundry scene.json: background.src ("${sc2Obj?.background?.src}") ist kein gültiger Foundry-Modulpfad (modules/baalphemor-vtt-schmiede-demo/...)`);
    }
  }
  const sc3MacroPath = path.join(ROOT, 'vtt-schmiede/assets/showcase3_oktart/baalphemor_oktart_phase_switcher_v12.js');
  if (fs.existsSync(sc3MacroPath)) {
    const sc3MacroRaw = fs.readFileSync(sc3MacroPath, 'utf8');
    if (/Phase4_Frayed\.webp/i.test(sc3MacroRaw)) {
      fail('Showcase 03 Core-Makro: Verweist noch auf nicht enthaltene 4-Phasen-Entwurfsdateien (Phase4_Frayed.webp) statt auf den 3-Phasen-Showcase');
    }
  }
  pass('vtt-schmiede/index.html: Neue VTT-Schmiede (Showcases, 140px-Foundry-Demo-ZIP, 3-Phasen-Core-Makro, Gast-/Konto-Checkout & Münz-Gutscheine) verifiziert');
}

if (parsedPages.has('vtt-schmiede/rechner.html')) {
  const { html: rechHtml } = parsedPages.get('vtt-schmiede/rechner.html');
  if (!rechHtml.includes('#tarife-und-patreon')) {
    fail('vtt-schmiede/rechner.html: Weiterleitung auf ./index.html#tarife-und-patreon fehlt');
  } else {
    pass('vtt-schmiede/rechner.html: Weiterleitung auf neue Festpreis- & Münz-Übersicht aktiv');
  }
}

if (parsedPages.has('schmiede/index.html')) {
  const { html: schRedirect } = parsedPages.get('schmiede/index.html');
  if (!schRedirect.includes('../vtt-schmiede/')) {
    fail('schmiede/index.html: Weiterleitung auf ../vtt-schmiede/ fehlt');
  } else {
    pass('schmiede/index.html: Saubere Weiterleitung auf ../vtt-schmiede/ aktiv');
  }
}

// 5. Hörbücher, Themen-Filter & 2-Zonen-Markenrechts-Quarantäne
if (parsedPages.has('hoerbuecher/index.html')) {
  const { html: hbHub } = parsedPages.get('hoerbuecher/index.html');
  if (!hbHub.includes('Ulisses') || !hbHub.includes('Blizzard Entertainment') || !/eigene|eigenständig/i.test(hbHub)) {
    fail('hoerbuecher/index.html: Es müssen alle 3 Marken-Disclaimer (Auritan eigene Welt, Ulisses/DSA, Blizzard/WoW) vorhanden sein');
  } else {
    pass('hoerbuecher/index.html: Alle 3 Hörbuch-Marken & Rechts-Disclaimer vollständig vorhanden');
  }
}

// Zone A: Auritan Hörspiele — Spoilerfreie Reihen-Verzeichnisse analog RSA & Warcraft (Einträge erst bei Release!)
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
    fail(`${aurRel}: Unveröffentlichter Auritan-Hörspiel-Spoiler gefunden ("${hit}") — Folgen erst bei Release eintragen!`);
  } else if (AURITAN_AUDIO_PAGES.includes(aurRel)) {
    pass(`${aurRel}: Spoilerfreiheit für Auritan-Hörspiele verifiziert`);
  }
}

if (parsedPages.has('hoerbuecher/auritan/index.html')) {
  const { activeHtml: aurAudio } = parsedPages.get('hoerbuecher/auritan/index.html');
  if (!aurAudio.includes('das-gebrochene-joch/') || !aurAudio.includes('einzelchroniken-aus-balurea/')) {
    fail('hoerbuecher/auritan/index.html: Beide Reihen-Panels (das-gebrochene-joch/ & einzelchroniken-aus-balurea/) müssen verlinkt sein');
  } else if (!aurAudio.includes('../../shop/') || !aurAudio.includes('class="rsa-side-menu"') || !aurAudio.includes('yt-btn-icon')) {
    fail('hoerbuecher/auritan/index.html: Spieltisch-Brücke zu ../../shop/, rechtes Seitenmenü (rsa-side-menu) oder YouTube-Icon-Button fehlt');
  } else {
    pass('hoerbuecher/auritan/index.html: Zone A (Original-IP) als spoilerfreie 2-Reihen-Übersicht analog RSA/Warcraft verifiziert');
  }
}

// Zone B: Strikte 0%-Kommerz-Quarantäne für RSA (Ulisses) & Warcraft (Blizzard)
const RSA_FAN_PAGES = [
  'hoerbuecher/rsa/index.html',
  'hoerbuecher/rsa/die-sieben-gezeichneten/index.html',
  'hoerbuecher/rsa/einzelschicksale-und-historie/index.html',
  'hoerbuecher/rsa/dunkle-zeiten/index.html',
  'hoerbuecher/rsa/aventurien-what-if/index.html'
];

const WARCRAFT_FAN_PAGES = [
  'hoerbuecher/warcraft/index.html',
  'hoerbuecher/warcraft/die-fuenf-vom-handelsweg/index.html',
  'hoerbuecher/warcraft/wendepunkte-und-einzelschicksale/index.html'
];

for (const fanRel of [...RSA_FAN_PAGES, ...WARCRAFT_FAN_PAGES, 'azeroth-atlas/index.html']) {
  if (!parsedPages.has(fanRel)) continue;
  const { activeHtml: fanHtml } = parsedPages.get(fanRel);
  if (!fanHtml.includes('data-fan-quarantine="true"')) {
    fail(`${fanRel}: Pflicht-Attribut data-fan-quarantine="true" fehlt`);
  }
  // Globale Standort-Menüleiste oben (<header> + #mobile-drawer) läuft portalweit einheitlich;
  // Seiteninhalt (<main>) & Footer bleiben auf Fan-Seiten strikt zu 100 % frei von Shop/Patreon/Schatzkammer!
  const fanContentAndFooter = fanHtml
    .replace(/<header\b[\s\S]*?<\/header>/gi, '')
    .replace(/<div\b[^>]*\bid=["']mobile-drawer["'][^>]*>[\s\S]*?<\/nav>\s*<\/div>/gi, '');
  if (/(?:shop\/|vtt-shop\/|vtt-schmiede\/|treuebonus\/|schatzkammer\/|supporter-liste|patreon\.com|stripe|warenkorb|ko-fi)/i.test(fanContentAndFooter)) {
    fail(`${fanRel}: QUARANTÄNE-VERSTOSS — Shop-, Schmiede-, Treuebonus-, Supporter- oder Patreon-Element im Inhalt/Footer der Fan-Unterseite gefunden!`);
  } else {
    pass(`${fanRel}: Zone B (Inhalt & Footer zu 100 % frei von Shop-, Warenkorb- & Patreon-Links)`);
  }
}

for (const rsaRel of RSA_FAN_PAGES) {
  if (!parsedPages.has(rsaRel)) continue;
  const { activeHtml: rsaHtml } = parsedPages.get(rsaRel);
  if (!rsaHtml.includes('Ulisses') || !rsaHtml.includes('Das Schwarze Auge')) {
    fail(`${rsaRel}: Pflicht-Fan-Disclaimer für Ulisses / Das Schwarze Auge fehlt`);
  }
}

if (parsedPages.has('hoerbuecher/rsa/index.html')) {
  const { activeHtml: rsaHub } = parsedPages.get('hoerbuecher/rsa/index.html');
  for (const reqSub of ['die-sieben-gezeichneten/', 'einzelschicksale-und-historie/', 'dunkle-zeiten/', 'aventurien-what-if/']) {
    if (!rsaHub.includes(`href="${reqSub}"`)) {
      fail(`hoerbuecher/rsa/index.html: Kategorie-Panel-Link "${reqSub}" fehlt`);
    }
  }
  if (!rsaHub.includes('class="rsa-side-menu"') || !rsaHub.includes('id="fan-hinweis"')) {
    fail('hoerbuecher/rsa/index.html: Rechtes Seitenmenü mit Ulisses-Disclaimer (#fan-hinweis) fehlt');
  } else {
    pass('hoerbuecher/rsa/index.html: 4 Kategorie-Hauptpanels + rechtes Ulisses-Disclaimer-Seitenmenü verifiziert');
  }
}

if (parsedPages.has('hoerbuecher/rsa/aventurien-what-if/index.html')) {
  const { activeHtml: wifHtml } = parsedPages.get('hoerbuecher/rsa/aventurien-what-if/index.html');
  if (!wifHtml.includes('q3BZ1pS5NHs')) {
    fail('hoerbuecher/rsa/aventurien-what-if/index.html: Galotta What-If #01 (q3BZ1pS5NHs) fehlt');
  } else {
    pass('hoerbuecher/rsa/aventurien-what-if/index.html: What If #01 (Galotta 1002 BF, q3BZ1pS5NHs) verifiziert');
  }
}

if (parsedPages.has('hoerbuecher/rsa/die-sieben-gezeichneten/index.html')) {
  const { activeHtml: g7Html } = parsedPages.get('hoerbuecher/rsa/die-sieben-gezeichneten/index.html');
  if (!g7Html.includes('id="gezeichnete"') || !g7Html.includes('id="rohal-der-weise"') || !g7Html.includes('Falko von Steinbrücken') || !g7Html.includes('kx9CqCIyyKk')) {
    fail('hoerbuecher/rsa/die-sieben-gezeichneten/index.html: Gezeichneten-Porträts, Rohal-Sektion oder Winhall-Folge (kx9CqCIyyKk) fehlen');
  } else {
    pass('hoerbuecher/rsa/die-sieben-gezeichneten/index.html: 5 G7-Folgen (inkl. Winhall 1003 BF), 7 Zeichen-Porträts & Rohal der Weise vollständig vorhanden');
  }
}

if (parsedPages.has('hoerbuecher/rsa/einzelschicksale-und-historie/index.html')) {
  const { activeHtml: singleHtml } = parsedPages.get('hoerbuecher/rsa/einzelschicksale-und-historie/index.html');
  if (!singleHtml.includes('3oPS90-f-XQ')) {
    fail('hoerbuecher/rsa/einzelschicksale-und-historie/index.html: Belagerung von Ilsur (3oPS90-f-XQ) fehlt');
  } else {
    pass('hoerbuecher/rsa/einzelschicksale-und-historie/index.html: 3 Einzel-Hörspiele (inkl. Belagerung von Ilsur 1020 BF) vollständig vorhanden');
  }
}

const WOW_SPOILER_RE = /\b(Todesminen|Deadmines|VanCleef|Mor'ladim|Ladimore|Katrana\s+Prestor|Onyxia|Sektion\s+Graukamm|Gefährten\s+von\s+Nordhain|Teldrassil|Stratholme|Pforte\s+des\s+Zorns|Frostfeuergrat|Dunkelhain|Seenhain|Hexenmeister\s+Baalphemor)\b/i;

for (const wowRel of [...WARCRAFT_FAN_PAGES, 'hoerbuecher/index.html', 'azeroth-atlas/index.html']) {
  if (!parsedPages.has(wowRel)) continue;
  const { activeHtml: wowHtml } = parsedPages.get(wowRel);
  if (WARCRAFT_FAN_PAGES.includes(wowRel) && !wowHtml.includes('Blizzard Entertainment')) {
    fail(`${wowRel}: Pflicht-Fan-Disclaimer für Blizzard Entertainment fehlt`);
  }
  if (wowRel === 'hoerbuecher/warcraft/index.html') {
    if (!wowHtml.includes('https://www.youtube.com/@geschichten-aus-azeroth')) {
      fail(`${wowRel}: YouTube-Kanal-Link auf https://www.youtube.com/@geschichten-aus-azeroth fehlt`);
    }
    if (!wowHtml.includes('die-fuenf-vom-handelsweg/') || !wowHtml.includes('wendepunkte-und-einzelschicksale/')) {
      fail(`${wowRel}: Beide Serien-Panels (die-fuenf-vom-handelsweg/ & wendepunkte-und-einzelschicksale/) müssen verlinkt sein`);
    }
    if (wowHtml.includes('Beide Hörspiel-Reihen wählen')) {
      fail(`${wowRel}: Redundanter Sprung-Button "Beide Hörspiel-Reihen wählen" muss entfernt sein`);
    }
    if (!wowHtml.includes('Zum YouTube-Kanal') || !wowHtml.includes('yt-btn-icon') || !wowHtml.includes('class="rsa-side-menu"')) {
      fail(`${wowRel}: YouTube-Icon-Button ("Zum YouTube-Kanal") oder rechtes Blizzard-Disclaimer-Seitenmenü fehlt`);
    }
  }
  if (wowRel === 'hoerbuecher/warcraft/die-fuenf-vom-handelsweg/index.html' && (!wowHtml.includes('elwynn_etappe1_goldhain_nordhain.jpg') || !wowHtml.includes('https://youtu.be/MYzfRj7-t00') || !wowHtml.includes('https://youtu.be/S-gZl5bYGxc'))) {
    fail(`${wowRel}: Mitwachsende Relief-Karte oder veröffentlichte Folgen #01 (MYzfRj7-t00) & #02 (S-gZl5bYGxc) fehlen`);
  }
  if (wowRel === 'hoerbuecher/warcraft/wendepunkte-und-einzelschicksale/index.html' && (!wowHtml.includes('https://youtu.be/T13lRpUDdFA') || !wowHtml.includes('https://youtu.be/xjsn-hCn-oo'))) {
    fail(`${wowRel}: Veröffentlichte Einzel-Hörspiele #01 (T13lRpUDdFA) oder #02 (xjsn-hCn-oo) fehlen`);
  }
  if (WOW_SPOILER_RE.test(wowHtml)) {
    const hit = wowHtml.match(WOW_SPOILER_RE)?.[0] || '';
    fail(`${wowRel}: Unveröffentlichter Warcraft-Spoiler oder Alt-Reihenname gefunden ("${hit}")!`);
  } else if (WARCRAFT_FAN_PAGES.includes(wowRel)) {
    pass(`${wowRel}: Spoilerfreiheit, Blizzard-Disclaimer & Serienstruktur verifiziert`);
  }
}

// 6. Stilllegung des alten Spoiler-Atlas (/azeroth-atlas/ -> Weiterleitung auf spoilerfreie Etappe-1-Karte, 0 verwaiste Spoiler-JS im Webroot)
const leftoverAtlasFiles = fs.existsSync(path.join(ROOT, 'azeroth-atlas'))
  ? fs.readdirSync(path.join(ROOT, 'azeroth-atlas')).filter((n) => n !== 'index.html')
  : [];
if (leftoverAtlasFiles.length > 0) {
  fail(`azeroth-atlas/: Verwaiste Spoiler-Altdateien im öffentlichen Webroot gefunden (${leftoverAtlasFiles.join(', ')})`);
}
if (parsedPages.has('azeroth-atlas/index.html')) {
  const { html: atlasRedir } = parsedPages.get('azeroth-atlas/index.html');
  if (!atlasRedir.includes('../hoerbuecher/warcraft/die-fuenf-vom-handelsweg/#reisekarte')) {
    fail('azeroth-atlas/index.html: Weiterleitung auf ../hoerbuecher/warcraft/die-fuenf-vom-handelsweg/#reisekarte fehlt');
  } else {
    pass('azeroth-atlas/index.html: Alte Spoiler-Karte sauber auf spoilerfreie Etappe-1-Reliefkarte weitergeleitet');
  }
}

// 7. auritan.de (landingpage/) — Reine Fluff- & Weltkartenseite prüfen!
const aurLanding = checkHtmlIntegrity(AURITAN_LANDING_ROOT, 'index.html', 'auritan.de');
if (aurLanding) {
  if (aurLanding.activeHtml.includes('id="simulator"') || aurLanding.activeHtml.includes('roll-action-btn')) {
    fail('auritan.de/index.html: Alter 2W12-Würfelsimulator ist noch auf der Fluff-Seite eingebaut');
  } else if (/\b(Vanguard|Grid of Fate|Broadside|Empires|Seuchenwacht)\b/i.test(aurLanding.activeHtml)) {
    fail('auritan.de/index.html: Veralteter Spiel-Untertitel gefunden (Pflicht: nur "Auritan")');
  } else if (aurLanding.activeHtml.includes('baalphemor-gaming.de/regeln/')) {
    fail('auritan.de/index.html: Verweist noch auf die herausgenommene Seite baalphemor-gaming.de/regeln/');
  } else if (!aurLanding.activeHtml.includes('https://baalphemor-gaming.de/auritan/') || !aurLanding.activeHtml.includes('https://baalphemor-gaming.de/shop/')) {
    fail('auritan.de/index.html: Brücken-Verweise auf baalphemor-gaming.de/auritan/ oder /shop/ fehlen');
  } else {
    pass('auritan.de/index.html: Reine Fluff- & Weltkartenseite verifiziert (Brückenlinks auf /auritan/ & /shop/ aktiv)');
  }
}

// 8. Foundry VTT Hub & Manifest-Integrität (vtt/)
const vttCatalogPath = path.join(ROOT, 'vtt/catalog.json');
if (!fs.existsSync(vttCatalogPath)) {
  fail('vtt/catalog.json fehlt (VTT-Asset-Hub nicht initialisiert)');
} else {
  try {
    const rawCatalog = fs.readFileSync(vttCatalogPath, 'utf8');
    if (/drivethrurpg|moulinette|baalphemor-hogrur-5e-starter/i.test(rawCatalog)) {
      fail('vtt/catalog.json: Veraltete Verweise auf gesperrte Marktplätze oder archiviertes Gratis-Starterpaket gefunden');
    }
    const catalog = JSON.parse(rawCatalog);
    pass(`vtt/catalog.json gültig (${(catalog.packages || []).length} registrierte VTT-Pakete)`);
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
      if (!modJson.protected) {
        const expectedZipRel = `vtt/foundry/modules/${pkg.id}/releases/v${modJson.version}/${pkg.id}-v${modJson.version}.zip`;
        const fullZipPath = path.join(ROOT, expectedZipRel);
        if (!fs.existsSync(fullZipPath)) {
          fail(`Öffentliches Foundry-Release-ZIP fehlt: ${expectedZipRel}`);
        } else {
          pass(`Foundry-Modul bereit: ${pkg.id} v${modJson.version}`);
        }
      } else {
        pass(`Geschütztes Foundry-Manifest bereit: ${pkg.id} v${modJson.version} (protected=true)`);
      }
    }
  } catch (err) {
    fail(`Fehler beim Prüfen von vtt/catalog.json: ${err.message}`);
  }
}

// 9. WordPress-Brückenskript (baalphemor.de/baalphemor-gaming/) auf veraltete Anker & Untertitel prüfen
const wpSyncPath = path.join(ROOT, 'scripts/sync_baalphemor_de_gaming_subpage.py');
if (fs.existsSync(wpSyncPath)) {
  const wpSyncSrc = fs.readFileSync(wpSyncPath, 'utf8');
  if (/#(?:projekte|spielereien|ttrpg-assets)\b/.test(wpSyncSrc)) {
    fail('sync_baalphemor_de_gaming_subpage.py: Veraltete Ein-Seiten-Anker (#projekte / #spielereien / #ttrpg-assets) gefunden');
  } else if (/\b(Vanguard|Grid of Fate|Broadside|Empires|Seuchenwacht)\b/i.test(wpSyncSrc)) {
    fail('sync_baalphemor_de_gaming_subpage.py: Unzulässiger Spiel-Untertitel (Seuchenwacht/Vanguard etc.) gefunden');
  } else if (/Azeroths\s+Geschichten|Grenzchroniken|@azerothsgeschichten/i.test(wpSyncSrc)) {
    fail('sync_baalphemor_de_gaming_subpage.py: Veralteter Warcraft-Reihenname gefunden (Pflicht: Geschichten aus Azeroth)');
  } else if (/baalphemor\.de\/supporter-liste/i.test(wpSyncSrc)) {
    fail('sync_baalphemor_de_gaming_subpage.py: Veralteter Supporter-Link auf baalphemor.de gefunden (Pflicht: baalphemor-gaming.de/treuebonus/#supporter-liste)');
  } else if (/schatzkammer|Starter-Token-Set|Gratis-Starter-Tokens|\.STL\b/i.test(wpSyncSrc)) {
    fail('sync_baalphemor_de_gaming_subpage.py: Veralteter Schatzkammer-, Gratis-Starter-Set- oder .STL-Verweis gefunden (Pflicht: /treuebonus/ & 1-Token-Demo)');
  } else if (/2D(?:-|\s)*&(?:amp;)?\s*3D|28\s*mm|LockGrid|Steckgebäude/i.test(wpSyncSrc)) {
    fail('sync_baalphemor_de_gaming_subpage.py: Veraltete 2D/3D-Shop- oder 28mm-STL-Bezeichnung gefunden');
  } else {
    pass('sync_baalphemor_de_gaming_subpage.py: Dachmarken-Brücke (Routen, Auritan-Kanon & Geschichten aus Azeroth) verifiziert');
  }
}

if (errors > 0) {
  console.error(`\n🛑 Portal-Linter fehlgeschlagen mit ${errors} Fehler(n).`);
  process.exit(1);
}
console.log('\n🟢 Alle 0-Token Pre-Flight-Prüfungen für baalphemor-gaming.de & auritan.de bestanden (Exit Code 0).');
