/* ==========================================================================
   BAALPHEMOR GAMING — VTT-Schmiede Bilingual Switcher (DE / EN) & Side-Nav
   100 % lokal, 0 externe Bibliotheken, 0 Cookies (nur optionaler localStorage)
   ========================================================================== */
(function () {
  'use strict';

  const TRANSLATIONS = {
    en: {
      '.brand-title-sub': 'GAMING · OFFICIAL PORTAL',
      '#desktop-nav > a:nth-child(1)': 'Overview',
      '#desktop-nav > a:nth-child(2)': 'Shop',
      '#desktop-nav > a:nth-child(3)': 'VTT Forge',
      '#desktop-nav > a:nth-child(4)': 'Audio Dramas',
      '#desktop-nav > a:nth-child(5)': 'Loyalty Bonus',
      '#desktop-nav > a:nth-child(6)': 'PC Game',
      '#mobile-drawer .mobile-nav-links > a:nth-child(1)': 'Overview ➔',
      '#mobile-drawer .mobile-nav-links > a:nth-child(2)': 'Shop ➔',
      '#mobile-drawer .mobile-nav-links > a:nth-child(3)': 'VTT Forge ➔',
      '#mobile-drawer .mobile-nav-links > a:nth-child(4)': 'Audio Dramas ➔',
      '#mobile-drawer .mobile-nav-links > a:nth-child(5)': 'Loyalty Bonus ➔',
      '#mobile-drawer .mobile-nav-links > a:nth-child(6)': 'PC Game ➔',
      '.brand-sub': 'VTT Forge · Bespoke Craft &amp; VTT Enhancement',
      '#header-cta-btn': 'Request Commission',
      '#sidenav-header-title': 'Page Navigation',
      '[data-sidenav="top"]': '00 · Status &amp; Gifts',
      '[data-sidenav="werkstatt"]': '01 · Workshop',
      '[data-sidenav="leistungen"]': '02 · 4 Services',
      '[data-sidenav="showcase-hogrur"]': '03 · Unit &amp; HUD',
      '[data-sidenav="showcase-lager"]': '04 · Camp Scene',
      '[data-sidenav="showcase-oktart"]': '05 · Phase Magic',
      '[data-sidenav="story-und-audio"]': '06 · Story, Video &amp; Voice',
      '[data-sidenav="tarife-und-patreon"]': '07 · Pricing &amp; Tariffs',
      '[data-sidenav="wunschliste"]': '08 · Order / Request',
      '#sidenav-sub-heading': 'Package Guides',
      '#sidenav-link-4slot': '4-Slot Builder (39 €) &rarr;',
      '#sidenav-link-maps': 'Map Grid Guide (49–129 €) &rarr;',

      /* Top Traffic Light & Hero */
      '#ampel-kicker': 'WORKSHOP STATUS',
      '.hero-section .kicker-row .kicker-tag': 'BAALPHEMOR GAMING · PERSONAL VTT WORKSHOP',
      '.hero-title': 'Your Campaign Scene.<br><span>Forged Ready-to-Play with Dynamic Light, Phase Shifts &amp; Studio Sound.</span>',
      '.hero-lead': 'Got an unforgettable boss fight, a tense camp ambush, a custom unit, or a multi-stage ritual in mind — yet short on time after work to spend hours wiring walls, light cones, alpha WebMs, sound triggers, and VTT macros?',
      '.boutique-box h2': 'GM-to-GM Craftsmanship Instead of Cold Upload Bots',
      '.boutique-box p': 'I am <strong>Michael ("Baalphemor") Stahlschmidt</strong>, a Game Master of 15+ years and developer behind <em>Auritan</em>. In the VTT Forge, I intentionally take on only a small number of custom commissions. You never upload into an anonymous self-service bot: describe your idea in a few sentences, I personally review feasibility, and quote you a fixed all-in price with an honest delivery window.',
      '#hero-btn-showcases': 'Try Live Showcases',
      '#hero-btn-pricing': 'Fixed Prices &amp; Packages',
      '#craft-kicker': 'INSIDE THE FORGE',
      '#craft-heading': 'Workflow &amp; Quality Standards',
      '#hero-bullet-1': '<strong>Personal Coordination:</strong> Reply within 48 hours with a fixed all-in quote and realistic delivery window.',
      '#hero-bullet-2': '<strong>Zero-Fragile-Mods Core:</strong> Ready to play on native VTT Core without fragile third-party module chains.',
      '#hero-bullet-3': '<strong>1 Polish Revision Included:</strong> Tested live in your target VTT before handover (strictly digital file delivery).',
      '.hybrid-note': '<strong>Transparent Hybrid Craft:</strong> Custom 3D CAD, AI-assisted illustration and animation tools, manual compositing, Core macros, and custom REAPER sound design from one studio.',

      /* 4 Services */
      '#leistungen .section-head .kicker-tag': 'WHAT WE FORGE FOR YOUR TABLE',
      '#leistungen .section-head h2': 'Four Custom Services for Your Virtual Tabletop',
      '#leistungen .section-head p': 'Calibrated precisely to the 1-inch grid (<code>140 px / 280 px UHD</code> plus <code>70 px</code> direct ZIP), dependency-free and ready for game night.',
      '#srv-1-num': 'SERVICE 01 · MULTI-VTT PORTING',
      '#srv-1-title': 'System &amp; Platform Porting (VTT A to VTT B)',
      '#srv-1-desc': 'We port your <strong>own homebrew adventures, custom maps, handouts, and open SRD content</strong> (<code>D&amp;D 5E SRD 5.1</code> &amp; <code>Forged in the Dark</code>) cleanly across <strong>Foundry VTT</strong>, <strong>Fantasy Grounds Unity (<code>.mod</code>)</strong>, and <strong>Owlbear Rodeo / Universal VTT (<code>.dd2vtt</code>)</strong>.',
      '#srv-1-guard': '<strong>Copyright Safe:</strong> Strictly for your own works and open-license SRD content — no conversion of paid third-party publisher books (<a href="./agb.html">see Terms</a>).',
      '#srv-2-num': 'SERVICE 02 · MAP AWAKENING',
      '#srv-2-title': 'Map Enhancement: Walls, Doors, Light, Weather &amp; Audio',
      '#srv-2-desc': 'Turn a flat image into a ready-to-play battlefield: precision sight and movement walls, interactive doors, day/night/torch lighting, weather layers, and wall-muffled 48-kHz spatial sound zones.',
      '#srv-2-guard': '<strong>Private Map Protection:</strong> Your licensed map stays strictly private — third-party art is never published or resold (<a href="./agb.html">see Terms</a>).',
      '#srv-3-num': 'SERVICE 03 · LIVING UNITS &amp; SPELLS',
      '#srv-3-title': 'Animated Units, Faction Variants &amp; Custom Spells',
      '#srv-3-desc': 'Multi-state 2D WebM animations (breathing idle, grid walk, attack &amp; true 0-HP downed state in <code>VP9</code> &amp; <code>VP8-Alpha</code>) plus custom spells in our flexible 4-Slot Builder with studio sound.',
      '#srv-3-guard': '<strong>100 % In-House FX &amp; Audio:</strong> Ready to play without external FX subscriptions (<a href="./paket-einheiten-und-zauber.html">open 4-Slot Builder</a>).',
      '#srv-4-num': 'SERVICE 04 · BESPOKE ENCOUNTER MAPS',
      '#srv-4-title': 'Custom Encounter Scenes &amp; 1-Click Phase Shifts',
      '#srv-4-desc': 'Forged from scratch from your rough sketch or short brief — optionally with a dependency-free 1-click phase shift mid-combat (ritual, collapse, flood) while tokens and initiative stay intact.',
      '#srv-4-guard': '<strong>From Sketch to Full VTT:</strong> Calibrated grid spans from compact A4 rooms up to multi-floor locations (<a href="./paket-karten-und-schauplaetze.html">open Grid Guide</a>).',

      /* Showcases 1–3 */
      '#showcase-hogrur .section-head .kicker-tag': 'INTERACTIVE VTT SANDBOX · SHOWCASE 01',
      '#showcase-hogrur .section-head h2': 'Living Unit &amp; Token HUD: Hogrur Siege Cannoneer (5 States on Identical Stone Grid)',
      '#showcase-hogrur .section-head p': 'Use the thin VTT icons on the left, click the Hogrur token for the flanking Icon HUD, or click any square on the floor to march him there.',
      '#sc1-top-title': 'Unit Showcase · 2x2 Inch Siege Token',
      '#sc1-top-sub': 'Proportional 1:1 scaling on an identical 4x4 stone floor',
      '#sc1-stage-hud': '2. Breathing Idle · Use the left icons or click directly on the stone grid!',
      '#sc1-audio-lbl': 'Unit Audio (48 kHz .ogg · triggered via icons in image):',
      '#sc1-mute-btn': 'Mute',
      '#sc1-proof-t': 'Isolated VTT Alpha Originals:',
      '#sc1-proof-s': 'Ready-to-import <code>512x512</code> RGBA PNGs and true <code>VP9-Alpha</code> WebM.',
      '#sc1-dl-1': 'Standing (.png)',
      '#sc1-dl-2': 'Downed (.png)',
      '#sc1-dl-3': 'VP9-Alpha (.webm)',
      '#sc1-dl-soldaten4x4': 'Soldiers 4×4 Free Test Pack (0.00 €) ➔',

      '#showcase-lager .section-head .kicker-tag': 'INTERACTIVE VTT SANDBOX · SHOWCASE 02',
      '#showcase-lager .section-head h2': 'Dynamic Camp Scene (24x16): Lighting, Weather, Ransacked Raid Phase &amp; Foundry Scene',
      '#showcase-lager .section-head p': 'Switch time of day, campfire, rain, the ransacked camp phase, and spatial sound pins directly via the icons on the map — including the real Foundry v12 <code>scene.json</code> and Universal VTT <code>.dd2vtt</code>.',
      '#sc2-top-title': 'Scene Enhancement · Forest Clearing (24x16 Squares / 3360x2240 px · 140 px UHD)',
      '#sc2-top-sub': '172 Sight Walls · 3 Tent Doors · Torch Light · Ransacked Phase &amp; Sound Pins',
      '#sc2-stage-hud': 'Daylight · Switch light, rain &amp; ransacked phase via the left icons or click the pins on the map!',
      '#sc2-audio-lbl': 'Map Spatial Audio (48 kHz .ogg · via map pins &amp; icons):',
      '#sc2-audio-stop': 'Mute',
      '#sc2-proof-t': 'Real VTT Scene Export (0 External Mods):',
      '#sc2-proof-s': 'Sight walls (<code>walls</code>), torch light (<code>lights</code>), and audio pins (<code>sounds</code>) included.',
      '#sc2-dl-modzip': 'Foundry Demo Module (.zip)',
      '#btn-inspect-foundry': 'Inspect Foundry scene.json',
      '#btn-inspect-uvtt': 'Inspect Universal .dd2vtt',
      '#sc2-dl-json': 'Download scene.json',
      '#sc2-dl-uvtt': 'Download .dd2vtt',

      '#showcase-oktart .section-head .kicker-tag': 'INTERACTIVE VTT SANDBOX · SHOWCASE 03',
      '#showcase-oktart .section-head h2': 'Multi-Stage Ritual &amp; Phase Magic: Oktart Leyline Seal (Mid-Combat)',
      '#showcase-oktart .section-head p': 'Switch 3 combat phases via the thin left-corner icons — centered on the stone seal with living arcane lightning, Dual-Alpha WebMs (<code>VP9</code> + <code>VP8</code>), and zero-dependency Core macro.',
      '#sc3-top-title': 'Phase &amp; Ritual Magic · Oktart Seal (1200x800 px + 512x512 Alpha Circle)',
      '#sc3-top-sub': 'Tokens, initiative &amp; fog of war stay 100 % intact during phase switches',
      '#sc3-stage-hud': '1. Dormant Oktart Seal · Switch ritual phases via the 3 left-hand icons!',
      '#sc3-audio-lbl': 'Ritual Spatial Audio (48 kHz .ogg · follows phase icons in image):',
      '#sc3-chip-mute': 'Mute',
      '#sc3-proof-t': 'Dual-WebM Alpha (VP9 + VP8) &amp; Core Macro:',
      '#sc3-proof-s': 'For Foundry VTT v12–v14, Owlbear Rodeo, and Fantasy Grounds Unity (<code>V_VP8</code>).',
      '#btn-inspect-macro': 'Inspect Core Macro (.js)',
      '#sc3-dl-macro': 'Download Macro (.js)',

      /* Story, 2.5D Cutscenes & AI Voice Studio */
      '#story-sec-kicker': 'NEW IN THE FORGE · NARRATED TABLE DROPS &amp; ANIMATED CHARACTER SCENES',
      '#story-sec-title': 'Narrated RPG Scenes, Custom Voice Work &amp; 2.5D Story Cutscenes',
      '#story-sec-lead': 'From a crackling campfire prologue and voiced letter handouts to an animated 2.5D character cutscene with subtitles and <code>48-kHz</code> spatial audio — phonetically tuned to the names and lore of your fantasy world.',
      '#story-vid-kicker': 'ANIMATED CUTSCENE · CHARACTERS, TEXT &amp; SOUND',
      '#story-vid-title': '2.5D Scene Art &amp; Chapter Intros Featuring Your Characters',
      '#btn-play-story-cutscene': 'Play Cutscene with Sound',
      '#story-vid-meta': '<code>16:9 WebM</code> · <code>48-kHz</code> Voice &amp; Campfire',
      '#story-vid-desc': 'I animate your party characters, villains, or key campaign art into an atmospheric <strong>2.5D motion cutscene</strong> (camera drift, fire/fog particles, chapter title &amp; subtitles, voiced narration, and multi-track sound) — ready to play in Foundry VTT, Fantasy Grounds, OBS, or right at the table.',
      '#story-vid-price-hint': '<strong>Price on Request / Custom Quote</strong> · Scoped individually in a free intro consultation',
      '#btn-prefill-story-vid': 'Inquire (Free Intro Chat)',
      '#story-aud-kicker': '3 AUDIO SAMPLES (48 KHZ) · AI VOICES WITH LORE PHONETICS',
      '#story-aud-title': 'Narrators, Voiced Handouts &amp; Multi-Track Soundscapes',
      '#demo-a1-t': '01 · Narrator by a Crackling Campfire (18 s)',
      '#demo-a1-s': 'Warm Chronicler · Custom fantasy name phonetics (<em>Balurea, Crowspur, Oktart</em>)',
      '#demo-a2-t': '02 · Voiced Scholar Letter Handout in Night Rain (18 s)',
      '#demo-a2-s': 'Female Chronicler · Journal &amp; clue handout with rain &amp; hearth ambience',
      '#demo-a3-t': '03 · Ancient Boss &amp; Tomb Voice in Catacomb Reverb (15 s)',
      '#demo-a3-s': 'Villain Monologue · Deep stone reverb &amp; gate thunder before a boss fight',
      '#story-ai-guard': '<strong>Transparent AI &amp; Audio Studio Workflow:</strong> Voices are crafted in our commercially licensed hybrid AI voice pipeline, <strong>manually tuned via custom pronunciation &amp; phonetic training to your fantasy world’s proper nouns</strong>, and mixed multi-track in REAPER (delivered both with and without background ambience). Zero cloning of third-party real voice actors; strictly for your own or open-license GM texts (<a href="./agb.html">see Terms</a>).',
      '#story-aud-price-hint': '<strong>Price on Request / Custom Quote</strong> · Scoped to text length, voice count &amp; soundscape in a free intro chat',
      '#btn-prefill-story-aud': 'Inquire (Free Intro Chat)',
      '#vl-sec-kicker': 'BREATHING CHARACTER TOKENS, VOICELINES &amp; SPELL TRIGGERS · 3 INTERACTIVE LIVE DEMOS',
      '#vl-sec-title': 'Link Breathing Idle VTT Figures with Speech Bubbles, Voicelines &amp; Light/Spell Effects',
      '#vl-sec-desc': 'All three figures gently breathe in their idle stance. Click any token or button: a pulsing typing bubble (<code>• • •</code>) appears first, unfolds into the spoken line, and triggers the synchronized <code>48-kHz</code> voice — plus the golden light orb and flickering torchlight on the Magistra.',
      '#vl-c1-title': '01 · Bulwark Gatekeeper',
      '#vl-c1-sub': 'Breathing Idle Stance · Bridge lockdown &amp; armor shift',
      '#vl-c2-title': '02 · Northern Giant (3×3 Boss)',
      '#vl-c2-sub': 'Breathing Boss Token · Deep booming giant bass &amp; stomp',
      '#vl-c3-title': '03 · Rune Magistra (Light Spell)',
      '#vl-c3-sub': 'Breathing Idle Stance · Conjures light orb with torchlight',
      '#vl-tech-note': '<strong>Foundry VTT (v12–v14 Core, 0 add-on modules):</strong> Our included 1-click Core macro links your breathing character token directly to a live floating text speech bubble (<code>canvas.hud.bubbles.say</code>), synchronized <code>48-kHz</code> audio for all players, and optional light/spell triggers (like the torchlight aura on <em>“Let there be light!”</em>).<br><strong>Honest Framing for Fantasy Grounds Unity, Owlbear Rodeo 2.0 &amp; Roll20:</strong> Plain image/WebM tokens do not execute custom JavaScript for floating canvas text bubbles there (Roll20 would require a costly Pro API subscription). So buyers on those systems never miss out, we additionally include an <strong>animated Dual-Alpha speech-bubble overlay (<code>.webm</code> with pulsing <code>• • •</code> dots)</strong> to place on the grid alongside the finished <code>.ogg</code> / <code>.mp3</code> voicelines for their jukebox or sound triggers.',
      '#vl-scope-note': '<strong>Pre-Assessment Brief in the Form — Price by Agreement in a Free Intro Consultation:</strong> Because scope and studio effort vary individually on these packages, please type a short description into the inquiry form below covering <strong>who or what should appear, which lines/voices should be spoken, and which light, sound, or spell effects you want included</strong>. That lets me evaluate your idea upfront before our first free consultation.',
      '#vl-price-hint': '<strong>Price on Request</strong> · Tailored quote based on your exact scope',
      '#btn-prefill-vl': 'Request Free Intro Consultation',

      /* Pricing & 3-Panel Row */
      '#tarife-und-patreon .section-head .kicker-tag': 'TRANSPARENT FIXED PRICING (INCL. 1 POLISH REVISION)',
      '#tarife-und-patreon .section-head h2': 'Fixed Prices &amp; Tariff Choice',
      '#tarife-und-patreon .section-head p': 'No hourly surprises and no mandatory subscription: open any package link below for full grid spans and the interactive 4-Slot Builder.',
      '#th-col-1': 'Package',
      '#th-col-2': 'Short Summary &amp; Package Guide',
      '#link-explain-community': 'Community Forge (-25 %) *',
      '#th-explain-sub': '* Explained right below ↓',
      '#th-col-4': 'Exclusive Tariff',
      '#tr-s-title': 'Unit, Spell or Special Attack',
      '#tr-s-desc': '<strong>4-Slot Builder:</strong> Mix &amp; match 4 flexible slots across custom spells (1 slot each) and unit animation states (idle, walk, attack, 0-HP).',
      '#tr-s-link': 'Open Package Guide &amp; 4-Slot Builder &rarr;',
      '#tr-m-title': 'Map Awakening (1 Level)',
      '#tr-m-desc': 'Your existing licensed map (up to <code>32x24 squares</code>) equipped ready-to-play with sight walls, doors, light, weather &amp; spatial audio.',
      '#tr-m-link': 'Open Package Guide &amp; Grid Scale &rarr;',
      '#tr-m-na': 'Not applicable<br>(private customer map)',
      '#tr-l-title': 'Complete Custom Encounter Scene',
      '#tr-l-desc': 'Newly forged 1-level encounter map from your sketch/idea (up to <code>32x24 squares</code>) incl. day, night, firelight, weather, walls &amp; audio.',
      '#tr-l-link': 'Open Package Guide &amp; Grid Scale &rarr;',
      '#tr-xl-title': 'Multi-Level / 3-Pack / Porting',
      '#tr-xl-desc': 'Large battleground up to <code>44x32 squares</code> (~1,400 cells): 2–3 building floors, 3 compact A3 scenes, or homebrew/SRD porting.',
      '#tr-xl-link': 'Open Package Guide &amp; Multi-Level Details &rarr;',
      '#tr-audio-title': 'Bespoke Voiceline, Token-Audio &amp; Story Package',
      '#tr-audio-desc': '<strong>Dynamic by Wish &amp; Effort:</strong> Breathing idle character token with custom AI voicelines, speech-bubble &amp; light/spell triggers, voiced handouts/audio scenes, or <code>2.5D</code> story cutscenes. Simply enter your brief (figure/scene, spoken lines &amp; desired effects) in the inquiry form below so I can pre-evaluate effort ahead of our <strong>free intro consultation</strong>.',
      '#tr-audio-link': 'Test Live Demos (Speech Bubbles, Light Spell &amp; 2.5D Cutscene) Above &uarr;',
      '#tr-audio-price': 'Price by Agreement',
      '#tr-audio-na': 'Free Intro Consultation',
      '#tr-audio-btn': 'Request Intro Chat',
      '#tr-b2b-title': 'Large Commissions &amp; Long-Term Partnerships',
      '#tr-b2b-desc': 'Full campaign modules (<code>&gt; 1,400 squares</code>), ongoing Actual-Play stream support, or indie/publisher partnerships.',
      '#tr-b2b-price': 'Custom Project Quote',
      '#tr-b2b-btn': 'Request Partnership',

      '#p3-excl-kick': '100 % PRIVATE &amp; CONFIDENTIAL',
      '#p3-excl-title': 'Exclusive Craft',
      '#p3-excl-desc': 'For secret campaign originals, streams with custom IP, or privately enhancing your own licensed maps (<a href="./agb.html">see Terms</a>).',
      '#p3-excl-list': '<li><strong>100 % Vault Holdback:</strong> Never published on Patreon, in shops, or in public showcases.</li><li><strong>Confidential Handover:</strong> Tailored exclusively for your private tabletop group.</li>',
      '#p3-excl-btn': 'Request Exclusive Tariff',
      '#p3-comm-kick': '* -25 % TARIFF EXPLAINED',
      '#p3-comm-title': 'Community Forge',
      '#p3-comm-desc': 'For generic motifs free of third-party IP: pay less upfront because BAALPHEMOR GAMING may later reuse the anonymized asset (<a href="./agb.html">see Terms</a>).',
      '#p3-comm-list': '<li><strong>25 % Direct Savings:</strong> Deducted right off the final price — no subscription required.</li><li><strong>+2 % / +5 % / +8 % Forge Coin Cashback for active Patrons:</strong> Credited directly to your portal Vault (see panel on the right).</li>',
      '#p3-comm-btn': 'Request Community Tariff',
      '#p3-pat-kick': 'PATREON · CENTRAL VAULT DELIVERY',
      '#p3-pat-title': 'Patreon &amp; Forge Pass',
      '#p3-pat-desc': 'All Patreon perks, Armory downloads, the cutoff-based Forge Pass (when active upon release), and your Coin Cashback are delivered centrally via your login on <code>baalphemor-gaming.de</code> (<a href="./agb.html">see Terms</a>):',
      '#p3-pat-list': '<li><strong>From 1 € / month:</strong> Project support &amp; exclusive Patreon Loyalty Points (<code>1 € = 1 LP</code>; shop purchases &amp; commissions grant <code>0 LP</code>).</li><li><strong>From 4 € / month:</strong> Armory, <strong>7-day Forge Pass</strong> from release, <strong>+2 % Cashback</strong>, plus <strong>Double Cashback (+4 %)</strong> on Shop releases of the last <strong>7 days</strong>.</li><li><strong>From 7 € / month:</strong> Armory, <strong>30-day Forge Pass</strong> from release, <strong>+5 % Cashback</strong>, plus <strong>Double Cashback (+10 %)</strong> on Shop releases of the last <strong>30 days</strong>.</li><li><strong>From 12 € / month:</strong> Armory, <strong>60-day Forge Pass</strong> (<code>280 px</code> / <code>300 DPI</code>), <strong>+8 % Cashback</strong>, plus <strong>Double Cashback (+16 %)</strong> on Shop releases of the last <strong>60 days</strong>.</li>',
      '#p3-pat-btn': 'Visit Patreon (@baalphemor)',

      /* Unified Gift Forge Scroll & Coin Packs (Custom Amount from 10 EUR, up to +12 % Bonus) */
      '#gift-sec-kicker': 'GIFT FORGE SCROLL &amp; FORGE COIN PACKS · CUSTOM AMOUNT FROM 10 € · UP TO +12 % BONUS COINS',
      '#gift-sec-title': 'Forge Coins &amp; Gift Forge Scroll — Bundle Packs with up to +12 % Bonus',
      '#gift-sec-desc': 'Top up Forge Coins from <strong>10 € (= 1,000 Coins)</strong> for low-priced single assets, custom commissions, or as an A4 parchment gift certificate. <strong>Tiered bonus by reached threshold:</strong> <strong>+5 %</strong> from <code>25 €</code>, <strong>+10 %</strong> from <code>50 €</code>, and <strong>+12 % free bonus coins</strong> from <code>100 €</code> (custom amounts always receive the percentage of the reached lower tier, e.g. <code>20 € = 2,000 C.</code>, <code>40 € = 4,200 C.</code>, <a href="./agb.html">see Terms</a>). <strong style="color: #8bf0be;" id="gift-promo-inline" hidden></strong>',
      '#gift-eur-lbl': 'Amount (€):',
      '[data-quick-gift-eur="10"]': '10 € (1,000 C.)',
      '#coin-voucher-tpl-btn': 'A4 Parchment Certificate',
      '#coin-voucher-order-btn': 'Order Coins / Forge Scroll',
      '#lbl-inq-gift-eur': '5a. Desired Amount in € (10–500 € · from 25 € +5 % · from 50 € +10 % · from 100 € +12 % Bonus) *',

      /* Form, Footer & Legal Modal */
      '#wunschliste .section-head .kicker-tag': 'ORDER AS GUEST WITHOUT LOGIN OR WITH PERMANENT ACCOUNT &amp; PATREON',
      '#wunschliste .section-head h2': 'Request a Scene or Order a Gift Voucher',
      '#wunschliste .section-head p': 'Order or inquire directly <strong>as a Guest without a password</strong> — or sign in optionally (including <strong>Login with Patreon</strong> for central Vault downloads, the <strong>Forge Pass</strong>, and <strong>+2 % / +5 % / +8 % Coin Cashback from 4 €</strong> on <code>baalphemor-gaming.de</code>).',
      '#subpage-prefill-banner': '<strong>Package Loadout Transferred:</strong> Your configuration is pre-filled below — simply add your name, e-mail, and 1–2 short style notes.',
      '#mode-btn-guest': 'Order as Guest (No Login)',
      '#mode-btn-account': 'With Account',
      '#form-patreon-btn': 'Log in with Patreon (4 €+ Perk)',
      'label[for="inq-name"]': '1. Your Name or GM Alias *',
      'label[for="inq-email"]': '2. Your E-Mail Address for Reply / Voucher *',
      'label[for="inq-category"]': '3. What Is Your Order or Request About? *',
      'label[for="inq-vtt"]': '4. Target VTT Platform *',
      'label[for="inq-tariff"]': '5. Chosen Package / Forge Scroll / Coin Voucher *',
      'label[for="inq-code"]': 'Optional: Promo or Forge Coin Voucher Code',
      '#btn-check-code': 'Check',
      'label[for="inq-desc"]': '6. Describe Your Idea Briefly (3–5 Sentences) *',
      '#chk-single-text': 'My request infringes no third-party publisher/trademark rights; I have noted the withdrawal &amp; privacy notices (<a href="./agb.html" target="_blank">see Terms</a>). *',
      '#form-submit-btn': 'Submit Now (As Guest or With Account)',
      '#form-direct-note': 'Direct submission to BAALPHEMOR Forge Vault (<code>0</code> third-party trackers)',
      '#inquiry-copy-btn': 'Copy Receipt',
      '#inquiry-mailto-link': 'Optional E-Mail Copy',
      '#ft-brand': 'BAALPHEMOR GAMING · VTT Forge',
      '#ft-sub': 'Michael Stahlschmidt · Limbecker Straße 13 · 44388 Dortmund, Germany · Small Business (§ 19 UStG) · 0 Ad Trackers',
      '#ft-portal': 'Main Portal',
      '#ft-ranks': 'Loyalty Bonus &amp; Supporter List',
      '#ft-agb': 'Terms &amp; Withdrawal',
      '#btn-open-legal': 'Imprint &amp; Legal',
      '#legal-modal-title': 'Imprint (§ 5 DDG) &amp; Legal Summary',
      '#legal-p-1': '<strong>Legal Notice (§ 5 DDG &amp; § 18 Abs. 2 MStV):</strong><br>Michael Stahlschmidt (BAALPHEMOR GAMING), Limbecker Straße 13, 44388 Dortmund, Germany · Phone: +49 170 4003003 · E-Mail: info@baalphemor.de · Small Business (§ 19 UStG).',
      '#legal-p-2': '<strong>Copyright, Usage &amp; Tariff Terms:</strong> All copyright and neighboring rights (including REAPER audio and AI-assisted hybrid workflow) as well as Exclusive vs. Community Forge rules are governed by our Terms (<a href="./agb.html">see Terms</a>).',
      '#legal-p-3': '<strong>Zero-Tracking Privacy:</strong> 0 external ad pixels, 0 Google Fonts CDNs, 0 third-party cookies.',
      '#legal-agb-btn': 'Open &amp; Print Full Terms &amp; Withdrawal Policy',

      /* Account & Vault Modal */
      '#vault-modal-title': 'BAALPHEMOR GAMING Account &amp; Forge Vault',
      '#vault-umbrella-note': 'One unified account for the VTT Forge, Shop, and future BAALPHEMOR GAMING releases — use only the modules you want, or order anytime as a Guest without an account.',
      '#vault-pat-hero-t': '1-Click Sign-In with Patreon (@baalphemor)',
      '#vault-pat-hero-d': 'Central delivery on <code>baalphemor-gaming.de</code>: Detects your Patreon tier (<strong>4 € / 7 € / 12 €</strong>) for Armory, <strong>Forge Pass (7 / 30 / 60 days)</strong>, <strong>+2 / +5 / +8 % Cashback</strong>, and Double Cashback on Shop releases of the last <strong>7 / 30 / 60 days</strong>.',
      '#vault-pat-hero-btn': 'Log in with Patreon',
      '#vtab-login': 'Permanent Login',
      '#vtab-register': 'Create Account',
      '#vtab-reset': 'Forgot Password',
      '#vlbl-login-mail': 'E-Mail Address *',
      '#vlbl-login-pw': 'Password *',
      '#vbtn-login-submit': 'Sign In to Account',
      '#vlbl-reg-name': 'Name / GM Alias *',
      '#vlbl-reg-mail': 'E-Mail Address *',
      '#vlbl-reg-pw': 'Choose Permanent Password (min. 8 chars) *',
      '#vlbl-reg-terms': 'I agree to creating an account and have noted the privacy notices (<a href="./agb.html" target="_blank">see Terms</a>). *',
      '#vbtn-reg-submit': 'Create Permanent Account',
      '#vlbl-rst-mail': 'Account E-Mail Address *',
      '#btn-req-pw-reset': 'Send Code',
      '#vlbl-rst-code': '6-Digit Reset Code *',
      '#vlbl-rst-pw': 'New Password (min. 8 chars) *',
      '#vbtn-rst-submit': 'Save New Password',
      '#vdash-active-lbl': 'Active Account',
      '#vdash-patreon-sync': 'Link / Verify Patreon',
      '#btn-vault-logout': 'Sign Out',
      '#vdash-verify-txt': 'Verify e-mail (also links any prior guest orders)',
      '#vdash-verify-btn': 'Verify',
      '#vkpi-1-lbl': 'Forge Coin Vault',
      '#vkpi-2-lbl': 'Patreon Benefit',
      '#vkpi-3-lbl': 'Orders &amp; Vouchers',
      '#vkpi-3-sub': 'Incl. voucher purchases',
      '#vdash-redeem-h': 'Redeem Forge Coin Voucher',
      '#vdash-redeem-btn': 'Credit Coins',
      '#btn-jump-buy-coins': 'Buy Voucher',
      '#vdash-armory-h': 'Your Patreon Perks in the Vault (Forge Pass, LP Models &amp; Armory)',
      '#vdash-orders-h': 'My Commissions &amp; Voucher Orders'
    }
  };

  const SELECT_OPTIONS_EN = {
    '[data-cat-key="map_awaken"]': 'Map Enhancement (Walls, Light, Weather & Sound)',
    '[data-cat-key="unit_spell_4slot"]': 'Animated Unit / Token + Studio Sound',
    '[data-cat-key="custom_spell"]': 'Custom Spell / 1-Click Phase Shift',
    '[data-cat-key="custom_scene"]': 'Complete Custom Encounter Scene from Sketch/Idea',
    '[data-cat-key="story_audio_video"]': 'Bespoke Voiceline, Token-Audio or 2.5D Story Package',
    '[data-cat-key="multilevel_port"]': 'Homebrew / 5E SRD Multi-VTT Porting',
    '[data-cat-key="b2b_campaign"]': 'Large Commission / Long-Term Partnership (Campaign, Stream, Indie)',
    '[data-cat-key="gift_scroll"]': 'Gift Forge Scroll / Forge Coin Certificate (Custom Amount from 10 €)',

    '[data-vtt-key="foundry"]': 'Foundry VTT (v12–v14 Core without fragile third-party mods)',
    '[data-vtt-key="fgu"]': 'Fantasy Grounds Unity (.mod incl. LoS & VP8-Alpha)',
    '[data-vtt-key="owlbear"]': 'Owlbear Rodeo 2.0 / Universal VTT (.dd2vtt)',
    '[data-vtt-key="roll20"]': 'Roll20 Direct ZIP (70 px) / Multi-VTT Bundle',
    '[data-vtt-key="audio_video_any"]': 'Platform-Agnostic (.ogg / .mp3 / 16:9 .webm & .mp4 for VTT, Stream & Table)',

    '[data-pkg-key="L_COMM"]': 'Tier L — Custom Scene up to 32x24 / ~DIN A2 (69.00 € Community -25 %)',
    '[data-pkg-key="L_EXCL"]': 'Tier L — Custom Scene up to 32x24 / ~DIN A2 (92.00 € Exclusive)',
    '[data-pkg-key="M_49"]': 'Tier M — Map Awakening up to 32x24 / ~DIN A2 (49.00 € Fixed Price)',
    '[data-pkg-key="S_COMM"]': '4-Slot Unit & Spell Builder (39.00 € Community -25 %)',
    '[data-pkg-key="S_EXCL"]': '4-Slot Unit & Spell Builder (52.00 € Exclusive)',
    '[data-pkg-key="XL_COMM"]': 'Tier XL — Multi-Level / 3-Pack up to 44x32 / ~1,400 sq (129.00 € Community -25 %)',
    '[data-pkg-key="XL_EXCL"]': 'Tier XL — Multi-Level / 3-Pack up to 44x32 / ~1,400 sq (169.00 € Exclusive)',
    '[data-pkg-key="VOICELINE_AUDIO_CUSTOM"]': 'Bespoke Voiceline, Token-Audio & Story Package (Price by Agreement in Free Intro Consultation)',
    '[data-pkg-key="B2B"]': 'Large Commission / Partnership (> 1,400 squares, Series, Streamer/B2B)',
    '[data-pkg-key="GIFT_CUSTOM"]': 'Gift Forge Scroll / Forge Coin Pack (Custom Amount from 10.00 € · from 25 € +5 % · from 50 € +10 % · from 100 € +12 % Bonus)'
  };

  const PLACEHOLDERS_EN = {
    '#inq-name': 'e.g. Tobias / Greywatch Party',
    '#inq-email': 'name@example.com',
    '#inq-code': 'e.g. SM-XXXX-XXXX-XXXX',
    '#inq-desc': 'Example: For our campaign finale in February, I need a rainy river ford with a watchfire, collapsible wooden footbridge, and a siege cannoneer boss for Foundry VTT...',
    '#vault-login-email': 'name@example.com',
    '#vault-login-pw': 'At least 8 characters',
    '#vault-reg-name': 'e.g. Markus / Greywatch',
    '#vault-reg-email': 'name@example.com',
    '#vault-reg-pw': 'Choose a strong password',
    '#vault-reset-email': 'name@example.com',
    '#vault-verify-code': '6-digit code',
    '#vault-redeem-code': 'Enter voucher code (SM-XXXX-XXXX-XXXX)'
  };

  const TITLE_MAP_EN = {
    'Kundenkonto, Patreon-Login & Schmiedemünzen-Tresor öffnen': 'Open Account, Patreon Login & Forge Coin Vault',
    'Seitenmenü ein-/ausklappen': 'Toggle side navigation',
    '1 · Statisches Vorher-Standbild': '1 · Static Before Image',
    '2 · Atem-Idle vor Ort (Live)': '2 · Breathing Idle Loop (Live)',
    '3 · Raster-Marsch (oder Feld anklicken)': '3 · Grid Walk (or click a floor tile)',
    '4 · Hogrur schießt! (Mündungsblitz + 48-kHz-Sound)': '4 · Fire Volley! (Muzzle Flash + 48-kHz Audio)',
    'Trommel nachladen (48-kHz-Sound)': 'Reload Drum (48-kHz Audio)',
    '5 · Knockdown / Am Boden (0 TP)': '5 · True 0-HP Downed State',
    'Statisches Vorher-Standbild': 'Static Before Image',
    'Atem-Idle vor Ort': 'Breathing Idle Loop',
    'Raster-Marsch': 'Grid Walk',
    'Hogrur schießt! (48 kHz)': 'Fire Volley! (48 kHz)',
    'Trommel nachladen (48 kHz)': 'Reload Drum (48 kHz)',
    'Knockdown / Am Boden (0 TP)': 'True 0-HP Downed State',
    'Taglicht (Klare Sichtlinien)': 'Daylight (Clear Sightlines)',
    'Mondnacht (Reduzierte Sicht)': 'Moonlit Night (Reduced Vision)',
    'Intaktes Lager: Nacht + Flackerndes Lagerfeuer': 'Intact Camp: Night + Flickering Campfire',
    'Regen-Wetter-Overlay & Regengeprassel an / aus': 'Toggle Rain Weather Overlay & Audio',
    'Phasenwechsel: Geplünderter & verwüsteter Lagerplatz an / aus': 'Toggle Phase Shift: Ransacked & Raided Camp',
    'Verknüpfte Raumklang-Radien (AmbientSounds) auf der Karte ein-/ausblenden': 'Toggle Linked Spatial Sound Radii (AmbientSounds)',
    'Klick auf Symbole zum Schalten von Türen, Feuer und Raumklang': 'Click pins to toggle doors, campfire, and spatial audio',
    'Zelt 1 Tür öffnen / schließen': 'Toggle Tent 1 Door',
    'Zelt 2 Tür öffnen / schließen': 'Toggle Tent 2 Door',
    'Zelt 3 Tür öffnen / schließen': 'Toggle Tent 3 Door',
    'Lagerfeuer-Licht & Rast-Klangquelle umschalten': 'Toggle Campfire Light & Rest Audio',
    'Verknüpfter Karten-Sound: Bedrohung im Gebüsch (48 kHz)': 'Linked Spatial Sound: Threat in the Brush (48 kHz)',
    'Taglicht': 'Daylight',
    'Mondnacht': 'Moonlit Night',
    'Lagerfeuer + Rastklang': 'Campfire + Rest Audio',
    'Regen-Wetter an / aus': 'Toggle Rain Weather',
    'Geplünderter & verwüsteter Lagerplatz an / aus': 'Toggle Ransacked Camp Phase',
    'Bedrohung im Gebüsch (48 kHz)': 'Threat in the Brush (48 kHz)',
    'Phase 1 · Ruhend (Kalter Steinsaal)': 'Phase 1 · Dormant (Cold Stone Hall)',
    'Phase 2 · Aktives Vitriol-Siegel (Zentrierter Runen-Puls)': 'Phase 2 · Active Vitriol Seal (Centered Rune Pulse)',
    'Phase 3 · Arkane Überladung & lebende Lichtbögen (+ 48-kHz-Sound)': 'Phase 3 · Arcane Overload & Living Arcs (+ 48-kHz Audio)',
    'Klick oder Rechtsklick für Phasen-Icon-Ring': 'Click or right-click for phase icon ring',
    'Phase 1 · Ruhend': 'Phase 1 · Dormant',
    'Phase 2 · Aktives Vitriol-Siegel': 'Phase 2 · Active Vitriol Seal',
    'Phase 3 · Arkane Überladung & Blitze': 'Phase 3 · Arcane Overload & Lightning',
    'Schließen': 'Close'
  };

  const origDE = new Map();
  const origOptDE = new Map();
  const origPhDE = new Map();
  const origTitleAttrDE = new Map();
  let origTitleDE = '';
  let currentLang = 'de';

  function cacheGermanOriginals() {
    if (!origTitleDE) origTitleDE = document.title;
    Object.keys(TRANSLATIONS.en).forEach((sel) => {
      const el = document.querySelector(sel);
      if (el && !origDE.has(sel)) {
        origDE.set(sel, el.innerHTML);
      }
    });
    Object.keys(SELECT_OPTIONS_EN).forEach((sel) => {
      const el = document.querySelector(sel);
      if (el && !origOptDE.has(sel)) {
        origOptDE.set(sel, el.textContent);
      }
    });
    Object.keys(PLACEHOLDERS_EN).forEach((sel) => {
      const el = document.querySelector(sel);
      if (el && !origPhDE.has(sel)) {
        origPhDE.set(sel, el.getAttribute('placeholder') || '');
      }
    });
    document.querySelectorAll('[title]').forEach((el) => {
      if (!origTitleAttrDE.has(el)) {
        origTitleAttrDE.set(el, el.getAttribute('title') || '');
      }
    });
  }

  function applyLanguage(lang) {
    cacheGermanOriginals();
    currentLang = (lang === 'en') ? 'en' : 'de';
    document.documentElement.lang = currentLang;
    document.title = (currentLang === 'en')
      ? 'VTT Forge | BAALPHEMOR GAMING — Custom VTT Scenes, Units & Phase Magic'
      : origTitleDE;

    Object.entries(TRANSLATIONS.en).forEach(([sel, enHtml]) => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.innerHTML = (currentLang === 'en') ? enHtml : (origDE.get(sel) || el.innerHTML);
    });

    Object.entries(SELECT_OPTIONS_EN).forEach(([sel, enTxt]) => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.textContent = (currentLang === 'en') ? enTxt : (origOptDE.get(sel) || el.textContent);
    });

    Object.entries(PLACEHOLDERS_EN).forEach(([sel, enPh]) => {
      const el = document.querySelector(sel);
      if (!el) return;
      el.setAttribute('placeholder', (currentLang === 'en') ? enPh : (origPhDE.get(sel) || ''));
    });

    document.querySelectorAll('.js-vol-lbl').forEach((lbl) => {
      lbl.textContent = (currentLang === 'en') ? 'Vol:' : 'Pegel:';
    });

    origTitleAttrDE.forEach((deVal, el) => {
      if (!deVal) return;
      el.setAttribute('title', (currentLang === 'en' && TITLE_MAP_EN[deVal]) ? TITLE_MAP_EN[deVal] : deVal);
    });

    const btnDe = document.getElementById('lang-btn-de');
    const btnEn = document.getElementById('lang-btn-en');
    if (btnDe && btnEn) {
      btnDe.classList.toggle('is-active', currentLang === 'de');
      btnEn.classList.toggle('is-active', currentLang === 'en');
      btnDe.setAttribute('aria-pressed', String(currentLang === 'de'));
      btnEn.setAttribute('aria-pressed', String(currentLang === 'en'));
    }

    try {
      localStorage.setItem('baalphemor_vtt_lang', currentLang);
    } catch (e) {}

    window.dispatchEvent(new CustomEvent('baalphemor-lang-change', { detail: { lang: currentLang } }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const btnDe = document.getElementById('lang-btn-de');
    const btnEn = document.getElementById('lang-btn-en');
    if (btnDe) btnDe.addEventListener('click', () => applyLanguage('de'));
    if (btnEn) btnEn.addEventListener('click', () => applyLanguage('en'));

    const qLang = new URLSearchParams(window.location.search).get('lang');
    let startLang = 'de';
    if (qLang === 'en' || qLang === 'de') {
      startLang = qLang;
    } else {
      try {
        const saved = localStorage.getItem('baalphemor_vtt_lang');
        if (saved === 'en') startLang = 'en';
      } catch (e) {}
    }
    if (startLang === 'en') applyLanguage('en');

    const mobBtn = document.getElementById('mobile-menu-btn');
    const mobDrawer = document.getElementById('mobile-drawer');
    if (mobBtn && mobDrawer) {
      mobBtn.addEventListener('click', () => mobDrawer.classList.toggle('is-open'));
      mobDrawer.querySelectorAll('.mobile-link').forEach((l) => {
        l.addEventListener('click', () => mobDrawer.classList.remove('is-open'));
      });
    }

    const sideNav = document.getElementById('vtt-side-nav');
    const sideToggle = document.getElementById('sidenav-toggle-btn');
    if (sideToggle && sideNav) {
      sideToggle.addEventListener('click', () => {
        const collapsed = sideNav.classList.toggle('is-collapsed');
        sideToggle.setAttribute('aria-expanded', String(!collapsed));
        sideToggle.textContent = collapsed ? (currentLang === 'en' ? 'Menu' : 'Menü') : '×';
      });
    }

    const navLinks = Array.from(document.querySelectorAll('[data-sidenav]'));
    const sectionIds = navLinks.map((a) => a.getAttribute('data-sidenav'));
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((lnk) => {
              lnk.classList.toggle('is-active', lnk.getAttribute('data-sidenav') === id);
            });
          }
        });
      }, { rootMargin: '-22% 0px -62% 0px', threshold: 0.02 });
      sections.forEach((sec) => obs.observe(sec));
    }
  });
})();
