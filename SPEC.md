# SPEC.md — BAALPHEMOR GAMING Portal & VTT-Schmiede (`baalphemor-gaming.de`)

> Kanonischer 4-Pfeiler-Spezifikationsanker für Workspace `15_Miniaturen_Schmiede_Web.code-workspace` (`H:\Auritan\Auritan\marketing\baalphemor-gaming`). Detail-Spezifikation der Hub-Tore & VTT-Schmiede: [SPEC_SCHMIEDE_UND_PORTAL.md](file:///H:/Auritan/Auritan/marketing/baalphemor-gaming/SPEC_SCHMIEDE_UND_PORTAL.md) sowie [KONZEPT_VTT_SCHMIEDE_SHOP_UND_KS.md](file:///H:/Auritan/Auritan/marketing/baalphemor-gaming/KONZEPT_VTT_SCHMIEDE_SHOP_UND_KS.md).

---

## 1. Zielbild & Scope
- **Zentrales Spiele-, Tabletop- & Hörspiel-Portal (`baalphemor-gaming.de`):** Vereint (1) den digitalen Tabletop-Shop (`/shop/` mit `0 €` Gratis-Startern, Kleinpaketen & Sammel-Bundles über eigenen Vault-Checkout, `Itch.io` & `Fantasy Grounds Forge`), (2) die Supporter-Rangliste & 8 Ordensränge (`/schatzkammer/`, gemeinsames Treuekonto `1 € = 1 LP` ohne Jahresbonus über Patreon, Direktkäufe im Shop & Kickstarter inkl. kosmetischer Spielbuch-Extras), (3) den Hörspiel-Kosmos (`/hoerbuecher/` mit strenger 2-Zonen-Markenrechts-Quarantäne für `RSA` & `Warcraft`), (4) die interaktive 3D-WebGL-Werkbank **VTT-Schmiede** (`/vtt-schmiede/` inkl. `/vtt-schmiede/rechner.html`) sowie (5) die Spiel- & `2W12`-Regelvorschau (`/auritan/`, `/regeln/`).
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
- **Zuletzt umgesetzt:** `08.12.2026` (`?v=20261208_lp2`) — Shop-Konsolidierung & Vereinheitlichung des `1 € = 1 LP`-Treuekontos ohne `+12` Jahresbonus: (1) `+12 Bonus-LP / Jahr` auf allen Portalseiten (`index.html`, `schatzkammer/index.html`, `shop/index.html`, `vtt-schmiede/index.html`, `vtt-schmiede/i18n_and_nav.js`, `vtt-schmiede/agb.html`, `script.js?v=20261208_lp2` & `scripts/sync_baalphemor_de_supporter_liste.py`) entfernt; (2) Direktkäufe auf `baalphemor-gaming.de` und **Kickstarter-Unterstützungen** (`1 € = 1 LP`) in das gemeinsame Ranglisten-Konto und den Live-Rechner (`#sim-direct-select`, inkl. kosmetischer Bonus-Extras wie Würfelfarben ab `12 LP`) eingebunden; (3) letzten Alt-Link auf `DriveThruRPG` in `vtt-shop/index.html` entfernt und als globale Marktplatz- & Jahresbonus-Sperrregel in `scripts/portal_lint.mjs` abgesichert.
- **Offene Entscheidungen / Nächster Schritt:** Bei Bedarf lokalen Commit/Deploy für `baalphemor-gaming.de` & `sync_baalphemor_de_supporter_liste.py` auslösen; ab Q1/2027 Browser-Player & Prolog für das digitale Hör- & Abenteuerbuch (*Das Gebrochene Joch*).
- **Verifikations-Befehl:** `node "H:\Auritan\Auritan\marketing\baalphemor-gaming\scripts\lint_portal.js"`
