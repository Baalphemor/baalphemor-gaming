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
- **Zuletzt umgesetzt:** `10.12.2026` (`?v=20261210_wow1`) — Komplettumbau & Entspoilerung von **`baalphemor-gaming.de/hoerbuecher/warcraft/`**: (1) Sämtliche unveröffentlichten Bände/Folgen (*Todesminen, VanCleef, Mor'ladim, Prestor, 12-Epochen-Tafel*) entfernt und durch zwei bildstarke Serien-Panels ersetzt — **`Die Fünf vom Handelsweg`** (`/hoerbuecher/warcraft/die-fuenf-vom-handelsweg/`, chronologische Folgenliste mit Folge 1 *In Endabnahme*, die 5 Gefährten-Porträts & die neue topografische Etappe-1-Reliefkarte `elwynn_etappe1_goldhain_nordhain.jpg` im Auritan-Stil: nur Goldhain, Stammlager am Handelsweg & Klostertal/Weinberge von Nordhain) sowie **`Wendepunkte & Einzelschicksale`** (`/hoerbuecher/warcraft/wendepunkte-und-einzelschicksale/`, Live-Folge #01 *Als Medivh zu Thrall kam* `youtu.be/T13lRpUDdFA`); (2) alte Spoiler-Karte `/azeroth-atlas/` per Weiterleitung auf `#reisekarte` stillgelegt, automatische Premiere->Live-Umschaltung (`[data-premiere-card]`) + 1-Befehl-Verknüpfer `scripts/link_warcraft_premiere.py` eingebaut und hartes Anti-Spoiler-Gate in `scripts/portal_lint.mjs` verankert.
- **Vorheriger Stand:** `10.12.2026` (`?v=20261210_shop1`) — Umbau von **`baalphemor-gaming.de/shop/`** zum ruhigen 2-Kategorien-**Tabletop- & VTT-Shop** (`VTT-Assets` & `5E-Module`, 0 Redundanz): (1) Überdimensionierte 18-Button-Filterwand, Füllkarte #5 und separate Gratis-Doppelkarten ersetzt durch zwei klare Kategorien (**`VTT-Assets`** mit bewegter Hogrur-Token-Vorschau `v1.3.0` + integriertem `0,00 €`-Starterstreifen sowie **`5E-Module`** mit *Die Hogrur 5E Dual-PDF* `DE/EN/FR/ES`), jeweils mit weißer Überschrift samt Kicker oben über dem Bild und gegenseitigem `18,99 USD` Kombi-Bundle-Rabattlink (~20 % Nachlass auf `baalphemor.itch.io/the-hogrur-5e`); (2) alle veralteten `2D- & 3D-Shop`-, `28mm LockGrid .STL`- und `Steckgebäude`-Bezeichnungen auf `baalphemor-gaming.de`, `auritan.de` und `sync_baalphemor_de_gaming_subpage.py` sowie Altverweise (`DriveThruRPG`/`Moulinette`) in `vtt/catalog.json` bereinigt und in `scripts/portal_lint.mjs` verankert.
- **Vorheriger Stand:** `10.12.2026` (`?v=20261210_sl1`) — Umzug der öffentlichen **Supporter-Liste** (`272 / 68 / 60 / 56 / 45 / 11 LP`) von `baalphemor.de` auf **`baalphemor-gaming.de/schatzkammer/#supporter-liste`**.
- **Offene Entscheidungen / Nächster Schritt:** Ab Q1/2027 Browser-Player & Prolog für das digitale Hör- & Abenteuerbuch (*Das Gebrochene Joch*).
- **Verifikations-Befehl:** `node "H:\Auritan\Auritan\marketing\baalphemor-gaming\scripts\lint_portal.js"`
