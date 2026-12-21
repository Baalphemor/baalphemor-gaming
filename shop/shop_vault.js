/* ==========================================================================
   BAALPHEMOR GAMING SHOP — Portal-Tresor, Patreon-OAuth (2/5/8 % Cashback)
   & Direktkauf / Schmiedemünzen-Einlösung auf baalphemor-gaming.de/shop/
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
    },
    SHOP_HOGRUR_5E: {
      key: 'SHOP_HOGRUR_5E',
      label: 'Die Hogrur / The Hogrur — 5E-Quellenheft Dual-PDF DE/EN/FR/ES (8,99 €)',
      priceCents: 899,
    },
    SHOP_HOGRUR_BUNDLE: {
      key: 'SHOP_HOGRUR_BUNDLE',
      label: 'Kombi-Bundle: Hogrur Multi-VTT-Tokens + alle 8 5E-PDFs (18,99 € statt 23,98 €)',
      priceCents: 1899,
    },
    SHOP_ZAUBER_PAKET1: {
      key: 'SHOP_ZAUBER_PAKET1',
      label: 'Klassische Rollenspiel-Zauber — Paket I: Licht, Erkenntnis & Schutz (4,99 €)',
      priceCents: 499,
    },
    SHOP_ANGRIFFE_PAKET1: {
      key: 'SHOP_ANGRIFFE_PAKET1',
      label: 'Klassische Waffen- & Angriffsanimationen — Paket I: Nahkampf, Parade & Fernkampf (4,99 €)',
      priceCents: 499,
    },
    SHOP_MANOEVER_PAKET1: {
      key: 'SHOP_MANOEVER_PAKET1',
      label: 'Kampfmanöver & Spezial-Effekte — Paket I: Wucht, Taktik & Zustände (4,99 €)',
      priceCents: 499,
    },
    SHOP_VTT_FX_BUNDLE1: {
      key: 'SHOP_VTT_FX_BUNDLE1',
      label: '3er-Starter-Bundle: Zauber I + Waffen I + Kampfmanöver I (39 Animationen · 11,99 € statt 14,97 €)',
      priceCents: 1199,
    },
    SHOP_RIESE_3X3: {
      key: 'SHOP_RIESE_3X3',
      label: 'Hünenhafter Nordland- & Barbaren-Riese — Animiertes 3×3-Bossmodell + Handout (6,99 €)',
      priceCents: 699,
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

  function patreonStatusText(p) {
    if (!p || !p.active || !p.tierCents) return 'Kein aktives Patreon ab 4 € verknüpft';
    if (p.tierCents >= 1200) return '12-€-Patreon aktiv: +8 % Münz-Cashback & Rüstkammer';
    if (p.tierCents >= 700) return '7-€-Patreon aktiv: +5 % Münz-Cashback & Rüstkammer';
    if (p.tierCents >= 400) return '4-€-Patreon aktiv: +2 % Münz-Cashback & Rüstkammer';
    return '1-€-Patreon aktiv (Basis-Support · 1 LP/Monat)';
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
        ? `+${p.cashbackPct} % Münz-Cashback aktiv`
        : p.active
          ? 'Aktiv (Basis-Stufe)'
          : 'Nicht verknüpft';
    }

    const kpiOrders = document.getElementById('shop-kpi-orders');
    if (kpiOrders) kpiOrders.textContent = `${(u.orders || []).length}`;

    const armoryBox = document.getElementById('shop-vault-armory-box');
    const armoryList = document.getElementById('shop-vault-armory-list');
    if (armoryBox && armoryList) {
      const items = u.armory || [];
      const lpItems = (u.loyaltyRewards || []).filter((lr) => lr.unlocked || lr.lpReached);
      if (items.length > 0 || lpItems.length > 0) {
        armoryBox.hidden = false;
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
              <div><strong>${esc(it.titleDe)}</strong><span>Freigeschaltet über deine aktive Patreon-Stufe</span></div>
              <a href="${esc(cleanPath)}" download class="btn-secondary btn-sm">Download</a>
            </div>`;
          })
          .join('');
        armoryList.innerHTML = lpHtml + armoryHtml;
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

    if (voucherFieldWrap) voucherFieldWrap.hidden = isCoin;
    if (vttFieldWrap) vttFieldWrap.hidden = isCoin;

    const u = state.authenticated ? state.user : null;
    const p = (u && u.patreon) || {};

    if (guestFields) guestFields.hidden = Boolean(u);

    if (authBanner) {
      if (u) {
        authBanner.innerHTML = `Angemeldet als <strong>${esc(u.name)}</strong> (<code>${esc(u.email)}</code>) · Tresor: <strong>${u.coinBalance || 0} Schmiedemünzen (${u.coinEurFormatted || '0,00'} €)</strong><br><span style="color:var(--text-muted); font-size:0.81rem;">${esc(patreonStatusText(p))}${!p.active ? ` · <a href="${esc(getPatreonStartUrl())}">Mit Patreon verknüpfen</a>` : ''}</span>`;
      } else {
        authBanner.innerHTML = `Du bestellst direkt <strong>als Gast ohne Passwort</strong> — oder <button type="button" class="shop-cross-link" id="btn-switch-to-login" style="background:none;border:none;cursor:pointer;">melde dich im Tresor / mit Patreon an</button>, um vorhandene Schmiedemünzen einzulösen und <strong>+2 % / +5 % / +8 % Münz-Cashback</strong> zu sammeln.`;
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
      if (!isCoin && u && u.coinBalance > 0) {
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
    const cashbackPct = u && p.active ? (Number(p.cashbackPct) || 0) : 0;
    const cashbackCoins = payable > 0 && cashbackPct > 0 ? Math.round((payable * cashbackPct) / 100) : 0;

    if (calcBox) {
      const parts = [`Paketpreis: <strong>${fmtEur(gross)} €</strong>`];
      if (voucherCoins > 0) parts.push(`Gutschein: <strong>-${fmtEur(voucherCoins)} €</strong> (${voucherCoins} M.)`);
      if (acctCoins > 0) parts.push(`Tresor-Münzen: <strong>-${fmtEur(acctCoins)} €</strong> (${acctCoins} M.)`);
      parts.push(`Zu zahlen: <strong style="color:var(--gold-bright); font-size:1.02rem;">${fmtEur(payable)} €</strong>`);
      let html = parts.join(' &rarr; ');
      if (cashbackCoins > 0) {
        html += `<br><span style="color:var(--emerald); font-size:0.83rem;">Patreon-Vorteil (+${cashbackPct} %): Nach Zahlung werden deinem Tresor automatisch <strong>+${cashbackCoins} Schmiedemünzen</strong> gutgeschrieben.</span>`;
      } else if (payable === 0) {
        html += `<br><span style="color:var(--emerald); font-size:0.83rem;">100 % durch deine Schmiedemünzen gedeckt — keine Zuzahlung nötig.</span>`;
      }
      calcBox.innerHTML = html;
    }
  }

  function renderAll() {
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
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    fetchSession();
    const params = new URLSearchParams(window.location.search);
    const buyParam = params.get('buy');
    if (buyParam && SHOP_PACKAGES[buyParam]) {
      openShopCheckout(buyParam);
    }
  });
})();
