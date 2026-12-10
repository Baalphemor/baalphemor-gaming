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
- **Zuletzt umgesetzt:** `10.12.2026` (`?v=20261210_sl1`) — Umzug der öffentlichen **Supporter-Liste** (`272 / 68 / 60 / 56 / 45 / 11 LP`) von `baalphemor.de` auf **`baalphemor-gaming.de/schatzkammer/#supporter-liste`**: (1) Komplette LP-Ehrentafel direkt oben in `schatzkammer/index.html` (`#supporter-liste`, ruhige Eisen-Rahmen in `style.css?v=20261210_sl1`, 0 Redundanz) eingebettet + Weiterleitungs-Alias `supporter-liste/index.html` -> `../schatzkammer/#supporter-liste` angelegt; (2) alle 17 früheren `baalphemor.de/supporter-liste/`-Links auf `baalphemor-gaming.de` (`index.html`, `schatzkammer/`, `shop/`, `vtt-shop/`, `auritan/`, `regeln/`, `datenschutz/`), `auritan.de` (`../landingpage/`) und den `baalphemor.de`-Brücken (`/supporter-liste/` Redirect `ID 9219`, `/baalphemor-gaming/` `ID 9248`, `/kooperationspartner/` `ID 9284`, `/support/` `ID 427`) nachgezogen und doppelte Mobile-Menü-Einträge bereinigt; (3) globale Sperr- & Vollständigkeitsprüfung in `scripts/portal_lint.mjs` verankert.
- **Offene Entscheidungen / Nächster Schritt:** Ab Q1/2027 Browser-Player & Prolog für das digitale Hör- & Abenteuerbuch (*Das Gebrochene Joch*).
- **Verifikations-Befehl:** `node "H:\Auritan\Auritan\marketing\baalphemor-gaming\scripts\lint_portal.js"`
