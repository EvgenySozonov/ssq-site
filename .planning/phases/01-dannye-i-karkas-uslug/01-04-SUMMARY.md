---
phase: 01-dannye-i-karkas-uslug
plan: 04
subsystem: www (статический каркас услуг)
tags: [prices, po-smete, honest-copywriting, gate-pipeline, screenshots]
requires: [01-CONTEXT.md D-01/D-04/D-12, 01-RESEARCH.md батч 1, эталон zamena-provodki]
provides:
  - "18 ценовых слотов 8 страниц www/services — только «по смете» (D-01)"
  - "бейзлайн гейтов фазы (5 линтеров, --check 16 страниц, линкер 0 битых) — закрытие Wave 0 демонстрации линкера"
  - "screens/01-04 — скрины до/после каждой правленной страницы (w1280/w400)"
affects: [01-05 (шаблон услуг), 01-06 (посадочные), 01-08 (финал/фазовый отчёт)]
tech-stack:
  added: []
  patterns:
    - "правка только содержимого ценового слота (span.small-print / b), обёртки не трогаются (Pitfall 2)"
key-files:
  created:
    - .planning/phases/01-dannye-i-karkas-uslug/screens/01-04/
    - .planning/phases/01-dannye-i-karkas-uslug/01-04-SUMMARY.md
  modified:
    - www/services/elektromontazh/index.html
    - www/services/elektromontazh/zamena-rozetok-vyklyuchateley/index.html
    - www/services/elektromontazh/ustanovka-shchita/index.html
    - www/services/elektromontazh/podklyuchenie-plit-i-tehniki/index.html
    - www/services/umniy-dom/index.html
    - www/services/umniy-dom/umnoe-rele-osvescheniya/index.html
    - www/services/umniy-dom/umnye-rozetki/index.html
    - www/services/umniy-dom/umnyy-termostat/index.html
key-decisions:
  - "Скриншоты сняты headless Chrome CLI (Playwright MCP недоступен в среде исполнения, установка зависимостей запрещена фазой — T-01-SC); ширины сохранены (w1280/w400), ASM-04-b не задействована"
requirements-completed: []
status: in-progress
---

# Phase 01 Plan 04: Цены скоупа — только «по смете» (батч 1) Summary

Батч 1 RESEARCH: все 18 ценовых слотов 8 страниц www/services приведены к эталонной форме «по смете» (D-01) при сохранении обёрток/классов/якорей; конвейер гейтов и скрин-материал до/после собраны, решение по ценовым ориентирам главной — чекпойнтом владельцу.

**Task count:** 3 (Task 1 tracer, Task 2 auto, Task 3 checkpoint:decision)

## Бейзлайн до правок (фиксация Wave 0 / демонстрация линкера)

Дата прогона: 2026-12-21, ворктри агента плана 01-04, до любых правок страниц.

| Гейт | Результат |
|---|---|
| `cd design-os && npm run lint` | 5/5 зелёные: lint-tokens ✓ «манифест валиден, генерация идемпотентна, прод в синхроне»; lint-visual ✓ «хардкода цветов нет в 16 страницах»; lint-parity ✓ «хедер/футер идентичны во всех 16 страницах»; lint-adoption ✓ «adoption 100% — governance/ADOPTION.md обновлён»; lint-anatomy ✓ «16 страниц соответствуют контракту структуры» |
| `node .claude/helpers/site-map-build.cjs --check` | `[site-map-build] --check: ок (16 страниц, sitemap актуален)` |
| Линкер HREF (конвейер из RESEARCH Code Examples) | 0 битых внутренних href |
| `find www -name index.html` | 16 |
| grep «от …₽» по www/services | 18 вхождений на 8 файлах |
| страницы слота «по смете» (www/services/*/*/index.html) | 3 (razvodka-elektriki, zamena-provodki, umnyy-dom-pod-klyuch) |

Замечания к бейзлайну:
- `design-os/node_modules` отсутствовал в ворктри (gitignored-каталог не переносится) — поднят из основного чекаута реальной копией (без установки зависимостей); `design-os/build/tokens.css` сгенерирован `tokens:build`; трекед [www/styles/tokens.css](../../../www/styles/tokens.css) байт-идентичен HEAD после `tokens:deploy`.
- ADOPTION.md диффом не менялся (дата прогона совпала с предыдущей) — generated-шум не возник.
- Демонстрация линкера на бейзлайне — закрытие Wave 0-пункта [01-VALIDATION.md](01-VALIDATION.md).

## Список замен (18 слотов по страницам)

Заполняется по ходу плана; см. раздел «Список 18 замен по слотам» ниже.

<!-- gsd:summary-in-progress -->
