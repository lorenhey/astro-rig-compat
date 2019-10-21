"""Interfaz de línea de comandos para astro-rig-compat. / Command-line interface for astro-rig-compat."""

from typing import Annotated
import typer
from rich.console import Console
from rich.panel import Panel
from astro_rig_compat.core.catalog import Catalog
from astro_rig_compat.core.ports import MechanicalPort
from astro_rig_compat.core.rig import Rig
from astro_rig_compat.engines.result import ValidationResult
from astro_rig_compat.engines.validation import ValidationEngine
from astro_rig_compat.solvers.adapters import AdapterSolver
from astro_rig_compat.solvers.backfocus import SpacerSolver
from astro_rig_compat.utils.units import ureg

app = typer.Typer(
    help="astro-rig-compat: Motor de compatibilidad de trenes astronómicos / Astronomical Rig Compatibility Engine"
)
console = Console()

STATE_ES = {
    "COMPATIBLE": "COMPATIBLE",
    "COMPATIBLE WITH CONDITIONS": "COMPATIBLE CON CONDICIONES",
    "INCOMPATIBLE": "INCOMPATIBLE",
    "UNKNOWN": "DESCONOCIDO (UNKNOWN)",
    "NOT EVALUABLE": "NO EVALUABLE",
}

SUBSYSTEM_ES = {
    "Mechanical": "Mecánico",
    "Optical": "Óptico",
    "Mounting": "Montura",
    "Power": "Eléctrico",
    "Data": "Datos",
    "Software": "Software",
    "Geometry": "Geometría",
}

MSG_PREFIX_ES = [
    ("No mechanical connections defined", "No se definieron conexiones mecánicas"),
    ("No mount found in rig", "No se encontró montura en el equipo"),
    ("No power connections defined", "No se definieron conexiones de alimentación"),
    ("Components require power but no power connections defined.", "Hay componentes que requieren alimentación pero no hay conexiones de alimentación definidas."),
    ("Rig must contain at least one telescope and one camera for optical evaluation.", "El equipo debe contener al menos un telescopio y una cámara para la evaluación óptica."),
    ("No optical path found from telescope to camera.", "No se encontró un camino óptico entre el telescopio y la cámara."),
    ("Payload exceeds mount capacity!", "¡La carga útil supera la capacidad de la montura!"),
    ("Payload is >80% of mount capacity. May affect tracking performance.", "La carga útil supera el 80% de la capacidad de la montura. Puede afectar el seguimiento."),
    ("Mount payload capacity is unknown.", "La capacidad de carga de la montura es desconocida."),
    ("Gender mismatch: cannot connect ", "Desacople de género: no se puede conectar "),
    ("Interface family mismatch between ", "Incompatibilidad de familia de interfaz entre "),
    ("Thread size mismatch: ", "Desacople de diámetro de rosca: "),
    ("Thread pitch mismatch: ", "Desacople de paso de rosca: "),
    ("Missing nominal size for thread connection ", "Falta el diámetro nominal en la conexión roscada "),
    ("Missing thread pitch for connection ", "Falta el paso de rosca en la conexión "),
    ("Missing gender specification on connection ", "Falta la especificación de género en la conexión "),
    ("Missing mass for ", "Falta la masa de "),
    ("Missing optical length for ", "Falta la longitud óptica de "),
    ("Total payload: ", "Carga útil total: "),
    ("Backfocus error for ", "Error de backfocus para "),
    ("Backfocus for ", "Backfocus para "),
    ("Sensor diagonal (", "Diagonal del sensor ("),
    ("Vignetting risk at ", "Riesgo de viñeteo en "),
    ("Voltage mismatch: ", "Desacople de tensión: "),
    ("Polarity mismatch: ", "Desacople de polaridad: "),
    ("Unknown current draw for ", "Consumo de corriente desconocido para "),
    ("Current draw (", "El consumo continuo ("),
    ("Peak current draw (", "El consumo pico ("),
    ("Protocol mismatch: ", "Desacople de protocolo: "),
    ("Control protocol mismatch: ", "Desacople de protocolo de control: "),
]


