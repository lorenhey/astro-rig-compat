# astro-rig-compat

Constraint-based verification engine and browser specification sheet for validating mechanical couplings, optical backfocus, image circle coverage, equatorial mount payload, and 12 V DC electrical budgets in astrophotography rigs.

Live static web verifier (GitHub Pages, no external CDNs, no backend):
[https://lorenhey.github.io/astro-rig-compat/](https://lorenhey.github.io/astro-rig-compat/)

## Core Principles

- **Constraint-based verdicts, not arbitrary percentages**: Every subsystem and overall rig evaluates strictly to `COMPATIBLE`, `COMPATIBLE WITH CONDITIONS`, `INCOMPATIBLE`, `UNKNOWN`, or `NOT EVALUABLE`.
- **`UNKNOWN` is a valid result**: When critical datasheet values are missing (thread pitch, gender, optical length, corrector tolerance, mass, current draw, polarity), the engine refuses to guess and explicitly reports what is missing.
- **No fabricated parts**: Spacer combinations and thread adapter chains are solved exclusively against components declared in the catalog.

## Capabilities

### 1. Multi-Subsystem Verification Engine
- **Mechanical couplings**: Evaluates each connection independently for interface family, metric thread nominal diameter (`M42`, `M48`, `M54`, `M68`), thread pitch (`0.75 mm`, `1.0 mm`), strict male-to-female mating, and dovetail standards (`vixen`, `losmandy`, `cge`).
- **Optical backfocus and filter shift**: Traces the ordered path from telescope to camera, sums mechanical optical lengths plus camera flange focal distance, subtracts filter refractive focal shift (`Δz = t * (1 - 1/n)`), and checks the result against the corrector's required spacing and declared tolerance.
- **Sensor geometry vs. image circle**: Computes sensor diagonal (`sqrt(W^2 + H^2)`) and compares it against the minimum corrected image circle declared along the optical train.
- **Mount payload budget**: Sums all mounted component masses against mount rated capacity, flagging loads above 65% (astrophotography guiding guideline) as `COMPATIBLE WITH CONDITIONS` and loads above 100% as `INCOMPATIBLE`.
- **12 V DC electrical budget**: Verifies voltage compatibility, connector polarity, continuous current draw, and peak surge draw against the power supply rating.

### 2. Static Web Interface (`index.html`)
- Pure HTML, CSS, and vanilla JavaScript with zero third-party CDNs or frameworks.
- Classic black/white light and dark themes with a `System / Dark / Light` theme selector (`System` by default).
- Three live-redrawn 2D technical diagrams:
  1. Ordered optical train schematic with per-joint coupling labels and backfocus dimensioning.
  2. Longitudinal marginal ray cone and magnified focal-plane error inset (`ΔB` vs. declared tolerance).
  3. Front-facing scale projection of the sensor rectangle against the corrected image circle.
- Per-connection mechanical table, backfocus breakdown table, payload and power tables, constraint log, unspecified datasheet fields (`Unknowns`) table, JSON upload/export, plain-text report copy, and interactive catalog-only Spacer and Thread Adapter solvers.

### 3. Included Browser Rig Presets
1. `refractor-80-aps-c` — 80 mm f/6 APO + 0.8x reducer + M48/M42 spacers + ASI2600MM (55.0 mm nominal BF, 4.24 kg on 20.0 kg mount = 21.2%). Verdict: `COMPATIBLE`.
2. `edgehd8-oag-full` — Celestron EdgeHD 8" + 0.7x reducer + OAG + filter wheel with 2.0 mm glass filter (`n = 1.5`, shift `+0.67 mm`, effective BF `104.33 mm` vs `105.0 ± 1.0 mm`; 8.52 kg on 13.0 kg AM5 = 65.5%). Verdict: `COMPATIBLE WITH CONDITIONS`.
3. `esprit100-full-frame` — Sky-Watcher Esprit 100ED + M68/M54 flattener + ASI6200MM full frame (`43.3 mm` diagonal inside `44.0 mm` image circle; 9.36 kg on 31.8 kg CEM70 = 29.4%). Verdict: `COMPATIBLE`.
4. `hyperbolic-newtonian-150` — Sharpstar 15028HNT f/2.8 + integrated corrector (`55.0 ± 0.2 mm` BF) + ASI2600MC. Verdict: `COMPATIBLE`.
5. `pathological-thread-gender-collision` — M48 male-to-male gender collision, M48-to-M42 diameter mismatch, and `-16.50 mm` backfocus deficit. Verdict: `INCOMPATIBLE`.
6. `pathological-mount-overload-power` — 13.70 kg payload on a 7.0 kg EQ3-2 mount (`195.7%`), 6.70 A continuous / 10.50 A peak draw on a 3.0 A supply, and 28.3 mm sensor diagonal on a 22.0 mm image circle. Verdict: `INCOMPATIBLE`.
7. `incomplete-specs-unknown` — Unbranded M48 rotator missing thread pitch and `optical_length`, corrector missing `tolerance_mm`, and camera missing current rating. Verdict: `UNKNOWN`.

## Equations and Assumptions

1. **Filter refractive focus shift**: `Δz = t * (1 - 1/n)`. Effective optical path behind the corrector is `B_eff = B_mech - Δz`. The rule of thumb `t / 3` applies only when `n = 1.50`.
2. **Backfocus error**: `ΔB = B_eff - B_req`, measured from the corrector reference plane to the sensor plane.
3. **Illumination ratio**: `D_sensor = sqrt(W^2 + H^2)`, `R_illum = Ø_circle / D_sensor`. Values below `1.0` indicate corner vignetting.
4. **Mount load ratio**: `η_mount = (Σ m_payload / C_rated) * 100%`. Values `<= 65%` are treated as optimal for guided astrophotography; `65% < η <= 100%` yields `COMPATIBLE WITH CONDITIONS`; `> 100%` yields `INCOMPATIBLE`.

## Local Python Installation & CLI

Install with [uv](https://github.com/astral-sh/uv):

```bash
git clone https://github.com/lorenhey/astro-rig-compat.git
cd astro-rig-compat
uv venv
uv pip install -e .
```

Run tests:

```bash
uv run pytest tests/ -v
```

CLI usage:

```bash
# Validate a YAML rig definition
astro-rig-compat check catalog/golden_rig_valid.yaml

# List unspecified fields that may prevent full evaluation
astro-rig-compat unknowns catalog/golden_rig_valid.yaml

# Solve discrete spacer combinations from the catalog
astro-rig-compat backfocus 16.5 --tolerance-mm 0.5

# Find a mechanical adapter chain between two ports
astro-rig-compat adapters metric_thread "54 mm" "0.75 mm" male metric_thread "42 mm" "0.75 mm" female
```

## Public Domain Dedication (License)

All original work in this repository (Python source code, browser interface, CSS, JavaScript, YAML catalogs, tests, and documentation) is dedicated to the **Public Domain** under **CC0 1.0 Universal (`CC0-1.0`)**.

- Human-readable summary: [https://creativecommons.org/publicdomain/zero/1.0/](https://creativecommons.org/publicdomain/zero/1.0/)
- Full legal text: [LICENSE](LICENSE)

External third-party Python dependencies installed via `pyproject.toml` / `uv.lock` (`networkx`, `pint`, `pydantic`, `pytest`, `pyyaml`, `rich`, `typer`, `uv_build`) are not part of this repository's original source and retain their respective upstream licenses.
