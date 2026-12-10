# SPEC.md — BAALPHEMOR GAMING Portal & VTT-Schmiede (`baalphemor-gaming.de`)

> Kanonischer 4-Pfeiler-Spezifikationsanker für Workspace `15_Miniaturen_Schmiede_Web.code-workspace` (`H:\Auritan\Auritan\marketing\baalphemor-gaming`). Detail-Spezifikation der Hub-Tore & VTT-Schmiede: [SPEC_SCHMIEDE_UND_PORTAL.md](file:///H:/Auritan/Auritan/marketing/baalphemor-gaming/SPEC_SCHMIEDE_UND_PORTAL.md) sowie [KONZEPT_VTT_SCHMIEDE_SHOP_UND_KS.md](file:///H:/Auritan/Auritan/marketing/baalphemor-gaming/KONZEPT_VTT_SCHMIEDE_SHOP_UND_KS.md).

---

## 1. Zielbild & Scope
- **Zentrales Spiele-, Tabletop- & Hörspiel-Portal (`baalphemor-gaming.de`):** Vereint (1) den digitalen **Tabletop- & VTT-Shop** (`/shop/` mit zwei klaren Kategorien **`VTT-Assets`** & **`5E-Module`**, `0,00 €` Gratis-Startern und gegenseitigen Kombi-Bundle-Links über `Itch.io`, `Fantasy Grounds Forge` & künftigen Vault-Checkout), (2) die Supporter-Rangliste & 8 Ordensränge (`/schatzkammer/`, gemeinsames Treuekonto `1 € = 1 LP` ohne Jahresbonus über Patreon, Direktkäufe im Shop & Kickstarter inkl. kosmetischer Spielbuch-Extras), (3) den Hörspiel-Kosmos (`/hoerbuecher/` mit strenger 2-Zonen-Markenrechts-Quarantäne für `RSA` & `Warcraft`), (4) die interaktive 3D-WebGL-Werkbank **VTT-Schmiede** (`/vtt-schmiede/` inkl. `/vtt-schmiede/rechner.html`) sowie (5) die Spiel- & `2W12`-Regelvorschau (`/auritan/`, `/regeln/`).
- **Nicht-Ziele / Grenzen:** Keine Shop- oder Würfelsimulator-Elemente auf der reinen Fluff-/Lore-Schwesterdomain `auritan.de` (`../landingpage/`); keine Verlinkung auf gesperrte Dritt-Marktplätze oder die geschlossene Alt-Domain `miniaturen-schmiede.de`.

## 2. Modul- & Slice-Aufteilung (für Subagenten / `/swarm`)
| Slice | Verantwortliches Modell | Dateien (strikt disjunkt) |
| :--- | :--- | :--- |
| Hub, Shop, Schatzkammer & Regeln | `Neon High` / `Carbon High` | `index.html`, `style.css`, `script.js`, `shop/`, `schatzkammer/`, `regeln/` |
| VTT-Schmiede 3D-Werkbank & Rechner | `Carbon High` / `Neon XHigh` | `vtt-schmiede/index.html`, `vtt-schmiede/schmiede.js`, `vtt-schmiede/rechner.js` |
| Hörbücher & 2-Zonen-Quarantäne | `Neon High` | `hoerbuecher/**`, `azeroth-atlas/**` |
| 0-Token Governance & Portal-QA | Stufe 0 (`Node.js`) | `scripts/lint_portal.js`, `scripts/portal_lint.mjs` |

## 3. Abnahme- & QA-Kriterien
- [x] `AGENTS.md`, `SPEC.md` und `scripts/lint_portal.js` vorhanden (`4/4` Pfeiler in `workspace_monitor.py` `GRÜN`)
- [x] 0-Token Pre-Flight-Linter (`node "H:\Auritan\Auritan\marketing\baalphemor-gaming\scripts\lint_portal.js"`) meldet `0` Fehler (`Exit Code 0`)
- [x] 2-Zonen-Fan-Quarantäne auf `/hoerbuecher/rsa/`, `/hoerbuecher/warcraft/` & `/azeroth-atlas/` verifiziert

## Handoff (Letzter Stand)
- **Zuletzt umgesetzt:** `10.12.2026` (`?v=20261210_rsa1`) — Einheitliche Kategorie-Panels & rechtes Fan-Disclaimer-Seitenmenü auf **`/hoerbuecher/warcraft/`** und **`/hoerbuecher/rsa/`**: (1) Auf `hoerbuecher/warcraft/index.html` den dritten Sprung-Button entfernt, `← Zur Hörbücher-Übersicht` nach ganz links gesetzt, `Zum YouTube-Kanal` mit YouTube-SVG-Icon ergänzt und den Blizzard-Disclaimer analog zu RSA in die rechte Seitenleiste (`.rsa-side-menu`) neben die Panels gezogen; (2) `hoerbuecher/rsa/index.html` in 3 bebilderte Hauptpanels mit eigenen chronologischen Unterseiten gegliedert — **`Die Sieben Gezeichneten`** (`/hoerbuecher/rsa/die-sieben-gezeichneten/`, 4 Folgen `1006–1020 BF` + 7 Zeichen-Porträts & Rohal der Weise), **`Einzelschicksale & Historische Begebenheiten`** (`/hoerbuecher/rsa/einzelschicksale-und-historie/`, 2 Folgen `1012–1019 BF`) und **`Geschichten aus den Dunklen Zeiten`** (`/hoerbuecher/rsa/dunkle-zeiten/`, 1 Folge `384 v. BF`), ohne leeres What-If-Panel.
- **Vorheriger Stand:** `10.12.2026` (`?v=20261210_wow1`) — Komplettumbau & Entspoilerung von **`baalphemor-gaming.de/hoerbuecher/warcraft/`** inkl. Etappe-1-Reliefkarte & zweistufigem Release-Modus.
- **Vorheriger Stand:** `10.12.2026` (`?v=20261210_shop1`) — Umbau von **`baalphemor-gaming.de/shop/`** zum ruhigen 2-Kategorien-**Tabletop- & VTT-Shop** (`VTT-Assets` & `5E-Module`, 0 Redundanz): (1) Überdimensionierte 18-Button-Filterwand, Füllkarte #5 und separate Gratis-Doppelkarten ersetzt durch zwei klare Kategorien (**`VTT-Assets`** mit bewegter Hogrur-Token-Vorschau `v1.3.0` + integriertem `0,00 €`-Starterstreifen sowie **`5E-Module`** mit *Die Hogrur 5E Dual-PDF* `DE/EN/FR/ES`), jeweils mit weißer Überschrift samt Kicker oben über dem Bild und gegenseitigem `18,99 USD` Kombi-Bundle-Rabattlink (~20 % Nachlass auf `baalphemor.itch.io/the-hogrur-5e`); (2) alle veralteten `2D- & 3D-Shop`-, `28mm LockGrid .STL`- und `Steckgebäude`-Bezeichnungen auf `baalphemor-gaming.de`, `auritan.de` und `sync_baalphemor_de_gaming_subpage.py` sowie Altverweise (`DriveThruRPG`/`Moulinette`) in `vtt/catalog.json` bereinigt und in `scripts/portal_lint.mjs` verankert.
- **Vorheriger Stand:** `10.12.2026` (`?v=20261210_sl1`) — Umzug der öffentlichen **Supporter-Liste** (`272 / 68 / 60 / 56 / 45 / 11 LP`) von `baalphemor.de` auf **`baalphemor-gaming.de/schatzkammer/#supporter-liste`**.
- **Offene Entscheidungen / Nächster Schritt:** Ab Q1/2027 Browser-Player & Prolog für das digitale Hör- & Abenteuerbuch (*Das Gebrochene Joch*).
- **Verifikations-Befehl:** `node "H:\Auritan\Auritan\marketing\baalphemor-gaming\scripts\lint_portal.js"`