def _is_es(lang: str) -> bool:
    return not str(lang or "es").lower().startswith("en")


def _fmt_state(state: str, es: bool) -> str:
    return STATE_ES.get(state, state) if es else state


MSG_REPLACE_ES = [
    (". Capacity: ", ". Capacidad: "),
    (". Ratio: ", ". Relación: "),
    (". Required: ", ". Requerido: "),
    (". Current effective: ", ". Efectivo actual: "),
    (". Missing: ", ". Faltante: "),
    (" is correct (", " es correcto ("),
    (" fits within minimum image circle (", " entra dentro del círculo de imagen mínimo ("),
    (" exceeds minimum image circle (", " supera el círculo de imagen mínimo ("),
    ("). Corners will be uncorrected/vignetted.", "). Las esquinas quedarán sin corregir o viñeteadas."),
    (": clear aperture (", ": apertura libre ("),
    (") is smaller than required cone (", ") es menor que el cono requerido ("),
    (") at distance ", ") a una distancia de "),
    (" from sensor.", " desde el sensor."),
    (") exceeds peak limit (", ") supera el límite pico ("),
    (") exceeds limit (", ") supera el límite ("),
    (" on ", " en "),
    (" (source) != ", " (fuente) != "),
    (" (device)", " (dispositivo)"),
    ("male to male", "macho con macho"),
    ("female to female", "hembra con hembra"),
    (") and ", ") y "),
]


def _fmt_msg(msg: str, es: bool) -> str:
    if not es:
        return msg
    out = msg
    for en_prefix, es_prefix in MSG_PREFIX_ES:
        if out.startswith(en_prefix):
            out = es_prefix + out[len(en_prefix):]
            break
    for en_part, es_part in MSG_REPLACE_ES:
        if en_part in out:
            out = out.replace(en_part, es_part)
    return out


def print_result_section(name: str, result: ValidationResult, lang: str = "es"):
    es = _is_es(lang)
    color = "green"
    if result.state == "INCOMPATIBLE":
        color = "red"
    elif result.state == "UNKNOWN":
        color = "yellow"
    elif result.state == "COMPATIBLE WITH CONDITIONS":
        color = "magenta"
    elif result.state == "NOT EVALUABLE":
        color = "dim"

    label = SUBSYSTEM_ES.get(name, name) if es else name
    state_disp = _fmt_state(result.state, es)
    console.print(f"[bold]{label.upper():<15}[/bold] [{color}]{state_disp}[/{color}]")

    for msg in result.messages:
        msg_color = "red" if msg.severity == "error" else "yellow" if msg.severity == "warning" else "blue"
        console.print(f"  [{msg_color}]• {_fmt_msg(msg.message, es)}[/{msg_color}]")
    if result.messages:
        console.print()


@app.command()
def check(
    rig_file: Annotated[
        str,
        typer.Argument(help="Ruta al archivo YAML del equipo. / Path to the rig YAML configuration file."),
    ],
    lang: Annotated[
        str,
        typer.Option("--lang", help="Idioma de salida (es|en). / Output language (es|en)."),
    ] = "es",
):
    """Valida un archivo de configuración de equipo astronómico. / Validate a rig configuration file."""
    es = _is_es(lang)
    try:
        rig = Rig.from_yaml(rig_file)
    except Exception as e:
        err_prefix = "Error al cargar el archivo del equipo" if es else "Error loading rig file"
        console.print(f"[red]{err_prefix}: {e}[/red]")
        raise typer.Exit(1)

    engine = ValidationEngine()
    result = engine.evaluate(rig)

    overall_color = "green"
    if result.state == "INCOMPATIBLE":
        overall_color = "red"
    elif result.state == "UNKNOWN":
        overall_color = "yellow"
    elif result.state == "COMPATIBLE WITH CONDITIONS":
        overall_color = "magenta"

    title_prefix = "Validación de equipo" if es else "Rig Validation"
    console.print(Panel.fit(f"{title_prefix}: {rig.name} v{rig.version}", border_style="blue"))

    print_result_section("Mechanical", result.mechanical, lang=lang)
    print_result_section("Optical", result.optical, lang=lang)
    print_result_section("Mounting", result.mounting, lang=lang)
    print_result_section("Power", result.power, lang=lang)
    print_result_section("Data", result.data, lang=lang)
    print_result_section("Software", result.software, lang=lang)
    print_result_section("Geometry", result.geometry, lang=lang)

    overall_label = "ESTADO GENERAL:" if es else "OVERALL STATE:"
    console.print(f"[bold]{overall_label}[/bold] [{overall_color}]{_fmt_state(result.state, es)}[/{overall_color}]")

    if result.state == "INCOMPATIBLE":
        raise typer.Exit(1)


