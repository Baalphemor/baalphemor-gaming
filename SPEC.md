# SPEC.md — BAALPHEMOR GAMING Portal & VTT-Schmiede (`baalphemor-gaming.de`)

> Kanonischer 4-Pfeiler-Spezifikationsanker für Workspace `15_Miniaturen_Schmiede_Web.code-workspace` (`H:\Auritan\Auritan\marketing\baalphemor-gaming`). Detail-Spezifikation der Hub-Tore & VTT-Schmiede: [SPEC_SCHMIEDE_UND_PORTAL.md](file:///H:/Auritan/Auritan/marketing/baalphemor-gaming/SPEC_SCHMIEDE_UND_PORTAL.md) sowie [KONZEPT_VTT_SCHMIEDE_SHOP_UND_KS.md](file:///H:/Auritan/Auritan/marketing/baalphemor-gaming/KONZEPT_VTT_SCHMIEDE_SHOP_UND_KS.md).

---

## 1. Zielbild & Scope
- **Zentrales Spiele-, Tabletop- & Hörspiel-Portal (`baalphemor-gaming.de`):** Vereint (1) den 2D-/3D-Tabletop-Shop (`/shop/` mit `0 €` Gratis-Startern, Kleinpaketen & Sammel-Bundles über `Itch.io` & `Fantasy Grounds Forge`), (2) die Supporter-Rangliste & 8 Ordensränge (`/schatzkammer/`, reine ideelle LP-Rangliste `1 € = 1 LP` für Monatsstufen & Einmal-Support + `+12 Bonus-LP/Jahr`, ohne Shop-Rabatte/Booster), (3) den Hörspiel-Kosmos (`/hoerbuecher/` mit strenger 2-Zonen-Markenrechts-Quarantäne für `RSA` & `Warcraft`), (4) die interaktive 3D-WebGL-Werkbank **VTT-Schmiede** (`/vtt-schmiede/` inkl. `/vtt-schmiede/rechner.html`) sowie (5) die Spiel- & `2W12`-Regelvorschau (`/auritan/`, `/regeln/`).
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
- **Zuletzt umgesetzt:** `06.12.2026` — Patreon (`patreon.com/baalphemor`), `baalphemor.de/supporter-liste/` (`scripts/sync_baalphemor_de_supporter_liste.py`), `baalphemor.de/baalphemor-gaming/` (`scripts/sync_baalphemor_de_gaming_subpage.py`) sowie `baalphemor-gaming.de` (`index.html`, `schatzkammer/index.html`, `shop/index.html`, `vtt-schmiede/index.html`, `script.js?v=20261206_lp1`) auf **reine Unterstützungsplattform + reine LP-Rangliste** umgestellt: bestehende Monatsstufen (`1/4/9/12 €`) ohne Asset-Lieferpflicht beibehalten, 4 Einmal-Support-Stufen (`5/10/25/50 €`) auf Patreon veröffentlicht und im Live-LP-Rechner (`#sim-onetime-select`) ergänzt; sämtliche Shop-Hausrabatte (`-20 %`), LP-Booster und `0 € gegen LP`-Props entfernt und in `scripts/portal_lint.mjs` als Anti-Regressions-Regel abgesichert.
- **Offene Entscheidungen / Nächster Schritt:** Bei Bedarf lokalen Commit/Deploy für `baalphemor-gaming.de` auslösen; ab Q1/2027 schrittweiser Portfolio-Aufbau über `0 €` Starter, Kleinpakete & Sammel-Bundles auf `Itch.io` und `Fantasy Grounds Forge`.
- **Verifikations-Befehl:** `node "H:\Auritan\Auritan\marketing\baalphemor-gaming\scripts\lint_portal.js"`
