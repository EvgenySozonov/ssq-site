---
phase: 01-dannye-i-karkas-uslug
plan: 08
subsystem: planning (UAT-отчёт фазы)
tags: [gate-suite, screenshots, uat, acceptance, po-smete]
requires:
  - phase: 01-04…01-07 (waves 1–3)
    provides: "ценовая выправка «по смете» 01-04; шаблон FORM_IDENTICAL 9 услуг 01-05; посадочные 01-06; контрольный прогон REQ-growth-extensibility 01-07 + бейзлайн гейтов"
provides:
  - "финальный скрин-набор 14 URL × w1280/w400 (28 png) в screens/01-08/ (D-12)"
  - "полный гейт-суит фазы на финальном дереве — зелёный (Phase gate 01-VALIDATION.md)"
  - "UAT-отчёт фазы: acceptance обеих REQ, human-check для батча end-of-phase UAT (D-04, D-09, D-10)"
affects: [verify-phase (повышение 01-VALIDATION.md после приёмки), Phase 2 (расхождение главной)]
tech-stack:
  added: []
  patterns:
    - "скрины headless Chrome CLI (chrome-headless-shell из кэша ms-playwright, без установки) — прецедент 01-04/01-07"
key-files:
  created:
    - .planning/phases/01-dannye-i-karkas-uslug/screens/01-08/ (28 png)
    - .planning/phases/01-dannye-i-karkas-uslug/01-08-SUMMARY.md
  modified: []
key-decisions:
  - "Скрины headless Chrome CLI (ASM-08-b не задействована): Playwright MCP недоступен в ворктри, установка запрещена (T-01-SC); прецедент 01-04/01-07"
  - "Состав скринов — 14 URL (перечисление read_first/D-03 авторитетно против арифметики «11 страниц» плана): 28 png ≥ 26 (D-12 с избытком — обзорная /services/ включена)"
  - "requirements-completed остаётся пустым: acceptance обеих REQ финализируется только подписью владельца по скринам (PROH-08-a)"
patterns-established:
  - "Файл-нейминг финальных скринов: final__<слаг>__w<ширина>.png (final__home, final__contacts для вне-скоупных URL)"
requirements-completed: []
coverage:
  - id: D1
    description: "Финальный скрин-набор фазы собран: 14 URL (11 страниц скоупа по D-03/перечислению + / и /contacts/) × 2 ширины w1280/w400 в screens/01-08/"
    verification:
      - kind: automated_ui
        ref: "find .planning/phases/01-dannye-i-karkas-uslug/screens/01-08 -name '*.png' | wc -l (ожидали мин. 26, факт 28); file-свёрка габаритов 1280x2600 / 400x3200"
        status: pass
    human_judgment: true
    rationale: "Визуальная приёмка содержимого скринов — владелец по D-10 (автомат проверяет только полноту/габариты); верификация содержимого — human-check сценария (г) отчёта"
  - id: D2
    description: "Полный гейт-суит фазы зелёный на финальном дереве: 5 линтеров Design OS + site-map --check 16 страниц + линкер HREF 0 битых + grep-свёрки цен (0 старых / 9/9 «по смете»)"
    verification:
      - kind: other
        ref: "cd design-os && npm run lint (5/5, exit 0); node .claude/helpers/site-map-build.cjs --check (16 страниц, exit 0); конвейер линкера HREF (0 битых); grep 'от …₽' www/services (0); grep 'по смете' www/services/*/*/index.html (9/9)"
        status: pass
    human_judgment: false
  - id: D3
    description: "UAT-отчёт фазы 01-08-SUMMARY.md: acceptance-строки обеих REQ, исход решения по главной, инвентарь скринов, human-check сценарии D-09"
    verification:
      - kind: other
        ref: "node .claude/helpers/md-link-check.cjs .planning/phases/01-dannye-i-karkas-uslug/01-08-SUMMARY.md (exit 0, BROKEN нет); grep-свёрки обязательных строк отчёта"
        status: pass
    human_judgment: true
    rationale: "Отчёт — вход приёмки владельца; сам факт приёмки по скринам автоматом не доказывается (D-10, nyquist_compliant: false до подписи)"
estimate-recalibration: # sample_count ≥ 3 требование плана
  estimate: {tokens: 32000, tasks: 2, confidence: low}
  sample_waves_1_2:
    - plan: 01-04
      estimate_tokens: 38000
      actual_tokens: 22000
      note: "переоценка; правки однострочные"
    - plan: 01-05
      actual_tokens: "см. 01-05-SUMMARY.md actuals"
    - plan: 01-06
      actual_tokens: "см. 01-06-SUMMARY.md actuals"
    - plan: 01-07
      actual_tokens: "см. 01-07-SUMMARY.md actuals"
  calibration_note: "Фактическая затратность этого плана — в actuals ниже; sample_count перекалибровки = 4 (01-04…01-07) + текущий план"