@app.command()
def unknowns(
    rig_file: Annotated[
        str,
        typer.Argument(help="Ruta al archivo YAML del equipo. / Path to the rig YAML configuration file."),
    ],
    lang: Annotated[
        str,
        typer.Option("--lang", help="Idioma de salida (es|en). / Output language (es|en)."),
    ] = "es",
):
    """Lista datos faltantes en el equipo que pueden afectar la evaluación. / List missing data in the rig that might affect evaluation."""
    es = _is_es(lang)
    rig = Rig.from_yaml(rig_file)
    panel_title = f"Datos faltantes (Unknowns) para {rig.name}" if es else f"Unknowns for {rig.name}"
    console.print(Panel.fit(panel_title, border_style="yellow"))

    for c_id, comp in rig.components.items():
        missing = []
        if comp.mass is None and comp.type != "mount":
            missing.append("mass (masa)" if es else "mass")
        if comp.optical_length is None and comp.type not in (
            "telescope",
            "camera",
            "mount",
            "power_supply",
            "usb_hub",
            "controller",
        ):
            missing.append("optical_length")

        for p_id, p in comp.mechanical_ports.items():
            if p.interface_family == "metric_thread":
                if p.nominal_size is None:
                    missing.append(f"puerto {p_id} nominal_size de rosca" if es else f"port {p_id} thread nominal_size")
                if p.pitch is None:
                    missing.append(f"puerto {p_id} paso de rosca" if es else f"port {p_id} thread pitch")
                if p.gender is None:
                    missing.append(f"puerto {p_id} género de rosca" if es else f"port {p_id} thread gender")
            if p.clear_aperture is None:
                missing.append(f"puerto {p_id} clear_aperture" if es else f"port {p_id} clear_aperture")

        for p_id, p in comp.electrical_ports.items():
            if p.port_type == "power_in" and p.current is None:
                missing.append(f"puerto {p_id} corriente continua" if es else f"port {p_id} continuous current")
            if p.port_type == "power_in" and p.peak_current is None:
                missing.append(f"puerto {p_id} corriente pico" if es else f"port {p_id} peak current")

        if missing:
            console.print(f"[bold]{c_id}[/bold] ({comp.type})")
            for m in missing:
                console.print(f"  [yellow]- {m}[/yellow]")
    console.print()


@app.command()
def backfocus(
    missing_mm: Annotated[
        float,
        typer.Argument(help="Distancia de backfocus faltante en mm. / Missing backfocus distance in mm."),
    ],
    tolerance_mm: Annotated[
        float,
        typer.Option(help="Tolerancia admisible en mm. / Allowable tolerance in mm."),
    ] = 0.5,
    catalog_dir: Annotated[
        str,
        typer.Option(help="Directorio del catálogo YAML. / Catalog YAML directory."),
    ] = "catalog",
    lang: Annotated[
        str,
        typer.Option("--lang", help="Idioma de salida (es|en). / Output language (es|en)."),
    ] = "es",
):
    """Busca espaciadores en el catálogo para cubrir un backfocus faltante. / Find spacers in the catalog to fill a missing backfocus distance."""
    es = _is_es(lang)
    cat = Catalog()
    cat.load_from_dir(catalog_dir)

    solver = SpacerSolver(cat)
    missing = missing_mm * ureg.mm
    tol = tolerance_mm * ureg.mm

    solutions = solver.solve(missing, tol)

    panel_txt = (
        f"Solucionador de backfocus: faltan {missing_mm} mm (±{tolerance_mm} mm)"
        if es
        else f"Backfocus Solver: need {missing_mm} mm (±{tolerance_mm} mm)"
    )
    console.print(Panel.fit(panel_txt, border_style="blue"))

    if not solutions:
        msg = "No se encontraron combinaciones de espaciadores." if es else "No spacer combinations found."
        console.print(f"[red]{msg}[/red]")
        return

    for idx, sol in enumerate(solutions[:10]):  # Limit to top 10
        total_len = sum([cat.components[sid].optical_length.m for sid in sol])
        opt_lbl = "Opción" if es else "Option"
        console.print(f"[bold]{opt_lbl} {idx + 1}:[/bold] {total_len:.2f} mm")
        for sid in sol:
            comp = cat.components[sid]
            console.print(f"  - {comp.metadata.model} ({comp.optical_length})")
        console.print()


