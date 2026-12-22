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
        const initPill = eraPills.find(p => p.getAttribute('data-dir-era') === activeEra);
        if (initPill) {
          const pSub = initPill.closest('.portal-side-sublist');
          if (pSub && pSub.id) {
            const tBtn = root.querySelector(`[data-subcat-toggle="${pSub.id}"]`);
            pSub.hidden = false;
            if (tBtn) tBtn.setAttribute('aria-expanded', 'true');
          } else if (initPill.classList.contains('has-subtoggle')) {
            const pGroup = initPill.closest('.portal-side-group');
            const tBtn = pGroup ? pGroup.querySelector('[data-subcat-toggle]') : null;
            const sId = tBtn ? tBtn.getAttribute('data-subcat-toggle') : '';
            const sEl = sId ? document.getElementById(sId) : null;
            if (sEl) sEl.hidden = false;
            if (tBtn) tBtn.setAttribute('aria-expanded', 'true');
          }
        }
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

      root.querySelectorAll('[data-era-banner]').forEach(bannerEl => {
        const bEras = ' ' + (bannerEl.getAttribute('data-era-banner') || '').toLowerCase() + ' ';
        bannerEl.hidden = !(activeEra === 'all' || bEras.includes(' ' + activeEra.toLowerCase() + ' '));
      });
    }

    function setSubcatOpen(subListId, open) {
      if (!subListId) return;
      const subList = document.getElementById(subListId);
      const toggleBtn = root.querySelector(`[data-subcat-toggle="${subListId}"]`);
      if (subList) subList.hidden = !open;
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    root.querySelectorAll('[data-subcat-toggle]').forEach(toggleBtn => {
      toggleBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const subId = toggleBtn.getAttribute('data-subcat-toggle') || '';
        const isOpen = toggleBtn.getAttribute('aria-expanded') !== 'false';
        setSubcatOpen(subId, !isOpen);
      });
    });

    eraPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const clickedEra = pill.getAttribute('data-dir-era') || 'all';
        const parentGroup = pill.closest('.portal-side-group');
        if (parentGroup && pill.classList.contains('has-subtoggle')) {
          const toggleBtn = parentGroup.querySelector('[data-subcat-toggle]');
          const subId = toggleBtn ? toggleBtn.getAttribute('data-subcat-toggle') : '';
          const isOpen = toggleBtn ? toggleBtn.getAttribute('aria-expanded') !== 'false' : true;
          if (activeEra === clickedEra) {
            setSubcatOpen(subId, !isOpen);
          } else if (!isOpen) {
            setSubcatOpen(subId, true);
          }
        }
        activeEra = clickedEra;
        eraPills.forEach(p => p.classList.toggle('is-active', p === pill));
        applyFilters();
      });
    });

    root.querySelectorAll('[data-switch-era]').forEach(link => {
      link.addEventListener('click', () => {
        const targetEra = link.getAttribute('data-switch-era') || 'all';
        const targetPill = eraPills.find(p => (p.getAttribute('data-dir-era') || '') === targetEra);
        if (targetPill) {
          const parentSub = targetPill.closest('.portal-side-sublist');
          if (parentSub && parentSub.id) {
            setSubcatOpen(parentSub.id, true);
          } else if (targetPill.classList.contains('has-subtoggle')) {
            const parentGroup = targetPill.closest('.portal-side-group');
            const toggleBtn = parentGroup ? parentGroup.querySelector('[data-subcat-toggle]') : null;
            const subId = toggleBtn ? toggleBtn.getAttribute('data-subcat-toggle') : '';
            if (subId) setSubcatOpen(subId, true);
          }
          activeEra = targetEra;
          eraPills.forEach(p => p.classList.toggle('is-active', p === targetPill));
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
  // 7. RANGLISTE: LIVE PATREON-LP RECHNER (EXKLUSIV PATREON · 1 € = 1 LP)
  // ========================================================
  const simRoot = document.getElementById('loyalty-simulator');
  if (simRoot) {
    const tierSel = document.getElementById('sim-tier-select');
    const monthsRange = document.getElementById('sim-months-range');
    const monthsLabel = document.getElementById('sim-months-label');
    const totalLpEl = document.getElementById('sim-total-lp');
    const cashbackEl = document.getElementById('sim-cashback-rate');
    const passWindowEl = document.getElementById('sim-pass-window');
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

    function resolveCashback(eurPerMonth) {
      if (eurPerMonth >= 12) return '+8 % (Neu: +16 %)';
      if (eurPerMonth >= 7)  return '+5 % (Neu: +10 %)';
      if (eurPerMonth >= 4)  return '+2 % (Neu: +4 %)';
      return '0 %';
    }

    function resolvePassWindow(eurPerMonth) {
      if (eurPerMonth >= 12) return '60-Tage-Schmiedepass + Rüstkammer';
      if (eurPerMonth >= 7)  return '30-Tage-Schmiedepass + Rüstkammer';
      if (eurPerMonth >= 4)  return '7-Tage-Schmiedepass + Rüstkammer';
      if (eurPerMonth >= 1)  return 'Hält LP-Treuemodelle im Tresor aktiv';
      return 'Ab 4 €: Schmiedepass & Münz-Cashback';
    }

    function resolveUnlocks(lp) {
      if (lp >= 100) {
        const stars = Math.min(5, Math.floor(lp / 100));
        const starLabel = stars === 1 ? '1. Ehrenstern' : `${stars} Ehrensterne`;
        return `${starLabel}, Lagerfeuer (10 LP), Untoter Riese (3×3), 4×4 Boss-Drache + alle Würfel & Rahmen`;
      }
      if (lp >= 60)  return 'Lagerfeuer (10 LP), Untoter Riese (3×3), Smaragd- & Blutgold-Würfel + Rahmen';
      if (lp >= 50)  return 'Lagerfeuer (10 LP), Untoter Riese (3×3 Großmodell mit Sound) + Würfel & Rahmen';
      if (lp >= 30)  return 'Animiertes Lagerfeuer (10 LP), Smaragd-Würfel + Inquisitions-Charakterrahmen';
      if (lp >= 12)  return 'Animiertes Lagerfeuer (Knistern & Licht) + Smaragd-Würfel im Hör- & Abenteuerbuch';
      if (lp >= 10)  return 'Animiertes Lagerfeuer (3 Phasen, 48-kHz-Knistern & 1-Klick-VTT-Licht)';
      return 'Ab 10 LP: Lagerfeuer · Ab 50 LP: Untoter Riese · Ab 100 LP: Boss-Drache';
    }

    function updateSim() {
      const eurPerMonth = Number(tierSel ? tierSel.value : 4);
      const months = Number(monthsRange ? monthsRange.value : 12);
      const activeMonths = eurPerMonth > 0 ? months : 0;
      const totalLp = eurPerMonth * activeMonths;
      const rank = resolveRank(totalLp);

      if (monthsLabel) {
        if (eurPerMonth === 0) {
          monthsLabel.textContent = '0 Monate (ohne Monatsstufe)';
        } else {
          monthsLabel.textContent = `${months} ${months === 1 ? 'Monat' : 'Monate'}`;
        }
      }
      if (totalLpEl) totalLpEl.textContent = `${totalLp} LP`;
      if (cashbackEl) cashbackEl.textContent = resolveCashback(eurPerMonth);
      if (passWindowEl) passWindowEl.textContent = resolvePassWindow(eurPerMonth);
      if (rankNameEl) rankNameEl.textContent = rank.name;
      if (bracketEl) bracketEl.textContent = rank.bracket;
      if (bonusUnlocksEl) bonusUnlocksEl.textContent = resolveUnlocks(totalLp);
    }

    if (tierSel) tierSel.addEventListener('change', updateSim);
    if (monthsRange) monthsRange.addEventListener('input', updateSim);
    updateSim();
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

  // ========================================================
  // 9. MEDIENSCHUTZ GEGEN GELEGENHEITS-ABGREIFER (RECHTSKLICK & DRAG)
  // ========================================================
  const protectedMediaSelector = '.shop-visual-media, .showcase-stage, .panel-visual-wrap';
  document.addEventListener('contextmenu', (ev) => {
    if (ev.target && ev.target.closest && ev.target.closest(protectedMediaSelector)) {
      ev.preventDefault();
    }
  });
  document.addEventListener('dragstart', (ev) => {
    if (ev.target && ev.target.closest && ev.target.closest(protectedMediaSelector)) {
      ev.preventDefault();
    }
  });

  // ========================================================
  // 10. SHOP-ÜBERSICHT: 1-KLICK 48-KHZ-TONVORSCHAU AUF 3-SPALTEN-PANELS
  // ========================================================
  let activeCardAudio = null;
  let activeCardBtn = null;

  function resetActiveCardAudio() {
    if (activeCardAudio) {
      activeCardAudio.pause();
      activeCardAudio.currentTime = 0;
      activeCardAudio = null;
    }
    if (activeCardBtn) {
      activeCardBtn.classList.remove('is-playing');
      const lbl = activeCardBtn.querySelector('[data-card-sfx-label]');
      if (lbl) lbl.textContent = activeCardBtn.dataset.origLabel || 'Ton testen';
      activeCardBtn = null;
    }
  }

  document.querySelectorAll('[data-card-sfx]').forEach((btn) => {
    const initLbl = btn.querySelector('[data-card-sfx-label]');
    if (initLbl && !btn.dataset.origLabel) {
      btn.dataset.origLabel = initLbl.textContent.trim();
    }
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const src = btn.getAttribute('data-card-sfx');
      if (!src) return;
      if (activeCardBtn === btn && activeCardAudio && !activeCardAudio.paused) {
        resetActiveCardAudio();
        return;
      }
      resetActiveCardAudio();
      const audio = new Audio(src);
      audio.volume = 0.68;
      activeCardAudio = audio;
      activeCardBtn = btn;
      btn.classList.add('is-playing');
      const lbl = btn.querySelector('[data-card-sfx-label]');
      if (lbl) lbl.textContent = 'Stopp';
      audio.addEventListener('ended', resetActiveCardAudio);
      audio.addEventListener('error', resetActiveCardAudio);
      audio.play().catch(resetActiveCardAudio);
    });
  });

  // ========================================================
  // 11. SUPPORTER-LISTE -> DIREKTSPRUNG ZUM TREUE-ASSET INKL. AUTO-VORSCHAU
  // ========================================================
  document.querySelectorAll('[data-treue-jump]').forEach((link) => {
    link.addEventListener('click', (ev) => {
      const targetId = link.getAttribute('data-treue-jump');
      const targetCard = targetId ? document.getElementById(targetId) : null;
      if (!targetCard) return;
      ev.preventDefault();
      document.querySelectorAll('.treue-asset-anchor.is-treue-highlighted').forEach((el) => {
        el.classList.remove('is-treue-highlighted');
      });
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      targetCard.classList.add('is-treue-highlighted');
      if (history.replaceState) {
        history.replaceState(null, '', '#' + targetId);
      }
      // Falls die Zielkarte ein Video-Asset mit Abspielen-Button ist, Animation direkt starten
      const vid = targetCard.querySelector('video');
      const playBtn = targetCard.querySelector('[data-pack-play]');
      if (vid && vid.paused && playBtn) {
        playBtn.click();
      }
      window.setTimeout(() => {
        targetCard.classList.remove('is-treue-highlighted');
      }, 2400);
    });
  });
});
