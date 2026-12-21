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
  - "Решение владельца (Task 3, 2026-12-21): home-out-of-scope — главная не трогается (locked D-03), расхождение цен главной зафиксировано как вход Phase 2"
requirements-completed: []
plan_head_before: 0beb3d87e4301b3da3cb6b62efbe24387dafe1ab
actuals:
  tokens: 22000    # chars/4 по текстовому диффу плана (88k chars, бинарные png исключены); estimate 38000 — переоценка, правки однострочные
  tasks: 3
  commits: 5       # 2148c0e, 61dcbe0, 4e7c81a + merge 0725b14 (оркестратор) + метадата-коммит Task 3
status: final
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

## Список 18 замен по слотам

Каждая замена — только содержимое слота; классы/обёртки/h1/якоря не тронуты (PROH-04-b, Pitfall 2).

| # | Страница | Слот | Было | Стало |
|---|---|---|---|---|
| 1 | [zamena-rozetok-vyklyuchateley](../../../www/services/elektromontazh/zamena-rozetok-vyklyuchateley/index.html) | header `span.small-print` | от 800 ₽ | по смете |
| 2 | [elektromontazh (посадочная)](../../../www/services/elektromontazh/index.html) | nav `b` (zamena-rozetok) | от 800 ₽ | по смете |
| 3 | elektromontazh | nav `b` (ustanovka-shchita) | от 12 000 ₽ | по смете |
| 4 | elektromontazh | nav `b` (podklyuchenie) | от 1 500 ₽ | по смете |
| 5 | elektromontazh | секция `span.small-print` (zamena-rozetok) | от 800 ₽ | по смете |
| 6 | elektromontazh | секция `span.small-print` (ustanovka-shchita) | от 12 000 ₽ | по смете |
| 7 | elektromontazh | секция `span.small-print` (podklyuchenie) | от 1 500 ₽ | по смете |
| 8 | [umniy-dom (посадочная)](../../../www/services/umniy-dom/index.html) | nav `b` (umnoe-rele) | от 2 500 ₽ | по смете |
| 9 | umniy-dom | nav `b` (umnye-rozetki) | от 1 800 ₽ | по смете |
| 10 | umniy-dom | nav `b` (umnyy-termostat) | от 3 500 ₽ | по смете |
| 11 | umniy-dom | секция `span.small-print` (umnoe-rele) | от 2 500 ₽ | по смете |
| 12 | umniy-dom | секция `span.small-print` (umnye-rozetki) | от 1 800 ₽ | по смете |
| 13 | umniy-dom | секция `span.small-print` (umnyy-termostat) | от 3 500 ₽ | по смете |
| 14 | [ustanovka-shchita](../../../www/services/elektromontazh/ustanovka-shchita/index.html) | header `span.small-print` | от 12 000 ₽ | по смете |
| 15 | [podklyuchenie-plit-i-tehniki](../../../www/services/elektromontazh/podklyuchenie-plit-i-tehniki/index.html) | header `span.small-print` | от 1 500 ₽ | по смете |
| 16 | [umnoe-rele-osvescheniya](../../../www/services/umniy-dom/umnoe-rele-osvescheniya/index.html) | header `span.small-print` | от 2 500 ₽ | по смете |
| 17 | [umnye-rozetki](../../../www/services/umniy-dom/umnye-rozetki/index.html) | header `span.small-print` | от 1 800 ₽ | по смете |
| 18 | [umnyy-termostat](../../../www/services/umniy-dom/umnyy-termostat/index.html) | header `span.small-print` | от 3 500 ₽ | по смете |

Примечание: «от 12 000 ₽» и т.п. содержали неразрывный пробел — правка выполнена perl-патчем по регэкспу ценовой формы (`от [0-9][^<]{0,15}₽`) с сохранением обёрток.

## Результаты Task 2 (гейты после всех замен)

- `grep -roE 'от [0-9][^<]{0,15}₽' www/services` → **0** вхождений (18/18 замен)
- страницы услуг со слотом «по смете»: **9/9**
- b-слоты nav посадочных: per-slug проверка — все 3 целевых слага + целостность прежних (razvodka-elektriki, zamena-provodki, umnyy-dom-pod-klyuch): 1/1; суммарно b-слотов «по смете» 5 (elektromontazh) и 4 (umniy-dom) с учётом прежних
- якоря nav: **5** (elektromontazh) и **4** (umniy-dom) — unchanged (гейт «якорные ссылки nav не пострадали»)
- span-слоты секций посадочных: 5 (3 новых + 2 прежних) и 4 (3 новых + 1 прежняя)
- lint 5/5 зелёные; `--check: ок (16 страниц, sitemap актуален)`; линкер HREF — 0 битых
- скрины: **32 png** (8 страниц × до/после × w1280/w400)

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] design-os/node_modules и build/tokens.css отсутствовали в ворктри**
- **Found during:** Task 1 (первый прогон бейзлайна)
- **Issue:** gitignored-каталоги не переносятся в ворктри; `npm run lint` падал (нет tokens.css), `tokens:build` падал (ERR_MODULE_NOT_FOUND)
- **Fix:** node_modules восстановлен **копированием** из основного чекаута (не symlink — symlink не попадает под gitignore-паттерн `design-os/node_modules/` и мусорит `git status`); `build/tokens.css` сгенерирован `npm run tokens:build` + `tokens:deploy`. НИКАКИХ пакетов не устанавливалось (T-01-SC соблюдён); трекед www/styles/tokens.css после деплоя байт-идентичен HEAD (проверено diff)
- **Files modified:** (вне git) design-os/node_modules, design-os/build/
- **Commit:** n/a (окружение, не репозиторий)

