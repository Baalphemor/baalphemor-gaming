/* ==========================================================================
   BAALPHEMOR GAMING SHOP — Reiner Direktkauf & Kundenkonto-Downloads
   Stand 27.12.2026: Unter-10-EUR-Impulsstaffel, 0 Abo, 0 Zwischenwährung.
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
  };

  const DIRECT_DOWNLOAD_KEYS = new Set(Object.keys(SHOP_PACKAGES));

  let state = {
    authenticated: false,
    user: null,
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

  async function fetchSession() {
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
  }

  function renderHeaderButton() {
    const lbl = document.getElementById('shop-vault-btn-label');
    if (!lbl) return;
    if (state.authenticated && state.user) {
      lbl.textContent = `Mein Konto (${state.user.name})`;
    } else {
      lbl.textContent = 'Kundenkonto / Downloads';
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

    const whoEl = document.getElementById('shop-vault-who');
    if (whoEl) {
      whoEl.innerHTML = `Angemeldet als <strong>${esc(u.name)}</strong> (<code>${esc(u.email)}</code>)`;
    }

    const kpiOrders = document.getElementById('shop-kpi-orders');
    if (kpiOrders) kpiOrders.textContent = `${(u.orders || []).length}`;

    const ordList = document.getElementById('shop-vault-orders-list');
    if (ordList) {
      const orders = u.orders || [];
      const shownPaidDlKeys = new Set();
      let rowsHtml = '';
      if (orders.length > 0) {
        rowsHtml += orders
          .slice(0, 12)
          .map((o) => {
            const pCents = o.payableCents != null ? o.payableCents : o.payable_cents;
            const ordId = o.orderId || o.order_id || '';
            const pkgKey = o.packageKey || o.package_key || '';
            const pkgLbl = o.packageLabelDe || o.package_label_de || '';
            const eur = pCents != null ? `${fmtEur(pCents)} €` : 'Angebot';
            const statusDe = o.status === 'paid_active' ? 'Bezahlt · Download bereit' : 'Eingegangen · Zahlung/Freigabe folgt';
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
    const pkg = SHOP_PACKAGES[pkgKey] || SHOP_PACKAGES.SHOP_HOGRUR_BUNDLE;

    const guestFields = document.getElementById('shop-guest-fields');
    const authBanner = document.getElementById('shop-checkout-auth-banner');
    const calcBox = document.getElementById('shop-live-calc');
    const submitBtn = document.getElementById('shop-order-submit-btn');
    const upcoming = isUpcomingPkg(pkg);
    const u = state.authenticated ? state.user : null;

    if (guestFields) guestFields.hidden = Boolean(u) || upcoming;

    if (submitBtn) {
      submitBtn.disabled = upcoming;
      const submitSpan = submitBtn.querySelector('span') || submitBtn;
      submitSpan.textContent = upcoming
        ? `Ab ${formatReleaseDateDe(pkg.releasedAt, true)} im Shop bestellbar`
        : 'Verbindlich direkt bestellen';
    }

    if (authBanner) {
      if (u) {
        authBanner.innerHTML = `Angemeldet als <strong>${esc(u.name)}</strong> (<code>${esc(u.email)}</code>) — nach Zahlungseingang steht dein ZIP-Download dauerhaft in deinem Konto bereit.`;
      } else {
        authBanner.innerHTML = `Du bestellst direkt <strong>als Gast ohne Passwort</strong> — oder <button type="button" class="shop-cross-link" id="btn-switch-to-login" style="background:none;border:none;cursor:pointer;">melde dich in deinem Kundenkonto an</button>, um alle gekauften ZIP-Downloads an einem Ort zu verwalten.`;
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
      calcBox.innerHTML = `Paketpreis (Einmalkauf ohne Abo): <strong style="color:var(--gold-bright); font-size:1.04rem;">${fmtEur(pkg.priceCents)} €</strong>`;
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

    const pkgSel = document.getElementById('shop-pkg-select');
    if (pkgSel) pkgSel.addEventListener('change', renderCheckoutModal);

    document.querySelectorAll('[data-shop-auth-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-shop-auth-tab');
        document.querySelectorAll('[data-shop-auth-tab]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        ['login', 'register', 'reset'].forEach((pane) => {
          const el = document.getElementById(`shop-auth-pane-${pane}`);
          if (el) el.hidden = pane !== target;
        });
        setFeedback('shop-auth-feedback', '');
      });
    });

    const reqResetBtn = document.getElementById('shop-btn-req-pw-reset');
    if (reqResetBtn) {
      reqResetBtn.addEventListener('click', async () => {
        setFeedback('shop-auth-feedback', '');
        const email = (document.getElementById('shop-reset-email')?.value || '').trim();
        if (!email) {
          setFeedback('shop-auth-feedback', 'Bitte gib zuerst deine E-Mail-Adresse ein.', true);
          return;
        }
        reqResetBtn.disabled = true;
        try {
          const data = await apiPost('/auth/password-reset/request', { email });
          setFeedback('shop-auth-feedback', data.message || 'Rücksetz-Code angefordert.', false);
        } catch (err) {
          setFeedback('shop-auth-feedback', err.message, true);
        } finally {
          reqResetBtn.disabled = false;
        }
      });
    }

    const resetForm = document.getElementById('shop-reset-form');
    if (resetForm) {
      resetForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setFeedback('shop-auth-feedback', '');
        const email = (document.getElementById('shop-reset-email')?.value || '').trim();
        const code = (document.getElementById('shop-reset-code')?.value || '').trim();
        const newPassword = document.getElementById('shop-reset-pw')?.value || '';
        try {
          const data = await apiPost('/auth/password-reset/confirm', { email, code, newPassword });
          if (data.sessionToken) setStoredToken(data.sessionToken);
          state.authenticated = true;
          state.user = data.user;
          renderAll();
        } catch (err) {
          setFeedback('shop-auth-feedback', err.message, true);
        }
      });
    }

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

    const ordListEl = document.getElementById('shop-vault-orders-list');
    if (ordListEl) {
      ordListEl.addEventListener('click', async (e) => {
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
    }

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

    const orderForm = document.getElementById('shop-order-form');
    if (orderForm) {
      orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setFeedback('shop-checkout-feedback', '');
        const submitBtn = document.getElementById('shop-order-submit-btn');
        const pkgKey = document.getElementById('shop-pkg-select').value;
        const vttSystem = document.getElementById('shop-vtt-select').value;
        const note = (document.getElementById('shop-note-input').value || '').trim();
        const acceptTerms = document.getElementById('shop-accept-terms').checked;

        const pkgMeta = SHOP_PACKAGES[pkgKey] || {};
        if (isUpcomingPkg(pkgMeta)) {
          setFeedback('shop-checkout-feedback', `Dieses Paket ist ab dem ${formatReleaseDateDe(pkgMeta.releasedAt, true)} bestellbar.`, true);
          renderCheckoutModal();
          return;
        }

        const payload = {
          productScope: 'shop',
          checkoutMode: state.authenticated ? 'account' : 'guest',
          packageKey: pkgKey,
          vttSystem,
          acceptTerms,
          description: note,
          website: '',
        };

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
          renderAll();

          const ord = data.order;
          const msg = `<strong>Bestellung ${esc(ord.orderId)} gespeichert</strong> (${esc(ord.packageLabelDe)}) · Betrag: <strong>${fmtEur(ord.payableCents)} €</strong>. Die Zahlungs- &amp; Download-Infos gehen direkt an <code>${esc(ord.email)}</code>.`;
          setFeedback('shop-checkout-feedback', msg, false, true);
        } catch (err) {
          setFeedback('shop-checkout-feedback', err.message, true);
        } finally {
          if (submitBtn) submitBtn.disabled = isUpcomingPkg(pkgMeta);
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
