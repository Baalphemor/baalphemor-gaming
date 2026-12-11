# AGENTS.md — BAALPHEMOR GAMING Web-Portal & VTT-Schmiede (`baalphemor-gaming.de`)

## 1. Architektur, Markenkanon & Tabuzonen (Rote Ampel)
- **Stack:** Statisches High-Performance Web-Portal (`HTML5`, `CSS3`, Vanilla `ES Modules`, Three.js WebGL-Werkbank unter `/vtt-schmiede/`), gehostet mit `auritan.de` (`../landingpage/`).
- **Kanonische Marken & Begriffe:** Verbindlich **`BAALPHEMOR`**, **`BAALPHEMOR GAMING`**, **`VTT-Schmiede`**, **`Foundry VTT`**; das Hauptspiel heißt auf `baalphemor-gaming.de` und `auritan.de` strikt **`Auritan`** ohne Untertitel (*kein* „Grid of Fate“, „Vanguard“, „Seuchenwacht“ oder „Broadside“ auf öffentlichen Landingpages).
- **2-Zonen-Markenrechts-Quarantäne (`data-fan-quarantine="true"`):**
  - **Zone A (`/hoerbuecher/auritan/`):** Eigene IP — Verlinkung auf `/shop/` erlaubt.
  - **Zone B (`/hoerbuecher/rsa/`, `/hoerbuecher/warcraft/`, `/azeroth-atlas/`):** Strikter `0 %-Kommerz-Modus` (`0` Links im Inhalts- und Footer-Bereich auf `/shop/`, `/treuebonus/`, `/schatzkammer/`, `patreon`, `stripe` oder Warenkorb; offizielle Ulisses- bzw. Blizzard-Fan-Disclaimer sind Pflicht).
- **Marktplatz-Sperrliste & Rote Ampel:** Niemals `DriveThruRPG`, `Roll20 Marketplace`, den offiziellen `foundryvtt.com`-Katalog, `Moulinette` oder die geschlossene Domain `miniaturen-schmiede.de` verlinken. Keine Zahlungs-/Live-Worker-/DNS-Mutationen ohne explizite Freigabe Michaels; schlichter De-AI-Textstil ohne Emoji-Aufzählungen.

## 2. Verbindliches „Quality-First“ Modell-Routing (ab >= 35 % Quota + Claude-Kontrolle)
- **Stufe 0 (0-Token Pre-Flight & Latenz-Sprinter):** Vor jedem Commit oder Live-Deploy zwingend `node "H:\Auritan\Auritan\marketing\baalphemor-gaming\scripts\lint_portal.js"` ausführen (`Exit Code 0`, prüft `baalphemor-gaming.de` + `auritan.de`). Massen-Umbauten (>20 Dateien) über `ollama_delegate.ps1` (`qwen2.5-coder:14b`, pausiert bei `game_active.lock`). `Model: "flash"` gilt ausschließlich für reine Dateipfadsuche (`Fast Codebase Scout`) und `browser`-Checks (<2 s).
- **Stufe 1 (`Neon High` / `Hydrogen XHigh` im `/swarm` | `Model: "inherit"` bei `invoke_subagent`):** Untergrenze für alle HTML/CSS/JS-, Katalog- und UI-Worker (`gemini-4-neon-high`, max. 3 Dateien pro Subagent; Fallback auf `gemini-4-hydrogen-high` erst unter **35 % Gemini-Quota**).
- **Stufe 2 (`Carbon High` / `Neon XHigh` im `/swarm`):** Komplexe 3D-WebGL-/Three.js-Logik in `vtt-schmiede/schmiede.js`, interaktive Karten (`azeroth-atlas/`) und künftige Cloudflare-Worker-/D1-/Stripe-MoR-Module auf disjunkten Slices (`workspace: "share"`).
- **Stufe 3 (`Carbon High` + Cross-Model-Prüfer `Claude Opus 5.5 High`):** Architektur, `/grill-me` -> `SPEC.md` und Merge-Hoheit bei `Carbon High`; vor Auth-/Patreon-OAuth-/Stripe-/R2-Schaltungen prüft ein unabhängiger `verifier` auf `claude-opus-5-5-high` via Skill `cloudflare-security-audit`.

## 3. Pflicht-Prozesse (`diagnosing-bugs`, `handoff` & Fremdprüfung)
- **`diagnosing-bugs` (Repro vor Fix):** Bei jedem Link-, Quarantäne- oder Layout-Fehler zuerst eine deterministische Prüfregel in `scripts/portal_lint.mjs` bzw. `scripts/lint_portal.js` ergänzen, bevor HTML/JS gepatcht wird.
- **`handoff`:** Nach jedem Mehrdatei-Update den aktuellen Stand, Cache-Buster (`?v=YYYYMMDD_*`) und Verifikationsbefehl in `SPEC.md` (`## Handoff`) sowie `SPEC_SCHMIEDE_UND_PORTAL.md` nachführen.
- **VTT-Showcase-UI (Keine Doppel-Menüs):** Interaktive Karten- und Token-Showcases schalten Licht, Wetter, Zustände und Phasen ausschließlich über **schlichte, dünne SVG-Icons oben links im Kartenfenster** (kein zweites Text-Menü rechts daneben); die Ton- und Raumklang-Leiste sitzt schlank **direkt unter der Karte**.
- **Unabhängige UX- & Redundanz-Fremdprüfung vor Abnahme:** Nach größeren Landingpage- oder Unterseiten-Umbauten prüft zwingend ein frischer, unabhängiger `research`-Subagent (`Role: "UX & Redundancy Auditor"`, `Model: "inherit"`) alle geänderten Seiten inklusive DE/EN-Parität auf Doppelungen, vergessene Altpreise/Modals und Überfrachtung, bevor Michael das Ergebnis zur Abnahme erhält.
