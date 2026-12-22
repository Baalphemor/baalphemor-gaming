/* ==========================================================================
   BAALPHEMOR GAMING — Kunden-Login, Patreon-OAuth, Gast-Bestellung & Münz-Tresor
   Synchronisiert mit DE / EN Sprachumschalter & /api/gaming-vault/* Backend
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

  const T = {
    de: {
      loginBtnOut: 'Kunden-Login',
      loginBtnIn: (coins) => `Mein Tresor (${coins} M.)`,
      guestHint: 'Du bestellst aktuell <strong>als Gast ohne Login</strong> — kein Passwort nötig. Für <strong>+2 % / +5 % / +8 % Münz-Cashback (ab 4-€-Patreon)</strong> oder Münzguthaben kannst du dich jederzeit anmelden.',
      loggedAsGuestOverride: (email) => `Du bist als <strong>${email}</strong> angemeldet, hast für diese Anfrage aber bewusst <strong>„Als Gast bestellen“</strong> gewählt.`,
      loggedStatus: (u) => `Angemeldet als <strong>${u.name}</strong> (<code>${u.email}</code>) · Tresor: <strong>${u.coinBalance} Schmiedemünzen (${u.coinEurFormatted} €)</strong>`,
      patreon12Active: '12-€-Patreon aktiv: 60-Tage-Schmiedepass, +8 % Cashback (+16 % auf Releases der letzten 60 Tage) & Rüstkammer',
      patreon7Active: '7-€-Patreon aktiv: 30-Tage-Schmiedepass, +5 % Cashback (+10 % auf Releases der letzten 30 Tage) & Rüstkammer',
      patreon4Active: '4-€-Patreon aktiv: 7-Tage-Schmiedepass, +2 % Cashback (+4 % auf Releases der letzten 7 Tage) & Rüstkammer',
      patreonNone: 'Kein Patreon ab 4 € verknüpft',
      codeValidVoucher: (coins, eur) => `Schmiedemünzen-Gutschein gültig: ${coins} Münzen (${eur} €) werden beim Absenden direkt verrechnet.`,
      codeValidPromo: '10 % Einführungs- & Weihnachtsrabatt (bis einschl. 20.12.2026) auf deinen Schmiedebrief aktiv.',
      codeOnlyOnGiftScroll: 'Hinweis: Der 10-%-Einführungs- & Weihnachtsvorteil (SCHMIEDE10, bis 20.12.2026) gilt für den Geschenk-Schmiedebrief.',
      codeNotOnCoinBuy: 'Hinweis: Beim Kauf eines Schmiedebriefs können keine weiteren Münz-Codes eingelöst werden.',
      liveCalcTitle: (gross, payable, cashback, coinsOut, bonusPct) => {
        if (coinsOut > 0) {
          const creditEur = (coinsOut / 100).toFixed(2).replace('.', ',');
          const bTxt = bonusPct > 0 ? ` <span style="color:#8bf0be;">(inkl. +${bonusPct} % Bonus = ${creditEur} € Warenwert)</span>` : ` (${creditEur} € Gegenwert)`;
          return `Schmiedemünzen / Schmiedebrief: <strong>${coinsOut.toLocaleString('de-DE')} Schmiedemünzen</strong>${bTxt} &rarr; <strong>Zu zahlen: ${payable} €</strong>`;
        }
        let s = `Kalkulation: Paketpreis ${gross} € &rarr; <strong>Zu zahlen: ${payable} €</strong>`;
        if (cashback > 0) s += ` · <span style="color:#8bf0be;">+ ${cashback} Schmiedemünzen Cashback (Patreon-Vorteil)</span>`;
        return s;
      },
      orderSuccessHead: (id, mode) => `Bestellung / Anfrage gespeichert (${id} · ${mode === 'guest' ? 'Als Gast' : 'Kundenkonto'})`,
      noOrdersYet: 'Noch keine Bestellungen oder Anfragen in diesem Konto gespeichert.',
      emailUnverifiedNote: 'E-Mail noch unbestätigt — bestätige den 6-stelligen Code, um frühere Gast-Bestellungen automatisch zuzuordnen.',
    },
    en: {
      loginBtnOut: 'Account Login',
      loginBtnIn: (coins) => `My Vault (${coins} C.)`,
      guestHint: 'You are currently ordering <strong>as a Guest without login</strong> — no password needed. Log in anytime for <strong>+2 % / +5 % / +8 % Coin Cashback (from 4 € Patreon)</strong> or to apply Forge Coins.',
      loggedAsGuestOverride: (email) => `Signed in as <strong>${email}</strong>, currently switched to <strong>Guest Checkout</strong> for this request.`,
      loggedStatus: (u) => `Signed in as <strong>${u.name}</strong> (<code>${u.email}</code>) · Vault: <strong>${u.coinBalance} Forge Coins (${u.coinEurFormatted} €)</strong>`,
      patreon12Active: '12 € Patreon active: 60-day Forge Pass, +8 % Cashback (+16 % on releases of last 60 days) & Armory',
      patreon7Active: '7 € Patreon active: 30-day Forge Pass, +5 % Cashback (+10 % on releases of last 30 days) & Armory',
      patreon4Active: '4 € Patreon active: 7-day Forge Pass, +2 % Cashback (+4 % on releases of last 7 days) & Armory',
      patreonNone: 'No 4 €+ Patreon linked',
      codeValidVoucher: (coins, eur) => `Valid Forge Coin Voucher: ${coins} Coins (${eur} €) will be deducted upon submission.`,
      codeValidPromo: '10 % launch & Christmas discount (valid through Dec 20, 2026) active on your Forge Scroll.',
      codeOnlyOnGiftScroll: 'Note: The 10 % launch & Christmas discount (SCHMIEDE10, through Dec 20, 2026) applies to Gift Forge Scrolls.',
      codeNotOnCoinBuy: 'Note: Coin vouchers cannot be redeemed when buying a Forge Scroll.',
      liveCalcTitle: (gross, payable, cashback, coinsOut, bonusPct) => {
        if (coinsOut > 0) {
          const creditEur = (coinsOut / 100).toFixed(2);
          const bTxt = bonusPct > 0 ? ` <span style="color:#8bf0be;">(incl. +${bonusPct} % Bonus = ${creditEur} € credit)</span>` : ` (${creditEur} € credit)`;
          return `Forge Coins / Forge Scroll: <strong>${coinsOut.toLocaleString('en-US')} Forge Coins</strong>${bTxt} &rarr; <strong>Payable: ${payable} €</strong>`;
        }
        let s = `Estimate: Package ${gross} € &rarr; <strong>Payable: ${payable} €</strong>`;
        if (cashback > 0) s += ` · <span style="color:#8bf0be;">+ ${cashback} Forge Coins Cashback (Patreon Perk)</span>`;
        return s;
      },
      orderSuccessHead: (id, mode) => `Order / Inquiry Saved (${id} · ${mode === 'guest' ? 'Guest' : 'Account'})`,
      noOrdersYet: 'No orders or inquiries stored in this account yet.',
      emailUnverifiedNote: 'E-mail not verified yet — enter the 6-digit code to link any prior guest orders.',
    },
  };

  let state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'de',
    authenticated: false,
    user: null,
    catalog: {},
    checkoutMode: 'guest', // 'guest' | 'account'
    checkedVoucher: null,  // { code, coins, eurValue }
    lastDevVerifyCode: null,
  };

  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));

  const fmtEur = (cents) => (cents / 100).toFixed(2).replace('.', state.lang === 'en' ? '.' : ',');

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
      const err = new Error(data.error || `HTTP ${resp.status}`);
      err.status = resp.status;
      throw err;
    }
    return data;
  }

  async function consumeOAuthTicketIfPresent() {
    const u = new URL(window.location.href);
    const ticket = u.searchParams.get('vault_ticket');
    if (!ticket) return;
    u.searchParams.delete('vault_ticket');
    window.history.replaceState({}, '', u.pathname + u.search + u.hash);
    try {
      const data = await apiPost('/auth/exchange-ticket', { ticket });
      if (data.sessionToken) setStoredToken(data.sessionToken);
    } catch (_) {}
  }

  async function fetchSession() {
    try {
      await consumeOAuthTicketIfPresent();
      const headers = {};
      const tok = getStoredToken();
      if (tok) headers.Authorization = 'Bearer ' + tok;
      const resp = await fetch(API_BASE + '/me', {
        credentials: isLiveDomain ? 'omit' : 'same-origin',
        headers,
      });
      if (!resp.ok) return;
      const data = await resp.json();
      state.authenticated = Boolean(data.authenticated && data.user);
      state.user = data.user || null;
      state.catalog = data.catalog || {};
      if (!state.authenticated && tok) {
        setStoredToken('');
      }
      if (state.authenticated) {
        state.checkoutMode = 'account';
      } else {
        state.checkoutMode = 'guest';
      }
      renderAll();
    } catch (_) {
      renderAll();
    }
  }

  function getSelectedPackageKey() {
    const sel = document.getElementById('inq-tariff');
    if (!sel) return 'L_COMM';
    const opt = sel.options[sel.selectedIndex];
    return (opt && opt.getAttribute('data-pkg-key')) || 'L_COMM';
  }

  function setFeedback(elId, msg, isError) {
    const el = document.getElementById(elId);
    if (!el) return;
    if (!msg) {
      el.hidden = true;
      el.textContent = '';
      return;
    }
    el.hidden = false;
    el.className = 'vault-feedback ' + (isError ? 'is-error' : 'is-ok');
    el.textContent = msg;
  }

  function openVaultModal(initialTab) {
    const modal = document.getElementById('modal-vault');
    if (!modal) return;
    if (initialTab && !state.authenticated) {
      switchAuthTab(initialTab);
    }
    renderVaultModal();
    modal.classList.add('is-open');
  }

  function switchAuthTab(tabId) {
    document.querySelectorAll('[data-vault-tab]').forEach((btn) => {
      const active = btn.getAttribute('data-vault-tab') === tabId;
      btn.classList.toggle('is-active', active);
    });
    ['login', 'register', 'reset'].forEach((id) => {
      const pane = document.getElementById(`vault-pane-${id}`);
      if (pane) pane.hidden = id !== tabId;
    });
  }

  const GIFT_PROMO_DEADLINE_MS = new Date('2026-12-20T23:59:59+01:00').getTime();

  function clampCustomGiftEur(val) {
    const n = Math.round(Number(val) || 50);
    return Math.max(10, Math.min(500, n));
  }

  function calcCoinsForEur(eur) {
    const baseCoins = eur * 100;
    const bonusPct = eur >= 100 ? 12 : eur >= 50 ? 10 : eur >= 25 ? 5 : 0;
    const bonusCoins = eur * bonusPct;
    return { baseCoins, bonusPct, bonusCoins, totalCoins: baseCoins + bonusCoins };
  }

  function syncTopGiftStripUI() {
    const topInp = document.getElementById('gift-eur-input');
    const formInp = document.getElementById('inq-gift-eur');
    const pill = document.getElementById('gift-coins-live-pill');
    const tplBtn = document.getElementById('coin-voucher-tpl-btn');
    const promoInline = document.getElementById('gift-promo-inline');
    if (!topInp) return;

    const eur = clampCustomGiftEur(topInp.value);
    const calc = calcCoinsForEur(eur);
    const coins = calc.totalCoins;
    const payableCents = eur * 100;

    if (promoInline) promoInline.hidden = true;
    if (pill) {
      const cStr = coins.toLocaleString(state.lang === 'en' ? 'en-US' : 'de-DE');
      const pStr = fmtEur(payableCents);
      const bTag = calc.bonusPct > 0 ? ` (+${calc.bonusPct} %)` : '';
      pill.textContent = state.lang === 'en'
        ? `${cStr} Coins${bTag} · ${pStr} €`
        : `${cStr} Münzen${bTag} · ${pStr} €`;
    }
    if (tplBtn) {
      tplBtn.setAttribute('href', `./schmiedebrief_gutschein_vorlage.html?eur=${eur}`);
    }
    document.querySelectorAll('[data-quick-gift-eur]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-quick-gift-eur')) === eur);
    });
    if (formInp && document.activeElement !== formInp) {
      formInp.value = String(eur);
    }
  }

  function isCoinOrGiftPkg(pkgKey) {
    return pkgKey === 'GIFT_CUSTOM' || pkgKey.startsWith('COIN_') || pkgKey.endsWith('_GIFT');
  }
  function getSelectedCategoryKey() {
    const sel = document.getElementById('inq-category');
    if (!sel) return '';
    const opt = sel.options[sel.selectedIndex];
    return (opt && opt.getAttribute('data-cat-key')) || '';
  }

  function syncUseCoinsVisibility() {
    const useCoinsWrap = document.getElementById('use-coins-row');
    const useCoinsSpan = document.getElementById('use-coins-label');
    if (!useCoinsWrap || !useCoinsSpan) return;
    const isAcctMode = state.authenticated && state.checkoutMode === 'account';
    const pkgKey = getSelectedPackageKey();
    if (isAcctMode && state.user && state.user.coinBalance > 0 && !isCoinOrGiftPkg(pkgKey)) {
      useCoinsWrap.hidden = false;
      useCoinsSpan.textContent =
        state.lang === 'en'
          ? `Apply my available Forge Coin balance (${state.user.coinBalance} Coins = ${state.user.coinEurFormatted} €) to this order`
          : `Vorhandenes Schmiedemünzen-Guthaben (${state.user.coinBalance} Münzen = ${state.user.coinEurFormatted} €) direkt auf diese Bestellung anrechnen`;
    } else {
      useCoinsWrap.hidden = true;
    }
  }

  function updateFormForCoinVoucherSelection() {
    const pkgKey = getSelectedPackageKey();
    const catKey = getSelectedCategoryKey();
    const isCustomGift = pkgKey === 'GIFT_CUSTOM';
    const isCoin = isCustomGift || pkgKey.startsWith('COIN_');
    const isGift = isCustomGift || pkgKey.endsWith('_GIFT');
    const isVoicelineCustom = pkgKey === 'VOICELINE_AUDIO_CUSTOM' || (!isCoin && !isGift && catKey === 'story_audio_video');
    const vttGroup = document.getElementById('group-inq-vtt');
    const giftEurGroup = document.getElementById('group-inq-gift-eur');
    const descArea = document.getElementById('inq-desc');
    const descLbl = document.querySelector('label[for="inq-desc"]');
    const briefHint = document.getElementById('inq-voiceline-brief-hint');
    const codeInp = document.getElementById('inq-code');

    if (giftEurGroup) {
      giftEurGroup.hidden = !isCustomGift;
    }

    if (briefHint) {
      briefHint.hidden = !isVoicelineCustom;
      if (isVoicelineCustom) {
        briefHint.innerHTML =
          state.lang === 'en'
            ? '<strong>Please outline briefly for my pre-consultation review:</strong><br>- <strong>Figure / Scene:</strong> Who or what is shown (existing art/token or new breathing idle token / 2.5D scene)?<br>- <strong>Voice &amp; Lines:</strong> Who speaks what (approximate lines, voice tone, any special fantasy proper nouns)?<br>- <strong>Effects &amp; Audio:</strong> Which effects should trigger (speech bubble, torchlight/spell effect, background ambience)?'
            : '<strong>Bitte kurz für meine Vorab-Bewertung vor dem ersten Gespräch angeben:</strong><br>- <strong>Figur / Szene:</strong> Wer oder was soll enthalten sein (eigenes Bild vorhanden oder neues, atmendes Token / 2.5D-Szene)?<br>- <strong>Stimme &amp; Text:</strong> Wer soll was sprechen (gewünschte Sätze/Anzahl, Stimmklang, besondere Eigennamen)?<br>- <strong>Effekte &amp; Sound:</strong> Welche Effekte sollen drin sein (Sprechblase, Licht-/Zaubereffekt wie Fackelschein, Hintergrund-Atmo)?';
      }
    }

    if (isGift && Date.now() <= GIFT_PROMO_DEADLINE_MS && codeInp && !codeInp.value.trim()) {
      codeInp.value = 'SCHMIEDE10';
    } else if (!isGift && codeInp && codeInp.value.trim().toUpperCase() === 'SCHMIEDE10') {
      codeInp.value = '';
    }

    if (vttGroup) {
      vttGroup.style.opacity = isCoin ? '0.45' : '1';
    }
    if (descArea) {
      descArea.required = !(isCoin || isGift);
      if (isVoicelineCustom) {
        descArea.minLength = 25;
      } else {
        descArea.removeAttribute('minlength');
      }
      if (isCoin) {
        descArea.placeholder =
          state.lang === 'en'
            ? 'Optional: Recipient name or short gift note for the Forge Coin Voucher...'
            : 'Optional: Name des Beschenkten oder kurzer Hinweis zum Schmiedemünzen-Gutschein...';
      } else if (isGift) {
        descArea.placeholder =
          state.lang === 'en'
            ? 'Optional: Occasion (e.g. Christmas or Birthday) & Game Master name — the recipient picks the exact scene motif upon redemption...'
            : 'Optional: Anlass (z. B. Weihnachten oder Geburtstag) und Name eures Spielleiters — das genaue Motiv stimmt der Beschenkte bei Einlösung selbst ab...';
      } else if (isVoicelineCustom) {
        descArea.placeholder =
          state.lang === 'en'
            ? '1. Figure/Scene: e.g. new breathing mage token (or existing character art)\n2. Spoken Lines & Voice: e.g. 3 lines ("Let there be light!", ...) in a calm voice + lore names ...\n3. Desired Effects: e.g. speech bubble + golden torchlight spell & crackling fire for Foundry VTT'
            : '1. Figur/Szene: z. B. neues atmendes Magistra-Token (oder eigenes Bild vorhanden)\n2. Gesprochener Text & Stimme: z. B. 3 Sprüche („Es werde Licht!“, ...) mit ruhiger Stimme + Eigennamen ...\n3. Gewünschte Effekte: z. B. Sprechblase + goldener Fackelschein-Lichtzauber & Feuerknistern für Foundry VTT';
      } else {
        descArea.placeholder =
          state.lang === 'en'
            ? 'Example: For our campaign finale in February I need a rainy river ford with watchfire, destructible bridge, and a cannoneer boss for Foundry VTT...'
            : 'Beispiel: Für unser Kampagnen-Finale im Februar brauche ich eine verregnete Fluss-Furt mit Wachfeuer, umstürzbarem Holzsteg und einem Kanonier-Boss für Foundry VTT...';
      }
    }
    if (descLbl) {
      if (isCoin || isGift) {
        descLbl.textContent =
          state.lang === 'en'
            ? '6. Optional: Recipient Name & Occasion (Christmas / Birthday — No Scene Brief Needed)'
            : '6. Optional: Name des Beschenkten & Anlass (Weihnachten / Geburtstag — kein Motiv nötig)';
      } else if (isVoicelineCustom) {
        descLbl.textContent =
          state.lang === 'en'
            ? '6. Pre-Consultation Description (Who/What, Spoken Lines & Desired Effects) *'
            : '6. Vorab-Beschreibung für das erste Gespräch (Wer/Was, gesprochene Texte & gewünschte Effekte) *';
      } else {
        descLbl.textContent =
          state.lang === 'en'
            ? '6. Describe Your Idea Briefly (3–5 Sentences) *'
            : '6. Beschreibe kurz deine Idee (3–5 Sätze) *';
      }
    }
    syncUseCoinsVisibility();
    renderLiveCalculation();
  }

  function renderLiveCalculation() {
    const box = document.getElementById('live-price-preview');
    if (!box) return;
    const pkgKey = getSelectedPackageKey();
    const isCustomGift = pkgKey === 'GIFT_CUSTOM';
    const customEur = isCustomGift ? clampCustomGiftEur(document.getElementById('inq-gift-eur')?.value || 50) : 0;
    const customCalc = isCustomGift ? calcCoinsForEur(customEur) : null;
    const pkg = isCustomGift
      ? { key: 'GIFT_CUSTOM', priceCents: customCalc.baseCoins, coinsGranted: customCalc.totalCoins, bonusPct: customCalc.bonusPct, isCoinVoucher: true, isGiftScroll: true }
      : state.catalog[pkgKey];

    if (!pkg || pkg.priceCents === null) {
      box.hidden = true;
      return;
    }

    const t = T[state.lang];
    const codeVal = (document.getElementById('inq-code')?.value || '').trim().toUpperCase();
    const useCoinsChk = document.getElementById('chk-use-account-coins');
    const useAccountCoins = Boolean(
      state.authenticated &&
      state.checkoutMode === 'account' &&
      useCoinsChk &&
      useCoinsChk.checked
    );

    const gross = pkg.priceCents;
    let promoOff = 0;
    let voucherOff = 0;
    let coinsOff = 0;
    const isGift = Boolean(pkg.isGiftScroll || pkgKey.endsWith('_GIFT') || isCustomGift);
    const promoActive = Date.now() <= GIFT_PROMO_DEADLINE_MS;

    if (isGift && promoActive && (!codeVal || codeVal === 'SCHMIEDE10')) {
      promoOff = Math.round(gross * 0.10);
    }

    if (!pkg.isCoinVoucher) {
      if (state.checkedVoucher && state.checkedVoucher.code === codeVal) {
        voucherOff = Math.min(gross, state.checkedVoucher.coins);
      }
      const rem = Math.max(0, gross - promoOff - voucherOff);
      if (useAccountCoins && state.user && state.user.coinBalance > 0) {
        coinsOff = Math.min(rem, state.user.coinBalance);
      }
    }

    const payable = Math.max(0, gross - promoOff - voucherOff - coinsOff);
    let cashback = 0;
    if (
      !pkg.isCoinVoucher &&
      payable > 0 &&
      state.authenticated &&
      state.checkoutMode === 'account' &&
      state.user?.patreon?.cashbackPct > 0
    ) {
      cashback = Math.round((payable * state.user.patreon.cashbackPct) / 100);
    }

    const hasAdjustment = promoOff > 0 || voucherOff > 0 || coinsOff > 0 || cashback > 0 || pkg.isCoinVoucher;
    if (!hasAdjustment) {
      box.hidden = true;
      return;
    }

    box.hidden = false;
    const pkgBonusPct = pkg.bonusPct != null ? pkg.bonusPct : (pkg.isCoinVoucher && pkg.priceCents >= 10000 ? 12 : pkg.isCoinVoucher && pkg.priceCents >= 5000 ? 10 : pkg.isCoinVoucher && pkg.priceCents >= 2500 ? 5 : 0);
    box.innerHTML = t.liveCalcTitle(fmtEur(gross), fmtEur(payable), cashback, pkg.isCoinVoucher ? (pkg.coinsGranted || gross) : 0, pkgBonusPct);
  }

  function renderOrderAuthBar() {
    const t = T[state.lang];
    const btnGuest = document.getElementById('mode-btn-guest');
    const btnAcct = document.getElementById('mode-btn-account');
    const formPatBtn = document.getElementById('form-patreon-btn');
    const statusLine = document.getElementById('order-auth-status-line');
    const useCoinsWrap = document.getElementById('use-coins-row');
    const useCoinsSpan = document.getElementById('use-coins-label');
    const nameInput = document.getElementById('inq-name');
    const emailInput = document.getElementById('inq-email');

    const isAcctMode = state.authenticated && state.checkoutMode === 'account';
    if (formPatBtn) formPatBtn.hidden = state.authenticated;

    if (btnGuest && btnAcct) {
      btnGuest.classList.toggle('is-active', !isAcctMode);
      btnAcct.classList.toggle('is-active', isAcctMode);
    }

    if (statusLine) {
      if (!state.authenticated) {
        statusLine.innerHTML = `<span>${t.guestHint}</span>`;
      } else if (!isAcctMode) {
        statusLine.innerHTML = `<span>${t.loggedAsGuestOverride(esc(state.user.email))}</span>`;
      } else {
        const pat = state.user.patreon || {};
        const patBadge =
          pat.tierCents >= 1200
            ? `<span class="patreon-tier-pill">${esc(t.patreon12Active)}</span>`
            : pat.tierCents >= 700
            ? `<span class="patreon-tier-pill">${esc(t.patreon7Active)}</span>`
            : pat.tierCents >= 400
            ? `<span class="patreon-tier-pill">${esc(t.patreon4Active)}</span>`
            : `<a href="${API_BASE}/patreon/start?returnTo=${encodeURIComponent(window.location.pathname + '#wunschliste')}" class="btn-patreon-inline">${state.lang === 'en' ? 'Link Patreon (4 €+ Perk)' : 'Patreon verknüpfen (ab 4-€-Vorteil)'}</a>`;
        statusLine.innerHTML = `<span>${t.loggedStatus({
          name: esc(state.user.name),
          email: esc(state.user.email),
          coinBalance: state.user.coinBalance,
          coinEurFormatted: esc(state.user.coinEurFormatted),
        })}</span>${patBadge}`;
      }
    }

    if (isAcctMode && state.user) {
      if (nameInput && !nameInput.value) nameInput.value = state.user.name;
      if (emailInput) {
        emailInput.value = state.user.email;
        emailInput.readOnly = true;
      }
    } else if (emailInput) {
      emailInput.readOnly = false;
    }

    syncUseCoinsVisibility();

    renderLiveCalculation();
  }

  function renderHeaderButton() {
    const t = T[state.lang];
    const btn = document.getElementById('header-vault-btn');
    const lbl = document.getElementById('header-vault-label');
    if (!btn || !lbl) return;
    if (state.authenticated && state.user) {
      btn.classList.add('is-logged-in');
      lbl.textContent = t.loginBtnIn(state.user.coinBalance);
    } else {
      btn.classList.remove('is-logged-in');
      lbl.textContent = t.loginBtnOut;
    }
  }

  function renderVaultModal() {
    const authWrap = document.getElementById('vault-guest-view');
    const dashWrap = document.getElementById('vault-user-view');
    if (!authWrap || !dashWrap) return;

    const patreonLinks = document.querySelectorAll('.js-patreon-oauth-link');
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete('vault_ticket');
    const returnUrl = isLiveDomain
      ? cleanUrl.origin + cleanUrl.pathname + cleanUrl.search + '#wunschliste'
      : window.location.pathname + cleanUrl.search + '#wunschliste';
    patreonLinks.forEach((a) => {
      a.setAttribute('href', `${API_BASE}/patreon/start?returnTo=${encodeURIComponent(returnUrl)}`);
    });

    if (!state.authenticated || !state.user) {
      authWrap.hidden = false;
      dashWrap.hidden = true;
      return;
    }

    authWrap.hidden = true;
    dashWrap.hidden = false;

    const u = state.user;
    const t = T[state.lang];

    const userHead = document.getElementById('vault-dash-user');
    if (userHead) userHead.textContent = `${u.name} (${u.email})`;

    const kpiCoins = document.getElementById('vault-kpi-coins');
    const kpiCoinsSub = document.getElementById('vault-kpi-coins-sub');
    if (kpiCoins) kpiCoins.textContent = `${u.coinBalance} ${state.lang === 'en' ? 'Coins' : 'Münzen'}`;
    if (kpiCoinsSub) {
      const eurStr = fmtEur(u.coinBalance);
      kpiCoinsSub.textContent = state.lang === 'en'
        ? `= ${eurStr} € (100 C. = 1.00 €)`
        : `= ${eurStr} € (100 M. = 1,00 €)`;
    }

    const kpiPat = document.getElementById('vault-kpi-patreon');
    const kpiPatSub = document.getElementById('vault-kpi-patreon-sub');
    if (kpiPat && kpiPatSub) {
      if (u.patreon?.tierCents >= 1200) {
        kpiPat.textContent = state.lang === 'en' ? '12 € Tier · 60-Day Pass' : '12-€-Tier · 60-Tage-Pass';
        kpiPatSub.textContent = state.lang === 'en' ? '+8 % (+16 % New) Cashback · 280px & Armory' : '+8 % (+16 % Neu) Cashback · 280px & Rüstkammer';
      } else if (u.patreon?.tierCents >= 700) {
        kpiPat.textContent = state.lang === 'en' ? '7 € Tier · 30-Day Pass' : '7-€-Tier · 30-Tage-Pass';
        kpiPatSub.textContent = state.lang === 'en' ? '+5 % (+10 % New) Coin Cashback & Armory' : '+5 % (+10 % Neu) Münz-Cashback & Rüstkammer';
      } else if (u.patreon?.tierCents >= 400) {
        kpiPat.textContent = state.lang === 'en' ? '4 € Tier · 7-Day Pass' : '4-€-Tier · 7-Tage-Pass';
        kpiPatSub.textContent = state.lang === 'en' ? '+2 % (+4 % New) Coin Cashback & Armory' : '+2 % (+4 % Neu) Münz-Cashback & Rüstkammer';
      } else if (u.patreon?.active) {
        kpiPat.textContent = state.lang === 'en' ? '1 € Base Tier Active' : '1-€-Basisstufe aktiv';
        kpiPatSub.textContent = state.lang === 'en' ? '1 LP/month & unlocked LP rewards active' : '1 LP/Monat & erreichte LP-Modelle aktiv';
      } else {
        kpiPat.textContent = state.lang === 'en' ? 'Not Linked' : 'Nicht verknüpft';
        kpiPatSub.textContent = state.lang === 'en' ? 'Link Patreon for 4 €+ Forge Pass & Cashback' : 'Mit Patreon verbinden (Schmiedepass & Cashback ab 4 €)';
      }
    }

    const kpiOrders = document.getElementById('vault-kpi-orders');
    if (kpiOrders) {
      kpiOrders.textContent = `${u.orders.length} ${
        state.lang === 'en'
          ? (u.orders.length === 1 ? 'Order' : 'Orders')
          : (u.orders.length === 1 ? 'Bestellung' : 'Bestellungen')
      }`;
    }

    // E-Mail-Verifizierungs-Box nur anzeigen, wenn ein Code aktiv versendet wurde (kein verwirrender Code-Zwang nach Selbst-Registrierung!)
    const verifyBox = document.getElementById('vault-verify-email-box');
    const devHint = document.getElementById('vault-dev-verify-hint');
    if (verifyBox) {
      verifyBox.hidden = Boolean(u.emailVerified || !state.lastDevVerifyCode);
      if (!verifyBox.hidden && devHint) {
        devHint.textContent = state.lastDevVerifyCode
          ? (state.lang === 'en' ? `(Local preview code: ${state.lastDevVerifyCode})` : `(Lokaler Vorschau-Code: ${state.lastDevVerifyCode})`)
          : '';
      }
    }

    // Patreon-Boni im Tresor: Stichtags-Schmiedepass, LP-Treuemodelle & Dauerhafte Rüstkammer
    const armoryBox = document.getElementById('vault-armory-box');
    const armoryList = document.getElementById('vault-armory-list');
    if (armoryBox && armoryList) {
      const armItems = u.armory || [];
      const passItems = u.schmiedepassItems || [];
      const lpItems = (u.loyaltyRewards || []).filter((lr) => lr.unlocked);
      if (armItems.length > 0 || passItems.length > 0 || lpItems.length > 0) {
        armoryBox.hidden = false;
        const isEn = state.lang === 'en';
        const dblPct = u.patreon?.doubleCashbackPct || ((Number(u.patreon?.cashbackPct) || 0) * 2);
        const passHtml = passItems
          .map((sp) => {
            const title = isEn ? sp.labelEn : sp.labelDe;
            if (sp.upcomingRelease) {
              const relText = isEn ? (sp.releaseDateEn || sp.releaseDateDe || 'soon') : (sp.releaseDateDe || 'Release');
              const relBadge = isEn ? (sp.releaseDateEn || sp.releaseDateShortDe || 'soon') : (sp.releaseDateShortDe || sp.releaseDateDe || 'bald');
              const sub = sp.patreonReadyForRelease
                ? (isEn
                    ? `Coming soon (${relText}) — your ${sp.passWindowDays}d Forge Pass is ready (0.00 € at release)`
                    : `Bald im Shop · ab ${relText} — dein ${sp.passWindowDays}-Tage-Schmiedepass steht bereit (ab Start 0,00 €)`)
                : (isEn
                    ? `Coming soon (${relText}) — 0.00 € in Forge Pass for active 4 €+ Patrons at release`
                    : `Bald im Shop · ab ${relText} — 0,00 € im Schmiedepass für zum Stichtag aktive Patreons (ab 4 €)`);
              return `<div class="vault-order-row">
                <div><strong>${esc(title)}</strong><div style="font-size:0.78rem; color:var(--gold-bright);">${esc(sub)}</div></div>
                <span style="font-size:0.78rem; color:var(--gold-bright); white-space:nowrap;">${isEn ? 'From ' : 'Ab '}${esc(relBadge)}</span>
              </div>`;
            }
            if (sp.unlockedFree) {
              const sub = sp.claimedPermanently
                ? (isEn ? 'Forge Pass — permanently unlocked in your Vault' : 'Schmiedepass — dauerhaft in deinem Tresor freigeschaltet')
                : (isEn
                    ? `Forge Pass active (0.00 € · ${sp.daysRemaining || 1}d left · no cashback)`
                    : `Schmiedepass aktiv (0,00 € · noch ${sp.daysRemaining || 1} T. · kein Cashback)`);
              return `<div class="vault-order-row">
                <div><strong>${esc(title)}</strong><div style="font-size:0.78rem; color:#8bf0be;">${esc(sub)}</div></div>
                <button type="button" class="btn btn-gold btn-sm" data-vault-download="${esc(sp.key)}">${isEn ? 'Download ZIP (0 €)' : 'ZIP laden (0 €)'}</button>
              </div>`;
            }
            const winDays = u.patreon?.passWindowDays || 7;
            const sub = isEn
              ? `Missed release cutoff — +${dblPct} % Double Cashback (${winDays}-day Shop perk)`
              : `Release knapp verpasst — +${dblPct} % doppeltes Cashback (${winDays}-Tage-Vorteil im Shop)`;
            return `<div class="vault-order-row">
              <div><strong>${esc(title)}</strong><div style="font-size:0.78rem; color:var(--text-muted);">${esc(sub)}</div></div>
              <a href="../shop/?buy=${esc(sp.key)}" class="btn btn-iron btn-sm">+${dblPct} % Shop</a>
            </div>`;
          })
          .join('');
        const lpHtml = lpItems
          .map(
            (lr) => `<div class="vault-order-row">
              <div><strong>${esc(isEn ? (lr.titleEn || lr.titleDe) : lr.titleDe)}</strong><div style="font-size:0.78rem; color:var(--text-muted);">${isEn ? 'Patreon LP Milestone (active)' : 'Patreon-LP-Treuemodell (aktiv)'}</div></div>
              <button type="button" class="btn btn-gold btn-sm" data-vault-download="${esc(lr.key)}">${isEn ? 'Download ZIP' : 'ZIP laden'}</button>
            </div>`
          )
          .join('');
        const armHtml = armItems
          .map(
            (item) => `<div class="vault-order-row">
              <span><strong>${esc(isEn ? item.titleEn : item.titleDe)}</strong></span>
              <a href="${esc(item.downloadPath)}" download class="btn btn-gold btn-sm">Download</a>
            </div>`
          )
          .join('');
        armoryList.innerHTML = passHtml + lpHtml + armHtml;
      } else {
        armoryBox.hidden = true;
      }
    }

    // Bestell- & Gutschein-Historie
    const ordersList = document.getElementById('vault-orders-list');
    if (ordersList) {
      if (!u.orders || u.orders.length === 0) {
        ordersList.innerHTML = `<p style="font-size:0.84rem; color:var(--text-muted);">${esc(t.noOrdersYet)}</p>`;
      } else {
        ordersList.innerHTML = u.orders
          .map((o) => {
            const dt = o.createdAt ? new Date(o.createdAt).toLocaleDateString(state.lang === 'en' ? 'en-GB' : 'de-DE') : '';
            const priceTxt = o.payableCents !== null ? `${fmtEur(o.payableCents)} €` : (state.lang === 'en' ? 'Custom Quote' : 'Projektangebot');
            const cbTxt =
              o.pendingCashbackCoins > 0
                ? ` · <span style="color:#8bf0be;">+${o.pendingCashbackCoins} ${state.lang === 'en' ? 'C. Cashback' : 'M. Cashback'}</span>`
                : '';
            const statusTxt =
              o.status === 'paid_active'
                ? (state.lang === 'en' ? 'Active / Paid' : 'Freigeschaltet')
                : o.isCoinVoucher
                ? (state.lang === 'en' ? 'Awaiting Payment' : 'Wartet auf Zahlungseingang')
                : (state.lang === 'en' ? 'Stage 1/5 · Feasibility Review' : 'Stufe 1/5 · Vorprüfung');
            return `<div class="vault-order-row">
              <div>
                <strong style="color:#fff;">#${esc(o.orderId)} — ${esc(state.lang === 'en' ? o.packageLabelEn : o.packageLabelDe)}</strong>
                <div style="color:var(--text-muted); font-size:0.8rem; margin-top:2px;">
                  ${esc(dt)} · ${priceTxt}${cbTxt}
                </div>
              </div>
              <span class="badge-pill">${esc(statusTxt)}</span>
            </div>`;
          })
          .join('');
      }
    }
  }

  function renderAll() {
    state.lang = document.documentElement.lang === 'en' ? 'en' : 'de';
    syncTopGiftStripUI();
    renderHeaderButton();
    renderOrderAuthBar();
    renderVaultModal();
    updateFormForCoinVoucherSelection();
  }

  // Sprachwechsel-Event sofort (vor DOMContentLoaded) registrieren, damit ?lang=en nicht verpasst wird
  window.addEventListener('baalphemor-lang-change', (ev) => {
    state.lang = ev.detail?.lang === 'en' ? 'en' : 'de';
    renderAll();
  });

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Header-Login-Button & Modal-Tabs
    document.getElementById('header-vault-btn')?.addEventListener('click', () => openVaultModal('login'));

    document.querySelectorAll('[data-vault-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchAuthTab(btn.getAttribute('data-vault-tab')));
    });

    const vaultModal = document.getElementById('modal-vault');
    if (vaultModal) {
      vaultModal.addEventListener('click', (ev) => {
        if (ev.target === vaultModal) vaultModal.classList.remove('is-open');
      });
    }

    document.getElementById('vault-armory-list')?.addEventListener('click', async (ev) => {
      const dlBtn = ev.target && ev.target.closest ? ev.target.closest('[data-vault-download]') : null;
      if (!dlBtn) return;
      const packageKey = dlBtn.getAttribute('data-vault-download');
      if (!packageKey) return;
      setFeedback('vault-dash-feedback', '', false);
      dlBtn.disabled = true;
      try {
        const data = await apiPost('/downloads/ticket', { packageKey });
        if (data.downloadUrl) window.location.assign(data.downloadUrl);
      } catch (err) {
        setFeedback('vault-dash-feedback', err.message, true);
      } finally {
        dlBtn.disabled = false;
      }
    });

    // 2. Umschalter im Bestellformular: "Als Gast bestellen" vs. "Mit Kundenkonto"
    document.getElementById('mode-btn-guest')?.addEventListener('click', () => {
      state.checkoutMode = 'guest';
      renderOrderAuthBar();
    });

    document.getElementById('mode-btn-account')?.addEventListener('click', () => {
      if (!state.authenticated) {
        openVaultModal('login');
        return;
      }
      state.checkoutMode = 'account';
      renderOrderAuthBar();
    });

    // 3. Einheitlicher Geschenk-Schmiedebrief (Wunschbetrag ab 10 EUR)
    const topGiftInp = document.getElementById('gift-eur-input');
    const formGiftInp = document.getElementById('inq-gift-eur');
    const coinOrdBtn = document.getElementById('coin-voucher-order-btn');

    topGiftInp?.addEventListener('input', syncTopGiftStripUI);
    topGiftInp?.addEventListener('blur', () => {
      topGiftInp.value = String(clampCustomGiftEur(topGiftInp.value));
      syncTopGiftStripUI();
    });

    document.querySelectorAll('[data-quick-gift-eur]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (topGiftInp) {
          topGiftInp.value = btn.getAttribute('data-quick-gift-eur') || '50';
          syncTopGiftStripUI();
          renderLiveCalculation();
        }
      });
    });

    formGiftInp?.addEventListener('input', () => {
      if (topGiftInp && document.activeElement === formGiftInp) {
        topGiftInp.value = String(clampCustomGiftEur(formGiftInp.value));
        syncTopGiftStripUI();
      }
      renderLiveCalculation();
    });
    formGiftInp?.addEventListener('blur', () => {
      formGiftInp.value = String(clampCustomGiftEur(formGiftInp.value));
      if (topGiftInp) topGiftInp.value = formGiftInp.value;
      syncTopGiftStripUI();
      renderLiveCalculation();
    });

    syncTopGiftStripUI();

    coinOrdBtn?.addEventListener('click', () => {
      const eur = clampCustomGiftEur(topGiftInp?.value || 50);
      if (formGiftInp) formGiftInp.value = String(eur);
      const tariffSel = document.getElementById('inq-tariff');
      const catSel = document.getElementById('inq-category');
      if (tariffSel) {
        for (const opt of tariffSel.options) {
          if (opt.getAttribute('data-pkg-key') === 'GIFT_CUSTOM') {
            tariffSel.value = opt.value;
            break;
          }
        }
      }
      if (catSel) {
        for (const cOpt of catSel.options) {
          if (cOpt.getAttribute('data-cat-key') === 'gift_scroll') {
            catSel.value = cOpt.value;
            break;
          }
        }
      }
      updateFormForCoinVoucherSelection();
    });

    document.getElementById('btn-jump-buy-coins')?.addEventListener('click', () => {
      vaultModal?.classList.remove('is-open');
      document.getElementById('coin-voucher-strip')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // 4. Live-Kalkulation & Code-Prüfung im Formular
    document.getElementById('inq-category')?.addEventListener('change', () => {
      const catKey = getSelectedCategoryKey();
      const tariffSel = document.getElementById('inq-tariff');
      if (catKey === 'story_audio_video') {
        if (tariffSel) {
          for (const opt of tariffSel.options) {
            if (opt.getAttribute('data-pkg-key') === 'VOICELINE_AUDIO_CUSTOM') {
              tariffSel.value = opt.value;
              break;
            }
          }
        }
        const vttSel = document.getElementById('inq-vtt');
        if (vttSel) {
          for (const vOpt of vttSel.options) {
            if (vOpt.getAttribute('data-vtt-key') === 'audio_video_any') {
              vttSel.value = vOpt.value;
              break;
            }
          }
        }
      } else if (tariffSel && getSelectedPackageKey() === 'VOICELINE_AUDIO_CUSTOM') {
        const fallbackMap = {
          gift_scroll: 'GIFT_CUSTOM',
          b2b_campaign: 'B2B',
          unit_spell_4slot: 'S_COMM',
          custom_spell: 'S_COMM',
          map_awaken: 'M_49'
        };
        const nextPkg = fallbackMap[catKey] || 'L_COMM';
        for (const opt of tariffSel.options) {
          if (opt.getAttribute('data-pkg-key') === nextPkg) {
            tariffSel.value = opt.value;
            break;
          }
        }
      }
      updateFormForCoinVoucherSelection();
    });
    document.getElementById('inq-tariff')?.addEventListener('change', () => {
      if (getSelectedPackageKey() === 'VOICELINE_AUDIO_CUSTOM') {
        const catSel = document.getElementById('inq-category');
        if (catSel) {
          for (const cOpt of catSel.options) {
            if (cOpt.getAttribute('data-cat-key') === 'story_audio_video') {
              catSel.value = cOpt.value;
              break;
            }
          }
        }
      }
      updateFormForCoinVoucherSelection();
    });
    document.getElementById('chk-use-account-coins')?.addEventListener('change', renderLiveCalculation);
    document.getElementById('inq-code')?.addEventListener('input', () => {
      const val = (document.getElementById('inq-code')?.value || '').trim().toUpperCase();
      if (state.checkedVoucher && state.checkedVoucher.code !== val) {
        state.checkedVoucher = null;
      }
      setFeedback('form-code-feedback', '', false);
      renderLiveCalculation();
    });

    document.getElementById('btn-check-code')?.addEventListener('click', async () => {
      const t = T[state.lang];
      const raw = (document.getElementById('inq-code')?.value || '').trim().toUpperCase();
      if (!raw) return;
      const curPkgKey = getSelectedPackageKey();
      if (raw === 'SCHMIEDE10') {
        state.checkedVoucher = null;
        if (!(curPkgKey === 'GIFT_CUSTOM' || curPkgKey.endsWith('_GIFT')) || Date.now() > GIFT_PROMO_DEADLINE_MS) {
          setFeedback('form-code-feedback', t.codeOnlyOnGiftScroll, true);
        } else {
          setFeedback('form-code-feedback', t.codeValidPromo, false);
        }
        renderLiveCalculation();
        return;
      }
      if (curPkgKey === 'GIFT_CUSTOM' || curPkgKey.startsWith('COIN_')) {
        setFeedback('form-code-feedback', t.codeNotOnCoinBuy, true);
        return;
      }
      try {
        const res = await apiPost('/vouchers/check', { code: raw });
        const dispEur = state.lang === 'en' ? res.eurValue : res.eurValue.replace('.', ',');
        state.checkedVoucher = { code: raw, coins: res.coins, eurValue: res.eurValue };
        setFeedback('form-code-feedback', t.codeValidVoucher(res.coins, dispEur), false);
        renderLiveCalculation();
      } catch (err) {
        state.checkedVoucher = null;
        setFeedback('form-code-feedback', err.message, true);
        renderLiveCalculation();
      }
    });

    // 5. Fester Login, Registrierung, Passwort-Reset, E-Mail-Verifikation & Gutschein-Einlösung im Tresor
    document.getElementById('vault-login-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      setFeedback('vault-login-feedback', '', false);
      const email = document.getElementById('vault-login-email')?.value || '';
      const password = document.getElementById('vault-login-pw')?.value || '';
      try {
        const data = await apiPost('/auth/login', { email, password });
        if (data.sessionToken) setStoredToken(data.sessionToken);
        state.authenticated = true;
        state.user = data.user;
        state.checkoutMode = 'account';
        ev.target.reset();
        renderAll();
      } catch (err) {
        setFeedback('vault-login-feedback', err.message, true);
      }
    });

    document.getElementById('vault-register-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      setFeedback('vault-register-feedback', '', false);
      const name = document.getElementById('vault-reg-name')?.value || '';
      const email = document.getElementById('vault-reg-email')?.value || '';
      const password = document.getElementById('vault-reg-pw')?.value || '';
      const acceptTerms = Boolean(document.getElementById('vault-reg-terms')?.checked);
      try {
        const data = await apiPost('/auth/register', { name, email, password, acceptTerms });
        if (data.sessionToken) setStoredToken(data.sessionToken);
        state.authenticated = true;
        state.user = data.user;
        state.lastDevVerifyCode = data.devVerifyCode || null;
        state.checkoutMode = 'account';
        ev.target.reset();
        renderAll();
      } catch (err) {
        setFeedback('vault-register-feedback', err.message, true);
      }
    });

    document.getElementById('vault-verify-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const code = document.getElementById('vault-verify-code')?.value || '';
      try {
        const data = await apiPost('/auth/verify-email', { code });
        state.user = data.user;
        renderAll();
      } catch (err) {
        setFeedback('vault-dash-feedback', err.message, true);
      }
    });

    document.getElementById('btn-req-pw-reset')?.addEventListener('click', async () => {
      const email = document.getElementById('vault-reset-email')?.value || '';
      try {
        const data = await apiPost('/auth/password-reset/request', { email });
        const msg = data.devResetCode
          ? `${data.message} (${state.lang === 'en' ? 'Local preview code' : 'Lokaler Vorschau-Code'}: ${data.devResetCode})`
          : data.message;
        setFeedback('vault-reset-feedback', msg, false);
      } catch (err) {
        setFeedback('vault-reset-feedback', err.message, true);
      }
    });

    document.getElementById('vault-reset-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const email = document.getElementById('vault-reset-email')?.value || '';
      const code = document.getElementById('vault-reset-code')?.value || '';
      const newPassword = document.getElementById('vault-reset-newpw')?.value || '';
      try {
        const data = await apiPost('/auth/password-reset/confirm', { email, code, newPassword });
        if (data.sessionToken) setStoredToken(data.sessionToken);
        state.authenticated = true;
        state.user = data.user;
        state.checkoutMode = 'account';
        ev.target.reset();
        renderAll();
      } catch (err) {
        setFeedback('vault-reset-feedback', err.message, true);
      }
    });

    document.getElementById('vault-redeem-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const code = document.getElementById('vault-redeem-code')?.value || '';
      try {
        const data = await apiPost('/vouchers/redeem', { code });
        state.user = data.user;
        ev.target.reset();
        setFeedback(
          'vault-dash-feedback',
          state.lang === 'en'
            ? `+${data.coinsAdded} Forge Coins credited to your Vault!`
            : `+${data.coinsAdded} Schmiedemünzen wurden deinem Tresor gutgeschrieben!`,
          false
        );
        renderAll();
      } catch (err) {
        setFeedback('vault-dash-feedback', err.message, true);
      }
    });

    document.getElementById('btn-vault-logout')?.addEventListener('click', async () => {
      try {
        await apiPost('/auth/logout', {});
      } catch (_) {}
      setStoredToken('');
      state.authenticated = false;
      state.user = null;
      state.checkoutMode = 'guest';
      renderAll();
    });

    // 6. Zentraler Formular-Submit (Echte Backend-Bestellung "Als Gast" ODER "Mit Kundenkonto" + Mailto-Backup)
    const form = document.getElementById('vtt-inquiry-form');
    if (form) {
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const submitBtn = document.getElementById('form-submit-btn');
        const resultBox = document.getElementById('inquiry-result-box');
        const resultHead = document.getElementById('inquiry-result-heading');
        const previewText = document.getElementById('inquiry-preview-text');
        const mailtoLink = document.getElementById('inquiry-mailto-link');

        const selPkgKey = getSelectedPackageKey();
        const isCoinOrGiftOrder = isCoinOrGiftPkg(selPkgKey);
        const customEurVal = selPkgKey === 'GIFT_CUSTOM'
          ? clampCustomGiftEur(document.getElementById('inq-gift-eur')?.value || 50)
          : undefined;
        let effectivePkgKey = selPkgKey;
        let effectiveDesc = (document.getElementById('inq-desc')?.value || '').trim();
        if (selPkgKey === 'VOICELINE_AUDIO_CUSTOM' && state.catalog && Object.keys(state.catalog).length > 0 && !state.catalog.VOICELINE_AUDIO_CUSTOM) {
          effectivePkgKey = 'B2B';
          const prefix = state.lang === 'en'
            ? 'Custom Inquiry: Bespoke Voiceline, Token-Audio & Story Package (Price by Agreement in Free Intro Consultation)'
            : 'Wunsch-Anfrage: Individuelles Voiceline-, Token-Audio- & Story-Paket (Preis nach Abstimmung im kostenlosen Vorgespräch)';
          effectiveDesc = effectiveDesc ? `${prefix}\n${effectiveDesc}` : prefix;
        }
        const payload = {
          checkoutMode: state.authenticated && state.checkoutMode === 'account' ? 'account' : 'guest',
          packageKey: effectivePkgKey,
          customEur: customEurVal,
          name: (document.getElementById('inq-name')?.value || '').trim(),
          email: (document.getElementById('inq-email')?.value || '').trim(),
          category: document.getElementById('inq-category')?.value || '',
          vttSystem: document.getElementById('inq-vtt')?.value || '',
          promoOrVoucherCode: isCoinOrGiftOrder ? '' : (document.getElementById('inq-code')?.value || '').trim(),
          description: effectiveDesc,
          useAccountCoins: isCoinOrGiftOrder ? false : Boolean(document.getElementById('chk-use-account-coins')?.checked),
          acceptTerms: Boolean(document.getElementById('chk-rights')?.checked),
          website: document.getElementById('inq-hp-website')?.value || '',
        };

        if (submitBtn) submitBtn.disabled = true;
        setFeedback('form-submit-error', '', false);

        try {
          const data = await apiPost('/orders', payload);
          const ord = data.order;
          if (data.user) {
            state.user = data.user;
          }
          state.checkedVoucher = null;

          const en = state.lang === 'en';
          const pkgLabel = en ? ord.packageLabelEn : ord.packageLabelDe;
          const lines = [
            `BAALPHEMOR GAMING — ${ord.isCoinVoucher ? (en ? 'FORGE COIN VOUCHER ORDER' : 'SCHMIEDEMÜNZEN-GUTSCHEIN BESTELLUNG') : (en ? 'VTT FORGE INQUIRY' : 'VTT-SCHMIEDE ANFRAGE')}`,
            '--------------------------------------------------',
            `${en ? 'Order / Inquiry ID' : 'Bestell- / Anfrage-ID'}: ${ord.orderId}`,
            `${en ? 'Checkout Mode' : 'Bestellmodus'}: ${ord.mode === 'guest' ? (en ? 'Guest (no account)' : 'Als Gast (ohne Kundenkonto)') : (en ? 'Permanent Account' : 'Mit festem Kundenkonto')}`,
            `${en ? 'Name / Alias' : 'Name / Alias'}: ${ord.name}`,
            `E-Mail: ${ord.email}`,
            `${en ? 'Selected Package' : 'Gewähltes Paket'}: ${pkgLabel}`,
          ];
          if (!ord.isCoinVoucher) {
            lines.push(`${en ? 'Target VTT' : 'Ziel-VTT'}: ${payload.vttSystem}`);
          }
          if (ord.grossCents !== null) {
            lines.push(`${en ? 'Package Price' : 'Paketpreis'}: ${fmtEur(ord.grossCents)} EUR`);
            if (ord.promoDiscountCents > 0) {
              lines.push(`${en ? 'Promo Code' : 'Aktionscode'} (${ord.appliedPromoCode}): -${fmtEur(ord.promoDiscountCents)} EUR`);
            }
            if (ord.voucherCoinsApplied > 0) {
              lines.push(`${en ? 'Redeemed Coin Voucher' : 'Eingelöster Münz-Gutschein'}: -${fmtEur(ord.voucherCoinsApplied)} EUR (${ord.voucherCoinsApplied} ${en ? 'Coins' : 'Münzen'})`);
            }
            if (ord.coinsApplied > 0) {
              lines.push(`${en ? 'Applied Account Coins' : 'Angerechnetes Konto-Münzguthaben'}: -${fmtEur(ord.coinsApplied)} EUR (${ord.coinsApplied} ${en ? 'Coins' : 'Münzen'})`);
            }
            lines.push(`${en ? 'Total Payable' : 'Zu zahlender Endbetrag'}: ${fmtEur(ord.payableCents)} EUR`);
          }
          if (ord.pendingCashbackCoins > 0) {
            const pct = ord.cashbackPctApplied || state.user?.patreon?.cashbackPct || 0;
            const pctNote = pct > 0 ? ` (+${pct} % Cashback)` : '';
            lines.push(en
              ? `Patreon Perk Active: +${ord.pendingCashbackCoins} Forge Coins${pctNote} credited after payment`
              : `Patreon-Vorteil aktiv: +${ord.pendingCashbackCoins} Schmiedemünzen${pctNote} nach Zahlungseingang`);
          }
          if (ord.remainderVoucherIssued) {
            lines.push(en
              ? `IMPORTANT — Your new remainder voucher code (${ord.remainderVoucherIssued.coins} Coins): ${ord.remainderVoucherIssued.code}`
              : `WICHTIG — Dein neuer Restguthaben-Code (${ord.remainderVoucherIssued.coins} Münzen): ${ord.remainderVoucherIssued.code}`);
          }
          if (ord.isCoinVoucher) {
            lines.push(en
              ? 'Status: Awaiting payment — your 12-character Forge Coin Voucher code will be activated upon payment confirmation.'
              : 'Status: Zahlung offen — der 12-stellige Schmiedemünzen-Gutscheincode wird nach Zahlungsbestätigung freigeschaltet.');
          }
          if (payload.description) {
            lines.push('', en ? 'Description / Dedication:' : 'Beschreibung / Widmung:', payload.description);
          }

          const summary = lines.join('\n');
          if (resultHead) resultHead.textContent = T[state.lang].orderSuccessHead(ord.orderId, ord.mode);
          if (previewText) previewText.textContent = summary;
          if (mailtoLink) {
            mailtoLink.href =
              'mailto:info@baalphemor.de?subject=' +
              encodeURIComponent(`${ord.orderId}: ${pkgLabel}`) +
              '&body=' +
              encodeURIComponent(summary);
          }
          if (resultBox) {
            resultBox.hidden = false;
            resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          renderAll();
        } catch (err) {
          setFeedback('form-submit-error', err.message, true);
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    fetchSession();
  });
})();
