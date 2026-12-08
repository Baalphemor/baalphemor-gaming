"""
Aktualisiert die öffentliche Supporter-Rangliste auf https://www.baalphemor.de/supporter-liste/ (Page ID 9219):
- Bewahrt alle bestehenden Supporter-Einträge (272, 68, 60, 56, 45, 11 LP) unverändert.
- Vereinheitlicht die Zählweise auf Treuepunkte (LP): 1 EUR = 1 LP ohne Jahresbonus über Patreon-Monatsstufen (1/4/7/12 EUR), Patreon-Einmal-Support (5/10/25/50 EUR), Direktkäufe auf baalphemor-gaming.de sowie Kickstarter-Unterstützungen.
- Ideelle Unterstützer-Rangliste (keine E-Geld-Funktion, keine Shop-Rabatte, keine Emojis).
"""

import os
import sys
import json
import datetime

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

sys.path.insert(0, r"C:\Users\info\.gemini\antigravity\bin")
import wordpress_manager as wm

BACKUP_DIR = r"C:\Users\info\.gemini\config\backups"
PAGE_ID = 9219
TARGET_SLUG = "supporter-liste"
TARGET_TITLE = "Supporter-Liste"

PAGE_CONTENT = r"""<!-- wp:html -->
<style>
  .baal-sl {
    max-width: 960px;
    margin: 0 auto 2.5rem auto;
    font-family: 'Poppins', system-ui, -apple-system, sans-serif;
    color: #f3f4f6;
  }
  .baal-sl * { box-sizing: border-box; }

  .baal-sl-hero {
    background: linear-gradient(145deg, #16181f 0%, #240912 62%, #101217 100%);
    border: 1px solid rgba(220, 38, 38, 0.38);
    border-radius: 14px;
    padding: 1.65rem 1.85rem;
    margin-bottom: 1.5rem;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
  }
  @media (max-width: 640px) {
    .baal-sl-hero { padding: 1.25rem 1.15rem; }
  }
  .baal-sl-badge {
    display: inline-block;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding: 0.24rem 0.68rem;
    border-radius: 999px;
    background: rgba(220, 38, 38, 0.16);
    border: 1px solid rgba(248, 113, 113, 0.35);
    color: #fca5a5;
    margin-bottom: 0.7rem;
  }
  .baal-sl-hero h1 {
    margin: 0 0 0.55rem 0 !important;
    font-size: 1.55rem !important;
    font-weight: 800 !important;
    color: #ffffff !important;
    line-height: 1.25 !important;
  }
  .baal-sl-lead {
    margin: 0 0 1.05rem 0;
    font-size: 0.92rem;
    line-height: 1.65;
    color: #d1d5db;
  }
  .baal-sl-lead strong { color: #ffffff; }

  .baal-sl-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }
  .baal-sl-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.55rem 1.05rem;
    border-radius: 8px;
    font-size: 0.84rem;
    font-weight: 600;
    text-decoration: none !important;
    transition: all 0.18s ease;
  }
  .baal-sl-btn-red {
    background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
    color: #ffffff !important;
    border: 1px solid rgba(248, 113, 113, 0.42);
  }
  .baal-sl-btn-red:hover {
    background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
    transform: translateY(-1px);
  }
  .baal-sl-btn-dark {
    background: #1c2029;
    color: #e5e7eb !important;
    border: 1px solid rgba(255, 255, 255, 0.14);
  }
  .baal-sl-btn-dark:hover {
    background: #262b38;
    border-color: rgba(248, 113, 113, 0.4);
  }

  .baal-sl-card {
    background: #14171e;
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38);
  }
  .baal-sl-tier {
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: 1rem;
    padding: 1.15rem 1.4rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
    align-items: center;
  }
  .baal-sl-tier:last-child {
    border-bottom: none;
  }
  .baal-sl-tier.is-highlight {
    background: linear-gradient(90deg, rgba(220, 38, 38, 0.09) 0%, rgba(20, 23, 30, 0) 100%);
  }
  @media (max-width: 680px) {
    .baal-sl-tier {
      grid-template-columns: 1fr;
      gap: 0.6rem;
      padding: 1rem 1.1rem;
    }
  }
  .baal-sl-range-pill {
    display: inline-block;
    font-size: 0.82rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: #fca5a5;
    background: rgba(220, 38, 38, 0.14);
    border: 1px solid rgba(248, 113, 113, 0.34);
    padding: 0.32rem 0.75rem;
    border-radius: 8px;
  }
  .baal-sl-entries {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
  }
  .baal-sl-entry {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    background: rgba(12, 14, 19, 0.88);
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 9px;
    padding: 0.45rem 0.85rem;
    font-size: 0.88rem;
    color: #f3f4f6;
  }
  .baal-sl-entry-name {
    font-weight: 600;
    color: #e5e7eb;
  }
  .baal-sl-entry-pts {
    font-weight: 700;
    font-size: 0.8rem;
    color: #fde68a;
    background: rgba(245, 158, 11, 0.14);
    border: 1px solid rgba(251, 191, 36, 0.32);
    padding: 0.14rem 0.52rem;
    border-radius: 6px;
    white-space: nowrap;
  }
  .baal-sl-empty {
    font-size: 0.84rem;
    color: #6b7280;
    font-style: italic;
  }

  .baal-sl-note {
    margin-top: 1.25rem;
    background: rgba(18, 21, 28, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-left: 3px solid #dc2626;
    border-radius: 10px;
    padding: 0.95rem 1.2rem;
    font-size: 0.85rem;
    line-height: 1.62;
    color: #cbd5e1;
  }
  .baal-sl-note strong { color: #ffffff; }
  .baal-sl-note a {
    color: #fca5a5;
    font-weight: 600;
    text-decoration: none;
  }
  .baal-sl-note a:hover { text-decoration: underline; }
</style>

<div class="baal-sl">
  <div class="baal-sl-hero">
    <span class="baal-sl-badge">SL &bull; Offizielle Unterstützer-Rangliste (1 € = 1 LP)</span>
    <h1>SL – Supporter-Liste</h1>
    <p class="baal-sl-lead">
      Ein herzliches Dankeschön an alle Menschen, die meine unabhängigen Kreativ- und Spieleprojekte unterstützen!
      Jeder Euro — egal ob über die laufenden <strong>Patreon-Monatsstufen (1 / 4 / 7 / 12 €)</strong>, als <strong>Einmal-Support (5–50 €)</strong>, über <strong>Direktkäufe auf baalphemor-gaming.de</strong> oder über unsere <strong>Kickstarter-Kampagnen</strong> — zählt dauerhaft als <strong>1 Treuepunkt (LP)</strong> auf demselben Konto. Gesammelte Punkte verfallen nicht.
    </p>
    <div class="baal-sl-btns">
      <a class="baal-sl-btn baal-sl-btn-red" href="https://www.patreon.com/baalphemor" target="_blank" rel="noopener noreferrer">Monats-Support auf Patreon ➔</a>
      <a class="baal-sl-btn baal-sl-btn-dark" href="https://www.patreon.com/c/baalphemor/shop" target="_blank" rel="noopener noreferrer">Einmal-Support (5–50 €) ➔</a>
      <a class="baal-sl-btn baal-sl-btn-dark" href="https://baalphemor-gaming.de/schatzkammer/" target="_blank" rel="noopener noreferrer">Ordensränge &amp; LP-Rechner ➔</a>
      <a class="baal-sl-btn baal-sl-btn-dark" href="https://www.baalphemor.de/contact/">Anfrage / Kontakt</a>
    </div>
  </div>

  <div class="baal-sl-card" aria-label="Supporter-Rangliste nach Treuepunkten (LP)">
    <div class="baal-sl-tier is-highlight">
      <div><span class="baal-sl-range-pill">Ab 250 LP</span></div>
      <div class="baal-sl-entries">
        <div class="baal-sl-entry">
          <span class="baal-sl-entry-name">Supporter</span>
          <span class="baal-sl-entry-pts">272 LP</span>
        </div>
      </div>
    </div>

    <div class="baal-sl-tier">
      <div><span class="baal-sl-range-pill">Ab 100 LP</span></div>
      <div class="baal-sl-entries">
        <span class="baal-sl-empty">Derzeit kein Eintrag in diesem Bereich</span>
      </div>
    </div>

    <div class="baal-sl-tier is-highlight">
      <div><span class="baal-sl-range-pill">Ab 50 LP</span></div>
      <div class="baal-sl-entries">
        <div class="baal-sl-entry">
          <span class="baal-sl-entry-name">Supporter</span>
          <span class="baal-sl-entry-pts">68 LP</span>
        </div>
        <div class="baal-sl-entry">
          <span class="baal-sl-entry-name">Supporter</span>
          <span class="baal-sl-entry-pts">60 LP</span>
        </div>
        <div class="baal-sl-entry">
          <span class="baal-sl-entry-name">Supporter</span>
          <span class="baal-sl-entry-pts">56 LP</span>
        </div>
      </div>
    </div>

    <div class="baal-sl-tier">
      <div><span class="baal-sl-range-pill">Ab 25 LP</span></div>
      <div class="baal-sl-entries">
        <div class="baal-sl-entry">
          <span class="baal-sl-entry-name">Supporter</span>
          <span class="baal-sl-entry-pts">45 LP</span>
        </div>
      </div>
    </div>

    <div class="baal-sl-tier">
      <div><span class="baal-sl-range-pill">Ab 10 LP</span></div>
      <div class="baal-sl-entries">
        <div class="baal-sl-entry">
          <span class="baal-sl-entry-name">Supporter</span>
          <span class="baal-sl-entry-pts">11 LP</span>
        </div>
      </div>
    </div>

    <div class="baal-sl-tier">
      <div><span class="baal-sl-range-pill">Ab 1 LP</span></div>
      <div class="baal-sl-entries">
        <span class="baal-sl-empty">Derzeit kein Eintrag in diesem Bereich</span>
      </div>
    </div>
  </div>

  <div class="baal-sl-note">
    <strong>Reine Unterstützer-Rangliste &amp; Datenschutz:</strong> Diese Übersicht dient ausschließlich als ideelle Ehrentafel für freiwillige Unterstützung (ohne gekoppelte Asset-Abos oder Shop-Rabatte). Alle Unterstützer werden standardmäßig anonym als <strong>„Supporter“</strong> geführt und <strong>nur auf ausdrücklichen eigenen Wunsch namentlich genannt.</strong> Wenn du deinen Namen oder Wunschnamen eintragen lassen möchtest, melde dich kurz über die <a href="https://www.baalphemor.de/contact/">Kontaktseite</a> oder per Nachricht auf Patreon.
  </div>
</div>
<!-- /wp:html -->"""


def main() -> None:
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    before = wm.wp_request(f"pages/{PAGE_ID}?context=edit")
    backup_path = os.path.join(BACKUP_DIR, f"wp_page_{PAGE_ID}_supporter_liste_{ts}.json")
    with open(backup_path, "w", encoding="utf-8") as f:
        json.dump(before, f, indent=2, ensure_ascii=False)
    print(f"[BACKUP] Gespeichert unter: {backup_path}")

    res = wm.wp_request(
        f"pages/{PAGE_ID}",
        method="POST",
        data={
            "title": TARGET_TITLE,
            "slug": TARGET_SLUG,
            "status": "publish",
            "content": PAGE_CONTENT,
        },
    )
    if not res or "error" in res:
        print(f"[FEHLER] Konnte Supporter-Liste nicht speichern: {res}")
        sys.exit(1)
    print(f"[OK] Supporter-Liste aktualisiert: ID {res['data']['id']} -> {res['data']['link']}")


if __name__ == "__main__":
    main()
