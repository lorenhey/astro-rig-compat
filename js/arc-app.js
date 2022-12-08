/**
 * astro-rig-compat — Web Interface Controller (v2.0.0)
 * Public Domain — CC0 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/)
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'arc-theme';
  let currentRig = null;
  let currentEval = null;
  let noticeTimer = null;

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initApp();
  });

  /* ------------------------------------------------------------------
   * Theme management: System (default) / Dark (pure black) / Light (pure white)
   * ------------------------------------------------------------------ */
  function initTheme() {
    const saved = getStoredTheme();
    applyTheme(saved, false);

    const buttons = document.querySelectorAll('[data-theme-choice]');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const choice = btn.dataset.themeChoice;
        applyTheme(choice, true);
      });
    });

    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => {
        if (getStoredTheme() === 'system') {
          renderAllCharts();
        }
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  function getStoredTheme() {
    try {
      const v = localStorage.getItem(THEME_STORAGE_KEY);
      if (v === 'dark' || v === 'light' || v === 'system') return v;
    } catch (_) {
      // ignore storage errors
    }
    return 'system';
  }

  function applyTheme(choice, persist) {
    const valid = (choice === 'dark' || choice === 'light') ? choice : 'system';
    if (valid === 'system') {
      document.documentElement.removeAttribute('data-theme');
      if (persist) {
        try { localStorage.removeItem(THEME_STORAGE_KEY); } catch (_) {}
      }
    } else {
      document.documentElement.setAttribute('data-theme', valid);
      if (persist) {
        try { localStorage.setItem(THEME_STORAGE_KEY, valid); } catch (_) {}
      }
    }

    document.querySelectorAll('[data-theme-choice]').forEach(btn => {
      const active = btn.dataset.themeChoice === valid;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });

    // Redraw canvases on next frame so computed CSS variables match the active theme
    window.requestAnimationFrame(() => renderAllCharts());
  }

  /* ------------------------------------------------------------------
   * Application initialization
   * ------------------------------------------------------------------ */
  function initApp() {
    const select = document.getElementById('rigSelect');
    if (select && window.ARCCatalog) {
      select.innerHTML = '';
      window.ARCCatalog.getAllRigs().forEach(r => {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = r.name;
        select.appendChild(opt);
      });
      select.addEventListener('change', (e) => loadRig(e.target.value));
    }

    initFileUpload();

    const btnExport = document.getElementById('btnExportJson');
    if (btnExport) btnExport.addEventListener('click', () => exportJson(currentRig));

    const btnCopy = document.getElementById('btnCopySummary');
    if (btnCopy) btnCopy.addEventListener('click', copyReportToClipboard);

    const spacerForm = document.getElementById('spacerSolverForm');
    if (spacerForm) {
      spacerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runSpacerSolver();
      });
    }

    const btnUseDeficit = document.getElementById('btnUseRigDeficit');
    if (btnUseDeficit) {
      btnUseDeficit.addEventListener('click', () => {
        if (!currentEval || !currentEval.summary || currentEval.summary.backfocusDelta === null) {
          showNotice('Current rig does not have a computable backfocus deficit.');
          return;
        }
        const deficit = -currentEval.summary.backfocusDelta;
        if (deficit <= 0) {
          showNotice(`Current rig does not lack backfocus (Delta = ${currentEval.summary.backfocusDelta.toFixed(2)} mm).`);
          return;
        }
        const distIn = document.getElementById('solverDistInput');
        const tolIn = document.getElementById('solverTolInput');
        if (distIn) distIn.value = deficit.toFixed(2);
        if (tolIn && currentEval.summary.toleranceMm !== null) {
          tolIn.value = currentEval.summary.toleranceMm.toFixed(2);
        }
        runSpacerSolver();
      });
    }

    const adapterForm = document.getElementById('adapterSolverForm');
    if (adapterForm) {
      adapterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runAdapterSolver();
      });
    }

    if (window.ARCCatalog) {
      loadRig('refractor-80-aps-c');
    }

    // Run both solvers once with default inputs so the tables are immediately useful
    runSpacerSolver();
    runAdapterSolver();

    window.addEventListener('resize', debounce(() => renderAllCharts(), 150));
  }

  function showNotice(message) {
    const el = document.getElementById('statusNotice');
    if (!el) return;
    el.textContent = message;
    if (noticeTimer) clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { el.textContent = ''; }, 6000);
  }

  function loadRig(id) {
    if (!window.ARCCatalog) return;
    currentRig = window.ARCCatalog.getRigById(id);
    updateUI();
  }

  function stateClass(state) {
    if (state === 'COMPATIBLE') return 'state-ok';
    if (state === 'COMPATIBLE WITH CONDITIONS') return 'state-cond';
    if (state === 'INCOMPATIBLE') return 'state-fail';
    return 'state-unk';
  }

  function stateTag(state) {
    if (state === 'COMPATIBLE') return '[OK]';
    if (state === 'COMPATIBLE WITH CONDITIONS') return '[COND]';
    if (state === 'INCOMPATIBLE') return '[FAIL]';
    if (state === 'UNKNOWN') return '[UNK]';
    return '[N/A]';
  }

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtVal(val, suffix = '') {
    if (val === null || val === undefined || Number.isNaN(val)) return 'UNKNOWN';
    return suffix ? `${val} ${suffix}` : String(val);
  }

  /* ------------------------------------------------------------------
   * Render complete technical sheet for active rig
   * ------------------------------------------------------------------ */
  function updateUI() {
    if (!currentRig || !window.ARCEngine) return;
    currentEval = window.ARCEngine.evaluateRig(currentRig);

    renderVerdictAndSummary();
    renderConnectionsTable();
    renderBackfocusTable();
    renderSensorTable();
    renderBudgetTables();
    renderDiagnostics();
    renderAllCharts();
  }

  function renderVerdictAndSummary() {
    const ev = currentEval;
    const sum = ev.summary || {};

    // Sidebar verdict
    const sideOverall = document.getElementById('sideOverall');
    if (sideOverall) {
      sideOverall.textContent = `${stateTag(ev.state)} ${ev.state}`;
      sideOverall.className = `verdict-code ${stateClass(ev.state)}`;
    }
    setSubCell('statusMech', ev.subsystems.mechanical);
    setSubCell('statusOpt', ev.subsystems.optical);
    setSubCell('statusPow', ev.subsystems.power);
    setSubCell('statusMnt', ev.subsystems.mounting);

    // Main title & description
    setText('rigTitle', currentRig.name || 'Custom Rig');
    setText('rigDesc', currentRig.description || 'Custom user-supplied JSON rig configuration.');

    // Main verdict strip (no arbitrary percentage score)
    const mainVerdict = document.getElementById('mainVerdictState');
    if (mainVerdict) {
      mainVerdict.textContent = `${stateTag(ev.state)} ${ev.state}`;
      mainVerdict.className = `verdict-code ${stateClass(ev.state)}`;
    }
    const errCount = ev.issues.filter(i => i.severity === 'ERROR').length;
    const unkCount = ev.issues.filter(i => i.severity === 'UNKNOWN').length;
    const warnCount = ev.issues.filter(i => i.severity === 'WARNING').length;
    setText(
      'mainVerdictCounts',
      `${errCount} error(s), ${unkCount} unknown(s), ${warnCount} warning(s) across ${Object.keys(currentRig.components || {}).length} component(s)`
    );

    // Spec sheet summary table
    const scope = Object.values(currentRig.components).find(c => c.type === 'telescope') || {};
    const corr = Object.values(currentRig.components).find(c => ['reducer', 'flattener', 'corrector'].includes(c.type)) || null;
    const cam = Object.values(currentRig.components).find(c => c.type === 'camera') || {};
    const mount = Object.values(currentRig.components).find(c => c.type === 'mount') || {};
    const psu = Object.values(currentRig.components).find(c => c.type === 'power_supply') || {};

    const fInfo = sum.nativeFRatio !== null
      ? (sum.effectiveFRatio !== null && sum.effectiveFRatio !== sum.nativeFRatio
        ? `f/${sum.nativeFRatio} native -> f/${sum.effectiveFRatio} eff`
        : `f/${sum.nativeFRatio}`)
      : 'UNKNOWN';

    const specBody = document.getElementById('rigSpecTableBody');
    if (specBody) {
      const rows = [
        ['Telescope', scope.model || 'NONE', `${fmtVal(sum.apertureMm, 'mm')} / ${fmtVal(sum.focalLengthMm, 'mm')} (${fInfo})`],
        [
          'Corrector / Reducer',
          corr ? (corr.model || corr.id) : 'None in train',
          corr
            ? `Req BF: ${fmtVal(sum.totalBackfocusTarget, 'mm')} | Tol: ${sum.toleranceMm !== null ? '±' + sum.toleranceMm + ' mm' : 'UNKNOWN'} | Circle: ${fmtVal(sum.imageCircle, 'mm')}`
            : `Image circle: ${fmtVal(sum.imageCircle, 'mm')}`
        ],
        [
          'Camera',
          cam.model || 'NONE',
          `Sensor: ${sum.sensorWidth !== null && sum.sensorHeight !== null ? `${sum.sensorWidth} × ${sum.sensorHeight} mm (D = ${sum.sensorDiagonal} mm)` : 'UNKNOWN'} | Flange: ${cam.flange_focal_distance || 'UNKNOWN'}`
        ],
        [
          'Mount',
          mount.model || 'NONE',
          `Rated capacity: ${fmtVal(sum.mountCapacityKg, 'kg')} | Payload: ${sum.totalPayloadKg !== null ? `${sum.totalPayloadKg.toFixed(2)} kg (${sum.payloadRatioPct}%)` : 'UNKNOWN'}`
        ],
        [
          'Power Supply',
          psu.model || 'NONE',
          `Rating: ${fmtVal(sum.psuVoltage, 'V')} / ${fmtVal(sum.psuCapacityAmps, 'A')} (${sum.psuPolarity || 'polarity UNKNOWN'}) | Load: ${sum.totalContAmps !== null ? `${sum.totalContAmps.toFixed(2)} A cont / ${sum.totalPeakAmps.toFixed(2)} A peak` : 'UNKNOWN'}`
        ]
      ];
      specBody.innerHTML = rows.map(([k, m, s]) =>
        `<tr><th scope="row">${esc(k)}</th><td>${esc(m)}</td><td class="mono">${esc(s)}</td></tr>`
      ).join('');
    }
  }

  function setSubCell(id, state) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = `${stateTag(state)} ${state}`;
    el.className = `mono ${stateClass(state)}`;
  }

  function renderConnectionsTable() {
    const tbody = document.getElementById('connectionsTableBody');
    if (!tbody) return;
    const conns = currentEval.connections || [];
    if (conns.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="muted">No mechanical connections defined.</td></tr>';
      return;
    }
    tbody.innerHTML = conns.map(c => {
      const specDisplay = c.fromSpec === c.toSpec ? c.fromSpec : `${c.fromSpec} / ${c.toSpec}`;
      const gA = (c.fromGender || '?')[0].toUpperCase();
      const gB = (c.toGender || '?')[0].toUpperCase();
      const genderFull = `${c.fromGender} -> ${c.toGender}`;
      return `
        <tr>
          <td class="mono wrap-mono">${esc(c.fromComponent)}:${esc(c.fromPort)} &rarr; ${esc(c.toComponent)}:${esc(c.toPort)}</td>
          <td class="mono wrap-mono">${esc(specDisplay)}</td>
          <td class="mono" title="${esc(genderFull)}">${esc(gA)} &rarr; ${esc(gB)}</td>
          <td class="mono ${stateClass(c.state)}">${esc(stateTag(c.state))} ${esc(c.state)}</td>
          <td>${esc(c.reason)}</td>
        </tr>
      `;
    }).join('');
  }

  function renderBackfocusTable() {
    const tbody = document.getElementById('backfocusTableBody');
    const summaryEl = document.getElementById('backfocusSummaryLine');
    if (!tbody) return;

    const sum = currentEval.summary || {};
    const rows = currentEval.backfocusBreakdown || [];

    if (!sum.correctorId) {
      tbody.innerHTML = '<tr><td colspan="4" class="muted">No reducer, flattener, or coma corrector requiring a fixed sensor spacing in this rig.</td></tr>';
      if (summaryEl) summaryEl.textContent = 'Corrector spacing check: Not applicable (no corrector in optical path).';
      return;
    }

    const htmlRows = rows.map(r => `
      <tr>
        <td>${esc(r.model)} <span class="muted mono">(${esc(r.id)})</span></td>
        <td class="mono">${esc(r.role)}</td>
        <td class="mono num">${r.lengthMm !== null ? r.lengthMm.toFixed(2) + ' mm' : 'UNKNOWN'}</td>
        <td class="mono num">${r.shiftMm > 0 ? '-' + r.shiftMm.toFixed(2) + ' mm' : '0.00 mm'}</td>
      </tr>
    `);

    htmlRows.push(`
      <tr class="row-total">
        <th scope="row" colspan="2">Total mechanical path / Filter refractive shift</th>
        <td class="mono num">${sum.mechanicalBackfocus !== null ? sum.mechanicalBackfocus.toFixed(2) + ' mm' : 'UNKNOWN'}</td>
        <td class="mono num">${sum.filterShift > 0 ? '-' + sum.filterShift.toFixed(2) + ' mm' : '0.00 mm'}</td>
      </tr>
      <tr class="row-total">
        <th scope="row" colspan="2">Effective optical backfocus vs. Required (${fmtVal(sum.totalBackfocusTarget, 'mm')})</th>
        <td class="mono num">${sum.effectiveBackfocus !== null ? sum.effectiveBackfocus.toFixed(2) + ' mm' : 'UNKNOWN'}</td>
        <td class="mono num ${stateClass(currentEval.subsystems.optical)}">${sum.backfocusDelta !== null ? (sum.backfocusDelta > 0 ? '+' : '') + sum.backfocusDelta.toFixed(2) + ' mm' : 'UNKNOWN'}</td>
      </tr>
    `);
    tbody.innerHTML = htmlRows.join('');

    if (summaryEl) {
      if (sum.backfocusDelta === null) {
        summaryEl.textContent = 'Result: UNKNOWN — missing optical_length, flange_focal_distance, or required_backfocus.';
      } else {
        const tolLabel = sum.toleranceMm !== null ? `±${sum.toleranceMm.toFixed(2)} mm` : 'UNKNOWN (not declared)';
        let actionNote = 'Exact nominal match.';
        if (sum.backfocusDelta < -0.01) actionNote = `Missing ${Math.abs(sum.backfocusDelta).toFixed(2)} mm (add spacers).`;
        else if (sum.backfocusDelta > 0.01) actionNote = `Excess +${sum.backfocusDelta.toFixed(2)} mm (remove spacers).`;
        summaryEl.textContent = `Required: ${sum.totalBackfocusTarget.toFixed(2)} mm | Tolerance: ${tolLabel} | Effective: ${sum.effectiveBackfocus.toFixed(2)} mm | ${actionNote}`;
      }
    }
  }

  function renderSensorTable() {
    const tbody = document.getElementById('sensorTableBody');
    if (!tbody) return;
    const sum = currentEval.summary || {};
    const ratio = (sum.imageCircle !== null && sum.sensorDiagonal !== null && sum.sensorDiagonal > 0)
      ? (sum.imageCircle / sum.sensorDiagonal)
      : null;

    let verdictText = 'UNKNOWN';
    let vClass = 'state-unk';
    if (ratio !== null) {
      if (ratio >= 1.0) {
        verdictText = 'Covered (sensor diagonal <= corrected image circle)';
        vClass = 'state-ok';
      } else {
        verdictText = 'Vignetted corners (sensor diagonal > corrected image circle)';
        vClass = 'state-cond';
      }
    }

    tbody.innerHTML = `
      <tr>
        <td class="mono">${sum.sensorWidth !== null && sum.sensorHeight !== null ? `${sum.sensorWidth.toFixed(1)} × ${sum.sensorHeight.toFixed(1)} mm` : 'UNKNOWN'}</td>
        <td class="mono">${sum.sensorDiagonal !== null ? `${sum.sensorDiagonal.toFixed(2)} mm` : 'UNKNOWN'}</td>
        <td class="mono">${sum.imageCircle !== null ? `${sum.imageCircle.toFixed(1)} mm` : 'UNKNOWN'}</td>
        <td class="mono">${ratio !== null ? ratio.toFixed(2) : 'UNKNOWN'}</td>
        <td class="mono ${vClass}">${esc(verdictText)}</td>
      </tr>
    `;
  }

  function renderBudgetTables() {
    const sum = currentEval.summary || {};

    // Mount Payload table
    const mBody = document.getElementById('payloadTableBody');
    if (mBody) {
      const items = currentEval.payloadBreakdown || [];
      if (items.length === 0) {
        mBody.innerHTML = '<tr><td colspan="3" class="muted">No mount payload components evaluated.</td></tr>';
      } else {
        const rows = items.map(it => `
          <tr>
            <td>${esc(it.model)}</td>
            <td class="mono">${esc(it.type)}</td>
            <td class="mono num">${it.massKg !== null ? it.massKg.toFixed(2) + ' kg' : 'UNKNOWN'}</td>
          </tr>
        `);
        rows.push(`
          <tr class="row-total">
            <th scope="row" colspan="2">Total payload / Mount rated (${fmtVal(sum.mountCapacityKg, 'kg')})</th>
            <td class="mono num ${stateClass(currentEval.subsystems.mounting)}">${sum.totalPayloadKg !== null ? `${sum.totalPayloadKg.toFixed(2)} kg (${sum.payloadRatioPct}%)` : 'UNKNOWN'}</td>
          </tr>
        `);
        mBody.innerHTML = rows.join('');
      }
    }

    renderMeterBar(
      'payloadMeter',
      sum.payloadRatioPct,
      65,
      sum.totalPayloadKg !== null && sum.mountCapacityKg !== null
        ? `${sum.totalPayloadKg.toFixed(2)} / ${sum.mountCapacityKg.toFixed(1)} kg (${sum.payloadRatioPct}% of rated; guiding ceiling 65%)`
        : 'Mount payload utilization: UNKNOWN',
      currentEval.subsystems.mounting
    );

    // Electrical 12V DC table
    const pBody = document.getElementById('powerTableBody');
    if (pBody) {
      const items = currentEval.powerBreakdown || [];
      if (items.length === 0) {
        pBody.innerHTML = '<tr><td colspan="5" class="muted">No DC power consumers evaluated.</td></tr>';
      } else {
        const rows = items.map(it => `
          <tr>
            <td>${esc(it.model)}</td>
            <td class="mono num">${it.voltage !== null ? it.voltage + ' V' : 'UNKNOWN'}</td>
            <td class="mono">${esc(it.polarity || 'UNKNOWN')}</td>
            <td class="mono num">${it.contAmps !== null ? it.contAmps.toFixed(2) + ' A' : 'UNKNOWN'}</td>
            <td class="mono num">${it.peakAmps !== null ? it.peakAmps.toFixed(2) + ' A' + (it.peakInferred ? ' *' : '') : 'UNKNOWN'}</td>
          </tr>
        `);
        const pct = (sum.totalContAmps !== null && sum.psuCapacityAmps)
          ? ((sum.totalContAmps / sum.psuCapacityAmps) * 100).toFixed(1)
          : null;
        rows.push(`
          <tr class="row-total">
            <th scope="row" colspan="3">Total load / PSU rated (${fmtVal(sum.psuCapacityAmps, 'A')})</th>
            <td class="mono num ${stateClass(currentEval.subsystems.power)}">${sum.totalContAmps !== null ? `${sum.totalContAmps.toFixed(2)} A${pct ? ' (' + pct + '%)' : ''}` : 'UNKNOWN'}</td>
            <td class="mono num">${sum.totalPeakAmps !== null ? sum.totalPeakAmps.toFixed(2) + ' A' : 'UNKNOWN'}</td>
          </tr>
        `);
        pBody.innerHTML = rows.join('');
      }
    }

    const pPct = (sum.totalContAmps !== null && sum.psuCapacityAmps)
      ? Number(((sum.totalContAmps / sum.psuCapacityAmps) * 100).toFixed(1))
      : null;
    renderMeterBar(
      'powerMeter',
      pPct,
      80,
      sum.totalContAmps !== null && sum.psuCapacityAmps !== null
        ? `${sum.totalContAmps.toFixed(2)} A cont (${sum.totalPeakAmps.toFixed(2)} A peak) / ${sum.psuCapacityAmps.toFixed(1)} A PSU (${pPct}%)`
        : 'Electrical load utilization: UNKNOWN',
      currentEval.subsystems.power
    );
  }

  function renderMeterBar(containerId, pct, warnMarkPct, caption, subState) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (pct === null || pct === undefined || Number.isNaN(pct)) {
      el.innerHTML = `<div class="meter-caption mono muted">${esc(caption)}</div>`;
      return;
    }
    const clamped = Math.max(0, Math.min(100, pct));
    const fillClass = stateClass(subState);
    el.innerHTML = `
      <div class="meter-caption mono">${esc(caption)}</div>
      <div class="meter-track" role="img" aria-label="${esc(caption)}">
        <div class="meter-fill ${fillClass}" style="width: ${clamped}%;"></div>
        <div class="meter-mark" style="left: ${warnMarkPct}%;" title="${warnMarkPct}% reference threshold"></div>
      </div>
    `;
  }

  function renderDiagnostics() {
    const tbody = document.getElementById('diagnosticsTableBody');
    if (tbody) {
      const issues = currentEval.issues || [];
      if (issues.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td class="mono state-ok">PASS</td>
            <td class="mono">All</td>
            <td>No constraint violations, warnings, or missing critical parameters detected across evaluated subsystems.</td>
          </tr>
        `;
      } else {
        const order = { ERROR: 0, UNKNOWN: 1, WARNING: 2, INFO: 3 };
        const sorted = [...issues].sort((a, b) => (order[a.severity] ?? 9) - (order[b.severity] ?? 9));
        tbody.innerHTML = sorted.map(iss => {
          const cls = iss.severity === 'ERROR'
            ? 'state-fail'
            : (iss.severity === 'WARNING' ? 'state-cond' : (iss.severity === 'UNKNOWN' ? 'state-unk' : 'muted'));
          return `
            <tr>
              <td class="mono ${cls}">${esc(iss.severity)}</td>
              <td class="mono">${esc(iss.subsystem)}</td>
              <td>${esc(iss.message)}</td>
            </tr>
          `;
        }).join('');
      }
    }

    const unkBody = document.getElementById('unknownsTableBody');
    if (unkBody) {
      const unknowns = currentEval.unknowns || [];
      if (unknowns.length === 0) {
        unkBody.innerHTML = '<tr><td colspan="3" class="muted">No unspecified required fields in active rig components.</td></tr>';
      } else {
        unkBody.innerHTML = unknowns.map(u => `
          <tr>
            <td class="mono">${esc(u.componentId)}</td>
            <td>${esc(u.model)} <span class="muted mono">(${esc(u.type)})</span></td>
            <td class="mono state-unk">${esc(u.missing.join(', '))}</td>
          </tr>
        `).join('');
      }
    }
  }

  function renderAllCharts() {
    if (!currentRig || !currentEval || !window.ARCPlotter) return;
    const cTrain = document.getElementById('canvasOpticalTrain');
    if (cTrain) window.ARCPlotter.drawOpticalTrain(cTrain, currentRig, currentEval);

    const cRay = document.getElementById('canvasRayCone');
    if (cRay) window.ARCPlotter.drawRayCone(cRay, currentRig, currentEval);

    const cSensor = document.getElementById('canvasSensor');
    if (cSensor) window.ARCPlotter.drawSensorIllumination(cSensor, currentRig, currentEval);
  }

  /* ------------------------------------------------------------------
   * Interactive Solvers (Backfocus Spacers & Thread Adapters)
   * ------------------------------------------------------------------ */
  function runSpacerSolver() {
    const distEl = document.getElementById('solverDistInput');
    const tolEl = document.getElementById('solverTolInput');
    const threadEl = document.getElementById('solverThreadSelect');
    const outEl = document.getElementById('solverResults');
    if (!distEl || !tolEl || !outEl || !window.ARCEngine) return;

    const dist = parseFloat(distEl.value);
    const tol = parseFloat(tolEl.value);
    const thread = threadEl ? threadEl.value : 'M48x0.75';

    if (!Number.isFinite(dist) || dist <= 0) {
      outEl.innerHTML = '<p class="mono state-cond">Enter a positive missing distance in mm.</p>';
      return;
    }

    const solutions = window.ARCEngine.solveBackfocus(dist, Number.isFinite(tol) ? tol : 0.5, thread);
    if (solutions.length === 0) {
      outEl.innerHTML = `<p class="mono state-fail">No catalog spacer stack found for ${dist.toFixed(2)} mm ± ${(tol || 0.5).toFixed(2)} mm (${esc(thread)}).</p>`;
      return;
    }

    const rows = solutions.map((s, i) => `
      <tr>
        <td class="mono">${i + 1}</td>
        <td class="mono">${esc(s.thread)}</td>
        <td class="mono">${s.spacers.length}</td>
        <td>${esc(s.spacers.map(sp => `${sp.length} mm`).join(' + '))}</td>
        <td class="mono num">${s.totalLength.toFixed(2)} mm</td>
        <td class="mono num">${s.error > 0 ? '+' : ''}${s.error.toFixed(2)} mm</td>
      </tr>
    `).join('');

    outEl.innerHTML = `
      <table class="data-table">
        <thead>
          <tr><th>#</th><th>Thread</th><th>Pieces</th><th>Stack</th><th class="num">Total</th><th class="num">Error</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  function parseThreadSelect(val) {
    const [sz, pt] = String(val).split('x');
    return { size: parseFloat(sz.replace(/^M/i, '')), pitch: parseFloat(pt) };
  }

  function runAdapterSolver() {
    const fromThreadEl = document.getElementById('adapterFromThread');
    const fromGenderEl = document.getElementById('adapterFromGender');
    const toThreadEl = document.getElementById('adapterToThread');
    const toGenderEl = document.getElementById('adapterToGender');
    const outEl = document.getElementById('adapterResults');
    if (!fromThreadEl || !fromGenderEl || !toThreadEl || !toGenderEl || !outEl || !window.ARCEngine) return;

    const fT = parseThreadSelect(fromThreadEl.value);
    const tT = parseThreadSelect(toThreadEl.value);
    const fromPort = { size: fT.size, pitch: fT.pitch, gender: fromGenderEl.value };
    const toPort = { size: tT.size, pitch: tT.pitch, gender: toGenderEl.value };

    const res = window.ARCEngine.solveAdapters(fromPort, toPort);
    if (res.status === 'DIRECT') {
      outEl.innerHTML = `<p class="mono state-ok">[OK] Ports mate directly (${esc(fromThreadEl.value)} ${esc(fromPort.gender)} -> ${esc(toThreadEl.value)} ${esc(toPort.gender)}). No adapter required.</p>`;
      return;
    }
    if (res.status !== 'SOLVED' || res.chains.length === 0) {
      outEl.innerHTML = `<p class="mono state-unk">[NO CATALOG PATH] No adapter chain in the built-in catalog connects ${esc(fromThreadEl.value)} ${esc(fromPort.gender)} to ${esc(toThreadEl.value)} ${esc(toPort.gender)}. (Adapters are never fabricated.)</p>`;
      return;
    }

    const rows = res.chains.map((c, idx) => `
      <tr>
        <td class="mono">${idx + 1}</td>
        <td class="mono">${c.steps.length}</td>
        <td>${esc(c.steps.map(s => `${s.model} (${s.optical_length} mm)`).join(' -> '))}</td>
        <td class="mono num">${c.totalLength.toFixed(1)} mm</td>
      </tr>
    `).join('');

    outEl.innerHTML = `
      <table class="data-table">
        <thead>
          <tr><th>#</th><th>Parts</th><th>Catalog Adapter Chain</th><th class="num">Added Length</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  /* ------------------------------------------------------------------
   * Export, Copy & Custom JSON Loader
   * ------------------------------------------------------------------ */
  function exportJson(rig) {
    if (!rig) return;
    const payload = {
      rig,
      evaluation: currentEval,
      generator: 'astro-rig-compat v2.0.0'
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `astro-rig-compat_${rig.id || 'custom'}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showNotice(`Exported ${a.download}.`);
  }

  function copyReportToClipboard() {
    if (!currentRig || !currentEval) return;
    const lines = [
      `astro-rig-compat v2.0.0 — Compatibility Report`,
      `Rig: ${currentRig.name || currentRig.id}`,
      `Overall State: ${currentEval.state}`,
      `Subsystems: Mechanical=${currentEval.subsystems.mechanical}, Optical=${currentEval.subsystems.optical}, Power=${currentEval.subsystems.power}, Mounting=${currentEval.subsystems.mounting}`,
      `Findings:`
    ];
    if (currentEval.issues.length === 0) {
      lines.push('  - None (all evaluated constraints satisfied)');
    } else {
      currentEval.issues.forEach(i => lines.push(`  - [${i.severity}] ${i.subsystem}: ${i.message}`));
    }
    const text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showNotice('Plain-text compatibility report copied to clipboard.'))
        .catch(() => showNotice('Clipboard access unavailable in this browser context.'));
    } else {
      showNotice('Clipboard API not available.');
    }
  }

  function initFileUpload() {
    const fileInput = document.getElementById('fileInput');
    const bar = document.getElementById('controlBar');
    if (!fileInput) return;

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        readRigFile(e.target.files[0]);
        fileInput.value = '';
      }
    });

    if (bar) {
      ['dragenter', 'dragover'].forEach(evt => {
        bar.addEventListener(evt, (e) => {
          e.preventDefault();
          bar.classList.add('is-dragover');
        });
      });
      ['dragleave', 'drop'].forEach(evt => {
        bar.addEventListener(evt, (e) => {
          e.preventDefault();
          bar.classList.remove('is-dragover');
        });
      });
      bar.addEventListener('drop', (e) => {
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          readRigFile(e.dataTransfer.files[0]);
        }
      });
    }
  }

  function readRigFile(file) {
    if (!file.name.toLowerCase().endsWith('.json')) {
      showNotice('Error: select a valid .json rig file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        const rig = parsed.rig || parsed;
        if (!rig || typeof rig !== 'object' || !rig.components) {
          showNotice('Error: JSON file must define a "components" object.');
          return;
        }
        currentRig = rig;
        updateUI();
        showNotice(`Loaded custom JSON rig "${rig.name || file.name}" (${Object.keys(rig.components).length} components).`);
      } catch (err) {
        showNotice(`JSON parse error: ${err.message}`);
      }
    };
    reader.readAsText(file);
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function debounce(fn, ms) {
    let t = null;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), ms);
    };
  }
})();
