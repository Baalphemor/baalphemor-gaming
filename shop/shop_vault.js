/* ==========================================================================
   BAALPHEMOR GAMING SHOP — Direktkauf, Münz-Guthaben & Patreon-Cashback (5/10/15 %)
   Stand 27.12.2026:
   - Alle 27 Shop-Pakete & Bundles direkt in Euro ODER über Münz-Guthaben (Sofort-Freischaltung)
   - Kaufbare Münz-Aufladepakete (10–500 €, bis +12 % Mengenbonus; auch für künftige Erweiterungen)
   - Freiwilliges Patreon Münz-Cashback im Shop (4 € = +5 % · 7 € = +10 % · 12 € = +15 % dauerhaft)
   - DSGVO-Opt-in-Schalter für die Namensanzeige in der Supporter-Rangliste (LP)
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
    SHOP_LAGERFEUER_1X1: {
      key: 'SHOP_LAGERFEUER_1X1',
      label: 'Animiertes 3-Phasen-Lagerfeuer (1×1) — 48-kHz-Knistern & VTT-Lichtpult (2,49 €)',
      priceCents: 249,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_NACHTWACHE_KRIEGER_1X1: {
      key: 'SHOP_NACHTWACHE_KRIEGER_1X1',
      label: 'Söldner-Nachtwache & Fackelträger (1×1) — 4-Farben-Trupp & Fackel-zu-Schwert (24 Clips · 2,99 €)',
      priceCents: 299,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_VERLIES_MECHANISMUS: {
      key: 'SHOP_VERLIES_MECHANISMUS',
      label: 'Verlies- & Schatzmechanismus — 8 Dual-Alpha-Animationen & 1-Klick-Hebelkopplung (3,49 €)',
      priceCents: 349,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_ZAUBER_PAKET1: {
      key: 'SHOP_ZAUBER_PAKET1',
      label: 'Klassische Rollenspiel-Zauber — Paket I: Licht, Erkenntnis & Schutz (3,99 €)',
      priceCents: 399,
      releasedAt: '2026-12-11T12:00:00.000Z',
    },
    SHOP_ZAUBER_PAKET2: {
      key: 'SHOP_ZAUBER_PAKET2',
      label: 'Klassische Rollenspiel-Zauber — Paket II: Heilung, Geist, Illusion & Kontrolle (3,99 €)',
      priceCents: 399,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_ZAUBER_PAKET3: {
      key: 'SHOP_ZAUBER_PAKET3',
      label: 'Klassische Rollenspiel-Zauber — Paket III: Elementare Zerstörung & Kampfmagie (3,99 €)',
      priceCents: 399,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_ZAUBER_TRILOGIE: {
      key: 'SHOP_ZAUBER_TRILOGIE',
      label: 'Zauber-Trilogie-Bundle: Klassische Zauber I + II + III (37 Effekte · 9,99 € statt 11,97 €)',
      priceCents: 999,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_ANGRIFFE_PAKET1: {
      key: 'SHOP_ANGRIFFE_PAKET1',
      label: 'Klassische Waffen- & Angriffsanimationen — Paket I: Nahkampf, Parade & Fernkampf (3,99 €)',
      priceCents: 399,
      releasedAt: '2026-12-11T12:00:00.000Z',
    },
    SHOP_ANGRIFFE_PAKET2: {
      key: 'SHOP_ANGRIFFE_PAKET2',
      label: 'Klassische Waffen- & Angriffsanimationen — Paket II: Elementar, Schwarzpulver & Monster (3,99 €)',
      priceCents: 399,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_ANGRIFFE_BUNDLE: {
      key: 'SHOP_ANGRIFFE_BUNDLE',
      label: 'Waffen-Doppel-Bundle: Klassische Angriffe I + II (23 Effekte · 6,49 € statt 7,98 €)',
      priceCents: 649,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_MANOEVER_PAKET1: {
      key: 'SHOP_MANOEVER_PAKET1',
      label: 'Kampfmanöver & Spezial-Effekte — Paket I: Wucht, Taktik & Zustände (3,99 €)',
      priceCents: 399,
      releasedAt: '2026-12-13T12:00:00.000Z',
    },
    SHOP_VTT_FX_BUNDLE1: {
      key: 'SHOP_VTT_FX_BUNDLE1',
      label: '3er-Starter-Bundle: Zauber I + Waffen I + Kampfmanöver I (39 Animationen · 9,99 € statt 11,97 €)',
      priceCents: 999,
      releasedAt: '2026-12-13T12:00:00.000Z',
    },
    SHOP_PORTRAET_AUREN_PAKET1: {
      key: 'SHOP_PORTRAET_AUREN_PAKET1',
      label: 'Bewegte Charakterporträts & Aura-/Begleiter-Rahmen — Paket I (12 Rahmen · 3,99 €)',
      priceCents: 399,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_RIESE_3X3: {
      key: 'SHOP_RIESE_3X3',
      label: 'Hünenhafter Nordland- & Barbaren-Riese — Animiertes 3×3-Bossmodell + Handout (4,99 €)',
      priceCents: 499,
      releasedAt: '2026-12-13T12:00:00.000Z',
    },
    SHOP_UNTOTER_RIESE_3X3: {
      key: 'SHOP_UNTOTER_RIESE_3X3',
      label: 'Untoter Grab- & Skelett-Riese — Animiertes 3×3-Bossmodell + Bosspult (4,99 €)',
      priceCents: 499,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_BOSS_DRACHE_4X4: {
      key: 'SHOP_BOSS_DRACHE_4X4',
      label: 'Uralter Schwarzglut-Drache — Interaktives 4×4-Bossmodell, 6-Zoll-Feueratem & Krater (4,99 €)',
      priceCents: 499,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_TEMPELORDEN_PAKET1: {
      key: 'SHOP_TEMPELORDEN_PAKET1',
      label: 'Die 12 Tempelorden — Paket I: Licht, Sturm, Stille & Wissen (32 Clips · 7,99 €)',
      priceCents: 799,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_GILDENMAGIER_PAKET1: {
      key: 'SHOP_GILDENMAGIER_PAKET1',
      label: 'Ordens- & Gildenmagier — Komplettpaket I: Weiß, Grau, Schwarz [M/W] & 7 Objektrituale (8,99 €)',
      priceCents: 899,
      releasedAt: '2026-12-27T00:00:00.000Z',
    },
    SHOP_HOGRUR_VTT: {
      key: 'SHOP_HOGRUR_VTT',
      label: 'Die Hogrur — Animierte 2×2-Tokens, Geschütze & Multi-VTT-Paket (7,99 €)',
      priceCents: 799,
      releasedAt: '2026-12-10T12:00:00.000Z',
    },
    SHOP_HOGRUR_5E: {
      key: 'SHOP_HOGRUR_5E',
      label: 'Die Hogrur / The Hogrur — 5E-Quellenheft Dual-PDF DE/EN/FR/ES (8 PDFs · 4,99 €)',
      priceCents: 499,
      releasedAt: '2026-12-10T12:00:00.000Z',
    },
    SHOP_HOGRUR_BUNDLE: {
      key: 'SHOP_HOGRUR_BUNDLE',
      label: 'Kombi-Bundle: Die Hogrur Multi-VTT-Tokens + alle 8 5E-PDFs (9,99 € statt 12,98 €)',
      priceCents: 999,
      releasedAt: '2026-12-10T12:00:00.000Z',
    },
    SHOP_FLUGSCHIFF_BASIS: {
      key: 'SHOP_FLUGSCHIFF_BASIS',
      label: 'Uhrwerk- & Gravit-Flugschiff »Smaragd-Pfand« — Basis-Paket: 4 Decks + Wiesen & Meer (8,99 €)',
      priceCents: 899,
      releasedAt: '2026-12-26T16:00:00.000Z',
    },
    SHOP_FLUGSCHIFF_GEBIRGE: {
      key: 'SHOP_FLUGSCHIFF_GEBIRGE',
      label: 'Flugschiff Regions-Setup A: Hochgebirge, Gletscher & Eissturm inkl. Raureif-Deck (3,49 €)',
      priceCents: 349,
      releasedAt: '2026-12-26T16:00:00.000Z',
    },
    SHOP_FLUGSCHIFF_WUESTE: {
      key: 'SHOP_FLUGSCHIFF_WUESTE',
      label: 'Flugschiff Regions-Setup B: Wüste, Dünen & Sandsturm inkl. Flugsand-Deck (3,49 €)',
      priceCents: 349,
      releasedAt: '2026-12-26T16:00:00.000Z',
    },
    SHOP_FLUGSCHIFF_ALLIN: {
      key: 'SHOP_FLUGSCHIFF_ALLIN',
      label: 'Komplett-Bundle: Uhrwerk- & Gravit-Flugschiff All-In — 4 Decks + Alle 4 Regionen & Stürme (10,99 € statt 15,97 €)',
      priceCents: 1099,
      releasedAt: '2026-12-26T16:00:00.000Z',
    },
    SHOP_FLUGSCHIFF_HAVARIE: {
      key: 'SHOP_FLUGSCHIFF_HAVARIE',
      label: 'Flugschiff Paket 2: Havarie, Schlagseite & 3 begehbare Notlande-Schauplätze inkl. Begleit-PDF DE/EN (4,99 €)',
      priceCents: 499,
      releasedAt: '2026-12-26T16:00:00.000Z',
    },
    SHOP_FLUGSCHIFF_KAMPAGNE: {
      key: 'SHOP_FLUGSCHIFF_KAMPAGNE',
      label: 'Großes Kampagnen-Bundle: Flugschiff All-In + Paket 2 Havarie & 3 Notlandekarten inkl. Begleit-PDF DE/EN (12,99 € statt 20,96 €)',
      priceCents: 1299,
      releasedAt: '2026-12-26T16:00:00.000Z',
    },

    // --- Kaufbare Münz-Aufladepakete (100 Münzen = 1,00 € Guthaben) ---
    COIN_1000: {
      key: 'COIN_1000',
      label: 'Münz-Paket: 1.000 Münzen (10,00 € Guthaben)',
      priceCents: 1000,
      coinsGranted: 1000,
      bonusPct: 0,
      isCoinVoucher: true,
    },
    COIN_2500: {
      key: 'COIN_2500',
      label: 'Münz-Paket: 2.625 Münzen inkl. +5 % Mengenbonus (25,00 €)',
      priceCents: 2500,
      coinsGranted: 2625,
      bonusPct: 5,
      isCoinVoucher: true,
    },
    COIN_5000: {
      key: 'COIN_5000',
      label: 'Münz-Paket: 5.500 Münzen inkl. +10 % Mengenbonus (50,00 €)',
      priceCents: 5000,
      coinsGranted: 5500,
      bonusPct: 10,
      isCoinVoucher: true,
    },
    COIN_10000: {
      key: 'COIN_10000',
      label: 'Münz-Paket: 11.200 Münzen inkl. +12 % Mengenbonus (100,00 €)',
      priceCents: 10000,
      coinsGranted: 11200,
      bonusPct: 12,
      isCoinVoucher: true,
    },
    COIN_CUSTOM: {
      key: 'COIN_CUSTOM',
      label: 'Münz-Guthaben Wunschbetrag (10–500 € · bis +12 % Mengenbonus)',
      priceCents: 4000,
      coinsGranted: 4200,
      bonusPct: 5,
      isCoinVoucher: true,
      isCustomAmount: true,
    },
  };

  const DIRECT_DOWNLOAD_KEYS = new Set(
    Object.keys(SHOP_PACKAGES).filter((k) => k.startsWith('SHOP_'))
  );

  function clampCustomEur(val) {
    const n = Math.round(Number(val) || 40);
    return Math.max(10, Math.min(500, n));
  }

  function calcCoinsForEur(eur) {
    const safeEur = clampCustomEur(eur);
    const baseCoins = safeEur * 100;
    const bonusPct = safeEur >= 100 ? 12 : safeEur >= 50 ? 10 : safeEur >= 25 ? 5 : 0;
    const bonusCoins = safeEur * bonusPct;
    return { safeEur, baseCoins, bonusPct, bonusCoins, totalCoins: baseCoins + bonusCoins };
  }

  let state = {
    authenticated: false,
    user: null,
    checkedVoucher: null, // { code, coins, eurValue }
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

  function patreonStatusText(p) {
    if (!p || !p.linked) return 'Nicht mit Patreon verknüpft';
    if (p.needsResync) return 'Patreon-Status älter als 35 Tage — bitte kurz neu synchronisieren';
    if (!p.active || !p.tierCents) {
      return p.lpPoints > 0
        ? `Kein aktives Abo (${p.lpPoints} Lifetime-LP · ${p.rankTitleDe || 'Supporter'})`
        : 'Kein aktives Patreon-Abo ab 1 € erkannt';
    }
    if (p.tierCents >= 1200) return `12-€-Patreon aktiv: +15 % Münz-Cashback (${p.lpPoints || 0} LP)`;
    if (p.tierCents >= 700) return `7-€-Patreon aktiv: +10 % Münz-Cashback (${p.lpPoints || 0} LP)`;
    if (p.tierCents >= 400) return `4-€-Patreon aktiv: +5 % Münz-Cashback (${p.lpPoints || 0} LP)`;
    return `1-€-Patreon aktiv: 1 LP/Monat (${p.lpPoints || 0} LP · Cashback ab 4 €)`;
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
          ? (subEl.getAttribute('data-coming-soon-sub') || `Ab ${relFullDe} im Shop verfügbar`)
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
        opt.textContent = isUpcomingPkg(pMeta)
          ? `[Ab ${formatReleaseDateDe(pMeta.releasedAt)}] ${cleanText}`
          : cleanText;
      });
    }

    document.querySelectorAll('[data-patreon-oauth-link]').forEach((el) => {
      el.setAttribute('href', getPatreonStartUrl());
    });
  }

  function renderHeaderButton() {
    const lbl = document.getElementById('shop-vault-btn-label');
    if (!lbl) return;
    if (state.authenticated && state.user) {
      const coins = Number(state.user.coinBalance) || 0;
      lbl.textContent = coins > 0
        ? `Konto (${state.user.name} · ${coins.toLocaleString('de-DE')} M)`
        : `Mein Konto (${state.user.name})`;
    } else {
      lbl.textContent = 'Kundenkonto / Münzen';
    }
  }

  function renderVaultModal() {
    const authPane = document.getElementById('shop-vault-logged-out');
    const dashPane = document.getElementById('shop-vault-logged-in');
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
    const sp = u.supporterProfile || {};

    const whoEl = document.getElementById('shop-vault-who');
    if (whoEl) {
      whoEl.innerHTML = `Angemeldet als <strong>${esc(u.name)}</strong> (<code>${esc(u.email)}</code>)`;
    }

    const kpiCoins = document.getElementById('shop-kpi-coins');
    if (kpiCoins) {
      const cBal = Number(u.coinBalance) || 0;
      kpiCoins.textContent = `${cBal.toLocaleString('de-DE')} Münzen (${fmtEur(cBal)} €)`;
    }

    const kpiPatreon = document.getElementById('shop-kpi-patreon');
    if (kpiPatreon) {
      kpiPatreon.textContent = patreonStatusText(p);
    }

    const kpiOrders = document.getElementById('shop-kpi-orders');
    if (kpiOrders) kpiOrders.textContent = `${(u.orders || []).length}`;

    const visChk = document.getElementById('shop-supporter-optin-chk');
    if (visChk) visChk.checked = Boolean(sp.showOnLeaderboard);
    const visName = document.getElementById('shop-supporter-display-name');
    if (visName && document.activeElement !== visName) {
      visName.value = sp.displayName || u.name || '';
    }

    const ordList = document.getElementById('shop-vault-orders-list');
    if (ordList) {
      const orders = u.orders || [];
      const shownPaidDlKeys = new Set();
      let rowsHtml = '';
      if (orders.length > 0) {
        rowsHtml += orders
          .slice(0, 14)
          .map((o) => {
            const pCents = o.payableCents != null ? o.payableCents : o.payable_cents;
            const ordId = o.orderId || o.order_id || '';
            const pkgKey = o.packageKey || o.package_key || '';
            const pkgLbl = o.packageLabelDe || o.package_label_de || '';
            const eur = pCents != null ? `${fmtEur(pCents)} €` : 'Angebot';
            const cb = Number(o.pendingCashbackCoins || o.pending_cashback_coins) || 0;
            const cbSuffix = cb > 0 ? ` · +${cb} Cashback-Münzen` : '';
            const statusDe = o.status === 'paid_active'
              ? (o.isCoinVoucher ? 'Bezahlt · Münzen gutgeschrieben' : `Freigeschaltet · Download bereit${cbSuffix}`)
              : `Eingegangen (${eur})${cbSuffix} · Freigabe nach Zahlung`;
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
              <div><strong>${esc(lbl)}</strong><span>Dauerhaft freigeschaltet in deinem Konto</span></div>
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
      const calc = calcCoinsForEur(customEurInp ? customEurInp.value : 40);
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
    const useCoinsLbl = document.getElementById('shop-use-coins-label');
    const voucherWrap = document.getElementById('shop-voucher-wrap');
    const vttFieldWrap = document.getElementById('shop-vtt-select')?.closest('.shop-field');
    const calcBox = document.getElementById('shop-live-calc');
    const submitBtn = document.getElementById('shop-order-submit-btn');
    const upcoming = !isCoin && isUpcomingPkg(pkg);

    if (voucherWrap) voucherWrap.hidden = isCoin || upcoming;
    if (vttFieldWrap) vttFieldWrap.hidden = isCoin || upcoming;

    const u = state.authenticated ? state.user : null;
    const p = (u && u.patreon) || {};
    const coinBal = u ? (Number(u.coinBalance) || 0) : 0;

    if (guestFields) guestFields.hidden = Boolean(u) || upcoming;

    if (useCoinsWrap) {
      const showCoinRedeem = Boolean(u && !isCoin && !upcoming && coinBal > 0);
      useCoinsWrap.hidden = !showCoinRedeem;
      if (showCoinRedeem && useCoinsLbl) {
        const usable = Math.min(coinBal, pkg.priceCents);
        useCoinsLbl.innerHTML = `Vorhandenes Münz-Guthaben anrechnen (<strong>${usable.toLocaleString('de-DE')}</strong> von ${coinBal.toLocaleString('de-DE')} Münzen = <strong>-${fmtEur(usable)} €</strong>${usable >= pkg.priceCents ? ' · <strong>Sofort-Download ohne Wartezeit!</strong>' : ''})`;
      }
    }

    const voucherCoins = (!isCoin && state.checkedVoucher) ? Math.min(pkg.priceCents, state.checkedVoucher.coins) : 0;
    const remAfterVoucher = Math.max(0, pkg.priceCents - voucherCoins);
    const applyAccCoins = Boolean(!isCoin && u && coinBal > 0 && useCoinsChk && useCoinsChk.checked);
    const accCoinsApplied = applyAccCoins ? Math.min(coinBal, remAfterVoucher) : 0;
    const payableCents = Math.max(0, pkg.priceCents - voucherCoins - accCoinsApplied);

    const cbPct = (u && p.active && p.cashbackPct > 0) ? p.cashbackPct : 0;
    const cbCoins = payableCents > 0 && cbPct > 0 ? Math.round((payableCents * cbPct) / 100) : 0;
    const instantCoinUnlock = Boolean(!isCoin && u && payableCents === 0 && (voucherCoins + accCoinsApplied) >= pkg.priceCents);

    if (submitBtn) {
      submitBtn.disabled = upcoming;
      const submitSpan = submitBtn.querySelector('span') || submitBtn;
      submitSpan.textContent = upcoming
        ? `Ab ${formatReleaseDateDe(pkg.releasedAt, true)} im Shop bestellbar`
        : (instantCoinUnlock ? 'Mit Münzen sofort freischalten & laden' : 'Verbindlich direkt bestellen');
    }

    if (authBanner) {
      if (u) {
        const cbInfo = cbPct > 0
          ? ` · Patreon-Vorteil aktiv (<strong>+${cbPct} % Münz-Cashback</strong> auf Euro-Zahlbeträge)`
          : ' · <a href="' + esc(getPatreonStartUrl()) + '" data-patreon-oauth-link style="color:var(--gold-bright);text-decoration:underline;">Patreon verknüpfen (+5 % bis +15 % Münz-Cashback)</a>';
        authBanner.innerHTML = `Angemeldet als <strong>${esc(u.name)}</strong> (Guthaben: <strong>${coinBal.toLocaleString('de-DE')} Münzen</strong>)${cbInfo}.`;
      } else {
        authBanner.innerHTML = `Du bestellst <strong>als Gast ohne Passwort</strong> — oder <button type="button" class="shop-cross-link" id="btn-switch-to-login" style="background:none;border:none;cursor:pointer;">melde dich im Kundenkonto / via Patreon an</button> (für Münz-Guthaben &amp; <strong>+5 % bis +15 % Münz-Cashback</strong> ab der 4-€-Stufe).`;
        const btnLogin = document.getElementById('btn-switch-to-login');
        if (btnLogin) {
          btnLogin.addEventListener('click', () => {
            closeModal('modal-shop-checkout');
            openModal('modal-shop-vault');
          });
        }
      }
    }

    if (calcBox) {
      let lines = [];
      if (isCoin) {
        lines.push(`Gutschrift nach Zahlung: <strong>${(pkg.coinsGranted || 0).toLocaleString('de-DE')} Münzen</strong> (= ${fmtEur(pkg.coinsGranted || 0)} € Guthaben${pkg.bonusPct > 0 ? ` inkl. +${pkg.bonusPct} % Mengenbonus` : ''})`);
        lines.push(`Zu zahlender Betrag: <strong style="color:var(--gold-bright); font-size:1.04rem;">${fmtEur(payableCents)} €</strong>`);
      } else {
        if (voucherCoins > 0 || accCoinsApplied > 0) {
          lines.push(`Paketpreis: ${fmtEur(pkg.priceCents)} € − Angerechnete Münzen: <strong>-${fmtEur(voucherCoins + accCoinsApplied)} €</strong>`);
        }
        lines.push(
          instantCoinUnlock
            ? `Zu zahlen: <strong style="color:var(--emerald); font-size:1.04rem;">0,00 € (100 % über Münz-Guthaben · ZIP-Download sofort bereit)</strong>`
            : `Paketpreis (Einmalkauf ohne Abo): <strong style="color:var(--gold-bright); font-size:1.04rem;">${fmtEur(payableCents)} €</strong>`
        );
      }
      if (cbCoins > 0) {
        lines.push(`<span style="color:var(--emerald); font-size:0.84rem;">Patreon-Vorteil (+${cbPct} %): Du erhältst zusätzlich <strong>+${cbCoins} Bonus-Münzen</strong> (${fmtEur(cbCoins)} €) aufs Konto.</span>`);
      }
      calcBox.innerHTML = lines.join('<br>');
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
    setFeedback('shop-checkout-feedback', '');
    const useCoinsChk = document.getElementById('shop-use-coins');
    if (useCoinsChk && state.authenticated && state.user && (Number(state.user.coinBalance) || 0) > 0) {
      useCoinsChk.checked = true;
    }
    renderCheckoutModal();
    openModal('modal-shop-checkout');
  }

  async function triggerProtectedDownload(pkgKey, btnEl) {
    const origText = btnEl ? btnEl.textContent : '';
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = 'Starte ...';
    }
    try {
      const data = await apiPost('/downloads/ticket', { packageKey: pkgKey });
      if (data.downloadUrl) {
        window.location.href = data.downloadUrl;
      }
    } catch (err) {
      setFeedback('shop-dash-feedback', err.message || 'Download konnte nicht gestartet werden.', true);
    } finally {
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = origText;
      }
    }
  }

  function bindEvents() {
    document.querySelectorAll('[data-shop-buy]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const key = btn.getAttribute('data-shop-buy') || 'SHOP_HOGRUR_BUNDLE';
        openShopCheckout(key);
      });
    });

    document.querySelectorAll('[data-open-shop-vault]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        setFeedback('shop-auth-feedback', '');
        setFeedback('shop-dash-feedback', '');
        openModal('modal-shop-vault');
      });
    });

    const vaultBtn = document.getElementById('shop-vault-btn');
    if (vaultBtn) {
      vaultBtn.addEventListener('click', () => {
        setFeedback('shop-auth-feedback', '');
        setFeedback('shop-dash-feedback', '');
        openModal('modal-shop-vault');
      });
    }

    document.querySelectorAll('#modal-shop-checkout .modal-close, #modal-shop-vault .modal-close').forEach((b) => {
      b.addEventListener('click', () => {
        const ov = b.closest('.modal-overlay');
        if (ov) closeModal(ov.id);
      });
    });

    ['modal-shop-checkout', 'modal-shop-vault'].forEach((mid) => {
      const el = document.getElementById(mid);
      if (el) {
        el.addEventListener('click', (ev) => {
          if (ev.target === el) closeModal(mid);
        });
      }
    });

    const pkgSel = document.getElementById('shop-pkg-select');
    if (pkgSel) pkgSel.addEventListener('change', renderCheckoutModal);

    const customEurInp = document.getElementById('shop-custom-eur-input');
    if (customEurInp) customEurInp.addEventListener('input', renderCheckoutModal);

    const useCoinsChk = document.getElementById('shop-use-coins');
    if (useCoinsChk) useCoinsChk.addEventListener('change', renderCheckoutModal);

    // Delegierter Klick-Handler für Patreon-OAuth (nutzt bei aktivem Login /patreon/prepare-link gegen Cross-Origin Cookie-Verlust)
    document.addEventListener('click', async (ev) => {
      const link = ev.target.closest('[data-patreon-oauth-link]');
      if (!link) return;
      ev.preventDefault();
      const returnTo = 'https://baalphemor-gaming.de/shop/#katalog';
      if (state.authenticated && state.user) {
        try {
          const data = await apiPost('/patreon/prepare-link', { returnTo });
          if (data.authorizeStartUrl) {
            window.location.href = data.authorizeStartUrl;
            return;
          }
        } catch (_) {}
      }
      window.location.href = getPatreonStartUrl();
    });

    const vInpField = document.getElementById('shop-voucher-input');
    if (vInpField) {
      vInpField.addEventListener('input', () => {
        if (state.checkedVoucher && vInpField.value.trim().toUpperCase() !== state.checkedVoucher.code) {
          state.checkedVoucher = null;
          renderCheckoutModal();
        }
      });
    }

    const vChkBtn = document.getElementById('shop-voucher-check-btn');
    if (vChkBtn) {
      vChkBtn.addEventListener('click', async () => {
        const inp = document.getElementById('shop-voucher-input');
        const code = (inp ? inp.value : '').trim();
        if (!code) {
          state.checkedVoucher = null;
          renderCheckoutModal();
          return;
        }
        vChkBtn.disabled = true;
        try {
          const data = await apiPost('/vouchers/check', { code });
          state.checkedVoucher = { code: code.toUpperCase(), coins: data.coins, eurValue: data.eurValue };
          setFeedback('shop-checkout-feedback', `Münz-Code gültig: ${data.coins.toLocaleString('de-DE')} Münzen (${data.eurValue} €) werden angerechnet.`, false);
        } catch (err) {
          state.checkedVoucher = null;
          setFeedback('shop-checkout-feedback', err.message || 'Münz-Code ungültig.', true);
        } finally {
          vChkBtn.disabled = false;
          renderCheckoutModal();
        }
      });
    }

    // Auth Tabs
    document.querySelectorAll('[data-shop-auth-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const t = tab.getAttribute('data-shop-auth-tab');
        document.querySelectorAll('[data-shop-auth-tab]').forEach((x) => x.classList.toggle('is-active', x === tab));
        ['login', 'register', 'reset'].forEach((pane) => {
          const pEl = document.getElementById('shop-auth-pane-' + pane);
          if (pEl) pEl.hidden = pane !== t;
        });
        setFeedback('shop-auth-feedback', '');
      });
    });

    const loginForm = document.getElementById('shop-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        setFeedback('shop-auth-feedback', '');
        try {
          const email = document.getElementById('shop-login-email')?.value || '';
          const password = document.getElementById('shop-login-pw')?.value || '';
          const data = await apiPost('/auth/login', { email, password });
          if (data.sessionToken) setStoredToken(data.sessionToken);
          state.authenticated = true;
          state.user = data.user;
          renderAll();
        } catch (err) {
          setFeedback('shop-auth-feedback', err.message || 'Anmeldung fehlgeschlagen.', true);
        }
      });
    }

    const regForm = document.getElementById('shop-register-form');
    if (regForm) {
      regForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        setFeedback('shop-auth-feedback', '');
        try {
          const name = document.getElementById('shop-reg-name')?.value || '';
          const email = document.getElementById('shop-reg-email')?.value || '';
          const password = document.getElementById('shop-reg-pw')?.value || '';
          const acceptTerms = Boolean(document.getElementById('shop-reg-accept-terms')?.checked);
          const data = await apiPost('/auth/register', { name, email, password, acceptTerms });
          if (data.sessionToken) setStoredToken(data.sessionToken);
          state.authenticated = true;
          state.user = data.user;
          renderAll();
        } catch (err) {
          setFeedback('shop-auth-feedback', err.message || 'Registrierung fehlgeschlagen.', true);
        }
      });
    }

    const reqResetBtn = document.getElementById('shop-btn-req-pw-reset');
    if (reqResetBtn) {
      reqResetBtn.addEventListener('click', async () => {
        const email = document.getElementById('shop-reset-email')?.value || '';
        if (!email) {
          setFeedback('shop-auth-feedback', 'Bitte gib deine E-Mail-Adresse ein.', true);
          return;
        }
        reqResetBtn.disabled = true;
        try {
          const data = await apiPost('/auth/password-reset/request', { email });
          setFeedback('shop-auth-feedback', data.message || 'Code angefordert.', false);
        } catch (err) {
          setFeedback('shop-auth-feedback', err.message || 'Anfrage fehlgeschlagen.', true);
        } finally {
          reqResetBtn.disabled = false;
        }
      });
    }

    const resetForm = document.getElementById('shop-reset-form');
    if (resetForm) {
      resetForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        try {
          const email = document.getElementById('shop-reset-email')?.value || '';
          const code = document.getElementById('shop-reset-code')?.value || '';
          const newPassword = document.getElementById('shop-reset-pw')?.value || '';
          const data = await apiPost('/auth/password-reset/confirm', { email, code, newPassword });
          if (data.sessionToken) setStoredToken(data.sessionToken);
          state.authenticated = true;
          state.user = data.user;
          renderAll();
        } catch (err) {
          setFeedback('shop-auth-feedback', err.message || 'Passwort konnte nicht zurückgesetzt werden.', true);
        }
      });
    }

    const logoutBtn = document.getElementById('shop-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        try { await apiPost('/auth/logout', {}); } catch (_) {}
        setStoredToken('');
        state.authenticated = false;
        state.user = null;
        renderAll();
      });
    }

    const redeemForm = document.getElementById('shop-vault-redeem-form');
    if (redeemForm) {
      redeemForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const inp = document.getElementById('shop-vault-redeem-input');
        const code = (inp ? inp.value : '').trim();
        if (!code) return;
        try {
          const data = await apiPost('/vouchers/redeem', { code });
          if (inp) inp.value = '';
          state.user = data.user;
          renderAll();
          setFeedback('shop-dash-feedback', `${(data.coinsAdded || 0).toLocaleString('de-DE')} Münzen erfolgreich auf dein Konto gebucht.`, false);
        } catch (err) {
          setFeedback('shop-dash-feedback', err.message || 'Einlösung fehlgeschlagen.', true);
        }
      });
    }

    const supVisForm = document.getElementById('shop-supporter-vis-form');
    if (supVisForm) {
      supVisForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const showOnLeaderboard = Boolean(document.getElementById('shop-supporter-optin-chk')?.checked);
        const displayName = (document.getElementById('shop-supporter-display-name')?.value || '').trim();
        try {
          const data = await apiPost('/profile/supporter-visibility', { showOnLeaderboard, displayName });
          state.user = data.user;
          renderAll();
          setFeedback(
            'shop-dash-feedback',
            showOnLeaderboard
              ? `Supporter-Rangliste aktualisiert: Dein Eintrag erscheint jetzt öffentlich als „${data.user.supporterProfile?.displayName || displayName}“.`
              : 'Supporter-Rangliste aktualisiert: Dein Eintrag erscheint anonym als „Supporter“.',
            false
          );
        } catch (err) {
          setFeedback('shop-dash-feedback', err.message || 'Einstellung konnte nicht gespeichert werden.', true);
        }
      });
    }

    const topupQuickBtn = document.getElementById('shop-vault-topup-btn');
    if (topupQuickBtn) {
      topupQuickBtn.addEventListener('click', () => {
        closeModal('modal-shop-vault');
        openShopCheckout('COIN_2500');
      });
    }

    const ordList = document.getElementById('shop-vault-orders-list');
    if (ordList) {
      ordList.addEventListener('click', (ev) => {
        const btn = ev.target.closest('[data-vault-download]');
        if (!btn) return;
        const pkgKey = btn.getAttribute('data-vault-download');
        if (pkgKey) triggerProtectedDownload(pkgKey, btn);
      });
    }

    const orderForm = document.getElementById('shop-order-form');
    if (orderForm) {
      orderForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const submitBtn = document.getElementById('shop-order-submit-btn');
        if (submitBtn) submitBtn.disabled = true;
        setFeedback('shop-checkout-feedback', '');
        try {
          const packageKey = document.getElementById('shop-pkg-select')?.value || 'SHOP_HOGRUR_BUNDLE';
          const customEur = clampCustomEur(document.getElementById('shop-custom-eur-input')?.value || 40);
          const name = document.getElementById('shop-guest-name')?.value || '';
          const email = document.getElementById('shop-guest-email')?.value || '';
          const vttSystem = document.getElementById('shop-vtt-select')?.value || 'Multi-VTT & PDF Komplett';
          const description = document.getElementById('shop-note-input')?.value || '';
          const acceptTerms = Boolean(document.getElementById('shop-accept-terms')?.checked);
          const useAccountCoins = Boolean(document.getElementById('shop-use-coins')?.checked);
          const promoOrVoucherCode = (document.getElementById('shop-voucher-input')?.value || '').trim();

          const data = await apiPost('/orders', {
            packageKey,
            customEur,
            name,
            email,
            vttSystem,
            description,
            acceptTerms,
            useAccountCoins,
            promoOrVoucherCode,
            checkoutMode: state.authenticated ? 'account' : 'guest',
          });

          state.checkedVoucher = null;
          const vInp = document.getElementById('shop-voucher-input');
          if (vInp) vInp.value = '';
          if (data.user) state.user = data.user;
          renderAll();

          const ord = data.order || {};
          if (ord.paidInFullByCoins) {
            setFeedback(
              'shop-checkout-feedback',
              `<strong>Sofort freigeschaltet (${esc(ord.orderId)}):</strong> Dein Paket wurde komplett über dein Münz-Guthaben beglichen — du kannst das ZIP jetzt sofort in deinem Kundenkonto herunterladen!`,
              false,
              true
            );
            setTimeout(() => {
              closeModal('modal-shop-checkout');
              openModal('modal-shop-vault');
            }, 900);
          } else {
            let msg = `<strong>Bestellung gespeichert (${esc(ord.orderId)}):</strong> Zu zahlender Betrag: <strong>${fmtEur(ord.payableCents || 0)} €</strong>. Du erhältst die Zahlungsdetails in Kürze per E-Mail an <code>${esc(ord.email)}</code>; sofort nach Zahlungseingang wird ${ord.isCoinVoucher ? 'dein Münz-Guthaben' : 'dein ZIP-Download'} freigeschaltet.`;
            if (ord.pendingCashbackCoins > 0) {
              msg += `<br>Vorgemerktes Patreon-Cashback: <strong>+${ord.pendingCashbackCoins} Bonus-Münzen</strong>.`;
            }
            if (ord.remainderVoucherIssued && ord.remainderVoucherIssued.code) {
              msg += `<br>Restguthaben-Code (${ord.remainderVoucherIssued.coins} Münzen): <code>${esc(ord.remainderVoucherIssued.code)}</code>`;
            }
            setFeedback('shop-checkout-feedback', msg, false, true);
          }
        } catch (err) {
          setFeedback('shop-checkout-feedback', err.message || 'Bestellung konnte nicht gesendet werden.', true);
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    // URL-Deep-Links (?buy=SHOP_... oder ?open=konto)
    const params = new URLSearchParams(window.location.search);
    const buyParam = params.get('buy');
    if (buyParam && SHOP_PACKAGES[buyParam]) {
      openShopCheckout(buyParam);
    } else if (params.get('open') === 'konto' || window.location.hash === '#konto') {
      openModal('modal-shop-vault');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    fetchSession();
  });
})();
