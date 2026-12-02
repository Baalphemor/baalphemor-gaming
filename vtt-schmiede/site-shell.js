// ========================================================
// BAALPHEMOR GAMING — VTT-SCHMIEDE SITE SHELL (Modals, Kunden-Login, Galerie & DSGVO)
// Digitaler 3D-Service von BAALPHEMOR GAMING · 100 % lokal ohne Werbe-Tracking
// ========================================================

const WAITLIST_API_URL = 'https://www.band-portal.de/api/waitlist';
const CONSENT_KEY = 'miniaturen_schmiede_consent_v1';
const SESSION_KEY = 'miniaturen_schmiede_session_v1';
const LEADS_KEY = 'miniaturen_schmiede_leads';

document.addEventListener('DOMContentLoaded', () => {
  const escHtml = (s) =>
    String(s || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));

  // 1. Offline-gesicherte Anfragen beim nächsten Online-Besuch nachsynchronisieren
  async function syncOfflineLeads() {
    try {
      const raw = localStorage.getItem(LEADS_KEY);
      if (!raw) return;
      const leads = JSON.parse(raw);
      if (!Array.isArray(leads)) return;
      let modified = false;
      for (const entry of leads) {
        if (entry.forwardedAt) continue;
        const res = await fetch(WAITLIST_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: entry.name || '',
            email: entry.email,
            source: entry.source || 'baalphemor-gaming.de/vtt-schmiede',
            interests: Array.isArray(entry.types) ? entry.types : [],
            games: entry.games || ['VTT-Schmiede'],
            note: entry.note || '',
            website: '',
            isHistoricalSync: true,
            originalTimestamp: entry.timestamp,
          }),
        });
        if (res.ok) {
          entry.forwardedAt = new Date().toISOString();
          modified = true;
        }
      }
      if (modified) {
        localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
      }
    } catch (_) {
      // Bleibt lokal erhalten bis Verbindung steht
    }
  }
  syncOfflineLeads();

  // 2. Modals & Lightbox (Impressum, Datenschutz, AGB, Kundenkonto, 4-Stufen-Vollbild)
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (modalId === 'modal-account-panel') {
      renderAccountState();
    }
    if (modalId === 'modal-privacy-settings') {
      updatePrivacyStatusSummary();
    }
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    if (!document.querySelector('.modal-overlay.is-open')) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.modal-trigger').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const customSrc = trigger.getAttribute('data-showcase-src');
      const customTitle = trigger.getAttribute('data-showcase-title');
      if (customSrc) {
        const mImg = document.getElementById('modal-showcase-img');
        const mTitle = document.getElementById('modal-showcase-title');
        if (mImg) {
          mImg.src = customSrc;
          if (customTitle) mImg.alt = customTitle;
        }
        if (mTitle && customTitle) mTitle.textContent = customTitle;
      } else if (trigger.id === 'showcase-main-trigger') {
        const activeThumb = document.querySelector('.showcase-thumb-item.is-active');
        const mImg = document.getElementById('modal-showcase-img');
        const mTitle = document.getElementById('modal-showcase-title');
        if (activeThumb && mImg) {
          const aSrc = activeThumb.getAttribute('data-src');
          const aTitle = activeThumb.getAttribute('data-title');
          if (aSrc) mImg.src = aSrc;
          if (aTitle) {
            mImg.alt = aTitle;
            if (mTitle) mTitle.textContent = aTitle;
          }
        }
      }

      const tabTarget = trigger.getAttribute('data-account-tab');
      if (tabTarget) {
        activateAccountTab(tabTarget);
      }

      const targetId = trigger.getAttribute('data-modal');
      if (targetId) openModal(targetId);
    });
  });

  document.querySelectorAll('.modal-overlay').forEach((modal) => {
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal(modal));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
    modal.querySelectorAll('.modal-action-btn').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(modal));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openModals = Array.from(document.querySelectorAll('.modal-overlay.is-open'));
      if (openModals.length > 0) {
        closeModal(openModals[openModals.length - 1]);
      }
    }
  });

  // 3. Mobile Navigation Drawer & Linkes Seitenmenü (Scroll-Spy)
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => mobileDrawer.classList.toggle('is-open'));
    mobileDrawer.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => mobileDrawer.classList.remove('is-open'));
    });
  }

  const spyLinks = Array.from(document.querySelectorAll('.side-nav-link[data-spy-target]'));
  if (spyLinks.length > 0) {
    const spyTargets = spyLinks
      .map((link) => ({
        link,
        el: document.getElementById(link.getAttribute('data-spy-target')),
      }))
      .filter((item) => Boolean(item.el));

    const updateSideNavActive = () => {
      const markerY = window.scrollY + 180;
      let activeItem = spyTargets[0];
      for (const item of spyTargets) {
        const top = item.el.getBoundingClientRect().top + window.scrollY;
        if (top <= markerY) {
          activeItem = item;
        }
      }
      spyLinks.forEach((l) => l.classList.toggle('is-active', l === activeItem?.link));
    };

    window.addEventListener('scroll', updateSideNavActive, { passive: true });
    updateSideNavActive();

    document.querySelectorAll('a[href="#special-inquiry-box"]').forEach((link) => {
      link.addEventListener('click', () => {
        const box = document.getElementById('special-inquiry-box');
        const modeEl = document.getElementById('beta-order-mode');
        if (modeEl && !modeEl.value.includes('Großauftrag')) {
          modeEl.value = 'Großauftrag / Spezialanfrage (Individuelles Angebot)';
        }
        if (box) {
          if ('open' in box) box.open = true;
          box.classList.add('is-active');
        }
      });
    });
  }

  // 4. DSGVO-Hinweisbanner & Privatsphäre-Verwaltung (§ 25 Abs. 2 Nr. 2 TDDDG)
  const banner = document.getElementById('cookie-banner');
  const btnNecessary = document.getElementById('cookie-necessary-btn');
  const btnAccept = document.getElementById('cookie-accept-all-btn');
  const btnOpenCookie = document.getElementById('open-cookie-settings-btn');
  const btnPrivacySaveNecessary = document.getElementById('btn-privacy-save-necessary');
  const btnClearLocalData = document.getElementById('btn-clear-local-data');
  const privacyClearFeedback = document.getElementById('privacy-clear-feedback');

  function hideBanner(mode) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ mode, ts: new Date().toISOString() }));
    } catch (_) {}
    if (banner) banner.classList.remove('is-visible');
  }

  function isAccountRegistrationEntry(entry) {
    if (!entry || typeof entry !== 'object') return false;
    if (entry.isAccountRegistration) return true;
    if (String(entry.source || '').includes('(Kundenkonto)')) return true;
    if (Array.isArray(entry.types) && entry.types.some((t) => String(t || '').startsWith('Konto-Anfrage:'))) {
      return true;
    }
    return false;
  }

  function updatePrivacyStatusSummary() {
    const statusEl = document.getElementById('privacy-storage-summary');
    if (!statusEl) return;
    try {
      const hasConsent = Boolean(localStorage.getItem(CONSENT_KEY));
      const hasSession = Boolean(localStorage.getItem(SESSION_KEY));
      const rawLeads = localStorage.getItem(LEADS_KEY);
      const parsedLeads = rawLeads ? JSON.parse(rawLeads) || [] : [];
      const orderCount = Array.isArray(parsedLeads)
        ? parsedLeads.filter((e) => !isAccountRegistrationEntry(e)).length
        : 0;
      statusEl.textContent =
        `Aktuell im Browser gespeichert: Hinweis-Bestätigung (${hasConsent ? 'Ja' : 'Nein'}), ` +
        `Kundenpanel-Sitzung (${hasSession ? 'Aktiv' : 'Inaktiv'}), ` +
        `gespeicherte Datei-Aufträge (${orderCount}). Externe Tracking-Cookies: 0.`;
    } catch (_) {
      statusEl.textContent = 'Kein Zugriff auf lokalen Browser-Speicher aktiv.';
    }
  }

  function wipeAllLocalSiteData() {
    try {
      localStorage.removeItem(CONSENT_KEY);
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(LEADS_KEY);
    } catch (_) {}
    renderAccountState();
    updatePrivacyStatusSummary();
  }

  try {
    if (!localStorage.getItem(CONSENT_KEY) && banner) {
      banner.classList.add('is-visible');
    }
  } catch (_) {}

  if (btnNecessary) btnNecessary.addEventListener('click', () => hideBanner('necessary'));
  if (btnAccept) btnAccept.addEventListener('click', () => hideBanner('necessary_confirmed'));
  if (btnOpenCookie) {
    btnOpenCookie.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('modal-privacy-settings');
    });
  }
  if (btnPrivacySaveNecessary) {
    btnPrivacySaveNecessary.addEventListener('click', () => {
      hideBanner('necessary');
      closeModal(document.getElementById('modal-privacy-settings'));
    });
  }
  if (btnClearLocalData) {
    btnClearLocalData.addEventListener('click', () => {
      wipeAllLocalSiteData();
      if (privacyClearFeedback) {
        privacyClearFeedback.className = 'account-feedback is-ok';
        privacyClearFeedback.textContent =
          'Alle lokalen Sitzungs-, Auswahl- und Entwurfsdaten dieser Seite wurden aus deinem Browser gelöscht.';
      }
    });
  }

  // 5. Kundenkonto- & Login-Panel (Alpha)
  const accountTabs = Array.from(document.querySelectorAll('.account-tab-btn'));
  const accountPanes = Array.from(document.querySelectorAll('.account-pane'));
  const authView = document.getElementById('account-auth-view');
  const dashView = document.getElementById('account-dashboard-view');
  const headerLoginBtn = document.getElementById('header-login-btn');
  const headerLoginLabel = document.getElementById('header-login-label');
  const mobileLoginLink = document.getElementById('mobile-login-link');

  function activateAccountTab(tabName) {
    accountTabs.forEach((btn) => {
      const active = btn.getAttribute('data-acct-tab') === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    accountPanes.forEach((pane) => {
      const active = pane.id === `acct-pane-${tabName}`;
      pane.classList.toggle('is-active', active);
    });
  }

  accountTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = btn.getAttribute('data-acct-tab');
      if (t) activateAccountTab(t);
    });
  });

  document.querySelectorAll('[data-switch-acct-tab]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.getAttribute('data-switch-acct-tab');
      if (target) activateAccountTab(target);
    });
  });

  const pwInput = document.getElementById('login-password');
  const pwToggleBtn = document.getElementById('btn-toggle-login-pw');
  if (pwInput && pwToggleBtn) {
    pwToggleBtn.addEventListener('click', () => {
      const show = pwInput.type === 'password';
      pwInput.type = show ? 'text' : 'password';
      pwToggleBtn.textContent = show ? 'Verbergen' : 'Anzeigen';
    });
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.email) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function saveSession(sessionObj) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionObj));
    } catch (_) {}
    renderAccountState();
  }

  function clearSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
    renderAccountState();
  }

  function getLocalLeads() {
    try {
      const raw = localStorage.getItem(LEADS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function normalizeLegacyOrder(item, fallbackIndex) {
    const orderId = item.orderId || `MS-2026-A${String(fallbackIndex + 1).padStart(3, '0')}`;
    const rawNote = String(item.note || '');
    const vttMatch = rawNote.match(/\[(?:Zielsystem|Standard-Wofür):\s*([^\]]+)\]/);
    const modeMatch = rawNote.match(/\[(?:Modus|Rahmen):\s*([^\]]+)\]/);
    const fallbackTarget =
      item.primaryTarget || (vttMatch ? vttMatch[1].trim() : 'Tabletop Simulator & Foundry VTT');
    const orderMode =
      item.orderMode ||
      (modeMatch
        ? modeMatch[1].trim()
        : Array.isArray(item.types) && item.types.length
        ? item.types[0]
        : 'Digitale 3D-Aufbereitung');

    let projectTitle = (item.projectTitle || '').trim();
    if (!projectTitle) {
      const descMatch = rawNote.match(/\[Datei- & Projektbeschreibung\]\s*([^\n]+)/);
      if (descMatch && descMatch[1].trim()) {
        projectTitle = descMatch[1].trim().replace(/^[•\-*\s]+/, '').slice(0, 78);
      } else {
        projectTitle = `3D-Auftrag (${fallbackTarget})`;
      }
    }

    const workOrders =
      Array.isArray(item.workOrders) && item.workOrders.length > 0
        ? item.workOrders
        : [
            {
              pos: 1,
              itemLabel: projectTitle,
              taskLabel: orderMode,
              targetFor: fallbackTarget,
              coins: Number(item.totalCoins) || 0,
            },
          ];

    const totalCoins =
      typeof item.totalCoins === 'number'
        ? item.totalCoins
        : workOrders.reduce((s, w) => s + (Number(w.coins) || 0), 0);

    return {
      orderId,
      projectTitle,
      orderMode,
      workOrders,
      totalCoins,
      userNotes: item.userNotes || '',
      specialScope: item.specialScope || '',
    };
  }

  function renderAccountState() {
    const sess = loadSession();
    const allLeads = getLocalLeads();
    const fileOrders = allLeads.filter((entry) => !isAccountRegistrationEntry(entry));
    const legacyRegEntries = allLeads.filter((entry) => isAccountRegistrationEntry(entry));

    if (headerLoginBtn && headerLoginLabel) {
      if (sess) {
        headerLoginBtn.classList.add('is-logged-in');
        headerLoginLabel.textContent = sess.mode === 'preview' ? 'Konto (Vorschau)' : 'Mein Konto';
      } else {
        headerLoginBtn.classList.remove('is-logged-in');
        headerLoginLabel.textContent = 'Kunden-Login';
      }
    }
    if (mobileLoginLink) {
      mobileLoginLink.textContent = sess
        ? 'Mein Kundenkonto & Download-Tresor öffnen'
        : 'Kunden-Login & Konto (Alpha)';
    }

    if (!authView || !dashView) return;

    if (!sess) {
      authView.style.display = 'block';
      dashView.style.display = 'none';
      return;
    }

    authView.style.display = 'none';
    dashView.style.display = 'block';

    const userDisplay = document.getElementById('acct-user-display');
    const modeBadge = document.getElementById('acct-mode-badge');
    const regBanner = document.getElementById('acct-registration-banner');
    const kpiOrders = document.getElementById('acct-kpi-orders');
    const ordersList = document.getElementById('acct-orders-list');

    if (userDisplay) {
      userDisplay.textContent = sess.name ? `${sess.name} (${sess.email})` : sess.email;
    }
    if (modeBadge) {
      modeBadge.textContent =
        sess.mode === 'preview' ? 'Alpha-Vorschau' : 'Konto vorgemerkt';
    }

    if (regBanner) {
      const legacyReg = legacyRegEntries[legacyRegEntries.length - 1] || null;
      const tierTxt =
        sess.accountTier ||
        (legacyReg && Array.isArray(legacyReg.types) && legacyReg.types[0]
          ? String(legacyReg.types[0]).replace(/^Konto-Anfrage:\s*/i, '')
          : '');
      if (sess.mode === 'registered_pending' || tierTxt) {
        const regIso = sess.registeredAt || (legacyReg ? legacyReg.timestamp : sess.loginAt);
        const regDate = regIso
          ? new Date(regIso).toLocaleDateString('de-DE', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
            })
          : 'Aktuell';
        const isSent =
          sess.registrationForwarded !== undefined
            ? Boolean(sess.registrationForwarded)
            : Boolean(legacyReg && legacyReg.forwardedAt);
        regBanner.innerHTML =
          `<strong>Kontostatus (getrennt von deinen Datei-Aufträgen):</strong> ${escHtml(
            tierTxt || 'Alpha-Kundenkonto'
          )} &mdash; ${
            isSent
              ? 'Freischaltungs-Wunsch übermittelt (Rückmeldung per E-Mail)'
              : 'Lokal in deinem Browser vorgemerkt'
          } &middot; Angefordert am ${escHtml(regDate)}.`;
        regBanner.style.display = 'block';
      } else {
        regBanner.innerHTML =
          '<strong>Kontostatus:</strong> Unverbindliche Alpha-Kundenbereich-Vorschau aktiv. Hier siehst du getrennt vom Kontostatus ausschließlich deine konkreten <strong>3D-Aufträge samt enthaltenen Arbeitsaufträgen</strong>.';
        regBanner.style.display = 'block';
      }
    }

    if (kpiOrders) {
      kpiOrders.textContent = `${fileOrders.length} ${fileOrders.length === 1 ? 'Auftrag' : 'Aufträge'}`;
    }

    if (ordersList) {
      if (fileOrders.length === 0) {
        ordersList.innerHTML =
          '<p style="font-size:0.83rem; color:var(--text-muted); margin:0;">Noch kein Datei-Auftrag hinterlegt. Stelle deinen ersten Auftrag (inkl. klaren Arbeitsaufträgen &amp; Zielformaten) über die <strong>3D-Werkbank</strong>, den <strong>Münz-Rechner</strong> oder das <strong>Auftragsformular</strong> unten zusammen.</p>';
      } else {
        ordersList.innerHTML = fileOrders
          .map((item, idx) => ({ item, norm: normalizeLegacyOrder(item, idx) }))
          .reverse()
          .slice(0, 8)
          .map(({ item, norm }) => {
            const dt = item.timestamp
              ? new Date(item.timestamp).toLocaleDateString('de-DE', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                })
              : 'Aktuell';
            const syncTxt = item.forwardedAt
              ? '<span class="badge-alpha">Stufe 1/5 &middot; Datei-Vorprüfung läuft</span>'
              : '<span class="badge-dev">Lokal vorgemerkt</span>';
            const woRowsHtml = norm.workOrders
              .map(
                (w, wIdx) => `<div class="account-workorder-row">
                  <span class="account-workorder-pos">Pos. ${w.pos || wIdx + 1}</span>
                  <div class="account-workorder-cell">
                    <strong>Was (Modell / Umfang)</strong>
                    <span>${escHtml(w.itemLabel || '-')}</span>
                  </div>
                  <div class="account-workorder-cell">
                    <strong>Arbeitsauftrag (Leistung)</strong>
                    <span>${escHtml(w.taskLabel || '-')}</span>
                  </div>
                  <div class="account-workorder-cell account-workorder-for">
                    <strong>Wofür (Zielformat)</strong>
                    <span>${escHtml(w.targetFor || '-')}</span>
                  </div>
                  <span class="account-workorder-coins">${
                    Number(w.coins) > 0 ? `${Number(w.coins).toLocaleString('de-DE')} M.` : 'Vorprüfung'
                  }</span>
                </div>`
              )
              .join('');

            const extraNoteHtml = norm.userNotes
              ? `<div class="account-order-note"><strong>Dein Hinweis / Link:</strong> ${escHtml(
                  norm.userNotes.slice(0, 220)
                )}${norm.userNotes.length > 220 ? '...' : ''}</div>`
              : '';

            return `<div class="account-order-card">
              <div class="account-order-card-head">
                <div class="account-order-title-wrap">
                  <span class="account-order-id">#${escHtml(norm.orderId)}</span>
                  <strong style="color:#fff; font-size:0.93rem;">${escHtml(norm.projectTitle)}</strong>
                </div>
                ${syncTxt}
              </div>
              <div class="account-order-submeta">
                <span><strong>Rahmen:</strong> ${escHtml(norm.orderMode)}</span>
                <span><strong>Umfang:</strong> ${norm.workOrders.length} ${
              norm.workOrders.length === 1 ? 'Arbeitsauftrag' : 'Arbeitsaufträge'
            }${norm.totalCoins > 0 ? ` &middot; ${norm.totalCoins.toLocaleString('de-DE')} Münzen Richtwert` : ''}</span>
                <span><strong>Eingereicht:</strong> ${escHtml(dt)} (${escHtml(item.email || '')})</span>
                <span>Rein digitaler Download</span>
              </div>
              <div class="account-workorder-list">
                ${woRowsHtml}
              </div>
              ${extraNoteHtml}
            </div>`;
          })
          .join('');
      }
    }
  }

  window.addEventListener('schmiede:leads-updated', renderAccountState);

  // Login-Formular
  const loginForm = document.getElementById('account-login-form');
  const loginFeedback = document.getElementById('account-login-feedback');
  if (loginForm && loginFeedback) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (document.getElementById('login-email')?.value || '').trim();
      const pw = (document.getElementById('login-password')?.value || '').trim();
      if (!email || !pw) return;

      // Offizieller Alpha-Vorschau-Schlüssel zum Prüfen des Kundenbereichs
      if (pw.toUpperCase() === 'SCHMIEDE-ALPHA') {
        saveSession({
          email,
          name: email.split('@')[0],
          mode: 'preview',
          loginAt: new Date().toISOString(),
        });
        loginFeedback.className = 'account-feedback';
        loginForm.reset();
        return;
      }

      loginFeedback.className = 'account-feedback is-info';
      loginFeedback.innerHTML =
        '<strong>Hinweis zur geschlossenen Alpha-Kontofreischaltung:</strong> Zu dieser Kombination ist aktuell noch kein freigeschaltetes Passwort-Konto hinterlegt. Persönliche Kundenkonten für den Download-Tresor werden in der Alpha nach kurzer Vorprüfung deiner 3D-Dateien freigeschaltet. ' +
        'Wechsle zum Reiter <a href="#acct-pane-register" id="inline-jump-register" style="font-weight:700; text-decoration:underline;">Konto / Alpha-Zugang anfordern</a> oder öffne unten die unverbindliche Kundenbereich-Vorschau.';
      document.getElementById('inline-jump-register')?.addEventListener('click', (ev) => {
        ev.preventDefault();
        activateAccountTab('register');
      });
    });
  }

  // Vorschau-Button für den Kundenbereich
  const btnPreviewDash = document.getElementById('btn-open-alpha-preview');
  if (btnPreviewDash) {
    btnPreviewDash.addEventListener('click', () => {
      const typedEmail = (document.getElementById('login-email')?.value || '').trim();
      saveSession({
        email: typedEmail || 'vorschau@baalphemor-gaming.de',
        name: 'Alpha-Gastvorschau',
        mode: 'preview',
        loginAt: new Date().toISOString(),
      });
    });
  }

  // Konto- / Alpha-Zugangs-Registrierung (echte Übermittlung an BAALPHEMOR-Backend)
  const registerForm = document.getElementById('account-register-form');
  const registerFeedback = document.getElementById('account-register-feedback');
  if (registerForm && registerFeedback) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('reg-name')?.value || '').trim();
      const email = (document.getElementById('reg-email')?.value || '').trim();
      const tier = document.getElementById('reg-account-type')?.value || 'Privates Kundenkonto (Alpha)';
      const hp = (document.getElementById('reg-hp-website')?.value || '').trim();
      if (!name || !email) return;

      const submitBtn = registerForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      let apiOk = false;
      const waiverOk = Boolean(document.getElementById('reg-waiver-confirm')?.checked);
      const consentTs = new Date().toISOString();
      const note = `[Kundenkonto-Freischaltung angefordert: ${tier}] [§ 356 Abs. 4/5 BGB Kenntnis bestätigt: ${waiverOk ? consentTs : 'nein'}] Rein digitale 3D-Dateiaufbereitung (kein physischer Druck).`;
      try {
        const res = await fetch(WAITLIST_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            source: 'baalphemor-gaming.de/vtt-schmiede (Kundenkonto)',
            interests: ['Kundenkonto-Registrierung (Alpha)', tier],
            games: ['VTT-Schmiede'],
            note,
            website: hp,
          }),
        });
        apiOk = res.ok;
      } catch (_) {}

      if (submitBtn) submitBtn.disabled = false;
      registerForm.reset();

      saveSession({
        email,
        name,
        mode: 'registered_pending',
        accountTier: tier,
        registeredAt: consentTs,
        registrationForwarded: apiOk,
        loginAt: new Date().toISOString(),
      });
    });
  }

  // Passwort / Zugangslink zurücksetzen
  const recoverForm = document.getElementById('account-recover-form');
  const recoverFeedback = document.getElementById('account-recover-feedback');
  if (recoverForm && recoverFeedback) {
    recoverForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = (document.getElementById('recover-email')?.value || '').trim();
      if (!email) return;

      const submitBtn = recoverForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        await fetch(WAITLIST_API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Konto-Zugangshilfe',
            email,
            source: 'baalphemor-gaming.de/vtt-schmiede (Passwort-Hilfe)',
            interests: ['Zugangslink / Passwort zurücksetzen'],
            games: ['VTT-Schmiede'],
            note: '[Anforderung eines neuen Zugangslinks für das VTT-Schmiede Kundenkonto]',
            website: '',
          }),
        });
      } catch (_) {}

      if (submitBtn) submitBtn.disabled = false;
      recoverFeedback.className = 'account-feedback is-ok';
      recoverFeedback.textContent =
        'Anfrage übermittelt: Sofern zu dieser E-Mail-Adresse ein freigeschaltetes Alpha-Kundenkonto besteht, senden wir dir einen neuen Zugangslink zu.';
      recoverForm.reset();
    });
  }

  // Abmelden & lokale DSGVO-Löschung im Dashboard
  document.getElementById('btn-account-logout')?.addEventListener('click', () => {
    clearSession();
  });

  document.getElementById('btn-acct-wipe-local')?.addEventListener('click', () => {
    wipeAllLocalSiteData();
  });

  renderAccountState();

  // 6. Einzelne 8er-Referenzgalerie + dynamische Vollbild-Lightbox
  const galleryThumbs = Array.from(document.querySelectorAll('.showcase-thumb-item'));
  const mainImg = document.getElementById('showcase-main-img');
  const mainCaption = document.getElementById('showcase-main-caption');
  const modalImg = document.getElementById('modal-showcase-img');
  const modalTitle = document.getElementById('modal-showcase-title');

  function activateShowcaseExample(idx) {
    const thumb = galleryThumbs[idx];
    if (!thumb) return;
    const src = thumb.getAttribute('data-src');
    const title = thumb.getAttribute('data-title');
    const caption = thumb.getAttribute('data-caption');

    galleryThumbs.forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (mainImg && src) {
      mainImg.src = src;
      if (title) mainImg.alt = title;
    }
    if (mainCaption && caption) mainCaption.textContent = caption;
    if (modalImg && src) {
      modalImg.src = src;
      if (title) modalImg.alt = title;
    }
    if (modalTitle && title) modalTitle.textContent = title;
  }

  galleryThumbs.forEach((thumb, idx) => {
    thumb.addEventListener('click', () => activateShowcaseExample(idx));
  });

  // 7. Direkte Shop-Übergabe (?asset=... aus dem BAALPHEMOR GAMING 2D-/3D-Shop)
  try {
    const params = new URLSearchParams(window.location.search);
    const shopAsset = (params.get('asset') || '').trim();
    if (shopAsset) {
      const titleInput = document.getElementById('beta-project-title');
      const modeSelect = document.getElementById('beta-order-mode');
      const itemInput = document.getElementById('wo-item-name');
      const notesArea = document.getElementById('beta-model-notes');
      if (titleInput && !titleInput.value) {
        titleInput.value = `Wunsch-Umbau: ${shopAsset}`.slice(0, 110);
      }
      if (modeSelect) {
        const shopOpt = Array.from(modeSelect.options).find((o) => o.value.includes('Shop-Asset'));
        if (shopOpt) modeSelect.value = shopOpt.value;
      }
      const deliverySelect = document.getElementById('beta-file-delivery-mode');
      const urlWrap = document.getElementById('beta-cloud-url-wrap');
      if (deliverySelect) {
        const noUploadOpt = Array.from(deliverySelect.options).find((o) => o.value.includes('Kein eigener Datei-Upload'));
        if (noUploadOpt) deliverySelect.value = noUploadOpt.value;
      }
      if (urlWrap) urlWrap.style.opacity = '0.45';
      if (itemInput && !itemInput.value) {
        itemInput.value = shopAsset.slice(0, 90);
      }
      if (notesArea && !notesArea.value) {
        notesArea.placeholder = `Beschreibe kurz deinen Änderungswunsch zu „${shopAsset}“ (z. B. Wunschfarben, anderes VTT-Format, Zusatz-Item oder Maßstab)...`;
      }
    }
  } catch (_) {}
});
