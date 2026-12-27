/* ==========================================================================
   BAALPHEMOR GAMING — VTT-Schmiede Kundenkonto & Auftragsanfragen (ab 49 EUR+)
   Stand 27.12.2026: Entschlackt ohne Patreon-OAuth, Schmiedemünzen & Gutscheine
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
    try { return localStorage.getItem(TOKEN_STORAGE_KEY) || ''; } catch (_) { return ''; }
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
      loginBtnIn: (name) => `Konto (${name})`,
      guestHint: 'Du fragst aktuell <strong>als Gast ohne Login</strong> an — kein Passwort nötig. Individuelle Auftragsarbeiten nehme ich ab einem Projektumfang von <strong>49,00 €</strong> an.',
      loggedAsGuestOverride: (email) => `Du bist als <strong>${email}</strong> angemeldet, hast für diese Anfrage aber bewusst <strong>„Als Gast anfragen“</strong> gewählt.`,
      loggedStatus: (u) => `Angemeldet als <strong>${u.name}</strong> (<code>${u.email}</code>)`,
      orderSuccessHead: (id, mode) => `Auftragsanfrage gespeichert (${id} · ${mode === 'guest' ? 'Als Gast' : 'Kundenkonto'})`,
      noOrdersYet: 'Noch keine Bestellungen oder Anfragen in diesem Konto gespeichert.',
    },
    en: {
      loginBtnOut: 'Account Login',
      loginBtnIn: (name) => `Account (${name})`,
      guestHint: 'You are currently inquiring <strong>as a Guest without login</strong> — no password needed. Custom commission projects are accepted starting from <strong>49.00 €</strong> scope.',
      loggedAsGuestOverride: (email) => `Signed in as <strong>${email}</strong>, currently switched to <strong>Guest Inquiry</strong> for this request.`,
      loggedStatus: (u) => `Signed in as <strong>${u.name}</strong> (<code>${u.email}</code>)`,
      orderSuccessHead: (id, mode) => `Commission Inquiry Saved (${id} · ${mode === 'guest' ? 'Guest' : 'Account'})`,
      noOrdersYet: 'No orders or inquiries stored in this account yet.',
    },
  };

  let state = {
    lang: document.documentElement.lang === 'en' ? 'en' : 'de',
    authenticated: false,
    user: null,
    catalog: {},
    checkoutMode: 'guest',
  };

  const esc = (s) =>
    String(s ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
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

  async function fetchSession() {
    try {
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
      if (!state.authenticated && tok) setStoredToken('');
      state.checkoutMode = state.authenticated ? 'account' : 'guest';
      renderAll();
    } catch (_) {
      renderAll();
    }
  }

  function getSelectedPackageKey() {
    const sel = document.getElementById('inq-tariff');
    if (!sel) return 'M_49';
    const opt = sel.options[sel.selectedIndex];
    return (opt && opt.getAttribute('data-pkg-key')) || 'M_49';
  }

  function getSelectedCategoryKey() {
    const sel = document.getElementById('inq-category');
    if (!sel) return '';
    const opt = sel.options[sel.selectedIndex];
    return (opt && opt.getAttribute('data-cat-key')) || '';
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
    if (initialTab && !state.authenticated) switchAuthTab(initialTab);
    renderVaultModal();
    modal.classList.add('is-open');
  }

  function switchAuthTab(tabId) {
    document.querySelectorAll('[data-vault-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-vault-tab') === tabId);
    });
    ['login', 'register', 'reset'].forEach((id) => {
      const pane = document.getElementById(`vault-pane-${id}`);
      if (pane) pane.hidden = id !== tabId;
    });
  }

  function updateBriefingHintUI() {
    const pkgKey = getSelectedPackageKey();
    const catKey = getSelectedCategoryKey();
    const isVoicelineCustom = pkgKey === 'VOICELINE_AUDIO_CUSTOM' || pkgKey === 'AUDIO_L_79' || catKey === 'story_audio_video';
    const descArea = document.getElementById('inq-desc');
    const briefHint = document.getElementById('inq-voiceline-brief-hint');

    if (briefHint) {
      briefHint.hidden = !isVoicelineCustom;
      if (isVoicelineCustom) {
        briefHint.innerHTML =
          state.lang === 'en'
            ? '<strong>Please outline briefly for my pre-consultation review (projects from 49 €+):</strong><br>- <strong>Figure / Scene:</strong> Who or what is shown (existing art/token or new breathing idle token / 2.5D scene)?<br>- <strong>Voice &amp; Lines:</strong> Who speaks what (approximate lines, voice tone, any special fantasy proper nouns)?<br>- <strong>Effects &amp; Audio:</strong> Which effects should trigger (speech bubble, torchlight/spell effect, background ambience)?'
            : '<strong>Bitte kurz für meine Vorab-Bewertung angeben (Aufträge ab 49 €+):</strong><br>- <strong>Figur / Szene:</strong> Wer oder was soll enthalten sein (eigenes Bild vorhanden oder neues, atmendes Token / 2.5D-Szene)?<br>- <strong>Stimme &amp; Text:</strong> Wer soll was sprechen (gewünschte Sätze/Anzahl, Stimmklang, besondere Eigennamen)?<br>- <strong>Effekte &amp; Sound:</strong> Welche Effekte sollen drin sein (Sprechblase, Licht-/Zaubereffekt wie Fackelschein, Hintergrund-Atmo)?';
      }
    }
    if (descArea) {
      descArea.minLength = isVoicelineCustom ? 25 : 15;
    }
  }

  function renderOrderAuthBar() {
    const t = T[state.lang];
    const btnGuest = document.getElementById('mode-btn-guest');
    const btnAcct = document.getElementById('mode-btn-account');
    const statusLine = document.getElementById('order-auth-status-line');
    const nameInput = document.getElementById('inq-name');
    const emailInput = document.getElementById('inq-email');

    const isAcctMode = state.authenticated && state.checkoutMode === 'account';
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
        statusLine.innerHTML = `<span>${t.loggedStatus({ name: esc(state.user.name), email: esc(state.user.email) })}</span>`;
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
  }

  function renderHeaderButton() {
    const t = T[state.lang];
    const btn = document.getElementById('header-vault-btn');
    const lbl = document.getElementById('header-vault-label');
    if (!btn || !lbl) return;
    if (state.authenticated && state.user) {
      btn.classList.add('is-logged-in');
      lbl.textContent = t.loginBtnIn(state.user.name);
    } else {
      btn.classList.remove('is-logged-in');
      lbl.textContent = t.loginBtnOut;
    }
  }

  function renderVaultModal() {
    const authWrap = document.getElementById('vault-guest-view');
    const dashWrap = document.getElementById('vault-user-view');
    if (!authWrap || !dashWrap) return;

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

    const kpiOrders = document.getElementById('vault-kpi-orders');
    if (kpiOrders) {
      const n = (u.orders || []).length;
      kpiOrders.textContent = `${n} ${state.lang === 'en' ? (n === 1 ? 'Entry' : 'Entries') : (n === 1 ? 'Eintrag' : 'Einträge')}`;
    }

    const ordersList = document.getElementById('vault-orders-list');
    if (ordersList) {
      const shownPaidDlKeys = new Set();
      let rowsHtml = '';
      if (u.orders && u.orders.length > 0) {
        rowsHtml += u.orders
          .map((o) => {
            const dt = o.createdAt ? new Date(o.createdAt).toLocaleDateString(state.lang === 'en' ? 'en-GB' : 'de-DE') : '';
            const priceTxt = o.payableCents !== null ? `${fmtEur(o.payableCents)} €` : (state.lang === 'en' ? 'Project Quote (49 €+)' : 'Projektangebot (ab 49 €+)');
            const pkgKey = o.packageKey || '';
            const canDl = o.status === 'paid_active' && (o.productScope === 'shop' || pkgKey.startsWith('SHOP_'));
            if (canDl) shownPaidDlKeys.add(pkgKey);
            const statusTxt =
              o.status === 'paid_active'
                ? (state.lang === 'en' ? 'Active / Paid' : 'Freigeschaltet')
                : (state.lang === 'en' ? 'Received · Review' : 'Eingegangen · Prüfung');
            const actionHtml = canDl
              ? `<button type="button" class="btn btn-gold btn-sm" data-vault-download="${esc(pkgKey)}">${state.lang === 'en' ? 'Download ZIP' : 'ZIP laden'}</button>`
              : `<span class="badge-pill">${esc(statusTxt)}</span>`;
            return `<div class="vault-order-row">
              <div>
                <strong style="color:#fff;">#${esc(o.orderId)} — ${esc(state.lang === 'en' ? o.packageLabelEn : o.packageLabelDe)}</strong>
                <div style="color:var(--text-muted); font-size:0.8rem; margin-top:2px;">${esc(dt)} · ${esc(priceTxt)}</div>
              </div>
              ${actionHtml}
            </div>`;
          })
          .join('');
      }
      const extraEnts = (u.entitlements || []).filter((e) => {
        const k = e.entitlement_key || e.entitlementKey || '';
        return k.startsWith('SHOP_') && !shownPaidDlKeys.has(k);
      });
      if (extraEnts.length > 0) {
        rowsHtml += extraEnts
          .map((e) => {
            const k = e.entitlement_key || e.entitlementKey || '';
            const catItem = state.catalog && state.catalog[k];
            const lbl = catItem ? (state.lang === 'en' ? catItem.labelEn : catItem.labelDe) : k;
            const subTxt = state.lang === 'en' ? 'Permanently unlocked in your account' : 'Dauerhaft freigeschaltet in deinem Konto';
            return `<div class="vault-order-row">
              <div>
                <strong style="color:#fff;">${esc(lbl)}</strong>
                <div style="color:var(--text-muted); font-size:0.8rem; margin-top:2px;">${esc(subTxt)}</div>
              </div>
              <button type="button" class="btn btn-gold btn-sm" data-vault-download="${esc(k)}">${state.lang === 'en' ? 'Download ZIP' : 'ZIP laden'}</button>
            </div>`;
          })
          .join('');
      }
      ordersList.innerHTML = rowsHtml || `<p style="font-size:0.84rem; color:var(--text-muted);">${esc(t.noOrdersYet)}</p>`;
    }
  }

  function renderAll() {
    state.lang = document.documentElement.lang === 'en' ? 'en' : 'de';
    renderHeaderButton();
    renderOrderAuthBar();
    renderVaultModal();
    updateBriefingHintUI();
  }

  window.addEventListener('baalphemor-lang-change', (ev) => {
    state.lang = ev.detail?.lang === 'en' ? 'en' : 'de';
    renderAll();
  });

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('header-vault-btn')?.addEventListener('click', () => openVaultModal('login'));
    document.querySelectorAll('[data-vault-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchAuthTab(btn.getAttribute('data-vault-tab')));
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-close-modal');
        if (id) document.getElementById(id)?.classList.remove('is-open');
      });
    });

    const vaultModal = document.getElementById('modal-vault');
    if (vaultModal) {
      vaultModal.addEventListener('click', (ev) => {
        if (ev.target === vaultModal) vaultModal.classList.remove('is-open');
      });
    }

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

    document.getElementById('inq-category')?.addEventListener('change', () => {
      const catKey = getSelectedCategoryKey();
      const tariffSel = document.getElementById('inq-tariff');
      const mapCatToPkg = {
        map_awaken: 'M_49',
        unit_spell_4slot: 'S_EXCL',
        custom_spell: 'S_EXCL',
        custom_scene: 'L_COMM',
        story_audio_video: 'VOICELINE_AUDIO_CUSTOM',
        multilevel_port: 'XL_COMM',
        b2b_campaign: 'B2B',
      };
      const targetPkg = mapCatToPkg[catKey];
      if (tariffSel && targetPkg) {
        for (const opt of tariffSel.options) {
          if (opt.getAttribute('data-pkg-key') === targetPkg) {
            tariffSel.value = opt.value;
            break;
          }
        }
      }
      updateBriefingHintUI();
    });

    document.getElementById('inq-tariff')?.addEventListener('change', updateBriefingHintUI);

    document.querySelectorAll('[data-prefill-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-prefill-key');
        const cat = btn.getAttribute('data-prefill-cat');
        const tariffSel = document.getElementById('inq-tariff');
        const catSel = document.getElementById('inq-category');
        if (tariffSel && key) {
          for (const opt of tariffSel.options) {
            if (opt.getAttribute('data-pkg-key') === key) {
              tariffSel.value = opt.value;
              break;
            }
          }
        }
        if (catSel && cat) {
          for (const opt of catSel.options) {
            if (opt.getAttribute('data-cat-key') === cat) {
              catSel.value = opt.value;
              break;
            }
          }
        }
        updateBriefingHintUI();
      });
    });

    // Prefill aus 4-Slot-Baukasten / Karten-Unterseite (?prefill=1&pkg=...&desc=...)
    const q = new URLSearchParams(window.location.search);
    if (q.get('prefill') === '1') {
      const pKey = q.get('pkg') || 'M_49';
      const pDesc = q.get('desc') || '';
      const tariffSel = document.getElementById('inq-tariff');
      if (tariffSel && pKey) {
        for (const opt of tariffSel.options) {
          if (opt.getAttribute('data-pkg-key') === pKey) {
            tariffSel.value = opt.value;
            break;
          }
        }
      }
      const descEl = document.getElementById('inq-desc');
      if (descEl && pDesc) descEl.value = pDesc;
      const banner = document.getElementById('subpage-prefill-banner');
      if (banner) banner.hidden = false;
      updateBriefingHintUI();
    }

    document.getElementById('vault-login-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      setFeedback('vault-login-feedback', '', false);
      const email = document.getElementById('vault-login-email')?.value.trim() || '';
      const password = document.getElementById('vault-login-pw')?.value || '';
      try {
        const data = await apiPost('/auth/login', { email, password });
        if (data.sessionToken) setStoredToken(data.sessionToken);
        state.authenticated = true;
        state.user = data.user;
        state.checkoutMode = 'account';
        renderAll();
      } catch (err) {
        setFeedback('vault-login-feedback', err.message, true);
      }
    });

    document.getElementById('vault-register-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      setFeedback('vault-register-feedback', '', false);
      const name = document.getElementById('vault-reg-name')?.value.trim() || '';
      const email = document.getElementById('vault-reg-email')?.value.trim() || '';
      const password = document.getElementById('vault-reg-pw')?.value || '';
      const acceptTerms = Boolean(document.getElementById('vault-reg-terms')?.checked);
      try {
        const data = await apiPost('/auth/register', { name, email, password, acceptTerms });
        if (data.sessionToken) setStoredToken(data.sessionToken);
        state.authenticated = true;
        state.user = data.user;
        state.checkoutMode = 'account';
        renderAll();
      } catch (err) {
        setFeedback('vault-register-feedback', err.message, true);
      }
    });

    document.getElementById('btn-req-pw-reset')?.addEventListener('click', async () => {
      setFeedback('vault-reset-feedback', '', false);
      const email = document.getElementById('vault-reset-email')?.value.trim() || '';
      if (!email) return;
      try {
        const data = await apiPost('/auth/password-reset/request', { email });
        setFeedback('vault-reset-feedback', data.message || 'Code angefordert.', false);
      } catch (err) {
        setFeedback('vault-reset-feedback', err.message, true);
      }
    });

    document.getElementById('vault-reset-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      setFeedback('vault-reset-feedback', '', false);
      const email = document.getElementById('vault-reset-email')?.value.trim() || '';
      const code = document.getElementById('vault-reset-code')?.value.trim() || '';
      const newPassword = document.getElementById('vault-reset-newpw')?.value || '';
      try {
        const data = await apiPost('/auth/password-reset/confirm', { email, code, newPassword });
        if (data.sessionToken) setStoredToken(data.sessionToken);
        state.authenticated = true;
        state.user = data.user;
        state.checkoutMode = 'account';
        renderAll();
      } catch (err) {
        setFeedback('vault-reset-feedback', err.message, true);
      }
    });

    document.getElementById('vault-orders-list')?.addEventListener('click', async (ev) => {
      const btn = ev.target && ev.target.closest ? ev.target.closest('[data-vault-download]') : null;
      if (!btn) return;
      const packageKey = btn.getAttribute('data-vault-download');
      if (!packageKey) return;
      btn.disabled = true;
      try {
        const data = await apiPost('/downloads/ticket', { packageKey });
        if (data.downloadUrl) window.location.assign(data.downloadUrl);
      } catch (err) {
        alert(err.message);
      } finally {
        btn.disabled = false;
      }
    });

    document.getElementById('btn-vault-logout')?.addEventListener('click', async () => {
      try { await apiPost('/auth/logout', {}); } catch (_) {}
      setStoredToken('');
      state.authenticated = false;
      state.user = null;
      state.checkoutMode = 'guest';
      renderAll();
    });

    document.getElementById('vtt-inquiry-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      setFeedback('form-submit-error', '', false);
      const submitBtn = document.getElementById('form-submit-btn');
      const pkgKey = getSelectedPackageKey();
      const name = document.getElementById('inq-name')?.value.trim() || '';
      const email = document.getElementById('inq-email')?.value.trim() || '';
      const category = document.getElementById('inq-category')?.value || '';
      const vttSystem = document.getElementById('inq-vtt')?.value || 'Foundry VTT';
      const description = document.getElementById('inq-desc')?.value.trim() || '';
      const acceptTerms = Boolean(document.getElementById('chk-rights')?.checked);
      const website = document.getElementById('inq-hp-website')?.value || '';

      if (submitBtn) submitBtn.disabled = true;
      try {
        const data = await apiPost('/orders', {
          productScope: 'vtt-schmiede',
          checkoutMode: state.authenticated && state.checkoutMode === 'account' ? 'account' : 'guest',
          packageKey: pkgKey,
          name,
          email,
          category,
          vttSystem,
          description,
          acceptTerms,
          website,
        });
        if (data.user) state.user = data.user;
        renderAll();

        const ord = data.order;
        const resBox = document.getElementById('inquiry-result-box');
        const resHead = document.getElementById('inquiry-result-heading');
        const resPre = document.getElementById('inquiry-preview-text');
        const mailto = document.getElementById('inquiry-mailto-link');
        const t = T[state.lang];
        if (resHead) resHead.textContent = t.orderSuccessHead(ord.orderId, ord.mode);
        const summary = [
          `Anfrage-ID: ${ord.orderId}`,
          `Name: ${ord.name} (${ord.email})`,
          `Gewählter Rahmen: ${state.lang === 'en' ? ord.packageLabelEn : ord.packageLabelDe}`,
          `VTT-System: ${vttSystem}`,
          ``,
          description,
        ].join('\n');
        if (resPre) resPre.textContent = summary;
        if (mailto) {
          mailto.setAttribute(
            'href',
            `mailto:info@baalphemor.de?subject=${encodeURIComponent('VTT-Schmiede Anfrage ' + ord.orderId)}&body=${encodeURIComponent(summary)}`
          );
        }
        if (resBox) {
          resBox.hidden = false;
          resBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      } catch (err) {
        setFeedback('form-submit-error', err.message, true);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    document.getElementById('inquiry-copy-btn')?.addEventListener('click', () => {
      const txt = document.getElementById('inquiry-preview-text')?.textContent || '';
      if (txt && navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
    });

    fetchSession();
  });
})();
