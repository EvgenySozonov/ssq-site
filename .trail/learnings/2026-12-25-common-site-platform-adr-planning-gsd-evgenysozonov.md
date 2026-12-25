---
title: "Документация по группам common/site/platform, ADR — отдельной папкой; .planning не трогали из-за GSD"
author: EvgenySozonov
date: 2026-12-25
branch: main
cost: { minutes: 1, tokens: 140448 }
id: l-36bd2241
scope: repo
status: active
replaces: l-c29dcbba
src: agent
touches:
  - docs/adr/README.md
  - www/styles/tokens.css
  - design-os/tokens/config.mjs
---

## Decided
- docs/ разбит на группы: common (продукт, дизайн-система, архитектура C4, memory, QA, безопасность, UX), site (спеки, отчёты, референсы, контент), platform (api/admin/portal/packages). Все ADR вынесены в отдельную папку docs/adr/ с подпапками по продуктам: site/ (ADR-001…013), platform/ (ADR-014+), common/. Нумерация ADR сквозная.
- Два репозитория: SSQ-site (статика) и ssq-platform (операционный контур) — ADR-015; контур — модульный монолит — ADR-014.
- .planning не реструктурирован: GSD-скиллы и gsd-tools жёстко адресуют .planning/{PROJECT,REQUIREMENTS,ROADMAP,STATE}.md, config.json, phases/, codebase/, graphs/. Группировка сделана на уровне репозиториев и docs/.

## Tried and ruled out
- Разложить .planning по common/site/platform — отклонено: ломает все /gsd-* команды, а чинить пути в ~/.claude/skills пришлось бы вне проекта.

## Watch out
- www/styles/tokens.css генерируется из design-os/tokens/config.mjs: путь в шапке правится в конфиге, иначе следующая сборка вернёт старый.
- Ссылки в docs относительные: при переносе папки на уровень глубже ломается всё, что выходило за её пределы. Проверять md-link-check по ВСЕМУ docs.
- Ссылки на ADR после переноса — ../adr/site/ и ../adr/platform/ относительно docs/<группа>/.

In the code: docs/README.md, docs/adr/README.md, docs/common/, docs/site/, docs/platform/, design-os/tokens/config.mjs
