"""Construye index.html a partir de src/ (un solo archivo autocontenido)."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"


def read_sorted(folder: str) -> str:
    files = sorted((SRC / folder).glob("*"))
    parts = []
    for path in files:
        if path.suffix.lower() not in {".css", ".js"}:
            continue
        parts.append(f"/* ---- {path.name} ---- */\n{path.read_text(encoding='utf-8').strip()}")
    return "\n\n".join(parts)


def main() -> None:
    template = (SRC / "template.html").read_text(encoding="utf-8")
    css = read_sorted("css")
    js = read_sorted("js")

    if "</script" in js.lower():
        raise SystemExit("El JS contiene una etiqueta de cierre de script literal; no se puede inlinear sin escaparla.")
    if "/*__CSS__*/" not in template or "/*__JS__*/" not in template:
        raise SystemExit("Faltan los marcadores /*__CSS__*/ o /*__JS__*/ en src/template.html")

    html = template.replace("/*__CSS__*/", css).replace("/*__JS__*/", js)
    output = ROOT / "index.html"
    output.write_text(html, encoding="utf-8", newline="\n")
    print(f"OK -> {output} ({len(html.encode('utf-8')) / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
