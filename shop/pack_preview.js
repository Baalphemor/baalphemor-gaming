/* ==========================================================================
   BAALPHEMOR GAMING — Interaktive Einzel-Effekt- & 48-kHz-Sound-Vorschau
   Steuert die Detail-Unterseiten für Zauberpaket I & Angriffspaket I
   (0 CPU-Last im Ruhezustand · gebackene Anti-Rip-WebMs ohne Alpha-Kanal).
   ========================================================================== */
(function () {
  'use strict';

  let soundEnabled = true;
  let activeAudio = null;
  let activeCard = null;

  function stopAudio() {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (_) {}
      activeAudio = null;
    }
    activeCard = null;
  }

  function playPreviewAudio(card, src, isLoop) {
    if (!soundEnabled || !src) return;
    stopAudio();
    try {
      const a = new Audio(src);
      a.loop = Boolean(isLoop);
      a.volume = isLoop ? 0.38 : 0.68;
      activeAudio = a;
      activeCard = card;
      a.play().catch(() => {});
    } catch (_) {}
  }

  function setCardPlaying(card, shouldPlay, withAudio) {
    const vid = card.querySelector('video');
    const playBtn = card.querySelector('[data-pack-play]');
    const lbl = playBtn ? playBtn.querySelector('[data-play-label]') : null;
    const sfxSrc = card.getAttribute('data-sfx-src') || '';
    const isLoop = card.getAttribute('data-sfx-loop') === 'true';
    if (!vid) return;

    if (shouldPlay) {
      card.classList.add('is-playing');
      if (lbl) lbl.textContent = 'Pause';
      vid.play().catch(() => {});
      if (withAudio) {
        if (sfxSrc) playPreviewAudio(card, sfxSrc, isLoop);
        else stopAudio();
      }
    } else {
      card.classList.remove('is-playing');
      if (lbl) lbl.textContent = 'Abspielen';
      try {
        vid.pause();
      } catch (_) {}
      if (activeCard === card) stopAudio();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const cards = Array.from(document.querySelectorAll('[data-pack-demo-card]'));
    const videoCards = cards.filter((c) => Boolean(c.querySelector('video')));
    const soundToggleBtn = document.getElementById('pack-sound-toggle');
    const playAllBtn = document.getElementById('pack-play-all-toggle');
    let allPlaying = false;

    if (soundToggleBtn) {
      soundToggleBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        if (!soundEnabled) stopAudio();
        const span = soundToggleBtn.querySelector('[data-sound-state]');
        if (span) span.textContent = soundEnabled ? 'Ton bei Klick: An' : 'Ton bei Klick: Stumm';
      });
    }

    if (playAllBtn) {
      playAllBtn.addEventListener('click', () => {
        allPlaying = !allPlaying;
        if (!allPlaying) stopAudio();
        videoCards.forEach((c) => setCardPlaying(c, allPlaying, false));
        const span = playAllBtn.querySelector('[data-playall-state]');
        if (span) {
          span.textContent = allPlaying
            ? `Alle ${videoCards.length} Animationen pausieren`
            : `Alle ${videoCards.length} Animationen gleichzeitig zeigen`;
        }
      });
    }

    cards.forEach((card) => {
      const stage = card.querySelector('.pack-demo-stage');
      const playBtn = card.querySelector('[data-pack-play]');
      const sfxBtn = card.querySelector('[data-pack-sfx]');
      const sfxSrc = card.getAttribute('data-sfx-src') || '';
      const isLoop = card.getAttribute('data-sfx-loop') === 'true';

      function toggleCard(e) {
        if (e) e.stopPropagation();
        const next = !card.classList.contains('is-playing');
        setCardPlaying(card, next, next);
      }

      if (playBtn) playBtn.addEventListener('click', toggleCard);
      if (stage) {
        stage.addEventListener('click', (e) => {
          if (e.target && e.target.closest && e.target.closest('[data-pack-sfx]')) return;
          toggleCard(e);
        });
      }
      if (sfxBtn && sfxSrc) {
        sfxBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (!soundEnabled) {
            soundEnabled = true;
            const span = soundToggleBtn && soundToggleBtn.querySelector('[data-sound-state]');
            if (span) span.textContent = 'Ton bei Klick: An';
          }
          if (!card.classList.contains('is-playing')) {
            setCardPlaying(card, true, false);
          }
          playPreviewAudio(card, sfxSrc, isLoop);
        });
      }
    });
  });
})();
