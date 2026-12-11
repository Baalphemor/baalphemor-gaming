# SPEC: BAALPHEMOR GAMING — Visueller Zentral-Hub, Shop, VTT-Schmiede, Schatzkammer & Hörspiel-Kosmos (`baalphemor-gaming.de` & `auritan.de`)

> **Stand:** 11.12.2026 (`?v=20261211_shop4`) | **Sprache:** Deutsch & Englisch (`BAALPHEMOR GAMING`)  
> **Ziel-Pfade:** `H:\Auritan\Auritan\marketing\baalphemor-gaming\` (`https://baalphemor-gaming.de`) & `H:\Auritan\Auritan\marketing\landingpage\` (`https://auritan.de`)

---

## 1. Zielbild & Visuelle Hub-Architektur („Bild schlägt Text“)

1. **Visueller 5-Panel-Hub & festgeschriebenes oberes Hauptmenü (`baalphemor-gaming.de`):**
   - Portalweit identische 7er-Hauptnavigation (`1560 px`): **`Übersicht · Shop · VTT-Schmiede · Hörspiele · Schatzkammer · PC-Spiel · BAALPHEMOR.DE`**.
   - Jedes der Haupt-Panels auf `index.html` trägt ein kontrastreiches `16:9`-Schlüsselmotiv (`assets/hub/tile_*.jpg`) ohne eingebrannte Text-Artefakte + Format-Badges + maximal 1 prägnante Unterzeile (`< 3.500` Zeichen Gesamttext in `<main>`):
     1. **Tor 1 — Tabletop- & VTT-Shop (`/shop/`):** Breiter `16:9`-Shop (`1560 px`) mit ruhigem linkem Kategorie-Seitenmenü (`.portal-side-list`: `Alle Kategorien`, `VTT-Assets`, `5E-Module`), Direktkauf & Schmiedemünzen-Einlösung im eigenen Portal-Tresor, gegenseitigem **`18,99 €` Kombi-Bundle**, separater `1-Token`-Technik-Demo sowie gebündeltem Sammelbereich für externe Shops (Standardpreis) & Patreon-Boni (`+2 % / +5 % / +8 %` Münz-Cashback exklusiv im Portal). *(Alte URL `/vtt-shop/` leitet nahtlos auf `/shop/` weiter).*
     2. **Tor 2 — Gilden-Schatzkammer & Unterstützer-Rangliste (`/schatzkammer/`):** Gemeinsames Treuekonto (`1 € = 1 LP` ohne Jahresbonus über Patreon `1/4/7/12 €`, Direktkäufe im Portal & Kickstarter) & 8 Ordensränge (`100 LP` = 1. Ehrenstufe, DSGVO-Opt-In).
     3. **Tor 3 — Hörbücher & Hörspiele (`/hoerbuecher/`):** 3 klar getrennte, spoilerfreie Welten (*Auritan*, *RSA – Rohals Schwarzes Auge*, *Geschichten aus Azeroth – WoW*) mit bebilderten Reihen-Panels, chronologischen Unterseiten (Einträge erst ab Release) & strenger **2-Zonen-Markenrechts-Quarantäne**.
     4. **Tor 4 — PC-Spiel & VTT-Schmiede (`/auritan/`, `/vtt-schmiede/`):** Offizielle Vorstellung von **Auritan** (ohne Untertitel; frühere Seite `/regeln/` ist stillgelegt und leitet auf `/auritan/` weiter) sowie die **VTT-Schmiede** unter `/vtt-schmiede/` mit linkem Sticky-Seitenmenü (`#vtt-side-nav` in `.vtt-workspace-shell`), 3 Live-Showcases, Festpreistabelle und Baukasten-Unterseiten.
2. **Klare Zwei-Domains-Rollenverteilung (`auritan.de` ➔ `baalphemor-gaming.de`):**
   - **`auritan.de` = 100 % Fluff, Lore & Interaktiver Weltatlas von Balurea:** Werbe- und warenkorbfrei (Avesmaps-Reliefkarten von *Balurea* & *Kappland*, Regionen, Völker & Schauplätze ohne geheimes Meisterwissen). Dezente Brückenboxen verweisen für das Spiel und VTT-/5E-Tisch-Assets gezielt auf `baalphemor-gaming.de/auritan/` und `baalphemor-gaming.de/shop/`.
