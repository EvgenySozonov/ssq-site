---
title: "Механика правок длинных кириллических файлов: короткие частичные правки, не перезапись"
author: EvgenySozonov
date: 2026-12-17
branch: worktree-repository-cleanup
cost: { minutes: 77, tokens: 18046036 }
id: l-f63e8533
scope: repo
status: active
replaces: l-982e9546
src: agent
touches:
  - docs/specs/2026-12-16-repository-cleanup-plan.md
  - ".superpowers/sdd/2026-12-16-repository-cleanup-plan/progress.md"
  - www/contacts/index.html
  - design-os/package.json
  - docs/architecture/c4/README.md
  - docs/how-site-works.md
  - docs/adr/ADR-008-quality-gates.md
  - design-os/tokens/config.mjs
  - design-os/governance/GOVERNANCE.md
---

## Decided
Solstice-редизайн 2026-11-17 завершён и снят (тема AYOCIN с 2026-12-01, ADR-005; см. superseding-запись 2026-12-17 о теме). Его скрипты-правки неактуальны. Техническая часть наблюдения остаётся действующей: длинные кириллические HTML/CSS (www/, 300+ строк, minified-инлайны) при правках «целиком» сбоили — рабочая механика: короткие частичные правки (Edit по якорю или python-скрипт с заменами), не полная перезапись файла.

## Tried and ruled out
Дописывать Solstice-скрипты под новую тему — отклонено: контекст темы другой, полезная часть — только механика правок.

## Watch out
В хуке trail старая запись могла всплывать как активная при правках длинных файлов — заменена этой.

## In the code:
www/ (длинные кириллические HTML с minified inline-скриптами; пример — www/contacts/index.html)
