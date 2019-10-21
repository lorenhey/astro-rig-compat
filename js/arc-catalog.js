/**
 * astro-rig-compat — Catálogo de equipos de referencia / Benchmark Rig Catalog (v1.2.0)
 * Public Domain — CC0 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/)
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ARCCatalog = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const RIGS = [
    // 1. Reference 80 mm APO + 0.8x Reducer + ASI2600MM (COMPATIBLE)
    {
      id: 'refractor-80-aps-c',
      name: 'Refractor 80 mm f/6 + 0.8x Reducer + ASI2600MM (APS-C)',
      name_es: 'Refractor 80 mm f/6 + Reductor 0.8x + ASI2600MM (APS-C)',
      description: 'Reference imaging train: 55.0 mm nominal backfocus (16.5 mm + 21.0 mm + 17.5 mm camera flange), M48/M42 metric couplings, 4.24 kg payload on 20.0 kg EQ6-R mount (21.2% rated load).',
      description_es: 'Tren óptico de referencia: 55.0 mm de backfocus nominal (16.5 mm + 21.0 mm + 17.5 mm de brida de cámara), acoples métricos M48/M42, 4.24 kg de carga útil sobre montura EQ6-R de 20.0 kg (21.2% de la capacidad nominal).',
      components: {
        scope: {
          id: 'scope',
          type: 'telescope',
          model: 'Triplet APO 80 mm f/6',
          model_es: 'Triplete APO 80 mm f/6',
          aperture: '80 mm',
          focal_length: '480 mm',
          f_ratio: 6.0,
          mass: '3.2 kg',
          mechanical_ports: {
            focuser_out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            mount: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'male' }
          }
        },
        reducer: {
          id: 'reducer',
          type: 'reducer',
          model: '0.8x Focal Reducer / Field Flattener',
          model_es: 'Reductor focal / aplanador de campo 0.8x',
          reduction_factor: 0.8,
          required_backfocus: '55.0 mm',
          tolerance_mm: 0.5,
          mass: '0.25 kg',
          optical_length: '0 mm',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          },
          optical_ports: {
            out: { image_circle: '42.0 mm' }
          }
        },
        spacer1: {
          id: 'spacer1',
          type: 'spacer',
          model: 'M48 Extension Tube 16.5 mm',
          model_es: 'Tubo de extensión M48 16.5 mm',
          optical_length: '16.5 mm',
          mass: '0.04 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        spacer2: {
          id: 'spacer2',
          type: 'spacer',
          model: 'M48 to M42 Extension Tube 21.0 mm',
          model_es: 'Tubo de extensión M48 a M42 21.0 mm',
          optical_length: '21.0 mm',
          mass: '0.05 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '42 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        camera: {
          id: 'camera',
          type: 'camera',
          model: 'ZWO ASI2600MM Pro',
          mass: '0.70 kg',
          flange_focal_distance: '17.5 mm',
          sensor: { width: '23.5 mm', height: '15.7 mm', diagonal: '28.3 mm', pixel_size: '3.76 um' },
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '42 mm', pitch: '0.75 mm', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '0.8 A', peak_current: '3.0 A', polarity: 'center_positive' }
          }
        },
        mount: {
          id: 'mount',
          type: 'mount',
          model: 'Sky-Watcher EQ6-R Pro',
          payload_capacity: '20.0 kg',
          mass: '17.3 kg',
          mechanical_ports: {
            saddle: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '1.2 A', peak_current: '4.0 A', polarity: 'center_positive' }
          }
        },
        psu: {
          id: 'psu',
          type: 'power_supply',
          model: 'MeanWell 12 V 10 A Supply',
          model_es: 'Fuente MeanWell 12 V 10 A',
          mass: '0.8 kg',
          electrical_ports: {
            out1: { port_type: 'power_out', voltage: '12 V', current: '10.0 A', peak_current: '12.0 A', polarity: 'center_positive' }
          }
        }
      },
      connections: [
        { from_component: 'scope', from_port: 'focuser_out', to_component: 'reducer', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'reducer', from_port: 'out', to_component: 'spacer1', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'spacer1', from_port: 'out', to_component: 'spacer2', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'spacer2', from_port: 'out', to_component: 'camera', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'scope', from_port: 'mount', to_component: 'mount', to_port: 'saddle', connection_type: 'mechanical' },
        { from_component: 'psu', from_port: 'out1', to_component: 'mount', to_port: 'power_in', connection_type: 'power' },
        { from_component: 'psu', from_port: 'out1', to_component: 'camera', to_port: 'power_in', connection_type: 'power' }
      ]
    },

    // 2. Celestron EdgeHD 8" + 0.7x Reducer + OAG + EFW (COMPATIBLE WITH CONDITIONS)
    {
      id: 'edgehd8-oag-full',
      name: 'Celestron EdgeHD 8" + 0.7x Reducer + OAG + EFW (105 mm BF)',
      name_es: 'Celestron EdgeHD 8" + Reductor 0.7x + OAG + EFW (105 mm BF)',
      description: 'SCT train requiring 105.0 mm ± 1.0 mm backfocus. Mechanical stack equals 105.0 mm, while a 2.0 mm glass filter (n = 1.5) introduces +0.67 mm focal shift (effective 104.33 mm, Δ = -0.67 mm). Payload is 8.52 kg on 13.0 kg AM5 mount (65.5%).',
      description_es: 'Tren SCT que requiere 105.0 mm ± 1.0 mm de backfocus. La pila mecánica suma 105.0 mm, mientras que un filtro de vidrio de 2.0 mm (n = 1.5) introduce un desplazamiento focal de +0.67 mm (efectivo 104.33 mm, Δ = -0.67 mm). Carga útil de 8.52 kg en montura AM5 de 13.0 kg (65.5%).',
      components: {
        scope: {
          id: 'scope',
          type: 'telescope',
          model: 'Celestron EdgeHD 8" OTA',
          aperture: '203 mm',
          focal_length: '2032 mm',
          f_ratio: 10.0,
          mass: '6.3 kg',
          mechanical_ports: {
            focuser_out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            mount: { interface_family: 'dovetail', nominal_size: 'cge', gender: 'male' }
          }
        },
        reducer: {
          id: 'reducer',
          type: 'reducer',
          model: 'EdgeHD 8" 0.7x Focal Reducer',
          model_es: 'Reductor focal EdgeHD 8" 0.7x',
          reduction_factor: 0.7,
          required_backfocus: '105.0 mm',
          tolerance_mm: 1.0,
          mass: '0.65 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          },
          optical_ports: {
            out: { image_circle: '42.0 mm' }
          }
        },
        spacer: {
          id: 'spacer',
          type: 'spacer',
          model: 'EdgeHD T-Adapter 38.5 mm',
          model_es: 'Adaptador T EdgeHD 38.5 mm',
          optical_length: '38.5 mm',
          mass: '0.12 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        oag: {
          id: 'oag',
          type: 'oag',
          model: 'Celestron Off-Axis Guider (OAG)',
          model_es: 'Guía fuera de eje Celestron (OAG)',
          optical_length: '29.0 mm',
          mass: '0.35 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        efw: {
          id: 'efw',
          type: 'filter_wheel',
          model: 'ZWO EFW 8x 1.25" / 31 mm',
          optical_length: '20.0 mm',
          filter_thickness: '2.0 mm',
          refractive_index: 1.5,
          mass: '0.40 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '42 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        camera: {
          id: 'camera',
          type: 'camera',
          model: 'ZWO ASI2600MM Pro',
          mass: '0.70 kg',
          flange_focal_distance: '17.5 mm',
          sensor: { width: '23.5 mm', height: '15.7 mm', diagonal: '28.3 mm', pixel_size: '3.76 um' },
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '42 mm', pitch: '0.75 mm', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '1.0 A', peak_current: '3.0 A', polarity: 'center_positive' }
          }
        },
        mount: {
          id: 'mount',
          type: 'mount',
          model: 'ZWO AM5 Harmonic Drive Mount',
          model_es: 'Montura armónica ZWO AM5',
          payload_capacity: '13.0 kg',
          mass: '5.0 kg',
          mechanical_ports: {
            saddle: { interface_family: 'dovetail', nominal_size: 'cge', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '1.5 A', peak_current: '3.5 A', polarity: 'center_positive' }
          }
        },
        psu: {
          id: 'psu',
          type: 'power_supply',
          model: '12 V 8 A Desktop Adapter',
          model_es: 'Fuente de escritorio 12 V 8 A',
          mass: '0.5 kg',
          electrical_ports: {
            out1: { port_type: 'power_out', voltage: '12 V', current: '8.0 A', peak_current: '10.0 A', polarity: 'center_positive' }
          }
        }
      },
      connections: [
        { from_component: 'scope', from_port: 'focuser_out', to_component: 'reducer', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'reducer', from_port: 'out', to_component: 'spacer', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'spacer', from_port: 'out', to_component: 'oag', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'oag', from_port: 'out', to_component: 'efw', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'efw', from_port: 'out', to_component: 'camera', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'scope', from_port: 'mount', to_component: 'mount', to_port: 'saddle', connection_type: 'mechanical' },
        { from_component: 'psu', from_port: 'out1', to_component: 'mount', to_port: 'power_in', connection_type: 'power' },
        { from_component: 'psu', from_port: 'out1', to_component: 'camera', to_port: 'power_in', connection_type: 'power' }
      ]
    },

    // 3. Sky-Watcher Esprit 100ED + Full Frame ASI6200MM (COMPATIBLE)
    {
      id: 'esprit100-full-frame',
      name: 'Esprit 100ED + M54 Flattener + ASI6200MM (Full Frame)',
      name_es: 'Esprit 100ED + Aplanador M54 + ASI6200MM (Full Frame)',
      description: 'Wide-field full-frame train: 44.0 mm corrected image circle covers 43.3 mm sensor diagonal. M68x1.0 focuser coupling and M54x0.75 downstream path, 9.36 kg payload on 31.8 kg CEM70 mount (29.4%).',
      description_es: 'Tren de campo amplio full-frame: círculo de imagen corregido de 44.0 mm que cubre la diagonal de 43.3 mm del sensor. Acople de enfocador M68x1.0 y tramo aguas abajo M54x0.75; 9.36 kg de carga útil sobre montura CEM70 de 31.8 kg (29.4%).',
      components: {
        scope: {
          id: 'scope',
          type: 'telescope',
          model: 'Sky-Watcher Esprit 100ED',
          aperture: '100 mm',
          focal_length: '550 mm',
          f_ratio: 5.5,
          mass: '7.4 kg',
          mechanical_ports: {
            focuser_out: { interface_family: 'metric_thread', nominal_size: '68 mm', pitch: '1.0 mm', gender: 'female' },
            mount: { interface_family: 'dovetail', nominal_size: 'losmandy', gender: 'male' }
          }
        },
        flattener: {
          id: 'flattener',
          type: 'flattener',
          model: 'Esprit 100 Dedicated Field Flattener',
          model_es: 'Aplanador de campo dedicado Esprit 100',
          required_backfocus: '55.0 mm',
          tolerance_mm: 0.5,
          mass: '0.45 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '68 mm', pitch: '1.0 mm', gender: 'male' },
            out: { interface_family: 'metric_thread', nominal_size: '54 mm', pitch: '0.75 mm', gender: 'male' }
          },
          optical_ports: {
            out: { image_circle: '44.0 mm' }
          }
        },
        spacer: {
          id: 'spacer',
          type: 'spacer',
          model: 'M54 Extension Spacer 17.5 mm',
          model_es: 'Espaciador de extensión M54 17.5 mm',
          optical_length: '17.5 mm',
          mass: '0.06 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '54 mm', pitch: '0.75 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '54 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        efw: {
          id: 'efw',
          type: 'filter_wheel',
          model: 'ZWO EFW 7x 2" Full Frame',
          optical_length: '20.0 mm',
          mass: '0.55 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '54 mm', pitch: '0.75 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '54 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        camera: {
          id: 'camera',
          type: 'camera',
          model: 'ZWO ASI6200MM Pro (Full Frame)',
          mass: '0.90 kg',
          flange_focal_distance: '17.5 mm',
          sensor: { width: '36.0 mm', height: '24.0 mm', diagonal: '43.3 mm', pixel_size: '3.76 um' },
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '54 mm', pitch: '0.75 mm', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '1.5 A', peak_current: '4.0 A', polarity: 'center_positive' }
          }
        },
        mount: {
          id: 'mount',
          type: 'mount',
          model: 'iOptron CEM70',
          payload_capacity: '31.8 kg',
          mass: '13.6 kg',
          mechanical_ports: {
            saddle: { interface_family: 'dovetail', nominal_size: 'losmandy', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '1.5 A', peak_current: '4.5 A', polarity: 'center_positive' }
          }
        },
        psu: {
          id: 'psu',
          type: 'power_supply',
          model: '12 V 10 A Stabilized Supply',
          model_es: 'Fuente estabilizada 12 V 10 A',
          mass: '0.9 kg',
          electrical_ports: {
            out1: { port_type: 'power_out', voltage: '12 V', current: '10.0 A', peak_current: '12.0 A', polarity: 'center_positive' }
          }
        }
      },
      connections: [
        { from_component: 'scope', from_port: 'focuser_out', to_component: 'flattener', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'flattener', from_port: 'out', to_component: 'spacer', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'spacer', from_port: 'out', to_component: 'efw', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'efw', from_port: 'out', to_component: 'camera', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'scope', from_port: 'mount', to_component: 'mount', to_port: 'saddle', connection_type: 'mechanical' },
        { from_component: 'psu', from_port: 'out1', to_component: 'mount', to_port: 'power_in', connection_type: 'power' },
        { from_component: 'psu', from_port: 'out1', to_component: 'camera', to_port: 'power_in', connection_type: 'power' }
      ]
    },

    // 4. Sharpstar 15028HNT Hyperbolic Newtonian f/2.8 (COMPATIBLE)
    {
      id: 'hyperbolic-newtonian-150',
      name: 'Sharpstar 15028HNT Astrograph f/2.8 (Tight ±0.2 mm BF)',
      name_es: 'Astrógrafo Sharpstar 15028HNT f/2.8 (BF estricto ±0.2 mm)',
      description: 'Fast f/2.8 hyperbolic Newtonian with tight 55.0 mm ± 0.2 mm backfocus window (37.5 mm spacer + 17.5 mm camera flange) and 6.18 kg payload on 14.0 kg HEQ5 Pro mount (44.1%).',
      description_es: 'Newtoniano hiperbólico rápido f/2.8 con tolerancia estricta de 55.0 mm ± 0.2 mm (espaciador de 37.5 mm + brida de cámara de 17.5 mm) y 6.18 kg de carga útil en montura HEQ5 Pro de 14.0 kg (44.1%).',
      components: {
        scope: {
          id: 'scope',
          type: 'telescope',
          model: 'Sharpstar 15028HNT',
          aperture: '150 mm',
          focal_length: '420 mm',
          f_ratio: 2.8,
          mass: '5.0 kg',
          mechanical_ports: {
            focuser_out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' },
            mount: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'male' }
          },
          optical_ports: {
            out: { image_circle: '44.0 mm' }
          }
        },
        corrector: {
          id: 'corrector',
          type: 'corrector',
          model: 'Integrated 3-Element Coma Corrector',
          model_es: 'Corrector de coma integrado de 3 elementos',
          required_backfocus: '55.0 mm',
          tolerance_mm: 0.2,
          mass: '0.4 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          },
          optical_ports: {
            out: { image_circle: '44.0 mm' }
          }
        },
        spacer: {
          id: 'spacer',
          type: 'spacer',
          model: 'M48 Spacer Ring 37.5 mm',
          model_es: 'Anillo espaciador M48 37.5 mm',
          optical_length: '37.5 mm',
          mass: '0.08 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        camera: {
          id: 'camera',
          type: 'camera',
          model: 'ZWO ASI2600MC Pro (APS-C)',
          mass: '0.70 kg',
          flange_focal_distance: '17.5 mm',
          sensor: { width: '23.5 mm', height: '15.7 mm', diagonal: '28.3 mm', pixel_size: '3.76 um' },
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '1.0 A', peak_current: '3.0 A', polarity: 'center_positive' }
          }
        },
        mount: {
          id: 'mount',
          type: 'mount',
          model: 'Sky-Watcher HEQ5 Pro',
          payload_capacity: '14.0 kg',
          mass: '10.0 kg',
          mechanical_ports: {
            saddle: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '1.0 A', peak_current: '3.5 A', polarity: 'center_positive' }
          }
        },
        psu: {
          id: 'psu',
          type: 'power_supply',
          model: '12 V 5 A Supply',
          model_es: 'Fuente 12 V 5 A',
          mass: '0.4 kg',
          electrical_ports: {
            out1: { port_type: 'power_out', voltage: '12 V', current: '5.0 A', peak_current: '6.0 A', polarity: 'center_positive' }
          }
        }
      },
      connections: [
        { from_component: 'scope', from_port: 'focuser_out', to_component: 'corrector', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'corrector', from_port: 'out', to_component: 'spacer', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'spacer', from_port: 'out', to_component: 'camera', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'scope', from_port: 'mount', to_component: 'mount', to_port: 'saddle', connection_type: 'mechanical' },
        { from_component: 'psu', from_port: 'out1', to_component: 'mount', to_port: 'power_in', connection_type: 'power' },
        { from_component: 'psu', from_port: 'out1', to_component: 'camera', to_port: 'power_in', connection_type: 'power' }
      ]
    },

    // 5. Fault Case A: Thread Gender Collision, Diameter Mismatch & Backfocus Deficit (INCOMPATIBLE)
    {
      id: 'pathological-thread-gender-collision',
      name: 'Fault Case A: Male-to-Male Collision, M48/M42 Mismatch & -16.5 mm BF',
      name_es: 'Caso de falla A: Colisión macho-macho, desacople M48/M42 y BF -16.5 mm',
      description: 'Reducer M48 male output meets M48 male spacer input (gender collision); spacer M48 output meets M42 camera input (diameter mismatch); effective backfocus is 38.5 mm vs 55.0 mm required (-16.5 mm deficit).',
      description_es: 'La salida macho M48 del reductor enfrenta la entrada macho M48 del espaciador (colisión de género); la salida M48 del espaciador enfrenta la entrada M42 de la cámara (desacople de diámetro); el backfocus efectivo es 38.5 mm frente a 55.0 mm requeridos (déficit de -16.5 mm).',
      components: {
        scope: {
          id: 'scope',
          type: 'telescope',
          model: 'Refractor 72 mm ED',
          aperture: '72 mm',
          focal_length: '432 mm',
          f_ratio: 6.0,
          mass: '2.5 kg',
          mechanical_ports: {
            focuser_out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            mount: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'male' }
          }
        },
        reducer: {
          id: 'reducer',
          type: 'reducer',
          model: '0.8x Reducer M48',
          model_es: 'Reductor 0.8x M48',
          reduction_factor: 0.8,
          required_backfocus: '55.0 mm',
          tolerance_mm: 0.5,
          mass: '0.2 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          },
          optical_ports: {
            out: { image_circle: '30.0 mm' }
          }
        },
        spacer: {
          id: 'spacer',
          type: 'spacer',
          model: 'M48 Male-Input Spacer 21.0 mm',
          model_es: 'Espaciador M48 entrada macho 21.0 mm',
          optical_length: '21.0 mm',
          mass: '0.04 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        camera: {
          id: 'camera',
          type: 'camera',
          model: 'ZWO ASI533MC Pro',
          mass: '0.50 kg',
          flange_focal_distance: '17.5 mm',
          sensor: { width: '11.3 mm', height: '11.3 mm', diagonal: '16.0 mm', pixel_size: '3.76 um' },
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '42 mm', pitch: '0.75 mm', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '0.8 A', peak_current: '2.5 A', polarity: 'center_positive' }
          }
        },
        mount: {
          id: 'mount',
          type: 'mount',
          model: 'Star Adventurer GTi',
          payload_capacity: '5.0 kg',
          mass: '2.6 kg',
          mechanical_ports: {
            saddle: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '0.5 A', peak_current: '1.5 A', polarity: 'center_positive' }
          }
        },
        psu: {
          id: 'psu',
          type: 'power_supply',
          model: '12 V 5 A Power Adapter',
          model_es: 'Adaptador de corriente 12 V 5 A',
          mass: '0.3 kg',
          electrical_ports: {
            out1: { port_type: 'power_out', voltage: '12 V', current: '5.0 A', peak_current: '6.0 A', polarity: 'center_positive' }
          }
        }
      },
      connections: [
        { from_component: 'scope', from_port: 'focuser_out', to_component: 'reducer', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'reducer', from_port: 'out', to_component: 'spacer', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'spacer', from_port: 'out', to_component: 'camera', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'scope', from_port: 'mount', to_component: 'mount', to_port: 'saddle', connection_type: 'mechanical' },
        { from_component: 'psu', from_port: 'out1', to_component: 'mount', to_port: 'power_in', connection_type: 'power' },
        { from_component: 'psu', from_port: 'out1', to_component: 'camera', to_port: 'power_in', connection_type: 'power' }
      ]
    },

    // 6. Fault Case B: Mount Overload & Power Supply Deficit (INCOMPATIBLE)
    {
      id: 'pathological-mount-overload-power',
      name: 'Fault Case B: Mount Overload (196%) & Power Deficit (6.7 A on 3.0 A)',
      name_es: 'Caso de falla B: Sobrecarga de montura (196%) y déficit eléctrico (6.7 A en 3.0 A)',
      description: '13.70 kg imaging payload on a 7.0 kg EQ3-2 mount (195.7% rated capacity), 6.70 A continuous / 10.50 A peak draw on a 12 V 3.0 A adapter, and 28.3 mm sensor diagonal exceeding the 22.0 mm image circle.',
      description_es: 'Carga útil de 13.70 kg sobre montura EQ3-2 de 7.0 kg (195.7% de capacidad nominal), consumo de 6.70 A continuos / 10.50 A pico en adaptador de 12 V 3.0 A, y diagonal de sensor de 28.3 mm que supera el círculo de imagen de 22.0 mm.',
      components: {
        scope: {
          id: 'scope',
          type: 'telescope',
          model: 'Newtonian 250 mm f/4.8 Solid Tube',
          model_es: 'Newtoniano 250 mm f/4.8 tubo cerrado',
          aperture: '250 mm',
          focal_length: '1200 mm',
          f_ratio: 4.8,
          mass: '12.5 kg',
          mechanical_ports: {
            focuser_out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            mount: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'male' }
          },
          optical_ports: {
            out: { image_circle: '22.0 mm' }
          }
        },
        camera: {
          id: 'camera',
          type: 'camera',
          model: 'Cooled CMOS Camera + 3x Dew Heaters',
          model_es: 'Cámara CMOS refrigerada + 3× cintas calefactoras',
          mass: '1.2 kg',
          flange_focal_distance: '17.5 mm',
          sensor: { width: '23.5 mm', height: '15.7 mm', diagonal: '28.3 mm', pixel_size: '3.76 um' },
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '5.5 A', peak_current: '8.0 A', polarity: 'center_positive' }
          }
        },
        mount: {
          id: 'mount',
          type: 'mount',
          model: 'Sky-Watcher EQ3-2',
          payload_capacity: '7.0 kg',
          mass: '4.5 kg',
          mechanical_ports: {
            saddle: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '1.2 A', peak_current: '2.5 A', polarity: 'center_positive' }
          }
        },
        psu: {
          id: 'psu',
          type: 'power_supply',
          model: '12 V 3 A Wall Adapter',
          model_es: 'Adaptador de pared 12 V 3 A',
          mass: '0.2 kg',
          electrical_ports: {
            out1: { port_type: 'power_out', voltage: '12 V', current: '3.0 A', peak_current: '3.5 A', polarity: 'center_positive' }
          }
        }
      },
      connections: [
        { from_component: 'scope', from_port: 'focuser_out', to_component: 'camera', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'scope', from_port: 'mount', to_component: 'mount', to_port: 'saddle', connection_type: 'mechanical' },
        { from_component: 'psu', from_port: 'out1', to_component: 'mount', to_port: 'power_in', connection_type: 'power' },
        { from_component: 'psu', from_port: 'out1', to_component: 'camera', to_port: 'power_in', connection_type: 'power' }
      ]
    },

    // 7. Incomplete Datasheet Case (UNKNOWN — demonstrates strict non-assumption principle)
    {
      id: 'incomplete-specs-unknown',
      name: 'Incomplete Datasheet: Missing Thread Pitch, Optical Length & Current (UNKNOWN)',
      name_es: 'Hoja de datos incompleta: faltan paso de rosca, longitud óptica y corriente (UNKNOWN)',
      description: 'Demonstrates non-guessing behavior: unbranded M48 rotator omits thread pitch and optical_length, corrector omits tolerance_mm, and camera omits current draw. Engine returns UNKNOWN instead of assuming defaults.',
      description_es: 'Demuestra el principio de no suposición: el rotador M48 genérico omite el paso de rosca y optical_length, el corrector omite tolerance_mm y la cámara omite el consumo de corriente. El motor devuelve UNKNOWN en lugar de asumir valores por defecto.',
      components: {
        scope: {
          id: 'scope',
          type: 'telescope',
          model: 'Refractor 90 mm f/6',
          aperture: '90 mm',
          focal_length: '540 mm',
          f_ratio: 6.0,
          mass: '3.8 kg',
          mechanical_ports: {
            focuser_out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' },
            mount: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'male' }
          }
        },
        flattener: {
          id: 'flattener',
          type: 'flattener',
          model: 'Generic 1.0x Field Flattener',
          model_es: 'Aplanador de campo genérico 1.0x',
          required_backfocus: '55.0 mm',
          mass: '0.30 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          },
          optical_ports: {
            out: { image_circle: '42.0 mm' }
          }
        },
        rotator: {
          id: 'rotator',
          type: 'rotator',
          model: 'Unbranded M48 Manual Rotator (Incomplete Spec)',
          model_es: 'Rotador manual M48 genérico (especificación incompleta)',
          mass: '0.18 kg',
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', gender: 'female' },
            out: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'male' }
          }
        },
        camera: {
          id: 'camera',
          type: 'camera',
          model: 'Cooled APS-C Camera (Missing Current Spec)',
          model_es: 'Cámara APS-C refrigerada (sin dato de corriente)',
          mass: '0.68 kg',
          flange_focal_distance: '17.5 mm',
          sensor: { width: '23.5 mm', height: '15.7 mm', diagonal: '28.3 mm' },
          mechanical_ports: {
            in: { interface_family: 'metric_thread', nominal_size: '48 mm', pitch: '0.75 mm', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', polarity: 'center_positive' }
          }
        },
        mount: {
          id: 'mount',
          type: 'mount',
          model: 'EQ5 Class Equatorial Mount',
          model_es: 'Montura ecuatorial clase EQ5',
          payload_capacity: '10.0 kg',
          mass: '9.0 kg',
          mechanical_ports: {
            saddle: { interface_family: 'dovetail', nominal_size: 'vixen', gender: 'female' }
          },
          electrical_ports: {
            power_in: { port_type: 'power_in', voltage: '12 V', current: '1.0 A', peak_current: '2.5 A', polarity: 'center_positive' }
          }
        },
        psu: {
          id: 'psu',
          type: 'power_supply',
          model: '12 V 6 A Bench Supply',
          model_es: 'Fuente de banco 12 V 6 A',
          mass: '0.6 kg',
          electrical_ports: {
            out1: { port_type: 'power_out', voltage: '12 V', current: '6.0 A', peak_current: '8.0 A', polarity: 'center_positive' }
          }
        }
      },
      connections: [
        { from_component: 'scope', from_port: 'focuser_out', to_component: 'flattener', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'flattener', from_port: 'out', to_component: 'rotator', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'rotator', from_port: 'out', to_component: 'camera', to_port: 'in', connection_type: 'mechanical' },
        { from_component: 'scope', from_port: 'mount', to_component: 'mount', to_port: 'saddle', connection_type: 'mechanical' },
        { from_component: 'psu', from_port: 'out1', to_component: 'mount', to_port: 'power_in', connection_type: 'power' },
        { from_component: 'psu', from_port: 'out1', to_component: 'camera', to_port: 'power_in', connection_type: 'power' }
      ]
    }
  ];

  function getRigById(id) {
    return RIGS.find(r => r.id === id) || RIGS[0];
  }

  function getAllRigs() {
    return RIGS;
  }

  function getRigName(rig, lang = 'es') {
    if (!rig) return '';
    return lang === 'en' ? (rig.name || rig.name_es || '') : (rig.name_es || rig.name || '');
  }

  function getRigDescription(rig, lang = 'es') {
    if (!rig) return '';
    return lang === 'en' ? (rig.description || rig.description_es || '') : (rig.description_es || rig.description || '');
  }

  function getComponentModel(comp, lang = 'es') {
    if (!comp) return '';
    return lang === 'en' ? (comp.model || comp.model_es || comp.id || '') : (comp.model_es || comp.model || comp.id || '');
  }

  return {
    RIGS,
    getRigById,
    getAllRigs,
    getRigName,
    getRigDescription,
    getComponentModel
  };
});
