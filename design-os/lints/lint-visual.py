#!/usr/bin/env python3
"""lint-visual: в живых страницах www/ запрещён хардкод цветов.

Ищем hex/rgb()/hsl() в style-атрибутах и inline <style> блоках *.html.
Значения должны идти токенами (www/styles/tokens.css); класс-слой — app.css.
Самопроверка: `python3 lint-visual.py --selftest` — прогон на заведомо грязной
фикстуре lints/fixtures/, тест зелёный, только если линтер ЛОВИТ грязь.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
WWW = ROOT / "www"
FIXTURES = Path(__file__).resolve().parent / "fixtures"

COLOR_PATTERNS = [
    re.compile(r"#[0-9a-fA-F]{3,8}\b"),
    re.compile(r"\brgba?\("),
    re.compile(r"\bhsla?\("),
]
STYLE_ATTR = re.compile(r'\bstyle\s*=\s*"([^"]*)"', re.I)
STYLE_TAG = re.compile(r"<style\b[^>]*>(.*?)</style>", re.S | re.I)

# Осознанные исключений нет: если появилась необходимость — это баг системы
# (завести токен), а не allowlist. Исключением не размазывать.


def scan(html_text):
    hits = []
    for m in STYLE_ATTR.finditer(html_text):
        for pat in COLOR_PATTERNS:
            if pat.search(m.group(1)):
                hits.append(("style-атрибут", m.group(0)))
    for m in STYLE_TAG.finditer(html_text):
        for pat in COLOR_PATTERNS:
            if pat.search(m.group(1)):
                hits.append(("<style>-блок", pat.search(m.group(1)).group(0)))
    return hits


def main():
    if "--selftest" in sys.argv:
        dirty = (FIXTURES / "hardcoded.html").read_text(encoding="utf-8")
        hits = scan(dirty)
        if not hits:
            print("[lint-visual] ✗ самопроверка провалена: фиксртура не поймана")
            sys.exit(1)
        print(f"[lint-visual] ✓ самопроверка: фиксртура поймана ({len(hits)} хит(s))")
        return

    violations = 0
    for html in sorted(WWW.rglob("index.html")):
        hits = scan(html.read_text(encoding="utf-8"))
        for kind, sample in hits:
            violations += 1
            print(f"[lint-visual] ✗ {html.relative_to(ROOT)}: {kind}: {sample}")
    if violations:
        print(
            f"[lint-visual] ✗ {violations} хардкод(ов) в www/ — "
            "заведи токен в design-os/tokens/ или класс в app.css"
        )
        sys.exit(1)
    total = len(list(WWW.rglob("index.html")))
    print(f"[lint-visual] ✓ хардкода цветов нет в {total} страницах")


if __name__ == "__main__":
    main()
