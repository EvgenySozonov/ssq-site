---
title: "Карта сайта SSQ-site: .claude/helpers/site-map-build.cjs генерирует из www/; runbook добавления услуг — .claude/skills/ssq-add-service-content"
author: EvgenySozonov
date: 2026-12-19
branch: main
cost: { minutes: 1, tokens: 1004 }
id: l-404a8e7c
scope: repo
status: active
src: agent
touches:
  - www/styles/app.css
  - www/index.html
---

## Decided

Карта URL↔файл SSQ-site генерируется, не пишется руками (2026-12-19, решение владельца): docs/how-site-works.md удалён; карта = скрипт из дерева www/, живёт в README (секция «Карта URL↔файл»), побочный продукт — www/sitemap.xml, гейт --check в qa.md п.6. Runbook добавления направления/услуги — проектный скилл + субагент «функциональный администратор» (решения D-05…D-08 фазы 01). Пробный прогон в worktree прошёл: страница + карточки + карта + sitemap, гейты зелёные.

## In the code:

.claude/helpers/site-map-build.cjs — генератор карты/sitemap (--check = гейт)
.claude/skills/ssq-add-service-content/SKILL.md — runbook добавления услуг
.claude/agents/functional-admin.md — субагент
www/styles/app.css, www/index.html — страницы, правки по образцам внутри sitemap-скрипта не участвуют
