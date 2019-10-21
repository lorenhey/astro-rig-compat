/**
 * astro-rig-compat — Controlador de interfaz web / Web Interface Controller (v1.2.0)
 * Public Domain — CC0 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/)
 */

(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'arc-theme';
  const LANG_STORAGE_KEY = 'arc-lang';

  const I18N = {
    es: {
      docTitle: 'astro-rig-compat — Verificador de compatibilidad de trenes astronómicos',
      siteSubtitle: 'Verificación basada en restricciones de equipos astronómicos: roscas mecánicas, backfocus, círculo de imagen, carga de montura y alimentación 12 V CC.',
      langAria: 'Idioma',
      langLabel: 'Idioma:',
      themeAria: 'Tema de color',
      themeLabel: 'Tema:',
      themeSystem: 'Sistema',
      themeDark: 'Oscuro',
      themeLight: 'Claro',
      repoLink: 'Repositorio',
      rigPresetLabel: 'Equipo predefinido:',
      loadJsonBtn: 'Cargar JSON…',
      loadJsonTitle: 'Cargar un archivo JSON local de equipo (o arrastrarlo sobre esta barra)',
      exportJsonBtn: 'Exportar JSON',
      copyReportBtn: 'Copiar informe',
      sidebarAria: 'Veredicto y contenido',
      overallStateHeading: 'Estado general',
      evaluating: 'EVALUANDO',
      subMechanical: 'Mecánico',
      subOptical: 'Óptico',
      subPower: 'Eléctrico',
      subMounting: 'Montura',
      sectionsAria: 'Secciones del documento',
      sectionsHeading: 'Secciones',
      toc1: '1. Veredicto y resumen',
      toc2: '2. Tren óptico y acoples',
      toc3: '3. Backfocus y cono de rayos',
      toc4: '4. Sensor y círculo de imagen',
      toc5: '5. Montura y presupuesto 12 V CC',
      toc6: '6. Restricciones y faltantes',
      toc7: '7. Espaciadores y adaptadores',
      toc8: '8. Ecuaciones y CLI Python',
      sec1Heading: '1. Veredicto y resumen del equipo',
      loadingConfig: 'Cargando configuración…',
      verdictPrefix: 'VEREDICTO:',
      thSubsystemRole: 'Subsistema / Rol',
      thComponent: 'Componente',
      thKeyParams: 'Parámetros clave',
      sec2Heading: '2. Tren óptico y acoples mecánicos',
      fig1Caption: 'Figura 1. Tren óptico ordenado desde el objetivo hasta el plano del sensor. Cada unión se evalúa de forma independiente según familia de interfaz, diámetro de rosca métrica, paso y acople macho-hembra.',
      thCoupling: 'Acople (Aguas arriba → Aguas abajo)',
      thThreadInterface: 'Rosca / Interfaz',
      thGender: 'Género',
      thStatus: 'Estado',
      thEvaluation: 'Evaluación',
      sec3Heading: '3. Backfocus y cono longitudinal de rayos',
      thCompDownstream: 'Componente (aguas abajo del corrector)',
      thRole: 'Rol',
      thMechLength: 'Longitud mecánica',
      thFilterShift: 'Desplaz. filtro / Delta',
      fig2Caption: 'Figura 2. Izquierda: convergencia del haz marginal con la relación focal efectiva. Derecha: vista ampliada alrededor del plano focal nominal del corrector mostrando la tolerancia declarada (cuando se conoce) y el corrimiento real del sensor ΔB.',
      sec4Heading: '4. Geometría del sensor y círculo de imagen',
      thActiveArea: 'Área activa (An × Al)',
      thSensorDiag: 'Diagonal del sensor (D)',
      thImageCircle: 'Círculo de imagen (Ø)',
      thRatio: 'Relación (Ø / D)',
      thIllumAssess: 'Evaluación de iluminación',
      fig3Caption: 'Figura 3. Proyección frontal a escala del área activa rectangular del sensor frente al menor círculo de imagen corregido declarado a lo largo del tren óptico.',
      sec5Heading: '5. Carga de montura y presupuesto eléctrico 12 V CC',
      sec51Heading: '5.1 Desglose de carga útil en la montura',
      thMountedComp: 'Componente montado',
      thType: 'Tipo',
      thMass: 'Masa',
      sec52Heading: '5.2 Presupuesto de distribución eléctrica 12 V CC',
      thConsumer: 'Consumidor',
      thVoltage: 'Tensión',
      thPolarity: 'Polaridad',
      thContinuous: 'Continua',
      thPeak: 'Pico',
      powerFootnote: '* Cuando un componente omite la corriente pico pero especifica la corriente continua, se muestra la corriente continua como cota inferior.',
      sec6Heading: '6. Registro de restricciones y parámetros no especificados',
      thSeverity: 'Severidad',
      thSubsystem: 'Subsistema',
      thFinding: 'Hallazgo',
      sec61Heading: '6.1 Campos faltantes de hoja de datos (Unknowns)',
      sec61Note: 'Las especificaciones faltantes se informan como <code class="mono">UNKNOWN</code> en lugar de sustituirse silenciosamente por valores por defecto.',
      thCompId: 'ID de componente',
      thModel: 'Modelo',
      thUnspecified: 'Parámetros no especificados',
      sec7Heading: '7. Solucionadores de espaciadores y adaptadores',
      sec71Legend: '7.1 Solucionador de combinaciones de espaciadores de backfocus (solo catálogo)',
      sec71Note: 'Busca combinaciones discretas de hasta 4 anillos de extensión estándar dentro de una única serie métrica para no apilar nunca diámetros incompatibles.',
      lblMissingDist: 'Distancia faltante (mm)',
      lblTolerance: 'Tolerancia (± mm)',
      lblThreadSeries: 'Serie de rosca',
      optAllSeries: 'Todas las series (agrupadas)',
      btnSolveSpacers: 'Resolver espaciadores',
      btnUseDeficit: 'Usar déficit del equipo activo',
      sec72Legend: '7.2 Búsqueda de cadena de adaptadores de rosca métrica (solo catálogo)',
      sec72Note: 'Evalúa el acople directo o la cadena más corta (hasta 3 piezas) usando únicamente adaptadores presentes en el catálogo. Nunca inventa piezas inexistentes.',
      lblUpThread: 'Rosca aguas arriba',
      lblUpGender: 'Género aguas arriba',
      optMale: 'macho',
      optFemale: 'hembra',
      lblDownThread: 'Rosca aguas abajo',
      lblDownGender: 'Género aguas abajo',
      btnFindAdapters: 'Buscar cadena de adaptadores',
      sec8Heading: '8. Ecuaciones, supuestos y CLI en Python',
      eq1Title: '1. Desplazamiento refractivo de foco por filtro',
      eq1Body: 'Un filtro de vidrio plano-paralelo de espesor <em>t</em> e índice de refracción <em>n</em> desplaza el plano focal convergente aguas abajo en Δz. Por lo tanto, el camino óptico efectivo detrás del corrector es <code>B<sub>eff</sub> = B<sub>mech</sub> − Δz</code>, lo que implica aumentar el espaciado mecánico en +Δz para compensar. La regla práctica habitual <code>t / 3</code> es solo un caso particular para <code>n = 1.50</code> (por ejemplo, sílice fundida con <code>n ≈ 1.46</code> desplaza <code>0.315 · t</code>, no <code>0.333 · t</code>).',
      eq2Title: '2. Error de backfocus',
      eq2Body: 'Medido desde el plano de referencia del corrector hasta el plano del sensor, donde <code>L<sub>i</sub></code> son las longitudes ópticas mecánicas aguas abajo y <code>FFD</code> es la distancia de brida focal de la cámara. Un ΔB negativo indica que faltan espaciadores; un ΔB positivo indica que el tren es demasiado largo.',
      eq3Title: '3. Diagonal del sensor y cobertura de iluminación',
      eq3Body: 'Cuando <code>R<sub>illum</sub> &lt; 1.0</code>, las esquinas del sensor exceden el círculo de imagen corregido y aparecen viñeteo óptico o aberraciones de borde.',
      eq4Title: '4. Carga de montura ecuatorial y presupuesto 12 V CC',
      eq4Body: 'Los fabricantes suelen declarar <code>C<sub>rated</sub></code> para carga visual. Para astrofotografía autoguiada de larga exposición se toma <code>η<sub>mount</sub> &le; 65%</code> como criterio operativo conservador (<code>COMPATIBLE CON CONDICIONES</code> entre 65% y 100%; <code>INCOMPATIBLE</code> por encima de 100%).',
      sec81Heading: '8.1 Referencia de la CLI local en Python',
      sec81Note: 'Para validar equipos en YAML, resolver grafos de adaptadores con NetworkX y ejecutar verificaciones automáticas en CI, use la CLI del paquete Python incluida en este repositorio:',
      footerHtml: '<strong>astro-rig-compat v1.2.0</strong> &mdash; El código fuente original, los catálogos, la documentación y la interfaz web se dedican al <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Dominio Público — CC0 1.0 Universal</a> (<a href="LICENSE" target="_blank" rel="noopener">LICENSE</a>). Las dependencias externas de paquetes Python conservan sus respectivas licencias originales. &mdash; <a href="https://github.com/lorenhey/astro-rig-compat" target="_blank" rel="noopener">github.com/lorenhey/astro-rig-compat</a>'
    },
    en: {
      docTitle: 'astro-rig-compat — Astronomical Rig Compatibility Verifier',
      siteSubtitle: 'Constraint-based astronomical rig verification: mechanical threads, backfocus, image circle, mount payload, and 12 V DC power.',
      langAria: 'Language',
      langLabel: 'Language:',
      themeAria: 'Color theme',
      themeLabel: 'Theme:',
      themeSystem: 'System',
      themeDark: 'Dark',
      themeLight: 'Light',
      repoLink: 'Repository',
      rigPresetLabel: 'Rig preset:',
      loadJsonBtn: 'Load JSON…',
      loadJsonTitle: 'Load a local rig JSON file (or drop onto this bar)',
      exportJsonBtn: 'Export JSON',
      copyReportBtn: 'Copy report',
      sidebarAria: 'Verdict and contents',
      overallStateHeading: 'Overall State',
      evaluating: 'EVALUATING',
      subMechanical: 'Mechanical',
      subOptical: 'Optical',
      subPower: 'Power',
      subMounting: 'Mounting',
      sectionsAria: 'Document sections',
      sectionsHeading: 'Sections',
      toc1: '1. Verdict & Summary',
      toc2: '2. Optical Train & Couplings',
      toc3: '3. Backfocus & Ray Cone',
      toc4: '4. Sensor & Image Circle',
      toc5: '5. Mount & 12 V DC Budget',
      toc6: '6. Constraint Log & Unknowns',
      toc7: '7. Spacer & Adapter Solvers',
      toc8: '8. Equations & Python CLI',
      sec1Heading: '1. Verdict & Rig Summary',
      loadingConfig: 'Loading configuration…',
      verdictPrefix: 'VERDICT:',
      thSubsystemRole: 'Subsystem / Role',
      thComponent: 'Component',
      thKeyParams: 'Key Parameters',
      sec2Heading: '2. Optical Train & Mechanical Couplings',
      fig1Caption: 'Figure 1. Ordered optical train from objective to sensor plane. Each joint is evaluated independently for interface family, metric thread diameter, pitch, and male-to-female mating.',
      thCoupling: 'Coupling (Upstream → Downstream)',
      thThreadInterface: 'Thread / Interface',
      thGender: 'Gender',
      thStatus: 'Status',
      thEvaluation: 'Evaluation',
      sec3Heading: '3. Backfocus & Longitudinal Ray Cone',
      thCompDownstream: 'Component (Downstream of Corrector)',
      thRole: 'Role',
      thMechLength: 'Mechanical Length',
      thFilterShift: 'Filter Shift / Delta',
      fig2Caption: 'Figure 2. Left: marginal beam convergence at the effective focal ratio. Right: magnified view around the corrector nominal focal plane showing declared tolerance (when known) and actual sensor displacement ΔB.',
      sec4Heading: '4. Sensor Geometry & Image Circle',
      thActiveArea: 'Active Area (W × H)',
      thSensorDiag: 'Sensor Diagonal (D)',
      thImageCircle: 'Image Circle (Ø)',
      thRatio: 'Ratio (Ø / D)',
      thIllumAssess: 'Illumination Assessment',
      fig3Caption: 'Figure 3. Front-facing scale projection of the rectangular sensor active area against the minimum corrected image circle declared along the optical path.',
      sec5Heading: '5. Mount Payload & 12 V DC Electrical Budget',
      sec51Heading: '5.1 Mount Payload Breakdown',
      thMountedComp: 'Mounted Component',
      thType: 'Type',
      thMass: 'Mass',
      sec52Heading: '5.2 12 V DC Power Distribution Budget',
      thConsumer: 'Consumer',
      thVoltage: 'Voltage',
      thPolarity: 'Polarity',
      thContinuous: 'Continuous',
      thPeak: 'Peak',
      powerFootnote: '* When a component omits peak current but specifies continuous current, continuous current is shown as a lower bound.',
      sec6Heading: '6. Constraint Log & Unspecified Parameters',
      thSeverity: 'Severity',
      thSubsystem: 'Subsystem',
      thFinding: 'Finding',
      sec61Heading: '6.1 Missing Datasheet Fields (Unknowns)',
      sec61Note: 'Missing specifications are reported as <code class="mono">UNKNOWN</code> rather than silently substituted with defaults.',
      thCompId: 'Component ID',
      thModel: 'Model',
      thUnspecified: 'Unspecified Parameters',
      sec7Heading: '7. Spacer & Adapter Solvers',
      sec71Legend: '7.1 Backfocus Spacer Combination Solver (Catalog Only)',
      sec71Note: 'Searches discrete combinations of up to 4 standard extension rings within a single metric thread series so incompatible diameters are never stacked together.',
      lblMissingDist: 'Missing distance (mm)',
      lblTolerance: 'Tolerance (± mm)',
      lblThreadSeries: 'Thread series',
      optAllSeries: 'All series (grouped)',
      btnSolveSpacers: 'Solve spacers',
      btnUseDeficit: 'Use active rig deficit',
      sec72Legend: '7.2 Metric Thread Adapter Chain Lookup (Catalog Only)',
      sec72Note: 'Evaluates direct mating or shortest chain (up to 3 parts) using only adapters present in the catalog. Never fabricates nonexistent parts.',
      lblUpThread: 'Upstream thread',
      lblUpGender: 'Upstream gender',
      optMale: 'male',
      optFemale: 'female',
      lblDownThread: 'Downstream thread',
      lblDownGender: 'Downstream gender',
      btnFindAdapters: 'Find adapter chain',
      sec8Heading: '8. Equations, Assumptions & Python CLI',
      eq1Title: '1. Filter Refractive Focus Shift',
      eq1Body: 'A plane-parallel glass filter of thickness <em>t</em> and refractive index <em>n</em> shifts the converging focal plane downstream by Δz. Effective optical path behind the corrector is therefore <code>B<sub>eff</sub> = B<sub>mech</sub> − Δz</code>, meaning mechanical spacing must increase by +Δz to compensate. The common rule of thumb <code>t / 3</code> is only a special case for <code>n = 1.50</code> (e.g., fused silica at <code>n ≈ 1.46</code> shifts by <code>0.315 · t</code>, not <code>0.333 · t</code>).',
      eq2Title: '2. Backfocus Error',
      eq2Body: 'Measured from the corrector reference plane to the imaging sensor plane, where <code>L<sub>i</sub></code> are downstream mechanical optical lengths and <code>FFD</code> is camera flange focal distance. Negative ΔB means spacers must be added; positive ΔB means the train is too long.',
      eq3Title: '3. Sensor Diagonal & Illumination Coverage',
      eq3Body: 'When <code>R<sub>illum</sub> &lt; 1.0</code>, the sensor corners extend beyond the corrected image circle and optical vignetting or edge aberrations occur.',
      eq4Title: '4. Equatorial Mount Payload & 12 V DC Budget',
      eq4Body: 'Manufacturers usually state <code>C<sub>rated</sub></code> for visual loads. For long-exposure autoguided astrophotography, <code>η<sub>mount</sub> &le; 65%</code> is treated as a conservative operational guideline (<code>COMPATIBLE WITH CONDITIONS</code> between 65% and 100%; <code>INCOMPATIBLE</code> above 100%).',
      sec81Heading: '8.1 Local Python CLI Reference',
      sec81Note: 'For YAML rig validation, NetworkX adapter graph solving, and automated CI checks, use the Python package CLI included in this repository:',
      footerHtml: '<strong>astro-rig-compat v1.2.0</strong> &mdash; Original source code, catalogs, documentation, and web interface are dedicated to the <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">Public Domain — CC0 1.0 Universal</a> (<a href="LICENSE" target="_blank" rel="noopener">LICENSE</a>). External Python package dependencies retain their respective upstream licenses. &mdash; <a href="https://github.com/lorenhey/astro-rig-compat" target="_blank" rel="noopener">github.com/lorenhey/astro-rig-compat</a>'
    }
  };

  let currentLang = 'es';
  let currentRig = null;
  let currentEval = null;
  let noticeTimer = null;

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLang();
    initApp();
  });

  function isEs() {
    return currentLang !== 'en';
  }

  /* ------------------------------------------------------------------
   * Language management: ES (default) / EN (100% offline)
   * ------------------------------------------------------------------ */
  function getStoredLang() {
    try {
      const v = localStorage.getItem(LANG_STORAGE_KEY);
      if (v === 'en' || v === 'es') return v;
    } catch (_) {
      // ignore storage errors
    }
    return 'es';
  }

  function initLang() {
    currentLang = getStoredLang();
    applyLang(currentLang, false, false);

    document.querySelectorAll('[data-lang-choice]').forEach(btn => {
      btn.addEventListener('click', () => {
        const choice = btn.dataset.langChoice === 'en' ? 'en' : 'es';
        applyLang(choice, true, true);
      });
    });
  }

  function applyLang(lang, persist, rerender) {
    currentLang = lang === 'en' ? 'en' : 'es';
    document.documentElement.setAttribute('lang', currentLang);
    if (persist) {
      try { localStorage.setItem(LANG_STORAGE_KEY, currentLang); } catch (_) {}
    }

    document.querySelectorAll('[data-lang-choice]').forEach(btn => {
      const active = btn.dataset.langChoice === currentLang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });

    const dict = I18N[currentLang] || I18N.es;
    document.title = dict.docTitle;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.dataset.i18nTitle;
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('title', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
      const key = el.dataset.i18nAriaLabel;
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    if (rerender) {
      populateRigSelect();
      updateUI();
      runSpacerSolver();
      runAdapterSolver();
    }
  }

  function populateRigSelect() {
    const select = document.getElementById('rigSelect');
    if (!select || !window.ARCCatalog) return;
    const prevValue = select.value || (currentRig && currentRig.id) || 'refractor-80-aps-c';
    select.innerHTML = '';
    window.ARCCatalog.getAllRigs().forEach(r => {
      const opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent = window.ARCCatalog.getRigName
        ? window.ARCCatalog.getRigName(r, currentLang)
        : r.name;
      select.appendChild(opt);
    });
    if (Array.from(select.options).some(o => o.value === prevValue)) {
      select.value = prevValue;
    }
  }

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
      populateRigSelect();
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
          showNotice(isEs()
            ? 'El equipo activo no tiene un déficit de backfocus calculable.'
            : 'Current rig does not have a computable backfocus deficit.');
          return;
        }
        const deficit = -currentEval.summary.backfocusDelta;
        if (deficit <= 0) {
          showNotice(isEs()
            ? `El equipo activo no tiene falta de backfocus (Delta = ${currentEval.summary.backfocusDelta.toFixed(2)} mm).`
            : `Current rig does not lack backfocus (Delta = ${currentEval.summary.backfocusDelta.toFixed(2)} mm).`);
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
    if (state === 'INCOMPATIBLE') return isEs() ? '[FALLA]' : '[FAIL]';
    if (state === 'UNKNOWN') return isEs() ? '[DESC]' : '[UNK]';
    return '[N/A]';
  }

  function stateLabel(state) {
    if (!isEs()) return state;
    if (state === 'COMPATIBLE') return 'COMPATIBLE';
    if (state === 'COMPATIBLE WITH CONDITIONS') return 'COMPATIBLE CON CONDICIONES';
    if (state === 'INCOMPATIBLE') return 'INCOMPATIBLE';
    if (state === 'UNKNOWN') return 'DESCONOCIDO';
    if (state === 'NOT EVALUABLE') return 'NO EVALUABLE';
    return state;
  }

  function severityLabel(sev) {
    if (!isEs()) return sev;
    if (sev === 'ERROR') return 'ERROR';
    if (sev === 'WARNING') return 'ADVERTENCIA';
    if (sev === 'UNKNOWN') return 'DESCONOCIDO';
    if (sev === 'INFO') return 'INFO';
    return sev;
  }

  function subsystemLabel(sub) {
    if (!isEs()) return sub;
    const map = {
      Mechanical: 'Mecánico',
      Optical: 'Óptico',
      Power: 'Eléctrico',
      Mounting: 'Montura',
      Rig: 'Equipo',
      All: 'Todos'
    };
    return map[sub] || sub;
  }

  function genderText(g) {
    const low = String(g || '?').toLowerCase();
    if (!isEs()) return g || '?';
    if (low === 'male') return 'macho';
    if (low === 'female') return 'hembra';
    if (low === 'unknown') return 'DESCONOCIDO';
    return g || '?';
  }

  function genderInitial(g) {
    const low = String(g || '?').toLowerCase();
    if (low === 'male') return 'M';
    if (low === 'female') return isEs() ? 'H' : 'F';
    return '?';
  }

  function compModelText(comp) {
    if (!comp) return '';
    if (window.ARCCatalog && window.ARCCatalog.getComponentModel) {
      return window.ARCCatalog.getComponentModel(comp, currentLang);
    }
    return isEs() ? (comp.model_es || comp.model || comp.id || '') : (comp.model || comp.model_es || comp.id || '');
  }

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtVal(val, suffix = '') {
    if (val === null || val === undefined || Number.isNaN(val)) return isEs() ? 'DESCONOCIDO' : 'UNKNOWN';
    return suffix ? `${val} ${suffix}` : String(val);
  }

  /* ------------------------------------------------------------------
   * Render complete technical sheet for active rig
   * ------------------------------------------------------------------ */
  function updateUI() {
    if (!currentRig || !window.ARCEngine) return;
    currentEval = window.ARCEngine.evaluateRig(currentRig, currentLang);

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
      sideOverall.textContent = `${stateTag(ev.state)} ${stateLabel(ev.state)}`;
      sideOverall.className = `verdict-code ${stateClass(ev.state)}`;
    }
    setSubCell('statusMech', ev.subsystems.mechanical);
    setSubCell('statusOpt', ev.subsystems.optical);
    setSubCell('statusPow', ev.subsystems.power);
    setSubCell('statusMnt', ev.subsystems.mounting);

    // Main title & description
    const rigName = window.ARCCatalog && window.ARCCatalog.getRigName
      ? window.ARCCatalog.getRigName(currentRig, currentLang)
      : (currentRig.name || '');
    const rigDesc = window.ARCCatalog && window.ARCCatalog.getRigDescription
      ? window.ARCCatalog.getRigDescription(currentRig, currentLang)
      : (currentRig.description || '');

    setText('rigTitle', rigName || (isEs() ? 'Equipo personalizado' : 'Custom Rig'));
    setText('rigDesc', rigDesc || (isEs() ? 'Configuración JSON de equipo provista por el usuario.' : 'Custom user-supplied JSON rig configuration.'));

    // Main verdict strip (no arbitrary percentage score)
    const mainVerdict = document.getElementById('mainVerdictState');
    if (mainVerdict) {
      mainVerdict.textContent = `${stateTag(ev.state)} ${stateLabel(ev.state)}`;
      mainVerdict.className = `verdict-code ${stateClass(ev.state)}`;
    }
    const errCount = ev.issues.filter(i => i.severity === 'ERROR').length;
    const unkCount = ev.issues.filter(i => i.severity === 'UNKNOWN').length;
    const warnCount = ev.issues.filter(i => i.severity === 'WARNING').length;
    const compCount = Object.keys(currentRig.components || {}).length;
    setText(
      'mainVerdictCounts',
      isEs()
        ? `${errCount} error(es), ${unkCount} desconocido(s), ${warnCount} advertencia(s) en ${compCount} componente(s)`
        : `${errCount} error(s), ${unkCount} unknown(s), ${warnCount} warning(s) across ${compCount} component(s)`
    );

    // Spec sheet summary table
    const scope = Object.values(currentRig.components).find(c => c.type === 'telescope') || {};
    const corr = Object.values(currentRig.components).find(c => ['reducer', 'flattener', 'corrector'].includes(c.type)) || null;
    const cam = Object.values(currentRig.components).find(c => c.type === 'camera') || {};
    const mount = Object.values(currentRig.components).find(c => c.type === 'mount') || {};
    const psu = Object.values(currentRig.components).find(c => c.type === 'power_supply') || {};

    const unk = isEs() ? 'DESCONOCIDO' : 'UNKNOWN';
    const noneTxt = isEs() ? 'NINGUNO' : 'NONE';

    const fInfo = sum.nativeFRatio !== null
      ? (sum.effectiveFRatio !== null && sum.effectiveFRatio !== sum.nativeFRatio
        ? (isEs() ? `f/${sum.nativeFRatio} nativo -> f/${sum.effectiveFRatio} ef.` : `f/${sum.nativeFRatio} native -> f/${sum.effectiveFRatio} eff`)
        : `f/${sum.nativeFRatio}`)
      : unk;

    const specBody = document.getElementById('rigSpecTableBody');
    if (specBody) {
      const rows = isEs()
        ? [
            ['Telescopio', compModelText(scope) || noneTxt, `${fmtVal(sum.apertureMm, 'mm')} / ${fmtVal(sum.focalLengthMm, 'mm')} (${fInfo})`],
            [
              'Corrector / Reductor',
              corr ? compModelText(corr) : 'Ninguno en el tren',
              corr
                ? `BF req: ${fmtVal(sum.totalBackfocusTarget, 'mm')} | Tol: ${sum.toleranceMm !== null ? '±' + sum.toleranceMm + ' mm' : unk} | Círculo: ${fmtVal(sum.imageCircle, 'mm')}`
                : `Círculo de imagen: ${fmtVal(sum.imageCircle, 'mm')}`
            ],
            [
              'Cámara',
              compModelText(cam) || noneTxt,
              `Sensor: ${sum.sensorWidth !== null && sum.sensorHeight !== null ? `${sum.sensorWidth} × ${sum.sensorHeight} mm (D = ${sum.sensorDiagonal} mm)` : unk} | Brida: ${cam.flange_focal_distance || unk}`
            ],
            [
              'Montura',
              compModelText(mount) || noneTxt,
              `Capacidad nominal: ${fmtVal(sum.mountCapacityKg, 'kg')} | Carga útil: ${sum.totalPayloadKg !== null ? `${sum.totalPayloadKg.toFixed(2)} kg (${sum.payloadRatioPct}%)` : unk}`
            ],
            [
              'Fuente de alimentación',
              compModelText(psu) || noneTxt,
              `Nominal: ${fmtVal(sum.psuVoltage, 'V')} / ${fmtVal(sum.psuCapacityAmps, 'A')} (${sum.psuPolarity || 'polaridad DESCONOCIDA'}) | Carga: ${sum.totalContAmps !== null ? `${sum.totalContAmps.toFixed(2)} A cont. / ${sum.totalPeakAmps.toFixed(2)} A pico` : unk}`
            ]
          ]
        : [
            ['Telescope', compModelText(scope) || noneTxt, `${fmtVal(sum.apertureMm, 'mm')} / ${fmtVal(sum.focalLengthMm, 'mm')} (${fInfo})`],
            [
              'Corrector / Reducer',
              corr ? compModelText(corr) : 'None in train',
              corr
                ? `Req BF: ${fmtVal(sum.totalBackfocusTarget, 'mm')} | Tol: ${sum.toleranceMm !== null ? '±' + sum.toleranceMm + ' mm' : unk} | Circle: ${fmtVal(sum.imageCircle, 'mm')}`
                : `Image circle: ${fmtVal(sum.imageCircle, 'mm')}`
            ],
            [
              'Camera',
              compModelText(cam) || noneTxt,
              `Sensor: ${sum.sensorWidth !== null && sum.sensorHeight !== null ? `${sum.sensorWidth} × ${sum.sensorHeight} mm (D = ${sum.sensorDiagonal} mm)` : unk} | Flange: ${cam.flange_focal_distance || unk}`
            ],
            [
              'Mount',
              compModelText(mount) || noneTxt,
              `Rated capacity: ${fmtVal(sum.mountCapacityKg, 'kg')} | Payload: ${sum.totalPayloadKg !== null ? `${sum.totalPayloadKg.toFixed(2)} kg (${sum.payloadRatioPct}%)` : unk}`
            ],
            [
              'Power Supply',
              compModelText(psu) || noneTxt,
              `Rating: ${fmtVal(sum.psuVoltage, 'V')} / ${fmtVal(sum.psuCapacityAmps, 'A')} (${sum.psuPolarity || 'polarity UNKNOWN'}) | Load: ${sum.totalContAmps !== null ? `${sum.totalContAmps.toFixed(2)} A cont / ${sum.totalPeakAmps.toFixed(2)} A peak` : unk}`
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
    el.textContent = `${stateTag(state)} ${stateLabel(state)}`;
    el.className = `mono ${stateClass(state)}`;
  }

  function renderConnectionsTable() {
    const tbody = document.getElementById('connectionsTableBody');
    if (!tbody) return;
    const conns = currentEval.connections || [];
    if (conns.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="muted">${esc(isEs() ? 'No se definieron conexiones mecánicas.' : 'No mechanical connections defined.')}</td></tr>`;
      return;
    }
    tbody.innerHTML = conns.map(c => {
      const specDisplay = c.fromSpec === c.toSpec ? c.fromSpec : `${c.fromSpec} / ${c.toSpec}`;
      const gA = genderInitial(c.fromGender);
      const gB = genderInitial(c.toGender);
      const genderFull = `${genderText(c.fromGender)} -> ${genderText(c.toGender)}`;
      return `
        <tr>
          <td class="mono wrap-mono">${esc(c.fromComponent)}:${esc(c.fromPort)} &rarr; ${esc(c.toComponent)}:${esc(c.toPort)}</td>
          <td class="mono wrap-mono">${esc(specDisplay)}</td>
          <td class="mono" title="${esc(genderFull)}">${esc(gA)} &rarr; ${esc(gB)}</td>
          <td class="mono ${stateClass(c.state)}">${esc(stateTag(c.state))} ${esc(stateLabel(c.state))}</td>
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
    const unk = isEs() ? 'DESCONOCIDO' : 'UNKNOWN';

    if (!sum.correctorId) {
      tbody.innerHTML = `<tr><td colspan="4" class="muted">${esc(isEs()
        ? 'No hay reductor, aplanador ni corrector de coma que requiera una distancia fija al sensor en este equipo.'
        : 'No reducer, flattener, or coma corrector requiring a fixed sensor spacing in this rig.')}</td></tr>`;
      if (summaryEl) {
        summaryEl.textContent = isEs()
          ? 'Verificación de espaciado de corrector: No aplicable (sin corrector en el tren óptico).'
          : 'Corrector spacing check: Not applicable (no corrector in optical path).';
      }
      return;
    }

    const htmlRows = rows.map(r => `
      <tr>
        <td>${esc(r.model)} <span class="muted mono">(${esc(r.id)})</span></td>
        <td class="mono">${esc(r.role)}</td>
        <td class="mono num">${r.lengthMm !== null ? r.lengthMm.toFixed(2) + ' mm' : unk}</td>
        <td class="mono num">${r.shiftMm > 0 ? '-' + r.shiftMm.toFixed(2) + ' mm' : '0.00 mm'}</td>
      </tr>
    `);

    htmlRows.push(`
      <tr class="row-total">
        <th scope="row" colspan="2">${esc(isEs() ? 'Camino mecánico total / Desplazamiento refractivo de filtro' : 'Total mechanical path / Filter refractive shift')}</th>
        <td class="mono num">${sum.mechanicalBackfocus !== null ? sum.mechanicalBackfocus.toFixed(2) + ' mm' : unk}</td>
        <td class="mono num">${sum.filterShift > 0 ? '-' + sum.filterShift.toFixed(2) + ' mm' : '0.00 mm'}</td>
      </tr>
      <tr class="row-total">
        <th scope="row" colspan="2">${esc(isEs() ? `Backfocus óptico efectivo vs. Requerido (${fmtVal(sum.totalBackfocusTarget, 'mm')})` : `Effective optical backfocus vs. Required (${fmtVal(sum.totalBackfocusTarget, 'mm')})`)}</th>
        <td class="mono num">${sum.effectiveBackfocus !== null ? sum.effectiveBackfocus.toFixed(2) + ' mm' : unk}</td>
        <td class="mono num ${stateClass(currentEval.subsystems.optical)}">${sum.backfocusDelta !== null ? (sum.backfocusDelta > 0 ? '+' : '') + sum.backfocusDelta.toFixed(2) + ' mm' : unk}</td>
      </tr>
    `);
    tbody.innerHTML = htmlRows.join('');

    if (summaryEl) {
      if (sum.backfocusDelta === null) {
        summaryEl.textContent = isEs()
          ? 'Resultado: DESCONOCIDO — falta optical_length, flange_focal_distance o required_backfocus.'
          : 'Result: UNKNOWN — missing optical_length, flange_focal_distance, or required_backfocus.';
      } else {
        const tolLabel = sum.toleranceMm !== null
          ? `±${sum.toleranceMm.toFixed(2)} mm`
          : (isEs() ? 'DESCONOCIDA (no declarada)' : 'UNKNOWN (not declared)');
        let actionNote = isEs() ? 'Coincidencia nominal exacta.' : 'Exact nominal match.';
        if (sum.backfocusDelta < -0.01) {
          actionNote = isEs()
            ? `Faltan ${Math.abs(sum.backfocusDelta).toFixed(2)} mm (agregar espaciadores).`
            : `Missing ${Math.abs(sum.backfocusDelta).toFixed(2)} mm (add spacers).`;
        } else if (sum.backfocusDelta > 0.01) {
          actionNote = isEs()
            ? `Exceso de +${sum.backfocusDelta.toFixed(2)} mm (quitar espaciadores).`
            : `Excess +${sum.backfocusDelta.toFixed(2)} mm (remove spacers).`;
        }
        summaryEl.textContent = isEs()
          ? `Requerido: ${sum.totalBackfocusTarget.toFixed(2)} mm | Tolerancia: ${tolLabel} | Efectivo: ${sum.effectiveBackfocus.toFixed(2)} mm | ${actionNote}`
          : `Required: ${sum.totalBackfocusTarget.toFixed(2)} mm | Tolerance: ${tolLabel} | Effective: ${sum.effectiveBackfocus.toFixed(2)} mm | ${actionNote}`;
      }
    }
  }

  function renderSensorTable() {
    const tbody = document.getElementById('sensorTableBody');
    if (!tbody) return;
    const sum = currentEval.summary || {};
    const unk = isEs() ? 'DESCONOCIDO' : 'UNKNOWN';
    const ratio = (sum.imageCircle !== null && sum.sensorDiagonal !== null && sum.sensorDiagonal > 0)
      ? (sum.imageCircle / sum.sensorDiagonal)
      : null;

    let verdictText = unk;
    let vClass = 'state-unk';
    if (ratio !== null) {
      if (ratio >= 1.0) {
        verdictText = isEs()
          ? 'Cubierto (diagonal del sensor <= círculo de imagen corregido)'
          : 'Covered (sensor diagonal <= corrected image circle)';
        vClass = 'state-ok';
      } else {
        verdictText = isEs()
          ? 'Esquinas viñeteadas (diagonal del sensor > círculo de imagen corregido)'
          : 'Vignetted corners (sensor diagonal > corrected image circle)';
        vClass = 'state-cond';
      }
    }

    tbody.innerHTML = `
      <tr>
        <td class="mono">${sum.sensorWidth !== null && sum.sensorHeight !== null ? `${sum.sensorWidth.toFixed(1)} × ${sum.sensorHeight.toFixed(1)} mm` : unk}</td>
        <td class="mono">${sum.sensorDiagonal !== null ? `${sum.sensorDiagonal.toFixed(2)} mm` : unk}</td>
        <td class="mono">${sum.imageCircle !== null ? `${sum.imageCircle.toFixed(1)} mm` : unk}</td>
        <td class="mono">${ratio !== null ? ratio.toFixed(2) : unk}</td>
        <td class="mono ${vClass}">${esc(verdictText)}</td>
      </tr>
    `;
  }

  function renderBudgetTables() {
    const sum = currentEval.summary || {};
    const unk = isEs() ? 'DESCONOCIDO' : 'UNKNOWN';

    // Mount Payload table
    const mBody = document.getElementById('payloadTableBody');
    if (mBody) {
      const items = currentEval.payloadBreakdown || [];
      if (items.length === 0) {
        mBody.innerHTML = `<tr><td colspan="3" class="muted">${esc(isEs() ? 'No se evaluaron componentes de carga sobre la montura.' : 'No mount payload components evaluated.')}</td></tr>`;
      } else {
        const rows = items.map(it => `
          <tr>
            <td>${esc(it.model)}</td>
            <td class="mono">${esc(it.type)}</td>
            <td class="mono num">${it.massKg !== null ? it.massKg.toFixed(2) + ' kg' : unk}</td>
          </tr>
        `);
        rows.push(`
          <tr class="row-total">
            <th scope="row" colspan="2">${esc(isEs() ? `Carga útil total / Nominal montura (${fmtVal(sum.mountCapacityKg, 'kg')})` : `Total payload / Mount rated (${fmtVal(sum.mountCapacityKg, 'kg')})`)}</th>
            <td class="mono num ${stateClass(currentEval.subsystems.mounting)}">${sum.totalPayloadKg !== null ? `${sum.totalPayloadKg.toFixed(2)} kg (${sum.payloadRatioPct}%)` : unk}</td>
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
        ? (isEs()
          ? `${sum.totalPayloadKg.toFixed(2)} / ${sum.mountCapacityKg.toFixed(1)} kg (${sum.payloadRatioPct}% de la nominal; límite sugerido guiado 65%)`
          : `${sum.totalPayloadKg.toFixed(2)} / ${sum.mountCapacityKg.toFixed(1)} kg (${sum.payloadRatioPct}% of rated; guiding ceiling 65%)`)
        : (isEs() ? 'Utilización de carga en montura: DESCONOCIDA' : 'Mount payload utilization: UNKNOWN'),
      currentEval.subsystems.mounting
    );

    // Electrical 12V DC table
    const pBody = document.getElementById('powerTableBody');
    if (pBody) {
      const items = currentEval.powerBreakdown || [];
      if (items.length === 0) {
        pBody.innerHTML = `<tr><td colspan="5" class="muted">${esc(isEs() ? 'No se evaluaron consumidores de alimentación CC.' : 'No DC power consumers evaluated.')}</td></tr>`;
      } else {
        const rows = items.map(it => `
          <tr>
            <td>${esc(it.model)}</td>
            <td class="mono num">${it.voltage !== null ? it.voltage + ' V' : unk}</td>
            <td class="mono">${esc(it.polarity || unk)}</td>
            <td class="mono num">${it.contAmps !== null ? it.contAmps.toFixed(2) + ' A' : unk}</td>
            <td class="mono num">${it.peakAmps !== null ? it.peakAmps.toFixed(2) + ' A' + (it.peakInferred ? ' *' : '') : unk}</td>
          </tr>
        `);
        const pct = (sum.totalContAmps !== null && sum.psuCapacityAmps)
          ? ((sum.totalContAmps / sum.psuCapacityAmps) * 100).toFixed(1)
          : null;
        rows.push(`
          <tr class="row-total">
            <th scope="row" colspan="3">${esc(isEs() ? `Carga total / Nominal fuente (${fmtVal(sum.psuCapacityAmps, 'A')})` : `Total load / PSU rated (${fmtVal(sum.psuCapacityAmps, 'A')})`)}</th>
            <td class="mono num ${stateClass(currentEval.subsystems.power)}">${sum.totalContAmps !== null ? `${sum.totalContAmps.toFixed(2)} A${pct ? ' (' + pct + '%)' : ''}` : unk}</td>
            <td class="mono num">${sum.totalPeakAmps !== null ? sum.totalPeakAmps.toFixed(2) + ' A' : unk}</td>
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
        ? (isEs()
          ? `${sum.totalContAmps.toFixed(2)} A cont. (${sum.totalPeakAmps.toFixed(2)} A pico) / Fuente ${sum.psuCapacityAmps.toFixed(1)} A (${pPct}%)`
          : `${sum.totalContAmps.toFixed(2)} A cont (${sum.totalPeakAmps.toFixed(2)} A peak) / ${sum.psuCapacityAmps.toFixed(1)} A PSU (${pPct}%)`)
        : (isEs() ? 'Utilización de carga eléctrica: DESCONOCIDA' : 'Electrical load utilization: UNKNOWN'),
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
    const markTitle = isEs() ? `Umbral de referencia ${warnMarkPct}%` : `${warnMarkPct}% reference threshold`;
    el.innerHTML = `
      <div class="meter-caption mono">${esc(caption)}</div>
      <div class="meter-track" role="img" aria-label="${esc(caption)}">
        <div class="meter-fill ${fillClass}" style="width: ${clamped}%;"></div>
        <div class="meter-mark" style="left: ${warnMarkPct}%;" title="${esc(markTitle)}"></div>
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
            <td class="mono state-ok">${esc(isEs() ? 'OK' : 'PASS')}</td>
            <td class="mono">${esc(subsystemLabel('All'))}</td>
            <td>${esc(isEs()
              ? 'No se detectaron violaciones de restricciones, advertencias ni parámetros críticos faltantes en los subsistemas evaluados.'
              : 'No constraint violations, warnings, or missing critical parameters detected across evaluated subsystems.')}</td>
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
              <td class="mono ${cls}">${esc(severityLabel(iss.severity))}</td>
              <td class="mono">${esc(subsystemLabel(iss.subsystem))}</td>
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
        unkBody.innerHTML = `<tr><td colspan="3" class="muted">${esc(isEs()
          ? 'No hay campos obligatorios sin especificar en los componentes del equipo activo.'
          : 'No unspecified required fields in active rig components.')}</td></tr>`;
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
    if (cTrain) window.ARCPlotter.drawOpticalTrain(cTrain, currentRig, currentEval, currentLang);

    const cRay = document.getElementById('canvasRayCone');
    if (cRay) window.ARCPlotter.drawRayCone(cRay, currentRig, currentEval, currentLang);

    const cSensor = document.getElementById('canvasSensor');
    if (cSensor) window.ARCPlotter.drawSensorIllumination(cSensor, currentRig, currentEval, currentLang);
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
      outEl.innerHTML = `<p class="mono state-cond">${esc(isEs() ? 'Ingrese una distancia faltante positiva en mm.' : 'Enter a positive missing distance in mm.')}</p>`;
      return;
    }

    const solutions = window.ARCEngine.solveBackfocus(dist, Number.isFinite(tol) ? tol : 0.5, thread);
    if (solutions.length === 0) {
      outEl.innerHTML = `<p class="mono state-fail">${esc(isEs()
        ? `No se encontró ninguna combinación de espaciadores en catálogo para ${dist.toFixed(2)} mm ± ${(tol || 0.5).toFixed(2)} mm (${thread}).`
        : `No catalog spacer stack found for ${dist.toFixed(2)} mm ± ${(tol || 0.5).toFixed(2)} mm (${thread}).`)}</p>`;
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

    const headers = isEs()
      ? '<th>#</th><th>Rosca</th><th>Piezas</th><th>Combinación</th><th class="num">Total</th><th class="num">Error</th>'
      : '<th>#</th><th>Thread</th><th>Pieces</th><th>Stack</th><th class="num">Total</th><th class="num">Error</th>';

    outEl.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>${headers}</tr>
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
    const fromGDisp = genderText(fromPort.gender);
    const toGDisp = genderText(toPort.gender);

    if (res.status === 'DIRECT') {
      outEl.innerHTML = `<p class="mono state-ok">${esc(isEs()
        ? `[OK] Los puertos acoplan directamente (${fromThreadEl.value} ${fromGDisp} -> ${toThreadEl.value} ${toGDisp}). No se requiere adaptador.`
        : `[OK] Ports mate directly (${fromThreadEl.value} ${fromPort.gender} -> ${toThreadEl.value} ${toPort.gender}). No adapter required.`)}</p>`;
      return;
    }
    if (res.status !== 'SOLVED' || res.chains.length === 0) {
      outEl.innerHTML = `<p class="mono state-unk">${esc(isEs()
        ? `[SIN RUTA EN CATÁLOGO] Ninguna cadena de adaptadores del catálogo incorporado conecta ${fromThreadEl.value} ${fromGDisp} con ${toThreadEl.value} ${toGDisp}. (Nunca se inventan adaptadores.)`
        : `[NO CATALOG PATH] No adapter chain in the built-in catalog connects ${fromThreadEl.value} ${fromPort.gender} to ${toThreadEl.value} ${toPort.gender}. (Adapters are never fabricated.)`)}</p>`;
      return;
    }

    const rows = res.chains.map((c, idx) => `
      <tr>
        <td class="mono">${idx + 1}</td>
        <td class="mono">${c.steps.length}</td>
        <td>${esc(c.steps.map(s => `${isEs() ? (s.model_es || s.model) : s.model} (${s.optical_length} mm)`).join(' -> '))}</td>
        <td class="mono num">${c.totalLength.toFixed(1)} mm</td>
      </tr>
    `).join('');

    const headers = isEs()
      ? '<th>#</th><th>Piezas</th><th>Cadena de adaptadores de catálogo</th><th class="num">Long. agregada</th>'
      : '<th>#</th><th>Parts</th><th>Catalog Adapter Chain</th><th class="num">Added Length</th>';

    outEl.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>${headers}</tr>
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
      generator: 'astro-rig-compat v1.2.0'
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
    showNotice(isEs() ? `Exportado ${a.download}.` : `Exported ${a.download}.`);
  }

  function copyReportToClipboard() {
    if (!currentRig || !currentEval) return;
    const rigName = window.ARCCatalog && window.ARCCatalog.getRigName
      ? window.ARCCatalog.getRigName(currentRig, currentLang)
      : (currentRig.name || currentRig.id);

    const lines = isEs()
      ? [
          `astro-rig-compat v1.2.0 — Informe de compatibilidad`,
          `Equipo: ${rigName}`,
          `Estado general: ${stateLabel(currentEval.state)}`,
          `Subsistemas: Mecánico=${stateLabel(currentEval.subsystems.mechanical)}, Óptico=${stateLabel(currentEval.subsystems.optical)}, Eléctrico=${stateLabel(currentEval.subsystems.power)}, Montura=${stateLabel(currentEval.subsystems.mounting)}`,
          `Hallazgos:`
        ]
      : [
          `astro-rig-compat v1.2.0 — Compatibility Report`,
          `Rig: ${rigName}`,
          `Overall State: ${currentEval.state}`,
          `Subsystems: Mechanical=${currentEval.subsystems.mechanical}, Optical=${currentEval.subsystems.optical}, Power=${currentEval.subsystems.power}, Mounting=${currentEval.subsystems.mounting}`,
          `Findings:`
        ];

    if (currentEval.issues.length === 0) {
      lines.push(isEs()
        ? '  - Ninguno (todas las restricciones evaluadas se cumplen)'
        : '  - None (all evaluated constraints satisfied)');
    } else {
      currentEval.issues.forEach(i => lines.push(`  - [${severityLabel(i.severity)}] ${subsystemLabel(i.subsystem)}: ${i.message}`));
    }
    const text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showNotice(isEs()
          ? 'Informe de compatibilidad en texto plano copiado al portapapeles.'
          : 'Plain-text compatibility report copied to clipboard.'))
        .catch(() => showNotice(isEs()
          ? 'El acceso al portapapeles no está disponible en este contexto del navegador.'
          : 'Clipboard access unavailable in this browser context.'));
    } else {
      showNotice(isEs() ? 'API de portapapeles no disponible.' : 'Clipboard API not available.');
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
      showNotice(isEs() ? 'Error: seleccione un archivo .json de equipo válido.' : 'Error: select a valid .json rig file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        const rig = parsed.rig || parsed;
        if (!rig || typeof rig !== 'object' || !rig.components) {
          showNotice(isEs() ? 'Error: el archivo JSON debe definir un objeto "components".' : 'Error: JSON file must define a "components" object.');
          return;
        }
        currentRig = rig;
        updateUI();
        showNotice(isEs()
          ? `Equipo JSON personalizado "${rig.name || file.name}" cargado (${Object.keys(rig.components).length} componentes).`
          : `Loaded custom JSON rig "${rig.name || file.name}" (${Object.keys(rig.components).length} components).`);
      } catch (err) {
        showNotice(isEs() ? `Error al leer JSON: ${err.message}` : `JSON parse error: ${err.message}`);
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