3. **Shop-Zahlungsarchitektur (Vorbereitung Etappe 2/3):**
   - Eigener Cloudflare-Tresor (`Workers + D1 + R2`) + **Stripe Managed Payments (Merchant of Record)** für Echtgeld-Käufe ab `7,99 €` (`1` Sammelbeleg/Monat in FastBill, `0` UK-VAT/EU-OSS-Einzelmeldungen), flankiert von `Itch.io` & `Fantasy Grounds Forge` als Zweit-Bezugswegen sowie gebührenfreier `0 €`-LP-Einlösung für Kleinteile.

---

## 2. Verbindliche Qualitäts- & Compliance-Gates (`scripts/portal_lint.mjs`)

1. **JS-Syntax & Link-/Anker-/Bild-Integrität:** `node --check` für alle Skripte; alle lokalen Links, Bilder und `#hash`-Anker auf `baalphemor-gaming.de` UND `auritan.de` müssen existieren (`0` nackte `href="#"`, `0` Verweise auf die geschlossene Domain `miniaturen-schmiede.de`).
2. **Markenkanon & Untertitel-Sperre:** Kanonisch **`BAALPHEMOR`**, **`BAALPHEMOR GAMING`**, **`VTT-Schmiede`**, **`Foundry VTT`**. Auf `index.html`, `auritan/index.html` und `auritan.de` erscheint das Hauptspiel strikt als **`Auritan`** ohne Untertitel (*kein* „Vanguard“, „Grid of Fate“, „Broadside“, „Empires“ oder „Seuchenwacht“). Kein veralteter Pfad `loyalitaet/`.
3. **2-Zonen-Markenrechts-Quarantäne für Fan-Hörspiele (`data-fan-quarantine="true"`):**
   - **Zone A (`/hoerbuecher/auritan/`):** 100 % eigene IP — Kapitel dürfen direkt auf passende 2D/3D-Schauplätze in `/shop/` verlinken.
   - **Zone B (`/hoerbuecher/rsa/`, `/hoerbuecher/warcraft/`, `/azeroth-atlas/`):** Strikter `0 %-Kommerz-Modus` — weder Header noch Seiteninhalt noch Footer dürfen auf `shop/`, `vtt-shop/`, `schatzkammer/`, `supporter-liste`, `patreon`, `stripe` oder `warenkorb` verweisen; offizielle Ulisses- bzw. Blizzard-Fan-Disclaimer sind Pflicht.

---

## Handoff

- **Umgesetzt am 10.12.2026 (`?v=20261210_shop2` — Breiter `16:9`-Shop, Portal-Tresor-Checkout, `1-Token`-Demo & `2 % / 5 % / 8 %` Patreon-Cashback exklusiv im Portal):**
  1. **Breites `16:9`-Layout (`1560 px`) + große Kategorie-Tabs + `0` Doppel-Links (`shop/index.html`, `shop/shop_vault.js`, `style.css`):** Gelben Hero-Button `Kategorien öffnen` und sämtliche doppelten `Patreon`-/ `Itch.io`-/ `FG Forge`-Buttons an den Produktkarten entfernt; stattdessen große Kategorie-Tabs (`Alle Kategorien`, `VTT-Assets`, `5E-Module`), Direktkauf & Schmiedemünzen-Einlösung im eigenen Portal-Tresor (`14,99 €` VTT / `8,99 €` 5E-PDF / `18,99 €` Kombi-Bundle) sowie ein einziger Sammelbereich (`#plattformen-und-patreon`) unten.
  2. **Archivierung alter Gratis-Starter & `1-Token`-Technik-Demo:** Mehrteilige Gratis-Starter (`Foundry`, `Owlbear`, `FGU`) verlustfrei nach `H:\Auritan\Baalphemor_Gaming\_archiv_hogrur_starter_20261210\` verschoben, `Gratis-Proben`-Badge von `index.html` entfernt und auf `/shop/` nur noch 1 einzelnes Hogrur-Demo-Token (`#einzel-token-demo`) bereitgestellt.
  3. **Patreon-Cashback-Staffel (`4 € = +2 % · 7 € = +5 % · 12 € = +8 %`, exklusiv auf `baalphemor-gaming.de`):** Über `cloudflare-vault-worker`, `shop/`, `vtt-schmiede/` (DE/EN), `schatzkammer/` und `agb.html` (§ 3 & § 7) vereinheitlicht.

