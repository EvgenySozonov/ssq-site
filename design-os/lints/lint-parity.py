#!/usr/bin/env python3
"""lint-parity: хедер и футер идентичны во всех страницах www/.

Сборки нет — общий хедер/футер скопирован в 16 страниц; расхождение = баг
(правка в одной странице без остальных). Сравнение: нормализованный текст
<header> и <footer> каждой страницы против первого найденного.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
WWW = ROOT / "www"

HEADER = re.compile(r"<header\b.*?</header>", re.S | re.I)
FOOTER = re.compile(r"<footer\b.*?</footer>", re.S | re.I)


def normalize(block):
    return re.sub(r"\s+", " ", block).strip()


def blocks(pattern, text):
    m = pattern.search(text)
    return normalize(m.group(0)) if m else None


def main():
    pages = sorted(WWW.rglob("index.html"))
    if len(pages) < 2:
        print(f"[lint-parity] ✗ страниц слишком мало ({len(pages)}) — карта маршрутов сломана?")
        sys.exit(1)
    ref_head = ref_foot = None
    violations = 0
    for p in pages:
        t = p.read_text(encoding="utf-8")
        h, f = blocks(HEADER, t), blocks(FOOTER, t)
        if h is None or f is None:
            violations += 1
            print(f"[lint-parity] ✗ {p.relative_to(ROOT)}: нет header/footer")
            continue
        if ref_head is None:
            ref_head, ref_foot = h, f
            continue
        if h != ref_head:
            violations += 1
            print(f"[lint-parity] ✗ header differs: {p.relative_to(ROOT)}")
        if f != ref_foot:
            violations += 1
            print(f"[lint-parity] ✗ footer differs: {p.relative_to(ROOT)}")
    if violations:
        print(f"[lint-parity] ✗ {violations} расхождений в хедере/футере — синхронизировать все 16 страниц")
        sys.exit(1)
    print(f"[lint-parity] ✓ хедер/футер идентичны во всех {len(pages)} страницах")


if __name__ == "__main__":
    main()
