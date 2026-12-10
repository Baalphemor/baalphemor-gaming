// ========================================================
// BAALPHEMOR GAMING — MULTI-PAGE HUB, SHOP, SCHATZKAMMER & REGEL-PORTAL
// Modals · Mobile Nav · DSGVO · Suche/Themen-Filter · PLA-Beweis · LP-Rechner · 2W12-App
// ========================================================

document.addEventListener('DOMContentLoaded', () => {

  // ========================================================
  // 1. MODALS (IMPRESSUM, DATENSCHUTZ, DISCLAIMER, LIGHTBOX)
  // ========================================================
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    if (!document.querySelector('.modal-overlay.is-open')) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.locked-portal-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('modal-locked-portal');
    });
  });

  function activateModalTrigger(trigger, e) {
    if (e) e.preventDefault();
    const targetId = trigger.getAttribute('data-modal');
    const lbSrc = trigger.getAttribute('data-lightbox-src');
    const lbTitle = trigger.getAttribute('data-lightbox-title');
    if (lbSrc && targetId) {
      const modalEl = document.getElementById(targetId);
      const imgEl = modalEl ? modalEl.querySelector('[data-lightbox-target-img]') : null;
      const titleEl = modalEl ? modalEl.querySelector('[data-lightbox-target-title]') : null;
      if (imgEl) imgEl.setAttribute('src', lbSrc);
      if (titleEl && lbTitle) titleEl.textContent = lbTitle;
    }
    if (targetId) openModal(targetId);
  }

  document.querySelectorAll('.modal-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => activateModalTrigger(trigger, e));
    if (trigger.getAttribute('role') === 'button') {
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          activateModalTrigger(trigger, e);
        }
      });
    }
  });

  document.querySelectorAll('.modal-overlay').forEach(modal => {
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
    const actionBtn = modal.querySelector('.modal-action-btn');
    if (actionBtn) {
      actionBtn.addEventListener('click', () => closeModal(modal));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.is-open').forEach(m => closeModal(m));
    }
  });

  // ========================================================
  // 2. MOBILE MENU DRAWER
  // ========================================================
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => mobileDrawer.classList.toggle('is-open'));
    mobileDrawer.querySelectorAll('.mobile-link').forEach(l => {
      l.addEventListener('click', () => mobileDrawer.classList.remove('is-open'));
    });
  }

  // ========================================================
  // 3. DSGVO COOKIE CONSENT BANNER
  // ========================================================
  const cookieBanner = document.getElementById('cookie-banner');
  const btnNecessary = document.getElementById('cookie-necessary-btn');
  const btnAcceptAll = document.getElementById('cookie-accept-all-btn');
  const btnOpenCookie = document.getElementById('open-cookie-settings-btn');

  function saveCookieChoice(choice) {
    try {
      localStorage.setItem('baalphemor_gaming_cookie_consent', JSON.stringify({
        choice,
        timestamp: new Date().toISOString()
      }));
    } catch (e) {}
    if (cookieBanner) cookieBanner.classList.remove('is-visible');
  }

  try {
    const existing = localStorage.getItem('baalphemor_gaming_cookie_consent');
    if (!existing && cookieBanner) {
      cookieBanner.classList.add('is-visible');
    }
  } catch (e) {}

  if (btnNecessary) btnNecessary.addEventListener('click', () => saveCookieChoice('necessary'));
  if (btnAcceptAll) btnAcceptAll.addEventListener('click', () => saveCookieChoice('all'));
  if (btnOpenCookie) {
    btnOpenCookie.addEventListener('click', (e) => {
      e.preventDefault();
      if (cookieBanner) cookieBanner.classList.add('is-visible');
    });
  }

  // ========================================================
  // 4. COPY-TO-CLIPBOARD HELFER (VTT-Manifest-URLs)
  // ========================================================
  document.querySelectorAll('[data-copy-text]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy-text') || '';
      if (!val) return;
      const origLabel = btn.textContent;
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = 'Kopiert ✓';
      } catch (e) {
        btn.textContent = 'URL markieren';
      }
      setTimeout(() => {
        btn.textContent = origLabel;
      }, 1800);
    });
  });

  // ========================================================
  // 5. INTERAKTIVES NACHSCHLAGEWERK, THEMEN-, STIMMUNGS- & KATALOG-SUCHE
  // ========================================================
  document.querySelectorAll('[data-directory-root]').forEach(root => {
    const searchInput = root.querySelector('[data-dir-search]');
    const sortSelect = root.querySelector('[data-dir-sort]');
    const resetBtn = root.querySelector('[data-dir-reset]');
    const countEl = root.querySelector('[data-dir-count]');
    const activeCharChip = root.querySelector('[data-dir-active-char]');
    const emptyEl = root.querySelector('[data-dir-empty]');
    const listContainer = root.querySelector('[data-dir-list]');
    const eraPills = Array.from(root.querySelectorAll('[data-dir-era]'));
    const moodPills = Array.from(root.querySelectorAll('[data-dir-mood]'));
    const quickQueryBtns = Array.from(root.querySelectorAll('[data-quick-query]'));
    const charBtns = Array.from(root.querySelectorAll('[data-dir-char]'));
    const codexCards = Array.from(root.querySelectorAll('[data-codex-item]'));

    if (!listContainer) return;
    const items = Array.from(listContainer.querySelectorAll('[data-dir-item]'));

    let activeEra = 'all';
    let activeMood = 'all';
    let activeChar = '';
    let activeCharLabel = '';

    // URL-Suchparameter optional übernehmen (?q=...&ref=...&loc=...&era=...&mood=...&char=...)
    try {
      const params = new URLSearchParams(window.location.search);
      const qParam = params.get('q') || params.get('ref') || params.get('loc');
      const eraParam = params.get('era');
      const moodParam = params.get('mood');
      const charParam = params.get('char');
      if (qParam && searchInput) searchInput.value = qParam.replace(/-/g, ' ');
      if (eraParam && eraPills.some(p => p.getAttribute('data-dir-era') === eraParam)) {
        activeEra = eraParam;
        eraPills.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-dir-era') === activeEra));
      }
      if (moodParam && moodPills.some(p => p.getAttribute('data-dir-mood') === moodParam)) {
        activeMood = moodParam;
        moodPills.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-dir-mood') === activeMood));
      }
      if (charParam) {
        const matchBtn = charBtns.find(b => b.getAttribute('data-dir-char') === charParam);
        activeChar = charParam;
        activeCharLabel = matchBtn ? (matchBtn.getAttribute('data-dir-char-label') || charParam) : charParam;
      }
    } catch (e) {}

    function applyFilters() {
      const rawQuery = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const tokens = rawQuery ? rawQuery.split(/\s+/).filter(Boolean) : [];
      const sortMode = sortSelect ? sortSelect.value : 'default';

      const sorted = items.slice().sort((a, b) => {
        const yearA = Number(a.getAttribute('data-year') || 0);
        const yearB = Number(b.getAttribute('data-year') || 0);
        const orderA = Number(a.getAttribute('data-order') || 0);
        const orderB = Number(b.getAttribute('data-order') || 0);
        if (sortMode === 'year_asc') return yearA - yearB || orderA - orderB;
        if (sortMode === 'year_desc') return yearB - yearA || orderA - orderB;
        if (sortMode === 'order_desc') return orderB - orderA;
        return orderA - orderB;
      });

      let visibleCount = 0;
      sorted.forEach((card, idx) => {
        if (sortSelect && listContainer.children[idx] !== card) {
          listContainer.appendChild(card);
        }
        const eras = (' ' + (card.getAttribute('data-era') || '') + ' ').toLowerCase();
        const moods = (' ' + (card.getAttribute('data-mood') || '') + ' ').toLowerCase();
        const chars = (' ' + (card.getAttribute('data-chars') || '') + ' ').toLowerCase();
        const haystack = (
          (card.getAttribute('data-search') || '') + ' ' +
          (card.textContent || '')
        ).toLowerCase();

        const eraMatch = activeEra === 'all' || eras.includes(' ' + activeEra.toLowerCase() + ' ');
        const moodMatch = activeMood === 'all' || moods.includes(' ' + activeMood.toLowerCase() + ' ');
        const charMatch = !activeChar || chars.includes(' ' + activeChar.toLowerCase() + ' ');
        const queryMatch = tokens.length === 0 || tokens.every(tok => haystack.includes(tok));

        const show = eraMatch && moodMatch && charMatch && queryMatch;
        card.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });

      codexCards.forEach(cCard => {
        const cid = cCard.getAttribute('data-codex-id') || '';
        cCard.classList.toggle('is-selected', Boolean(activeChar && cid === activeChar));
      });

      if (countEl) {
        countEl.textContent = `${visibleCount} von ${items.length} Einträgen angezeigt`;
      }

      if (activeCharChip) {
        if (activeChar) {
          activeCharChip.hidden = false;
          activeCharChip.textContent = `Charakter-Filter: ${activeCharLabel || activeChar} (× zum Aufheben)`;
        } else {
          activeCharChip.hidden = true;
          activeCharChip.textContent = '';
        }
      }

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    }

    eraPills.forEach(pill => {
      pill.addEventListener('click', () => {
        activeEra = pill.getAttribute('data-dir-era') || 'all';
        eraPills.forEach(p => p.classList.toggle('is-active', p === pill));
        applyFilters();
      });
    });

    root.querySelectorAll('[data-switch-era]').forEach(link => {
      link.addEventListener('click', () => {
        const targetEra = link.getAttribute('data-switch-era') || 'all';
        if (activeEra !== 'all' && activeEra !== targetEra) {
          activeEra = 'all';
          eraPills.forEach(p => p.classList.toggle('is-active', (p.getAttribute('data-dir-era') || '') === 'all'));
          applyFilters();
        }
      });
    });

    moodPills.forEach(pill => {
      pill.addEventListener('click', () => {
        activeMood = pill.getAttribute('data-dir-mood') || 'all';
        moodPills.forEach(p => p.classList.toggle('is-active', p === pill));
        applyFilters();
      });
    });

    quickQueryBtns.forEach(qBtn => {
      qBtn.addEventListener('click', () => {
        const kw = qBtn.getAttribute('data-quick-query') || '';
        if (searchInput) {
          searchInput.value = searchInput.value.trim().toLowerCase() === kw.toLowerCase() ? '' : kw;
          applyFilters();
        }
      });
    });

    charBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetChar = btn.getAttribute('data-dir-char') || '';
        if (activeChar === targetChar) {
          activeChar = '';
          activeCharLabel = '';
        } else {
          activeChar = targetChar;
          activeCharLabel = btn.getAttribute('data-dir-char-label') || targetChar;
          const listAnchor = root.querySelector('[data-dir-results-anchor]');
          if (listAnchor) listAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        applyFilters();
      });
    });

    if (activeCharChip) {
      activeCharChip.style.cursor = 'pointer';
      activeCharChip.addEventListener('click', () => {
        activeChar = '';
        activeCharLabel = '';
        applyFilters();
      });
    }

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (sortSelect) sortSelect.addEventListener('change', applyFilters);

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.selectedIndex = 0;
        activeEra = 'all';
        activeMood = 'all';
        activeChar = '';
        activeCharLabel = '';
        eraPills.forEach((p, idx) => p.classList.toggle('is-active', idx === 0));
        moodPills.forEach((p, idx) => p.classList.toggle('is-active', idx === 0));
        applyFilters();
      });
    }

    applyFilters();
  });

  // ========================================================
  // 5b. RSA CHARAKTER-PORTRÄTS: GEZEICHNET / VOR DEM ZEICHEN UMSCHALTER
  // ========================================================
  document.querySelectorAll('[data-portrait-wrap]').forEach(wrap => {
    const imgEl = wrap.querySelector('[data-codex-portrait]');
    const zoomTrigger = wrap.querySelector('.modal-trigger');
    const phaseBtns = Array.from(wrap.querySelectorAll('[data-portrait-src]'));
    if (!imgEl || phaseBtns.length === 0) return;

    phaseBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const nextSrc = btn.getAttribute('data-portrait-src') || '';
        const nextAlt = btn.getAttribute('data-portrait-alt') || '';
        const nextTitle = btn.getAttribute('data-portrait-title') || nextAlt;
        if (!nextSrc) return;
        imgEl.setAttribute('src', nextSrc);
        if (nextAlt) imgEl.setAttribute('alt', nextAlt);
        if (zoomTrigger) {
          zoomTrigger.setAttribute('data-lightbox-src', nextSrc);
          if (nextTitle) zoomTrigger.setAttribute('data-lightbox-title', nextTitle);
        }
        phaseBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      });
    });
  });

  // ========================================================
  // 6. SHOP: GRAUER-PLA-BEWEIS & ETAGEN-UMSCHALTER
  // ========================================================
  document.querySelectorAll('[data-pla-card]').forEach(card => {
    const toggleBtn = card.querySelector('[data-pla-toggle]');
    const statusBadge = card.querySelector('[data-pla-status]');
    const captionEl = card.querySelector('[data-pla-caption]');
    const origStatus = statusBadge ? statusBadge.textContent : '';
    const origCaption = captionEl ? captionEl.textContent : '';

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const active = card.classList.toggle('is-pla-proof');
        toggleBtn.classList.toggle('is-active', active);
        toggleBtn.textContent = active ? '⇄ Zur 3-Wege-Übersicht' : '⇄ Grauer PLA-Beweis';
        if (statusBadge) {
          statusBadge.textContent = active
            ? 'PLA-Fokus · 0 % Supports · <= 180×180 mm'
            : origStatus;
        }
        if (captionEl) {
          captionEl.textContent = active
            ? (card.getAttribute('data-pla-proof-text') || origCaption)
            : origCaption;
        }
      });
    }

    const floorBtns = Array.from(card.querySelectorAll('[data-floor-btn]'));
    const floorLabel = card.querySelector('[data-floor-label]');
    floorBtns.forEach(fBtn => {
      fBtn.addEventListener('click', () => {
        floorBtns.forEach(b => b.classList.toggle('is-active', b === fBtn));
        if (floorLabel) {
          floorLabel.textContent = fBtn.getAttribute('data-floor-desc') || fBtn.textContent;
        }
      });
    });
  });

  // ========================================================
  // 7. RANGLISTE: LIVE PATREON-LP, DIREKTKÄUFE & KICKSTARTER RECHNER (1 € = 1 LP)
  // ========================================================
  const simRoot = document.getElementById('loyalty-simulator');
  if (simRoot) {
    const tierSel = document.getElementById('sim-tier-select');
    const monthsRange = document.getElementById('sim-months-range');
    const oneTimeSel = document.getElementById('sim-onetime-select');
    const directSel = document.getElementById('sim-direct-select');
    const monthsLabel = document.getElementById('sim-months-label');
    const baseLpEl = document.getElementById('sim-base-lp');
    const directLpEl = document.getElementById('sim-direct-lp');
    const oneTimeLpEl = document.getElementById('sim-onetime-lp');
    const totalLpEl = document.getElementById('sim-total-lp');
    const rankNameEl = document.getElementById('sim-rank-name');
    const bracketEl = document.getElementById('sim-list-bracket');
    const bonusUnlocksEl = document.getElementById('sim-bonus-unlocks');

    function resolveRank(lp) {
      if (lp <= 0)  return { name: 'Noch kein Rang (0 LP)', bracket: 'Ab 1 LP gelistet' };
      if (lp >= 300) return { name: 'Rang 8 · Ewige Garde', bracket: 'Bereich: Ab 250 LP' };
      if (lp >= 250) return { name: 'Rang 7 · Legende von Balurea', bracket: 'Bereich: Ab 250 LP' };
      if (lp >= 150) return { name: 'Rang 6 · Hoher Ordensmeister', bracket: 'Bereich: Ab 100 LP' };
      if (lp >= 100) return { name: 'Rang 5 · Ordensmeister', bracket: 'Bereich: Ab 100 LP' };
      if (lp >= 50)  return { name: 'Rang 4 · Schildwache', bracket: 'Bereich: Ab 50 LP' };
      if (lp >= 25)  return { name: 'Rang 3 · Veteran der Grenzmark', bracket: 'Bereich: Ab 25 LP' };
      if (lp >= 10)  return { name: 'Rang 2 · Eingeweihter', bracket: 'Bereich: Ab 10 LP' };
      return { name: 'Rang 1 · Gefährte des Aufbruchs', bracket: 'Bereich: Ab 1 LP' };
    }

    function resolveUnlocks(lp) {
      if (lp >= 100) return 'Smaragd- & Blutgold-Würfel, Rahmen + 1. Ehrenstern';
      if (lp >= 60)  return 'Smaragd- & Blutgold-Würfel + Charakterrahmen';
      if (lp >= 30)  return 'Smaragd-Würfel + Inquisitions-Charakterrahmen';
      if (lp >= 12)  return 'Smaragd-Würfel im Hör- & Abenteuerbuch';
      return 'Ab 12 LP: Erste Bonus-Würfelfarbe im Abenteuerbuch';
    }

    function updateSim() {
      const eurPerMonth = Number(tierSel ? tierSel.value : 4);
      const months = Number(monthsRange ? monthsRange.value : 12);
      const oneTimeLp = Number(oneTimeSel ? oneTimeSel.value : 0);
      const directLp = Number(directSel ? directSel.value : 19);
      const activeMonths = eurPerMonth > 0 ? months : 0;
      const baseLp = eurPerMonth * activeMonths;
      const totalLp = baseLp + oneTimeLp + directLp;
      const rank = resolveRank(totalLp);

      if (monthsLabel) {
        if (eurPerMonth === 0) {
          monthsLabel.textContent = '0 Monate (ohne Monatsstufe)';
        } else {
          monthsLabel.textContent = `${months} ${months === 1 ? 'Monat' : 'Monate'}`;
        }
      }
      if (baseLpEl) baseLpEl.textContent = `${baseLp} LP`;
      if (directLpEl) directLpEl.textContent = `+${directLp} LP`;
      if (oneTimeLpEl) oneTimeLpEl.textContent = `+${oneTimeLp} LP`;
      if (totalLpEl) totalLpEl.textContent = `${totalLp} LP`;
      if (rankNameEl) rankNameEl.textContent = rank.name;
      if (bracketEl) bracketEl.textContent = rank.bracket;
      if (bonusUnlocksEl) bonusUnlocksEl.textContent = resolveUnlocks(totalLp);
    }

    if (tierSel) tierSel.addEventListener('change', updateSim);
    if (monthsRange) monthsRange.addEventListener('input', updateSim);
    if (oneTimeSel) oneTimeSel.addEventListener('change', updateSim);
    if (directSel) directSel.addEventListener('change', updateSim);
    updateSim();
  }

  // ========================================================
  // 8. INTERAKTIVE 2W12-WÜRFEL-APP AUF /REGELN/
  // ========================================================
  const rollBtn = document.getElementById('roll-action-btn');
  const die1Box = document.getElementById('die-1');
  const die2Box = document.getElementById('die-2');
  const die1Val = document.getElementById('die-1-val');
  const die2Val = document.getElementById('die-2-val');
  const totalVal = document.getElementById('dice-total-val');
  const outcome8 = document.getElementById('outcome-8');
  const outcome12 = document.getElementById('outcome-12');
  const outcome14 = document.getElementById('outcome-14');

  function rollDie(sides) {
    return Math.floor(Math.random() * sides) + 1;
  }

  function evaluateDefense(sum, vt, isCrit, isFumble) {
    const hit = sum >= vt;
    const margin = sum - vt;
    const eg = hit ? Math.floor(Math.max(0, margin) / 4) : 0;

    let statusText = hit ? '✅ Probe gelingt' : '❌ Abgewehrt';
    let statusClass = hit ? 'is-hit' : 'is-miss';
    let hint = '';

    if (isFumble) {
      statusText = '☠️ Patzer (Doppel-1)';
      statusClass = 'is-miss';
      hint = 'Blöße (EG -3) — dramatischer Fehlschlag!';
    } else if (isCrit) {
      statusText = '💥 Kritischer Erfolg (Doppel-12)';
      statusClass = 'is-hit';
      hint = 'Meister-Meilenstein & maximale Durchschlagswirkung!';
    } else if (hit) {
      if (eg >= 2) hint = '⚔️ Waffen-Meilenstein (+2 EG Bonusschaden)!';
      else if (eg === 1) hint = '⚔️ Starker Treffer (+1 EG Zusatzwirkung)';
      else hint = '🗡️ Regulärer Volltreffer (100 % Grundwirkung)';
    } else {
      if (margin >= -2) hint = '🛡️ Knappe Parade / Streifzone';
      else hint = '🛡️ Klinge gleitet am gehärteten Stahl ab';
    }

    const marginDisplay = margin >= 0 ? `+${margin}` : `${margin}`;
    return `
      <div class="outcome-status ${statusClass}">${statusText}</div>
      <div class="outcome-margin">Wurf <strong>${sum}</strong> vs VT ${vt} (Differenz: ${marginDisplay})</div>
      <div class="outcome-eg">
        <span class="eg-number">${hit ? (eg > 0 ? '+' + eg : '0') : '0'}</span>
        <span class="eg-text">Erfolgsgrad${eg === 1 ? '' : 'e'} (EG)</span>
      </div>
      <div class="outcome-hint">${hint}</div>
    `;
  }

  if (rollBtn && die1Box && die2Box && die1Val && die2Val && totalVal) {
    rollBtn.addEventListener('click', () => {
      rollBtn.disabled = true;
      die1Box.classList.add('is-rolling');
      die2Box.classList.add('is-rolling');

      const rollInterval = setInterval(() => {
        die1Val.textContent = String(rollDie(12));
        die2Val.textContent = String(rollDie(12));
      }, 60);

      setTimeout(() => {
        clearInterval(rollInterval);
        const d1 = rollDie(12);
        const d2 = rollDie(12);
        const sum = d1 + d2;
        const isCrit = d1 === 12 && d2 === 12;
        const isFumble = d1 === 1 && d2 === 1;

        die1Val.textContent = String(d1);
        die2Val.textContent = String(d2);
        totalVal.textContent = String(sum);
        die1Box.classList.remove('is-rolling');
        die2Box.classList.remove('is-rolling');

        if (outcome8) outcome8.innerHTML = evaluateDefense(sum, 8, isCrit, isFumble);
        if (outcome12) outcome12.innerHTML = evaluateDefense(sum, 12, isCrit, isFumble);
        if (outcome14) outcome14.innerHTML = evaluateDefense(sum, 14, isCrit, isFumble);
        rollBtn.disabled = false;
      }, 520);
    });
  }

  // ========================================================
  // 8. ZEITGESTEUERTE HÖRSPIEL-ANKÜNDIGUNG -> DIREKTLINK AB RELEASE
  //    Vor Release-Termin: Nur Ankündigung ("Wird veröffentlicht am ...") + Playlist-Link (kein privater Video-Link!).
  //    Ab Release-Termin:  Aktiviert automatisch den direkten YouTube-Videolink.
  // ========================================================
  document.querySelectorAll('[data-premiere-card]').forEach(card => {
    const iso = card.getAttribute('data-release-iso') || '';
    const label = card.getAttribute('data-release-label') || '';
    const videoUrl = card.getAttribute('data-video-url') || '';
    if (!iso) return;
    const releaseMs = Date.parse(iso);
    if (Number.isNaN(releaseMs)) return;
    const badgeEl = card.querySelector('[data-premiere-badge]');
    const primaryLinkEl = card.querySelector('[data-release-primary-link]');
    const btnTextEl = card.querySelector('[data-premiere-btn-text]');
    const thumbLinkEl = card.querySelector('a.wow-episode-thumb');
    const isLiveNow = Date.now() >= releaseMs;

    if (isLiveNow) {
      if (badgeEl) badgeEl.textContent = 'Live auf YouTube';
      if (primaryLinkEl && videoUrl) primaryLinkEl.setAttribute('href', videoUrl);
      if (thumbLinkEl && videoUrl) thumbLinkEl.setAttribute('href', videoUrl);
      if (btnTextEl) btnTextEl.textContent = 'Hörspiel auf YouTube anhören ↗';
    } else {
      if (badgeEl) badgeEl.textContent = 'Wird veröffentlicht am ' + (label || iso);
      if (btnTextEl) btnTextEl.textContent = 'Playlist auf YouTube öffnen ↗';
    }
  });
});
