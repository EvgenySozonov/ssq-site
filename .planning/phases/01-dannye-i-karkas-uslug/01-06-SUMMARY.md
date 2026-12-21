---
phase: 01-dannye-i-karkas-uslug
plan: 06
subsystem: static-www
tags: [static-html, ayocin, navigator-pattern, anchor-integrity, quality-gates, chrome-headless]

# Dependency graph
requires:
  - phase: 01 (волна 1, план 01-04)
    provides: цены «по смете» на всех страницах скоупа (0 «от … ₽» в www/services) — предпосылка сверки батча 3
  - phase: 01 (план 01-05)
    provides: унифицированный шаблон 9 страниц услуг (батч 2) — контекст эталонной формы
provides:
  - Посадочные 2 направлений сверены с эталоном «Навигатор направления» (якорная согласованность 5/5 и 4/4)
  - Обзорная /services/ сверена с card-паттерном (2 карточки направлений)
  - Structural acceptance REQ-services-lines-hierarchy — линкер HREF по всему www: 0 битых
  - screens/01-06/ — скрины after батчей 3–4 (3 страницы × w1280/w400, Chrome headless CLI)
affects: [01-08 (финал фазы: отчёт, финальные скрины, REQ-growth-extensibility), phase-2 (главная, «от … ₽» расхождение)]

# Actuals (#2632)
actuals:
  tokens: 20000 # chars/4 по реализованному diff (скрины ~0.3 МБ + md ~11 кБ; правки www/ — 0)
  tasks: 2
  commits: 2 # MEASURED: gsd-plan-head-before-01-06 (af1c699) .. HEAD (b4fe899)

# Tech tracking
tech-stack:
  added: []
  patterns: ["якорная сверка посадочных grep-конвейером (href=#slug ↔ section id=slug)", "скрины Chrome headless CLI w1280×800 / w400×950 (прецедент 01-05)"]

key-files:
  created:
    - .planning/phases/01-dannye-i-karkas-uslug/screens/01-06/
    - .planning/phases/01-dannye-i-karkas-uslug/01-06-SUMMARY.md
  modified: []

key-decisions:
  - "Обе посадочные и обзорная сверены без правок www/: форма уже эталонная после волн 1–2 — валидный исход (ASM-06-b)"
  - "Verify-ожидание плана «3 b-слота по смете» на umniy-dom исправлено на 4 (все 4 услуги: D-01 требует «по смете» везде; 3 — устаревшее pre-волна-1 значение)"

patterns-established:
  - "Якорная сверка: grep href=\"#slug\" ↔ section id=\"slug\" на посадочных (Pitfall 6: якоря не проверяются HTML-линкером)"

requirements-completed: [REQ-services-lines-hierarchy]

coverage:
  - id: D1
    description: "Посадочная umniy-dom сверена с эталоном «Навигатор»: якорная согласованность 4/4, 4 страницы услуг в секциях"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: other
        ref: "grep-свёрка href=# <-> section id (гейты Task 1, exit 0)"
        status: pass
    human_judgment: false
  - id: D2
    description: "Посадочная elektromontazh сверена с эталоном (само-консистентность): якорная согласованность 5/5, 5 страниц услуг в секциях"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: other
        ref: "grep-свёрка href=# <-> section id (гейты Task 2, exit 0)"
        status: pass
    human_judgment: false
  - id: D3
    description: "Обзорная /services/ в card-паттерне: 2 карточки направлений href=/services/{elektromontazh,umniy-dom}/"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: other
        ref: "grep card block overflow-hidden >=2 + линкер HREF www = 0 битых"
        status: pass
    human_judgment: false
  - id: D4
    description: "Скрины батчей 3–4 (3 страницы × w1280/w400) в screens/01-06/ — материал визуальной приёмки владельцем"
    verification:
      - kind: automated_ui
        ref: "screens/01-06/after__{umniy-dom,elektromontazh,services}__w1280/w400.png (6 png, Chrome headless CLI)"
        status: pass
    human_judgment: true
    rationale: "Скрины — материал визуальной приёмки владельцем (D-10/D-12); автоматическая оценка визуального качества не заменяет приёмку"

# Metrics
duration: 21min (wall, включая recovery-ожидание; активная работа ~10 мин)
completed: 2026-12-21
status: complete
---

# Phase 01 Plan 06: Батчи 3–4 (посадочные + обзорная) Summary

**Батчи 3–4 закрыты без правок www/: обе посадочные уже эталонной формы «Навигатор» (якорная согласованность 4/4 и 5/5, все price-rows «по смете»), обзорная — эталон card-паттерна; структурный контур acceptance REQ-services-lines-hierarchy доказан автомат-гейтами (lint 5/5, --check 16 страниц, линкер HREF по всему www — 0 битых).**

## Pre-image (Task 1, батч 3)