duration: ~15 мин
completed: 2026-12-21
status: complete
plan_head_before: 27dae9e6bfd8f1cafd8962093642bfa85cbde84f
actuals:
  tokens: 6434    # chars/4 по текстовому диффу (SUMMARY 25737 chars); бинарные png исключены — 28×png не считаются текстом; estimate 32000 — переоценка (доки + скрины CLI, без правок www/)
  tasks: 2
  commits: 3      # c2c4198 (Task 1: screens+SUMMARY), b72154d (Task 2: UAT-разделы), финальный docs-коммит
---

# Phase 01 Plan 08: Финальный гейт-суит + скрин-набор D-12 + UAT-отчёт фазы Summary

Полный гейт-суит фазы (5 линтеров + site-map --check + линкер HREF + grep-свёрки цен) зелёный на финальном дереве; финальный скрин-набор 14 URL × w1280/w400 (28 png) снят и инвентаризован; SUMMARY несёт UAT-отчёт фазы для приёмки владельца.

**Task count:** 2 (оба auto)

## Performance

- **Started:** 2026-12-21T20:52:32Z
- **Completed:** 2026-12-21
- **Tasks:** 2
- **Files modified:** 29 (28 png + SUMMARY)

## Результаты полного гейт-суита (Task 1, построчно)

Дата прогона: 2026-12-21, ворктри плана 01-08, дерево 27dae9e6 (финальное, после merge всех волн).

| # | Гейт | Результат |
|---|---|---|
| 1 | `cd design-os && npm run lint` | 5/5 ЗЕЛЁНЫЕ (exit 0): lint-tokens ✓ «манифест валиден, генерация идемпотентна, прод в синхроне»; lint-visual ✓ «хардкода цветов нет в 16 страницах»; lint-parity ✓ «хедер/футер идентичны во всех 16 страницах»; lint-adoption ✓ «adoption 100%; governance/ADOPTION.md обновлён»; lint-anatomy ✓ «16 страниц соответствуют контракту структуры» |
| 2 | `node .claude/helpers/site-map-build.cjs --check` | `[site-map-build] --check: ок (16 страниц, sitemap актуален)` — exit 0 |
| 3a | линкер HREF (конвейер 01-RESEARCH) | **0** битых внутренних href (acceptance REQ-services-lines-hierarchy) |
| 3b | grep-свёртка цен | `grep -roE 'от [0-9][^<]{0,15}₽' www/services` → **0** вхождений; страницы «по смете» (`www/services/*/*/index.html`) → **9/9** (D-01 соблюдена) |
| 4 | md-link-check по SUMMARY | выполняется после записи отчёта — BROKEN нет (см. Self-Check) |

- Окружение: `design-os/node_modules` и `design-os/build/tokens.css` в ворктри отсутствовали (gitignored) — подняты **копированием** из основного чекаута (Rule 3, прецедент 01-04); установок зависимостей нет (T-01-SC). Трекед [www/styles/tokens.css](../../../www/styles/tokens.css) байт-идентичен HEAD (git diff пуст).
- ADOPTION.md диффом не менялся — generated-шум не возник (git status чист, только screens/ и SUMMARY).

## Инвентарь финального скрин-набора (screens/01-08/)

Съёмка: chrome-headless-shell 1254 из кэша ms-playwright (без установки), локальный сервер `python3 -m http.server 8000` из `www/`, `--hide-scrollbars --virtual-time-budget=4000`; w1280×2600 и w400×3200 (прецедент 01-04). Сервер остановлен после набора.

