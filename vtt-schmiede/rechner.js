// ========================================================
// BAALPHEMOR GAMING — VTT-SCHMIEDE BEISPIELRECHNER (vtt-schmiede/rechner.html)
// 100 % lokal im Browser · Nahtlose Übergabe von/zur Preistabelle & Auftragsformular
// ========================================================

(() => {
  const DRAFT_CALC_KEY = 'miniaturen_schmiede_calc_draft_v1';
  const PENDING_WORKORDERS_KEY = 'miniaturen_schmiede_pending_calc_v1';

  const COIN_PACKS = [
    { id: 'pack_600', name: 'Schnupper-Beutel (600 Münzen · 8,5 % Rabatt)', coins: 600, eur: 5.49 },
    { id: 'pack_1500', name: 'Heldengruppen-Beutel (1.500 Münzen · 10 % Rabatt)', coins: 1500, eur: 13.49 },
    { id: 'pack_5000', name: 'Schlachtzug-Truhe (5.000 Münzen · 16 % Rabatt)', coins: 5000, eur: 41.99 },
    { id: 'pack_20000', name: 'Armee-Schatzkammer (20.000 Münzen · 25,5 % Rabatt)', coins: 20000, eur: 149.00 },
  ];

  const TIER_META = {
    base: { label: 'Grundpreis (Basis / Rein-Clay)' },
    sundrop: { label: 'Mit Knochen-Sundrop' },
    extra_colors: { label: '+ Zusatzfarben (2–4 Farbzonen)' },
    full_recolor: { label: 'Komplette Farbumgestaltung (Wunschfarben)' },
    remodel_pose: { label: 'Umbau / Neumodellierung (Armhaltung, Waffe, Pose)' },
  };

  const SERVICES = {
    std_vtt: {
      label: 'Druck-.STL -> Foundry VTT & TTS (Standard 25–32 mm)',
      itemUnit: 'Standard-Helden / Infanterie (25–32 mm)',
      targetFor: 'Foundry VTT & Tabletop Simulator (.GLB + 2D-Token)',
      isFigure: true,
      tiers: { base: 100, sundrop: 100, extra_colors: 200, full_recolor: 350, remodel_pose: 500 },
    },
    large_vtt: {
      label: 'Druck-.STL -> Foundry VTT & TTS (Große Kreatur 40–50 mm)',
      itemUnit: 'Oger / Kavallerie / Große Kreaturen (40–50 mm)',
      targetFor: 'Foundry VTT & Tabletop Simulator (.GLB + 2D-Token)',
      isFigure: true,
      tiers: { base: 150, sundrop: 150, extra_colors: 250, full_recolor: 400, remodel_pose: 600 },
    },
    colossus_vtt: {
      label: 'Druck-.STL -> Foundry VTT & TTS (Riesen & Drachen >60 mm)',
      itemUnit: 'Riesen / Drachen / Großmodelle (>60 mm)',
      targetFor: 'Foundry VTT & Tabletop Simulator (2K-Boss-Aufbereitung)',
      isFigure: true,
      tiers: { base: 250, sundrop: 250, extra_colors: 400, full_recolor: 550, remodel_pose: 850 },
    },
    living_mini: {
      label: 'Living-Miniature Mikro-Animation (Foundry VTT 3D)',
      itemUnit: 'Figur mit Living-Miniature Animation',
      targetFor: 'Foundry VTT (3D-Canvas .GLB inkl. Atem & Waffenruhe)',
      isFigure: true,
      tiers: { base: 150, sundrop: 250, extra_colors: 350, full_recolor: 500, remodel_pose: 650 },
    },
    tisch_set: {
      label: 'Tisch-Zubehör-Set (Marker, Flaggen oder Dungeon-Möbel — VTT + .STL)',
      itemUnit: 'Tisch-Zubehör-Set (Marker / Flaggen / Möbel)',
      targetFor: 'Eigener 3D-Drucker (.STL) + Foundry VTT & Tabletop Simulator',
      isFigure: false,
      tiers: { base: 100, sundrop: 150, extra_colors: 200, full_recolor: 300, remodel_pose: 450 },
    },
    prop_stl: {
      label: 'Individuelle Gegenstände & Gelände-Props (VTT + 3D-Druck-.STL)',
      itemUnit: 'Gegenstände / Gelände-Props (VTT + .STL)',
      targetFor: 'Gegenstände & Gelände: Eigener 3D-Drucker (.STL) + VTT',
      isFigure: false,
      tiers: { base: 150, sundrop: 200, extra_colors: 250, full_recolor: 400, remodel_pose: 550 },
    },
  };

  const PRESETS = {
    party5: [
      { serviceId: 'std_vtt', tier: 'sundrop', qty: 5 },
    ],
    hero_deluxe: [
      { serviceId: 'living_mini', tier: 'full_recolor', qty: 1 },
    ],
    remodel_print: [
      { serviceId: 'std_vtt', tier: 'remodel_pose', qty: 1 },
      { serviceId: 'prop_stl', tier: 'base', qty: 1 },
    ],
    campaign_warband: [
      { serviceId: 'std_vtt', tier: 'sundrop', qty: 8 },
      { serviceId: 'large_vtt', tier: 'extra_colors', qty: 2 },
      { serviceId: 'colossus_vtt', tier: 'sundrop', qty: 1 },
      { serviceId: 'tisch_set', tier: 'sundrop', qty: 1 },
    ],
  };

  let rows = [];
  let promoBonusPct = 0;
  let promoCodeName = '';
  let rowSeq = 1;

  const esc = (s) =>
    String(s || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[c]));

  function loadInitialRows() {
    const params = new URLSearchParams(window.location.search);
    const selParam = params.get('sel');
    if (selParam) {
      const parsed = selParam
        .split(',')
        .map((chunk) => chunk.trim().split(':'))
        .filter(([sid, tier, q]) => SERVICES[sid] && SERVICES[sid].tiers[tier] && Number(q) > 0)
        .map(([sid, tier, q]) => ({
          id: `r_${rowSeq++}`,
          serviceId: sid,
          tier,
          qty: Math.min(500, Math.max(1, parseInt(q, 10) || 1)),
        }));
      if (parsed.length > 0) {
        rows = parsed;
        return;
      }
    }

    try {
      const savedRaw = sessionStorage.getItem(DRAFT_CALC_KEY);
      if (savedRaw) {
        const draft = JSON.parse(savedRaw);
        const fromDraft = [];
        Object.entries(draft || {}).forEach(([sid, cfg]) => {
          if (SERVICES[sid] && cfg && cfg.checked && Number(cfg.qty) > 0) {
            const tier = SERVICES[sid].tiers[cfg.tier] ? cfg.tier : 'sundrop';
            fromDraft.push({
              id: `r_${rowSeq++}`,
              serviceId: sid,
              tier,
              qty: Math.min(500, Math.max(1, parseInt(cfg.qty, 10) || 1)),
            });
          }
        });
        if (fromDraft.length > 0) {
          rows = fromDraft;
          return;
        }
      }
    } catch (_) {}

    rows = [
      { id: `r_${rowSeq++}`, serviceId: 'std_vtt', tier: 'sundrop', qty: 4 },
      { id: `r_${rowSeq++}`, serviceId: 'std_vtt', tier: 'full_recolor', qty: 1 },
    ];
  }

  function renderRows() {
    const listEl = document.getElementById('rechner-rows-list');
    if (!listEl) return;

    listEl.innerHTML = rows
      .map((row) => {
        const svc = SERVICES[row.serviceId] || SERVICES.std_vtt;
        const unitCoins = svc.tiers[row.tier] || 100;
        const lineCoins = unitCoins * row.qty;
        const lineEur = (lineCoins / 100).toFixed(2).replace('.', ',');

        const serviceOpts = Object.entries(SERVICES)
          .map(
            ([sid, meta]) =>
              `<option value="${esc(sid)}" ${sid === row.serviceId ? 'selected' : ''}>${esc(meta.label)}</option>`
          )
          .join('');

        const tierOpts = Object.entries(TIER_META)
          .map(([tKey, tMeta]) => {
            const cVal = svc.tiers[tKey] || 100;
            const eurVal = (cVal / 100).toFixed(2).replace('.', ',');
            const prefix = tKey === 'remodel_pose' ? 'ab ' : '';
            return `<option value="${esc(tKey)}" ${tKey === row.tier ? 'selected' : ''}>${esc(tMeta.label)} (${prefix}${eurVal} € / ${cVal} M.)</option>`;
          })
          .join('');

        return `
          <div class="rechner-builder-row" data-row-id="${esc(row.id)}">
            <div>
              <select class="rechner-tier-select js-row-service" data-id="${esc(row.id)}" aria-label="Leistung auswählen">
                ${serviceOpts}
              </select>
            </div>
            <div>
              <select class="rechner-tier-select js-row-tier" data-id="${esc(row.id)}" aria-label="Ausführungsstufe auswählen">
                ${tierOpts}
              </select>
            </div>
            <div>
              <input type="number" class="calc-qty-input js-row-qty" data-id="${esc(row.id)}" min="0" max="500" value="${row.qty}" style="width:100%;" aria-label="Stückzahl">
            </div>
            <div style="display:flex; align-items:center; justify-content:flex-end; gap:8px;">
              <span class="rechner-line-eur">${lineEur} &euro;</span>
              <button type="button" class="work-order-remove js-row-del" data-id="${esc(row.id)}" title="Zeile entfernen" ${rows.length <= 1 ? 'disabled style="opacity:0.35; cursor:default;"' : ''}>&times;</button>
            </div>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('.js-row-service').forEach((sel) => {
      sel.addEventListener('change', () => {
        const target = rows.find((r) => r.id === sel.getAttribute('data-id'));
        if (!target) return;
        target.serviceId = sel.value;
        if (!SERVICES[target.serviceId]?.tiers[target.tier]) {
          target.tier = 'sundrop';
        }
        renderRows();
        recalcSummary();
      });
    });

    listEl.querySelectorAll('.js-row-tier').forEach((sel) => {
      sel.addEventListener('change', () => {
        const target = rows.find((r) => r.id === sel.getAttribute('data-id'));
        if (!target) return;
        target.tier = sel.value;
        renderRows();
        recalcSummary();
      });
    });

    listEl.querySelectorAll('.js-row-qty').forEach((inp) => {
      inp.addEventListener('input', () => {
        const target = rows.find((r) => r.id === inp.getAttribute('data-id'));
        if (!target) return;
        target.qty = Math.max(0, Math.min(500, parseInt(inp.value, 10) || 0));
        const rowEl = inp.closest('.rechner-builder-row');
        const eurEl = rowEl?.querySelector('.rechner-line-eur');
        if (eurEl) {
          const svc = SERVICES[target.serviceId] || SERVICES.std_vtt;
          const lineCoins = (svc.tiers[target.tier] || 100) * target.qty;
          eurEl.innerHTML = `${(lineCoins / 100).toFixed(2).replace('.', ',')} &euro;`;
        }
        recalcSummary();
      });
    });

    listEl.querySelectorAll('.js-row-del').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (rows.length <= 1) return;
        const rid = btn.getAttribute('data-id');
        rows = rows.filter((r) => r.id !== rid);
        renderRows();
        recalcSummary();
      });
    });
  }

  function recalcSummary() {
    let totalFigures = 0;
    let totalSets = 0;
    let totalCoins = 0;
    let hasExtraColors = false;
    let hasFullRecolor = false;
    let hasRemodel = false;
    let hasLiving = false;
    let hasSupports = false;

    rows.forEach((r) => {
      if (r.qty <= 0) return;
      const svc = SERVICES[r.serviceId] || SERVICES.std_vtt;
      const unitCoins = svc.tiers[r.tier] || 100;
      totalCoins += unitCoins * r.qty;
      if (svc.isFigure) totalFigures += r.qty;
      else totalSets += r.qty;

      if (r.tier === 'extra_colors') hasExtraColors = true;
      if (r.tier === 'full_recolor') hasFullRecolor = true;
      if (r.tier === 'remodel_pose') hasRemodel = true;
      if (r.serviceId === 'living_mini') hasLiving = true;
      if (r.serviceId === 'prop_stl') hasSupports = true;
    });

    const totalWorkpieces = totalFigures + totalSets;
    const directEur = totalCoins === 0 ? 0 : Math.max(2.99, totalCoins / 100);

    const bonusMul = 1 + promoBonusPct / 100;
    let chosenPack = COIN_PACKS[0];
    let packMultiplier = 1;

    if (totalCoins > 0) {
      const fitting = COIN_PACKS.find((p) => Math.floor(p.coins * bonusMul) >= totalCoins);
      if (fitting) {
        chosenPack = fitting;
      } else {
        chosenPack = COIN_PACKS[COIN_PACKS.length - 1];
        packMultiplier = Math.ceil(totalCoins / Math.floor(chosenPack.coins * bonusMul));
      }
    }

    const totalPackCoins = Math.floor(chosenPack.coins * packMultiplier * bonusMul);
    const totalPackEur = chosenPack.eur * packMultiplier;
    const leftoverCoins = Math.max(0, totalPackCoins - totalCoins);
    const effPer100 = (totalPackEur / (totalPackCoins / 100)).toFixed(2).replace('.', ',');

    document.getElementById('r-total-models').textContent =
      `${totalWorkpieces} ${totalWorkpieces === 1 ? 'Modell / Set' : 'Modelle / Sets'}`;
    document.getElementById('r-total-coins').textContent =
      `${totalCoins.toLocaleString('de-DE')} Münzen`;
    document.getElementById('r-direct-eur').textContent =
      `${directEur.toFixed(2).replace('.', ',')} €`;
    document.getElementById('r-pack-eur').textContent =
      `${totalPackEur.toFixed(2).replace('.', ',')} €`;

    const packPrefix = packMultiplier > 1 ? `${packMultiplier}× ` : '';
    const promoSuffix = promoBonusPct > 0 ? ` + ${promoBonusPct} % Bonus (${promoCodeName})` : '';
    document.getElementById('r-pack-name').textContent =
      `Empfehlung: ${packPrefix}${chosenPack.name}${promoSuffix}`;
    document.getElementById('r-pack-savings').innerHTML =
      `Effektiv nur <strong>${effPer100} €</strong> je 100 Münzen — und dir bleiben <strong>${leftoverCoins.toLocaleString('de-DE')} Münzen</strong> dauerhaft als Guthaben erhalten.`;

    const timeParts = ['bis zu 72 Std. Regelzeit'];
    if (hasExtraColors && !hasFullRecolor) timeParts.push('+ 24 Std. (Zusatzfarben)');
    if (hasFullRecolor) timeParts.push('+ 48 Std. (manuelle Wunschfarben-Prüfung)');
    if (hasRemodel) timeParts.push('+ 48–72 Std. (Umbau Armhaltung/Pose)');
    if (hasLiving) timeParts.push('+ Living-Miniature Rigging');
    if (hasSupports) timeParts.push('+ Druck-Meshprüfung (Gegenstände/Gelände)');
    if (totalFigures > 15) {
      const extraWaves = Math.ceil((totalFigures - 15) / 25);
      timeParts.push(`+ ${extraWaves * 24}–${extraWaves * 48} Std. (Großauftrag in Wellen)`);
    }
    document.getElementById('r-turnaround-text').textContent = timeParts.join(' ');

    const bulkWarn = document.getElementById('r-bulk-warning');
    if (bulkWarn) {
      bulkWarn.classList.toggle('is-visible', totalFigures > 15 || hasRemodel || totalCoins >= 5000);
    }
  }

  function transferToMainOrderForm() {
    let totalFigures = 0;
    let totalSets = 0;
    let hasRemodel = false;
    const workOrders = [];

    rows.forEach((r) => {
      if (r.qty <= 0) return;
      const svc = SERVICES[r.serviceId] || SERVICES.std_vtt;
      const unitCoins = svc.tiers[r.tier] || 100;
      const tierLabel = TIER_META[r.tier]?.label || r.tier;

      if (svc.isFigure) totalFigures += r.qty;
      else totalSets += r.qty;
      if (r.tier === 'remodel_pose') hasRemodel = true;

      workOrders.push({
        itemLabel: `${r.qty}× ${svc.itemUnit}`,
        taskLabel: `${svc.label} · ${tierLabel}`,
        targetFor: svc.targetFor,
        coins: unitCoins * r.qty,
      });
    });

    const titleParts = [];
    if (totalFigures > 0) titleParts.push(`${totalFigures} ${totalFigures === 1 ? 'Figur' : 'Figuren'}`);
    if (totalSets > 0) titleParts.push(`${totalSets} Zubehör-Set${totalSets > 1 ? 's' : ''}`);

    try {
      sessionStorage.setItem(
        PENDING_WORKORDERS_KEY,
        JSON.stringify({
          workOrders,
          projectTitle: titleParts.length ? `Kalkulation: ${titleParts.join(' + ')}` : 'Auftrag aus Beispielrechner',
          totalFigures,
          totalWorkpieces: totalFigures + totalSets,
          hasRemodel,
        })
      );
    } catch (_) {}

    window.location.href = './#alpha-test';
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadInitialRows();
    renderRows();
    recalcSummary();

    document.getElementById('btn-add-rechner-row')?.addEventListener('click', () => {
      rows.push({ id: `r_${rowSeq++}`, serviceId: 'std_vtt', tier: 'sundrop', qty: 1 });
      renderRows();
      recalcSummary();
    });

    document.getElementById('btn-reset-rechner')?.addEventListener('click', () => {
      document.querySelectorAll('.example-preset-btn').forEach((b) => b.classList.remove('is-active'));
      rows = [{ id: `r_${rowSeq++}`, serviceId: 'std_vtt', tier: 'sundrop', qty: 1 }];
      renderRows();
      recalcSummary();
    });

    document.querySelectorAll('.example-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-preset');
        const tpl = PRESETS[key];
        if (!tpl) return;
        document.querySelectorAll('.example-preset-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        rows = tpl.map((item) => ({
          id: `r_${rowSeq++}`,
          serviceId: item.serviceId,
          tier: item.tier,
          qty: item.qty,
        }));
        renderRows();
        recalcSummary();
      });
    });

    document.getElementById('btn-rechner-apply-promo')?.addEventListener('click', () => {
      const raw = (document.getElementById('rechner-promo-input')?.value || '').trim().toUpperCase();
      const fb = document.getElementById('rechner-promo-feedback');
      if (!fb) return;

      const validCodes = {
        SCHMIEDESTART: 10,
        BAAL10: 10,
        AURITAN: 15,
      };

      if (validCodes[raw]) {
        promoBonusPct = validCodes[raw];
        promoCodeName = raw;
        fb.style.color = '#4ade80';
        fb.textContent = `Aktionscode „${raw}“ aktiv: +${validCodes[raw]} % Extra-Schmiedemünzen auf jedes Münzpaket.`;
        fb.style.display = 'block';
      } else {
        promoBonusPct = 0;
        promoCodeName = '';
        fb.style.color = '#fca5a5';
        fb.textContent = raw
          ? `Code „${raw}“ nicht erkannt. Zum Testen verfügbar: SCHMIEDESTART (+10 % Bonus-Münzen).`
          : 'Bitte gib einen Aktionscode ein (z. B. SCHMIEDESTART).';
        fb.style.display = 'block';
      }
      recalcSummary();
    });

    document.getElementById('btn-rechner-transfer-main')?.addEventListener('click', transferToMainOrderForm);
  });
})();
