---
title: "Документация разложена по группам common/site/platform, .planning не трогали из-за GSD"
author: EvgenySozonov
date: 2026-12-25
branch: main
cost: { minutes: 13, tokens: 445850 }
id: l-c29dcbba
scope: repo
status: active
src: agent
touches:
  - docs/common/ux-patterns.md
  - README.md
  - CLAUDE.md
  - docs/platform/adr/ADR-014-operational-monolith.md
  - docs/platform/adr/ADR-015-two-repos-three-deploys.md
  - www/styles/tokens.css
  - design-os/tokens/config.mjs
  - docs/common/memory.md
---

## Decided
- docs/ разделён на три группы: common (продукт, дизайн-система, архитектура C4, memory, QA, безопасность, UX), site (ADR-001…013, спеки, отчёты, референсы, контент), platform (ADR-014+, api/admin/portal/packages). Нумерация ADR сквозная по проекту.
- Два репозитория: SSQ-site (статика) и ssq-platform (операционный контур) — ADR-015; контур — модульный монолит — ADR-014.
- .planning решено не реструктурировать: GSD-скиллы и gsd-tools жёстко адресуют .planning/{PROJECT,REQUIREMENTS,ROADMAP,STATE}.md, config.json, phases/, codebase/, graphs/. Группировка сделана на уровне репозиториев и docs/.

## Tried and ruled out
- Разложить .planning по common/site/platform — отклонено: ломает все /gsd-* команды, а чинить пути в ~/.claude/skills пришлось бы вне проекта.

## Watch out
- www/styles/tokens.css генерируется из design-os/tokens/config.mjs: путь в шапке правится в конфиге, иначе следующая сборка вернёт старый.
- Ссылки в docs относительные: при переносе папки на уровень глубже ломается всё, что выходило за её пределы. Проверять md-link-check по ВСЕМУ docs, а не только по правленому файлу.

In the code: docs/README.md, docs/common/, docs/site/, docs/platform/, design-os/tokens/config.mjs