| # | URL | w1280 | w400 |
|---|---|---|---|
| 1 | `/` (вне скоупа, финал D-12) | final__home__w1280.png | final__home__w400.png |
| 2 | `/contacts/` (вне скоупа, финал D-12) | final__contacts__w1280.png | final__contacts__w400.png |
| 3 | `/services/` (обзорная, D-03) | final__services__w1280.png | final__services__w400.png |
| 4 | `/services/elektromontazh/` | final__elektromontazh__w1280.png | final__elektromontazh__w400.png |
| 5 | `/services/umniy-dom/` | final__umniy-dom__w1280.png | final__umniy-dom__w400.png |
| 6 | `/services/elektromontazh/zamena-provodki/` | final__zamena-provodki__w1280.png | final__zamena-provodki__w400.png |
| 7 | `/services/elektromontazh/razvodka-elektriki/` | final__razvodka-elektriki__w1280.png | final__razvodka-elektriki__w400.png |
| 8 | `/services/elektromontazh/zamena-rozetok-vyklyuchateley/` | final__zamena-rozetok-vyklyuchateley__w1280.png | final__zamena-rozetok-vyklyuchateley__w400.png |
| 9 | `/services/elektromontazh/ustanovka-shchita/` | final__ustanovka-shchita__w1280.png | final__ustanovka-shchita__w400.png |
| 10 | `/services/elektromontazh/podklyuchenie-plit-i-tehniki/` | final__podklyuchenie-plit-i-tehniki__w1280.png | final__podklyuchenie-plit-i-tehniki__w400.png |
| 11 | `/services/umniy-dom/umnoe-rele-osvescheniya/` | final__umnoe-rele-osvescheniya__w1280.png | final__umnoe-rele-osvescheniya__w400.png |
| 12 | `/services/umniy-dom/umnye-rozetki/` | final__umnye-rozetki__w1280.png | final__umnye-rozetki__w400.png |
| 13 | `/services/umniy-dom/umnyy-termostat/` | final__umnyy-termostat__w1280.png | final__umnyy-termostat__w400.png |
| 14 | `/services/umniy-dom/umnyy-dom-pod-klyuch/` | final__umnyy-dom-pod-klyuch__w1280.png | final__umnyy-dom-pod-klyuch__w400.png |

Итого **28 png** (14 × 2). Спот-чек рендера: посадочная elektromontazh — nav-оглавление со всеми пятью «по смете»; /contacts/ — форма, 152-ФЗ-чекбокс, FAQ «Частые вопросы» нативными details; на w400 горизонтального скролла не видно.

## Task Commits

1. **Task 1: Полный гейт-суит + финальный скрин-набор** — `c2c4198` (feat: screens/01-08/ 28 png + SUMMARY с таблицей гейтов и инвентарём)
2. **Task 2: UAT-отчёт фазы** — `b72154d` (docs: acceptance-строки, исход по главной, human-check, nyquist-строка)

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Plan defect] Арифметика скрин-набора: «11 страниц скоупа» против перечисления из 12 URL**
- **Found during:** Task 1
- **Issue:** в D-03 и must_haves плана фигурирует «11 страниц/13 URL/26 png», но перечисление read_first (и D-03) даёт **12** страниц скоупа: 9 услуг + 2 посадочных + обзор `/services/` → 14 URL всего → 28 png
- **Fix:** перечисление принято авторитетным (читаемый список бьётся с D-12 «обзор входит в скоуп»); сняты все 14 URL = 28 png (≥ 26 гейта Task 1) — и «11», и «26» покрыты с избытком
- **Files modified:** screens/01-08/ (только состав, не поведение)
- **Committed in:** коммит Task 1

**2. [Rule 3 - Blocking] design-os/node_modules и build/tokens.css отсутствовали в ворктри**
- **Found during:** Task 1 (первый прогон гейт-суита)
- **Issue:** gitignored-каталоги не переносятся в ворктри; `npm run lint` падал без tokens.css/node_modules
- **Fix:** копирование из основного чекаута (rsync/cp, не symlink); НИКАКИХ установок (T-01-SC)
- **Files modified:** (вне git) design-os/node_modules/, design-os/build/tokens.css
- **Committed in:** n/a (окружение)

**3. [Environment - Assumption A1/ASM-08-b RESEARCH] Playwright MCP недоступен — скрины сняты chrome-headless-shell CLI**
- **Found during:** Task 1
- **Issue:** Playwright MCP из оркестратора не переносится в субагента; установка зависимостей запрещена фазой
- **Fix:** chrome-headless-shell 1254 из кэша ms-playwright (предустановленный бинарник), флаги как в прецеденте 01-04/01-07; визуальный рендер AYOCIN подтверждён спот-чеком двух скринов
- **Committed in:** коммит Task 1

---

**Total deviations:** 3 auto-fixed (1 plan defect, 1 blocking, 1 environment)
**Impact on plan:** состав дублирующих покрытий и окружение, скоуп не расширен.

## Known Stubs

None — план не создаёт компонентов сайта; выход — скрины (полные) и отчёт (полный).

## UAT-отчёт фазы (Task 2, D-04/D-09/D-10/D-11)

### Acceptance-строки REQ

**REQ-services-lines-hierarchy: acceptance закрыта автомат-доказательствами + приёмка владельца по скринам.**