**2. [Environment - Assumption A1 RESEARCH] Playwright MCP недоступен — скрины сняты headless Chrome CLI**
- **Found during:** Task 1
- **Issue:** python-модуль playwright и npm-плейрайт отсутствуют в среде; установка запрещена фазой (T-01-SC, Package Legitimacy N/A)
- **Fix:** Google Chrome 159 `--headless=new --screenshot --window-size` (w1280×2600 и w400×3200, --hide-scrollbars); рендер AYOCIN-токенов подтверждён визуально
- **Files modified:** только screens/01-04/*.png
- **Commit:** 2148c0e, 61dcbe0
- **ASM-04-b не задействована:** скрины сняты автоматически, ручной съём владельца не потребовался

**3. [Rule 1 - Plan defect в expected value гейта Task 2] `«<b>по смете</b>» -eq 3` даёт 5 и 4 по причинам, не связанным с правкой**
- **Found during:** Task 2 (verify)
- **Issue:** проверка плана считает ВСЕ b-слоты «по смете» (ожидание 3 на посадочную), но на бейзлайне 2 b-слота elektromontazh (razvodka, zamena-provodki) и 1 b-слот umniy-dom (umnyy-dom-pod-klyuch) уже были «по смете» — таблица вхождений PATTERNS (4 и 2 суммарно на посадочных) это задокументировала; ожидание 3 не учло прежние
- **Fix:** замены доказаны per-slug-сверкой: все 6 целевых nav-слагов дают ровно 1 `<b>по смете</b>` на слот + 3 прежних b-слота целы; суммарные значения 5/4 сходятся с бейзлайном (4−2+3=5; 2−1+3=4)
- **Files modified:** .planning/phases/01-dannye-i-karkas-uslug/01-04-SUMMARY.md (этот раздел)
- **Commit:** 61dcbe0, текущий docs-коммит

### Process notes (не отклонения-правки)
- Две контрольные точки гейтов Task 2 (после посадочных / после услуг) объединены в один полный прогон после всех 7 правок — правки однотипные (содержимое слота perl-патчем); полный набор будет прогнан ещё раз на финальном прогоне плана.
- Сервер `python3 -m http.server 8000` (из www/) переиспользован Task 2 из Task 1, остановлен после снятия скринов Task 2 (согласуется с «переиспользовать или поднять заново» Task 2).

## Deferred Issues / Наблюдения (out of scope по Scope Boundary)

- На w400 у всех страниц (и до, и после правок — идентично) правый край контента визуально обрезается на Capture-скринах (текст у правого края). Воспроизводится на эталонной zamena-provodki до правок — предположительно артефакт headless-скриншота (window-size 400 без учёта scrollbar/DSF) либо пре-существующий layout-дефект мобильной вёрстки **вне скоупа батча 1** (не тронут правками, оба скрина идентичны по геометрии). К проверке при UAT-приёмке владельца (D-09/D-10, test-case п.2 «400px без h-скролла») — не закрывается этим планом.

## Known Stubs

None — план не создаёт компонентов с незаполненными данными; правки текстовые, в пределах честного копирайтинга D-01.

## Решение владельца (Task 3 — checkpoint:decision RESOLVED)

**Исход: `home-out-of-scope`** (решение владельца, 2026-12-21): главная www/index.html не трогается — locked [D-03](01-CONTEXT.md) (скоуп фазы 11 страниц, главная целиком переписывается в Phase 2).

- Правок HTML в Task 3: **0** — исход зафиксирован только в этом SUMMARY; скрин решённого состояния не снимался (главу не трогали).
- **Расхождение зафиксировано как вход для Phase 2:** блок главной «Ориентиры по ценам» содержит 7 ориентиров старой формы («от …₽»), при этом все 8 страниц скоупа после плана говорят «по смете» (Pitfall 3 [01-RESEARCH.md](01-RESEARCH.md) — расхождение страниц одного сервиса до Phase 2). Phase 2 устраняет его в контексте нового дизайна главной.
- Альтернатива `home-fix-now` (микро-правка главной сверх locked-скоупа) отклонена владельцем.

## Requirements (REQ-services-lines-hierarchy)

- Верб `requirements.ready-ids` по плану: REQ-* — **blocked**; `requirements.mark-complete` отметку не произвёл (верб-гейт: требование по [../../REQUIREMENTS.md](../../REQUIREMENTS.md) не готово к «complete») → строка трейсабилити НЕ менялась, статус остаётся «Superseded implementation, acceptance не закрыта».
- Обоснование: acceptance (ASM-04-a) закрывается автомат-гейтами планов 01-04…01-06; после плана 01-04 цепочка неполна — отметка «complete» была бы преждевременной. Для 01-05/01-06: ценовая форма эталонна, бейзлайн гейтов записан.

## Self-Check: PASSED (spot-check Task 3)

Проверка перед финализацией (2026-12-21):

- Файлы: 01-04-SUMMARY.md, screens/01-04/ (32 png), 8 правленных страниц из files_modified — существуют ✓
- Коммиты Tasks 1-2 в истории ветки: 2148c0e ✓, 61dcbe0 ✓, 4e7c81a ✓
- www/ чист относительно HEAD — правок HTML в Task 3 нет ✓
- Гейты полного прогона Task 2: lint 5/5, --check 16 страниц, линкер 0 битых, счётчик старых цен 0 ✓
- STATE.md / ROADMAP.md не изменялись (контракт оркестратора) ✓

