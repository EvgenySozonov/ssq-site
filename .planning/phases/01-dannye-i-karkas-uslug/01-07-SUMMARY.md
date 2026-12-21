---
phase: 01-dannye-i-karkas-uslug
plan: 07
subsystem: testing
tags: [control-run, skill-runbook, worktree-isolation, static-site, quality-gates]

requires:
  - phase: 01-dannye-i-karkas-uslug (планы 01-01…01-04)
    provides: "скилл ssq-add-service-content + субагент functional-admin; ценовая форма «по смете» в скоупе; работащее дерево www/ с зелёными гейтами"
provides:
  - "Формальная acceptance REQ-growth-extensibility: полный контрольный прогон операции B (+A) скилла ssq-add-service-content в изолированном worktree с зелёными гейтами"
  - "Отчёт контроля прогона по формату скилла: 01-07-control-run-report.md (+ 6 до/6 после скринов в screens/01-07/)"
  - "Уточнённый прецедент изоляции: lint-tokens требует сгенерированных артефактов — копирование (не установка) node_modules + build/tokens.css"
affects: [phase-4-deploy, gsd-verify-work, gsd-audit-uat]

actuals:
  tokens: 5400    # chars/4 по текстовым артефактам (отчёт ~6.8k + SUMMARY ~4.5k + правки демо ~10k в изоляции, не коммитятся); бинарные скрины вне scales
  tasks: 2
  commits: 2

tech-stack:
  added: []   # ничего не установлено: PROH-07-b выдержан (копирование проверенных артефактов — не установка)
  patterns: ["контрольный прогон runbook-скилла в изолированном git-worktree как формальная acceptance", "кэшированный chrome-headless-shell для скринов без Playwright-стека"]

key-files:
  created:
    - .planning/phases/01-dannye-i-karkas-uslug/01-07-control-run-report.md
    - .planning/phases/01-dannye-i-karkas-uslug/screens/01-07/  # 12 PNG (6 до / 6 после)
    - .planning/phases/01-dannye-i-karkas-uslug/01-07-SUMMARY.md
  modified: []

key-decisions:
  - "Изоляция прогона: git worktree от снимка HEAD (22713ba) в .tmp/gsd-demo-worktree; демо-артефакты не коммитятся и не выкатываются (PROH-07-a)"
  - "lint-tokens в изоляции: скопированы существующие проверенные node_modules + build/tokens.css основного дерева — без npm install (PROH-07-b выдержан)"
  - "Скрины сняты кэшированным chrome-headless-shell (предустановленный бинарник) — Playwright-стек не устанавливался"
  - "Карточка направления на обзорной без photo-frame: изображений владельца нет (правило «без фото лучше заглушки»)"

patterns-established:
  - "Формула acceptance процедурных REQ: полный прогон скилла в worktree + отчёт по формату скилла + строка «Ожидает приёмки владельца»"
  - "Приёмка владельца по скриншотам — необоходимый ручной слой поверх гейтов (ADR-008)"

requirements-completed: [REQ-growth-extensibility]

coverage:
  - id: D1
    description: "Контрольный прогон операции B (+A) скилла ssq-add-service-content в изолированном worktree с гейтами 1–4 зелёными и отчётом по формату скилла"
    requirement: REQ-growth-extensibility
    verification:
      - kind: other
        ref: ".planning/phases/01-dannye-i-karkas-uslug/01-07-control-run-report.md — таблица гейтов (5 линтеров exit 0, --check exit 0, линкер HREF 0 битых, qa GET-200x5, md-link-check SKILL.md exit 0)"
        status: pass
      - kind: other
        ref: "изоляция после снятия: git worktree list без .tmp-строки, grep demo-napravlenie www == 0, site-map --check «16 страниц» exit 0"
        status: pass
    human_judgment: false
  - id: D2
    description: "Приёмка владельца демо-скринов по формату скилла («Ожидает приёмки владельца по скриншотам»)"
    requirement: REQ-growth-extensibility
    verification: []
    human_judgment: true
    rationale: "ADR-008: автоматика необходима, не достаточна — визуальная приёмка демо-страниц и подтверждение приёмки за владельцем"

duration: 5min
completed: 2026-12-21
status: complete
---

# Phase 01 Plan 07: Контрольный прогон скилла ssq-add-service-content — Summary

**Формальная acceptance REQ-growth-extensibility: полный прогон операции B (+A) скилла в изолированном worktree — 2 демо-страницы, 2 карточки, карта/sitemap 18 страниц, все гейты зелёные, изоляция снята без утечки.**

## acceptance REQ-growth-extensibility

**REQ-growth-extensibility: acceptance закрыт контрольным прогоном операции B (+A) в изолированном worktree, артефакты — [01-07-control-run-report.md](01-07-control-run-report.md) (+ [screens/01-07/](screens/01-07/)), дата прогона 2026-12-21.**

Acceptance REQUIREMENTS.md: «процедура добавления направления описана в скилле и воспроизводима без правок „каркаса“» — воспроизведена прогоном: посадочная + услуга + 2 карточки + README-карта/sitemap регенерированы по runbook'у скилла ([SKILL.md](../../../.claude/skills/ssq-add-service-content/SKILL.md)), каркасные файлы (линтеры, хелперы, токены, стили) не правлены. Ручной слой приёмки (ADR-008) — строка «Ожидает приёмки владельца по скриншотам» в отчёте; демо-артефакты целенаправленно не переносятся в www/.

## Performance