- **Umgesetzt am 10.12.2026 (`?v=20261210_rsa1` — Warcraft-Button-/Disclaimer-Abgleich & 3-Kategorien-Umbau für `Rohals Schwarzes Auge`):**
  1. **`/hoerbuecher/warcraft/` auf gleiches Seitenleisten-Raster wie RSA gezogen:** Sprung-Button `Beide Hörspiel-Reihen wählen` entfernt, `← Zur Hörbücher-Übersicht` nach ganz links gestellt, `Zum YouTube-Kanal` mit YouTube-SVG-Icon versehen und den Blizzard-Fan-Disclaimer rechts in `.rsa-side-menu` neben die beiden Serien-Panels gesetzt.
  2. **`/hoerbuecher/rsa/` in 3 bebilderte Hauptpanels mit eigenen Unterseiten gegliedert:** **`Die Sieben Gezeichneten`** (`/hoerbuecher/rsa/die-sieben-gezeichneten/`, 4 Folgen `1006–1020 BF` + 7 Zeichen-Porträts & Rohal der Weise), **`Einzelschicksale & Historische Begebenheiten`** (`/hoerbuecher/rsa/einzelschicksale-und-historie/`, 2 Folgen `1012–1019 BF`) und **`Geschichten aus den Dunklen Zeiten`** (`/hoerbuecher/rsa/dunkle-zeiten/`, 1 Folge `384 v. BF`), jeweils streng in Zone-B-Quarantäne (`0 % Kommerz`) und in `scripts/portal_lint.mjs` abgesichert.