- Автомат-доказательства плана 01-04…01-06: линкер HREF по всему www — 0 битых; якорные свёртки посадочных 5/5 (elektromontazh) и 4/4 (umniy-dom); FORM_IDENTICAL 9/9 услуг против эталона zamena-provodki ([01-05-SUMMARY.md](01-05-SUMMARY.md)); lint-parity зелёный на всех прогонах; `--check` 16 страниц.
- Финальный гейт-суит этого плана на дереве 27dae9e6: lint 5/5, --check 16 страниц, линкер 0 битых, цены 0 старых / 9/9 «по смете» (таблица выше).
- Ручной слой (обязателен, D-10): визуальная приёмка финальных скринов экранов — сценарий (г) human-check ниже; **ожидает приёмки владельца**.

**REQ-growth-extensibility: acceptance закрыта контрольным прогоном операции B скилла ssq-add-service-content.**

- Артефакт: [01-07-control-run-report.md](01-07-control-run-report.md) — демо-направление `demo-napravlenie` + услуга `demo-usluga` созданы в изоляции, в www/ не переносятся, все гейты зелёные, 5 демо-URL отвечали 200.
- Воспроизводимость «без правок каркаса» доказана: правки — копии образцов + регенерация карты; ни один каркасный файл не правлен; в www/ демо-страниц нет (изоляция снята).
- Ручной слой (необходимый ручной слой поверх гейтов, ADR-008): готовность владельца пользоваться runbookом — сценарий (б) human-check ниже; **ожидает приёмки владельца**.

### Исход решения по главной (Open Question 1 → checkpoint 01-04 Task 3)

**Исход: `home-out-of-scope`** (решение владельца, 2026-12-21, зафиксировано в [01-04-SUMMARY.md](01-04-SUMMARY.md)): главная [www/index.html](../../../www/index.html) фазой не трогалась (locked D-03 — скоуп фазы 11 страниц услуг, главная целиком переписывается в Phase 2; правок HTML на главной: **0**).

**Расхождение зафиксировано как вход Phase 2:** блок главной «Ориентиры по ценам» содержит 7 ориентиров старой формы «от …₽», при этом все страницы скоупа после фазы говорят «по смете» (Pitfall 3 [01-RESEARCH.md](01-RESEARCH.md)); Phase 2 устраняет его в контексте нового дизайна главной. Альтернатива `home-fix-now` отклонена владельцем.

### Инвентарь скрин-наборов фазы (screens/)

| План | Каталог | Состав | Роль |
|---|---|---|---|
| 01-04 | [screens/01-04/](screens/01-04/) | 32 png — 8 правленных страниц × до/после × w1280/w400 | ценовая правка (батч 1); **бейзлайн гейтов** — таблица в [01-04-SUMMARY.md](01-04-SUMMARY.md) |
| 01-05 | [screens/01-05/](screens/01-05/) | 18 png — 9 услуг × w1280/w400 (after-шаблонизация) | эталонная форма услуг |
| 01-06 | [screens/01-06/](screens/01-06/) | 6 png — 2 посадочные + обзорная × w1280/w400 | посадочные/обзорная (без правок) |
| 01-07 | [screens/01-07/](screens/01-07/) | 12 png — контрольный прогон 6 до / 6 после | REQ-growth-extensibility |
| 01-08 | [screens/01-08/](screens/01-08/) | 28 png — 14 URL × w1280/w400 (таблица выше) | **финальный набор D-12** — эталон приёмки владельца |

Бейзлайн для визуального сравнения: pre-image в [01-06-SUMMARY.md](01-06-SUMMARY.md) (Task 1 батч 3) и таблица гейтов [01-04-SUMMARY.md](01-04-SUMMARY.md); эталоны образцов — [docs/design-system/patterns.md](../../../docs/design-system/patterns.md).

### human-check — сценарии ручного UAT (D-09)