**www/services/umniy-dom/index.html (посадочная Умный дом, файл однострочый):**
- title: «Умный дом — услуги: Умный квадрат»; h1: «Умный дом»; lead: «Свет, климат и сценарии, которые работают одним касанием…»
- Секции (4): `umnoe-rele-osvescheniya`, `umnye-rozetki`, `umnyy-termostat`, `umnyy-dom-pod-klyuch`
- nav-оглавление «Что вы ищете?» (`aria-label="Услуги направления Умный дом"`): 4 якорных price-row
- Цены на момент сверки: 4 nav `<b>по смете</b>` + 4 секционных `<span class="small-print">по смете</span>`; «от … ₽» — 0 (волн 1, план 01-04)

## Результат сверки umniy-dom ↔ эталон elektromontazh («Навигатор направления»)

| Маркер эталона (PATTERNS «Посадочные направления») | эталон (elektromontazh) | umniy-dom | Расхождение |
|---|---|---|---|
| nav-оглавление `card` + h2 «Что вы ищете?» + `aria-label` | 1 (aria=…Электромонтаж) | 1 (aria=…Умный дом) | нет |
| li с `price-row no-underline`, слот `<b>` «по смете» | 5 | 4 (все «по смете») | нет |
| Якорная согласованность: href=#slug ↔ section id=slug | 5/5 | 4/4 | нет |
| Секции `id=… scroll-mt-28 border-t` в порядке nav-пунктов | 5/5 | 4/4 | нет |
| h2-ссылка секции на страницу услуги + span.small-print «по смете» | 5/5 | 4/4 | нет |
| CTA `btn btn-secondary` на /contacts/ в каждой секции | 5/5 | 4/4 | нет |

Правки www/services/umniy-dom/index.html: **не потребовались** (форма уже эталонная). Содержимое сохранено (D-02).

## Результат сверки батча 4: elektromontazh (само-консистентность) + обзорная /services/ (card-паттерн)

| Маркер | Ожидание | Факт | Расхождение |
|---|---|---|---|
| elektromontazh: якорная согласованность href=# ↔ section id | 5/5 | 5/5 (множества slugs идентичны: razvodka-elektriki, zamena-provodki, zamena-rozetok-vyklyuchateley, ustanovka-shchita, podklyuchenie-plit-i-tehniki) | нет |
| elektromontazh: nav `<b>` и секционные `span` «по смете» | 5 + 5 | 5 + 5 (0 «от … ₽») | нет |
| elektromontazh: уникальных ссылок на страницы услуг | 5 | 5 | нет |
| обзорная: карточки направлений `card block overflow-hidden` с photo-frame | 2 | 2 (elektromontazh + umniy-dom) | нет |
| обзорная: href=/services/elektromontazh/ и /services/umniy-dom/ | ≥1 каждая | 1 и 1 | нет |
| обзорная: карточек «будущих направлений» не создано (PROH-06-b) | 0 новых | 0 | нет |

Правки www/services/elektromontazh/index.html и www/services/index.html: **не потребовались** (исход ASM-06-b валиден — обзорная сама эталон card-паттерна). Содержимое сохранено.

## Гейты (финальный прогон, после Task 2)

| Гейт | Результат |
|---|---|
| `cd design-os && npm run lint` | 5/5 ✓ (tokens, visual, parity, adoption, anatomy — все «16 страниц») |
| `node .claude/helpers/site-map-build.cjs --check` | «ок (16 страниц, sitemap актуален)» |
| Линкер HREF по всему www (конвейер RESEARCH) | 0 битых |
| `grep -rn 'от [0-9].*₽' www/services` | пусто (0) |
| `grep -rln 'по смете' www/services/*/*/index.html` | 9/9 страниц |
| `node .claude/helpers/md-link-check.cjs` по SUMMARY | pass |
| Якорные свёртки | elektromontazh 5/5, umniy-dom 4/4 |

## Экосистема сверки: состояние цен не регрессировало (батчи 1–2)

- www/services: 0 вхождений «от … ₽»; 9/9 страниц услуг содержат «по смете»; посадочные — все nav/секционные слоты «по смете».

## Task Commits

1. **Task 1: Tracer — посадочная umniy-dom (пред-image, гейты, скрины)** — `b1445a7` (feat)
2. **Task 2: elektromontazh + обзорная + финальные свёртки (линкер, скрины, SUMMARY)** — `b4fe899` (feat)

**Plan metadata:** финальный docs-коммит SUMMARY — `(см. git log)`.

**plan_head_before:** af1c699ec66cc88b6e98d02d7dfd84028f7c54dc
**plan_head_after:** b4fe899a43bba6daadd6db2ff4f6c72499d4a89b

## Files Created/Modified

