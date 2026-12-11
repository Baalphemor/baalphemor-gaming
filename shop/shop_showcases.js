/* ==========================================================================
   BAALPHEMOR GAMING SHOP — Interaktive VTT-Live-Beispiele direkt im Shop
   1. Showcase 01 (#einzel-token-demo): 2x2 Hogrur-Belagerungskanonier (5 Zustände,
      4x4-Steinraster-Marsch per Klick, flankierendes VTT-HUD & 48-kHz-SFX)
   2. Showcase 02 (#beispiel-waldlichtung): 24x16 Waldlichtung / Lagerszene
      (Tag/Mond/Lagerfeuer, Regen, Geplündert-Phase, 3 Zelt-Türen, Raumklang-Pins
      & Live-Inspektor für Foundry scene.json / Universal .dd2vtt)
   ========================================================================== */
(function () {
  'use strict';

  const ASSET_BASE_SC1 = '../vtt-schmiede/assets/showcase1_hogrur';
  const ASSET_BASE_SC2 = '../vtt-schmiede/assets/showcase2_lager';

  /* ========================================================================
     1. SHOWCASE 01 — HOGRUR 2x2 BELAGERUNGS-TOKEN AUF 4x4 STEINRASTER
     ======================================================================== */
  const sc1Canvas = document.getElementById('sc1-vtt-canvas');
  const sc1TokenHud = document.getElementById('sc1-token-hud');
  const sc1HpFill = document.getElementById('sc1-hp-fill');
  const sc1HpText = document.getElementById('sc1-hp-text');
  const sc1Hud = document.getElementById('sc1-stage-hud');
  const sc1AudioPill = document.getElementById('sc1-audio-indicator');
  const sc1OggPlayer = document.getElementById('sc1-ogg-player');
  const sc1Volume = document.getElementById('sc1-volume');
  const sc1VolumeLabel = document.getElementById('sc1-volume-label');
  const sc1Buttons = document.querySelectorAll('[data-sc1-mode]');
  const sc1AudioLive = document.getElementById('sc1-audio-live');
  const sc1MuteBtn = document.getElementById('sc1-mute-btn');

  const sfxReload = new Audio(`${ASSET_BASE_SC1}/sfx_drum_reload.ogg`);

  if (sc1Canvas) {
    const sc1Ctx = sc1Canvas.getContext('2d');

    const imgFloor = new Image();
    imgFloor.src = `${ASSET_BASE_SC1}/vtt_stone_floor_4x4.jpg?v=20261207_v5`;
    const imgHogrurUp = new Image();
    imgHogrurUp.src = `${ASSET_BASE_SC1}/hogrur_token_freigestellt_512.png?v=20261207_v5`;
    const imgHogrurDown = new Image();
    imgHogrurDown.src = `${ASSET_BASE_SC1}/hogrur_token_downed_512.png?v=20261207_v5`;

    const sfxShoot = new Audio(`${ASSET_BASE_SC1}/sfx_cannon_blast.ogg`);
    const sfxStep = new Audio(`${ASSET_BASE_SC1}/sfx_heavy_step.ogg`);
    const sfxDown = new Audio(`${ASSET_BASE_SC1}/sfx_downed_collapse.ogg`);

    let sc1Muted = false;

    function playVttSfx(audioObj, labelText) {
      if (sc1Muted) return;
      try {
        const clone = audioObj.cloneNode();
        clone.volume = parseFloat(sc1Volume ? sc1Volume.value : '0.8') || 0.8;
        clone.play().then(() => {
          if (sc1AudioPill) {
            sc1AudioPill.textContent = labelText;
            sc1AudioPill.classList.add('is-playing');
          }
          if (sc1AudioLive) sc1AudioLive.textContent = labelText.replace(/^Audio:\s*/i, '');
        }).catch(() => {});
      } catch (_) {}
    }

    const GRID_CELL = 180;
    let sc1Mode = 'idle';
    let tokGX = 1.0;
    let tokGY = 1.0;
    let targetGX = 1.0;
    let targetGY = 1.0;
    let origGX = 1.0;
    let origGY = 1.0;
    let walkPhase = 0;
    let stepAccum = 0;
    let patrolIdx = 0;
    let patrolPause = 0;
    const PATROL_WAYPOINTS = [
      { x: 1, y: 0 },
      { x: 2, y: 1 },
      { x: 1, y: 2 },
      { x: 0, y: 1 },
      { x: 1, y: 1 }
    ];

    let muzzleTimer = 0;
    let recoilOffset = 0;
    let autoFireCooldown = 0;
    let knockdownShake = 0;
    let particles = [];

    const sc1Meta = {
      static: {
        hud: '1. Statisches Basis-Token (0 Bewegung · identischer Boden)',
        audio: 'Audio: Stumm',
        playing: false
      },
      idle: {
        hud: '2. Atem-Idle · Nutze links die Icons oder klicke aufs Spielfeld!',
        audio: 'Audio: Bereit',
        playing: false
      },
      walk: {
        hud: '3. Feld-zu-Feld Marsch · Klicke auf ein beliebiges Rasterfeld!',
        audio: 'Audio: Schwere Schritte (48 kHz)',
        playing: true
      },
      full: {
        hud: '4. Dreilauf-Salve · Mündungsblitz, Rückstoß & 48-kHz-Donner',
        audio: 'Audio: Kanonenschlag (48 kHz)',
        playing: true
      },
      down: {
        hud: '5. Niedergestreckt am Boden (0 TP · Klick aufs Token für HUD)',
        audio: 'Audio: Rüstungs-Aufprall',
        playing: true
      }
    };

    function triggerCannonShot(withSound) {
      muzzleTimer = 0.42;
      recoilOffset = 22.0;
      const cx = (tokGX + 1.0) * GRID_CELL;
      const cy = (tokGY + 1.0) * GRID_CELL - 108;
      for (let k = 0; k < 18; k++) {
        particles.push({
          kind: 'smoke',
          x: cx + (Math.random() - 0.5) * 34,
          y: cy - Math.random() * 18,
          vx: (Math.random() - 0.5) * 42,
          vy: -55 - Math.random() * 75,
          r: 12 + Math.random() * 18,
          life: 1.0,
          decay: 0.55 + Math.random() * 0.4
        });
      }
      for (let s = 0; s < 14; s++) {
        particles.push({
          kind: 'spark',
          x: cx + (Math.random() - 0.5) * 24,
          y: cy,
          vx: (Math.random() - 0.5) * 150,
          vy: -120 - Math.random() * 160,
          r: 2.5 + Math.random() * 2.5,
          life: 1.0,
          decay: 1.8 + Math.random() * 1.1
        });
      }
      if (withSound) {
        playVttSfx(sfxShoot, 'Audio: 48-kHz Kanonenschlag');
        setTimeout(() => {
          if (sc1Mode === 'full') playVttSfx(sfxReload, 'Audio: Trommel-Rastung');
        }, 1150);
      }
    }

    function triggerKnockdown(withSound) {
      knockdownShake = 0.35;
      const cx = (tokGX + 1.0) * GRID_CELL;
      const cy = (tokGY + 1.0) * GRID_CELL;
      for (let k = 0; k < 14; k++) {
        const ang = (k / 14) * Math.PI * 2;
        particles.push({
          kind: 'smoke',
          x: cx + Math.cos(ang) * 45,
          y: cy + Math.sin(ang) * 45,
          vx: Math.cos(ang) * 55,
          vy: Math.sin(ang) * 55,
          r: 14 + Math.random() * 12,
          life: 0.9,
          decay: 0.9
        });
      }
      if (withSound) playVttSfx(sfxDown, 'Audio: Knockdown-Aufprall');
    }

    function stopSc1Ogg() {
      if (sc1OggPlayer && !sc1OggPlayer.paused) {
        sc1OggPlayer.pause();
        sc1OggPlayer.currentTime = 0;
      }
    }

    function setSc1Mode(mode, userTriggered) {
      const prevMode = sc1Mode;
      sc1Mode = mode;
      sc1Buttons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-sc1-mode') === mode);
      });
      stopSc1Ogg();

      if (sc1HpFill && sc1HpText) {
        const isDown = mode === 'down';
        sc1HpFill.classList.toggle('is-zero', isDown);
        sc1HpText.textContent = isDown ? '0 / 42 TP' : '42 / 42 TP';
      }
      document.querySelectorAll('[data-sc1-hud]').forEach((hb) => {
        const hAct = hb.getAttribute('data-sc1-hud');
        const match =
          hAct === mode ||
          (hAct === 'shoot' && mode === 'full') ||
          (hAct === 'toggle-down' && mode === 'down');
        hb.classList.toggle('is-active', match);
      });

      if (mode === 'walk') {
        if (Math.hypot(targetGX - tokGX, targetGY - tokGY) < 0.05) {
          origGX = tokGX;
          origGY = tokGY;
          const wp = PATROL_WAYPOINTS[patrolIdx % PATROL_WAYPOINTS.length];
          patrolIdx++;
          targetGX = wp.x;
          targetGY = wp.y;
        }
      } else if (mode === 'full') {
        targetGX = Math.round(tokGX);
        targetGY = Math.round(tokGY);
        tokGX = targetGX;
        tokGY = targetGY;
        triggerCannonShot(Boolean(userTriggered));
        autoFireCooldown = 2.9;
      } else if (mode === 'down') {
        targetGX = Math.round(tokGX);
        targetGY = Math.round(tokGY);
        tokGX = targetGX;
        tokGY = targetGY;
        if (prevMode !== 'down') triggerKnockdown(Boolean(userTriggered));
      } else {
        targetGX = Math.round(tokGX);
        targetGY = Math.round(tokGY);
        tokGX = targetGX;
        tokGY = targetGY;
      }

      const info = sc1Meta[mode] || sc1Meta.idle;
      if (sc1Hud) sc1Hud.textContent = info.hud;
      if (sc1AudioPill) {
        sc1AudioPill.textContent = info.audio;
        sc1AudioPill.classList.toggle('is-playing', info.playing);
      }
    }

    function syncSc1HudPosition() {
      if (!sc1TokenHud) return;
      const pctX = ((tokGX + 1.0) / 4.0) * 100.0;
      const pctY = ((tokGY + 1.0) / 4.0) * 100.0;
      sc1TokenHud.style.left = pctX.toFixed(2) + '%';
      sc1TokenHud.style.top = pctY.toFixed(2) + '%';
    }

    sc1Buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sc1TokenHud) sc1TokenHud.hidden = true;
        setSc1Mode(btn.getAttribute('data-sc1-mode'), true);
      });
    });

    sc1Canvas.addEventListener('contextmenu', (ev) => {
      ev.preventDefault();
      syncSc1HudPosition();
      if (sc1TokenHud) sc1TokenHud.hidden = !sc1TokenHud.hidden;
    });

    const sc1LeftReload = document.getElementById('sc1-left-reload');
    if (sc1LeftReload) {
      sc1LeftReload.addEventListener('click', () => {
        sc1Muted = false;
        if (sc1MuteBtn) sc1MuteBtn.classList.remove('is-active');
        playVttSfx(sfxReload, 'Audio: Trommel nachgeladen');
      });
    }

    if (sc1MuteBtn) {
      sc1MuteBtn.addEventListener('click', () => {
        sc1Muted = !sc1Muted;
        sc1MuteBtn.classList.toggle('is-active', sc1Muted);
        stopSc1Ogg();
        if (sc1AudioLive) sc1AudioLive.textContent = sc1Muted ? 'Stumm' : 'Bereit';
      });
    }

    document.querySelectorAll('[data-sc1-hud]').forEach((item) => {
      item.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const act = item.getAttribute('data-sc1-hud');
        if (act === 'shoot') {
          if (sc1Mode === 'down') sc1Mode = 'full';
          setSc1Mode('full', true);
        } else if (act === 'toggle-down') {
          setSc1Mode(sc1Mode === 'down' ? 'idle' : 'down', true);
        } else if (act === 'walk' || act === 'idle' || act === 'static') {
          setSc1Mode(act, true);
        } else if (act === 'reload') {
          playVttSfx(sfxReload, 'Audio: Trommel nachgeladen');
        }
      });
    });

    sc1Canvas.addEventListener('click', (ev) => {
      const rect = sc1Canvas.getBoundingClientRect();
      const scaleX = 720 / rect.width;
      const scaleY = 720 / rect.height;
      const cx = (ev.clientX - rect.left) * scaleX;
      const cy = (ev.clientY - rect.top) * scaleY;
      const desiredGX = Math.max(0, Math.min(2, Math.round(cx / GRID_CELL - 1.0)));
      const desiredGY = Math.max(0, Math.min(2, Math.round(cy / GRID_CELL - 1.0)));

      if (desiredGX !== Math.round(tokGX) || desiredGY !== Math.round(tokGY)) {
        origGX = tokGX;
        origGY = tokGY;
        targetGX = desiredGX;
        targetGY = desiredGY;
        patrolPause = 2.2;
        setSc1Mode('walk', true);
      } else if (sc1TokenHud) {
        syncSc1HudPosition();
        sc1TokenHud.hidden = !sc1TokenHud.hidden;
      }
    });

    if (sc1Volume) {
      sc1Volume.addEventListener('input', () => {
        const v = parseFloat(sc1Volume.value || '0.8');
        if (sc1VolumeLabel) sc1VolumeLabel.textContent = Math.round(v * 100) + ' %';
        if (sc1OggPlayer) sc1OggPlayer.volume = v;
      });
    }

    let sc1InView = true;
    let rafId = 0;
    let lastTs = performance.now();

    function renderSc1Frame(nowTs) {
      rafId = 0;
      const dt = Math.min(0.05, Math.max(0.001, (nowTs - lastTs) / 1000));
      lastTs = nowTs;
      const tSec = nowTs / 1000;

      const dx = targetGX - tokGX;
      const dy = targetGY - tokGY;
      const dist = Math.hypot(dx, dy);
      let isMovingNow = false;

      if (dist > 0.012 && sc1Mode !== 'static' && sc1Mode !== 'down') {
        isMovingNow = true;
        const speedCells = 1.32;
        const stepMove = Math.min(dist, speedCells * dt);
        tokGX += (dx / dist) * stepMove;
        tokGY += (dy / dist) * stepMove;
        walkPhase += dt * 9.5;
        stepAccum += stepMove;
        if (stepAccum >= 0.48) {
          stepAccum = 0;
          playVttSfx(sfxStep, 'Audio: Gepanzerter Schritt');
          const footX = (tokGX + 1.0) * GRID_CELL + Math.sin(walkPhase) * 28;
          const footY = (tokGY + 1.0) * GRID_CELL + 60;
          particles.push({
            kind: 'smoke',
            x: footX,
            y: footY,
            vx: (Math.random() - 0.5) * 18,
            vy: -10 - Math.random() * 15,
            r: 9 + Math.random() * 7,
            life: 0.65,
            decay: 1.1
          });
        }
      } else {
        tokGX = targetGX;
        tokGY = targetGY;
        if (sc1Mode === 'walk') {
          patrolPause -= dt;
          if (patrolPause <= 0) {
            origGX = tokGX;
            origGY = tokGY;
            const wp = PATROL_WAYPOINTS[patrolIdx % PATROL_WAYPOINTS.length];
            patrolIdx++;
            targetGX = wp.x;
            targetGY = wp.y;
            patrolPause = 0.85;
          }
        }
      }

      if (sc1Mode === 'full') {
        autoFireCooldown -= dt;
        if (autoFireCooldown <= 0) {
          triggerCannonShot(false);
          autoFireCooldown = 3.0;
        }
      }
      if (muzzleTimer > 0) muzzleTimer = Math.max(0, muzzleTimer - dt);
      if (recoilOffset > 0) recoilOffset = Math.max(0, recoilOffset - dt * 68.0);
      if (knockdownShake > 0) knockdownShake = Math.max(0, knockdownShake - dt);

      if ((sc1Mode === 'idle' || sc1Mode === 'walk' || sc1Mode === 'full') && Math.random() < dt * 9.0) {
        const lx = (tokGX + 1.0) * GRID_CELL + 44;
        const ly = (tokGY + 1.0) * GRID_CELL - 52;
        particles.push({
          kind: 'spark',
          x: lx + (Math.random() - 0.5) * 6,
          y: ly + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 28,
          vy: -22 - Math.random() * 28,
          r: 1.8 + Math.random() * 1.6,
          life: 0.75,
          decay: 1.7
        });
      }
      if (sc1Mode === 'down' && Math.random() < dt * 7.0) {
        const bx = (tokGX + 1.0) * GRID_CELL - 16;
        const by = (tokGY + 1.0) * GRID_CELL + 172;
        particles.push({
          kind: 'smoke',
          x: bx + (Math.random() - 0.5) * 10,
          y: by,
          vx: -8 + (Math.random() - 0.5) * 14,
          vy: -26 - Math.random() * 16,
          r: 8 + Math.random() * 11,
          life: 0.9,
          decay: 0.65
        });
      }

      sc1Ctx.clearRect(0, 0, 720, 720);
      if (imgFloor.complete && imgFloor.naturalWidth > 0) {
        sc1Ctx.drawImage(imgFloor, 0, 0, 720, 720);
      } else {
        sc1Ctx.fillStyle = '#18130f';
        sc1Ctx.fillRect(0, 0, 720, 720);
      }

      const boxX = tokGX * GRID_CELL;
      const boxY = tokGY * GRID_CELL;
      const boxW = GRID_CELL * 2;
      const centerX = boxX + GRID_CELL;
      const centerY = boxY + GRID_CELL;

      if (isMovingNow || sc1Mode === 'walk') {
        const dstX = targetGX * GRID_CELL;
        const dstY = targetGY * GRID_CELL;
        sc1Ctx.save();
        sc1Ctx.fillStyle = 'rgba(74, 222, 128, 0.11)';
        sc1Ctx.strokeStyle = 'rgba(74, 222, 128, 0.72)';
        sc1Ctx.lineWidth = 2;
        sc1Ctx.fillRect(dstX + 2, dstY + 2, boxW - 4, boxW - 4);
        sc1Ctx.strokeRect(dstX + 2, dstY + 2, boxW - 4, boxW - 4);

        const startCX = (origGX + 1.0) * GRID_CELL;
        const startCY = (origGY + 1.0) * GRID_CELL;
        const endCX = dstX + GRID_CELL;
        const endCY = dstY + GRID_CELL;
        sc1Ctx.strokeStyle = 'rgba(236, 197, 116, 0.78)';
        sc1Ctx.setLineDash([7, 5]);
        sc1Ctx.beginPath();
        sc1Ctx.moveTo(startCX, startCY);
        sc1Ctx.lineTo(endCX, endCY);
        sc1Ctx.stroke();
        sc1Ctx.setLineDash([]);

        const cellsMoved = Math.max(1, Math.round(Math.hypot(targetGX - origGX, targetGY - origGY)));
        sc1Ctx.fillStyle = 'rgba(9, 8, 7, 0.88)';
        sc1Ctx.fillRect(endCX - 42, endCY - 13, 84, 24);
        sc1Ctx.strokeStyle = 'rgba(236, 197, 116, 0.7)';
        sc1Ctx.strokeRect(endCX - 42, endCY - 13, 84, 24);
        sc1Ctx.fillStyle = '#ecc574';
        sc1Ctx.font = '600 12px Oswald, sans-serif';
        sc1Ctx.textAlign = 'center';
        sc1Ctx.fillText((cellsMoved * 1.5).toFixed(1) + ' m / ' + cellsMoved * 5 + ' ft', endCX, endCY + 3);
        sc1Ctx.restore();
      }

      sc1Ctx.save();
      sc1Ctx.strokeStyle = sc1Mode === 'down' ? 'rgba(217, 72, 38, 0.82)' : 'rgba(216, 176, 101, 0.62)';
      sc1Ctx.lineWidth = 1.8;
      sc1Ctx.strokeRect(boxX + 3, boxY + 3, boxW - 6, boxW - 6);
      const cLen = 20;
      sc1Ctx.strokeStyle = sc1Mode === 'down' ? '#ef4444' : '#ecc574';
      sc1Ctx.lineWidth = 2.6;
      [
        [boxX + 3, boxY + 3, 1, 1],
        [boxX + boxW - 3, boxY + 3, -1, 1],
        [boxX + 3, boxY + boxW - 3, 1, -1],
        [boxX + boxW - 3, boxY + boxW - 3, -1, -1]
      ].forEach(([cx0, cy0, sx0, sy0]) => {
        sc1Ctx.beginPath();
        sc1Ctx.moveTo(cx0 + sx0 * cLen, cy0);
        sc1Ctx.lineTo(cx0, cy0);
        sc1Ctx.lineTo(cx0, cy0 + sy0 * cLen);
        sc1Ctx.stroke();
      });
      sc1Ctx.restore();

      if (muzzleTimer > 0) {
        const mFrac = muzzleTimer / 0.42;
        const grad = sc1Ctx.createRadialGradient(centerX, centerY - 115, 10, centerX, centerY - 40, 310);
        grad.addColorStop(0, 'rgba(255, 195, 95, ' + (0.58 * mFrac).toFixed(3) + ')');
        grad.addColorStop(0.45, 'rgba(235, 105, 28, ' + (0.28 * mFrac).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(235, 105, 28, 0)');
        sc1Ctx.save();
        sc1Ctx.globalCompositeOperation = 'screen';
        sc1Ctx.fillStyle = grad;
        sc1Ctx.fillRect(0, 0, 720, 720);
        sc1Ctx.restore();
      }

      sc1Ctx.save();
      let drawX = centerX;
      let drawY = centerY + recoilOffset;
      let rotRad = 0;
      let scaleX = 1.0;
      let scaleY = 1.0;

      if (sc1Mode === 'idle' || sc1Mode === 'full') {
        const breath = 0.5 - 0.5 * Math.cos(tSec * 2.7);
        scaleX = 1.0 + 0.036 * breath;
        scaleY = 1.0 + 0.024 * breath;
        rotRad = Math.sin(tSec * 1.35) * 0.026;
        drawY -= breath * 4.5;
      }
      if (isMovingNow) {
        rotRad = Math.sin(walkPhase) * 0.085;
        const bob = Math.abs(Math.sin(walkPhase));
        scaleX = 1.0 + 0.028 * bob;
        scaleY = 1.0 + 0.028 * bob;
        drawY -= bob * 7.5;
      }
      if (knockdownShake > 0) {
        drawX += Math.sin(tSec * 55) * 8 * (knockdownShake / 0.35);
        drawY += Math.cos(tSec * 48) * 6 * (knockdownShake / 0.35);
      }

      sc1Ctx.fillStyle = 'rgba(0, 0, 0, 0.46)';
      sc1Ctx.beginPath();
      sc1Ctx.ellipse(drawX, drawY + 18, 125 * scaleX, 115 * scaleY, 0, 0, Math.PI * 2);
      sc1Ctx.fill();

      sc1Ctx.translate(drawX, drawY);
      sc1Ctx.rotate(rotRad);
      sc1Ctx.scale(scaleX, scaleY);

      if (sc1Mode === 'down') {
        const dBreath = 1.0 + 0.012 * (0.5 - 0.5 * Math.cos(tSec * 1.6));
        if (imgHogrurDown.complete && imgHogrurDown.naturalWidth > 0) {
          const dSize = 460 * dBreath;
          sc1Ctx.drawImage(imgHogrurDown, -dSize / 2, -dSize / 2, dSize, dSize);
        }
      } else {
        if (imgHogrurUp.complete && imgHogrurUp.naturalWidth > 0) {
          const uSize = 570;
          sc1Ctx.drawImage(imgHogrurUp, -uSize / 2, -uSize / 2 + 10, uSize, uSize);
        }
        if (sc1Mode !== 'static') {
          const ep = 0.5 + 0.5 * Math.sin(tSec * 9.0);
          const eg = sc1Ctx.createRadialGradient(44, -52, 1, 44, -52, 16);
          eg.addColorStop(0, 'rgba(255, 240, 180, ' + (0.75 + 0.25 * ep).toFixed(2) + ')');
          eg.addColorStop(0.45, 'rgba(255, 115, 25, ' + (0.45 + 0.25 * ep).toFixed(2) + ')');
          eg.addColorStop(1, 'rgba(255, 115, 25, 0)');
          sc1Ctx.fillStyle = eg;
          sc1Ctx.beginPath();
          sc1Ctx.arc(44, -52, 16, 0, Math.PI * 2);
          sc1Ctx.fill();
        }
      }

      if (muzzleTimer > 0.22 && sc1Mode !== 'down') {
        const fInt = (muzzleTimer - 0.22) / 0.2;
        sc1Ctx.globalCompositeOperation = 'lighter';
        [-14, 0, 14].forEach((barrelX) => {
          const fg = sc1Ctx.createRadialGradient(barrelX, -135, 2, barrelX, -155, 48);
          fg.addColorStop(0, 'rgba(255, 255, 225, ' + (0.95 * fInt).toFixed(2) + ')');
          fg.addColorStop(0.4, 'rgba(255, 150, 35, ' + (0.75 * fInt).toFixed(2) + ')');
          fg.addColorStop(1, 'rgba(217, 72, 38, 0)');
          sc1Ctx.fillStyle = fg;
          sc1Ctx.beginPath();
          sc1Ctx.ellipse(barrelX, -152, 18, 46, 0, 0, Math.PI * 2);
          sc1Ctx.fill();
        });
      }
      sc1Ctx.restore();

      if (sc1Mode === 'down') {
        sc1Ctx.save();
        sc1Ctx.fillStyle = 'rgba(153, 27, 27, 0.92)';
        sc1Ctx.strokeStyle = '#fca5a5';
        sc1Ctx.lineWidth = 1.5;
        sc1Ctx.fillRect(boxX + boxW - 122, boxY + 10, 112, 24);
        sc1Ctx.strokeRect(boxX + boxW - 122, boxY + 10, 112, 24);
        sc1Ctx.fillStyle = '#ffffff';
        sc1Ctx.font = '700 11px Oswald, sans-serif';
        sc1Ctx.textAlign = 'center';
        sc1Ctx.fillText('0 TP · AM BODEN', boxX + boxW - 66, boxY + 26);
        sc1Ctx.restore();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        sc1Ctx.save();
        if (p.kind === 'spark') {
          sc1Ctx.fillStyle = 'rgba(255, 210, 110, ' + Math.min(1, p.life).toFixed(2) + ')';
          sc1Ctx.beginPath();
          sc1Ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          sc1Ctx.fill();
        } else {
          p.r += 14 * dt;
          sc1Ctx.fillStyle = 'rgba(195, 188, 176, ' + (p.life * 0.34).toFixed(3) + ')';
          sc1Ctx.beginPath();
          sc1Ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          sc1Ctx.fill();
        }
        sc1Ctx.restore();
      }

      syncSc1HudPosition();
      scheduleSc1Loop();
    }

    function scheduleSc1Loop() {
      if (!rafId && sc1InView && !document.hidden) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(renderSc1Frame);
      }
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            sc1InView = entry.isIntersecting;
            if (sc1InView) scheduleSc1Loop();
          });
        },
        { rootMargin: '220px 0px' }
      );
      obs.observe(sc1Canvas);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) scheduleSc1Loop();
    });
    imgFloor.addEventListener('load', () => scheduleSc1Loop());
    imgHogrurUp.addEventListener('load', () => scheduleSc1Loop());

    setSc1Mode('idle', false);
    scheduleSc1Loop();
  }

  /* ========================================================================
     2. SHOWCASE 02 — WALDLICHTUNG / LAGERSZENE (24x16 · LICHT, WETTER, TÜREN)
     ======================================================================== */
  const sc2ImgBase = document.getElementById('sc2-img-base');
  const sc2VidFire = document.getElementById('sc2-video-fire');
  const sc2VidFireRain = document.getElementById('sc2-video-fire-rain');
  const sc2RainOverlay = document.getElementById('sc2-rain-overlay');
  const sc2Hud = document.getElementById('sc2-stage-hud');
  const sc2AudioPill = document.getElementById('sc2-audio-indicator');
  const sc2AudioLive = document.getElementById('sc2-audio-live');
  const sc2Volume = document.getElementById('sc2-volume');

  if (sc2ImgBase && sc2VidFire && sc2VidFireRain && sc2RainOverlay) {
    let sc2Light = 'day';
    let sc2Rain = false;
    let sc2Ransacked = false;
    let sc2AudioKey = 'none';

    const sc2Audios = {
      rest: document.getElementById('sc2-audio-rest'),
      threat: document.getElementById('sc2-audio-threat'),
      rain: document.getElementById('sc2-audio-rain')
    };

    function getSc2LightName() {
      if (sc2Ransacked) {
        return sc2Light === 'moon'
          ? 'Geplündertes Lager (Mondnacht)'
          : 'Geplündert & Verwüstet (Tag)';
      }
      const mapDe = {
        day: 'Tag (Intaktes Lager)',
        moon: 'Nacht (Mondlicht)',
        fire: 'Nacht + Lagerfeuer'
      };
      return mapDe[sc2Light] || mapDe.day;
    }

    function getSc2AudioName(key) {
      const mapDe = {
        none: 'Stumm',
        rest: 'Entspannte Rast (Feuer-Pin)',
        threat: 'Bedrohung (Gebüsch-Pin)',
        rain: 'Regengeprassel (Wetter)'
      };
      return mapDe[key] || 'Stumm';
    }

    function renderSc2Stage() {
      sc2VidFire.pause();
      sc2VidFireRain.pause();
      sc2RainOverlay.pause();

      sc2ImgBase.hidden = true;
      sc2VidFire.hidden = true;
      sc2VidFireRain.hidden = true;
      sc2RainOverlay.hidden = true;

      if (sc2Ransacked) {
        sc2ImgBase.src =
          sc2Light === 'moon'
            ? `${ASSET_BASE_SC2}/06_lager_gepluendert_nacht.jpg?v=20261207_v12`
            : `${ASSET_BASE_SC2}/05_lager_gepluendert_tag.jpg?v=20261207_v12`;
        sc2ImgBase.hidden = false;
        if (sc2Rain) {
          sc2RainOverlay.hidden = false;
          sc2RainOverlay.play().catch(() => {});
        }
      } else if (sc2Light === 'day') {
        sc2ImgBase.src = `${ASSET_BASE_SC2}/01_lager_tag.jpg?v=20261207_v8`;
        sc2ImgBase.hidden = false;
        if (sc2Rain) {
          sc2RainOverlay.hidden = false;
          sc2RainOverlay.play().catch(() => {});
        }
      } else if (sc2Light === 'moon') {
        sc2ImgBase.src = `${ASSET_BASE_SC2}/02_lager_nacht_mondlicht.jpg?v=20261207_v8`;
        sc2ImgBase.hidden = false;
        if (sc2Rain) {
          sc2RainOverlay.hidden = false;
          sc2RainOverlay.play().catch(() => {});
        }
      } else if (sc2Light === 'fire') {
        if (sc2Rain) {
          sc2VidFireRain.hidden = false;
          sc2VidFireRain.play().catch(() => {});
        } else {
          sc2VidFire.hidden = false;
          sc2VidFire.play().catch(() => {});
        }
      }

      const firePinEl = document.getElementById('sc2-fire-pin');
      if (firePinEl) {
        firePinEl.hidden = sc2Ransacked;
        firePinEl.classList.toggle('is-active', !sc2Ransacked && sc2Light === 'fire');
      }
      const sndPinEl = document.getElementById('sc2-sound-pin');
      if (sndPinEl) sndPinEl.classList.toggle('is-active', sc2AudioKey === 'threat');
      document.querySelectorAll('[data-tent-door]').forEach((dEl) => {
        dEl.hidden = sc2Ransacked;
      });

      document.querySelectorAll('[data-sc2-quick]').forEach((qb) => {
        const qk = qb.getAttribute('data-sc2-quick');
        if (qk === 'rain') qb.classList.toggle('is-active', sc2Rain);
        else if (qk === 'ransacked') qb.classList.toggle('is-active', sc2Ransacked);
        else if (qk === 'fire') qb.classList.toggle('is-active', !sc2Ransacked && sc2Light === 'fire');
        else qb.classList.toggle('is-active', qk === sc2Light);
      });

      const radRest = document.getElementById('sc2-radius-rest');
      const radThreat = document.getElementById('sc2-radius-threat');
      if (radRest) radRest.classList.toggle('is-playing', sc2AudioKey === 'rest');
      if (radThreat) radThreat.classList.toggle('is-playing', sc2AudioKey === 'threat');

      const lName = getSc2LightName();
      if (sc2Hud) sc2Hud.textContent = lName + (sc2Rain ? ' + Regen-Wetter-Overlay' : '');
      if (sc2AudioLive) sc2AudioLive.textContent = getSc2AudioName(sc2AudioKey);
    }

    function setSc2Audio(key) {
      Object.entries(sc2Audios).forEach(([k, el]) => {
        if (k !== key && el && !el.paused) {
          el.pause();
          el.currentTime = 0;
        }
      });

      const stopBtn = document.getElementById('sc2-audio-stop');
      if (key === 'none' || !sc2Audios[key]) {
        sc2AudioKey = 'none';
        if (sc2AudioPill) {
          sc2AudioPill.textContent = 'Klangkulisse: Aus';
          sc2AudioPill.classList.remove('is-playing');
        }
        if (stopBtn) stopBtn.classList.remove('is-active');
      } else {
        sc2AudioKey = key;
        const target = sc2Audios[key];
        target.volume = parseFloat(sc2Volume ? sc2Volume.value : '0.8') || 0.8;
        target.play().catch(() => {});
        if (sc2AudioPill) {
          sc2AudioPill.textContent = 'Klangkulisse: ' + getSc2AudioName(key);
          sc2AudioPill.classList.add('is-playing');
        }
      }
      renderSc2Stage();
    }

    const sc2ToggleRadiiBtn = document.getElementById('sc2-toggle-radii');
    if (sc2ToggleRadiiBtn) {
      sc2ToggleRadiiBtn.addEventListener('click', () => {
        const show = sc2ToggleRadiiBtn.classList.toggle('is-active');
        ['sc2-radius-rest', 'sc2-radius-threat'].forEach((rid) => {
          const el = document.getElementById(rid);
          if (el) el.hidden = !show;
        });
      });
    }

    const sc2StopBtn = document.getElementById('sc2-audio-stop');
    if (sc2StopBtn) sc2StopBtn.addEventListener('click', () => setSc2Audio('none'));

    const sc2VolumeLabel = document.getElementById('sc2-volume-label');
    if (sc2Volume) {
      sc2Volume.addEventListener('input', () => {
        const v = parseFloat(sc2Volume.value || '0.8');
        if (sc2VolumeLabel) sc2VolumeLabel.textContent = Math.round(v * 100) + ' %';
        Object.values(sc2Audios).forEach((el) => {
          if (el) el.volume = v;
        });
      });
    }

    const sc2MediaBox = document.getElementById('sc2-media-box');
    const sc2MapShield = document.getElementById('sc2-map-shield');
    const sc2SceneHud = document.getElementById('sc2-scene-hud');
    const sc2FirePin = document.getElementById('sc2-fire-pin');
    const sc2SoundPin = document.getElementById('sc2-sound-pin');

    document.querySelectorAll('[data-sc2-quick]').forEach((qb) => {
      qb.addEventListener('click', () => {
        const q = qb.getAttribute('data-sc2-quick');
        if (q === 'rain') {
          sc2Rain = !sc2Rain;
          if (sc2Rain) setSc2Audio('rain');
          else if (sc2AudioKey === 'rain') setSc2Audio('none');
          else renderSc2Stage();
        } else if (q === 'ransacked') {
          sc2Ransacked = !sc2Ransacked;
          if (sc2Ransacked) {
            if (sc2Light === 'fire') sc2Light = 'day';
            if (sc2AudioKey !== 'rain') setSc2Audio('threat');
            else renderSc2Stage();
          } else if (sc2AudioKey === 'threat') {
            setSc2Audio('none');
          } else {
            renderSc2Stage();
          }
        } else if (q === 'fire') {
          sc2Ransacked = false;
          sc2Light = 'fire';
          if (sc2AudioKey !== 'rain') setSc2Audio('rest');
          else renderSc2Stage();
        } else {
          sc2Light = q;
          if (sc2AudioKey === 'rest') setSc2Audio('none');
          else renderSc2Stage();
        }
      });
    });

    if (sc2FirePin) {
      sc2FirePin.addEventListener('click', (ev) => {
        ev.stopPropagation();
        sc2Ransacked = false;
        sc2Light = sc2Light === 'fire' ? 'day' : 'fire';
        sc2FirePin.classList.toggle('is-active', sc2Light === 'fire');
        if (sc2Light === 'fire') setSc2Audio('rest');
        else if (sc2AudioKey === 'rest') setSc2Audio('none');
        else renderSc2Stage();
      });
    }

    if (sc2SoundPin) {
      sc2SoundPin.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const nextAud = sc2AudioKey === 'threat' ? 'none' : 'threat';
        sc2SoundPin.classList.toggle('is-active', nextAud === 'threat');
        setSc2Audio(nextAud);
      });
    }

    document.querySelectorAll('[data-tent-door]').forEach((doorBtn) => {
      doorBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const num = doorBtn.getAttribute('data-tent-door');
        const isOpen = doorBtn.classList.toggle('is-open');
        doorBtn.innerHTML = isOpen
          ? '<svg viewBox="0 0 24 24"><path d="M5 3h10v18H5z"/><path d="M15 3l4 2v14l-4 2"/></svg>'
          : '<svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="18" rx="1"/><circle cx="15" cy="12" r="1"/></svg>';
        try {
          const clone = sfxReload.cloneNode();
          clone.volume = parseFloat(sc2Volume ? sc2Volume.value : '0.8') || 0.8;
          clone.play().catch(() => {});
        } catch (_) {}
        if (sc2Hud) {
          sc2Hud.textContent =
            'Zelt ' +
            num +
            ' (door: 1): ' +
            (isOpen ? 'Geöffnet (Sichtlinie frei)' : 'Geschlossen (Sichtlinie blockiert)');
        }
      });
    });

    function openSc2Ring(ev) {
      if (!sc2MediaBox || !sc2SceneHud) return;
      ev.preventDefault();
      const r = sc2MediaBox.getBoundingClientRect();
      sc2SceneHud.style.left = Math.max(120, Math.min(r.width - 120, ev.clientX - r.left)) + 'px';
      sc2SceneHud.style.top = Math.max(36, Math.min(r.height - 36, ev.clientY - r.top)) + 'px';
      sc2SceneHud.hidden = false;
    }

    if (sc2MapShield && sc2SceneHud) {
      sc2MapShield.addEventListener('contextmenu', openSc2Ring);
      sc2MapShield.addEventListener('click', (ev) => {
        if (!sc2SceneHud.hidden) sc2SceneHud.hidden = true;
        else openSc2Ring(ev);
      });
    }

    document.querySelectorAll('[data-sc2-ctx]').forEach((cBtn) => {
      cBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const act = cBtn.getAttribute('data-sc2-ctx');
        if (sc2SceneHud) sc2SceneHud.hidden = true;
        if (act === 'day' || act === 'moon' || act === 'fire') {
          if (act === 'fire') sc2Ransacked = false;
          sc2Light = act;
          if (act === 'fire') setSc2Audio('rest');
          else renderSc2Stage();
        } else if (act === 'toggle-rain') {
          sc2Rain = !sc2Rain;
          if (sc2Rain) setSc2Audio('rain');
          else if (sc2AudioKey === 'rain') setSc2Audio('none');
          else renderSc2Stage();
        } else if (act === 'toggle-ransacked') {
          sc2Ransacked = !sc2Ransacked;
          if (sc2Ransacked && sc2Light === 'fire') sc2Light = 'day';
          if (sc2Ransacked && sc2AudioKey !== 'rain') setSc2Audio('threat');
          else renderSc2Stage();
        } else if (act === 'audio-threat') {
          setSc2Audio(sc2AudioKey === 'threat' ? 'none' : 'threat');
        }
      });
    });

    const inspectorPre = document.getElementById('vtt-file-inspector');
    let currentInspectTarget = '';

    async function toggleInspectFile(relPath, fallbackSummary) {
      if (!inspectorPre) return;
      if (!inspectorPre.hidden && currentInspectTarget === relPath) {
        inspectorPre.hidden = true;
        currentInspectTarget = '';
        return;
      }
      currentInspectTarget = relPath;
      inspectorPre.hidden = false;
      inspectorPre.textContent = 'Lade ' + relPath + ' ...';
      try {
        const resp = await fetch(relPath);
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        const raw = await resp.text();
        const truncNote = '\n\n/* ... gekürzte Vorschau (vollständige Datei über den Download-Button ladbar) ... */';
        inspectorPre.textContent = raw.length > 4200 ? raw.slice(0, 4200) + truncNote : raw;
      } catch (_) {
        inspectorPre.textContent = fallbackSummary;
      }
    }

    const btnInspectFoundry = document.getElementById('btn-inspect-foundry');
    if (btnInspectFoundry) {
      btnInspectFoundry.addEventListener('click', () => {
        toggleInspectFile(
          `${ASSET_BASE_SC2}/lagersituation_foundry_v12_scene.json`,
          '{\n  "name": "BAALPHEMOR VTT-Schmiede — Lagersituation (24x16)",\n  "background": { "src": "modules/baalphemor-vtt-schmiede-demo/maps/02_lager_nacht_mondlicht_140px.webp" },\n  "width": 3360,\n  "height": 2240,\n  "grid": { "type": 1, "size": 140, "units": "m", "distance": 1.5 },\n  "walls_count": 172,\n  "interactive_tent_doors": 3,\n  "lights": [{ "x": 1680, "y": 1120, "config": { "color": "#ff9e3b", "animation": { "type": "torch" } } }],\n  "sounds_count": 3\n}'
        );
      });
    }

    const btnInspectUvtt = document.getElementById('btn-inspect-uvtt');
    if (btnInspectUvtt) {
      btnInspectUvtt.addEventListener('click', () => {
        toggleInspectFile(
          `${ASSET_BASE_SC2}/lagersituation_universal.dd2vtt`,
          '{\n  "format": 0.3,\n  "resolution": { "map_origin": { "x": 0, "y": 0 }, "map_size": { "x": 24, "y": 16 }, "pixels_per_grid": 140 },\n  "line_of_sight_segments": 169,\n  "portals_count": 3\n}'
        );
      });
    }
  }
})();