> **Источник харвеста end-of-phase UAT** (workflow.human_verify_mode=end-of-phase, дефолт #3309). Владелец, ориентировочно 15–20 минут ([Manual-Only Verifications 01-VALIDATION.md](01-VALIDATION.md)); исполнитель посреди плана не останавливался.

**Сценарий (а) — навигация по разделам услуг** (REQ-services-lines-hierarchy; [docs/test-case.md](../../../docs/test-case.md) п.1/2/4)

- **test:** по финальным скринам [screens/01-08/](screens/01-08/) (или на локальном http://localhost:8000) пройти /services/ → обе посадочные → все девять услуг; обратно — возвратные ссылки «Все услуги направления».
- **expected:** иерархия читается: посадочная — nav-оглавление с якорями, все цены «по смете», формы страниц совпадают с эталонами [patterns.md](../../../docs/design-system/patterns.md), скрины w1280/w400 без горизонтального скролла; возвратные ссылки на посадочную работают.
- **why_human:** визуальная сверка формы/тонов и навигационной логики не проверяется автоматами; линкер доказывает существование файлов, но не читаемость иерархии — приёмка владельца обязательна (D-10).

**Сценарий (б) — контрольный прогон REQ-growth-extensibility**

- **test:** открыть [01-07-control-run-report.md](01-07-control-run-report.md) и [screens/01-07/](screens/01-07/) — убедиться в процедуре добавления (операция B) и её гейтах.
- **expected:** отчёт показывает полный прогон операции B с зелёными гейтами; изоляция снята — демо-страниц в www/ нет; процедура понятна для будущего добавления реального направления.
- **why_human:** acceptance «воспроизводима» — субъективная готовность владельца пользоваться runbookом, автоматом не выражается (A3, ASM-07-a).

**Сценарий (в) — форма на /contacts/ (D-09; чек-лист «Форма» [docs/qa.md](../../../docs/qa.md), все 6 пунктов)**

- **test:** на http://localhost:8000/contacts/ пройти 6 пунктов чек-листа qa.md: (1) пустые обязательные поля — подсветка, отправки нет; (2) заполненная форма с чекбоксом — заявка приходит в Telegram; (3) без чекбокса — отправка блокируется; (4) honeypot — заявка не доставляется, ответ маскируется под успех; (5) повторы чаще лимита — отклоняются; (6) недоступный эндпоинт — видны ошибка и телефон; и FAQ-аккордеон — нативные `<details>` открываются без JS и с клавиатуры ([docs/test-case.md](../../../docs/test-case.md) п.5, VERIFIED RESEARCH).
- **expected:** форма валидирует поля, honeypot работает, FAQ details раскрываются руками; после отправки — статус/переход по контракту формы (прод-доставка проверяется при выкате — Phase 4).
- **why_human:** интерактивный сценарий формы руками владельца — ядро ручного UAT (qa.md); honeypot/лимитирование автоматическими линтерами не покрываются.

**Сценарий (г) — визуальная приёмка финальных скринов 11 страниц скоупа против эталонов [patterns.md](../../../docs/design-system/patterns.md) (w1280/w400)**

- **test:** сравнить [screens/01-08/](screens/01-08/) (11 страниц скоупа) с эталонами [patterns.md](../../../docs/design-system/patterns.md) — форма «Навигатор» посадочных, анатомия услуг из 01-05, обзорная card-паттерн.
- **expected:** соответствие формам эталонов; темы AYOCIN (крем-фон, espresso-акценты); на w400 без горизонтального скролла (известное наблюдение обрезки правого края на Capture-скринах — см. Deferred [01-04-SUMMARY.md](01-04-SUMMARY.md), проверяется на живом рендере).
- **why_human:** тон/оформление и «выглядит как задумано» — подписное решение владельца (D-10), не автомат.

> **nyquist_compliant: false до подписи владельца — автоматические гейты не подменяют приёмку** (PROH-08-a, D-10/D-11). Резюме владельца — «приёмка пройдена» либо список замечаний — фиксируется в этом SUMMARY при приёмке; до подписи [01-VALIDATION.md](01-VALIDATION.md) не повышается до `validated`.

## Requirements

- `requirements-completed` остаётся пустым при обоих REQ во фронмэттере плана: acceptance обеих REQ финализируется только подписью владельца по скринам (PROH-08-a) — отметка «complete» преждевременна до приёмки; тот же подход, что в [01-04-SUMMARY.md](01-04-SUMMARY.md) (verb-гейт mark-complete не отметит, пока требование не готово).

## Self-Check: PASSED

Проверка перед финализацией (2026-12-21):

- screens/01-08/ — 28 png на диске ✓ (гейт ≥ 26, D-12)
- 01-08-SUMMARY.md на диске ✓
- Коммиты Task 1/Task 2 в истории ветки: c2c4198 ✓, b72154d ✓
- md-link-check SUMMARY: exit 0, BROKEN нет ✓
- Гейты финального прогона (Task 1): lint 5/5, --check 16 страниц, линкер 0 битых, цены 0/9-on-9 ✓
- STATE.md / ROADMAP.md не изменялись (контракт оркестратора: `git status` — только screens/01-08/ и SUMMARY) ✓
- 01-VALIDATION.md не повышался до validated — nyquist_compliant: false остаётся до подписи владельца ✓
