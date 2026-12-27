/* ==========================================================================
   BAALPHEMOR GAMING — VTT-Schmiede Bilingual Switcher (DE / EN) & Side-Nav
   Stand 27.12.2026: Entschlackt auf reine Auftragsarbeiten ab 49,00 EUR+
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
      '#desktop-nav > a:nth-child(5)': 'PC Game',
      '#mobile-drawer .mobile-nav-links > a:nth-child(1)': 'Overview ➔',
      '#mobile-drawer .mobile-nav-links > a:nth-child(2)': 'Shop ➔',
      '#mobile-drawer .mobile-nav-links > a:nth-child(3)': 'VTT Forge ➔',
      '#mobile-drawer .mobile-nav-links > a:nth-child(4)': 'Audio Dramas ➔',
      '#mobile-drawer .mobile-nav-links > a:nth-child(5)': 'PC Game ➔',
      '.brand-sub': 'VTT Forge · Custom Commissions from 49 €+',
      '#header-cta-btn': 'Request Commission (49 €+)',
      '#sidenav-header-title': 'Page Navigation',
      '[data-sidenav="top"]': '00 · Workshop Status',
      '[data-sidenav="werkstatt"]': '01 · Workshop',
      '[data-sidenav="leistungen"]': '02 · 4 Services',
      '[data-sidenav="showcase-hogrur"]': '03 · Unit &amp; HUD',
      '[data-sidenav="showcase-lager"]': '04 · Camp Scene',
      '[data-sidenav="showcase-oktart"]': '05 · Phase Magic',
      '[data-sidenav="story-und-audio"]': '06 · Story, Video &amp; Voice',
      '[data-sidenav="festpreise"]': '07 · Fixed Pricing (from 49 €)',
      '[data-sidenav="wunschliste"]': '08 · Project Inquiry',
      '#sidenav-sub-heading': 'Package Guides',
      '#sidenav-link-4slot': '4-Slot Builder (52 €) &rarr;',
      '#sidenav-link-maps': 'Map Grid Guide (49–129 €) &rarr;',

      '#ampel-kicker': 'WORKSHOP STATUS (COMMISSIONS FROM 49 €+)',
      '.hero-section .kicker-row .kicker-tag': 'BAALPHEMOR GAMING · PERSONAL VTT WORKSHOP (PROJECTS FROM 49 €+)',
      '.hero-title': 'Your Campaign Scene.<br><span>Forged Ready-to-Play with Dynamic Light, Phase Shifts &amp; Studio Sound.</span>',
      '.hero-lead': 'Got an unforgettable boss fight, a tense camp ambush, a custom unit, or a multi-stage ritual in mind — yet short on time after work to spend hours wiring walls, light cones, alpha WebMs, sound triggers, and VTT macros?',
      '.boutique-box h2': 'GM-to-GM Craftsmanship for Larger Campaign Projects (from 49 €+)',
      '.boutique-box p': 'I am <strong>Michael ("Baalphemor") Stahlschmidt</strong>, a Game Master of 15+ years and developer behind <em>Auritan</em>. Ready-made single packs are available for low direct prices in our <a href="../shop/">Shop</a>; in the VTT Forge, I occasionally take on <strong>custom commission projects starting from 49 €</strong>. Describe your idea in a few sentences, I personally review feasibility, and quote you a fixed all-in price.',
      '#hero-btn-showcases': 'Try Live Showcases',
      '#hero-btn-pricing': 'Fixed Prices (from 49 €)',
      '#craft-kicker': 'INSIDE THE FORGE',
      '#craft-heading': 'Workflow &amp; Quality Standards',
      '#hero-bullet-1': '<strong>Personal Coordination:</strong> Reply within 48 hours with a fixed all-in quote and realistic delivery window.',
      '#hero-bullet-2': '<strong>Zero-Fragile-Mods Core:</strong> Ready to play on native VTT Core without fragile third-party module chains.',
      '#hero-bullet-3': '<strong>1 Polish Revision Included:</strong> Tested live in your target VTT before handover (strictly digital file delivery).',
      '.hybrid-note': '<strong>Transparent Hybrid Craft:</strong> Custom 3D CAD, AI-assisted illustration and animation tools, manual compositing, Core macros, and custom REAPER sound design from one studio.',

      '#leistungen .section-head .kicker-tag': 'WHAT WE FORGE FOR YOUR TABLE (FROM 49 €+)',
      '#leistungen .section-head h2': 'Four Custom Services for Your Virtual Tabletop',
      '#leistungen .section-head p': 'Calibrated precisely to the 1-inch grid (<code>140 px / 280 px UHD</code> plus <code>70 px</code> direct ZIP), dependency-free and ready for game night.',
      '#srv-1-num': 'SERVICE 01 · MULTI-VTT PORTING',
      '#srv-1-title': 'System &amp; Platform Porting (VTT A to VTT B)',
      '#srv-1-desc': 'We port your <strong>own homebrew adventures, custom maps, handouts, and open SRD content</strong> (<code>D&amp;D 5E SRD 5.1</code> &amp; <code>Forged in the Dark</code>) cleanly across <strong>Foundry VTT</strong>, <strong>Fantasy Grounds Unity (<code>.mod</code>)</strong>, and <strong>Owlbear Rodeo / Universal VTT (<code>.dd2vtt</code>)</strong>.',
      '#srv-1-guard': '<strong>Copyright Safe:</strong> Strictly for your own works and open-license SRD content — no conversion of paid third-party publisher books (<a href="./agb.html">see Terms</a>).',
      '#srv-2-num': 'SERVICE 02 · MAP AWAKENING (49 €)',
      '#srv-2-title': 'Map Enhancement: Walls, Doors, Light, Weather &amp; Audio',
      '#srv-2-desc': 'Turn a flat image into a ready-to-play battlefield: precision sight and movement walls, interactive doors, day/night/torch lighting, weather layers, and wall-muffled 48-kHz spatial sound zones.',
      '#srv-2-guard': '<strong>Private Map Protection:</strong> Your licensed map stays strictly private — third-party art is never published or resold (<a href="./agb.html">see Terms</a>).',
      '#srv-3-num': 'SERVICE 03 · LIVING UNITS &amp; SPELLS (52 €)',
      '#srv-3-title': 'Animated Units, Faction Variants &amp; Custom Spells',
      '#srv-3-desc': 'Multi-state 2D WebM animations (breathing idle, grid walk, attack &amp; true 0-HP downed state in <code>VP9</code> &amp; <code>VP8-Alpha</code>) plus custom spells in our flexible 4-Slot Builder with studio sound.',
      '#srv-3-guard': '<strong>100 % In-House FX &amp; Audio:</strong> Ready to play without external FX subscriptions (<a href="./paket-einheiten-und-zauber.html">open 4-Slot Builder</a>).',
      '#srv-4-num': 'SERVICE 04 · BESPOKE ENCOUNTER MAPS (FROM 69 €)',
      '#srv-4-title': 'Custom Encounter Scenes &amp; 1-Click Phase Shifts',
      '#srv-4-desc': 'Forged from scratch from your rough sketch or short brief — optionally with a dependency-free 1-click phase shift mid-combat (ritual, collapse, flood) while tokens and initiative stay intact.',
      '#srv-4-guard': '<strong>From Sketch to Full VTT:</strong> Calibrated grid spans from compact A4 rooms up to multi-floor locations (<a href="./paket-karten-und-schauplaetze.html">open Grid Guide</a>).',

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

      '#story-sec-kicker': 'NARRATED TABLE DROPS &amp; ANIMATED CHARACTER SCENES (PROJECTS FROM 49 €+)',
      '#story-sec-title': 'Narrated RPG Scenes, Custom Voice Work &amp; 2.5D Story Cutscenes',
      '#story-sec-lead': 'From a crackling campfire prologue and voiced letter handouts to an animated 2.5D character cutscene with subtitles and <code>48-kHz</code> spatial audio — phonetically tuned to the names and lore of your fantasy world.',
      '#story-vid-kicker': 'ANIMATED CUTSCENE · CHARACTERS, TEXT &amp; SOUND',
      '#story-vid-title': '2.5D Scene Art &amp; Chapter Intros Featuring Your Characters',
      '#btn-play-story-cutscene': 'Play Cutscene with Sound',
      '#story-vid-meta': '<code>16:9 WebM</code> · <code>48-kHz</code> Voice &amp; Campfire',
      '#story-vid-desc': 'I animate your party characters, villains, or key campaign art into an atmospheric <strong>2.5D motion cutscene</strong> (camera drift, fire/fog particles, chapter title &amp; subtitles, voiced narration, and multi-track sound) — ready to play in Foundry VTT, Fantasy Grounds, OBS, or right at the table.',
      '#story-vid-price-hint': '<strong>Projects from 49 €+ (e.g. 79 € up to 90 s / 1,000 words)</strong> · Scoped in a free intro consultation',
      '#btn-prefill-story-vid': 'Inquire (from 49 €+)',
      '#story-aud-kicker': '3 AUDIO SAMPLES (48 KHZ) · AI VOICES WITH LORE PHONETICS',
      '#story-aud-title': 'Narrators, Voiced Handouts &amp; Multi-Track Soundscapes',
      '#demo-a1-t': '01 · Narrator by a Crackling Campfire (18 s)',
      '#demo-a1-s': 'Warm Chronicler · Custom fantasy name phonetics (<em>Balurea, Crowspur, Oktart</em>)',
      '#demo-a2-t': '02 · Voiced Scholar Letter Handout in Night Rain (18 s)',
      '#demo-a2-s': 'Female Chronicler · Journal &amp; clue handout with rain &amp; hearth ambience',
      '#demo-a3-t': '03 · Ancient Boss &amp; Tomb Voice in Catacomb Reverb (15 s)',
      '#demo-a3-s': 'Villain Monologue · Deep stone reverb &amp; gate thunder before a boss fight',
      '#story-ai-guard': '<strong>Transparent AI &amp; Audio Studio Workflow:</strong> Voices are crafted in our commercially licensed hybrid AI voice pipeline, <strong>manually tuned via custom pronunciation &amp; phonetic training to your fantasy world’s proper nouns</strong>, and mixed multi-track in REAPER. Zero cloning of third-party real voice actors; strictly for your own or open-license GM texts (<a href="./agb.html">see Terms</a>).',
      '#story-aud-price-hint': '<strong>Projects from 49 €+</strong> · Scoped to text length, voice count &amp; soundscape in a free intro chat',
      '#btn-prefill-story-aud': 'Inquire (from 49 €+)',
      '#vl-sec-kicker': 'BREATHING CHARACTER TOKENS, VOICELINES &amp; SPELL TRIGGERS · 3 INTERACTIVE LIVE DEMOS',
      '#vl-sec-title': 'Link Breathing Idle VTT Figures with Speech Bubbles, Voicelines &amp; Light/Spell Effects',
      '#vl-sec-desc': 'All three figures gently breathe in their idle stance. Click any token or button: a pulsing typing bubble (<code>• • •</code>) appears first, unfolds into the spoken line, and triggers the synchronized <code>48-kHz</code> voice — plus the golden light orb and flickering torchlight on the Magistra.',
      '#vl-c1-title': '01 · Bulwark Gatekeeper',
      '#vl-c1-sub': 'Breathing Idle Stance · Bridge lockdown &amp; armor shift',
      '#vl-c2-title': '02 · Northern Giant (3×3 Boss)',
      '#vl-c2-sub': 'Breathing Boss Token · Deep booming giant bass &amp; stomp',
      '#vl-c3-title': '03 · Rune Magistra (Light Spell)',
      '#vl-c3-sub': 'Breathing Idle Stance · Conjures light orb with torchlight',
      '#vl-tech-note': '<strong>Foundry VTT (v12–v14 Core, 0 add-on modules):</strong> Our included 1-click Core macro links your breathing character token directly to a live floating text speech bubble (<code>canvas.hud.bubbles.say</code>), synchronized <code>48-kHz</code> audio, and optional light/spell triggers.<br><strong>Honest Framing for Fantasy Grounds Unity, Owlbear Rodeo 2.0 &amp; Roll20:</strong> We additionally include an <strong>animated Dual-Alpha speech-bubble overlay (<code>.webm</code> with pulsing <code>• • •</code> dots)</strong> alongside the finished <code>.ogg</code> / <code>.mp3</code> voicelines.',
      '#vl-scope-note': '<strong>Custom Commissions from 49 €+ Project Scope:</strong> Please outline briefly in the inquiry form below <strong>who or what should appear, which lines/voices should be spoken, and which light, sound, or spell effects you want included</strong>.',
      '#vl-price-hint': '<strong>Projects from 49 €+</strong> · Tailored quote based on your exact scope',
      '#btn-prefill-vl': 'Request Project Quote (49 €+)',

      '#festpreise .section-head .kicker-tag': 'TRANSPARENT FIXED PRICING FOR COMMISSIONS (FROM 49 €+ · INCL. 1 POLISH REVISION)',
      '#festpreise .section-head h2': 'Fixed Commission Prices (Projects from 49 €+)',
      '#festpreise .section-head p': 'Ready-made single packs cost just <code>3.49 € – 8.99 €</code> in our <a href="../shop/">Shop</a>. Custom commissions start from a project scope of <code>49.00 €</code> without subscription.',
      '#th-col-1': 'Commission Package',
      '#th-col-2': 'Short Summary &amp; Package Guide',
      '#link-explain-community': 'Community Forge (-25 %) *',
      '#th-explain-sub': '* Explained right below ↓',
      '#th-col-4': 'Exclusive Tariff',
      '#tr-s-title': 'Custom 4-Slot Unit &amp; Spell Build',
      '#tr-s-desc': '<strong>4-Slot Exclusive Builder:</strong> Mix &amp; match 4 flexible slots across custom spells and unit animation states (idle, walk, attack, 0-HP).',
      '#tr-s-link': 'Open Package Guide &amp; 4-Slot Builder &rarr;',
      '#tr-s-na': 'Exclusive build only<br>(from 49 €+ minimum scope)',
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
      '#tr-audio-title': 'Bespoke Voiceline, Boss-Audio &amp; Story Package',
      '#tr-audio-desc': '<strong>Projects from 49 €+ (e.g. 79 € for 2.5D cutscene / multi-voice audio scene):</strong> Breathing character token with custom AI voicelines, speech-bubble &amp; light/spell triggers, or voiced story cutscenes.',
      '#tr-audio-link': 'Test Live Demos (Speech Bubbles, Light Spell &amp; 2.5D Cutscene) Above &uarr;',
      '#tr-audio-price': 'From 49.00 €+',
      '#tr-audio-na': 'Quote after free intro chat',
      '#tr-audio-btn': 'Request Quote',
      '#tr-b2b-title': 'Large Campaign Commissions &amp; Partnerships',
      '#tr-b2b-desc': 'Full campaign modules (<code>&gt; 1,400 squares</code>), ongoing Actual-Play stream support, or indie/publisher partnerships.',
      '#tr-b2b-price': 'Custom Project Quote',
      '#tr-b2b-btn': 'Request Partnership',

      '#p3-excl-kick': '100 % PRIVATE &amp; CONFIDENTIAL',
      '#p3-excl-title': 'Exclusive Craft',
      '#p3-excl-desc': 'For secret campaign originals, streams with custom IP, or privately enhancing your own licensed maps (<a href="./agb.html">see Terms</a>).',
      '#p3-excl-list': '<li><strong>100 % Holdback:</strong> Never published in shops or public showcases.</li><li><strong>Confidential Handover:</strong> Tailored exclusively for your private tabletop group.</li>',
      '#p3-excl-btn': 'Request Exclusive Tariff',
      '#p3-comm-kick': '* -25 % TARIFF EXPLAINED',
      '#p3-comm-title': 'Community Forge (-25 %)',
      '#p3-comm-desc': 'For generic motifs free of third-party IP (Tier L &amp; XL): pay 25 % less upfront because BAALPHEMOR GAMING may later reuse the anonymized asset (<a href="./agb.html">see Terms</a>).',
      '#p3-comm-list': '<li><strong>25 % Direct Savings:</strong> Deducted right off the final price — no subscription required.</li><li><strong>Ready-Made Packs Under 10 €:</strong> Check our <a href="../shop/">VTT Shop</a> first for instant downloads from <code>3.49 €</code>.</li>',
      '#p3-comm-btn': 'Request Community Tariff',

      '#wunschliste .section-head .kicker-tag': 'INQUIRE AS GUEST WITHOUT LOGIN OR WITH OPTIONAL ACCOUNT',
      '#wunschliste .section-head h2': 'Request a Custom Commission (Projects from 49 €+)',
      '#wunschliste .section-head p': 'Send your project inquiry directly <strong>as a Guest without a password</strong> — or sign in optionally to track your orders and downloads in one place.',
      '#subpage-prefill-banner': '<strong>Package Loadout Transferred:</strong> Your configuration is pre-filled below — simply add your name, e-mail, and 1–2 short style notes.',
      '#mode-btn-guest': 'Inquire as Guest (No Login)',
      '#mode-btn-account': 'With Account',
      'label[for="inq-name"]': '1. Your Name or GM Alias *',
      'label[for="inq-email"]': '2. Your E-Mail Address for Reply *',
      'label[for="inq-category"]': '3. What Is Your Project Inquiry About? *',
      'label[for="inq-vtt"]': '4. Target VTT Platform *',
      'label[for="inq-tariff"]': '5. Chosen Commission Scope (from 49 €+) *',
      'label[for="inq-desc"]': '6. Describe Your Idea Briefly (3–5 Sentences) *',
      '#chk-single-text': 'My request infringes no third-party publisher/trademark rights; I have noted the withdrawal &amp; privacy notices (<a href="./agb.html" target="_blank">see Terms</a>). *',
      '#form-submit-btn': 'Submit Commission Inquiry (49 €+)',
      '#form-direct-note': 'Direct submission without subscription (<code>0</code> third-party trackers)',
      '#inquiry-copy-btn': 'Copy Receipt',
      '#inquiry-mailto-link': 'Optional E-Mail Copy',
      '#ft-brand': 'BAALPHEMOR GAMING · VTT Forge',
      '#ft-sub': 'Michael Stahlschmidt · Limbecker Straße 13 · 44388 Dortmund, Germany · Small Business (§ 19 UStG) · 0 Ad Trackers',
      '#ft-portal': 'Main Portal',
      '#ft-shop': 'VTT Shop (from 3.49 €)',
      '#ft-agb': 'Terms &amp; Withdrawal',
      '#btn-open-legal': 'Imprint &amp; Legal',
      '#legal-modal-title': 'Imprint (§ 5 DDG) &amp; Legal Summary',
      '#legal-p-1': '<strong>Legal Notice (§ 5 DDG &amp; § 18 Abs. 2 MStV):</strong><br>Michael Stahlschmidt (BAALPHEMOR GAMING), Limbecker Straße 13, 44388 Dortmund, Germany · Phone: +49 170 4003003 · E-Mail: info@baalphemor.de · Small Business (§ 19 UStG).',
      '#legal-p-2': '<strong>Copyright, Usage &amp; Tariff Terms:</strong> All copyright and neighboring rights (including REAPER audio and AI-assisted hybrid workflow) as well as Exclusive vs. Community Forge rules are governed by our Terms (<a href="./agb.html">see Terms</a>).',
      '#legal-p-3': '<strong>Zero-Tracking Privacy:</strong> 0 external ad pixels, 0 Google Fonts CDNs, 0 third-party cookies.',
      '#legal-agb-btn': 'Open &amp; Print Full Terms &amp; Withdrawal Policy',

      '#vault-modal-title': 'BAALPHEMOR GAMING Customer Account &amp; Downloads',
      '#vault-umbrella-note': 'One optional account for your Shop downloads and VTT Forge inquiries — or inquire anytime as a Guest without an account.',
      '#vtab-login': 'Sign In',
      '#vtab-register': 'Create Account',
      '#vtab-reset': 'Forgot Password',
      '#vlbl-login-mail': 'E-Mail Address *',
      '#vlbl-login-pw': 'Password *',
      '#vbtn-login-submit': 'Sign In to Account',
      '#vlbl-reg-name': 'Name / GM Alias *',
      '#vlbl-reg-mail': 'E-Mail Address *',
      '#vlbl-reg-pw': 'Choose Password (min. 8 chars) *',
      '#vlbl-reg-terms': 'I agree to creating an account and have noted the privacy notices (<a href="./agb.html" target="_blank">see Terms</a>). *',
      '#vbtn-reg-submit': 'Create Account',
      '#vlbl-rst-mail': 'Account E-Mail Address *',
      '#btn-req-pw-reset': 'Send Code',
      '#vlbl-rst-code': '6-Digit Reset Code *',
      '#vlbl-rst-pw': 'New Password (min. 8 chars) *',
      '#vbtn-rst-submit': 'Save New Password',
      '#vdash-active-lbl': 'Active Account',
      '#btn-vault-logout': 'Sign Out',
      '#vkpi-3-lbl': 'Orders &amp; Inquiries',
      '#vdash-orders-h': 'My Orders &amp; Commission Inquiries'
    }
  };

  const SELECT_OPTIONS_EN = {
    '[data-cat-key="map_awaken"]': 'Map Enhancement (Walls, Light, Weather & Sound · 49 €)',
    '[data-cat-key="unit_spell_4slot"]': 'Custom 4-Slot Unit / Spell Commission (52 € Exclusive)',
    '[data-cat-key="custom_spell"]': 'Custom Multi-Phase Spell / Ritual Pack (52 € Exclusive)',
    '[data-cat-key="custom_scene"]': 'Complete Custom Encounter Scene from Sketch/Idea (69 € / 92 €)',
    '[data-cat-key="story_audio_video"]': 'Bespoke Voiceline, Boss-Audio or 2.5D Story Package (from 49 €+)',
    '[data-cat-key="multilevel_port"]': 'Multi-Level Scene / Homebrew & 5E SRD Porting (129 € / 169 €)',
    '[data-cat-key="b2b_campaign"]': 'Large Campaign Commission / Partnership (> 1,400 squares, Stream, Indie)',

    '[data-vtt-key="foundry"]': 'Foundry VTT (v12–v14 Core without fragile third-party mods)',
    '[data-vtt-key="fgu"]': 'Fantasy Grounds Unity (.mod incl. LoS & VP8-Alpha)',
    '[data-vtt-key="owlbear"]': 'Owlbear Rodeo 2.0 / Universal VTT (.dd2vtt)',
    '[data-vtt-key="roll20"]': 'Roll20 Direct ZIP (70 px) / Multi-VTT Bundle',
    '[data-vtt-key="audio_video_any"]': 'Platform-Agnostic (.ogg / .mp3 / 16:9 .webm & .mp4 for VTT, Stream & Table)',

    '[data-pkg-key="M_49"]': 'Map Awakening up to 32x24 / ~DIN A2 (49.00 € Fixed Price)',
    '[data-pkg-key="S_EXCL"]': '4-Slot Character & Spell Commission (52.00 € Exclusive)',
    '[data-pkg-key="L_COMM"]': 'Custom Scene up to 32x24 / ~DIN A2 (69.00 € Community -25 %)',
    '[data-pkg-key="L_EXCL"]': 'Custom Scene up to 32x24 / ~DIN A2 (92.00 € Exclusive)',
    '[data-pkg-key="AUDIO_L_79"]': '2.5D Story Cutscene (up to 90 s) OR Multi-Voice Audio Drama (79.00 €)',
    '[data-pkg-key="XL_COMM"]': 'Multi-Level / 3-Pack up to 44x32 / ~1,400 sq (129.00 € Community -25 %)',
    '[data-pkg-key="XL_EXCL"]': 'Multi-Level / 3-Pack up to 44x32 / ~1,400 sq (169.00 € Exclusive)',
    '[data-pkg-key="VOICELINE_AUDIO_CUSTOM"]': 'Bespoke Voiceline, Boss-Audio & Story Package (from 49.00 €+ · Quote after Intro Chat)',
    '[data-pkg-key="B2B"]': 'Large Campaign Commission / Partnership (> 1,400 squares, Series, Streamer/B2B)'
  };

  const PLACEHOLDERS_EN = {
    '#inq-name': 'e.g. Tobias / Greywatch Party',
    '#inq-email': 'name@example.com',
    '#inq-desc': 'Example: For our campaign finale I need a rainy river ford (28x20) with a watchfire, collapsible wooden footbridge, and spatial river audio for Foundry VTT...',
    '#vault-login-email': 'name@example.com',
    '#vault-login-pw': 'At least 8 characters',
    '#vault-reg-name': 'e.g. Markus / Greywatch',
    '#vault-reg-email': 'name@example.com',
    '#vault-reg-pw': 'Choose a strong password',
    '#vault-reset-email': 'name@example.com'
  };

  const TITLE_MAP_EN = {
    'Kundenkonto & Bestellübersicht öffnen': 'Open Customer Account & Orders',
    'Seitenmenü ein-/ausklappen': 'Toggle side navigation',
    '1 · Statisches Vorher-Standbild': '1 · Static Before Image',
    '2 · Atem-Idle vor Ort (Live)': '2 · Breathing Idle Loop (Live)',
    '3 · Raster-Marsch (oder Feld anklicken)': '3 · Grid Walk (or click a floor tile)',
    '4 · Hogrur schießt! (Mündungsblitz + 48-kHz-Sound)': '4 · Fire Volley! (Muzzle Flash + 48-kHz Audio)',
    'Trommel nachladen (48-kHz-Sound)': 'Reload Drum (48-kHz Audio)',
    '5 · Knockdown / Am Boden (0 TP)': '5 · True 0-HP Downed State',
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
      if (el && !origDE.has(sel)) origDE.set(sel, el.innerHTML);
    });
    Object.keys(SELECT_OPTIONS_EN).forEach((sel) => {
      const el = document.querySelector(sel);
      if (el && !origOptDE.has(sel)) origOptDE.set(sel, el.textContent);
    });
    Object.keys(PLACEHOLDERS_EN).forEach((sel) => {
      const el = document.querySelector(sel);
      if (el && !origPhDE.has(sel)) origPhDE.set(sel, el.getAttribute('placeholder') || '');
    });
    document.querySelectorAll('[title]').forEach((el) => {
      if (!origTitleAttrDE.has(el)) origTitleAttrDE.set(el, el.getAttribute('title') || '');
    });
  }

  function applyLanguage(lang) {
    cacheGermanOriginals();
    currentLang = (lang === 'en') ? 'en' : 'de';
    document.documentElement.lang = currentLang;
    document.title = (currentLang === 'en')
      ? 'VTT Forge | BAALPHEMOR GAMING — Custom VTT Commissions (from 49 €+)'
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

    try { localStorage.setItem('baalphemor_vtt_lang', currentLang); } catch (e) {}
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
        if (localStorage.getItem('baalphemor_vtt_lang') === 'en') startLang = 'en';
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