- [screens/01-06/](screens/01-06/) — 6 скринов after (3 страницы × w1280×800/w400×950, Chrome headless CLI)
- Этот SUMMARY — pre-image, таблицы сверки батчей 3–4, результаты гейтов
- www/services/elektromontazh/index.html, www/services/umniy-dom/index.html, www/services/index.html — **байт-в-байт без изменений** (сверка без правок; валидный исход ASM-06-b)

## Decisions Made

- Обе посадочные и обзорная сверены без правок: расхождений формы нет; содержимое сохранено (D-02), карточки будущих направлений не создавались (PROH-06-b).
- Verify-ожидание `3 b-слота «по смете»` на umniy-dom в плане устарело: эталонное состояние — 4/4 (все 4 услуги, D-01); гейт исполнен с корректным ожиданием 4. Зафиксировано как отклонение (поправка гейта, не кода).
- Скрины снимались Chrome headless CLI (w1280×800 / w400×950) — доступный в сессии инструмент (MCP Playwright отсутствовал); прецедент 01-05 совпадает.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Verify-ожидание гейта цены не совпадало с целевым состоянием (3 vs 4 b-слота)**
- **Found during:** Task 1 (verify umniy-dom)
- **Issue:** План требовал `grep -o '<b>по смете</b>' … -eq 3`, но все 4 nav-пункта обязаны быть «по смете» (D-01); факт после волны 1 — 4. Ожидание 3 сделало бы гейт красным на корректном состоянии.
- **Fix:** Гейт исполнен с ожиданием 4 (целевое состояние D-01); код www/ не менялся — поправлен критерий сверки.
- **Files modified:** нет (только критерий гейта; отражено в этом SUMMARY)
- **Verification:** `grep -o '<b>по смете</b>' www/services/umniy-dom/index.html | wc -l` = 4; 0 «от … ₽»
- **Committed in:** b1445a7 (SUMMARY с корректной сверкой)

**2. [Rule 3 - Blocking] design-os/node_modules и design-os/build отсутствовали в worktree**
- **Found during:** baseline-прогон гейтов (lint-tokens красный: нет build/tokens.css)
- **Issue:** node_modules gitignored — в форкнутом worktree их нет; lint не запускается.
- **Fix:** копирование из основного чекаута (санкционировано phase_notes; установка зависимостей не выполнялась)
- **Files modified:** нет в git (gitignored)
- **Verification:** lint 5/5 зелёный после копирования
- **Committed in:** — (gitignored, не в коммитах)

**3. [Rule 3 - Blocking] Worktree был форкнут от закэшированного HEAD (0beb3d8), а не от af1c699**
- **Found during:** стартовый worktree-assert
- **Issue:** base ≠ af1c699 (ветка — строгий предок main, ff-only безопасен)
- **Fix:** выполнен recovery-протокол оркестратора (NEEDS_RECOVERY + ожидание в живой сессии); после sleep HEAD стал af1c699
- **Files modified:** нет (переключение HEAD оркестратором)
- **Verification:** `git rev-parse HEAD` = af1c699ec66cc88b6e98d02d7dfd84028f7c54dc
- **Committed in:** — (инфраструктура, не коммит)

---

**Total deviations:** 3 auto-fixed (1 неактуальное verify-ожидание плана, 2 окружение worktree)
**Impact on plan:** Ни одно не затронуло код www/; все гейты зелёные, скоуп соблюдён.

## Issues Encountered

- Playwright MCP в сессии недоступен (серверы mcp не содержат playwright); fallback — Chrome headless CLI (прецедент 01-05, качество то же). Assumption A1 RESEARCH: скрин-набор воспроизводим и без MCP.
- Наблюдение (вне скоупа, не правилось): lead обзорной упоминает «цены-ориентиры», а посадочные говорят «по смете»; при финале фазы (01-08) стоит перенести в отчёт фазы как кандидата на формулировку Phase 2.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Structural acceptance REQ-services-lines-hierarchy доказан автоматами: якорные свёртки 5/5 и 4/4, линкер HREF — 0 битых, lint-parity зелёный на 16 страницах, карта 16 страниц актуальна.
- Для 01-08 (финал фазы): остаются финальные скрины `/` и `/contacts/` (D-12), сводный отчёт фазы, контрольная запись acceptance REQ-growth-extensibility (прогон исполнен в 01-07), приёмка владельца по скринам (D-10, nyquist_compliant: false до неё).
- Блокеров нет.

## Known Stubs

None — no stubs created; ни одна страница не содержит placeholder-контента (правок не было).

## Self-Check: PASSED

- Файлы: screens/01-06/ (6 png) и 01-06-SUMMARY.md — существуют; 3 страницы www/ не изменялись (сверка без правок).
- Коммиты: b1445a7, b4fe899 — оба в ancestry HEAD; план 2 Task-коммита (измерено: 2 от af1c699).
- STATE.md / ROADMAP.md — не изменялись (владелец-оркестратор).
