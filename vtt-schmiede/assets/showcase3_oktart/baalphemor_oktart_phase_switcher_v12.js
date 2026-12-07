/**
 * BAALPHEMOR GAMING — Zero-Dependency Foundry VTT (v12–v14) Oktart Phase Switcher
 * ===============================================================================
 * Switches any of the 3 "Kraftlinien & Oktart-Knoten" scenes live mid-combat across:
 *   Phase 1: Ruhend / Dormant (#d8d0ef dim seam, intact octagon walls)
 *   Phase 2: Aktiv — Route A (#2ee6b8 primary trough flow + pulsing lights)
 *   Phase 3: Umgeleitet — Route B (#2ee6b8 diverted branch + vault door unlock)
 *   Phase 4: Oktart-Bruch & Zerfaserung (fractured ring, opened breach walls, strobe discharge)
 *
 * Preserves all placed Tokens, Combat Tracker initiative, and Fog of War (0 external modules required).
 */

const PHASE_PRESETS = {
  1: {
    label: "Phase 1 — Ruhend (Intaktes Oktart-Wehr)",
    suffix: "Phase1_Dormant.webp",
    lightColor: "#d8d0ef",
    lightAlpha: 0.22,
    animType: "pulse",
    animSpeed: 1,
    routeA_hidden: false,
    routeB_hidden: true,
    breachWallsOpen: false
  },
  2: {
    label: "Phase 2 — Aktiv: Hauptstrom auf Route A",
    suffix: "Phase2_RouteA.webp",
    lightColor: "#2ee6b8",
    lightAlpha: 0.55,
    animType: "torch",
    animSpeed: 3,
    routeA_hidden: false,
    routeB_hidden: true,
    breachWallsOpen: false
  },
  3: {
    label: "Phase 3 — Umgeleitet: Nebenarm Route B",
    suffix: "Phase3_RouteB.webp",
    lightColor: "#2ee6b8",
    lightAlpha: 0.55,
    animType: "torch",
    animSpeed: 3,
    routeA_hidden: true,
    routeB_hidden: false,
    breachWallsOpen: false
  },
  4: {
    label: "Phase 4 — Oktart-Bruch & Zerfaserte Kraftlinie",
    suffix: "Phase4_Frayed.webp",
    lightColor: "#2ee6b8",
    lightAlpha: 0.75,
    animType: "chroma",
    animSpeed: 6,
    routeA_hidden: false,
    routeB_hidden: false,
    breachWallsOpen: true
  }
};

async function applyOktartPhase(phaseNum) {
  const scene = canvas?.scene;
  if (!scene) return ui.notifications.warn("Keine aktive Szene geöffnet.");
  const cfg = PHASE_PRESETS[phaseNum];
  if (!cfg) return;

  // 1. Swap scene background seamlessly while preserving grid, tokens & fog
  const curSrc = scene.background?.src || "";
  const nextSrc = curSrc.replace(/Phase[1-4]_[A-Za-z]+\.(webp|png|jpg)$/i, cfg.suffix);
  if (nextSrc && nextSrc !== curSrc) {
    await scene.update({ "background.src": nextSrc });
  }

  // 2. Update tagged AmbientLights (flags.baalphemor.channel = "routeA" | "routeB" | "core")
  const lightUpdates = scene.lights.map((l) => {
    const ch = l.getFlag("baalphemor", "channel") || "core";
    const hidden = ch === "routeA" ? cfg.routeA_hidden : ch === "routeB" ? cfg.routeB_hidden : false;
    return {
      _id: l.id,
      hidden,
      "config.color": cfg.lightColor,
      "config.alpha": cfg.lightAlpha,
      "config.animation.type": cfg.animType,
      "config.animation.speed": cfg.animSpeed
    };
  });
  if (lightUpdates.length > 0) {
    await scene.updateEmbeddedDocuments("AmbientLight", lightUpdates);
  }

  // 3. Toggle dynamic breach / sluice gate walls in Phase 3 & 4 (flags.baalphemor.breachWall = true)
  const wallUpdates = scene.walls
    .filter((w) => w.getFlag("baalphemor", "breachWall"))
    .map((w) => ({
      _id: w.id,
      move: cfg.breachWallsOpen ? CONST.WALL_MOVEMENT_TYPES.NONE : CONST.WALL_MOVEMENT_TYPES.NORMAL,
      sight: cfg.breachWallsOpen ? CONST.WALL_SENSE_TYPES.NONE : CONST.WALL_SENSE_TYPES.NORMAL
    }));
  if (wallUpdates.length > 0) {
    await scene.updateEmbeddedDocuments("Wall", wallUpdates);
  }

  ui.notifications.info(`BAALPHEMOR Oktart-Steuerung: ${cfg.label}`);
}

new Dialog({
  title: "BAALPHEMOR — Oktart & Kraftlinien-Steuerung",
  content: "<p>Wähle den aktuellen Zustand des Knotenpunkts (Tokens, Initiative & Sichtnebel bleiben erhalten):</p>",
  buttons: {
    p1: { label: "1 · Ruhend", callback: () => applyOktartPhase(1) },
    p2: { label: "2 · Route A", callback: () => applyOktartPhase(2) },
    p3: { label: "3 · Route B", callback: () => applyOktartPhase(3) },
    p4: { label: "4 · Zerfasert", callback: () => applyOktartPhase(4) }
  },
  default: "p2"
}).render(true);
