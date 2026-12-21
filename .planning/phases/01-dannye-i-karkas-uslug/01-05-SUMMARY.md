---
phase: 01-dannye-i-karkas-uslug
plan: 05
subsystem: ui
tags: [static-html, ayocin, service-template, quality-gates, chrome-headless]

requires:
  - phase: 01
    provides: ценовое состояние скоупа «по смете» (план 01-04, батч 1) и эталон zamena-provodki
provides:
  - построчная сверка формы 9 страниц услуг с эталоном zamena-provodki (9/9 «расхождений нет»)
  - скрины после батча 2 (9 страниц × 2 ширины) в screens/01-05
affects: [01-06, 01-07, 01-08, verify-work, gsd-ship]

tech-stack:
  added: []
  patterns: ["сверка формы однострочных HTML нормализованным diff с substitution (title/h1/lead/canonical/бreadcrumb-href)", "скрины Chrome headless CLI: w1280×800 / w400×950"]

key-files:
  created:
    - .planning/phases/01-dannye-i-karkas-uslug/screens/01-05/
    - .planning/phases/01-dannye-i-karkas-uslug/01-05-SUMMARY.md
  modified: []

key-decisions:
  - "Сверка формы — нормализованный diff страницы против эталона (подстановки title/h1/lead/canonical/breadcrumb-href), а не сверка «по памяти»"
  - "Скрин-окна зафиксированы: w1280×800, w400×950 (у всех 9 страниц один тонкий шаблон, высоты совпадают)"

patterns-established:
  - "Метод трассёра: нормализованный diff однострочного HTML — приёмка формы шаблона без правки содержимого"

requirements-completed:
  - REQ-services-lines-hierarchy #ASM-05-b

coverage:
  - id: D1
    description: "Форма 9 страниц услуг сверена с эталоном zamena-provodki; расхождений нет, содержимое сохранено (h1/lead/слоты цены = pre-image)"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: other
        ref: "нормализованный diff (9 страниц vs эталон) FORM_IDENTICAL + grep-маркеры shell=1/breadcrumb=1/btn-primary=1/hairline=2/slots на каждой из 9"
        status: pass
      - kind: other
        ref: "grep-свёрка: 9/9 файлов «по смете», 0 «от …₽» в www/services; uniq_h1=9"
        status: pass
    human_judgment: false
  - id: D2
    description: "Скрины «после» батча 2 (9 страниц × 2 ширины) сохранены для приёмки владельцем"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: automated_ui
        ref: "screens/01-05/after__<slug>__w1280/w400.png (18 png, Chrome headless CLI)"
        status: pass
    human_judgment: true
    rationale: "Скрины — материал визуальной приёмки владельцем (D-10/D-12); автоматическая оценка визуального качества не заменяет приёмку"

# Metrics
duration: 183min (wall, включая ожидание recovery/фона; активная работа ~15 мин)
completed: 2026-12-21
status: complete

# Actuals (#2632) — estimateTokens scale (chars/4 по текстовому diff; бинарные png исключены)
actuals:
  tokens: 3286
  tasks: 2
  commits: 2
plan_head_before: 22713ba604d64f1d61084f64276955f24dcbb466
plan_head_after: 5ec784ce0cd57a4842dab161ed142f1a50d65d10
---

# Phase 1 Plan 05 Summary

**Сверка формы девяти страниц услуг с эталоном zamena-provodki: расхождений нет ни на одной странице — правки не потребовались (валидный исход батча), содержимое сохранено; скрин-материал 9×2 зафиксирован**

## Performance

- **Started:** 2026-12-21T20:35:20Z (с учётом ожидания recovery worktree ~5 мин до base 22713ba)
- **Completed:** 2026-12-21
- **Tasks:** 2
- **Files modified:** 0 страниц www/ (расхождений не найдено); созданы 18 скринов и SUMMARY

## Pre-image девяти страниц (значения до правок, base 22713ba; ни одно не изменилось)

| # | Слаг | title | h1 | lead | Ценовой слот |
|---|------|-------|----|------|--------------|
| 1 | elektromontazh/zamena-provodki | Замена проводки — Электромонтаж: Умный квадрат | Замена проводки | Замена старой проводки под ключ: демонтаж, монтаж, тест линий и протокол | `<span class="small-print">по смете</span>` |
| 2 | elektromontazh/razvodka-elektriki | Разводка электрики — Электромонтаж: Умный квадрат | Разводка электрики | Скрытая разводка по проекту с фотофиксацией каждого этапа | `<span class="small-print">по смете</span>` |
| 3 | elektromontazh/zamena-rozetok-vyklyuchateley | Замена розеток и выключателей — Электромонтаж: Умный квадрат | Замена розеток и выключателей | Замена и перенос розеток и выключателей по проекту, аккуратная установка | `<span class="small-print">по смете</span>` |
| 4 | elektromontazh/ustanovka-shchita | Сборка и установка электрощита — Электромонтаж: Умный квадрат | Сборка и установка электрощита | Щит под ключ: сборка, ввод, группы защиты, маркировка и протокол тестов | `<span class="small-print">по смете</span>` |
| 5 | elektromontazh/podklyuchenie-plit-i-tehniki | Подключение плиты и техники — Электромонтаж: Умный квадрат | Подключение плиты и техники | Подключение плиты, духовки и стиральной машины с проверкой линий | `<span class="small-print">по смете</span>` |
| 6 | umniy-dom/umnoe-rele-osvescheniya | Умное реле освещения — Умный дом: Умный квадрат | Умное реле освещения | Реле за выключателем: свет в сценариях и с телефона, без замены проводки | `<span class="small-print">по смете</span>` |
| 7 | umniy-dom/umnye-rozetki | Умные розетки — Умный дом: Умный квадрат | Умные розетки | Управляемые розетки для техники в сценарии: чайник-утюг под контролем | `<span class="small-print">по смете</span>` |
| 8 | umniy-dom/umnyy-termostat | Умный термостат — Умный дом: Умный квадрат | Умный термостат | Терморегуляция по зонам с телефона, интеграция со сценариями дома | `<span class="small-print">по смете</span>` |
| 9 | umniy-dom/umnyy-dom-pod-klyuch | Умный дом под ключ — Умный дом: Умный квадрат | Умный дом под ключ | Проект, монтаж и настройка сценариев света, климата и безопасности | `<span class="small-print">по смете</span>` |