- **Duration:** 5 min (20:30–20:35 UTC)
- **Started:** 2026-12-21T20:30:12Z
- **Completed:** 2026-12-21T20:34Z
- **Tasks:** 2
- **Files modified:** 3 (отчёт, SUMMARY, 12 скринов)

## Accomplishments

- Полный контрольный прогон операции B «добавить направление» (+ операция A «добавить услугу») по [SKILL.md](../../../.claude/skills/ssq-add-service-content/SKILL.md) в изолированном worktree `.tmp/gsd-demo-worktree` (снимок HEAD 22713ba): демо-страницы `demo-napravlenie` и `demo-napravlenie/demo-usluga`, карточки на обзорной и главной, README-карта + sitemap (18 страниц)
- Гейты скилла 1–4 зелёные в изоляции: 5 линтеров Design OS exit 0, `site-map-build --check` exit 0, линкер HREF — 0 битых ссылок, qa п.1–2 (сервер + GET 200 по 5 демо-URL), md-link-check SKILL.md exit 0 — зафиксировано в [отчёте](01-07-control-run-report.md)
- Изоляция снята чисто (PROH-07-a): worktree удалён, 0 вхождений `demo-napravlenie` в www/, `--check` основного дерева валиден (16 страниц); демо-артефакты не в git-истории и не выкатывались
- 12 скриншотов до/после (1280/400) сохранены в [screens/01-07/](screens/01-07/) — переживают снятие worktree

## Task Commits

1. **Task 1: Tracer — контрольный прогон скилла в изолированном worktree** — `885be65` (docs(01-07): отчёт прогона + 12 скринов)
2. **Task 2: Запись acceptance REQ-growth-extensibility в SUMMARY + сверки D-06/D-08** — `см. коммит настоящего файла` (docs(01-07): SUMMARY)

## Files Created/Modified

- [.planning/phases/01-dannye-i-karkas-uslug/01-07-control-run-report.md](01-07-control-run-report.md) — отчёт по формату скилла: операция, файлы, гейты 1–4, скрины, строка ожидания приёмки
- [.planning/phases/01-dannye-i-karkas-uslug/screens/01-07/](screens/01-07/) — 6 скринов до + 6 после (desktop 1280 / mobile 400)
- [.planning/phases/01-dannye-i-karkas-uslug/01-07-SUMMARY.md](01-07-SUMMARY.md) — настоящая запись acceptance

## Сверки D-06 / D-08

- **D-06:** карта URL↔файл не дублируется в новых доках — `docs/how-site-works.md` отсутствует (test ! -f — ok), карта живёт в [README.md](../../../README.md) (секция `site-map:begin`, есть), регенерируется [.claude/helpers/site-map-build.cjs](../../../.claude/helpers/site-map-build.cjs); вывод `--check` основного дерева после снятия изоляции: «--check: ок (16 страниц, sitemap актуален)», exit 0
- **D-08:** [docs/adr/ADR-003-static-website-no-build.md](../../../docs/adr/ADR-003-static-website-no-build.md) остаётся строкой-указателем на скилл (строка 20), никаких правок ADR этим планом не выполнено — `git diff docs/adr/ADR-003-…` пуст

## Decisions Made

- Коммиты раздены по задачам по-атомарно: Task 1 — отчёт + скрины; Task 2 — SUMMARY (план упоминал совместный коммит шага 10; атомарность по задачам чище)
- lint-tokens (1 из 5 линтеров) требует сгенерированных `design-os/build/tokens.css` и Style-Dictionary — в изоляцию скопированы существующие проверенные артефакты (копирование ≠ установка; PROH-07-b выдержан: ни одной команды установки)

## Deviations from Plan

**1. [Rule 3 - Blocking] lint-tokens в чистом worktree падает без сгенерированных артефактов**
- **Found during:** Task 1 (гейт 1)
- **Issue:** фазовая записка «линдерам node_modules не нужны» выполняется для 4 из 5 линтеров; lint-tokens запускает `npm run tokens:build` и требует существующего `design-os/build/tokens.css` (gitignored)
- **Fix:** копирование существующих проверенных артефактов основного дерева (`design-os/node_modules`, `build/tokens.css`, `theme.css`) в изоляцию — без установки зависимостей
- **Files modified:** только в изоляции (удалены вместе с worktree)
- **Verification:** гейт 1 зелёный: «манифест валиден, генерация идемпотентна, прод в синхроне»
- **Committed in:** n/a (изоляция не коммитится)

## Issues Encountered

- None сверх отклонения выше: Playwright-стек не был установлен в окружении — скрины сняты предустановленным `chrome-headless-shell` (кэш ms-playwright), поведение эквивалентно (headless, 1280/400)

## Known Stubs

None — демо-страницы с пометкой «демо, не для публикации» существуют только внутри контрольного прогона и не попадают ни в www/, ни в git-историю (PROH-07-a закрыт grep-проверкой); публикуемый сайт не содержит заглушек.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Acceptance REQ-growth-extensibility формально закрыта прогоном; остаётся приёмка владельца по скриншотам (строке отчёта) — ручной шаг вне автоматических гейтов
- Phase 4 (деплой) не затронут: выкат не выполнялся (гейт 6 скилла)

---
*Phase: 01-dannye-i-karkas-uslug*
*Completed: 2026-12-21*

## Self-Check: PASSED

- 01-07-control-run-report.md, 01-07-SUMMARY.md, screens/01-07/ (12 PNG) — FOUND
- Commits 885be65 (Task 1), f80df21 (Task 2) — предки HEAD
- Демо-worktree отсутствует в `git worktree list`; .tmp убран
