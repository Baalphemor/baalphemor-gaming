"""
Erstellt bzw. aktualisiert die Vorstellungs-Unterseite 'BAALPHEMOR Gaming'
auf https://www.baalphemor.de/baalphemor-gaming/ (analog zu /band-portal/)
und stellt den Hauptmenü-Punkt #menu-item-9166 von einem externen Direktlink
auf diese interne Unterseite um (inkl. aktivem Reiter-Highlighting in block-128).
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
TARGET_SLUG = "baalphemor-gaming"
TARGET_TITLE = "BAALPHEMOR Gaming"
MENU_ITEM_ID = 9166

PAGE_CONTENT = r"""<!-- wp:html -->
<style>
  .baal-bg {
    max-width: 1120px;
    margin: 0 auto 2.5rem auto;
    font-family: 'Poppins', system-ui, -apple-system, sans-serif;
    color: #f3f4f6;
  }
  .baal-bg * { box-sizing: border-box; }

  .baal-bg-hero {
    background: linear-gradient(145deg, #16181f 0%, #240912 62%, #101217 100%);
    border: 1px solid rgba(220, 38, 38, 0.38);
    border-radius: 14px;
    padding: 1.75rem 2rem;
    margin-bottom: 1.6rem;
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.45);
  }
  @media (max-width: 640px) {
    .baal-bg-hero { padding: 1.35rem 1.2rem; }
  }

  .baal-bg-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: 0.75rem;
  }
  .baal-bg-tag {
    font-size: 0.72rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 0.24rem 0.65rem;
    border-radius: 999px;
    background: rgba(220, 38, 38, 0.16);
    border: 1px solid rgba(248, 113, 113, 0.34);
    color: #fca5a5;
  }

  .baal-bg-hero h1 {
    margin: 0 0 0.6rem 0 !important;
    font-size: 1.6rem !important;
    font-weight: 800 !important;
    color: #ffffff !important;
    line-height: 1.25 !important;
  }
  .baal-bg-lead {
    margin: 0 0 1.15rem 0;
    font-size: 0.94rem;
    line-height: 1.65;
    color: #d1d5db;
    max-width: 920px;
  }
  .baal-bg-lead strong { color: #ffffff; }

  .baal-bg-btns {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
  }
  .baal-bg-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
    padding: 0.62rem 1.15rem;
    border-radius: 8px;
    font-size: 0.86rem;
    font-weight: 600;
    text-decoration: none !important;
    transition: all 0.18s ease;
  }
  .baal-bg-btn-sm {
    padding: 0.48rem 0.9rem;
    font-size: 0.81rem;
  }
  .baal-bg-btn-red {
    background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
    color: #ffffff !important;
    border: 1px solid rgba(248, 113, 113, 0.42);
    box-shadow: 0 6px 16px rgba(220, 38, 38, 0.28);
  }
  .baal-bg-btn-red:hover {
    background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
    transform: translateY(-1px);
  }
  .baal-bg-btn-dark {
    background: #1c2029;
    color: #e5e7eb !important;
    border: 1px solid rgba(255, 255, 255, 0.15);
  }
  .baal-bg-btn-dark:hover {
    background: #262b38;
    border-color: rgba(248, 113, 113, 0.4);
  }

  .baal-bg-sec {
    margin: 1.7rem 0 0.85rem 0;
    padding-bottom: 0.45rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.09);
  }
  .baal-bg-sec h2 {
    margin: 0 !important;
    font-size: 1.18rem !important;
    font-weight: 700 !important;
    color: #ffffff !important;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .baal-bg-sec h2::before {
    content: "";
    display: inline-block;
    width: 4px;
    height: 1.05rem;
    border-radius: 2px;
    background: #dc2626;
    flex-shrink: 0;
  }
  .baal-bg-sec-sub {
    margin: 0.35rem 0 0 0;
    font-size: 0.86rem;
    color: #9ca3af;
    line-height: 1.55;
  }

  .baal-bg-spotlight {
    background: linear-gradient(150deg, #151820 0%, #1c1015 100%);
    border: 1px solid rgba(220, 38, 38, 0.32);
    border-radius: 13px;
    padding: 1.35rem 1.5rem;
    margin-bottom: 1rem;
  }
  .baal-bg-spotlight h3 {
    margin: 0 0 0.45rem 0 !important;
    font-size: 1.12rem !important;
    font-weight: 700 !important;
    color: #ffffff !important;
  }
  .baal-bg-spotlight p {
    margin: 0 0 0.85rem 0;
    font-size: 0.88rem;
    line-height: 1.62;
    color: #cbd5e1;
  }
  .baal-bg-spotlight p strong { color: #ffffff; }

  .baal-bg-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    margin-bottom: 1rem;
  }
  .baal-bg-pill {
    font-size: 0.75rem;
    font-weight: 500;
    padding: 0.25rem 0.65rem;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.11);
    color: #e5e7eb;
  }

  .baal-bg-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.9rem;
    margin-bottom: 1.6rem;
  }
  .baal-bg-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.95rem;
    margin-bottom: 1.2rem;
  }
  @media (max-width: 960px) {
    .baal-bg-grid { grid-template-columns: repeat(2, 1fr); }
    .baal-bg-grid-2 { grid-template-columns: 1fr; }
  }
  @media (max-width: 620px) {
    .baal-bg-grid { grid-template-columns: 1fr; }
  }

  .baal-bg-card {
    background: #14171e;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 12px;
    padding: 1.15rem 1.25rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.85rem;
    transition: border-color 0.18s ease, transform 0.18s ease;
  }
  .baal-bg-card:hover {
    border-color: rgba(220, 38, 38, 0.45);
    transform: translateY(-2px);
  }
  .baal-bg-card-kicker {
    display: block;
    font-size: 0.7rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #fca5a5;
    margin-bottom: 0.3rem;
  }
  .baal-bg-card h3 {
    margin: 0 0 0.45rem 0 !important;
    font-size: 0.98rem !important;
    font-weight: 700 !important;
    color: #ffffff !important;
  }
  .baal-bg-card p {
    margin: 0;
    font-size: 0.85rem;
    line-height: 1.58;
    color: #cbd5e1;
  }
  .baal-bg-card p strong { color: #ffffff; }
  .baal-bg-list {
    margin: 0.65rem 0 0 0;
    padding-left: 1.1rem;
    font-size: 0.83rem;
    line-height: 1.56;
    color: #cbd5e1;
  }
  .baal-bg-list li { margin-bottom: 0.34rem; }
  .baal-bg-list strong { color: #ffffff; }

  .baal-bg-card-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding-top: 0.75rem;
    border-top: 1px solid rgba(255, 255, 255, 0.07);
    margin-top: 0.85rem;
  }

  /* ========================================================
     BEREICH 2: HOGRUR HAUPTBLOCK + UNTERPUNKTE (5E & BEWEGT)
     ======================================================== */
  .baal-bg-hogrur-spotlight {
    background: linear-gradient(150deg, #151820 0%, #1d1016 100%);
    border: 1px solid rgba(220, 38, 38, 0.36);
    border-radius: 13px;
    padding: 1.35rem 1.5rem;
    margin-bottom: 1.15rem;
    display: grid;
    grid-template-columns: 1.35fr 0.85fr;
    gap: 1.4rem;
    align-items: center;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.38);
  }
  @media (max-width: 840px) {
    .baal-bg-hogrur-spotlight {
      grid-template-columns: 1fr;
      padding: 1.2rem 1.15rem;
    }
  }
  .baal-bg-hogrur-copy h3 {
    margin: 0 0 0.5rem 0 !important;
    font-size: 1.12rem !important;
    font-weight: 700 !important;
    color: #ffffff !important;
  }
  .baal-bg-hogrur-copy p {
    margin: 0;
    font-size: 0.87rem;
    line-height: 1.6;
    color: #cbd5e1;
  }
  .baal-bg-hogrur-copy p strong { color: #ffffff; }

  .baal-bg-hogrur-art {
    background: #0d0f14;
    border: 1px solid rgba(248, 113, 113, 0.3);
    border-radius: 11px;
    overflow: hidden;
    max-width: 340px;
    width: 100%;
    margin: 0 auto;
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55);
  }
  .baal-bg-hogrur-img {
    width: 100% !important;
    height: auto !important;
    display: block !important;
    margin: 0 !important;
    border-radius: 0 !important;
  }
  .baal-bg-art-cap {
    padding: 0.52rem 0.75rem;
    font-size: 0.74rem;
    line-height: 1.4;
    color: #d1d5db;
    background: rgba(18, 21, 28, 0.96);
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    text-align: center;
  }
  .baal-bg-art-cap strong { color: #fca5a5; }

  /* Hierarchische Unterpunkte unter Die Hogrur */
  .baal-bg-subpoints {
    margin: 0 0 1.65rem 0.65rem;
    padding-left: 1.15rem;
    border-left: 2px solid rgba(220, 38, 38, 0.38);
    display: flex;
    flex-direction: column;
    gap: 1.15rem;
  }
  @media (max-width: 640px) {
    .baal-bg-subpoints {
      margin-left: 0.15rem;
      padding-left: 0.75rem;
    }
  }

  .baal-bg-subblock {
    background: #14171e;
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 12px;
    padding: 1.2rem 1.35rem;
    position: relative;
    transition: border-color 0.18s ease;
  }
  .baal-bg-subblock:hover {
    border-color: rgba(220, 38, 38, 0.42);
  }
  .baal-bg-subblock::before {
    content: "";
    position: absolute;
    left: -1.15rem;
    top: 1.55rem;
    width: 1.15rem;
    height: 2px;
    background: rgba(220, 38, 38, 0.38);
  }
  @media (max-width: 640px) {
    .baal-bg-subblock { padding: 1.05rem 1rem; }
    .baal-bg-subblock::before {
      left: -0.75rem;
      width: 0.75rem;
    }
  }

  .baal-bg-subhead {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.4rem;
  }
  .baal-bg-subpill {
    font-size: 0.68rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    padding: 0.18rem 0.55rem;
    border-radius: 5px;
    background: rgba(220, 38, 38, 0.18);
    border: 1px solid rgba(248, 113, 113, 0.35);
    color: #fca5a5;
  }
  .baal-bg-subblock h3 {
    margin: 0 0 0.45rem 0 !important;
    font-size: 1.03rem !important;
    font-weight: 700 !important;
    color: #ffffff !important;
  }
  .baal-bg-subblock p {
    margin: 0;
    font-size: 0.85rem;
    line-height: 1.58;
    color: #cbd5e1;
  }
  .baal-bg-subblock p strong { color: #ffffff; }

  .baal-bg-subsplit {
    display: grid;
    grid-template-columns: 1.3fr 0.9fr;
    gap: 1.25rem;
    align-items: center;
  }
  @media (max-width: 860px) {
    .baal-bg-subsplit { grid-template-columns: 1fr; }
  }

  /* Statische 5E-Assets Vorschau-Kacheln (2x2) */
  .baal-bg-static-showcase {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.65rem;
  }
  .baal-bg-token-tile {
    background-color: #0e1117;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
    background-size: 22px 22px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 9px;
    padding: 0.55rem 0.45rem 0.45rem 0.45rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }
  .baal-bg-token-tile img {
    width: 100% !important;
    max-width: 108px !important;
    height: auto !important;
    aspect-ratio: 1 / 1;
    object-fit: contain !important;
    display: block !important;
    margin: 0 auto 0.35rem auto !important;
    filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.65));
  }
  .baal-bg-token-label {
    font-size: 0.7rem;
    font-weight: 600;
    color: #d1d5db;
    line-height: 1.3;
  }

  /* Bewegte Assets Bühne (3 Live-WebM-Animationen) */
  .baal-bg-anim-stage {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.85rem;
    margin-top: 0.95rem;
  }
  @media (max-width: 820px) {
    .baal-bg-anim-stage { grid-template-columns: 1fr; }
  }
  .baal-bg-anim-card {
    background-color: #0d1016;
    background-image:
      radial-gradient(circle at 50% 45%, rgba(220, 38, 38, 0.13) 0%, transparent 66%),
      linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 100% 100%, 26px 26px, 26px 26px;
    border: 1px solid rgba(248, 113, 113, 0.25);
    border-radius: 10px;
    padding: 0.75rem 0.75rem 0.7rem 0.75rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    position: relative;
  }
  .baal-bg-anim-badge {
    align-self: flex-end;
    font-size: 0.64rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 0.15rem 0.48rem;
    border-radius: 999px;
    background: rgba(220, 38, 38, 0.22);
    border: 1px solid rgba(248, 113, 113, 0.42);
    color: #fecaca;
    margin-bottom: 0.2rem;
  }
  .baal-bg-anim-vid {
    width: 100% !important;
    max-width: 184px !important;
    height: auto !important;
    aspect-ratio: 1 / 1;
    object-fit: contain !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    display: block !important;
    margin: 0 auto 0.45rem auto !important;
    filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.7));
  }
  .baal-bg-anim-title {
    font-size: 0.83rem;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 0.18rem;
  }
  .baal-bg-anim-sub {
    font-size: 0.74rem;
    color: #9ca3af;
    line-height: 1.4;
  }

  .baal-bg-note {
    margin: 0 0 1.5rem 0;
    padding: 0.7rem 0.95rem;
    border-radius: 9px;
    background: rgba(20, 23, 30, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-left: 3px solid #dc2626;
    font-size: 0.77rem;
    line-height: 1.52;
    color: #9ca3af;
  }
  .baal-bg-note strong { color: #e5e7eb; }

  .baal-bg-cta {
    background: linear-gradient(145deg, #16181f 0%, #1d0c12 100%);
    border: 1px solid rgba(220, 38, 38, 0.35);
    border-radius: 14px;
    padding: 1.45rem 1.7rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .baal-bg-cta h3 {
    margin: 0 0 0.3rem 0 !important;
    font-size: 1.12rem !important;
    font-weight: 700 !important;
    color: #ffffff !important;
  }
  .baal-bg-cta p {
    margin: 0;
    font-size: 0.88rem;
    color: #cbd5e1;
    max-width: 620px;
  }
</style>

<div class="baal-bg">
  <div class="baal-bg-hero">
    <div class="baal-bg-tags">
      <span class="baal-bg-tag">Shop &amp; VTT-Schmiede</span>
      <span class="baal-bg-tag">Hörspiele &amp; RSA-Chroniken</span>
      <span class="baal-bg-tag">PC-Spiel Auritan (in Planung)</span>
      <span class="baal-bg-tag">D&amp;D-5E &amp; VTT-Assets</span>
    </div>
    <h1>BAALPHEMOR GAMING – Tabletop-Shop, VTT-Schmiede, Hörspiele &amp; Spiele</h1>
    <p class="baal-bg-lead">
      Neben Konzert-, Festival- und Videoproduktion entsteht unter <strong>BAALPHEMOR GAMING</strong> (<strong>baalphemor-gaming.de</strong>) meine unabhängige Spiele-, Tabletop- und Hörspiel-Schmiede.
      Hier findest du gebündelt unseren <strong>Tabletop- &amp; VTT-Shop samt VTT-Schmiede</strong>, alle drei kostenfreien <strong>Hörspiel-Welten inklusive der RSA-Chroniken</strong>, unseren <strong>Treuebonus (Patreon &amp; Supporter-Liste)</strong> sowie das <strong>PC-Spiel in Planung (Auritan)</strong>.
    </p>
    <div class="baal-bg-btns">
      <a class="baal-bg-btn baal-bg-btn-red" href="https://baalphemor-gaming.de" target="_blank" rel="noopener noreferrer">Zum Spiele-Portal (baalphemor-gaming.de) ➔</a>
      <a class="baal-bg-btn baal-bg-btn-dark" href="https://baalphemor-gaming.de/hoerbuecher/rsa/" target="_blank" rel="noopener noreferrer">RSA-Chroniken &amp; Hörspiele ➔</a>
      <a class="baal-bg-btn baal-bg-btn-dark" href="https://baalphemor-gaming.de/shop/" target="_blank" rel="noopener noreferrer">Shop &amp; VTT-Schmiede ➔</a>
    </div>
  </div>

  <div class="baal-bg-sec">
    <h2>Bereich 1: Das taktische Echtzeitspiel Auritan &amp; eigene Spiele</h2>
    <p class="baal-bg-sec-sub">Eigene düstere Fantasy-Welt mit überlegter Echtzeit-Taktik statt reinem Würfelglück – ergänzt um eigenständige Spiele und 3D-Werkzeuge.</p>
  </div>

  <div class="baal-bg-spotlight">
    <h3>Taktisches Echtzeitspiel in der Welt Auritan</h3>
    <p>
      Das Herzstück unserer Spiele-Entwicklung ist unser düsteres Taktik-Rollenspiel <strong>Auritan</strong> in einer zu 100 % eigenen Dark-Fantasy- und Steampunk-Welt.
      Du führst einen handverlesenen Einsatztrupp und benannte Helden in <strong>Echtzeit-Gefechte mit jederzeit zuschaltbarer taktischer Zeitlupe und Pause</strong>:
      Statt blindem Zufall entscheiden Positionierung, Sichtlinien, ein dynamisches Zusammenspiel aus <strong>Lichtschein, Geräuschpegel und Umgebung</strong>, individuelle Helden-Ressourcen (<em>Karma, Mana, Fokus</em>) sowie unser mathematisch ausbalancierter <strong>2W12-Regelkern</strong> mit Erfolgsgraden.
    </p>
    <div class="baal-bg-pills">
      <span class="baal-bg-pill">Echtzeit-Taktik mit Zeitlupe &amp; Pause</span>
      <span class="baal-bg-pill">Eigener 2W12-Regelkern</span>
      <span class="baal-bg-pill">Licht-, Lärm- &amp; Umgebungs-System</span>
      <span class="baal-bg-pill">100 % eigene Spielwelt</span>
    </div>
    <div class="baal-bg-btns">
      <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor-gaming.de/auritan/" target="_blank" rel="noopener noreferrer">Auritan im Spiele-Portal entdecken ➔</a>
      <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://auritan.de" target="_blank" rel="noopener noreferrer">Weltatlas auf auritan.de ➔</a>
    </div>
  </div>

  <div class="baal-bg-grid-2">
    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Eigenständige Spiele &amp; Ideenwerkstatt</span>
        <h3>Maritime Flottenschlachten &amp; Zwischendurch-Projekte</h3>
        <p>
          Neben dem großen Langzeitprojekt rund um <em>Auritan</em> entstehen eigenständige, kompakte Taktikspiele für direkte Runden am Feierabend – darunter unsere <strong>Maritimen Flottenschlachten</strong> mit Breitseiten, Wind-Manövern und Kaperkommandos sowie kleine digitale Spielleiter-Werkzeuge.
        </p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor-gaming.de/auritan/#ideenschmiede" target="_blank" rel="noopener noreferrer">Ideenschmiede &amp; Ausblick ansehen ➔</a>
      </div>
    </article>

    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Individuelle VTT-Werkstatt</span>
        <h3>VTT-Schmiede (Wunsch-Szenen, Einheiten &amp; Karten-Veredelung)</h3>
        <p>
          In unserer <strong>VTT-Schmiede</strong> direkt auf <strong>baalphemor-gaming.de/vtt-schmiede/</strong> entstehen spielfertige Gefechtskarten mit Sichtwänden, Licht, Wetter und 48-kHz-Raumklang sowie animierte Einheiten und mehrstufige Phasen-Zauber für <strong>Foundry VTT</strong>, <strong>Fantasy Grounds Unity</strong>, <strong>Owlbear Rodeo 2.0</strong> und <strong>Roll20</strong>.
        </p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor-gaming.de/vtt-schmiede/" target="_blank" rel="noopener noreferrer">VTT-Schmiede öffnen ➔</a>
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor-gaming.de/vtt-schmiede/#tarife-und-patreon" target="_blank" rel="noopener noreferrer">Festpreise &amp; Pakete ➔</a>
      </div>
    </article>
  </div>

  <!-- ========================================================
       BEREICH 2: VTT-FLUGSCHIFF WEIHNACHTS-HIGHLIGHT + 5E-SPIELERWEITERUNG (HOGRUR)
       ======================================================== -->
  <div class="baal-bg-sec">
    <h2>Bereich 2: Interaktive VTT-Schauplätze &amp; 5E-Spielerweiterungen</h2>
    <p class="baal-bg-sec-sub">Spielfertiges Material für Rollenspielrunden am Tisch und auf virtuellen Spieltischen – von unserem neuen 4-Ebenen-Flugschiff mit bewegtem 90°-Untergrund bis zur mehrsprachigen Buch-Erweiterung Die Hogrur.</p>
  </div>

  <!-- Weihnachts-Highlight: Uhrwerk- & Gravit-Flugschiff »Smaragd-Pfand« -->
  <article class="baal-bg-hogrur-spotlight" id="uhrwerk-gravit-flugschiff">
    <div class="baal-bg-hogrur-copy">
      <span class="baal-bg-card-kicker">Weihnachts-Release ab 26.12.2026 · 4 Schiffsebenen &amp; 90°-Flugmodus (32×20)</span>
      <h3>Uhrwerk- &amp; Gravit-Flugschiff »Smaragd-Pfand«</h3>
      <p>
        Unser großer fliegender Gefechtsschauplatz für <strong>Foundry VTT (v12–v14 Core ohne Zusatzmodule)</strong>, <strong>Fantasy Grounds Unity</strong>, <strong>Owlbear Rodeo 2.0</strong> und <strong>Roll20</strong> – alle 14 Vorschauen und 48-kHz-Bordklänge sind im Shop bereits frei testbar:
      </p>
      <ul class="baal-bg-list">
        <li><strong>Festes 1-Zoll-Deck über ziehender 90°-Landschaft:</strong> 4 bespielbare Ebenen (<em>Kapitänskanzel, Hauptdeck mit 360°-Schwenkkran, Mannschaft/Kombüse &amp; Kiel-Frachtraum</em>) samt zu öffnender 4×2-Bodenklappe mit Live-Durchblick in die Tiefe.</li>
        <li><strong>Havarie, Schlagseite &amp; 1:1-Notlandung:</strong> Schaltbare rauchende Flugstein-Kapseln und nahtlose 1:1-Token-Übernahme in Waldschneise, Felsgeröll oder Küstenriff.</li>
        <li><strong>Zweisprachiges Begleitheft (DE &amp; EN):</strong> 6-seitige illustrierte Pergament-Ausgabe + 4-seitige Druckfassung mit 7 Crew-Charakteren, verdecktem Spion, 4 kompletten 5E-Werteblöcken und 3 Abenteuer-Aufhängern.</li>
      </ul>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor-gaming.de/shop/uhrwerk-gravit-flugschiff/" target="_blank" rel="noopener noreferrer">Alle 14 Vorschauen &amp; Sounds im Shop testen ➔</a>
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor-gaming.de/treuebonus/" target="_blank" rel="noopener noreferrer">Im Patreon-Schmiedepass (ab 4 €) ➔</a>
      </div>
    </div>

    <div class="baal-bg-hogrur-art" style="max-width: 420px;">
      <video
        autoplay loop muted playsinline preload="metadata"
        poster="https://baalphemor-gaming.de/assets/shop_previews/flugschiff_v5_poster.webp"
        class="baal-bg-hogrur-img"
        aria-label="Uhrwerk- und Gravit-Flugschiff Smaragd-Pfand im 90-Grad-Flugmodus">
        <source src="https://baalphemor-gaming.de/assets/shop_previews/flugschiff_v5_baked_preview.webm" type="video/webm">
      </video>
      <div class="baal-bg-art-cap">
        <strong>»Smaragd-Pfand«:</strong> 4 Decks, offene 4×2-Kielklappe, Havarie &amp; Begleit-PDF (DE/EN)
      </div>
    </div>
  </article>

  <!-- Hauptblock Bereich 2: Die Hogrur (mit eingebauter Hogrur-Illustration) -->
  <article class="baal-bg-hogrur-spotlight">
    <div class="baal-bg-hogrur-copy">
      <span class="baal-bg-card-kicker">Die Spielerweiterung · Quellenheft &amp; Regeln (DE · EN · FR · ES)</span>
      <h3>5E-Spielerweiterung: Die Hogrur / The Hogrur</h3>
      <p>
        Unsere mehrsprachige Rollenspiel-Erweiterung (<strong>Deutsch, Englisch, Französisch &amp; Spanisch</strong>) bringt die <strong>Hogrur</strong> – wandernde Feldschmiede, Schwarzpulver-Kanoniere und Hüter schwer gepanzerter Wagenburgen – an jeden 5E-kompatiblen Spieltisch:
      </p>
      <ul class="baal-bg-list">
        <li><strong>Spielbares 2×2-Volk &amp; Kämpfer-Unterklasse:</strong> Ausbalancierte Volksmerkmale, <em>Hogrur-Kanonier</em> (Stufe 3–18), Geschütz- &amp; Rückstoßregeln sowie angepasste Großwuchs-Ausrüstung.</li>
        <li><strong>Vollständige 5E-Werteblöcke:</strong> 4 direkt spielbare Beispiel-Charaktere und Gegner mit kompletten Statblocks und Taktiknotizen.</li>
        <li><strong>8 PDFs im Paket:</strong> Pro Sprache jeweils als <strong>Illustrierte Pergament-Edition</strong> und als tintensparende <strong>Druckfreundliche Edition</strong>.</li>
      </ul>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor-gaming.de/shop/" target="_blank" rel="noopener noreferrer">Im Tabletop- &amp; VTT-Shop öffnen ➔</a>
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor.itch.io/the-hogrur-5e" target="_blank" rel="noopener noreferrer">Auch auf Itch.io ➔</a>
      </div>
    </div>

    <div class="baal-bg-hogrur-art">
      <img
        src="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_5e_schwur_tross_illustration.jpg"
        alt="Die Hogrur – Wandernde Feldschmiede, Schwarzpulver-Kanoniere und Hüter des gepanzerten Schwur-Trosses"
        width="1000"
        height="1414"
        loading="lazy"
        class="baal-bg-hogrur-img">
      <div class="baal-bg-art-cap">
        <strong>Die Hogrur:</strong> Dreilauf-Kanonier, Schildbrecher &amp; gepanzerter Schwur-Tross
      </div>
    </div>
  </article>

  <!-- Hierarchisch eingerückte Unterpunkte direkt darunter -->
  <div class="baal-bg-subpoints">

    <!-- Unterpunkt 1: Statische 5E-Assets -->
    <article class="baal-bg-subblock" id="5e-assets-statisch">
      <div class="baal-bg-subsplit">
        <div>
          <div class="baal-bg-subhead">
            <span class="baal-bg-subpill">Unterpunkt 2.1 · 5E-Assets</span>
            <span class="baal-bg-card-kicker" style="margin:0;">Statische Grafik-Sets, Porträts &amp; Tokens</span>
          </div>
          <h3>5E-Assets: Freigestellte Top-Down-Figuren, Porträts &amp; Farbsets</h3>
          <p>
            Passend zur Erweiterung – oder frei nutzbar für eigene 5E- und Fantasy-Kampagnen – erhältst du umfangreiche <strong>statische 2D-Grafikpakete</strong> für deinen analogen oder digitalen Spieltisch:
          </p>
          <ul class="baal-bg-list">
            <li><strong>Freigestellte 90°-Top-Down-Figuren (2×2 &amp; 1×1):</strong> Transparente PNGs kampfbereit stehend sowie als eigene <em>Am-Boden-/Gefallen</em>-Variante.</li>
            <li><strong>Porträts &amp; Rahmen in 6 Rüstungsfarben:</strong> Hochauflösende Charakter-Porträts sowie runde und eckige Token-Rahmen (<em>Bronze-Schwur, Eisenwacht, Blutrot, Gold, Smaragd &amp; Kobalt</em>) – im Portal steht vorab ein einzelnes Hogrur-Demo-Token zum Technik-Test bereit.</li>
            <li><strong>Fertige VTT-Anbindung:</strong> Spielfertige Pakete und Direkt-Manifeste für <strong>Foundry VTT</strong>, <strong>Owlbear Rodeo 2.0</strong> (inkl. eigener Live-Extension) und <strong>Fantasy Grounds Unity</strong>.</li>
          </ul>
          <div class="baal-bg-card-actions">
            <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor-gaming.de/shop/#einzel-token-demo" target="_blank" rel="noopener noreferrer">Live-Demo &amp; 1-Token-Test im Shop ➔</a>
            <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor.itch.io/the-hogrur-5e" target="_blank" rel="noopener noreferrer">Auf Itch.io ansehen ➔</a>
          </div>
        </div>

        <div class="baal-bg-static-showcase" aria-label="Vorschau statischer 5E-Assets">
          <div class="baal-bg-token-tile">
            <img src="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_token_korvak_bronze_round.png" alt="Korvak Rund-Token Bronze-Schwur" width="512" height="512" loading="lazy">
            <span class="baal-bg-token-label">Rund-Token · Bronze</span>
          </div>
          <div class="baal-bg-token-tile">
            <img src="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_token_bramm_gold_round.png" alt="Bramm Rund-Token Gold-Champion" width="512" height="512" loading="lazy">
            <span class="baal-bg-token-label">Rund-Token · Gold</span>
          </div>
          <div class="baal-bg-token-tile">
            <img src="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_topdown_cannoneer_bronze.png" alt="Hogrur Kanonier 90-Grad Top-Down Token" width="512" height="512" loading="lazy">
            <span class="baal-bg-token-label">Top-Down · Kanonier</span>
          </div>
          <div class="baal-bg-token-tile">
            <img src="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_topdown_shieldbreaker_gold.png" alt="Hogrur Schildbrecher 90-Grad Top-Down Token" width="512" height="512" loading="lazy">
            <span class="baal-bg-token-label">Top-Down · Schildbrecher</span>
          </div>
        </div>
      </div>
    </article>

    <!-- Unterpunkt 2 direkt darunter: Bewegte Assets (mit 3 Live-Animationen) -->
    <article class="baal-bg-subblock" id="bewegte-assets">
      <div class="baal-bg-subhead">
        <span class="baal-bg-subpill">Unterpunkt 2.2 · Bewegte Assets</span>
        <span class="baal-bg-card-kicker" style="margin:0;">Animierte VP9-Alpha-WebM-Figuren &amp; Sound</span>
      </div>
      <h3>Bewegte Assets: Animierte &amp; Vertonte VTT-Tokens</h3>
      <p>
        Direkt aufbauend auf den Grafik-Sets erwecken unsere <strong>bewegten VTT-Assets</strong> deine Gefechtskarte zum Leben: flüssige <strong>VP9-Alpha-WebM-Animationen</strong> mit echtem transparentem Hintergrund (<em>Atmen/Idle, Marschieren, Nahkampf-Hieb, Kanonen-Salve &amp; Niedergehen</em>) samt abgestimmten <code>.ogg</code>-Sounds für <strong>Foundry VTT</strong> und <strong>Owlbear Rodeo 2.0</strong>.
      </p>

      <!-- 3 Live eingebaute bewegte Assets -->
      <div class="baal-bg-anim-stage" aria-label="Live-Vorschau von 3 bewegten VTT-Assets">
        <div class="baal-bg-anim-card">
          <span class="baal-bg-anim-badge">Live · WebM Alpha</span>
          <video class="baal-bg-anim-vid" autoplay loop muted playsinline preload="auto" poster="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_topdown_cannoneer_bronze.png">
            <source src="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_anim_cannoneer_cannon_bronze.webm" type="video/webm">
          </video>
          <div class="baal-bg-anim-title">1. Dreilauf-Kanonensalve</div>
          <div class="baal-bg-anim-sub">Hogrur-Kanonier (Bronze-Schwur) · Rückstoß, Mündungsfeuer &amp; Pulverrauch</div>
        </div>

        <div class="baal-bg-anim-card">
          <span class="baal-bg-anim-badge">Live · WebM Alpha</span>
          <video class="baal-bg-anim-vid" autoplay loop muted playsinline preload="auto" poster="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_topdown_shieldbreaker_gold.png">
            <source src="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_anim_shieldbreaker_melee_gold.webm" type="video/webm">
          </video>
          <div class="baal-bg-anim-title">2. Anker-Schlägel (Nahkampf)</div>
          <div class="baal-bg-anim-sub">Hogrur-Schildbrecher (Gold-Champion) · Schwerer Schwungbogen &amp; Trefferfunken</div>
        </div>

        <div class="baal-bg-anim-card">
          <span class="baal-bg-anim-badge">Live · WebM Alpha</span>
          <video class="baal-bg-anim-vid" autoplay loop muted playsinline preload="auto" poster="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_topdown_cannoneer_crimson.png">
            <source src="https://www.baalphemor.de/wp-content/uploads/2026/11/hogrur_anim_cannoneer_walk_crimson.webm" type="video/webm">
          </video>
          <div class="baal-bg-anim-title">3. Tross-Marsch (Bewegung)</div>
          <div class="baal-bg-anim-sub">Hogrur-Kanonier (Blutrot-Belagerer) · Flüssiger Schrittzyklus mit Staubwolken</div>
        </div>
      </div>

      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor-gaming.de/shop/" target="_blank" rel="noopener noreferrer">Direkt im BAALPHEMOR GAMING Shop öffnen ➔</a>
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://www.patreon.com/baalphemor" target="_blank" rel="noopener noreferrer">Patreon-Rüstkammer &amp; Münz-Cashback ➔</a>
      </div>
    </article>

  </div>

  <div class="baal-bg-sec" id="rsa-chroniken">
    <h2>Bereich 3: Hörspiele &amp; RSA-Chroniken (DSA, World of Warcraft &amp; Auritan)</h2>
    <p class="baal-bg-sec-sub">Mehrstimmige Fantasy-Abendhörspiele, Figuren-Nachschlagewerke und interaktive Zeitlinien – zu 100 % kostenfrei auf baalphemor-gaming.de und YouTube.</p>
  </div>

  <div class="baal-bg-spotlight">
    <h3>RSA – Rohals Schwarzes Auge (Aventurische Chroniken &amp; G7-Lexikon)</h3>
    <p>
      Die <strong>RSA-Chroniken</strong> sind ab sofort fest unter dem Dach von <strong>BAALPHEMOR GAMING</strong> verankert: ruhige, mehrstimmige aventurische Abend- und Einschlaf-Hörspiele im Kupferstich-Stil rund um unsere vier <strong>Gezeichneten</strong> und <strong>Rohal den Weisen</strong> – samt interaktiver <code>BF</code>-Zeitlinien-Suche und Charakter-Verzeichnis. Daneben erwarten dich im Hörspiel-Bereich auch unsere <strong>Auritan-Chroniken</strong> (100 % eigene Spielwelt) sowie <strong>Geschichten aus Azeroth (WoW)</strong>.
    </p>
    <div class="baal-bg-pills">
      <span class="baal-bg-pill">DSA · RSA – Rohals Schwarzes Auge</span>
      <span class="baal-bg-pill">WoW · Geschichten aus Azeroth</span>
      <span class="baal-bg-pill">Auritan · Eigene Welt</span>
      <span class="baal-bg-pill">100 % Kostenfrei</span>
    </div>
    <div class="baal-bg-btns">
      <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor-gaming.de/hoerbuecher/rsa/" target="_blank" rel="noopener noreferrer">RSA-Chroniken &amp; G7-Lexikon öffnen ➔</a>
      <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://www.youtube.com/@Rohals-schwarzes-Auge" target="_blank" rel="noopener noreferrer">YouTube @Rohals-schwarzes-Auge ➔</a>
      <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor-gaming.de/hoerbuecher/" target="_blank" rel="noopener noreferrer">Alle 3 Hörspiel-Welten (DSA · WoW · Auritan) ➔</a>
    </div>
  </div>

  <p class="baal-bg-note">
    <strong>Hinweis zu Fan-Hörspielen &amp; Streams:</strong> <em>RSA – Rohals Schwarzes Auge</em> (Marken der Ulisses Medien &amp; Spiel Distribution GmbH) und <em>Geschichten aus Azeroth</em> (Marken von Blizzard Entertainment, Inc.) sind inoffizielle, unentgeltliche Fan-Projekte ohne kommerzielle Absicht und strikt vom Shop getrennt. Auf unserem Kanal <a href="https://www.youtube.com/@Baalphemorgaming" target="_blank" rel="noopener noreferrer" style="color:#fca5a5; text-decoration:underline;">@Baalphemorgaming</a> sowie auf Twitch folgen zudem bald eigene Gaming-Videos und Livestreams.
  </p>

  <div class="baal-bg-sec">
    <h2>Alle Direktlinks zu unseren Stores &amp; VTT-Plattformen</h2>
  </div>

  <div class="baal-bg-grid">
    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Externe Marktplätze · Standardpreis</span>
        <h3>Itch.io Store &amp; FG Forge</h3>
        <p>Veröffentlichte 5E-Quellenhefte und Multi-VTT-Pakete zum regulären Standardpreis ohne Abo-Bindung (Hinweis: Schmiedemünzen &amp; Patreon-Cashback wirken exklusiv auf <code>baalphemor-gaming.de</code>).</p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor.itch.io" target="_blank" rel="noopener noreferrer">baalphemor.itch.io öffnen ➔</a>
      </div>
    </article>

    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Treuebonus · Patreon &amp; Supporter-Liste</span>
        <h3>Patreon Support &amp; Treuebonus</h3>
        <p>Zentrale Auslieferung über den Patreon-Login auf <code>baalphemor-gaming.de</code>: Dauerhafte Patreon-Rüstkammer, gestaffelter <strong>Schmiedepass (7 / 30 / 60 Tage ab Release)</strong>, <strong>+2 % / +5 % / +8 % Schmiedemünzen-Cashback</strong> (sowie doppeltes Cashback +4 % / +10 % / +16 % auf Shop-Releases der letzten 7 / 30 / 60 Tage) und <strong>1 € = 1 LP</strong> exklusiv über Patreon für unsere <a href="https://baalphemor-gaming.de/treuebonus/#supporter-liste" target="_blank" rel="noopener noreferrer" style="color:#fca5a5; text-decoration:underline;">Supporter-Liste</a>.</p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor-gaming.de/treuebonus/" target="_blank" rel="noopener noreferrer">Treuebonus &amp; Supporter-Liste ➔</a>
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://www.patreon.com/baalphemor" target="_blank" rel="noopener noreferrer">patreon.com/baalphemor ➔</a>
      </div>
    </article>

    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Zentrale Heimat &amp; Direkt-Manifeste</span>
        <h3>BAALPHEMOR-GAMING.de</h3>
        <p>Das vollständige Spiele-Portal mit Einblicken in <em>Auritan</em>, den 1-Klick-Manifesten für <strong>Foundry VTT</strong> und unserer <strong>Owlbear Rodeo 2.0 Vault-Extension</strong>.</p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor-gaming.de/shop/" target="_blank" rel="noopener noreferrer">Direkt zum Tabletop- &amp; VTT-Shop ➔</a>
      </div>
    </article>
  </div>

  <p class="baal-bg-note">
    <strong>Rechtlicher Hinweis (5E-Kompatibilität):</strong> Unsere 5E-Erweiterungen und Spielwerte erscheinen unter der offenen Lizenz <em>System Reference Document 5.1 (CC-BY-4.0)</em> und sind kompatibel mit der 5. Edition von Dungeons &amp; Dragons. <em>Dungeons &amp; Dragons</em> ist eine eingetragene Marke von Wizards of the Coast LLC; es besteht keine geschäftliche Verbindung zu Wizards of the Coast.
  </p>

  <div class="baal-bg-cta">
    <div>
      <h3>Neugierig auf unsere Spielwelt oder die Tisch-Assets?</h3>
      <p>Schau direkt auf unserem Spiele-Portal vorbei, teste das einzelne Hogrur-Demo-Token im eigenen VTT oder schreib mir bei Fragen und Sonderwünschen.</p>
    </div>
    <div class="baal-bg-btns">
      <a class="baal-bg-btn baal-bg-btn-red" href="https://baalphemor-gaming.de" target="_blank" rel="noopener noreferrer">Zu baalphemor-gaming.de wechseln ➔</a>
      <a class="baal-bg-btn baal-bg-btn-dark" href="https://www.baalphemor.de/contact/">Kontakt aufnehmen</a>
    </div>
  </div>
</div>
<!-- /wp:html -->"""


def main():
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")

    menu_before = wm.wp_request(f"menu-items/{MENU_ITEM_ID}?context=edit")
    widget_before = wm.wp_request("widgets/block-128?context=edit")
    existing_pages = wm.wp_request(
        f"pages?slug={TARGET_SLUG}&status=publish,draft,private&context=edit"
    )

    backup_path = os.path.join(
        BACKUP_DIR, f"backup_{ts}_baalphemor_de_gaming_subpage.json"
    )
    with open(backup_path, "w", encoding="utf-8") as f:
        json.dump(
            {
                "timestamp": ts,
                "menu_item_9166_before": menu_before,
                "widget_block_128_before": widget_before,
                "existing_gaming_pages": existing_pages,
            },
            f,
            indent=2,
            ensure_ascii=False,
        )
    print(f"[BACKUP] Gespeichert unter: {backup_path}")

    pages_list = (existing_pages or {}).get("data") or []
    payload = {
        "title": TARGET_TITLE,
        "slug": TARGET_SLUG,
        "status": "publish",
        "content": PAGE_CONTENT,
    }

    if pages_list:
        page_id = pages_list[0]["id"]
        res = wm.wp_request(f"pages/{page_id}", method="POST", data=payload)
        action = "AKTUALISIERT"
    else:
        res = wm.wp_request("pages", method="POST", data=payload)
        action = "ERSTELLT"

    if not res or "error" in res:
        print(f"[FEHLER] Konnte Seite nicht speichern: {res}")
        sys.exit(1)

    page_data = res["data"]
    page_id = page_data["id"]
    page_link = page_data["link"]
    print(f"[OK] Unterseite {action}: ID {page_id} -> {page_link}")

    # Hauptmenü-Eintrag #9166 exakt wie Band-Portal (#9165) auf die interne Seite umstellen
    menu_payload = {
        "title": "Baalphemor-Gaming",
        "type": "post_type",
        "object": "page",
        "object_id": page_id,
        "url": page_link,
        "target": "",
        "status": "publish",
        "menus": 21,
        "parent": 0,
        "menu_order": 23,
    }
    m_res = wm.wp_request(f"menu-items/{MENU_ITEM_ID}", method="POST", data=menu_payload)
    if not m_res or "error" in m_res:
        print(f"[FEHLER] Menüpunkt {MENU_ITEM_ID} konnte nicht aktualisiert werden: {m_res}")
        sys.exit(1)
    print(
        f"[OK] Menüpunkt #{MENU_ITEM_ID} umgestellt auf interne Unterseite: "
        f"{m_res['data'].get('url')} (target={m_res['data'].get('target')!r})"
    )

    # Aktiven Reiter-Zustand für #menu-item-9166 im Header-Harmony-Widget (block-128) ergänzen
    raw_widget = (
        (widget_before or {})
        .get("data", {})
        .get("instance", {})
        .get("raw", {})
        .get("content", "")
    )
    if raw_widget and "li#menu-item-9166.current-menu-item" not in raw_widget:
        target_anchor = "    .main-navigation ul#primary-menu > li#menu-item-9165.current_page_item > a,\n"
        addition = (
            target_anchor
            + "    .main-navigation ul#primary-menu > li#menu-item-9166.current-menu-item > a,\n"
            + "    .main-navigation ul#primary-menu > li#menu-item-9166.current_page_item > a,\n"
        )
        if target_anchor in raw_widget:
            updated_widget = raw_widget.replace(target_anchor, addition, 1)
            w_res = wm.wp_request(
                "widgets/block-128",
                method="POST",
                data={"instance": {"raw": {"content": updated_widget}}},
            )
            if w_res and "error" not in w_res:
                print("[OK] Aktives Menü-Highlighting für #menu-item-9166 in block-128 ergänzt.")
            else:
                print(f"[WARNUNG] block-128 Update-Antwort: {w_res}")


if __name__ == "__main__":
    main()
