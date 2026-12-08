/**
 * BAALPHEMOR GAMING — Zero-Dependency Foundry VTT (v12–v14 Core) 3-Phase Ritual Switcher
 * =======================================================================================
 * Passend zu Showcase 03 ("Oktart-Kraftlinien-Knoten"): Schaltet einen Ritual-Schauplatz
 * mitten im laufenden Gefecht über 3 Eskalationsphasen um — komplett ohne Drittmodule:
 *   Phase 1: Ruhend (Kalter Steinsaal, gedämpftes Licht, Resonanz-Ton stumm)
 *   Phase 2: Aktives Vitriol-Siegel (#2ee6b8 Runen-Puls, Alpha-WebM aktiv, 48-kHz-Puls)
 *   Phase 3: Arkane Überladung (lebende Lichtbögen, geöffnete Breschen-Wände, 48-kHz-Entladung)
 *
 * Alle platzierten Tokens, Initiative im Combat Tracker und Fog of War bleiben zu 100 % erhalten.
 */

const OKTART_PHASES = {
  1: {
    label: "Phase 1 — Ruhend (Kalter Steinsaal)",
    bgSuffix: "01_oktart_ruhend.webp",
    tileHidden: true,
    lightColor: "#d8d0ef",
    lightAlpha: 0.18,
    animType: "pulse",
    animSpeed: 1,
    soundPreset: "none",
    breachOpen: false
  },
  2: {
    label: "Phase 2 — Aktives Vitriol-Siegel (Runen-Puls)",
    bgSuffix: "02_oktart_vitriol_aktiv_loop.webm",
    tileHidden: false,
    lightColor: "#2ee6b8",
    lightAlpha: 0.52,
    animType: "torch",
    animSpeed: 3,
    soundPreset: "vitriol_puls",
    breachOpen: false
  },
  3: {
    label: "Phase 3 — Arkane Überladung & Lichtbögen",
    bgSuffix: "03_oktart_ueberladung_sound.webm",
    tileHidden: false,
    lightColor: "#2ee6b8",
    lightAlpha: 0.78,
    animType: "chroma",
    animSpeed: 6,
    soundPreset: "ueberladung",
    breachOpen: true
  }
};

async function applyBaalphemorRitualPhase(phaseNum) {
  const scene = canvas?.scene;
  if (!scene) return ui.notifications.warn("Keine aktive Szene geöffnet.");
  const cfg = OKTART_PHASES[phaseNum];
  if (!cfg) return;

  // 1. Optionaler Hintergrundwechsel, falls Phasen-Karten im selben Szenenordner liegen
  const curSrc = scene.background?.src || "";
  const nextSrc = curSrc.replace(/0[1-3]_oktart_[a-z0-9_]+\.(webp|jpg|png|webm)$/i, cfg.bgSuffix);
  if (nextSrc && nextSrc !== curSrc) {
    await scene.update({ "background.src": nextSrc });
  }

  // 2. Freigestelltes VP9-Alpha-Zirkel-Tile (flags.baalphemor.ritualCircle = true) ein-/ausblenden
  const ritualTiles = scene.tiles.filter((t) => t.getFlag("baalphemor", "ritualCircle") || /oktart_zirkel/i.test(t.texture?.src || ""));
  if (ritualTiles.length > 0) {
    await scene.updateEmbeddedDocuments(
      "Tile",
      ritualTiles.map((t) => ({ _id: t.id, hidden: cfg.tileHidden }))
    );
  }

  // 3. Vitriol-Lichtquellen (#2ee6b8) auf Phase skalieren
  const lightUpdates = scene.lights.map((l) => ({
    _id: l.id,
    hidden: false,
    "config.color": cfg.lightColor,
    "config.alpha": cfg.lightAlpha,
    "config.animation.type": cfg.animType,
    "config.animation.speed": cfg.animSpeed
  }));
  if (lightUpdates.length > 0) {
    await scene.updateEmbeddedDocuments("AmbientLight", lightUpdates);
  }

  // 4. Verknüpfte 48-kHz-AmbientSounds phasenrein schalten
  const soundUpdates = scene.sounds.map((s) => {
    const p = s.getFlag("baalphemor", "soundPreset") || s.path || "";
    const active = cfg.soundPreset !== "none" && p.includes(cfg.soundPreset);
    return { _id: s.id, hidden: !active };
  });
  if (soundUpdates.length > 0) {
    await scene.updateEmbeddedDocuments("AmbientSound", soundUpdates);
  }

  // 5. Optionale Breschen-/Schottwände in Phase 3 öffnen (flags.baalphemor.breachWall = true)
  const breachWalls = scene.walls.filter((w) => w.getFlag("baalphemor", "breachWall"));
  if (breachWalls.length > 0) {
    const blocked = cfg.breachOpen ? 0 : 20;
    await scene.updateEmbeddedDocuments(
      "Wall",
      breachWalls.map((w) => ({ _id: w.id, move: blocked, sight: blocked, light: blocked, sound: blocked }))
    );
  }

  ui.notifications.info(`BAALPHEMOR Ritual-Status: ${cfg.label}`);
}

// Kompatibler Dialog für Foundry VTT v12, v13 und v14 (DialogV2 mit Fallback auf Dialog)
if (foundry?.applications?.api?.DialogV2) {
  foundry.applications.api.DialogV2.wait({
    window: { title: "Oktart-Kraftlinien-Knoten — 3-Phasen-Steuerung" },
    content: "<p>Wähle die aktive Ritual-Phase (Tokens, Initiative &amp; Sichtnebel bleiben erhalten):</p>",
    buttons: Object.entries(OKTART_PHASES).map(([num, p]) => ({
      action: `p${num}`,
      label: p.label,
      callback: () => applyBaalphemorRitualPhase(Number(num))
    }))
  });
} else {
  new Dialog({
    title: "Oktart-Kraftlinien-Knoten — 3-Phasen-Steuerung",
    content: "<p>Wähle die aktive Ritual-Phase (Tokens, Initiative &amp; Sichtnebel bleiben erhalten):</p>",
    buttons: {
      p1: { label: "1 · Ruhend", callback: () => applyBaalphemorRitualPhase(1) },
      p2: { label: "2 · Vitriol-Siegel", callback: () => applyBaalphemorRitualPhase(2) },
      p3: { label: "3 · Überladung", callback: () => applyBaalphemorRitualPhase(3) }
    },
    default: "p2"
  }).render(true);
}
