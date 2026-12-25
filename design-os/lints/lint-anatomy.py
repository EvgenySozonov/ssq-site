#!/usr/bin/env python3
"""lint-anatomy: контракт структуры страниц (page-anatomy).

Схемы живут в os.json → anatomy: для каждого типа страницы — обязательные
маркеры и (опционально) порядок их первых вхождений. Красный линтер =
«принятая команда принять решение»: либо страница сломана, либо меняется
схема с минорным бампом CHANGELOG (docs/common/design-system/patterns.md — эталоны).

Самопроверка: `--selftest` берёт живой www/index.html, вырезает band-day
и проверяет, что линтер ловит поломку (в памяти, без записи файлов).
"""
import glob
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OS_JSON = Path(__file__).resolve().parents[1] / "os.json"


def fail(msg):
    print(f"[lint-anatomy] ✗ {msg}")
    sys.exit(1)


def marker_positions(marker, text, markers):
    if marker.startswith("text:"):
        return [m.start() for m in re.finditer(re.escape(marker[5:]), text)]
    pat = markers.get(marker)
    if pat is None:
        fail(f"маркер '{marker}' не описан в os.json → anatomy.markers")
    return [m.start() for m in re.finditer(pat, text)]


def check_page(name, spec, text, markers):
    problems = []
    positions = {}
    for marker in spec["required"]:
        pos = marker_positions(marker, text, markers)
        if not pos:
            problems.append(f"нет обязательного маркера '{marker}'")
        else:
            positions[marker] = pos[0]
    if spec.get("order") and not problems:
        ordered = [m for m in spec["required"] if m in positions]
        seq = [positions[m] for m in ordered]
        if seq != sorted(seq):
            problems.append(f"порядок нарушен: ожидалось {ordered}, найдено {seq}")
    return problems


def main():
    os_ = json.loads(OS_JSON.read_text(encoding="utf-8"))
    anatomy = os_.get("anatomy")
    if not anatomy:
        fail("в os.json нет секции anatomy")
    markers = anatomy["markers"]

    if "--selftest" in sys.argv:
        live = (ROOT / "www/index.html").read_text(encoding="utf-8")
        broken = live.replace("band-day", "")
        if not broken or broken == live:
            fail("самопроверка не удалась: маркер не вырезан")
        problems = check_page("selftest", anatomy["pages"]["index"], broken, markers)
        if not any("band-day" in p for p in problems):
            fail(f"самопроверка провалена: поломка не поймана ({problems})")
        print("[lint-anatomy] ✓ самопроверка: вырезанный band-day пойман")
        return

    checked = 0
    violations = 0
    for name, spec in anatomy["pages"].items():
        pages = []
        for rel in spec["files"]:
            hits = glob.glob(str(ROOT / rel), recursive=True)
            if not hits:
                fail(f"anatomy.{name}: файл(ы) по маске {rel} не найдены")
            pages.extend(sorted(hits))
        for pp in pages:
            checked += 1
            problems = check_page(name, spec, Path(pp).read_text(encoding="utf-8"), markers)
            for p in problems:
                violations += 1
                print(f"[lint-anatomy] ✗ {Path(pp).relative_to(ROOT)} ({name}): {p}")

    if violations:
        print(
            f"[lint-anatomy] ✗ {violations} нарушений контракта структуры. "
            "Если это осознанный редизайн: обнови os.json → anatomy + минорный бамп"
            " CHANGELOG (design-os/governance/CHANGELOG.md)"
        )
        sys.exit(1)
    print(f"[lint-anatomy] ✓ {checked} страниц соответствуют контракту структуры")


if __name__ == "__main__":
    main()
