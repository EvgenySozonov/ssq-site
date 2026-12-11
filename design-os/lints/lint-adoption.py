#!/usr/bin/env python3
"""lint-adoption: метрика покрытия страниц системой.

Adoption = доля страниц www/, потребляющих дизайн-систему (маркер-класс AYOCIN
или var(--color-*) внутри style-атрибута). Пишет governance/ADOPTION.md —
генерируемый артефакт, коммитится.
"""
import datetime
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
WWW = ROOT / "www"
REPORT = Path(__file__).resolve().parents[1] / "governance" / "ADOPTION.md"

MARKERS = re.compile(
    r'class="[^"]*\b(card|price-row|band-day|band-espresso|band\b|btn-primary|'
    r"btn-light|field|small-print|shell|photo-frame|hero\b)[^\"']*\""
)
VAR_IN_STYLE = re.compile(r'style\s*=\s*"[^"]*var\(--color-')


def main():
    pages = sorted(WWW.rglob("index.html"))
    rows, adopted = [], 0
    for p in pages:
        t = p.read_text(encoding="utf-8")
        classes = sorted(set(MARKERS.findall(t)))
        ok = bool(classes) or bool(VAR_IN_STYLE.search(t))
        adopted += bool(ok)
        rows.append((p.relative_to(ROOT).as_posix(), ok, classes))
    for posix, ok, classes in rows:
        if not ok:
            print(f"[lint-adoption] — вне системы: {posix}")
    pct = 100 * adopted // len(rows) if rows else 0
    now = datetime.date.today().isoformat()
    lines = [
        "# ADOPTION — покрытие страниц дизайн-системой",
        "",
        f"СГЕНЕРИРОВАНО lints/lint-adoption.py {now}. Не редактировать.",
        "",
        f"**Adoption: {pct}% ({adopted}/{len(rows)} страниц)**",
        "",
        "| Страница | В системе | Маркеры |",
        "|---|---|---|",
    ]
    for posix, ok, classes in rows:
        lines.append(f"| {posix} | {'да' if ok else 'нет'} | {', '.join(classes) or '—'} |")
    REPORT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"[lint-adoption] ✓ adoption {pct}% — governance/ADOPTION.md обновлён")

    if pct < 100:
        # Учебный порог: 100% достигнут; ниже — повод для ADOPTION-разбора, не блокер
        print("[lint-adoption] ✗ adoption ниже 100%")
        sys.exit(1)


if __name__ == "__main__":
    main()
