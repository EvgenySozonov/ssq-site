---
title: "Карта сайта SSQ-site: .claude/helpers/site-map-build.cjs генерирует из www/; runbook добавления услуг — .claude/skills/ssq-add-service-content"
author: EvgenySozonov
date: 2026-12-19
branch: main
cost: { minutes: 40, tokens: 7392607 }
id: l-404a8e7c
scope: repo
status: active
src: agent
touches:
  - www/styles/app.css
  - www/index.html
  - ".planning/PROJECT.md"
  - ".planning/REQUIREMENTS.md"
  - ".planning/ROADMAP.md"
  - ".planning/codebase/ARCHITECTURE.md"
  - ".planning/codebase/CONCERNS.md"
  - ".planning/codebase/STACK.md"
  - ".planning/codebase/STRUCTURE.md"
  - ".planning/onboarding/SUMMARY.md"
---

## Decided
Карта URL↔файл SSQ-site генерируется, не пишется руками (2026-12-19, решение владельца): docs/how-site-works.md удалён; карта = скрипт из дерева www/, живёт в README (секция «Карта URL↔файл»), побочный продукт — www/sitemap.xml, гейт --check в qa.md п.6. Runbook добавления направления/услуги — проектный скилл + субагент «функциональный администратор» (решения D-05…D-08 фазы 01). Пробный прогон в worktree прошёл: страница + карточки + карта + sitemap, гейты зелёные.
Design OS расширен процессом «логика → код» по модели Builder Methods (ADR-011, 2026-12-19, решение владельца): внедрены только их фазы 3–4 (Section Design + Export); их Product Planning НЕ заводится — дубль GSD-discuss (их фаза 1 = наш GSD, фаза 2 = выполненный ADR-005/006). Выход двухрежимный: универсальный пакет MD+TS+React/Tailwind для будущих продуктов с React-каркасом; для статического сайта SSQ (ADR-003/009 не перевёрнуты, хостинг без Node) — агент конвертирует компонент в HTML-эталон под класс-слой app.css. Правило процесса: спека + TS data-shape + sample data существуют ДО компонента; контент только от владельца, нехватка = вопрос, не заглушки. Пакет — dev-слой, в прод не выкатывается, www/ не трогает. Активация — Phase 2 (сухой прогон на тестовой секции testimonials в product-plan/). Отклонено: клон их репо как инструмента (заточен под чистый проект, не знает AYOCIN/GSD); перенос Product Planning (дубль GSD).
Phase 01 SSQ-site закрыта 2026-12-22 (исполнение waves 1–4, UAT 4/4 pass владельца, phase.complete). Исполнители — gsd-executor в harness-worktree (isolation="worktree"); приём и merge-back — по worktree-манифесту через worktree.cleanup-wave. Системное поведение этой среды: harness-ворктри форкнуты от закэшированного session-HEAD (0beb3d8), а не от текущего main — КАЖДЫЙ новый isolation-спавн; рабочий паттерн оркестратора: спавн → агент останавливается на base-mismatch (или ждёт в sleep-протоколе) → git -C <worktree> merge --ff-only main (легально: branch — строгий предок, ноль коммитов агента) → resume агента через SendMessage. Выкладка результатов волны: worktree.record-agent → cleanup-wave; untracked WINDOWS.md executor-ов сальвировать до cleanup (remove из ворктри ломает tracked-состояние после ff — восстановление checkout --).

## In the code:
.claude/helpers/site-map-build.cjs — генератор карты/sitemap (--check = гейт)
.claude/skills/ssq-add-service-content/SKILL.md — runbook добавления услуг
.claude/agents/functional-admin.md — субагент
www/styles/app.css, www/index.html — страницы, правки по образцам внутри sitemap-скрипта не участвуют
docs/adr/ADR-011-design-os-product-plan.md — решение
design-os/product-plan/README.md — структура пакета + маппинг 4 фаз
.claude/skills/ssq-section-spec/SKILL.md — спека секции (логика до кода)
.claude/skills/ssq-design-screen/SKILL.md — React+Tailwind компонент
.claude/skills/ssq-export-product/SKILL.md — пакет + конвертация в HTML
.planning/phases/01-dannye-i-karkas-uslug/01-{04..08}-PLAN|SUMMARY.md — исполненные планы
.planning/phases/01-dannye-i-karkas-uslug/01-VERIFICATION.md — 8/9 must-haves, human-check приёмка владельца
.planning/phases/01-dannye-i-karkas-uslug/01-UAT.md — 4/4 pass 2026-12-22
.planning/WINDOWS.md — cross-wave ledger отклонений исполнителей

## Tried and ruled out
Клонировать buildermethods/design-os (MIT) как отдельный инструмент — отклонено: отдельная кодовая база вне репо, не знает AYOCIN и GSD, export всё равно пришлось бы адаптировать под статику.

## Watch out
TS-типы data-shape — контракты для агентов и sample-data, сайт их не исполняет; не путать с «типизированным сайтом». Конвертация React→HTML ручная; статистику секций собирать до автоматизации.
phase.complete валидирует YAML frontmatter VERIFICATION.md — комментарии (# ...) со значением null и blockquote внутри fm ломают парсер; приемочные отметки — только валидными YAML-значениями после закрывающего ---. cleanup-wave при branch_mismatch на consumed-энтри ложный — ориентируйся по git log/merges.