- **Umgesetzt am 10.12.2026 (`?v=20261210_wow1` — Entspoilerung `/hoerbuecher/warcraft/`, 2 Serien-Unterseiten, Etappe-1-Reliefkarte & Premiere-Automation):**
  1. **2 klare Bild-Panels mit eigenen chronologischen Unterseiten (`hoerbuecher/warcraft/`):** Alle 14 Vorab-/Spoiler-Folgen und die 4-Bände-Vorschau entfernt; stattdessen führen zwei gemäldeillustrierte Panels auf **`/hoerbuecher/warcraft/die-fuenf-vom-handelsweg/`** (chronologische Liste mit Folge 1 *In Endabnahme*, die 5 Gefährten & mitwachsende Relief-Karte `elwynn_etappe1_goldhain_nordhain.jpg` im Stil der Auritan-Kappland-Karte) sowie **`/hoerbuecher/warcraft/wendepunkte-und-einzelschicksale/`** (Live-Folge #01 *Als Medivh zu Thrall kam* `youtu.be/T13lRpUDdFA`).
  2. **Alte Spoiler-Karte `/azeroth-atlas/` stillgelegt + Premiere-Verknüpfung (`scripts/link_warcraft_premiere.py`):** `/azeroth-atlas/` leitet ohne Spoiler auf `#reisekarte` weiter; `script.js` schaltet `[data-premiere-card]` zum Startzeitpunkt automatisch im Browser von *Premiere* auf *Live auf YouTube* um; `portal_lint.mjs` blockiert künftige Spoiler-Rückfälle deterministisch.

- **Umgesetzt am 10.12.2026 (`?v=20261210_shop1` — Umbau `/shop/` auf 2 ruhige Kategorien `VTT-Assets` & `5E-Module` + 3D-STL-Altlasten-Bereinigung):**
  1. **2 klare Kategorien statt 18-Button-Filterwand (`shop/index.html`):** Einführung der beiden Kategorien **`VTT-Assets`** (Die Hogrur animierte `2×2`-Tokens & Multi-VTT-Paket `v1.3.0` inkl. bewegter Loop-Vorschau und kompakt angedocktem `0,00 €`-Gratis-Starterstreifen) und **`5E-Module`** (*Die Hogrur 5E-Quellenheft* Dual-PDF `DE/EN/FR/ES`), jeweils mit weißer Überschrift samt Kicker oben über dem Bild, ruhigen Eisenrahmen und gegenseitigem Verweis auf das **`18,99 USD` Kombi-Bundle** (~20 % Preisnachlass auf `baalphemor.itch.io/the-hogrur-5e`).
  2. **Portalweite Bereinigung alter `2D- & 3D-Shop`- / `28mm .STL`-Bezeichnungen:** Menüs auf schlicht `Shop` (Desktop) bzw. `Tabletop- & VTT-Shop` (Mobil/Footer) vereinheitlicht, alle `28mm LockGrid .STL`- / `Steckgebäude`-Versprechen auf `baalphemor-gaming.de`, `auritan.de` und `sync_baalphemor_de_gaming_subpage.py` sowie veraltete `DriveThruRPG`/`Moulinette`-Einträge in `vtt/catalog.json` entfernt und als Sperrregel in `scripts/portal_lint.mjs` verankert.

- **Umgesetzt am 10.12.2026 (`?v=20261210_sl1` — Umzug der öffentlichen Supporter-Liste von `baalphemor.de` nach `baalphemor-gaming.de/schatzkammer/`):**
  1. **Öffentliche LP-Ehrentafel direkt in `/schatzkammer/#supporter-liste`:** Alle bestehenden Unterstützer-Einträge (`272 / 68 / 60 / 56 / 45 / 11 LP`) als eigenständige Sektion `#supporter-liste` direkt unter dem Hero von `schatzkammer/index.html` eingebettet (inkl. Alias-Weiterleitung `/supporter-liste/` -> `../schatzkammer/#supporter-liste`).
  2. **100 % Bereinigung alter `baalphemor.de/supporter-liste/`-Verweise:** Alle Verweise in `baalphemor-gaming.de`, `auritan.de` (`../landingpage/`) und den `baalphemor.de`-Brückenseiten (`ID 9219` Redirect, `ID 9248`, `ID 9284`, `ID 427`) auf `baalphemor-gaming.de/schatzkammer/#supporter-liste` umgestellt, doppelte Mobile-Menü-Links entfernt und als harte Sperrregel in `scripts/portal_lint.mjs` abgesichert.

- **Umgesetzt am 08.12.2026 (`?v=20261208_lp2` — Shop-Konsolidierung, Wegfall `+12` Jahresbonus & Vereinigung von Patreon-, Shop- & Kickstarter-LP):**
  1. **`+12 Bonus-LP / Jahr` entfernt:** Über alle Portalseiten (`index.html`, `schatzkammer/index.html`, `shop/index.html`, `vtt-schmiede/index.html`, `vtt-schmiede/i18n_and_nav.js`, `vtt-schmiede/agb.html`, `script.js?v=20261208_lp2` & `scripts/sync_baalphemor_de_supporter_liste.py`) auf reine `1 € = 1 LP`-Zählung ohne Jahresbonus umgestellt.
  2. **Gemeinsames 3-Quellen-Treuekonto (Patreon + Direktkäufe + Kickstarter):** Live-Rechner (`#sim-direct-select`) und Schatzkammer-Tabellen bündeln Patreon-Monats-/Einmal-Support, Direktkäufe auf `baalphemor-gaming.de` und Kickstarter-Pledges auf demselben `Lifetime-LP`-Konto (inkl. Vorschau auf kosmetische Hör- & Abenteuerbuch-Extras wie Bonus-Würfelfarben ab `12 LP`).
  3. **Aktive Vertriebskanäle geschärft:** Aktive Kanäle sind ausschließlich `baalphemor-gaming.de`, `Patreon`, `Kickstarter`, `Itch.io` und `Fantasy Grounds Forge` (letzter `DriveThruRPG`-Link aus `vtt-shop/index.html` entfernt; Sperrregel für ausgeklinkte 3D-/Gumroad-/KI-Verbots-Portale in `scripts/portal_lint.mjs` aktiv).

- **Umgesetzt am 08.12.2026 (`?v=20261208_v17` — Zusammenlegung auf 1 kompakten Geschenk-Schmiedebrief ab 10 € + Selbstausfüll-Widmung + Sofort-Einlösung):**
  1. **1 einheitlicher Geschenk-Schmiedebrief statt 3 Karten + separater Münzleiste (`GIFT_CUSTOM`, frei eintippbar `10 € – 500 €`):** Die frühere Dreifach-Urkunde (`39/69/129 €`) und die Münzleiste sind zu **einem einzigen schlanken Schmiedebrief-Panel** zusammengefasst (`1 € = 100 Schmiedemünzen`, Orientierungsverweis auf die Preisliste z. B. `39 €` 4-Slot-Baukasten oder `49 €` Karten-Erweckung; größere Projekte einfach per Differenz-Zuzahlung, Restmünzen bleiben im Tresor; `-10 %` bis `20.12.2026` inkl. Anti-Stacking & Erstattungsdeckel in § 3 Abs. 3 & 4 `agb.html`). Sowohl Web-Frontend als auch `cloudflare-vault-worker/src/worker.js` validieren `GIFT_CUSTOM` (`10..500 €`).
  2. **Frei ausfüllbare Spieler-Widmung direkt auf dem Pergament + Handschrift-Modus (`schmiedebrief_gutschein_vorlage.html`):** Empfänger, Schenkende und das Widmungs-Zitat unten sind direkt auf dem DIN-A4-Pergament per Klick editierbar (`contenteditable`), per 1-Klick leerbar und wahlweise auf **2 gepunktete Schreiblinien für handschriftliche Widmung mit Stift** (`#chk-handwrite-quote`) umschaltbar.
  3. **Wegfall der „ab Ende Januar“-Sperre:** Anfragen und Einlösungen sind sofort ab Freischaltung jederzeit möglich (`portal_lint.mjs`-Sperrregel aktiv).

- **Umgesetzt am 08.12.2026 (`?v=20261208_v15` — VTT-Schmiede Produktions-Werkbank, 5-Gate-QA, Beweis-Modul-Fix & AGB/DE-EN-Härtung):**
  1. **Live-Beweisdateien in Showcase 02 & 03 repariert (`baalphemor_vtt_schmiede_lager_demo_foundry.zip`):** Showcase 02 auf echte `140 px` UHD (`3360x2240`, `grid.size: 140`) gehoben, alle 172 Wände/Lichter/Audio-Pfade auf valide Foundry-Modulpfade (`modules/baalphemor-vtt-schmiede-demo/...`) umgestellt und als sofort importierbares Foundry-v12–v14-Demo-ZIP bereitgestellt; Showcase 03 Core-Makro auf exakten 3-Phasen-Umschalter (`DialogV2`/`Dialog`) bereinigt.
  2. **AGB-, Patreon-12-€- & DE/EN-Paritäts-Härtung:** Unfertige Platzhalter (`bald freigeschaltet` / `baldiger Benefit`) in `vtt-schmiede/index.html`, `i18n_and_nav.js`, `vault_ui.js` und `schatzkammer/index.html` durch den konkreten 12-€-Leistungsumfang (`280 px` Retina-UHD, `300 DPI` PDFs, komplette Multi-VTT-Archive im 60-Tage-Fenster) ersetzt und in `agb.html` § 7 sowie als Sperrregel in `scripts/portal_lint.mjs` verankert; Tarifbindung der Geschenk-Schmiedebriefe (`Community-Schmiede-Tarif`, jederzeit gegen Differenz auf Exklusiv aufstockbar) in `agb.html` § 3 Abs. 4 ergänzt; alle 40+ VTT-Icon-Tooltips & Unterseiten-`<title>` vollständig zweisprachig geschaltet.
  3. **Produktions-Werkbank & 3-Aufträge-Gegentest (`H:\Rollenspiel_Codex\vtt_schmiede_werkbank\` + Skill `vtt-schmiede-studio`):** Single-Source Multi-VTT Compiler, Stufe-M-Kartenkalibrator, Dual-Alpha-WebM-Encoder (`VP9` + `VP8`), feste 5-Gate-QA und Social-Showcase-Generator aufgebaut und mit 3 realen Stresstests (`TEST-S-001`, `TEST-M-002`, `TEST-L-003`) in `15,42 s` (`QA=PASS`) abgenommen.

- **Umgesetzt am 11.12.2026 (`?v=20261211_shop4` — Interaktive Live-Showcases im Shop & Menü-Reihenfolge `Patreon (+ Treuebonus)` -> `VTT-Schmiede` -> `Weitere externe Shops`):**
  1. **Live-Showcases direkt in `/shop/` (`shop/shop_showcases.js`):** Voll interaktiver `2×2`-Hogrur-Einheiten-Showcase (`#einzel-token-demo` inkl. 1-Token-Testdownload `.png`/`.webm`) sowie die interaktive `24×16`-Kartenbühne „Lager auf der Waldlichtung“ (`#beispiel-waldlichtung` inkl. Foundry-Demo-Modul `.zip`, `scene.json` & `.dd2vtt`).
  2. **Linkes Shop-Seitenmenü & Sammelbereich:** Reihenfolge im linken Menü verbindlich auf **`Patreon (+ Treuebonus)`**, **`VTT-Schmiede`** und **`Weitere externe Shops`** gestellt; im unteren Sammelbereich steht `#patreon-treuebonus` entsprechend zuerst links und `#externe-shops` rechts.

- **Umgesetzt am 11.12.2026 (`?v=20261211_nav1` — Festes Hauptmenü, linke Seitenleisten in Shop & VTT-Schmiede, `2W12`-Stilllegung & spoilerfreie Auritan-Hörspiele):**
  1. **Festgeschriebenes oberes Hauptmenü (`1560 px`):** Über alle 18 Inhaltsseiten hinweg identisch auf **`Übersicht · Shop · VTT-Schmiede · Hörspiele · Schatzkammer · PC-Spiel · BAALPHEMOR.DE`** fixiert (inkl. `/vtt-schmiede/` + Paket-Unterseiten, deren lokale Sprach-/Tresor-Steuerung in `.vtt-subtoolbar` sitzt); `/regeln/` verlustfrei archiviert (`_archiv_2w12_regeln_20261211`) und auf `../auritan/` umgeleitet.
  2. **Einheitliches linkes Seitenmenü in `/shop/` & `/vtt-schmiede/`:** Skalierbare Kategorie-Liste links im Shop (`.portal-side-list`: `Alle Kategorien`, `VTT-Assets`, `5E-Module` + Sprungziele) sowie linke Sticky-Navigation (`#vtt-side-nav` in `.vtt-workspace-shell`) in der VTT-Schmiede statt schwebender Rechts-Box.
  3. **Spoilerfreie Auritan-Hörspiele (`/hoerbuecher/auritan/`):** Alle unveröffentlichten Episoden- und Handlungs-Spoiler archiviert (`_archiv_auritan_hoerbuch_spoiler_20261211`) und analog zu RSA & Warcraft in zwei Reihen-Panels mit chronologischen Unterseiten (`das-gebrochene-joch/` & `einzelchroniken-aus-balurea/`, Veröffentlichung erst bei Release) überführt.

- **Umgesetzt am 07.12.2026 (`?v=20261207_v12` — Live-Rollout neue VTT-Schmiede + zentrales `BAALPHEMOR GAMING` Tresor-Backend):**
  1. **Cloudflare Edge Worker + SQLite Durable Object (`baalphemor-gaming-vault.stahlschmidt-michael.workers.dev`):**
     - Zentrales, modulares `BAALPHEMOR GAMING` Konto-Schema (`users`, `user_entitlements`, `sessions`, `oauth_tickets`, `vouchers`, `orders`, `coin_ledger`) für VTT-Schmiede, Shop und zukünftige Spiele.
     - Feste Selbst-Registrierung & Login (`PBKDF2-SHA256 100k`), Patreon-OAuth2 v2 (`campaign_id: 3110286`, erkennt `>= 7,00 €` für `+5 %` Schmiedemünzen-Cashback & `>= 4,00 €` für die Dauerhafte Patreon-Rüstkammer), Einmal-Ticket-Handoff (`60 Sek.`), Gast-Bestellung ohne Login sowie Kauf & atomare Einlösung von Schmiedemünzen-Gutscheinen (`10 € – 100 €`).
  2. **Live-Schaltung & Feinschliff unter `baalphemor-gaming.de/vtt-schmiede/` (`e2d417e`):**
     - **Kompakte Auftrags-Ampel ganz oben** (`WORKSHOP_AMPEL = { status: 'green' }`, ohne Pseudo-Slots) + direkt darunter **ganzjährige Geschenk-Schmiedebriefe** (für Weihnachten, Geburtstag & Spielrunde, inkl. Anlass-Umschalter in `schmiedebrief_gutschein_vorlage.html`) mit automatischem **10-%-Einführungs- und Weihnachtsrabatt bis einschl. 20.12.2026** (`35,10 €` / `62,10 €` / `116,10 €`).
     - **Showcase 02 (Lagerszene 24x16)** erweitert um den Phasenwechsel **Geplündert & Verwüstet** (`05_lager_gepluendert_tag.jpg` + `06_lager_gepluendert_nacht.jpg`) über das linke Überfall-Icon; alle 3 Showcases unter dem Bild auf reine Status- + `Ton aus`- + `Pegel`-Leiste ohne doppelte Sound-Knöpfe verschlankt.
     - Verlustfreie Archivierung der früheren 3D-STL-Werkbank unter `H:\Auritan\Baalphemor_Gaming\_archiv_3d_werkbank_20261207\`.

- **Umgesetzt am 03.12.2026 (Vereinheitlichung „Geschichten aus Azeroth“ & Dachmarken-Brücke):**
  1. **Einheitlicher Reihentitel & Kanal (`Geschichten aus Azeroth (WoW)` / `@geschichtenausazeroth`):** Über alle 11 Portalseiten (`index.html`, Menüs, Footer, `/hoerbuecher/*`, `/azeroth-atlas/`), `baalphemor.de/baalphemor-gaming/` sowie `scripts/portal_lint.mjs` vollständig auf **Geschichten aus Azeroth** (`https://www.youtube.com/@geschichtenausazeroth`) umgestellt.
  2. **Ziel-Routen & Auritan-Kanon auf `baalphemor.de/baalphemor-gaming/`:** Alte Ein-Seiten-Anker (`/#projekte`, `/#spielereien`, `/#ttrpg-assets`) auf die echten Unterseiten (`/auritan/`, `/auritan/#ideenschmiede`, `/regeln/`, `/shop/`) gezogen und interne Arbeitstitel (*Seuchenwacht* / *Vanguard*) entfernt.

- **Umgesetzt am 02.12.2026 (`?v=20261202_vtts3` — Konsolidierung `VTT-Schmiede` ins Hauptportal):**
  1. **Vollständige Einbettung der `VTT-Schmiede` unter `baalphemor-gaming.de/vtt-schmiede/`:**
     - Übernahme der kompletten interaktiven 3D-WebGL-Werkbank (`vtt-schmiede/index.html`, `vtt-schmiede/schmiede.js`, `vtt-schmiede/schmiede.css`, `vtt-schmiede/site-shell.js`) sowie des Münz- & Beispielrechners (`vtt-schmiede/rechner.html`, `vtt-schmiede/rechner.js`) inkl. Alias-Weiterleitung `/schmiede/` & `/VTT-Schmiede`.
     - **3er-VTT-Split** auf Tab 01 (Figuren & Kreaturen rein für VTT ohne 3D-Druck) + automatischer **4er-Split** mit `.STL`-Export auf Tabs 02–04 (Gegenstände, Marker, Banner & Gelände), Studio-HDR-IBL-Ausleuchtung, Live-2D-Token-Vorschau, `?asset=`-Übergabe aus `/shop/` und JSON-Auftragsmanifest (`vtt_schmiede_manifest_v1`).
  2. **Schließung von `miniaturen-schmiede.de`:**
     - Alle internen Links auf `baalphemor-gaming.de` und `baalphemor.de/baalphemor-gaming/` zeigen direkt auf `/vtt-schmiede/`. `H:\MiniaturenSchmiede` leitet verbleibende Aufrufe inkl. Query- und Hash-Parametern sofort auf `https://baalphemor-gaming.de/vtt-schmiede/` weiter; Domain-Kündigung steht auf der Kündigungsliste neben der DB BahnCard 25.

- **Umgesetzt am 02.12.2026 (`?v=20261202_hub7`):**
  1. **RSA-Unterseite (`/hoerbuecher/rsa/`) — Alle 7 Gezeichneten, getrennter Rohal-Mentorblock, Episoden-Bilder & Seitenmenü-Disclaimer:**
     - Kompakter Hero-Kopfbereich, damit **Die Sieben Gezeichneten** sofort oben im Sichtbereich präsent stehen, flankiert vom rechten Sticky-**Seitenmenü** (`.rsa-side-menu`) mit sichtbarem **Ulisses-DSA-Fan-Werk-Disclaimer** (`#fan-hinweis`).
     - Proportionale `1:1`-Kupferstich-Porträts für **Falko**, **Lariel**, **Brogosch** und **Tarek** (jeweils mit `Gezeichnet` / `Vor dem Zeichen`-Umschalter) plus drei gesichtslose, spoilerfreie Kupferstich-Platzhalter für das **5., 6. und 7. Zeichen** (`char_g7_sign5_placeholder.jpg` bis `char_g7_sign7_placeholder.jpg`).
     - **Rohal der Weise** klar getrennt aus dem Gezeichneten-Raster als eigener Querformat-Namensgeber- & Alveraniar-Block (`#rohal-der-weise`, `.rohal-mentor-card`).
     - Proportionale, textfreie `16:9`-Kupferstich-Szenenbilder auf allen **7 veröffentlichten Episoden-Karten** inkl. Folge #08 *Elfenblut — Das Klagelied von Thunata (1006 BF)* (*Folge #03 Ilsur bleibt bis zur Ausarbeitung & Veröffentlichung ausgeblendet, Asset `ep03_ilsur.jpg` liegt bereit*).
- **Umgesetzt am 01.12.2026 (`?v=20261201_hub3`):**
  1. **~30 % kompakteres 5-Panel-Hub-Layout (`index.html` & `style.css`, 3 + 2 Raster):**
     - `2D- & 3D-Shop & Heldenschmiede` (`/shop/` + `/vtt-schmiede/`)
     - `Hörspiele` (mit kompakter Direktliste: `DSA` -> RSA, `WoW` -> AGC, `Auritan`)
     - `Gilden-Schatzkammer` (`/schatzkammer/` — Hausrabatte bis `-20 %` & LP-Vorteile gelten für Shop **und** Heldenschmiede)
     - `YT Baalphemor-Gaming & Twitch` (`@Baalphemorgaming`, Gaming-Streams `Bald`, neues 16:9-Motiv `assets/hub/tile_streams_yt_twitch.jpg`)
     - `PC-Spiel in Planung` (`/auritan/` + `/regeln/`)
  2. **Markenführung `Heldenschmiede` & `baalphemor.de`-Brücke:** Umbenennung im Portal auf `Heldenschmiede` (`miniaturen-schmiede.de`), Verankerung der gemeinsamen Schatzkammer-Rabatte sowie Entfernung des Hauptmenü-Buttons `RSA-Chroniken` auf `baalphemor.de` zugunsten der Bündelung unter `baalphemor.de/baalphemor-gaming/` und `baalphemor-gaming.de`.
- **Umgesetzt in Etappe 1 (27.11.2026 — `?v=20261127_hub2`):**
  1. **Visueller 4-Tore-Hub (`index.html`)** mit optimierten `16:9`-Kachelbildern (`assets/hub/`), `/shop/` (2D-VTT + 3D-LockGrid-STLs mit Grauer-PLA-Umschalter & Etagen-Wähler; `/vtt-shop/` leitet sauber weiter), `/schatzkammer/` (2-Säulen-LP-System inkl. **`+12 Bonus-LP` pro vollem Unterstützungsjahr**, Live-Rechner & 8 Ordensränge) und `/regeln/` (umgezogener `2W12`-Proben-Simulator + `5E SRD`-Überblick).
  2. **Hörbuch-Upgrade & 2-Zonen-Quarantäne (`/hoerbuecher/*`):** Stimmungs-/Themen-Pills, klickbare Suchbegriffe, Spieltisch-Brücke auf `/hoerbuecher/auritan/` und vollständige Shop-/Patreon-Quarantäne (`data-fan-quarantine="true"`) auf `/hoerbuecher/rsa/` & `/hoerbuecher/warcraft/`.
  3. **Fluff-Fokus auf `auritan.de` (`H:\Auritan\Auritan\marketing\landingpage\`):** Entfernung des Würfelsimulators zugunsten des interaktiven Balurea-/Kappland-Reliefatlas mit kontextsensitiven Spieltisch- & Regel-Brücken nach `baalphemor-gaming.de`.
- **Nächste Etappen (bei Bedarf):** Etappe 2 (`Cloudflare Worker + D1` für Live-Patreon-OAuth & `0 €`-R2-Freischaltung) und Etappe 3 (`Stripe Managed Payments` MoR-Checkout).
- **Verifikations-Befehl:** `node "H:\Auritan\Auritan\marketing\baalphemor-gaming\scripts\portal_lint.mjs"`