## Сверка построчно (маркеры PATTERNS: shell=1, breadcrumb=1, btn-primary=1, hairline=2)

| Страница | Результат сверки | Выправления |
|----------|------------------|-------------|
| zamena-provodki (эталон) | FORM_IDENTICAL (self-сверка тривиальна); маркеры в норме | нет |
| razvodka-elektriki | «расхождений нет»: нормализованный diff против эталона = FORM_IDENTICAL | нет (страница не правилась) |
| zamena-rozetok-vyklyuchateley | «расхождений нет»: FORM_IDENTICAL, все маркеры в норме, back-ссылка elektromontazh = 1 | нет (страница не правилась) |
| ustanovka-shchita | «расхождений нет»: FORM_IDENTICAL, маркеры в норме | нет (страница не правилась) |
| podklyuchenie-plit-i-tehniki | «расхождений нет»: FORM_IDENTICAL, маркеры в норме, href="/contacts/" = 4 | нет (страница не правилась) |
| umnoe-rele-osvescheniya | «расхождений нет»: FORM_IDENTICAL, маркеры в норме, back-ссылка umniy-dom = 1 | нет (страница не правилась) |
| umnye-rozetki | «расхождений нет»: FORM_IDENTICAL, маркеры в норме | нет (страница не правилась) |
| umnyy-termostat | «расхождений нет»: FORM_IDENTICAL, маркеры в норме | нет (страница не правилась) |
| umnyy-dom-pod-klyuch | «расхождений нет»: FORM_IDENTICAL, маркеры в норме | нет (страница не правилась) |

Дополнительные сверки по каждой странице: `по смете` = 1, цен старой формы «от … ₽» = 0, CTA `href="/contacts/"` ≥ 1, breadcrumb-ссылка «Все услуги направления» на свою посадочную = 1.

Секций hero/шаги работ/FAQ на страницах не появлялись (PROH-05-a/ASM-05-a) — эталоном является сам тонкий шаблон zamena-provodki, контента владельца для «богатых» секций нет.

## Task Commits

1. **Task 1: Tracer — сверка razvodka-elektriki + pre-image** - `6b872af` (docs)
2. **Task 2: Сверка остальных восьми страниц + скрины** - `5ec784c` (docs)

## Files Created/Modified
- [screens/01-05/](screens/01-05/) — 18 скринов after (9 страниц × w1280/w400, Chrome headless CLI)
- Этот SUMMARY — pre-image + построчная таблица сверки 9/9

## Decisions Made
- Сверка формы исполнена нормализованным diff (substitution title/description/h1/lead/canonical/breadcrumb-href) вместо чтения «по памяти» — исключает галлюцинативную сверку
- Скрин-окна фиксированы w1280×800 / w400×950 — у всех 9 страниц один тонкий шаблон, высоты контента совпадают

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Восстановлены gitignored generated-артефакты design-os в ворктри**
- **Found during:** Task 1 (прогон гейтов)
- **Issue:** `design-os/node_modules/` и [design-os/build/tokens.css](../../../design-os/build/tokens.css) отсутствовали в ворктри (gitignored, не наследуются при создании worktree) — lint-tokens падал «нет файла design-os/build/tokens.css»
- **Fix:** копирование из основного чекayта (main, `cp -R`); прецедент Phase-примечаний («design-os/node_modules может отсутствовать в ворктри — восстанови копированием с main»)
- **Files modified:** design-os/node_modules/, design-os/build/ (gitignored, вне коммитов)
- **Verification:** lint 5/5 ✓ (lint-tokens: манифест валиден, генерация идемпотентна, прод в синхроне)
- **Committed in:** — (gitignored; не коммитится)

---

**Total deviations:** 1 auto-fixed (blocking)
**Impact on plan:** гейт-прогон разблокирован; никакой контент фазы не затронут.

## Issues Encountered
- Worktree был форкнут от 0beb3d8 (кэш) вместо 22713ba — выполнен протокол recovery (sleep-ожидание, ff выполнен оркестратором), base 22713ba подтверждён до старта работ.

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- Все 9 страниц услуг сверены по форме и в ценовом состоянии «по смете» — планы 01-06…01-08 работают по чистому бейзлайну
- Скрины батча 2 в screens/01-05/ — вход приёмки владельцем (D-10) при verify-work

---
*Phase: 01-dannye-i-karkas-uslug*
*Completed: 2026-12-21*

## Self-Check: PASSED

- SUMMARY.md существует; оба коммита (6b872af, 5ec784c) — предки HEAD; 18 скринов в screens/01-05/; md-link-check exit 0
- Гейты полный прогон после всех правок: lint 5/5, site-map --check «16 страниц», grep 9/9 «по смете», 0 «от … ₽», uniq_h1=9