@app.command()
def adapters(
    from_family: Annotated[
        str,
        typer.Argument(help="Familia de interfaz origen (ej. metric_thread). / Source interface family (e.g. metric_thread)."),
    ],
    from_size: Annotated[
        str,
        typer.Argument(help="Tamaño nominal origen (ej. '54 mm'). / Source nominal size (e.g. '54 mm')."),
    ],
    from_pitch: Annotated[
        str,
        typer.Argument(help="Paso de rosca origen (ej. '0.75 mm'). / Source thread pitch (e.g. '0.75 mm')."),
    ],
    from_gender: Annotated[
        str,
        typer.Argument(help="Género origen (male|female). / Source gender (male|female)."),
    ],
    to_family: Annotated[
        str,
        typer.Argument(help="Familia de interfaz destino. / Destination interface family."),
    ],
    to_size: Annotated[
        str,
        typer.Argument(help="Tamaño nominal destino (ej. '42 mm'). / Destination nominal size (e.g. '42 mm')."),
    ],
    to_pitch: Annotated[
        str,
        typer.Argument(help="Paso de rosca destino (ej. '0.75 mm'). / Destination thread pitch (e.g. '0.75 mm')."),
    ],
    to_gender: Annotated[
        str,
        typer.Argument(help="Género destino (male|female). / Destination gender (male|female)."),
    ],
    catalog_dir: Annotated[
        str,
        typer.Option(help="Directorio del catálogo YAML. / Catalog YAML directory."),
    ] = "catalog",
    lang: Annotated[
        str,
        typer.Option("--lang", help="Idioma de salida (es|en). / Output language (es|en)."),
    ] = "es",
):
    """Busca una cadena de adaptadores para conectar dos puertos mecánicos. / Find a chain of adapters to connect two mechanical ports."""
    es = _is_es(lang)
    cat = Catalog()
    cat.load_from_dir(catalog_dir)

    solver = AdapterSolver(cat)

    p_from = MechanicalPort(
        interface_family=from_family,
        nominal_size=from_size,
        pitch=from_pitch,
        gender=from_gender,
        direction="output",
    )
    p_to = MechanicalPort(
        interface_family=to_family,
        nominal_size=to_size,
        pitch=to_pitch,
        gender=to_gender,
        direction="input",
    )

    chain = solver.find_adapters(p_from, p_to)

    console.print(Panel.fit("Solucionador de adaptadores" if es else "Adapter Solver", border_style="green"))

    if chain is None:
        msg = "No se encontró ninguna cadena de adaptadores." if es else "No adapter chain found."
        console.print(f"[red]{msg}[/red]")
    elif len(chain) == 0:
        msg = (
            "Los puertos pueden acoplarse directamente. No se necesitan adaptadores."
            if es
            else "Ports can connect directly! No adapters needed."
        )
        console.print(f"[green]{msg}[/green]")
    else:
        hdr = "Cadena de adaptadores:" if es else "Adapter Chain:"
        console.print(f"[bold]{hdr}[/bold]")
        for c in chain:
            comp = cat.components[c]
            console.print(f"  - {comp.metadata.model} ({c})")


if __name__ == "__main__":
    app()
