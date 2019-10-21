/**
 * astro-rig-compat — Diagramas técnicos 2D ópticos y mecánicos / Technical 2D Optical & Mechanical Diagrams (v1.2.0)
 * Public Domain — CC0 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/)
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ARCPlotter = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const TYPE_LABELS_ES = {
    telescope: 'TELESCOPIO',
    reducer: 'REDUCTOR',
    flattener: 'APLANADOR',
    corrector: 'CORRECTOR',
    spacer: 'ESPACIADOR',
    adapter: 'ADAPTADOR',
    oag: 'OAG',
    filter_wheel: 'RUEDA FILTROS',
    filter: 'FILTRO',
    rotator: 'ROTADOR',
    tilt_adjuster: 'AJUSTE TILT',
    camera: 'CÁMARA',
    guide_camera: 'CÁMARA GUÍA',
    focuser: 'ENFOCADOR'
  };

  function typeLabel(type, isEs) {
    const key = String(type || '').toLowerCase();
    if (isEs && TYPE_LABELS_ES[key]) return TYPE_LABELS_ES[key];
    return String(type || '').replace(/_/g, ' ').toUpperCase();
  }

  function compModel(comp, isEs) {
    if (!comp) return '';
    return isEs ? (comp.model_es || comp.model || comp.id) : (comp.model || comp.model_es || comp.id);
  }

  function genderInit(g, isEs) {
    const low = String(g || '?').toLowerCase();
    if (low === 'male') return 'M';
    if (low === 'female') return isEs ? 'H' : 'F';
    return '?';
  }

  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    const read = (v, fb) => (cs.getPropertyValue(v) || '').trim() || fb;
    return {
      bg: read('--canvas-bg', '#ffffff'),
      surface: read('--bg-alt', '#f3f3f3'),
      fg: read('--fg', '#000000'),
      muted: read('--fg-muted', '#454545'),
      line: read('--border-strong', '#000000'),
      subtle: read('--border-subtle', '#c8c8c8'),
      accent: read('--link', '#003875'),
      ok: read('--state-ok', '#0a5c2b'),
      cond: read('--state-cond', '#7a4b00'),
      fail: read('--state-fail', '#a80000'),
      unk: read('--state-unk', '#525252'),
      coneFill: read('--canvas-cone', 'rgba(0, 56, 117, 0.08)'),
      tolFill: read('--canvas-tol', 'rgba(0, 0, 0, 0.08)')
    };
  }

  function setupCanvas(canvas, defaultHeight) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(320, Math.floor(rect.width > 0 ? rect.width : (canvas.clientWidth || 900)));
    const height = Math.floor(rect.height > 0 ? rect.height : (defaultHeight || 300));

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    const ctx = canvas.getContext('2d');
    if (ctx.resetTransform) ctx.resetTransform();
    ctx.scale(dpr, dpr);
    return { ctx, width, height };
  }

  function wrapTwoLines(ctx, text, maxWidth) {
    const str = String(text || '');
    if (ctx.measureText(str).width <= maxWidth) return [str];
    const words = str.split(/\s+/);
    let line1 = '';
    let idx = 0;
    while (idx < words.length) {
      const candidate = line1 ? `${line1} ${words[idx]}` : words[idx];
      if (ctx.measureText(candidate).width <= maxWidth) {
        line1 = candidate;
        idx++;
      } else {
        if (!line1) {
          // Single long word: slice cleanly
          let cut = words[idx];
          while (cut.length > 3 && ctx.measureText(cut + '…').width > maxWidth) {
            cut = cut.slice(0, -1);
          }
          line1 = cut + '…';
          idx++;
        }
        break;
      }
    }
    let line2 = words.slice(idx).join(' ');
    if (line2 && ctx.measureText(line2).width > maxWidth) {
      while (line2.length > 3 && ctx.measureText(line2 + '…').width > maxWidth) {
        line2 = line2.slice(0, -1);
      }
      line2 += '…';
    }
    return line2 ? [line1, line2] : [line1];
  }

  function drawDimensionLine(ctx, x1, x2, y, label, color, bgColor) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 1.25;

    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    // End ticks
    ctx.moveTo(x1, y - 5);
    ctx.lineTo(x1, y + 5);
    ctx.moveTo(x2, y - 5);
    ctx.lineTo(x2, y + 5);
    ctx.stroke();

    // Small arrowheads
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x1 + 6, y - 3);
    ctx.lineTo(x1 + 6, y + 3);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x2, y);
    ctx.lineTo(x2 - 6, y - 3);
    ctx.lineTo(x2 - 6, y + 3);
    ctx.closePath();
    ctx.fill();

    if (label) {
      ctx.font = 'bold 12px "Courier New", Courier, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const tw = ctx.measureText(label).width + 12;
      const midX = (x1 + x2) / 2;
      ctx.fillStyle = bgColor;
      ctx.fillRect(midX - tw / 2, y - 10, tw, 20);
      ctx.fillStyle = color;
      ctx.fillText(label, midX, y);
    }
    ctx.restore();
  }

  /**
   * Figure 1: Optical Train Schematic (Ordered Mechanical & Optical Path)
   */
  function drawOpticalTrain(canvas, rig, evalResult, lang = 'es') {
    if (!canvas || !rig || !evalResult) return;
    const isEs = lang !== 'en';
    const pal = getPalette();
    const { ctx, width, height } = setupCanvas(canvas, 320);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const comps = evalResult.opticalTrain || [];
    const n = comps.length;
    if (n === 0) {
      ctx.fillStyle = pal.muted;
      ctx.font = '13px "Courier New", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isEs ? 'No hay componentes del tren óptico para graficar.' : 'No optical train components to plot.', width / 2, height / 2);
      return;
    }

    const padX = 24;
    const gap = Math.max(58, Math.min(82, Math.floor((width - padX * 2) / (n * 2.8))));
    const availW = width - padX * 2 - gap * (n - 1);
    const blockW = Math.max(82, Math.min(156, Math.floor(availW / n)));
    const totalW = n * blockW + (n - 1) * gap;
    const startX = Math.max(padX, Math.floor((width - totalW) / 2));
    const centerY = Math.floor(height * 0.44);

    // Optical centerline (chain-dotted engineering axis)
    ctx.save();
    ctx.strokeStyle = pal.subtle;
    ctx.lineWidth = 1;
    ctx.setLineDash([8, 4, 2, 4]);
    ctx.beginPath();
    ctx.moveTo(14, centerY);
    ctx.lineTo(width - 14, centerY);
    ctx.stroke();
    ctx.restore();

    const blocks = [];
    let curX = startX;

    comps.forEach((comp, idx) => {
      let blockH = 74;
      let strokeW = 1.5;
      if (comp.type === 'telescope') { blockH = 112; strokeW = 2; }
      else if (['reducer', 'flattener', 'corrector'].includes(comp.type)) { blockH = 92; strokeW = 1.75; }
      else if (comp.type === 'filter_wheel' || comp.type === 'oag') { blockH = 100; }
      else if (comp.type === 'camera') { blockH = 94; strokeW = 2; }

      const rect = { x: curX, y: centerY - blockH / 2, w: blockW, h: blockH, comp };
      blocks.push(rect);

      ctx.save();
      ctx.fillStyle = comp.type === 'camera' || comp.type === 'telescope' ? pal.surface : pal.bg;
      ctx.strokeStyle = pal.line;
      ctx.lineWidth = strokeW;
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
      ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);

      // Sensor plane vertical line inside camera block
      if (comp.type === 'camera') {
        const sensorX = rect.x + rect.w - 14;
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(sensorX, rect.y + 12);
        ctx.lineTo(sensorX, rect.y + rect.h - 12);
        ctx.stroke();
      }

      // Dimension above block
      let topLabel = '';
      let isUnknownDim = false;
      const unkShort = isEs ? 'DESC.' : 'UNKNOWN';
      if (comp.type === 'telescope') {
        topLabel = comp.aperture && comp.focal_length ? `${comp.aperture} / ${comp.focal_length}` : 'OTA';
      } else if (comp.type === 'camera') {
        if (comp.flange_focal_distance) {
          topLabel = `${isEs ? 'brida' : 'flange'} ${comp.flange_focal_distance}`;
        } else {
          topLabel = `${isEs ? 'brida' : 'flange'} ${unkShort}`;
          isUnknownDim = true;
        }
      } else if (['reducer', 'flattener', 'corrector'].includes(comp.type)) {
        if (comp.required_backfocus) {
          topLabel = `${isEs ? 'BF req' : 'req BF'} ${comp.required_backfocus}`;
        } else {
          topLabel = `${isEs ? 'BF req' : 'req BF'} ${unkShort}`;
          isUnknownDim = true;
        }
      } else {
        if (comp.optical_length) {
          topLabel = `${comp.optical_length}`;
        } else {
          topLabel = `${isEs ? 'long' : 'len'} ${unkShort}`;
          isUnknownDim = true;
        }
      }

      ctx.fillStyle = isUnknownDim ? pal.unk : pal.muted;
      ctx.font = '11px "Courier New", Courier, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(topLabel, rect.x + rect.w / 2, rect.y - 6);

      // Type label (inside top)
      const textCenterX = comp.type === 'camera' ? rect.x + (rect.w - 14) / 2 : rect.x + rect.w / 2;
      const textMaxW = comp.type === 'camera' ? rect.w - 26 : rect.w - 14;

      ctx.fillStyle = pal.fg;
      ctx.font = 'bold 11px "Courier New", Courier, monospace';
      ctx.textBaseline = 'middle';
      const typeStr = typeLabel(comp.type, isEs);
      ctx.fillText(typeStr, textCenterX, centerY - 14);

      // Model name (wrapped cleanly to max 2 lines)
      ctx.fillStyle = pal.muted;
      ctx.font = '11px Helvetica, Arial, sans-serif';
      const lines = wrapTwoLines(ctx, compModel(comp, isEs), textMaxW);
      if (lines.length === 1) {
        ctx.fillText(lines[0], textCenterX, centerY + 8);
      } else {
        ctx.fillText(lines[0], textCenterX, centerY + 3);
        ctx.fillText(lines[1], textCenterX, centerY + 17);
      }

      // Draw coupling between this block and the next
      if (idx < n - 1) {
        const nextComp = comps[idx + 1];
        const connInfo = (evalResult.connections || []).find(
          c => c.fromComponent === comp.id && c.toComponent === nextComp.id
        );
        const jx1 = rect.x + rect.w;
        const jx2 = jx1 + gap;
        const jMid = (jx1 + jx2) / 2;

        let jColor = pal.ok;
        let jKind = 'OK';
        let jTag = 'OK';
        if (connInfo) {
          if (connInfo.state === 'INCOMPATIBLE') { jColor = pal.fail; jKind = 'FAIL'; jTag = isEs ? 'FALLA' : 'FAIL'; }
          else if (connInfo.state === 'UNKNOWN') { jColor = pal.unk; jKind = 'UNK'; jTag = isEs ? 'DESC' : 'UNK'; }
          else if (connInfo.state === 'COMPATIBLE WITH CONDITIONS') { jColor = pal.cond; jKind = 'COND'; jTag = 'COND'; }
        } else {
          jColor = pal.unk;
          jKind = 'NOLINK';
          jTag = isEs ? 'SIN UNIÓN' : 'NO LINK';
        }

        // Solid coupling bar
        ctx.strokeStyle = jColor;
        ctx.lineWidth = connInfo && connInfo.state === 'INCOMPATIBLE' ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.moveTo(jx1, centerY);
        ctx.lineTo(jx2, centerY);
        ctx.stroke();

        // Joint marker (square for incompatible, diamond for unknown, dot for compatible)
        ctx.fillStyle = jColor;
        if (jKind === 'FAIL') {
          ctx.beginPath();
          ctx.moveTo(jMid - 5, centerY - 5);
          ctx.lineTo(jMid + 5, centerY + 5);
          ctx.moveTo(jMid + 5, centerY - 5);
          ctx.lineTo(jMid - 5, centerY + 5);
          ctx.lineWidth = 2;
          ctx.stroke();
        } else if (jKind === 'UNK') {
          ctx.fillStyle = pal.bg;
          ctx.strokeStyle = jColor;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(jMid, centerY, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(jMid, centerY, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Thread label above/below joint (stacked on two lines when mismatched to avoid clipping)
        if (connInfo) {
          const gA = genderInit(connInfo.fromGender, isEs);
          const gB = genderInit(connInfo.toGender, isEs);

          ctx.fillStyle = jColor;
          ctx.font = 'bold 10px "Courier New", Courier, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          if (connInfo.fromSpec === connInfo.toSpec) {
            ctx.fillText(connInfo.fromSpec, jMid, centerY - 10);
          } else {
            ctx.fillText(connInfo.fromSpec, jMid, centerY - 21);
            ctx.fillText(connInfo.toSpec, jMid, centerY - 9);
          }

          ctx.textBaseline = 'top';
          ctx.fillText(`${gA}->${gB}`, jMid, centerY + 9);
          ctx.fillText(`[${jTag}]`, jMid, centerY + 21);
        }
      }

      ctx.restore();
      curX += blockW + gap;
    });

    // Backfocus dimension line from corrector exit plane to camera sensor plane
    const sum = evalResult.summary || {};
    const corrBlock = blocks.find(b => b.comp.id === sum.correctorId);
    const camBlock = blocks.find(b => b.comp.type === 'camera');

    if (corrBlock && camBlock) {
      const bfStartX = corrBlock.x + corrBlock.w;
      const bfEndX = camBlock.x + camBlock.w - 14; // sensor plane inside camera
      const dimY = height - 34;

      // Vertical witness lines
      ctx.save();
      ctx.strokeStyle = pal.subtle;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(bfStartX, corrBlock.y + corrBlock.h);
      ctx.lineTo(bfStartX, dimY + 8);
      ctx.moveTo(bfEndX, camBlock.y + camBlock.h);
      ctx.lineTo(bfEndX, dimY + 8);
      ctx.stroke();
      ctx.restore();

      let bfLabel = isEs ? 'Backfocus: DESCONOCIDO' : 'Backfocus: UNKNOWN';
      let bfColor = pal.unk;
      if (sum.effectiveBackfocus !== null && sum.totalBackfocusTarget !== null) {
        const sign = sum.backfocusDelta > 0 ? '+' : '';
        bfLabel = isEs
          ? `BF efectivo: ${sum.effectiveBackfocus.toFixed(2)} mm / Req: ${sum.totalBackfocusTarget.toFixed(2)} mm (Delta: ${sign}${sum.backfocusDelta.toFixed(2)} mm)`
          : `Effective BF: ${sum.effectiveBackfocus.toFixed(2)} mm / Req: ${sum.totalBackfocusTarget.toFixed(2)} mm (Delta: ${sign}${sum.backfocusDelta.toFixed(2)} mm)`;
        if (evalResult.subsystems.optical === 'INCOMPATIBLE') bfColor = pal.fail;
        else if (evalResult.subsystems.optical === 'COMPATIBLE WITH CONDITIONS') bfColor = pal.cond;
        else if (evalResult.subsystems.optical === 'UNKNOWN') bfColor = pal.unk;
        else bfColor = pal.ok;
      }
      drawDimensionLine(ctx, bfStartX, bfEndX, dimY, bfLabel, bfColor, pal.bg);
    }
  }

  /**
   * Figure 2: Longitudinal Ray Cone & Magnified Focal-Plane Error Inset
   */
  function drawRayCone(canvas, rig, evalResult, lang = 'es') {
    if (!canvas || !rig || !evalResult) return;
    const isEs = lang !== 'en';
    const pal = getPalette();
    const { ctx, width, height } = setupCanvas(canvas, 280);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const sum = evalResult.summary || {};
    const ap = sum.apertureMm;
    const fl = sum.focalLengthMm;
    const fEff = sum.effectiveFRatio;

    if (!ap || !fEff) {
      ctx.fillStyle = pal.muted;
      ctx.font = '13px "Courier New", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isEs ? 'Datos insuficientes de apertura o distancia focal para trazar el cono de rayos (DESCONOCIDO).' : 'Insufficient telescope aperture or focal length data to trace ray cone (UNKNOWN).', width / 2, height / 2);
      return;
    }

    // Split canvas: Left 62% full marginal cone, Right 38% magnified focal plane / tolerance inset
    const splitX = Math.floor(width * 0.62);
    const pad = 34;
    const cY = Math.floor(height * 0.52);

    // Vertical divider
    ctx.save();
    ctx.strokeStyle = pal.subtle;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(splitX, 14);
    ctx.lineTo(splitX, height - 14);
    ctx.stroke();
    ctx.restore();

    // --- LEFT PANEL: Marginal Light Cone ---
    const objX = pad + 18;
    const focalX = splitX - 36;
    const maxObjH = height - 88;
    // Scale aperture height linearly relative to a 260 mm ceiling
    const objH = Math.max(46, Math.min(maxObjH, (ap / 260) * maxObjH + 34));

    ctx.save();
    // Panel title
    ctx.fillStyle = pal.fg;
    ctx.font = 'bold 12px "Courier New", Courier, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(isEs ? `A. Cono de rayos marginales (D = ${ap} mm, f_eff = f/${fEff})` : `A. Marginal Ray Cone (D = ${ap} mm, f_eff = f/${fEff})`, 16, 22);

    // Optical axis
    ctx.strokeStyle = pal.subtle;
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(objX - 10, cY);
    ctx.lineTo(focalX + 18, cY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Filled beam cone
    ctx.fillStyle = pal.coneFill;
    ctx.beginPath();
    ctx.moveTo(objX, cY - objH / 2);
    ctx.lineTo(focalX, cY);
    ctx.lineTo(objX, cY + objH / 2);
    ctx.closePath();
    ctx.fill();

    // Objective aperture plane
    ctx.strokeStyle = pal.line;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(objX, cY - objH / 2);
    ctx.lineTo(objX, cY + objH / 2);
    ctx.stroke();

    // Marginal rays
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(objX, cY - objH / 2);
    ctx.lineTo(focalX, cY);
    ctx.moveTo(objX, cY + objH / 2);
    ctx.lineTo(focalX, cY);
    ctx.stroke();

    // Nominal focal plane marker
    const sensorBarH = Math.min(76, Math.max(24, (sum.sensorHeight || 16) * 2.2));
    ctx.strokeStyle = pal.fg;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(focalX, cY - sensorBarH / 2);
    ctx.lineTo(focalX, cY + sensorBarH / 2);
    ctx.stroke();

    // Half-angle label
    const halfAngleDeg = (Math.atan(1 / (2 * fEff)) * 180 / Math.PI).toFixed(2);
    ctx.fillStyle = pal.muted;
    ctx.font = '11px "Courier New", Courier, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(isEs ? `Objetivo Ø ${ap} mm` : `Objective Ø ${ap} mm`, objX - 6, cY - objH / 2 - 8);
    ctx.fillText(isEs ? `Focal nativa: ${fl || '?'} mm  |  Semiángulo del cono: ${halfAngleDeg}°` : `Native fl: ${fl || '?'} mm  |  Cone half-angle: ${halfAngleDeg}°`, 16, height - 14);
    ctx.textAlign = 'right';
    ctx.fillText(isEs ? 'Plano focal' : 'Focal plane', focalX + 14, cY - sensorBarH / 2 - 8);
    ctx.restore();

    // --- RIGHT PANEL: Focal Plane & Backfocus Delta Inset ---
    const inLeft = splitX + 20;
    const inRight = width - 20;
    const inW = inRight - inLeft;
    const inMidX = inLeft + inW / 2;

    ctx.save();
    ctx.fillStyle = pal.fg;
    ctx.font = 'bold 12px "Courier New", Courier, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(isEs ? 'B. Sensor vs. foco de diseño (ΔB)' : 'B. Sensor vs. Design Focus (ΔB)', inLeft, 22);

    if (sum.totalBackfocusTarget === null) {
      ctx.fillStyle = pal.muted;
      ctx.font = '12px "Courier New", Courier, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isEs ? 'Sin objetivo de backfocus de corrector' : 'No corrector backfocus target', inMidX, cY - 6);
      ctx.fillText(isEs ? 'definido para este equipo.' : 'defined for this rig.', inMidX, cY + 12);
      ctx.restore();
      return;
    }

    if (sum.backfocusDelta === null) {
      ctx.fillStyle = pal.unk;
      ctx.font = 'bold 12px "Courier New", Courier, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isEs ? 'DELTA DE BACKFOCUS: DESCONOCIDO' : 'BACKFOCUS DELTA: UNKNOWN', inMidX, cY - 6);
      ctx.font = '11px "Courier New", Courier, monospace';
      ctx.fillStyle = pal.muted;
      ctx.fillText(isEs ? 'Falta optical_length o brida de cámara.' : 'Missing optical_length or flange spec.', inMidX, cY + 12);
      ctx.restore();
      return;
    }

    const delta = sum.backfocusDelta;
    const tol = sum.toleranceMm;
    // Choose a symmetric horizontal range in mm that fits both tolerance and delta
    const maxSpanMm = Math.max(2.0, Math.abs(delta) * 1.25, tol ? tol * 2.5 : 2.0);
    const pxPerMm = (inW - 44) / (2 * maxSpanMm);

    // Axis ticks at -maxSpan, 0, +maxSpan
    const axisY = cY + 56;
    ctx.strokeStyle = pal.subtle;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(inLeft + 16, axisY);
    ctx.lineTo(inRight - 16, axisY);
    ctx.stroke();

    // Tolerance band around 0 mm if specified
    if (tol !== null) {
      const tolPx = tol * pxPerMm;
      ctx.fillStyle = pal.tolFill;
      ctx.fillRect(inMidX - tolPx, cY - 54, tolPx * 2, 108);
      ctx.strokeStyle = pal.muted;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(inMidX - tolPx, cY - 54);
      ctx.lineTo(inMidX - tolPx, cY + 54);
      ctx.moveTo(inMidX + tolPx, cY - 54);
      ctx.lineTo(inMidX + tolPx, cY + 54);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Converging/diverging cone through nominal focus
    ctx.strokeStyle = pal.subtle;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(inLeft + 16, cY - 38);
    ctx.lineTo(inRight - 16, cY + 38);
    ctx.moveTo(inLeft + 16, cY + 38);
    ctx.lineTo(inRight - 16, cY - 38);
    ctx.stroke();

    // Design focal plane (x = 0)
    ctx.strokeStyle = pal.fg;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(inMidX, cY - 58);
    ctx.lineTo(inMidX, cY + 58);
    ctx.stroke();
    ctx.setLineDash([]);

    // Actual sensor position (x = delta)
    const sensorX = Math.max(inLeft + 20, Math.min(inRight - 20, inMidX + delta * pxPerMm));
    let sColor = pal.ok;
    if (evalResult.subsystems.optical === 'INCOMPATIBLE') sColor = pal.fail;
    else if (evalResult.subsystems.optical === 'COMPATIBLE WITH CONDITIONS') sColor = pal.cond;
    else if (evalResult.subsystems.optical === 'UNKNOWN') sColor = pal.unk;

    ctx.strokeStyle = sColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sensorX, cY - 48);
    ctx.lineTo(sensorX, cY + 48);
    ctx.stroke();

    // Labels
    ctx.fillStyle = pal.fg;
    ctx.font = '11px "Courier New", Courier, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('0 (Req)', inMidX, axisY + 14);
    ctx.textAlign = 'left';
    ctx.fillText(`-${maxSpanMm.toFixed(1)}`, inLeft + 14, axisY + 14);
    ctx.textAlign = 'right';
    ctx.fillText(`+${maxSpanMm.toFixed(1)} mm`, inRight - 10, axisY + 14);

    ctx.fillStyle = sColor;
    ctx.font = 'bold 11px "Courier New", Courier, monospace';
    ctx.textAlign = 'left';
    const sign = delta > 0 ? '+' : '';
    const tolStr = tol !== null ? `±${tol.toFixed(2)} mm` : (isEs ? 'DESCONOCIDA' : 'UNKNOWN');
    ctx.fillText(`Sensor ΔB: ${sign}${delta.toFixed(2)} mm  |  Tol: ${tolStr}`, inLeft, height - 14);
    ctx.restore();
  }

  /**
   * Figure 3: Front Projection — Corrected Image Circle vs. Sensor Rectangle
   */
  function drawSensorIllumination(canvas, rig, evalResult, lang = 'es') {
    if (!canvas || !rig || !evalResult) return;
    const isEs = lang !== 'en';
    const pal = getPalette();
    const { ctx, width, height } = setupCanvas(canvas, 300);

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    const sum = evalResult.summary || {};
    const sW_mm = sum.sensorWidth;
    const sH_mm = sum.sensorHeight;
    const sD_mm = sum.sensorDiagonal;
    const circle_mm = sum.imageCircle;

    if (!sW_mm || !sH_mm) {
      ctx.fillStyle = pal.unk;
      ctx.font = '13px "Courier New", Courier, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(isEs ? 'Ancho/alto del sensor no especificados (DESCONOCIDO).' : 'Sensor width/height not specified (UNKNOWN).', width / 2, height / 2);
      return;
    }

    const cx = Math.floor(width * 0.56);
    const cy = Math.floor(height * 0.50);
    const maxDimMm = Math.max(circle_mm || 0, sD_mm || 0, 30) * 1.24;
    const scale = Math.min(width * 0.56, height - 48) / maxDimMm;

    ctx.save();
    // Crosshair axes
    ctx.strokeStyle = pal.subtle;
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx - (maxDimMm * scale) / 2, cy);
    ctx.lineTo(cx + (maxDimMm * scale) / 2, cy);
    ctx.moveTo(cx, cy - (maxDimMm * scale) / 2);
    ctx.lineTo(cx, cy + (maxDimMm * scale) / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Image circle (if known)
    if (circle_mm !== null) {
      const r = (circle_mm / 2) * scale;
      ctx.fillStyle = pal.coneFill;
      ctx.strokeStyle = pal.line;
      ctx.lineWidth = 1.75;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Circle diameter annotation at top-right arc
      const lx = cx + r * 0.707;
      const ly = cy - r * 0.707;
      ctx.strokeStyle = pal.muted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + 18, ly - 14);
      ctx.lineTo(lx + 96, ly - 14);
      ctx.stroke();
      ctx.fillStyle = pal.fg;
      ctx.font = '11px "Courier New", Courier, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`Ø ${circle_mm.toFixed(1)} mm`, lx + 20, ly - 18);
    }

    // Sensor rectangle
    const sW = sW_mm * scale;
    const sH = sH_mm * scale;
    const vignetted = circle_mm !== null && sD_mm > circle_mm;
    const rectColor = circle_mm === null ? pal.unk : (vignetted ? pal.fail : pal.ok);

    ctx.strokeStyle = rectColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - sW / 2, cy - sH / 2, sW, sH);

    // Sensor diagonal
    ctx.strokeStyle = rectColor;
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    ctx.moveTo(cx - sW / 2, cy - sH / 2);
    ctx.lineTo(cx + sW / 2, cy + sH / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Width & height labels on sensor box with clean background mask so lines never strike through text
    ctx.font = '11px "Courier New", Courier, monospace';
    ctx.textBaseline = 'middle';

    const wText = `${sW_mm.toFixed(1)} mm`;
    const wTw = ctx.measureText(wText).width + 6;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(cx - wTw / 2, cy + sH / 2 + 7, wTw, 14);
    ctx.fillStyle = pal.fg;
    ctx.textAlign = 'center';
    ctx.fillText(wText, cx, cy + sH / 2 + 14);

    const hText = `${sH_mm.toFixed(1)} mm`;
    const hTw = ctx.measureText(hText).width + 6;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(cx + sW / 2 + 4, cy - 7, hTw, 14);
    ctx.fillStyle = pal.fg;
    ctx.textAlign = 'left';
    ctx.fillText(hText, cx + sW / 2 + 7, cy);

    // Left-hand data legend block
    const lx0 = 18;
    ctx.fillStyle = pal.fg;
    ctx.font = 'bold 12px "Courier New", Courier, monospace';
    ctx.fillText(isEs ? 'GEOMETRÍA DE ILUMINACIÓN' : 'ILLUMINATION GEOMETRY', lx0, 26);

    ctx.font = '12px "Courier New", Courier, monospace';
    ctx.fillStyle = pal.muted;
    ctx.fillText(
      isEs ? `Sensor An × Al : ${sW_mm.toFixed(1)} × ${sH_mm.toFixed(1)} mm` : `Sensor W x H : ${sW_mm.toFixed(1)} x ${sH_mm.toFixed(1)} mm`,
      lx0,
      52
    );
    ctx.fillText(
      isEs ? `Diag. sensor   : ${sD_mm.toFixed(2)} mm` : `Sensor Diag  : ${sD_mm.toFixed(2)} mm`,
      lx0,
      72
    );
    ctx.fillText(
      isEs
        ? `Círculo imagen : ${circle_mm !== null ? circle_mm.toFixed(1) + ' mm' : 'DESCONOCIDO'}`
        : `Image Circle : ${circle_mm !== null ? circle_mm.toFixed(1) + ' mm' : 'UNKNOWN'}`,
      lx0,
      92
    );

    if (circle_mm === null) {
      ctx.fillStyle = pal.unk;
      ctx.font = 'bold 12px "Courier New", Courier, monospace';
      ctx.fillText(isEs ? 'Cobertura      : DESCONOCIDA' : 'Coverage     : UNKNOWN', lx0, 118);
    } else {
      const ratio = circle_mm / sD_mm;
      ctx.fillStyle = vignetted ? pal.fail : pal.ok;
      ctx.font = 'bold 12px "Courier New", Courier, monospace';
      ctx.fillText(
        isEs ? `Relación Ø / D : ${ratio.toFixed(2)}` : `Ratio Ø / D  : ${ratio.toFixed(2)}`,
        lx0,
        118
      );
      ctx.font = '11px "Courier New", Courier, monospace';
      ctx.fillText(
        vignetted
          ? (isEs ? 'ESTADO: Viñeteo esperado en esquinas' : 'STATUS: Corner vignetting expected')
          : (isEs ? 'ESTADO: Sensor dentro del círculo corregido' : 'STATUS: Sensor inside corrected circle'),
        lx0,
        138
      );
    }
    ctx.restore();
  }

  return {
    drawOpticalTrain,
    drawRayCone,
    drawSensorIllumination
  };
});
