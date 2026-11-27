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
  .baal-bg-list li { margin-bottom: 0.32rem; }
  .baal-bg-list strong { color: #ffffff; }

  .baal-bg-card-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding-top: 0.7rem;
    border-top: 1px solid rgba(255, 255, 255, 0.07);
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
      <span class="baal-bg-tag">Eigene Spiele-Werkstatt</span>
      <span class="baal-bg-tag">Taktisches Echtzeitspiel Auritan</span>
      <span class="baal-bg-tag">D&amp;D-5E-Erweiterungen &amp; VTT-Assets</span>
    </div>
    <h1>BAALPHEMOR GAMING – Spiele, Auritan &amp; Tabletop-Assets</h1>
    <p class="baal-bg-lead">
      Neben Konzert-, Festival- und Videoproduktion entsteht unter <strong>BAALPHEMOR GAMING</strong> (<strong>baalphemor-gaming.de</strong>) meine unabhängige Spiele- und Rollenspiel-Schmiede.
      Auf dieser Seite erhältst du einen kompakten Überblick über unsere verschiedenen Bereiche – vom <strong>taktischen Echtzeitspiel in der Welt Auritan</strong> bis hin zu unseren <strong>Spielerweiterungen sowie grafischen und bewegten Spiele-Assets für Dungeons-&amp;-Dragons-Runden (5E-kompatibel)</strong>.
    </p>
    <div class="baal-bg-btns">
      <a class="baal-bg-btn baal-bg-btn-red" href="https://baalphemor-gaming.de" target="_blank" rel="noopener noreferrer">⚔️ Zum Spiele-Portal (baalphemor-gaming.de) ➔</a>
      <a class="baal-bg-btn baal-bg-btn-dark" href="https://baalphemor.itch.io" target="_blank" rel="noopener noreferrer">🎲 5E-Erweiterungen &amp; Assets auf Itch.io ➔</a>
      <a class="baal-bg-btn baal-bg-btn-dark" href="https://www.patreon.com/baalphemor" target="_blank" rel="noopener noreferrer">⭐ Gratis-Tokens &amp; VTT-Hub (Patreon) ➔</a>
    </div>
  </div>

  <div class="baal-bg-sec">
    <h2>Bereich 1: Das taktische Echtzeitspiel Auritan &amp; eigene Spiele</h2>
    <p class="baal-bg-sec-sub">Eigene düstere Fantasy-Welt mit überlegter Echtzeit-Taktik statt reinem Würfelglück – ergänzt um eigenständige Spiele und 3D-Werkzeuge.</p>
  </div>

  <div class="baal-bg-spotlight">
    <h3>⚔️ Taktisches Echtzeitspiel in der Welt Auritan</h3>
    <p>
      Das Herzstück unserer Spiele-Entwicklung ist die eigene Dark-Fantasy- und Steampunk-Welt <strong>Auritan</strong> (u.&nbsp;a. <em>Auritan: Seuchenwacht</em> &amp; <em>Auritan: Vanguard</em>).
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
      <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor-gaming.de/#projekte" target="_blank" rel="noopener noreferrer">Auritan auf baalphemor-gaming.de entdecken ➔</a>
      <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://auritan.de" target="_blank" rel="noopener noreferrer">Begleitwelt &amp; 2W12-Probe auf auritan.de ➔</a>
    </div>
  </div>

  <div class="baal-bg-grid-2">
    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Eigenständige Spiele &amp; Ideenwerkstatt</span>
        <h3>⚓ Maritime Flottenschlachten &amp; Zwischendurch-Projekte</h3>
        <p>
          Neben dem großen Langzeitprojekt rund um <em>Auritan</em> entstehen eigenständige, kompakte Taktikspiele für direkte Runden am Feierabend – darunter unsere <strong>Maritimen Flottenschlachten</strong> mit Breitseiten, Wind-Manövern und Kaperkommandos sowie kleine digitale Spielleiter-Werkzeuge.
        </p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor-gaming.de/#spielereien" target="_blank" rel="noopener noreferrer">Weitere Spieleprojekte ansehen ➔</a>
      </div>
    </article>

    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Schwester-Plattform für 3D-Figuren</span>
        <h3>⚒️ Miniaturen-Schmiede (3D-Druck ⇄ Virtueller Spieltisch)</h3>
        <p>
          Über unsere Plattform <strong>miniaturen-schmiede.de</strong> bereiten wir eigene 3D-Modelle in beide Richtungen auf: von der Druckdatei (<code>.STL</code>/<code>.OBJ</code>) zum fertigen Paket für <strong>Tabletop Simulator</strong> und <strong>Foundry VTT</strong> (inkl. Wunschfarben &amp; <em>Living-Miniature</em>-Atmung) – oder vom Spielmodell zur wasserdichten Druckdatei.
        </p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://miniaturen-schmiede.de" target="_blank" rel="noopener noreferrer">Zu miniaturen-schmiede.de ➔</a>
      </div>
    </article>
  </div>

  <div class="baal-bg-sec">
    <h2>Bereich 2: Dungeons &amp; Dragons (5E) – Spielerweiterung &amp; Spiele-Assets</h2>
    <p class="baal-bg-sec-sub">Spielfertiges Material für 5E-Rollenspielrunden am Tisch und auf virtuellen Spieltischen – sowohl als Buch-Erweiterung als auch als grafische und bewegte Assets.</p>
  </div>

  <div class="baal-bg-grid-2">
    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">1 · Die Spielerweiterung (Quellenheft &amp; Regeln)</span>
        <h3>📖 5E-Spielerweiterung: Die Hogrur / The Hogrur</h3>
        <p>
          Unsere mehrsprachige Rollenspiel-Erweiterung (<strong>Deutsch, Englisch, Französisch &amp; Spanisch</strong>) bringt die <strong>Hogrur</strong> – wandernde Feldschmiede, Schwarzpulver-Kanoniere und Hüter schwer gepanzerter Wagenburgen – an jeden 5E-kompatiblen Spieltisch:
        </p>
        <ul class="baal-bg-list">
          <li><strong>Spielbares 2×2-Volk &amp; Kämpfer-Unterklasse:</strong> Ausbalancierte Volksmerkmale, <em>Hogrur-Kanonier</em> (Stufe 3–18), Geschütz- &amp; Rückstoßregeln sowie angepasste Großwuchs-Ausrüstung.</li>
          <li><strong>Vollständige 5E-Werteblöcke:</strong> 4 direkt spielbare Beispiel-Charaktere und Gegner mit kompletten Statblocks und Taktiknotizen.</li>
          <li><strong>8 PDFs im Paket:</strong> Pro Sprache jeweils als <strong>Illustrierte Pergament-Edition</strong> und als tintensparende <strong>Druckfreundliche Edition</strong>.</li>
        </ul>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor.itch.io/the-hogrur-5e" target="_blank" rel="noopener noreferrer">📖 Zur 5E-Spielerweiterung (Itch.io) ➔</a>
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor-gaming.de/#ttrpg-assets" target="_blank" rel="noopener noreferrer">Vorschau im Portal ➔</a>
      </div>
    </article>

    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">2 · Grafische &amp; Bewegte Spiele-Assets (2D &amp; Animiert)</span>
        <h3>🎞️ Statische Grafik-Sets &amp; Animierte VTT-Tokens</h3>
        <p>
          Passend zur Erweiterung – oder frei nutzbar für eigene 5E- und Fantasy-Kampagnen – liefern wir sowohl klassische <strong>grafische Assets</strong> als auch <strong>bewegte Figuren und Spieltisch-Module</strong>:
        </p>
        <ul class="baal-bg-list">
          <li><strong>Grafische Assets (Statisch):</strong> Freigestellte 90°-Top-Down-Figuren (stehend &amp; am Boden/gefallen), Charakter-Porträts sowie runde und eckige Rahmen in bis zu <strong>6 Rüstungsfarben</strong> – inklusive <strong>kostenlosem Starter-Token-Set</strong>.</li>
          <li><strong>Bewegte Assets (Animiert &amp; Vertont):</strong> Flüssige <strong>VP9-Alpha-WebM-Animationen</strong> mit transparentem Hintergrund (<em>Atmen/Idle, Laufen, Nahkampf &amp; Kanonen-Salve</em> samt Rauch- und Mündungsfeuer-Effekten) plus synchronisierte <code>.ogg</code>-Sounds.</li>
          <li><strong>Fertige VTT-Anbindung:</strong> Spielfertige Pakete und Direkt-Manifeste für <strong>Foundry VTT</strong>, <strong>Owlbear Rodeo 2.0</strong> (inkl. eigener Live-Extension) und <strong>Fantasy Grounds Unity</strong>.</li>
        </ul>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor.itch.io/the-hogrur-5e-foundry-vtt" target="_blank" rel="noopener noreferrer">🎞️ Zum VTT- &amp; Animations-Paket (Itch.io) ➔</a>
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://www.patreon.com/baalphemor" target="_blank" rel="noopener noreferrer">⭐ Gratis-Tokens &amp; Abo-Stufen (Patreon) ➔</a>
      </div>
    </article>
  </div>

  <div class="baal-bg-sec">
    <h2>Alle Direktlinks zu unseren Stores &amp; VTT-Plattformen</h2>
  </div>

  <div class="baal-bg-grid">
    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Einmalkauf ohne Abo &amp; ohne DRM</span>
        <h3>🎲 Itch.io Store</h3>
        <p>Alle 5E-Quellenhefte, das Komplett-Bundle sowie die grafischen und animierten VTT-Asset-Pakete als direkter Sofort-Download (inkl. kostenloser Demo-Pakete).</p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://baalphemor.itch.io" target="_blank" rel="noopener noreferrer">baalphemor.itch.io öffnen ➔</a>
      </div>
    </article>

    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Gratis-Starter, Farbsets &amp; All-In-Module</span>
        <h3>⭐ Patreon VTT-Hub</h3>
        <p>Kostenlose Basis-PNG-Tokens für alle Free Member, gestaffelte Farb- und WebM-Animationspakete sowie ab 1 € Aufnahme in unsere <a href="https://www.baalphemor.de/supporter-liste/" style="color:#fca5a5; text-decoration:underline;">Supporter-Liste</a>.</p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-red baal-bg-btn-sm" href="https://www.patreon.com/baalphemor" target="_blank" rel="noopener noreferrer">patreon.com/baalphemor ➔</a>
      </div>
    </article>

    <article class="baal-bg-card">
      <div>
        <span class="baal-bg-card-kicker">Zentrale Heimat &amp; Direkt-Manifeste</span>
        <h3>🌐 BAALPHEMOR-GAMING.de</h3>
        <p>Das vollständige Spiele-Portal mit Einblicken in <em>Auritan</em>, den 1-Klick-Manifesten für <strong>Foundry VTT</strong> und unserer <strong>Owlbear Rodeo 2.0 Vault-Extension</strong>.</p>
      </div>
      <div class="baal-bg-card-actions">
        <a class="baal-bg-btn baal-bg-btn-dark baal-bg-btn-sm" href="https://baalphemor-gaming.de/#ttrpg-assets" target="_blank" rel="noopener noreferrer">Direkt zum 5E- &amp; VTT-Bereich ➔</a>
      </div>
    </article>
  </div>

  <p class="baal-bg-note">
    <strong>Rechtlicher Hinweis (5E-Kompatibilität):</strong> Unsere 5E-Erweiterungen und Spielwerte erscheinen unter der offenen Lizenz <em>System Reference Document 5.1 (CC-BY-4.0)</em> und sind kompatibel mit der 5. Edition von Dungeons &amp; Dragons. <em>Dungeons &amp; Dragons</em> ist eine eingetragene Marke von Wizards of the Coast LLC; es besteht keine geschäftliche Verbindung zu Wizards of the Coast.
  </p>

  <div class="baal-bg-cta">
    <div>
      <h3>Neugierig auf unsere Spielwelt oder die Tisch-Assets?</h3>
      <p>Schau direkt auf unserem Spiele-Portal vorbei, teste die kostenlosen Starter-Tokens oder schreib mir bei Fragen und Rückmeldungen.</p>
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
