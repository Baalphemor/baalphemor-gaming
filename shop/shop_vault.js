/* ==========================================================================
   BAALPHEMOR GAMING SHOP — Portal-Tresor, Patreon-OAuth (Schmiedepass 7/30/60 Tage,
   +2/5/8 % Basis-Cashback & +4/10/16 % Neuheiten-Cashback) auf baalphemor-gaming.de/shop/
   Teilt dieselbe Sitzung (bg_vault_token_v1) mit /vtt-schmiede/.
   ========================================================================== */
(function () {
  'use strict';

  const isLiveDomain =
    window.location.hostname === 'baalphemor-gaming.de' ||
    window.location.hostname === 'www.baalphemor-gaming.de';
  const API_BASE =
    window.BG_VAULT_API_BASE ||
    (isLiveDomain
      ? 'https://baalphemor-gaming-vault.stahlschmidt-michael.workers.dev/api/gaming-vault'
      : '/api/gaming-vault');
  const TOKEN_STORAGE_KEY = 'bg_vault_token_v1';

  const SHOP_PACKAGES = {
    SHOP_HOGRUR_VTT: {
      key: 'SHOP_HOGRUR_VTT',
      label: 'Die Hogrur — Animierte 2×2-Tokens & Multi-VTT-Paket (14,99 €)',
      priceCents: 1499,
      releasedAt: '2026-12-10T12:00:00.000Z',
      schmiedepassEligible: false,
    },
    SHOP_HOGRUR_5E: {
      key: 'SHOP_HOGRUR_5E',
      label: 'Die Hogrur / The Hogrur — 5E-Quellenheft Dual-PDF DE/EN/FR/ES (8,99 €)',
      priceCents: 899,
      releasedAt: '2026-12-10T12:00:00.000Z',
      schmiedepassEligible: false,
    },
    SHOP_HOGRUR_BUNDLE: {
      key: 'SHOP_HOGRUR_BUNDLE',
      label: 'Kombi-Bundle: Hogrur Multi-VTT-Tokens + alle 8 5E-PDFs (18,99 € statt 23,98 €)',
      priceCents: 1899,
      releasedAt: '2026-12-10T12:00:00.000Z',
      schmiedepassEligible: false,
    },
    SHOP_ZAUBER_PAKET1: {
      key: 'SHOP_ZAUBER_PAKET1',
      label: 'Klassische Rollenspiel-Zauber — Paket I: Licht, Erkenntnis & Schutz (4,99 €)',
      priceCents: 499,
      releasedAt: '2026-12-11T12:00:00.000Z',
      schmiedepassEligible: true,
    },
    SHOP_ANGRIFFE_PAKET1: {
      key: 'SHOP_ANGRIFFE_PAKET1',
      label: 'Klassische Waffen- & Angriffsanimationen — Paket I: Nahkampf, Parade & Fernkampf (4,99 €)',
      priceCents: 499,
      releasedAt: '2026-12-11T12:00:00.000Z',
      schmiedepassEligible: true,
    },
    SHOP_MANOEVER_PAKET1: {
      key: 'SHOP_MANOEVER_PAKET1',
      label: 'Kampfmanöver & Spezial-Effekte — Paket I: Wucht, Taktik & Zustände (4,99 €)',
      priceCents: 499,
      releasedAt: '2026-12-13T12:00:00.000Z',
      schmiedepassEligible: true,
    },
    SHOP_VTT_FX_BUNDLE1: {
      key: 'SHOP_VTT_FX_BUNDLE1',
      label: '3er-Starter-Bundle: Zauber I + Waffen I + Kampfmanöver I (39 Animationen · 11,99 € statt 14,97 €)',
      priceCents: 1199,
      releasedAt: '2026-12-13T12:00:00.000Z',
      schmiedepassEligible: false,
    },
    SHOP_RIESE_3X3: {
      key: 'SHOP_RIESE_3X3',
      label: 'Hünenhafter Nordland- & Barbaren-Riese — Animiertes 3×3-Bossmodell + Handout (6,99 €)',
      priceCents: 699,
      releasedAt: '2026-12-13T12:00:00.000Z',
      schmiedepassEligible: true,
    },
    SHOP_FLUGSCHIFF_BASIS: {
      key: 'SHOP_FLUGSCHIFF_BASIS',
      label: 'Uhrwerk- & Gravit-Flugschiff »Smaragd-Pfand« — Basis-Paket: 4 Decks + Wiesen & Meer (12,99 €)',
      priceCents: 1299,
      releasedAt: '2026-12-26T16:00:00.000Z',
      schmiedepassEligible: true,
    },
    SHOP_FLUGSCHIFF_GEBIRGE: {
      key: 'SHOP_FLUGSCHIFF_GEBIRGE',
      label: 'Flugschiff Regions-Setup A: Hochgebirge, Gletscher & Eissturm inkl. Raureif-Deck (3,99 €)',
      priceCents: 399,
      releasedAt: '2026-12-26T16:00:00.000Z',
      schmiedepassEligible: false,
      basePassHintDe: 'Das zugehörige <strong>Basis-Paket (12,99 €)</strong> erscheint zeitgleich im <strong>Schmiedepass (0,00 € für zum Stichtag aktive Patreons ab 4 €)</strong>.',
    },
    SHOP_FLUGSCHIFF_WUESTE: {
      key: 'SHOP_FLUGSCHIFF_WUESTE',
      label: 'Flugschiff Regions-Setup B: Wüste, Dünen & Sandsturm inkl. Flugsand-Deck (3,99 €)',
      priceCents: 399,
      releasedAt: '2026-12-26T16:00:00.000Z',
      schmiedepassEligible: false,
      basePassHintDe: 'Das zugehörige <strong>Basis-Paket (12,99 €)</strong> erscheint zeitgleich im <strong>Schmiedepass (0,00 € für zum Stichtag aktive Patreons ab 4 €)</strong>.',
    },
    SHOP_FLUGSCHIFF_ALLIN: {
      key: 'SHOP_FLUGSCHIFF_ALLIN',
      label: 'Komplett-Bundle: Uhrwerk- & Gravit-Flugschiff All-In — 4 Decks + Alle 4 Regionen & Stürme (16,99 € statt 20,97 €)',
      priceCents: 1699,
      releasedAt: '2026-12-26T16:00:00.000Z',
      schmiedepassEligible: false,
      basePassHintDe: 'Das zugehörige <strong>Basis-Paket (12,99 €)</strong> erscheint zeitgleich im <strong>Schmiedepass (0,00 € für zum Stichtag aktive Patreons ab 4 €)</strong>.',
    },
    SHOP_FLUGSCHIFF_HAVARIE: {
      key: 'SHOP_FLUGSCHIFF_HAVARIE',
      label: 'Flugschiff Paket 2: Havarie, Schlagseite & 3 begehbare Notlande-Schauplätze inkl. Begleit-PDF DE/EN (6,99 €)',
      priceCents: 699,
      releasedAt: '2026-12-26T16:00:00.000Z',
      schmiedepassEligible: false,
      basePassHintDe: 'Das zugehörige <strong>Basis-Paket (12,99 €)</strong> erscheint zeitgleich im <strong>Schmiedepass (0,00 € für zum Stichtag aktive Patreons ab 4 €)</strong>.',
    },
    SHOP_FLUGSCHIFF_KAMPAGNE: {
      key: 'SHOP_FLUGSCHIFF_KAMPAGNE',
      label: 'Großes Kampagnen-Bundle: Flugschiff All-In + Paket 2 Havarie & 3 Notlandekarten inkl. Begleit-PDF DE/EN (19,99 € statt 23,98 €)',
      priceCents: 1999,
      releasedAt: '2026-12-26T16:00:00.000Z',
      schmiedepassEligible: false,
      basePassHintDe: 'Das zugehörige <strong>Basis-Paket (12,99 €)</strong> erscheint zeitgleich im <strong>Schmiedepass (0,00 € für zum Stichtag aktive Patreons ab 4 €)</strong>.',
    },
    COIN_1000: {
      key: 'COIN_1000',
      label: 'Schmiedemünzen-Paket: 1.000 Münzen (10,00 € Basis-Guthaben)',
      priceCents: 1000,
      coinsGranted: 1000,
      bonusPct: 0,
      isCoinVoucher: true,
    },
    COIN_2500: {
      key: 'COIN_2500',
      label: 'Schmiedemünzen-Paket: 2.625 Münzen inkl. +5 % Bonus (25,00 €)',
      priceCents: 2500,
      coinsGranted: 2625,
      bonusPct: 5,
      isCoinVoucher: true,
    },
    COIN_5000: {
      key: 'COIN_5000',
      label: 'Schmiedemünzen-Paket: 5.500 Münzen inkl. +10 % Bonus (50,00 €)',
      priceCents: 5000,
      coinsGranted: 5500,
      bonusPct: 10,
      isCoinVoucher: true,
    },
    COIN_10000: {
      key: 'COIN_10000',
      label: 'Schmiedemünzen-Paket: 11.200 Münzen inkl. +12 % Bonus (100,00 €)',
      priceCents: 10000,
      coinsGranted: 11200,
      bonusPct: 12,
      isCoinVoucher: true,
    },
    GIFT_CUSTOM: {
      key: 'GIFT_CUSTOM',
      label: 'Schmiedemünzen / Schmiedebrief (Freier Wunschbetrag 10–500 €)',
      priceCents: 4000,
      coinsGranted: 4200,
      bonusPct: 5,
      isCoinVoucher: true,
      isCustomAmount: true,
    },
  };

  function clampCustomEur(val) {
    const n = Math.round(Number(val) || 40);
    return Math.max(10, Math.min(500, n));
  }

  function calcCoinsForEur(eur) {
    const baseCoins = eur * 100;
    const bonusPct = eur >= 100 ? 12 : eur >= 50 ? 10 : eur >= 25 ? 5 : 0;
    const bonusCoins = eur * bonusPct;
    return { baseCoins, bonusPct, bonusCoins, totalCoins: baseCoins + bonusCoins };
  }

  const DIRECT_DOWNLOAD_KEYS = new Set([
    'SHOP_ZAUBER_PAKET1',
    'SHOP_ANGRIFFE_PAKET1',
    'SHOP_MANOEVER_PAKET1',
    'SHOP_VTT_FX_BUNDLE1',
    'SHOP_RIESE_3X3',
    'SHOP_FLUGSCHIFF_BASIS',
    'SHOP_FLUGSCHIFF_GEBIRGE',
    'SHOP_FLUGSCHIFF_WUESTE',
    'SHOP_FLUGSCHIFF_ALLIN',
    'SHOP_FLUGSCHIFF_HAVARIE',
    'SHOP_FLUGSCHIFF_KAMPAGNE',
  ]);

  let state = {
    authenticated: false,
    user: null,
    checkedVoucher: null, // { code, coins, eurFormatted }
  };

  function getStoredToken() {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
    } catch (_) {
      return '';
    }
  }

  function setStoredToken(tok) {
    try {
      if (tok) localStorage.setItem(TOKEN_STORAGE_KEY, tok);
      else localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch (_) {}
  }

  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));

  const fmtEur = (cents) => (Number(cents || 0) / 100).toFixed(2).replace('.', ',');

  function getPatreonStartUrl() {
    const ret = encodeURIComponent('https://baalphemor-gaming.de/shop/#katalog');
    return `${API_BASE}/patreon/start?returnTo=${ret}`;
  }

  async function apiPost(endpoint, payload) {
    const headers = {
      'Content-Type': 'application/json',
      'X-BG-Vault-Request': '1',
    };
    const tok = getStoredToken();
    if (tok) headers.Authorization = 'Bearer ' + tok;

    const resp = await fetch(API_BASE + endpoint, {
      method: 'POST',
      credentials: isLiveDomain ? 'omit' : 'same-origin',
      headers,
      body: JSON.stringify(payload || {}),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(data.error || `HTTP ${resp.status}`);
    }
    return data;
  }

  async function consumeOAuthTicketIfPresent() {
    const u = new URL(window.location.href);
    const ticket = u.searchParams.get('vault_ticket');
    if (!ticket) return false;
    u.searchParams.delete('vault_ticket');
    window.history.replaceState({}, '', u.pathname + u.search + u.hash);
    try {
      const data = await apiPost('/auth/exchange-ticket', { ticket });
      if (data.sessionToken) {
        setStoredToken(data.sessionToken);
        return true;
      }
    } catch (_) {}
    return false;
  }

  async function fetchSession() {
    const fromOAuth = await consumeOAuthTicketIfPresent();
    try {
      const headers = {};
      const tok = getStoredToken();
      if (tok) headers.Authorization = 'Bearer ' + tok;
      const resp = await fetch(API_BASE + '/me', {
        credentials: isLiveDomain ? 'omit' : 'same-origin',
        headers,
      });
      if (resp.ok) {
        const data = await resp.json();
        state.authenticated = Boolean(data.authenticated && data.user);
        state.user = data.user || null;
        if (!state.authenticated && tok) setStoredToken('');
      }
    } catch (_) {}
    renderAll();
    if (fromOAuth && state.authenticated) {
      openModal('modal-shop-vault');
    }
  }

  function setFeedback(id, msg, isErr, allowHtml) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = '';
      return;
    }
    el.hidden = false;
    el.className = 'shop-vault-feedback ' + (isErr ? 'is-error' : 'is-ok');
    if (allowHtml) el.innerHTML = msg;
    else el.textContent = msg;
  }

  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('is-open');
    if (!document.querySelector('.modal-overlay.is-open')) {
      document.body.style.overflow = '';
    }
  }

  const DAY_MS = 24 * 60 * 60 * 1000;
  const ACTIVATION_PURCHASE_GRACE_MS = 14 * DAY_MS;

  function formatReleaseDateDe(isoStr, withTime = false) {
    const ms = Date.parse(isoStr || '');
    if (!Number.isFinite(ms)) return '';
    try {
      const dateStr = new Intl.DateTimeFormat('de-DE', {
        timeZone: 'Europe/Berlin',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }).format(new Date(ms));
      if (!withTime) return dateStr;
      const timeStr = new Intl.DateTimeFormat('de-DE', {
        timeZone: 'Europe/Berlin',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(ms));
      return timeStr === '00:00' ? dateStr : `${dateStr}, ${timeStr} Uhr`;
    } catch (_) {
      const d = new Date(ms);
      return `${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${d.getUTCFullYear()}`;
    }
  }

  function isUpcomingPkg(pkg) {
    if (!pkg || !pkg.releasedAt) return false;
    const relMs = Date.parse(pkg.releasedAt);
    return Number.isFinite(relMs) && Date.now() < relMs;
  }

  function syncReleaseWindowsUI() {
    const nowMs = Date.now();
    document.querySelectorAll('[data-release-at]').forEach((card) => {
      const relIso = card.getAttribute('data-release-at') || '';
      const relMs = Date.parse(relIso);
      if (!Number.isFinite(relMs)) return;
      const upcoming = nowMs < relMs;
      const relDe = formatReleaseDateDe(relIso);
      const relFullDe = formatReleaseDateDe(relIso, true);
      const shortDe = relDe ? relDe.slice(0, 6) : '';

      const statusEl = card.querySelector('[data-live-status-label]');
      if (statusEl) {
        statusEl.classList.toggle('is-coming-soon', upcoming);
        statusEl.textContent = upcoming
          ? `Bald im Shop · ab ${relFullDe}`
          : (statusEl.getAttribute('data-live-status-label') || statusEl.textContent);
      }

      const subEl = card.querySelector('[data-live-price-sub]');
      if (subEl) {
        subEl.textContent = upcoming
          ? (subEl.getAttribute('data-coming-soon-sub') || `Ab ${relFullDe} im Shop · Schmiedemünzen & Patreon-Cashback gültig`)
          : (subEl.getAttribute('data-live-price-sub') || subEl.textContent);
      }

      card.querySelectorAll('[data-live-buy-label]').forEach((btn) => {
        btn.classList.toggle('is-coming-soon-btn', upcoming);
        const span = btn.querySelector('span') || btn;
        span.textContent = upcoming
          ? `Bald im Shop (ab ${shortDe})`
          : (btn.getAttribute('data-live-buy-label') || span.textContent);
      });
    });

    const sel = document.getElementById('shop-pkg-select');
    if (sel) {
      Array.from(sel.options).forEach((opt) => {
        const pMeta = SHOP_PACKAGES[opt.value];
        if (!pMeta || !pMeta.releasedAt) return;
        const cleanText = opt.textContent.replace(/^\[Ab\s+\d{2}\.\d{2}\.\d{4}\]\s*/, '');
        if (isUpcomingPkg(pMeta)) {
          opt.textContent = `[Ab ${formatReleaseDateDe(pMeta.releasedAt)}] ${cleanText}`;
        } else {
          opt.textContent = cleanText;
        }
      });
    }
  }

  function isDoubleCashbackEligiblePkg(pkg, pat) {
    if (!pkg || pkg.isCoinVoucher || !pkg.releasedAt) return false;
    if (!pat || !pat.active || !(Number(pat.passWindowDays) > 0) || !(Number(pat.doubleCashbackPct) > 0)) return false;
    const relMs = Date.parse(pkg.releasedAt);
    if (!Number.isFinite(relMs)) return false;
    const nowMs = Date.now();
    if (nowMs < relMs) return false;
    const winMs = Number(pat.passWindowDays) * DAY_MS;
    if (nowMs - relMs <= winMs) return true;
    if (pat.passSince) {
      const sinceMs = Date.parse(pat.passSince);
      if (
        Number.isFinite(sinceMs) &&
        sinceMs > relMs &&
        sinceMs - relMs <= winMs &&
        nowMs >= sinceMs &&
        nowMs - sinceMs <= ACTIVATION_PURCHASE_GRACE_MS
      ) {
        return true;
      }
    }
    return false;
  }

  function patreonStatusText(p) {
    if (!p || !p.active || !p.tierCents) return 'Kein aktives Patreon ab 4 € verknüpft';
    if (p.tierCents >= 1200) return '12-€-Patreon aktiv: 60-Tage-Schmiedepass, +8 % Cashback (+16 % auf Releases der letzten 60 Tage) & Rüstkammer';
    if (p.tierCents >= 700) return '7-€-Patreon aktiv: 30-Tage-Schmiedepass, +5 % Cashback (+10 % auf Releases der letzten 30 Tage) & Rüstkammer';
    if (p.tierCents >= 400) return '4-€-Patreon aktiv: 7-Tage-Schmiedepass, +2 % Cashback (+4 % auf Releases der letzten 7 Tage) & Rüstkammer';
    return '1-€-Patreon aktiv (Basis-Support · 1 LP/Monat & LP-Treuemodelle)';
  }

  function renderHeaderButton() {
    const lbl = document.getElementById('shop-vault-btn-label');
    if (!lbl) return;
    if (state.authenticated && state.user) {
      lbl.textContent = `Mein Tresor (${state.user.coinBalance || 0} M.)`;
    } else {
      lbl.textContent = 'Mein Tresor / Login';
    }
  }

  function renderVaultModal() {
    const authPane = document.getElementById('shop-vault-logged-out');
    const dashPane = document.getElementById('shop-vault-logged-in');
    document.querySelectorAll('.js-patreon-oauth-link').forEach((a) => {
      a.setAttribute('href', getPatreonStartUrl());
    });
    if (!authPane || !dashPane) return;

    if (!state.authenticated || !state.user) {
      authPane.hidden = false;
      dashPane.hidden = true;
      return;
    }

    authPane.hidden = true;
    dashPane.hidden = false;
    const u = state.user;
    const p = u.patreon || {};

    const whoEl = document.getElementById('shop-vault-who');
    if (whoEl) {
      whoEl.innerHTML = `Angemeldet als <strong>${esc(u.name)}</strong> (<code>${esc(u.email)}</code>)`;
    }
    const kpiCoins = document.getElementById('shop-kpi-coins');
    if (kpiCoins) kpiCoins.textContent = `${u.coinBalance || 0} M. (${u.coinEurFormatted || '0,00'} €)`;

    const kpiPatreon = document.getElementById('shop-kpi-patreon');
    if (kpiPatreon) {
      kpiPatreon.textContent = p.active && p.cashbackPct > 0
        ? `+${p.cashbackPct} % (Neu: +${p.doubleCashbackPct || p.cashbackPct * 2} %) · ${p.passWindowDays || 0}-Tage-Pass`
        : p.active
          ? 'Aktiv (Basis-Stufe · 1 LP/Mon.)'
          : 'Nicht verknüpft';
    }

    const kpiOrders = document.getElementById('shop-kpi-orders');
    if (kpiOrders) kpiOrders.textContent = `${(u.orders || []).length}`;

    const armoryBox = document.getElementById('shop-vault-armory-box');
    const armoryList = document.getElementById('shop-vault-armory-list');
    if (armoryBox && armoryList) {
      const items = u.armory || [];
      const passItems = u.schmiedepassItems || [];
      const lpItems = (u.loyaltyRewards || []).filter((lr) => lr.unlocked || lr.lpReached);
      if (items.length > 0 || passItems.length > 0 || lpItems.length > 0) {
        armoryBox.hidden = false;
        const passHtml = passItems
          .map((sp) => {
            if (sp.upcomingRelease) {
              const subNote = sp.patreonReadyForRelease
                ? `Bald im Shop · ab ${sp.releaseDateDe || 'Release'} — dein ${sp.passWindowDays}-Tage-Schmiedepass ist aktiv (ab Start 0,00 € hier im Tresor)`
                : `Bald im Shop · ab ${sp.releaseDateDe || 'Release'} — für zum Stichtag aktive Patreons (ab 4 €) für 0,00 € im Schmiedepass`;
              return `<div class="shop-store-row" style="padding:10px 13px;">
                <div><strong>${esc(sp.labelDe)}</strong><span style="color:var(--gold-bright);">${esc(subNote)}</span></div>
                <span class="shop-mini-pill" style="pointer-events:none; opacity:0.88;">Ab ${esc(sp.releaseDateDe || 'bald')}</span>
              </div>`;
            }
            if (sp.unlockedFree) {
              const subNote = sp.claimedPermanently
                ? 'Schmiedepass — fristgerecht eingelöst & dauerhaft in deinem Tresor'
                : `Schmiedepass aktiv (0,00 € · noch ${sp.daysRemaining || 1} ${(sp.daysRemaining || 1) === 1 ? 'Tag' : 'Tage'} abrufbar · kein Cashback)`;
              return `<div class="shop-store-row" style="padding:10px 13px;">
                <div><strong>${esc(sp.labelDe)}</strong><span style="color:var(--emerald);">${esc(subNote)}</span></div>
                <button type="button" class="btn-outline-gold btn-sm" data-vault-download="${esc(sp.key)}">ZIP laden (0 €)</button>
              </div>`;
            }
            const dblPct = p.doubleCashbackPct || (Number(p.cashbackPct || 0) * 2);
            const winDays = p.passWindowDays || 7;
            const reasonNote = sp.reason === 'joined_after_release'
              ? `Release knapp verpasst — im Shop aktuell mit +${dblPct} % doppeltem Cashback (${winDays}-Tage-Vorteil)`
              : `Abruffenster abgelaufen — im Shop aktuell mit +${dblPct} % doppeltem Cashback (${winDays}-Tage-Vorteil)`;
            return `<div class="shop-store-row" style="padding:10px 13px;">
              <div><strong>${esc(sp.labelDe)}</strong><span>${esc(reasonNote)}</span></div>
              <button type="button" class="btn-secondary btn-sm" data-vault-buy="${esc(sp.key)}">+${dblPct} % im Shop</button>
            </div>`;
          })
          .join('');
        const lpHtml = lpItems
          .map((lr) => {
            if (lr.unlocked) {
              return `<div class="shop-store-row" style="padding:10px 13px;">
                <div><strong>${esc(lr.titleDe)}</strong><span>Patreon-Treuebonus freigeschaltet (aktive Mitgliedschaft)</span></div>
                <button type="button" class="btn-secondary btn-sm" data-vault-download="${esc(lr.key)}">ZIP laden</button>
              </div>`;
            }
            return `<div class="shop-store-row" style="padding:10px 13px;">
              <div><strong>${esc(lr.titleDe)}</strong><span>LP erreicht — ruht bis zur Wiederaufnahme einer aktiven Patreon-Stufe (ab 1 €/Monat)</span></div>
              <span style="color:var(--text-muted); font-size:0.82rem;">Pausiert</span>
            </div>`;
          })
          .join('');
        const armoryHtml = items
          .map((it) => {
            const rawPath = String(it.downloadPath || '');
            const cleanPath = rawPath.startsWith('./assets/')
              ? '../vtt-schmiede/' + rawPath.slice(2)
              : rawPath;
            return `<div class="shop-store-row" style="padding:10px 13px;">
              <div><strong>${esc(it.titleDe)}</strong><span>Dauerhafte Patreon-Rüstkammer (solange aktiv)</span></div>
              <a href="${esc(cleanPath)}" download class="btn-secondary btn-sm">Download</a>
            </div>`;
          })
          .join('');
        armoryList.innerHTML = passHtml + lpHtml + armoryHtml;
      } else {
        armoryBox.hidden = true;
        armoryList.innerHTML = '';
      }
    }

    const ordList = document.getElementById('shop-vault-orders-list');
    if (ordList) {
      const orders = u.orders || [];
      const shownPaidDlKeys = new Set();
      let rowsHtml = '';
      if (orders.length > 0) {
        rowsHtml += orders
          .slice(0, 6)
          .map((o) => {
            const pCents = o.payableCents != null ? o.payableCents : o.payable_cents;
            const ordId = o.orderId || o.order_id || '';
            const pkgKey = o.packageKey || o.package_key || '';
            const pkgLbl = o.packageLabelDe || o.package_label_de || '';
            const eur = pCents != null ? `${fmtEur(pCents)} €` : 'Angebot';
            const statusDe = o.status === 'paid_active' ? 'Bezahlt / Freigeschaltet' : 'Eingegangen · Zahlung/Freigabe folgt';
            const canDirectDownload = o.status === 'paid_active' && DIRECT_DOWNLOAD_KEYS.has(pkgKey);
            if (canDirectDownload) shownPaidDlKeys.add(pkgKey);
            const actionHtml = canDirectDownload
              ? `<button type="button" class="btn-secondary btn-sm" data-vault-download="${esc(pkgKey)}">ZIP laden</button>`
              : `<strong style="color:var(--gold-bright);">${esc(eur)}</strong>`;
            return `<div class="shop-store-row" style="padding:10px 13px;">
              <div><strong>${esc(ordId)} · ${esc(pkgLbl)}</strong><span>${esc(statusDe)}</span></div>
              ${actionHtml}
            </div>`;
          })
          .join('');
      }
      const extraEnts = (u.entitlements || []).filter((e) => {
        const k = e.entitlement_key || e.entitlementKey || '';
        return DIRECT_DOWNLOAD_KEYS.has(k) && !shownPaidDlKeys.has(k);
      });
      if (extraEnts.length > 0) {
        rowsHtml += extraEnts
          .map((e) => {
            const k = e.entitlement_key || e.entitlementKey || '';
            const pkg = SHOP_PACKAGES[k];
            const lbl = pkg ? pkg.label : k;
            return `<div class="shop-store-row" style="padding:10px 13px;">
              <div><strong>${esc(lbl)}</strong><span>Dauerhaft freigeschaltet in deinem Tresor</span></div>
              <button type="button" class="btn-secondary btn-sm" data-vault-download="${esc(k)}">ZIP laden</button>
            </div>`;
          })
          .join('');
      }
      if (!rowsHtml) {
        ordList.innerHTML = '<p style="font-size:0.84rem; color:var(--text-muted);">Noch keine Bestellungen in diesem Konto gespeichert.</p>';
      } else {
        ordList.innerHTML = rowsHtml;
      }
    }
  }

  function renderCheckoutModal() {
    const sel = document.getElementById('shop-pkg-select');
    const pkgKey = (sel && sel.value) || 'SHOP_HOGRUR_BUNDLE';
    const basePkg = SHOP_PACKAGES[pkgKey] || SHOP_PACKAGES.SHOP_HOGRUR_BUNDLE;
    const customEurWrap = document.getElementById('shop-custom-eur-wrap');
    const customEurInp = document.getElementById('shop-custom-eur-input');
    const isCoin = Boolean(basePkg.isCoinVoucher);
    const isCustom = Boolean(basePkg.isCustomAmount);
    if (customEurWrap) customEurWrap.hidden = !isCustom;

    let pkg = basePkg;
    if (isCustom) {
      const eur = clampCustomEur(customEurInp ? customEurInp.value : 40);
      const calc = calcCoinsForEur(eur);
      pkg = {
        ...basePkg,
        priceCents: calc.baseCoins,
        coinsGranted: calc.totalCoins,
        bonusPct: calc.bonusPct,
      };
    }

    const guestFields = document.getElementById('shop-guest-fields');
    const authBanner = document.getElementById('shop-checkout-auth-banner');
    const useCoinsWrap = document.getElementById('shop-use-coins-wrap');
    const useCoinsChk = document.getElementById('shop-use-coins');
    const voucherInputEl = document.getElementById('shop-voucher-input');
    const voucherFieldWrap = voucherInputEl ? voucherInputEl.closest('.shop-field') : null;
    const vttSelectEl = document.getElementById('shop-vtt-select');
    const vttFieldWrap = vttSelectEl ? vttSelectEl.closest('.shop-field') : null;
    const calcBox = document.getElementById('shop-live-calc');
    const submitBtn = document.getElementById('shop-order-submit-btn');
    const termsWrap = document.getElementById('shop-accept-terms')?.closest('label');
    const noteWrap = document.getElementById('shop-note-input')?.closest('.shop-field');
    const upcoming = !isCoin && isUpcomingPkg(pkg);

    if (voucherFieldWrap) voucherFieldWrap.hidden = isCoin || upcoming;
    if (vttFieldWrap) vttFieldWrap.hidden = isCoin || upcoming;
    if (termsWrap) termsWrap.hidden = upcoming;
    if (noteWrap) noteWrap.hidden = upcoming;

    const u = state.authenticated ? state.user : null;
    const p = (u && u.patreon) || {};

    if (guestFields) guestFields.hidden = Boolean(u) || upcoming;

    if (submitBtn) {
      submitBtn.disabled = upcoming;
      const submitSpan = submitBtn.querySelector('span') || submitBtn;
      submitSpan.textContent = upcoming
        ? `Ab ${formatReleaseDateDe(pkg.releasedAt, true)} im Shop bestellbar`
        : 'Verbindlich im Portal bestellen';
    }

    if (authBanner) {
      if (u) {
        authBanner.innerHTML = `Angemeldet als <strong>${esc(u.name)}</strong> (<code>${esc(u.email)}</code>) · Tresor: <strong>${u.coinBalance || 0} Schmiedemünzen (${u.coinEurFormatted || '0,00'} €)</strong><br><span style="color:var(--text-muted); font-size:0.81rem;">${esc(patreonStatusText(p))}${!p.active ? ` · <a href="${esc(getPatreonStartUrl())}">Mit Patreon verknüpfen</a>` : ''}</span>`;
      } else {
        authBanner.innerHTML = `Du bestellst direkt <strong>als Gast ohne Passwort</strong> — oder <button type="button" class="shop-cross-link" id="btn-switch-to-login" style="background:none;border:none;cursor:pointer;">melde dich im Tresor / mit Patreon an</button>, um vorhandene Schmiedemünzen einzulösen, den <strong>Schmiedepass</strong> zu nutzen und bis zu <strong>+16 % Münz-Cashback</strong> zu sammeln.`;
        const btnLogin = document.getElementById('btn-switch-to-login');
        if (btnLogin) {
          btnLogin.addEventListener('click', () => {
            closeModal('modal-shop-checkout');
            openModal('modal-shop-vault');
          });
        }
      }
    }

    if (useCoinsWrap && useCoinsChk) {
      if (!isCoin && !upcoming && u && u.coinBalance > 0) {
        useCoinsWrap.hidden = false;
        const lbl = document.getElementById('shop-use-coins-label');
        if (lbl) {
          lbl.textContent = `Vorhandenes Tresor-Guthaben (${u.coinBalance} Schmiedemünzen = ${u.coinEurFormatted} €) direkt anrechnen`;
        }
      } else {
        useCoinsWrap.hidden = true;
      }
    }

    const gross = pkg.priceCents;
    if (upcoming) {
      if (calcBox) {
        const relFullDe = formatReleaseDateDe(pkg.releasedAt, true);
        const extraHint = pkg.basePassHintDe
          ? `${pkg.basePassHintDe} Dieses Erweiterungs- bzw. Komplett-Bundle startet zeitgleich am <strong>${esc(relFullDe)}</strong> hier im Shop (Schmiedemünzen &amp; Patreon-Cashback gültig).`
          : `Dieses Paket ist nicht im Schmiedepass enthalten und startet ab dem <strong>${esc(relFullDe)}</strong> regulär hier im Shop (Schmiedemünzen &amp; Patreon-Cashback gültig).`;
        const passNote = pkg.schmiedepassEligible
          ? `<span style="color:var(--emerald); font-size:0.84rem;"><strong>Im Stichtags-Schmiedepass enthalten (0,00 € für aktive Patreons ab 4 €):</strong> Wer zum Release-Stichtag (<strong>${esc(relFullDe)}</strong>) aktiv auf Patreon (ab <code>4 € / 7 € / 12 €</code>) dabei ist, lädt dieses Paket ab Veröffentlichung kostenfrei (<code>7 / 30 / 60 Tage</code> Abruffenster) direkt unter <em>Mein Tresor</em> herunter.</span>`
          : `<span style="color:var(--text-muted); font-size:0.83rem;">Hinweis: ${extraHint}</span>`;
        calcBox.innerHTML =
          `<strong>Bald im Shop verfügbar · Release am ${esc(relFullDe)}</strong> (Paketpreis zum Start: <strong style="color:var(--gold-bright);">${fmtEur(gross)} €</strong>)<br>` +
          `<span style="color:var(--text-muted); font-size:0.83rem;">Kein Vorverkauf vor dem Stichtag — alle Vorschauen &amp; 48-kHz-Sounds kannst du schon jetzt auf der Paketseite testen.</span><br>` +
          passNote;
      }
      return;
    }
    if (isCoin) {
      if (calcBox) {
        const coinsOut = pkg.coinsGranted || gross;
        const creditStr = fmtEur(coinsOut);
        const bonusNote = pkg.bonusPct > 0
          ? `<br><span style="color:var(--emerald); font-size:0.83rem;">Staffel-Bonus (+${pkg.bonusPct} %): Du erhältst <strong>+${(coinsOut - gross).toLocaleString('de-DE')} Gratis-Münzen</strong> oben drauf (= <strong>${creditStr} € Warenwert</strong> im Shop &amp; in der VTT-Schmiede).</span>`
          : `<br><span style="color:var(--text-muted); font-size:0.82rem;">Ab 25 € erhältst du +5 %, ab 50 € +10 % und ab 100 € +12 % Extra-Schmiedemünzen gratis dazu.</span>`;
        calcBox.innerHTML = `Kaufpreis: <strong style="color:var(--gold-bright); font-size:1.02rem;">${fmtEur(gross)} €</strong> &rarr; Gutschrift: <strong>${coinsOut.toLocaleString('de-DE')} Schmiedemünzen</strong>${bonusNote}`;
      }
      return;
    }
    const voucherCoins = state.checkedVoucher ? Math.min(gross, state.checkedVoucher.coins) : 0;
    const remAfterVoucher = Math.max(0, gross - voucherCoins);
    const acctCoins = u && useCoinsChk && useCoinsChk.checked && u.coinBalance > 0
      ? Math.min(u.coinBalance, remAfterVoucher)
      : 0;
    const payable = Math.max(0, remAfterVoucher - acctCoins);
    const baseCashbackPct = u && p.active ? (Number(p.cashbackPct) || 0) : 0;
    const isDoubleCb = baseCashbackPct > 0 && isDoubleCashbackEligiblePkg(pkg, p);
    const cashbackPct = isDoubleCb ? (Number(p.doubleCashbackPct) || baseCashbackPct * 2) : baseCashbackPct;
    const cashbackCoins = payable > 0 && cashbackPct > 0 ? Math.round((payable * cashbackPct) / 100) : 0;
    const freePassMatch = u && Array.isArray(u.schmiedepassItems)
      ? u.schmiedepassItems.find((sp) => sp.key === pkg.key && sp.unlockedFree)
      : null;

    if (calcBox) {
      const parts = [`Paketpreis: <strong>${fmtEur(gross)} €</strong>`];
      if (voucherCoins > 0) parts.push(`Gutschein: <strong>-${fmtEur(voucherCoins)} €</strong> (${voucherCoins} M.)`);
      if (acctCoins > 0) parts.push(`Tresor-Münzen: <strong>-${fmtEur(acctCoins)} €</strong> (${acctCoins} M.)`);
      parts.push(`Zu zahlen: <strong style="color:var(--gold-bright); font-size:1.02rem;">${fmtEur(payable)} €</strong>`);
      let html = parts.join(' &rarr; ');
      if (freePassMatch) {
        html += `<br><span style="color:var(--emerald); font-size:0.83rem;"><strong>In deinem Schmiedepass für 0,00 € enthalten:</strong> Du kannst dieses Paket ohne Kauf direkt unter <em>Mein Tresor</em> herunterladen.</span>`;
      } else if (cashbackCoins > 0) {
        const cbLabel = isDoubleCb
          ? `Doppeltes Cashback (+${cashbackPct} % · Releases der letzten ${p.passWindowDays || 7} Tage)`
          : `Patreon-Vorteil (+${cashbackPct} %)`;
        html += `<br><span style="color:var(--emerald); font-size:0.83rem;">${cbLabel}: Nach Zahlung werden deinem Tresor automatisch <strong>+${cashbackCoins} Schmiedemünzen</strong> gutgeschrieben.</span>`;
      } else if (payable === 0) {
        html += `<br><span style="color:var(--emerald); font-size:0.83rem;">100 % durch deine Schmiedemünzen gedeckt — keine Zuzahlung nötig.</span>`;
      }
      calcBox.innerHTML = html;
    }
  }

  function renderAll() {
    syncReleaseWindowsUI();
    renderHeaderButton();
    renderVaultModal();
    renderCheckoutModal();
  }

  function openShopCheckout(pkgKey) {
    const sel = document.getElementById('shop-pkg-select');
    if (sel && SHOP_PACKAGES[pkgKey]) {
      sel.value = pkgKey;
    }
    const useCoinsChk = document.getElementById('shop-use-coins');
    if (useCoinsChk && state.authenticated && state.user && state.user.coinBalance > 0) {
      useCoinsChk.checked = true;
    }
    setFeedback('shop-checkout-feedback', '');
    renderCheckoutModal();
    openModal('modal-shop-checkout');
  }

  function bindEvents() {
    document.querySelectorAll('[data-shop-buy]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const key = btn.getAttribute('data-shop-buy') || 'SHOP_HOGRUR_BUNDLE';
        openShopCheckout(key);
      });
    });

    const vaultBtn = document.getElementById('shop-vault-btn');
    if (vaultBtn) {
      vaultBtn.addEventListener('click', () => {
        setFeedback('shop-auth-feedback', '');
        setFeedback('shop-dash-feedback', '');
        renderVaultModal();
        openModal('modal-shop-vault');
      });
    }

    const openPatreonVaultBtn = document.getElementById('btn-open-patreon-vault');
    if (openPatreonVaultBtn) {
      openPatreonVaultBtn.addEventListener('click', () => {
        setFeedback('shop-auth-feedback', '');
        setFeedback('shop-dash-feedback', '');
        renderVaultModal();
        openModal('modal-shop-vault');
      });
    }

    const pkgSel = document.getElementById('shop-pkg-select');
    if (pkgSel) pkgSel.addEventListener('change', renderCheckoutModal);

    const customEurInp = document.getElementById('shop-custom-eur-input');
    if (customEurInp) {
      customEurInp.addEventListener('input', renderCheckoutModal);
      customEurInp.addEventListener('blur', () => {
        customEurInp.value = String(clampCustomEur(customEurInp.value));
        renderCheckoutModal();
      });
    }

    const useCoinsChk = document.getElementById('shop-use-coins');
    if (useCoinsChk) useCoinsChk.addEventListener('change', renderCheckoutModal);

    // Auth Tabs inside Vault Modal
    document.querySelectorAll('[data-shop-auth-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-shop-auth-tab');
        document.querySelectorAll('[data-shop-auth-tab]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        ['login', 'register'].forEach((pane) => {
          const el = document.getElementById(`shop-auth-pane-${pane}`);
          if (el) el.hidden = pane !== target;
        });
        setFeedback('shop-auth-feedback', '');
      });
    });

    // Login Submit
    const loginForm = document.getElementById('shop-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setFeedback('shop-auth-feedback', '');
        const email = document.getElementById('shop-login-email').value.trim();
        const password = document.getElementById('shop-login-pw').value;
        try {
          const data = await apiPost('/auth/login', { email, password });
          if (data.sessionToken) setStoredToken(data.sessionToken);
          state.authenticated = true;
          state.user = data.user;
          renderAll();
        } catch (err) {
          setFeedback('shop-auth-feedback', err.message, true);
        }
      });
    }

    // Register Submit
    const regForm = document.getElementById('shop-register-form');
    if (regForm) {
      regForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setFeedback('shop-auth-feedback', '');
        const name = document.getElementById('shop-reg-name').value.trim();
        const email = document.getElementById('shop-reg-email').value.trim();
        const password = document.getElementById('shop-reg-pw').value;
        const acceptTerms = Boolean(document.getElementById('shop-reg-accept-terms')?.checked);
        try {
          const data = await apiPost('/auth/register', { name, email, password, acceptTerms });
          if (data.sessionToken) setStoredToken(data.sessionToken);
          state.authenticated = true;
          state.user = data.user;
          renderAll();
        } catch (err) {
          setFeedback('shop-auth-feedback', err.message, true);
        }
      });
    }

    // Protected R2 ZIP Download from Orders & Loyalty/Armory Lists
    ['shop-vault-orders-list', 'shop-vault-armory-list'].forEach((listId) => {
      const listEl = document.getElementById(listId);
      if (!listEl) return;
      listEl.addEventListener('click', async (e) => {
        const buyJumpBtn = e.target && e.target.closest ? e.target.closest('[data-vault-buy]') : null;
        if (buyJumpBtn) {
          const buyKey = buyJumpBtn.getAttribute('data-vault-buy');
          if (buyKey && SHOP_PACKAGES[buyKey]) {
            closeModal('modal-shop-vault');
            openShopCheckout(buyKey);
          }
          return;
        }
        const btn = e.target && e.target.closest ? e.target.closest('[data-vault-download]') : null;
        if (!btn) return;
        const packageKey = btn.getAttribute('data-vault-download');
        if (!packageKey) return;
        setFeedback('shop-dash-feedback', '');
        btn.disabled = true;
        try {
          const data = await apiPost('/downloads/ticket', { packageKey });
          if (data.downloadUrl) {
            window.location.assign(data.downloadUrl);
          }
        } catch (err) {
          setFeedback('shop-dash-feedback', err.message, true);
        } finally {
          btn.disabled = false;
        }
      });
    });

    // Logout
    const logoutBtn = document.getElementById('shop-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        try {
          await apiPost('/auth/logout', {});
        } catch (_) {}
        setStoredToken('');
        state.authenticated = false;
        state.user = null;
        renderAll();
      });
    }

    // Redeem Voucher inside Vault Dashboard
    const redeemForm = document.getElementById('shop-redeem-form');
    if (redeemForm) {
      redeemForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setFeedback('shop-dash-feedback', '');
        const inp = document.getElementById('shop-redeem-code');
        const code = (inp.value || '').trim().toUpperCase();
        if (!code) return;
        try {
          const data = await apiPost('/vouchers/redeem', { code });
          state.user = data.user;
          inp.value = '';
          renderAll();
          setFeedback('shop-dash-feedback', `+${data.coinsAdded} Schmiedemünzen wurden deinem Tresor gutgeschrieben.`);
        } catch (err) {
          setFeedback('shop-dash-feedback', err.message, true);
        }
      });
    }

    // Check Voucher inside Checkout Modal
    const vchBtn = document.getElementById('shop-voucher-check-btn');
    const vchInp = document.getElementById('shop-voucher-input');
    if (vchBtn && vchInp) {
      vchInp.addEventListener('input', () => {
        if (state.checkedVoucher && vchInp.value.trim().toUpperCase() !== state.checkedVoucher.code) {
          state.checkedVoucher = null;
          renderCheckoutModal();
        }
      });
      vchBtn.addEventListener('click', async () => {
        const code = (vchInp.value || '').trim().toUpperCase();
        if (!code) {
          state.checkedVoucher = null;
          setFeedback('shop-checkout-feedback', '');
          renderCheckoutModal();
          return;
        }
        try {
          const data = await apiPost('/vouchers/check', { code });
          state.checkedVoucher = { code, coins: data.coins };
          setFeedback('shop-checkout-feedback', `Gutschein gültig: ${data.coins} Schmiedemünzen (${fmtEur(data.coins)} €) werden direkt abgezogen.`);
          renderCheckoutModal();
        } catch (err) {
          state.checkedVoucher = null;
          setFeedback('shop-checkout-feedback', err.message, true);
          renderCheckoutModal();
        }
      });
    }

    // Checkout Order Submit
    const orderForm = document.getElementById('shop-order-form');
    if (orderForm) {
      orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setFeedback('shop-checkout-feedback', '');
        const submitBtn = document.getElementById('shop-order-submit-btn');
        const pkgKey = document.getElementById('shop-pkg-select').value;
        const vttSystem = document.getElementById('shop-vtt-select').value;
        const voucherCode = (document.getElementById('shop-voucher-input').value || '').trim().toUpperCase();
        const note = (document.getElementById('shop-note-input').value || '').trim();
        const acceptTerms = document.getElementById('shop-accept-terms').checked;
        const useAccountCoins = Boolean(
          state.authenticated &&
          document.getElementById('shop-use-coins') &&
          document.getElementById('shop-use-coins').checked
        );

        const pkgMeta = SHOP_PACKAGES[pkgKey] || {};
        if (!pkgMeta.isCoinVoucher && isUpcomingPkg(pkgMeta)) {
          setFeedback('shop-checkout-feedback', `Dieses Paket befindet sich noch im Release-Vorlauf und ist ab dem ${formatReleaseDateDe(pkgMeta.releasedAt, true)} bestellbar.`, true);
          renderCheckoutModal();
          return;
        }
        const isCoinOrder = Boolean(pkgMeta.isCoinVoucher);
        const payload = {
          productScope: 'shop',
          checkoutMode: state.authenticated ? 'account' : 'guest',
          packageKey: pkgKey,
          vttSystem: isCoinOrder ? 'BAALPHEMOR Tresor & Shop' : vttSystem,
          promoOrVoucherCode: isCoinOrder ? '' : voucherCode,
          useAccountCoins: isCoinOrder ? false : useAccountCoins,
          acceptTerms,
          description: note,
          website: '',
        };
        if (pkgMeta.isCustomAmount) {
          const customInp = document.getElementById('shop-custom-eur-input');
          payload.customEur = clampCustomEur(customInp ? customInp.value : 40);
        }

        if (!state.authenticated) {
          payload.name = (document.getElementById('shop-guest-name').value || '').trim();
          payload.email = (document.getElementById('shop-guest-email').value || '').trim();
        }

        if (submitBtn) submitBtn.disabled = true;
        try {
          const data = await apiPost('/orders', payload);
          if (data.user) {
            state.user = data.user;
          }
          state.checkedVoucher = null;
          document.getElementById('shop-voucher-input').value = '';
          renderAll();

          const ord = data.order;
          let msg = `<strong>Bestellung ${esc(ord.orderId)} gespeichert</strong> (${esc(ord.packageLabelDe)}). `;
          if (ord.payableCents === 0) {
            msg += `Deine Bestellung wurde zu <strong>100 % mit Schmiedemünzen beglichen (0,00 € Restbetrag)</strong>. Dein Download-Zugang wird umgehend an <code>${esc(ord.email)}</code> übermittelt.`;
          } else {
            msg += `Offener Zahlbetrag: <strong>${fmtEur(ord.payableCents)} €</strong>. Die Zahlungs- &amp; Download-Infos gehen direkt an <code>${esc(ord.email)}</code>.`;
            if (ord.pendingCashbackCoins > 0) {
              msg += ` Vorgemerkter Patreon-Bonus: <strong>+${ord.pendingCashbackCoins} Schmiedemünzen</strong> nach Zahlungseingang.`;
            }
          }
          if (ord.remainderVoucherIssued && ord.remainderVoucherIssued.code) {
            msg += `<br><strong>Dein Restguthaben-Code (${ord.remainderVoucherIssued.coins} Münzen):</strong> <code>${esc(ord.remainderVoucherIssued.code)}</code> — bitte sicher notieren!`;
          }
          setFeedback('shop-checkout-feedback', msg, false, true);
        } catch (err) {
          setFeedback('shop-checkout-feedback', err.message, true);
        } finally {
          if (submitBtn) submitBtn.disabled = !pkgMeta.isCoinVoucher && isUpcomingPkg(pkgMeta);
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncReleaseWindowsUI();
    bindEvents();
    fetchSession();
    const params = new URLSearchParams(window.location.search);
    const buyParam = params.get('buy');
    if (buyParam && SHOP_PACKAGES[buyParam]) {
      openShopCheckout(buyParam);
    }
  });
})();
