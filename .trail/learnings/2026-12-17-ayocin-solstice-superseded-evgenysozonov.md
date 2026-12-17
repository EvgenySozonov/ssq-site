---
title: "Тема сайта AYOCIN: Solstice-решения по токенам superseded"
author: EvgenySozonov
date: 2026-12-17
branch: worktree-repository-cleanup
cost: { minutes: 95, tokens: 18775269 }
id: l-9adc2d6e
scope: repo
status: active
replaces: l-ba9876bb
src: agent
touches:
  - docs/specs/2026-12-16-repository-cleanup-plan.md
  - ".superpowers/sdd/2026-12-16-repository-cleanup-plan/progress.md"
  - docs/design-system/index.md
  - docs/design-system/tokens.md
  - docs/adr/ADR-005-design-system-ayocin.md
  - design-os/package.json
  - docs/architecture/c4/README.md
  - docs/how-site-works.md
  - docs/adr/ADR-008-quality-gates.md
---

## Decided
С 2026-12-01 действующая тема сайта — AYOCIN (cream/espresso, Manrope 400/500 + Azeret Mono для цифр); Solstice-палитра 2026-11-17 и её AA-адаптации больше не действуют. Канон правил — docs/design-system/index.md, значения — DTCG design-os/tokens/*.json (ADR-005, ADR-006). Единый файл design.md в проекте не создаётся (решение владельца 2026-12-12) — вход в дизайн-систему один: docs/design-system/.

## Tried and ruled out
Править старый Solstice-learning вручную — нельзя: learnings неизменяемы, замена только через superseding-запись.

## Watch out
В старых отчётах/скриншотах цвета Solstice; при сопоставлении с кодом сверять с docs/design-system/tokens.md, не с историческими скринами.

## In the code:
docs/design-system/index.md; docs/design-system/tokens.md; design-os/tokens/*.json; docs/adr/ADR-005-design-system-ayocin.md
