/**
 * astro-rig-compat — Motor de restricciones en navegador / Browser Constraint Engine (v1.2.0)
 * Public Domain — CC0 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/)
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ARCEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DEFAULT_SPACERS = [
    { id: 'm48-0.5', model: 'M48 Fine Tuning Ring 0.5 mm', length: 0.5, thread: 'M48x0.75', in: 'female', out: 'male' },
    { id: 'm48-1.0', model: 'M48 Fine Tuning Ring 1.0 mm', length: 1.0, thread: 'M48x0.75', in: 'female', out: 'male' },
    { id: 'm48-2.0', model: 'M48 Spacer 2.0 mm', length: 2.0, thread: 'M48x0.75', in: 'female', out: 'male' },
    { id: 'm48-5.0', model: 'M48 Extension Tube 5.0 mm', length: 5.0, thread: 'M48x0.75', in: 'female', out: 'male' },
    { id: 'm48-10.0', model: 'M48 Extension Tube 10.0 mm', length: 10.0, thread: 'M48x0.75', in: 'female', out: 'male' },
    { id: 'm48-16.5', model: 'M48 Extension Tube 16.5 mm', length: 16.5, thread: 'M48x0.75', in: 'female', out: 'male' },
    { id: 'm48-21.0', model: 'M48 Extension Tube 21.0 mm', length: 21.0, thread: 'M48x0.75', in: 'female', out: 'male' },
    { id: 'm48-30.0', model: 'M48 Extension Tube 30.0 mm', length: 30.0, thread: 'M48x0.75', in: 'female', out: 'male' },
    { id: 'm54-1.0', model: 'M54 Fine Tuning Ring 1.0 mm', length: 1.0, thread: 'M54x0.75', in: 'female', out: 'male' },
    { id: 'm54-2.0', model: 'M54 Spacer 2.0 mm', length: 2.0, thread: 'M54x0.75', in: 'female', out: 'male' },
    { id: 'm54-5.0', model: 'M54 Extension Tube 5.0 mm', length: 5.0, thread: 'M54x0.75', in: 'female', out: 'male' },
    { id: 'm54-10.0', model: 'M54 Extension Tube 10.0 mm', length: 10.0, thread: 'M54x0.75', in: 'female', out: 'male' },
    { id: 'm54-16.5', model: 'M54 Extension Tube 16.5 mm', length: 16.5, thread: 'M54x0.75', in: 'female', out: 'male' },
    { id: 'm54-21.0', model: 'M54 Extension Tube 21.0 mm', length: 21.0, thread: 'M54x0.75', in: 'female', out: 'male' },
    { id: 'm42-1.0', model: 'M42 Fine Tuning Ring 1.0 mm', length: 1.0, thread: 'M42x0.75', in: 'female', out: 'male' },
    { id: 'm42-2.0', model: 'M42 Spacer 2.0 mm', length: 2.0, thread: 'M42x0.75', in: 'female', out: 'male' },
    { id: 'm42-5.0', model: 'M42 Extension Tube 5.0 mm', length: 5.0, thread: 'M42x0.75', in: 'female', out: 'male' },
    { id: 'm42-10.0', model: 'M42 Extension Tube 10.0 mm', length: 10.0, thread: 'M42x0.75', in: 'female', out: 'male' },
    { id: 'm42-16.5', model: 'M42 Extension Tube 16.5 mm', length: 16.5, thread: 'M42x0.75', in: 'female', out: 'male' },
    { id: 'm42-21.0', model: 'M42 Extension Tube 21.0 mm', length: 21.0, thread: 'M42x0.75', in: 'female', out: 'male' }
  ];

  // Catalog of real physical adapters: each entry has an input side (mates with upstream port)
  // and an output side (mates with downstream port).
  const DEFAULT_ADAPTERS = [
    {
      id: 'adp-m68f-m54m',
      model: 'M68x1.0F to M54x0.75M Step-Down Adapter',
      model_es: 'Adaptador reductor M68x1.0H a M54x0.75M',
      optical_length: 5.0,
      in: { size: 68, pitch: 1.0, gender: 'female' },
      out: { size: 54, pitch: 0.75, gender: 'male' }
    },
    {
      id: 'adp-m54f-m48m',
      model: 'M54x0.75F to M48x0.75M Step-Down Adapter',
      model_es: 'Adaptador reductor M54x0.75H a M48x0.75M',
      optical_length: 2.0,
      in: { size: 54, pitch: 0.75, gender: 'female' },
      out: { size: 48, pitch: 0.75, gender: 'male' }
    },
    {
      id: 'adp-m48f-m42m',
      model: 'M48x0.75F to M42x0.75M Step-Down Ring',
      model_es: 'Anillo reductor M48x0.75H a M42x0.75M',
      optical_length: 0.0,
      in: { size: 48, pitch: 0.75, gender: 'female' },
      out: { size: 42, pitch: 0.75, gender: 'male' }
    },
    {
      id: 'adp-m42f-m48m',
      model: 'M42x0.75F to M48x0.75M Step-Up Ring',
      model_es: 'Anillo expansor M42x0.75H a M48x0.75M',
      optical_length: 2.5,
      in: { size: 42, pitch: 0.75, gender: 'female' },
      out: { size: 48, pitch: 0.75, gender: 'male' }
    },
    {
      id: 'adp-m48f-m54m',
      model: 'M48x0.75F to M54x0.75M Step-Up Ring',
      model_es: 'Anillo expansor M48x0.75H a M54x0.75M',
      optical_length: 3.0,
      in: { size: 48, pitch: 0.75, gender: 'female' },
      out: { size: 54, pitch: 0.75, gender: 'male' }
    },
    {
      id: 'adp-m48f-m48f',
      model: 'M48x0.75 Female-to-Female Coupler',
      model_es: 'Acople hembra-hembra M48x0.75',
      optical_length: 5.0,
      in: { size: 48, pitch: 0.75, gender: 'female' },
      out: { size: 48, pitch: 0.75, gender: 'female' }
    },
    {
      id: 'adp-m48m-m48m',
      model: 'M48x0.75 Male-to-Male Reversing Ring',
      model_es: 'Anillo inversor macho-macho M48x0.75',
      optical_length: 3.0,
      in: { size: 48, pitch: 0.75, gender: 'male' },
      out: { size: 48, pitch: 0.75, gender: 'male' }
    },
    {
      id: 'adp-m42f-m42f',
      model: 'M42x0.75 Female-to-Female Coupler',
      model_es: 'Acople hembra-hembra M42x0.75',
      optical_length: 5.0,
      in: { size: 42, pitch: 0.75, gender: 'female' },
      out: { size: 42, pitch: 0.75, gender: 'female' }
    },
    {
      id: 'adp-m42m-m42m',
      model: 'M42x0.75 Male-to-Male Reversing Ring',
      model_es: 'Anillo inversor macho-macho M42x0.75',
      optical_length: 3.0,
      in: { size: 42, pitch: 0.75, gender: 'male' },
      out: { size: 42, pitch: 0.75, gender: 'male' }
    },
    {
      id: 'adp-m54f-m54f',
      model: 'M54x0.75 Female-to-Female Coupler',
      model_es: 'Acople hembra-hembra M54x0.75',
      optical_length: 5.0,
      in: { size: 54, pitch: 0.75, gender: 'female' },
      out: { size: 54, pitch: 0.75, gender: 'female' }
    }
  ];

  function compModel(comp, isEs) {
    if (!comp) return '';
    return isEs ? (comp.model_es || comp.model || comp.id) : (comp.model || comp.model_es || comp.id);
  }

  function genderLabel(g, isEs) {
    if (!g) return isEs ? 'DESCONOCIDO' : 'UNKNOWN';
    const low = String(g).toLowerCase();
    if (!isEs) return low;
    if (low === 'male') return 'macho';
    if (low === 'female') return 'hembra';
    return low;
  }

  // Parse a value with optional unit. Returns value: null when missing or unparseable.
  function parseUnit(val, defaultUnit = '') {
    if (val === null || val === undefined || val === '') {
      return { value: null, unit: defaultUnit };
    }
    if (typeof val === 'number' && Number.isFinite(val)) {
      return { value: val, unit: defaultUnit };
    }
    const str = String(val).trim();
    const match = str.match(/^([+-]?(?:\d+\.?\d*|\.\d+))\s*([a-zA-Z°/]*)$/);
    if (match) {
      return { value: parseFloat(match[1]), unit: match[2] || defaultUnit };
    }
    return { value: null, unit: defaultUnit };
  }

  function mergeState(current, next) {
    const rank = {
      'INCOMPATIBLE': 4,
      'UNKNOWN': 3,
      'COMPATIBLE WITH CONDITIONS': 2,
      'COMPATIBLE': 1,
      'NOT EVALUABLE': 0
    };
    return (rank[next] || 0) > (rank[current] || 0) ? next : current;
  }

  function formatThreadSpec(port, lang = 'es') {
    const isEs = lang !== 'en';
    if (!port) return isEs ? 'DESCONOCIDO' : 'UNKNOWN';
    if (port.interface_family === 'metric_thread') {
      const sz = parseUnit(port.nominal_size).value;
      const pt = parseUnit(port.pitch).value;
      const szStr = sz !== null ? `M${sz}` : 'M?';
      const ptStr = pt !== null ? `${pt}` : '?';
      return `${szStr}x${ptStr}`;
    }
    if (port.interface_family === 'dovetail') {
      const dt = isEs ? 'cola de milano' : 'dovetail';
      return port.nominal_size ? `${dt} (${port.nominal_size})` : `${dt} (?)`;
    }
    if (port.interface_family) {
      return port.nominal_size ? `${port.interface_family} (${port.nominal_size})` : port.interface_family;
    }
    return isEs ? 'DESCONOCIDO' : 'UNKNOWN';
  }

  // Follow mechanical/optical connections from main telescope to main camera
  function traceOpticalPath(rig, lang = 'es') {
    const isEs = lang !== 'en';
    const comps = rig.components || {};
    const conns = (rig.connections || []).filter(c => c.connection_type === 'mechanical' || c.connection_type === 'optical');
    const scopes = Object.values(comps).filter(c => c.type === 'telescope');
    const cameras = Object.values(comps).filter(c => c.type === 'camera');

    if (scopes.length === 0 || cameras.length === 0) {
      return { path: [], found: false, reason: isEs ? 'El equipo debe incluir al menos un telescopio y una cámara.' : 'Rig must include both a telescope and a camera.' };
    }

    const startId = scopes[0].id;
    const goalId = cameras[0].id;
    const adj = {};
    Object.keys(comps).forEach(id => { adj[id] = []; });
    conns.forEach(c => {
      if (adj[c.from_component]) {
        adj[c.from_component].push({ to: c.to_component, conn: c });
      }
    });

    const queue = [[startId]];
    const visited = new Set([startId]);
    while (queue.length > 0) {
      const p = queue.shift();
      const last = p[p.length - 1];
      if (last === goalId) {
        return { path: p, found: true, reason: null };
      }
      (adj[last] || []).forEach(edge => {
        if (!visited.has(edge.to)) {
          visited.add(edge.to);
          queue.push([...p, edge.to]);
        }
      });
    }
    return { path: [], found: false, reason: isEs ? `No se encontró un camino mecánico/óptico desde '${startId}' hasta '${goalId}'.` : `No mechanical/optical path found from '${startId}' to '${goalId}'.` };
  }

  function collectUnknowns(rig, lang = 'es') {
    const isEs = lang !== 'en';
    if (!rig || !rig.components) return [];
    const list = [];
    Object.values(rig.components).forEach(comp => {
      const missing = [];
      if (comp.type !== 'mount' && comp.type !== 'power_supply' && parseUnit(comp.mass).value === null) {
        missing.push(isEs ? 'mass (masa)' : 'mass');
      }
      if (
        ['spacer', 'adapter', 'filter_wheel', 'filter', 'oag', 'rotator', 'tilt_adjuster'].includes(comp.type) &&
        parseUnit(comp.optical_length).value === null
      ) {
        missing.push('optical_length');
      }
      if (['reducer', 'flattener', 'corrector'].includes(comp.type)) {
        if (parseUnit(comp.required_backfocus).value === null) missing.push('required_backfocus');
        if (comp.tolerance_mm === undefined || comp.tolerance_mm === null) missing.push('tolerance_mm');
      }
      if (comp.type === 'camera') {
        if (parseUnit(comp.flange_focal_distance).value === null) missing.push('flange_focal_distance');
        if (!comp.sensor || parseUnit(comp.sensor.width).value === null || parseUnit(comp.sensor.height).value === null) {
          missing.push(isEs ? 'dimensiones del sensor (ancho/alto)' : 'sensor dimensions (width/height)');
        }
      }
      if (comp.type === 'mount' && parseUnit(comp.payload_capacity).value === null) {
        missing.push('payload_capacity');
      }
      Object.entries(comp.mechanical_ports || {}).forEach(([pid, port]) => {
        if (!port.interface_family) {
          missing.push(isEs ? `puerto ${pid}: interface_family` : `port ${pid}: interface_family`);
        } else if (port.interface_family === 'metric_thread') {
          if (parseUnit(port.nominal_size).value === null) missing.push(isEs ? `puerto ${pid}: nominal_size` : `port ${pid}: nominal_size`);
          if (parseUnit(port.pitch).value === null) missing.push(isEs ? `puerto ${pid}: paso de rosca` : `port ${pid}: thread pitch`);
          if (!port.gender) missing.push(isEs ? `puerto ${pid}: género` : `port ${pid}: gender`);
        }
      });
      Object.entries(comp.electrical_ports || {}).forEach(([pid, ep]) => {
        if (ep.port_type === 'power_in' || ep.port_type === 'power_out') {
          if (parseUnit(ep.voltage).value === null) missing.push(isEs ? `puerto ${pid}: tensión` : `port ${pid}: voltage`);
          if (parseUnit(ep.current).value === null) missing.push(isEs ? `puerto ${pid}: corriente continua` : `port ${pid}: continuous current`);
          if (!ep.polarity) missing.push(isEs ? `puerto ${pid}: polaridad` : `port ${pid}: polarity`);
        }
      });
      if (missing.length > 0) {
        list.push({ componentId: comp.id, model: compModel(comp, isEs), type: comp.type, missing });
      }
    });
    return list;
  }

  /**
   * Main Rig Compatibility Evaluator
   * States: COMPATIBLE | COMPATIBLE WITH CONDITIONS | INCOMPATIBLE | UNKNOWN | NOT EVALUABLE
   */
  function evaluateRig(rig, lang = 'es') {
    const isEs = lang !== 'en';
    if (!rig || !rig.components || Object.keys(rig.components).length === 0) {
      return {
        state: 'NOT EVALUABLE',
        subsystems: {
          mechanical: 'NOT EVALUABLE',
          optical: 'NOT EVALUABLE',
          power: 'NOT EVALUABLE',
          mounting: 'NOT EVALUABLE'
        },
        issues: [{ subsystem: 'Rig', severity: 'ERROR', message: isEs ? 'No hay componentes definidos en el equipo.' : 'No components defined in rig.' }],
        unknowns: [],
        connections: [],
        opticalTrain: [],
        backfocusBreakdown: [],
        payloadBreakdown: [],
        powerBreakdown: [],
        summary: {}
      };
    }

    const issues = [];
    const connectionResults = [];
    const connections = rig.connections || [];

    // 1. MECHANICAL COUPLINGS
    const mechConns = connections.filter(c => c.connection_type === 'mechanical');
    let mechState = mechConns.length === 0 ? 'NOT EVALUABLE' : 'COMPATIBLE';

    if (mechConns.length === 0) {
      issues.push({ subsystem: 'Mechanical', severity: 'INFO', message: isEs ? 'No se definieron conexiones mecánicas.' : 'No mechanical connections defined.' });
    }

    mechConns.forEach((conn, idx) => {
      const src = rig.components[conn.from_component];
      const dst = rig.components[conn.to_component];
      let cState = 'COMPATIBLE';
      const reasons = [];

      if (!src || !dst) {
        const missingId = !src ? conn.from_component : conn.to_component;
        const msg = isEs ? `El componente '${missingId}' referenciado en la conexión #${idx + 1} no existe.` : `Component '${missingId}' referenced in connection #${idx + 1} does not exist.`;
        issues.push({ subsystem: 'Mechanical', severity: 'ERROR', message: msg });
        cState = 'INCOMPATIBLE';
        reasons.push(msg);
        mechState = mergeState(mechState, 'INCOMPATIBLE');
        connectionResults.push({
          index: idx,
          fromComponent: conn.from_component,
          fromPort: conn.from_port,
          toComponent: conn.to_component,
          toPort: conn.to_port,
          family: 'unknown',
          fromSpec: isEs ? 'FALTANTE' : 'MISSING',
          toSpec: isEs ? 'FALTANTE' : 'MISSING',
          fromGender: '?',
          toGender: '?',
          state: cState,
          reason: reasons.join(' ')
        });
        return;
      }

      const pSrc = src.mechanical_ports && src.mechanical_ports[conn.from_port];
      const pDst = dst.mechanical_ports && dst.mechanical_ports[conn.to_port];

      if (!pSrc || !pDst) {
        const msg = !pSrc
          ? (isEs ? `Puerto '${conn.from_port}' no definido en ${src.id}.` : `Port '${conn.from_port}' not defined on ${src.id}.`)
          : (isEs ? `Puerto '${conn.to_port}' no definido en ${dst.id}.` : `Port '${conn.to_port}' not defined on ${dst.id}.`);
        issues.push({ subsystem: 'Mechanical', severity: 'ERROR', message: msg });
        cState = 'INCOMPATIBLE';
        reasons.push(msg);
        mechState = mergeState(mechState, 'INCOMPATIBLE');
        connectionResults.push({
          index: idx,
          fromComponent: src.id,
          fromPort: conn.from_port,
          toComponent: dst.id,
          toPort: conn.to_port,
          family: 'unknown',
          fromSpec: pSrc ? formatThreadSpec(pSrc, lang) : (isEs ? 'PUERTO FALTANTE' : 'MISSING PORT'),
          toSpec: pDst ? formatThreadSpec(pDst, lang) : (isEs ? 'PUERTO FALTANTE' : 'MISSING PORT'),
          fromGender: pSrc && pSrc.gender ? pSrc.gender : 'UNKNOWN',
          toGender: pDst && pDst.gender ? pDst.gender : 'UNKNOWN',
          state: cState,
          reason: reasons.join(' ')
        });
        return;
      }

      const famSrc = pSrc.interface_family || null;
      const famDst = pDst.interface_family || null;

      if (!famSrc || !famDst) {
        const msg = isEs ? `Falta la familia de interfaz en ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}; no puede confirmarse la compatibilidad.` : `Missing interface family on ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}; compatibility cannot be confirmed.`;
        issues.push({ subsystem: 'Mechanical', severity: 'UNKNOWN', message: msg });
        cState = mergeState(cState, 'UNKNOWN');
        reasons.push(isEs ? 'Falta familia de interfaz.' : 'Missing interface family.');
      } else if (famSrc !== famDst) {
        const msg = isEs ? `Incompatibilidad de familia de interfaz entre ${src.id}:${conn.from_port} (${famSrc}) y ${dst.id}:${conn.to_port} (${famDst}).` : `Interface family mismatch between ${src.id}:${conn.from_port} (${famSrc}) and ${dst.id}:${conn.to_port} (${famDst}).`;
        issues.push({ subsystem: 'Mechanical', severity: 'ERROR', message: msg });
        cState = 'INCOMPATIBLE';
        reasons.push(isEs ? `Familia incompatible (${famSrc} vs ${famDst}).` : `Family mismatch (${famSrc} vs ${famDst}).`);
      } else if (famSrc === 'metric_thread') {
        const sizeSrc = parseUnit(pSrc.nominal_size).value;
        const sizeDst = parseUnit(pDst.nominal_size).value;
        const pitchSrc = parseUnit(pSrc.pitch).value;
        const pitchDst = parseUnit(pDst.pitch).value;

        if (sizeSrc === null || sizeDst === null) {
          const msg = isEs ? `Falta el diámetro nominal en ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}; no puede confirmarse la rosca.` : `Missing nominal diameter on ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}; thread match cannot be confirmed.`;
          issues.push({ subsystem: 'Mechanical', severity: 'UNKNOWN', message: msg });
          cState = mergeState(cState, 'UNKNOWN');
          reasons.push(isEs ? 'Falta diámetro nominal de rosca.' : 'Missing thread nominal diameter.');
        } else if (sizeSrc !== sizeDst) {
          const msg = isEs ? `Desacople de diámetro de rosca métrica: M${sizeSrc} (${src.id}) no puede acoplar directamente con M${sizeDst} (${dst.id}).` : `Metric thread diameter mismatch: M${sizeSrc} (${src.id}) cannot mate directly with M${sizeDst} (${dst.id}).`;
          issues.push({ subsystem: 'Mechanical', severity: 'ERROR', message: msg });
          cState = 'INCOMPATIBLE';
          reasons.push(isEs ? `Diámetro incompatible (M${sizeSrc} vs M${sizeDst}).` : `Diameter mismatch (M${sizeSrc} vs M${sizeDst}).`);
        }

        if (pitchSrc === null || pitchDst === null) {
          const msg = isEs ? `Falta el paso de rosca en ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}; no puede asumirse compatibilidad de paso solo por diámetro.` : `Missing thread pitch on ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}; pitch compatibility cannot be assumed from diameter alone.`;
          issues.push({ subsystem: 'Mechanical', severity: 'UNKNOWN', message: msg });
          cState = mergeState(cState, 'UNKNOWN');
          reasons.push(isEs ? 'Falta paso de rosca.' : 'Missing thread pitch.');
        } else if (pitchSrc !== pitchDst) {
          const msg = isEs ? `Desacople de paso de rosca métrica: ${pitchSrc} mm (${src.id}) vs ${pitchDst} mm (${dst.id}).` : `Metric thread pitch mismatch: ${pitchSrc} mm (${src.id}) vs ${pitchDst} mm (${dst.id}).`;
          issues.push({ subsystem: 'Mechanical', severity: 'ERROR', message: msg });
          cState = 'INCOMPATIBLE';
          reasons.push(isEs ? `Paso incompatible (${pitchSrc} vs ${pitchDst} mm).` : `Pitch mismatch (${pitchSrc} vs ${pitchDst} mm).`);
        }

        const gSrc = pSrc.gender ? String(pSrc.gender).toLowerCase() : null;
        const gDst = pDst.gender ? String(pDst.gender).toLowerCase() : null;
        if (!gSrc || !gDst) {
          const msg = isEs ? `Falta el género de rosca en ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}; no puede confirmarse el acople.` : `Missing thread gender on ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}; mating cannot be confirmed.`;
          issues.push({ subsystem: 'Mechanical', severity: 'UNKNOWN', message: msg });
          cState = mergeState(cState, 'UNKNOWN');
          reasons.push(isEs ? 'Falta género de rosca.' : 'Missing thread gender.');
        } else if (gSrc === gDst) {
          const gDisp = genderLabel(gSrc, isEs);
          const msg = isEs ? `Colisión de género de rosca: ${src.id}:${conn.from_port} (${gDisp}) y ${dst.id}:${conn.to_port} (${gDisp}) no pueden acoplar directamente.` : `Thread gender collision: ${src.id}:${conn.from_port} (${gSrc}) and ${dst.id}:${conn.to_port} (${gDst}) cannot mate directly.`;
          issues.push({ subsystem: 'Mechanical', severity: 'ERROR', message: msg });
          cState = 'INCOMPATIBLE';
          reasons.push(isEs ? `Colisión de género (${gDisp} con ${gDisp}).` : `Gender collision (${gSrc} to ${gSrc}).`);
        }
      } else if (famSrc === 'dovetail') {
        const sSrc = pSrc.nominal_size ? String(pSrc.nominal_size).toLowerCase() : null;
        const sDst = pDst.nominal_size ? String(pDst.nominal_size).toLowerCase() : null;
        if (!sSrc || !sDst) {
          const msg = isEs ? `Falta el estándar de cola de milano en ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}.` : `Missing dovetail standard on ${src.id}:${conn.from_port} -> ${dst.id}:${conn.to_port}.`;
          issues.push({ subsystem: 'Mechanical', severity: 'UNKNOWN', message: msg });
          cState = mergeState(cState, 'UNKNOWN');
          reasons.push(isEs ? 'Falta estándar de cola de milano.' : 'Missing dovetail standard.');
        } else if (sSrc !== sDst) {
          const msg = isEs ? `Estándar de cola de milano incompatible: barra '${sSrc}' vs mordaza '${sDst}'.` : `Dovetail standard mismatch: '${sSrc}' bar vs '${sDst}' saddle.`;
          issues.push({ subsystem: 'Mechanical', severity: 'ERROR', message: msg });
          cState = 'INCOMPATIBLE';
          reasons.push(isEs ? `Estándar incompatible (${sSrc} vs ${sDst}).` : `Standard mismatch (${sSrc} vs ${sDst}).`);
        }
      }

      mechState = mergeState(mechState, cState);
      connectionResults.push({
        index: idx,
        fromComponent: src.id,
        fromPort: conn.from_port,
        toComponent: dst.id,
        toPort: conn.to_port,
        family: famSrc || 'UNKNOWN',
        fromSpec: formatThreadSpec(pSrc, lang),
        toSpec: formatThreadSpec(pDst, lang),
        fromGender: pSrc.gender || 'UNKNOWN',
        toGender: pDst.gender || 'UNKNOWN',
        state: cState,
        reason: reasons.length > 0 ? reasons.join(' ') : (isEs ? 'Acople directo verificado.' : 'Direct mate verified.')
      });
    });

    // 2. OPTICAL TRAIN, BACKFOCUS & IMAGE CIRCLE
    const trace = traceOpticalPath(rig, lang);
    const opticalTrainIds = trace.found ? trace.path : Object.values(rig.components)
      .filter(c => c.type !== 'mount' && c.type !== 'power_supply')
      .map(c => c.id);
    const opticalTrain = opticalTrainIds.map(id => rig.components[id]).filter(Boolean);

    let optState = 'NOT EVALUABLE';
    let totalBackfocusTarget = null;
    let toleranceMm = null;
    let mechanicalBackfocus = null;
    let effectiveBackfocus = null;
    let filterShift = 0;
    let backfocusDelta = null;
    let imageCircle = null;
    let sensorWidth = null;
    let sensorHeight = null;
    let sensorDiagonal = null;
    let effectiveFRatio = null;
    let nativeFRatio = null;
    let apertureMm = null;
    let focalLengthMm = null;
    let correctorId = null;
    const backfocusBreakdown = [];

    const scope = opticalTrain.find(c => c.type === 'telescope');
    const camera = opticalTrain.find(c => c.type === 'camera');

    if (!scope || !camera) {
      optState = 'NOT EVALUABLE';
      issues.push({ subsystem: 'Optical', severity: 'INFO', message: isEs ? 'El equipo requiere al menos un telescopio y una cámara para la evaluación óptica.' : 'Rig requires at least one telescope and one camera for optical evaluation.' });
    } else if (!trace.found) {
      optState = 'INCOMPATIBLE';
      issues.push({ subsystem: 'Optical', severity: 'ERROR', message: trace.reason });
    } else {
      optState = 'COMPATIBLE';
      apertureMm = parseUnit(scope.aperture).value;
      focalLengthMm = parseUnit(scope.focal_length).value;
      nativeFRatio = scope.f_ratio !== undefined && scope.f_ratio !== null
        ? Number(scope.f_ratio)
        : (apertureMm && focalLengthMm ? Number((focalLengthMm / apertureMm).toFixed(2)) : null);
      effectiveFRatio = nativeFRatio;

      opticalTrain.forEach(c => {
        if (c.type === 'reducer' && c.reduction_factor && effectiveFRatio !== null) {
          effectiveFRatio = Number((effectiveFRatio * Number(c.reduction_factor)).toFixed(2));
        }
      });

      if (camera.sensor) {
        sensorWidth = parseUnit(camera.sensor.width).value;
        sensorHeight = parseUnit(camera.sensor.height).value;
        const explicitDiag = parseUnit(camera.sensor.diagonal).value;
        if (explicitDiag !== null) {
          sensorDiagonal = explicitDiag;
        } else if (sensorWidth !== null && sensorHeight !== null) {
          sensorDiagonal = Number(Math.sqrt(sensorWidth * sensorWidth + sensorHeight * sensorHeight).toFixed(2));
        }
      }

      if (sensorDiagonal === null) {
        issues.push({ subsystem: 'Optical', severity: 'UNKNOWN', message: isEs ? `Faltan dimensiones de sensor en la cámara '${camera.id}'; no puede verificarse la cobertura del círculo de imagen.` : `Camera '${camera.id}' is missing sensor dimensions; image circle coverage cannot be verified.` });
        optState = mergeState(optState, 'UNKNOWN');
      }

      // Minimum declared image circle along the optical train
      opticalTrain.forEach(comp => {
        Object.values(comp.optical_ports || {}).forEach(port => {
          const ic = parseUnit(port.image_circle).value;
          if (ic !== null && (imageCircle === null || ic < imageCircle)) {
            imageCircle = ic;
          }
        });
      });

      if (imageCircle === null) {
        issues.push({ subsystem: 'Optical', severity: 'UNKNOWN', message: isEs ? 'Ningún componente declara un diámetro de círculo de imagen corregido; no puede verificarse la iluminación en esquinas.' : 'No component declares a corrected image circle diameter; corner illumination cannot be verified.' });
        optState = mergeState(optState, 'UNKNOWN');
      } else if (sensorDiagonal !== null && sensorDiagonal > imageCircle) {
        issues.push({
          subsystem: 'Optical',
          severity: 'WARNING',
          message: isEs ? `La diagonal del sensor (${sensorDiagonal.toFixed(1)} mm) supera el círculo de imagen corregido (${imageCircle.toFixed(1)} mm). Se espera viñeteo y aberraciones fuera de eje en las esquinas.` : `Sensor diagonal (${sensorDiagonal.toFixed(1)} mm) exceeds corrected image circle (${imageCircle.toFixed(1)} mm). Corner vignetting and off-axis aberrations expected.`
        });
        optState = mergeState(optState, 'COMPATIBLE WITH CONDITIONS');
      }

      // Backfocus check from corrector/reducer/flattener to camera
      const correctorIdx = opticalTrain.findIndex(c => ['reducer', 'flattener', 'corrector'].includes(c.type));
      if (correctorIdx !== -1) {
        const corr = opticalTrain[correctorIdx];
        correctorId = corr.id;
        totalBackfocusTarget = parseUnit(corr.required_backfocus).value;
        toleranceMm = (corr.tolerance_mm !== undefined && corr.tolerance_mm !== null) ? Number(corr.tolerance_mm) : null;

        if (totalBackfocusTarget === null) {
          issues.push({
            subsystem: 'Optical',
            severity: 'UNKNOWN',
            message: isEs ? `El corrector '${corr.id}' no especifica required_backfocus; no puede evaluarse el espaciado.` : `Corrector '${corr.id}' does not specify required_backfocus; spacing cannot be evaluated.`
          });
          optState = mergeState(optState, 'UNKNOWN');
        } else {
          let sumMech = 0;
          let missingLength = false;
          const downstream = opticalTrain.slice(correctorIdx + 1);

          downstream.forEach(comp => {
            if (comp.type === 'camera') {
              const flange = parseUnit(comp.flange_focal_distance).value;
              const camRole = isEs ? 'Distancia de brida de cámara' : 'Camera flange distance';
              if (flange === null) {
                missingLength = true;
                backfocusBreakdown.push({
                  id: comp.id,
                  model: compModel(comp, isEs),
                  role: camRole,
                  lengthMm: null,
                  shiftMm: 0
                });
                issues.push({
                  subsystem: 'Optical',
                  severity: 'UNKNOWN',
                  message: isEs
                    ? `Falta flange_focal_distance en la cámara '${comp.id}'; no puede confirmarse el backfocus.`
                    : `Missing flange_focal_distance on camera '${comp.id}'; backfocus cannot be confirmed.`
                });
              } else {
                sumMech += flange;
                backfocusBreakdown.push({
                  id: comp.id,
                  model: compModel(comp, isEs),
                  role: camRole,
                  lengthMm: flange,
                  shiftMm: 0
                });
              }
            } else {
              const len = parseUnit(comp.optical_length).value;
              let itemShift = 0;
              const ft = parseUnit(comp.thickness || comp.filter_thickness).value;
              if (ft !== null && ft > 0) {
                const n = comp.refractive_index !== undefined && comp.refractive_index !== null ? Number(comp.refractive_index) : null;
                if (n === null) {
                  issues.push({
                    subsystem: 'Optical',
                    severity: 'UNKNOWN',
                    message: isEs ? `El filtro en '${comp.id}' declara espesor (${ft} mm) sin refractive_index; no puede calcularse exactamente el desplazamiento de foco.` : `Filter on '${comp.id}' declares thickness (${ft} mm) without refractive_index; focus shift cannot be computed exactly.`
                  });
                  optState = mergeState(optState, 'UNKNOWN');
                } else {
                  itemShift = ft * (1 - 1 / n);
                  filterShift += itemShift;
                  issues.push({
                    subsystem: 'Optical',
                    severity: 'INFO',
                    message: isEs ? `El filtro en '${comp.id}' (t = ${ft.toFixed(2)} mm, n = ${n}) desplaza el plano focal aguas abajo en +${itemShift.toFixed(2)} mm (camino óptico efectivo reducido en ${itemShift.toFixed(2)} mm).` : `Filter in '${comp.id}' (t = ${ft.toFixed(2)} mm, n = ${n}) shifts focal plane downstream by +${itemShift.toFixed(2)} mm (effective optical path reduced by ${itemShift.toFixed(2)} mm).`
                  });
                }
              }

              if (len === null) {
                missingLength = true;
                backfocusBreakdown.push({
                  id: comp.id,
                  model: compModel(comp, isEs),
                  role: comp.type,
                  lengthMm: null,
                  shiftMm: Number(itemShift.toFixed(2))
                });
                issues.push({
                  subsystem: 'Optical',
                  severity: 'UNKNOWN',
                  message: isEs ? `Falta optical_length en '${comp.id}'; no puede confirmarse el backfocus total.` : `Missing optical_length on '${comp.id}'; total backfocus cannot be confirmed.`
                });
              } else {
                sumMech += len;
                backfocusBreakdown.push({
                  id: comp.id,
                  model: compModel(comp, isEs),
                  role: comp.type,
                  lengthMm: len,
                  shiftMm: Number(itemShift.toFixed(2))
                });
              }
            }
          });

          if (missingLength) {
            optState = mergeState(optState, 'UNKNOWN');
          } else {
            mechanicalBackfocus = Number(sumMech.toFixed(2));
            filterShift = Number(filterShift.toFixed(2));
            effectiveBackfocus = Number((sumMech - filterShift).toFixed(2));
            backfocusDelta = Number((effectiveBackfocus - totalBackfocusTarget).toFixed(2));

            if (toleranceMm === null) {
              issues.push({
                subsystem: 'Optical',
                severity: 'INFO',
                message: isEs ? `El fabricante no especifica la tolerancia de backfocus para '${corr.id}' (UNKNOWN).` : `Backfocus tolerance for '${corr.id}' is not specified by manufacturer (UNKNOWN).`
              });
              if (Math.abs(backfocusDelta) < 0.01) {
                issues.push({
                  subsystem: 'Optical',
                  severity: 'INFO',
                  message: isEs ? `El backfocus efectivo coincide con el objetivo nominal (${effectiveBackfocus.toFixed(2)} mm vs ${totalBackfocusTarget.toFixed(2)} mm).` : `Effective backfocus matches nominal target (${effectiveBackfocus.toFixed(2)} mm vs ${totalBackfocusTarget.toFixed(2)} mm).`
                });
              } else if (Math.abs(backfocusDelta) > 2.0) {
                issues.push({
                  subsystem: 'Optical',
                  severity: 'ERROR',
                  message: isEs ? `Error de backfocus: efectivo ${effectiveBackfocus.toFixed(2)} mm vs requerido ${totalBackfocusTarget.toFixed(2)} mm (Δ = ${backfocusDelta > 0 ? '+' : ''}${backfocusDelta.toFixed(2)} mm).` : `Backfocus error: effective ${effectiveBackfocus.toFixed(2)} mm vs required ${totalBackfocusTarget.toFixed(2)} mm (Δ = ${backfocusDelta > 0 ? '+' : ''}${backfocusDelta.toFixed(2)} mm).`
                });
                optState = mergeState(optState, 'INCOMPATIBLE');
              } else {
                issues.push({
                  subsystem: 'Optical',
                  severity: 'UNKNOWN',
                  message: isEs ? `El backfocus se desvía ${backfocusDelta > 0 ? '+' : ''}${backfocusDelta.toFixed(2)} mm respecto de ${totalBackfocusTarget.toFixed(2)} mm, pero la tolerancia del fabricante es UNKNOWN.` : `Backfocus deviates by ${backfocusDelta > 0 ? '+' : ''}${backfocusDelta.toFixed(2)} mm from ${totalBackfocusTarget.toFixed(2)} mm, but manufacturer tolerance is UNKNOWN.`
                });
                optState = mergeState(optState, 'UNKNOWN');
              }
            } else if (Math.abs(backfocusDelta) > toleranceMm) {
              issues.push({
                subsystem: 'Optical',
                severity: 'ERROR',
                message: isEs ? `Backfocus fuera de tolerancia: efectivo ${effectiveBackfocus.toFixed(2)} mm vs requerido ${totalBackfocusTarget.toFixed(2)} mm ± ${toleranceMm.toFixed(2)} mm (Δ = ${backfocusDelta > 0 ? '+' : ''}${backfocusDelta.toFixed(2)} mm).` : `Backfocus out of tolerance: effective ${effectiveBackfocus.toFixed(2)} mm vs required ${totalBackfocusTarget.toFixed(2)} mm ± ${toleranceMm.toFixed(2)} mm (Δ = ${backfocusDelta > 0 ? '+' : ''}${backfocusDelta.toFixed(2)} mm).`
              });
              optState = mergeState(optState, 'INCOMPATIBLE');
            } else if (Math.abs(backfocusDelta) > toleranceMm * 0.5) {
              issues.push({
                subsystem: 'Optical',
                severity: 'WARNING',
                message: isEs ? `Backfocus dentro de la tolerancia de ±${toleranceMm.toFixed(2)} mm pero próximo al límite: efectivo ${effectiveBackfocus.toFixed(2)} mm vs ${totalBackfocusTarget.toFixed(2)} mm (Δ = ${backfocusDelta > 0 ? '+' : ''}${backfocusDelta.toFixed(2)} mm).` : `Backfocus within ±${toleranceMm.toFixed(2)} mm tolerance but near edge: effective ${effectiveBackfocus.toFixed(2)} mm vs ${totalBackfocusTarget.toFixed(2)} mm (Δ = ${backfocusDelta > 0 ? '+' : ''}${backfocusDelta.toFixed(2)} mm).`
              });
              optState = mergeState(optState, 'COMPATIBLE WITH CONDITIONS');
            }
          }
        }
      }
    }

    // 3. POWER & 12V DC ELECTRICAL BUDGET
    const psus = Object.values(rig.components).filter(c => c.type === 'power_supply');
    const powerBreakdown = [];
    let powState = 'NOT EVALUABLE';
    let totalContAmps = 0;
    let totalPeakAmps = 0;
    let psuCapacityAmps = null;
    let psuPeakCapacityAmps = null;
    let psuVoltage = null;
    let psuPolarity = null;
    let missingPowerData = false;

    const consumers = Object.values(rig.components).filter(c =>
      c.electrical_ports && Object.values(c.electrical_ports).some(ep => ep.port_type === 'power_in')
    );

    if (psus.length === 0) {
      powState = 'NOT EVALUABLE';
      issues.push({ subsystem: 'Power', severity: 'INFO', message: isEs ? 'No hay fuente de alimentación definida en el equipo; no se evaluó el presupuesto eléctrico.' : 'No power supply defined in rig; electrical budget not evaluated.' });
    } else {
      powState = 'COMPATIBLE';
      const psu = psus[0];
      const pPort = Object.values(psu.electrical_ports || {})[0] || {};
      psuCapacityAmps = parseUnit(pPort.current).value;
      psuPeakCapacityAmps = parseUnit(pPort.peak_current).value;
      psuVoltage = parseUnit(pPort.voltage).value;
      psuPolarity = pPort.polarity || null;

      if (psuCapacityAmps === null || psuVoltage === null) {
        missingPowerData = true;
        issues.push({ subsystem: 'Power', severity: 'UNKNOWN', message: isEs ? `Falta tensión o corriente nominal en la fuente '${psu.id}'.` : `Power supply '${psu.id}' is missing rated voltage or current.` });
        powState = mergeState(powState, 'UNKNOWN');
      }

      consumers.forEach(comp => {
        Object.entries(comp.electrical_ports || {}).forEach(([pid, ep]) => {
          if (ep.port_type !== 'power_in') return;
          const v = parseUnit(ep.voltage).value;
          const c = parseUnit(ep.current).value;
          const pk = parseUnit(ep.peak_current).value;

          powerBreakdown.push({
            id: comp.id,
            model: compModel(comp, isEs),
            port: pid,
            voltage: v,
            polarity: ep.polarity || null,
            contAmps: c,
            peakAmps: pk !== null ? pk : c,
            peakInferred: pk === null && c !== null
          });

          if (v === null || c === null) {
            missingPowerData = true;
            issues.push({
              subsystem: 'Power',
              severity: 'UNKNOWN',
              message: isEs ? `Falta especificación eléctrica en '${comp.id}:${pid}' (${v === null ? 'tensión' : ''}${v === null && c === null ? ', ' : ''}${c === null ? 'corriente continua' : ''}).` : `Component '${comp.id}:${pid}' is missing electrical rating (${v === null ? 'voltage' : ''}${v === null && c === null ? ', ' : ''}${c === null ? 'continuous current' : ''}).`
            });
            powState = mergeState(powState, 'UNKNOWN');
          } else {
            totalContAmps += c;
            totalPeakAmps += (pk !== null ? pk : c);
            if (psuVoltage !== null && Math.abs(v - psuVoltage) > 0.5) {
              issues.push({
                subsystem: 'Power',
                severity: 'ERROR',
                message: isEs ? `Desacople de tensión en '${comp.id}': requiere ${v} V pero la fuente '${psu.id}' entrega ${psuVoltage} V.` : `Voltage mismatch on '${comp.id}': requires ${v} V but PSU '${psu.id}' supplies ${psuVoltage} V.`
              });
              powState = mergeState(powState, 'INCOMPATIBLE');
            }
          }

          if (!ep.polarity || !psuPolarity) {
            issues.push({
              subsystem: 'Power',
              severity: 'UNKNOWN',
              message: isEs ? `Polaridad de conector no especificada entre '${psu.id}' y '${comp.id}:${pid}'; no puede confirmarse la coincidencia.` : `Connector polarity unspecified between '${psu.id}' and '${comp.id}:${pid}'; polarity match cannot be confirmed.`
            });
            powState = mergeState(powState, 'UNKNOWN');
          } else if (ep.polarity !== psuPolarity) {
            issues.push({
              subsystem: 'Power',
              severity: 'ERROR',
              message: isEs ? `Polaridad incompatible en '${comp.id}': espera ${ep.polarity}, la fuente entrega ${psuPolarity}.` : `Polarity mismatch on '${comp.id}': expects ${ep.polarity}, PSU supplies ${psuPolarity}.`
            });
            powState = mergeState(powState, 'INCOMPATIBLE');
          }
        });
      });

      if (psuCapacityAmps !== null && !missingPowerData) {
        if (totalContAmps > psuCapacityAmps) {
          issues.push({
            subsystem: 'Power',
            severity: 'ERROR',
            message: isEs ? `Sobrecarga de fuente: el consumo continuo (${totalContAmps.toFixed(2)} A) supera la corriente nominal continua de la fuente (${psuCapacityAmps.toFixed(1)} A).` : `Power supply overload: continuous load (${totalContAmps.toFixed(2)} A) exceeds PSU continuous rating (${psuCapacityAmps.toFixed(1)} A).`
          });
          powState = mergeState(powState, 'INCOMPATIBLE');
        } else if (totalPeakAmps > (psuPeakCapacityAmps !== null ? psuPeakCapacityAmps : psuCapacityAmps * 1.15)) {
          issues.push({
            subsystem: 'Power',
            severity: 'WARNING',
            message: isEs ? `El consumo pico (${totalPeakAmps.toFixed(2)} A) supera el margen seguro de pico de la fuente (${psuCapacityAmps.toFixed(1)} A continuos).` : `Peak current draw (${totalPeakAmps.toFixed(2)} A) exceeds PSU safe surge margin (${psuCapacityAmps.toFixed(1)} A continuous).`
          });
          powState = mergeState(powState, 'COMPATIBLE WITH CONDITIONS');
        }
      }
    }

    // 4. MOUNT PAYLOAD CAPACITY
    const mounts = Object.values(rig.components).filter(c => c.type === 'mount');
    const payloadBreakdown = [];
    let mntState = 'NOT EVALUABLE';
    let totalPayloadKg = 0;
    let mountCapacityKg = null;
    let payloadRatioPct = null;
    let missingMass = false;

    if (mounts.length === 0) {
      mntState = 'NOT EVALUABLE';
      issues.push({ subsystem: 'Mounting', severity: 'INFO', message: isEs ? 'No hay montura definida en el equipo; no se evaluó la capacidad de carga.' : 'No mount defined in rig; payload capacity not evaluated.' });
    } else {
      mntState = 'COMPATIBLE';
      const mount = mounts[0];
      mountCapacityKg = parseUnit(mount.payload_capacity).value;

      Object.values(rig.components).forEach(c => {
        if (c.type === 'mount' || c.type === 'power_supply') return;
        const m = parseUnit(c.mass);
        let kg = null;
        if (m.value !== null) {
          kg = m.unit.toLowerCase() === 'g' ? m.value / 1000 : m.value;
          totalPayloadKg += kg;
        } else {
          missingMass = true;
          issues.push({
            subsystem: 'Mounting',
            severity: 'UNKNOWN',
            message: isEs ? `Falta la masa de '${c.id}'; no puede confirmarse la carga total sobre la montura.` : `Missing mass for '${c.id}'; total mount payload cannot be confirmed.`
          });
          mntState = mergeState(mntState, 'UNKNOWN');
        }
        payloadBreakdown.push({
          id: c.id,
          model: compModel(c, isEs),
          type: c.type,
          massKg: kg !== null ? Number(kg.toFixed(3)) : null
        });
      });

      if (mountCapacityKg === null) {
        issues.push({
          subsystem: 'Mounting',
          severity: 'UNKNOWN',
          message: isEs ? `La montura '${mount.id}' no especifica payload_capacity.` : `Mount '${mount.id}' does not specify payload_capacity.`
        });
        mntState = mergeState(mntState, 'UNKNOWN');
      } else if (!missingMass) {
        const ratio = mountCapacityKg > 0 ? totalPayloadKg / mountCapacityKg : 0;
        payloadRatioPct = Number((ratio * 100).toFixed(1));

        if (ratio > 1.0) {
          issues.push({
            subsystem: 'Mounting',
            severity: 'ERROR',
            message: isEs ? `Capacidad de montura excedida: la carga útil total (${totalPayloadKg.toFixed(2)} kg) representa el ${payloadRatioPct.toFixed(0)}% de la capacidad nominal (${mountCapacityKg.toFixed(1)} kg).` : `Mount capacity exceeded: total payload (${totalPayloadKg.toFixed(2)} kg) is ${payloadRatioPct.toFixed(0)}% of rated capacity (${mountCapacityKg.toFixed(1)} kg).`
          });
          mntState = mergeState(mntState, 'INCOMPATIBLE');
        } else if (ratio > 0.65) {
          issues.push({
            subsystem: 'Mounting',
            severity: 'WARNING',
            message: isEs ? `La carga útil (${totalPayloadKg.toFixed(2)} kg) representa el ${payloadRatioPct.toFixed(0)}% de la capacidad visual nominal (${mountCapacityKg.toFixed(1)} kg). El límite recomendado para astrofotografía guiada es <= 65%.` : `Payload (${totalPayloadKg.toFixed(2)} kg) is ${payloadRatioPct.toFixed(0)}% of rated visual capacity (${mountCapacityKg.toFixed(1)} kg). Recommended astrophotography guiding limit is <= 65%.`
          });
          mntState = mergeState(mntState, 'COMPATIBLE WITH CONDITIONS');
        }
      }
    }

    // Overall verdict from subsystems (no arbitrary percentage score)
    const subStates = [mechState, optState, powState, mntState];
    let overallState = 'NOT EVALUABLE';
    if (subStates.some(s => s === 'INCOMPATIBLE')) overallState = 'INCOMPATIBLE';
    else if (subStates.some(s => s === 'UNKNOWN')) overallState = 'UNKNOWN';
    else if (subStates.some(s => s === 'COMPATIBLE WITH CONDITIONS')) overallState = 'COMPATIBLE WITH CONDITIONS';
    else if (subStates.some(s => s === 'COMPATIBLE')) overallState = 'COMPATIBLE';

    return {
      state: overallState,
      subsystems: {
        mechanical: mechState,
        optical: optState,
        power: powState,
        mounting: mntState
      },
      issues,
      unknowns: collectUnknowns(rig, lang),
      connections: connectionResults,
      opticalTrain,
      backfocusBreakdown,
      payloadBreakdown,
      powerBreakdown,
      summary: {
        correctorId,
        totalBackfocusTarget,
        toleranceMm,
        mechanicalBackfocus,
        effectiveBackfocus,
        filterShift: Number(filterShift.toFixed(2)),
        backfocusDelta,
        imageCircle,
        sensorWidth,
        sensorHeight,
        sensorDiagonal,
        apertureMm,
        focalLengthMm,
        nativeFRatio,
        effectiveFRatio,
        totalPayloadKg: missingMass ? null : Number(totalPayloadKg.toFixed(2)),
        partialPayloadKg: Number(totalPayloadKg.toFixed(2)),
        mountCapacityKg,
        payloadRatioPct,
        totalContAmps: missingPowerData ? null : Number(totalContAmps.toFixed(2)),
        totalPeakAmps: missingPowerData ? null : Number(totalPeakAmps.toFixed(2)),
        psuCapacityAmps,
        psuPeakCapacityAmps,
        psuVoltage,
        psuPolarity
      }
    };
  }

  /**
   * Backfocus Combinatorial Spacer Solver (keeps uniform thread series per stack)
   */
  function solveBackfocus(missingDistance, tolerance = 0.5, threadFilter = 'M48x0.75', maxSpacers = 4, customSpacers = DEFAULT_SPACERS) {
    const missing = Math.abs(Number(missingDistance) || 0);
    const tol = Math.max(0.05, Number(tolerance) || 0.5);
    if (missing < 0.1) return [];

    const pool = threadFilter && threadFilter !== 'ALL'
      ? customSpacers.filter(s => s.thread.toLowerCase() === threadFilter.toLowerCase())
      : customSpacers;

    // Group by thread series so a single solution never mixes incompatible threads
    const seriesGroups = {};
    pool.forEach(sp => {
      const k = sp.thread;
      if (!seriesGroups[k]) seriesGroups[k] = [];
      seriesGroups[k].push(sp);
    });

    const solutions = [];

    Object.values(seriesGroups).forEach(group => {
      const sorted = [...group].sort((a, b) => b.length - a.length);

      function search(combo, curLen, startIdx) {
        if (combo.length > maxSpacers) return;
        const delta = curLen - missing;
        if (combo.length > 0 && Math.abs(delta) <= tol) {
          solutions.push({
            thread: combo[0].thread,
            spacers: [...combo],
            totalLength: Number(curLen.toFixed(2)),
            error: Number(delta.toFixed(2))
          });
        }
        if (combo.length === maxSpacers) return;
        for (let i = startIdx; i < sorted.length; i++) {
          const sp = sorted[i];
          if (curLen + sp.length <= missing + tol + 0.001) {
            combo.push(sp);
            search(combo, curLen + sp.length, i);
            combo.pop();
          }
        }
      }

      search([], 0, 0);
    });

    solutions.sort((a, b) =>
      a.spacers.length - b.spacers.length ||
      Math.abs(a.error) - Math.abs(b.error) ||
      a.thread.localeCompare(b.thread)
    );
    return solutions.slice(0, 10);
  }

  function oppositeGender(g) {
    return g === 'male' ? 'female' : 'male';
  }

  function portsMate(a, b) {
    return a.size === b.size && Math.abs(a.pitch - b.pitch) < 1e-6 && a.gender !== b.gender;
  }

  /**
   * Mechanical Thread Adapter Chain Solver (BFS over catalog adapters only; never invents parts)
   * Finds direct connection or shortest adapter chain (up to 3 adapters) connecting
   * upstream port `fromPort` ({size, pitch, gender}) to downstream port `toPort` ({size, pitch, gender}).
   */
  function solveAdapters(fromPort, toPort, maxDepth = 3, catalog = DEFAULT_ADAPTERS) {
    if (!fromPort || !toPort) return { status: 'INVALID', chains: [] };

    if (portsMate(fromPort, toPort)) {
      return { status: 'DIRECT', chains: [[]] };
    }

    // Build bidirectional orientation views of each catalog adapter
    const oriented = [];
    catalog.forEach(adp => {
      oriented.push({ adapter: adp, entry: adp.in, exit: adp.out, reversed: false });
      if (
        adp.in.size !== adp.out.size ||
        adp.in.pitch !== adp.out.pitch ||
        adp.in.gender !== adp.out.gender
      ) {
        oriented.push({ adapter: adp, entry: adp.out, exit: adp.in, reversed: true });
      }
    });

    const portKey = (p) => `${p.size}:${p.pitch}:${p.gender}`;
    const results = [];
    const queue = [{ currentOut: fromPort, chain: [], usedIds: new Set(), visitedPorts: new Set([portKey(fromPort)]) }];

    while (queue.length > 0) {
      const node = queue.shift();
      if (node.chain.length >= maxDepth) continue;

      for (let i = 0; i < oriented.length; i++) {
        const step = oriented[i];
        if (node.usedIds.has(step.adapter.id)) continue;
        if (!portsMate(node.currentOut, step.entry)) continue;

        const outKey = portKey(step.exit);
        if (node.visitedPorts.has(outKey)) continue;

        const nextChain = [...node.chain, step];
        if (portsMate(step.exit, toPort)) {
          results.push(nextChain);
        } else if (nextChain.length < maxDepth) {
          const nextUsed = new Set(node.usedIds);
          nextUsed.add(step.adapter.id);
          const nextVisited = new Set(node.visitedPorts);
          nextVisited.add(outKey);
          queue.push({ currentOut: step.exit, chain: nextChain, usedIds: nextUsed, visitedPorts: nextVisited });
        }
      }
    }

    results.sort((a, b) => {
      if (a.length !== b.length) return a.length - b.length;
      const lenA = a.reduce((acc, s) => acc + s.adapter.optical_length, 0);
      const lenB = b.reduce((acc, s) => acc + s.adapter.optical_length, 0);
      return lenA - lenB;
    });

    const unique = [];
    const seen = new Set();
    results.forEach(chain => {
      const key = chain.map(s => s.adapter.id + (s.reversed ? 'R' : '')).join('->');
      if (!seen.has(key)) {
        seen.add(key);
        unique.push({
          steps: chain.map(s => ({
            id: s.adapter.id,
            model: s.adapter.model,
            model_es: s.adapter.model_es || s.adapter.model,
            optical_length: s.adapter.optical_length,
            entry: s.entry,
            exit: s.exit
          })),
          totalLength: Number(chain.reduce((acc, s) => acc + s.adapter.optical_length, 0).toFixed(2))
        });
      }
    });

    return {
      status: unique.length > 0 ? 'SOLVED' : 'NO_CATALOG_PATH',
      chains: unique.slice(0, 6)
    };
  }

  return {
    DEFAULT_SPACERS,
    DEFAULT_ADAPTERS,
    parseUnit,
    formatThreadSpec,
    collectUnknowns,
    evaluateRig,
    solveBackfocus,
    solveAdapters,
    oppositeGender
  };
});
