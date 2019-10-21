# astro-rig-compat

[Español](#español) · [English](#english)

---

## Español

Biblioteca en Python y CLI para validar la compatibilidad mecánica, óptica, eléctrica y de carga útil de equipos de astrofotografía definidos en YAML.

### Qué verifica

- **Interfaces mecánicas:** familia de interfaz, diámetro nominal de rosca métrica, paso, acople macho/hembra y estándar de cola de milano (*dovetail*).
- **Tren óptico:** suma de *backfocus* desde el plano de referencia del corrector hasta el sensor, desplazamiento de foco por vidrio de filtro, diagonal del sensor frente al círculo de imagen y viñeteo geométrico básico por apertura libre del cono de luz.
- **Montura:** masa total del equipo frente a la capacidad de carga nominal de la montura.
- **Alimentación:** tensión, polaridad, corriente continua y corriente pico frente a las especificaciones de la fuente de alimentación.
- **Datos faltantes:** informa `UNKNOWN` en lugar de sustituir con valores por defecto cuando se omiten campos obligatorios.
- **Solucionadores:** combinaciones de espaciadores para alcanzar un *backfocus* objetivo dentro de la tolerancia y cadenas de adaptadores a partir de un catálogo de componentes.

### Requisitos

- Python 3.12+
- [uv](https://github.com/astral-sh/uv)

### Instalación

```bash
git clone https://github.com/lorenhey/astro-rig-compat.git
cd astro-rig-compat
uv venv
uv pip install -e .
```

### Uso

```bash
# Validar una configuración de equipo (salida en español por defecto; usar --lang en para inglés)
astro-rig-compat check catalog/golden_rig_valid.yaml

# Listar campos faltantes de los componentes
astro-rig-compat unknowns catalog/golden_rig_valid.yaml

# Buscar combinaciones de espaciadores para una distancia de backfocus faltante
astro-rig-compat backfocus 7.0 --tolerance-mm 0.5

# Buscar una cadena de adaptadores entre dos puertos mecánicos
astro-rig-compat adapters metric_thread "54 mm" "0.75 mm" male metric_thread "42 mm" "0.75 mm" female
```

### Pruebas

```bash
uv run pytest
```

### Licencia

El código fuente original, los catálogos, las pruebas y la documentación se dedican al Dominio Público bajo [CC0 1.0 Universal](LICENSE). Las dependencias Python de terceros conservan sus respectivas licencias.

---

## English

Python library and CLI for validating mechanical, optical, electrical, and payload compatibility of astronomical imaging rigs defined in YAML.

### What it checks

- **Mechanical interfaces:** interface family, metric thread diameter, pitch, male/female mating, and dovetail standard.
- **Optical train:** backfocus summation from corrector reference plane to sensor, filter glass focus shift, sensor diagonal vs. image circle, and basic clear-aperture cone vignetting.
- **Mounting:** total rig mass against mount rated payload.
- **Power:** voltage, polarity, continuous current, and peak current against power supply ratings.
- **Missing data:** reports `UNKNOWN` instead of substituting defaults when required fields are omitted.
- **Solvers:** spacer combinations to meet a target backfocus within tolerance, and adapter chains across a component catalog.

### Requirements

- Python 3.12+
- [uv](https://github.com/astral-sh/uv)

### Installation

```bash
git clone https://github.com/lorenhey/astro-rig-compat.git
cd astro-rig-compat
uv venv
uv pip install -e .
```

### Usage

```bash
# Validate a rig configuration (Spanish output by default; pass --lang en for English)
astro-rig-compat check catalog/golden_rig_valid.yaml --lang en

# List missing component fields
astro-rig-compat unknowns catalog/golden_rig_valid.yaml --lang en

# Find spacer combinations for a missing backfocus distance
astro-rig-compat backfocus 7.0 --tolerance-mm 0.5 --lang en

# Find an adapter chain between two mechanical ports
astro-rig-compat adapters metric_thread "54 mm" "0.75 mm" male metric_thread "42 mm" "0.75 mm" female --lang en
```

### Tests

```bash
uv run pytest
```

### License

Original source code, catalogs, tests, and documentation are dedicated to the Public Domain under [CC0 1.0 Universal](LICENSE). Third-party Python dependencies retain their respective licenses.
