---
title: "Перепланированная Phase 1 SSQ: выравнивание 11 страниц услуг по эталону, цены только «по смете», контроль гейты+скрины"
author: EvgenySozonov
date: 2026-12-19
branch: main
cost: { minutes: 10, tokens: 2353216 }
id: l-83eb32db
scope: repo
status: active
src: agent
touches:
  - ".env.example"
  - ".github/copilot-instructions.md"
  - ".github/instructions/mermaid.instructions.md"
  - ".planning/INGEST-CONFLICTS.md"
  - ".planning/PROJECT.md"
  - ".planning/REQUIREMENTS.md"
  - ".planning/ROADMAP.md"
  - ".planning/STATE.md"
  - ".planning/archive/plans/ssq-site-implementation-plan.md"
  - ".planning/codebase/ARCHITECTURE.md"
---

## Decided
Владелец (2026-12-17/19, перепланирование Phase 1 после снятия Astro): в скоуп выравнивания входят 11 страниц (9 услуг + 2 посадочных направления + обзор /services/); структуру приводим к эталону docs/design-system/patterns.md с сохранением содержимого; все цены — только «по смете» (правило честного копирайтинга; неподтверждённое «от 800 ₽» на странице розеток тоже становится «по смете»); контроль результата — 5 гейтов Design OS + ручная приёмка владельца по скриншотам до/после (скрины в отчёт фазы, не живой сайт).

## Tried and ruled out
Подтверждать реальные «от»-цены в этой фазе — отклонено: цифры владельцем не подтверждены.
Оставить цены вне фазы — отклонено: разнобой («по смете» vs «от 800 ₽» vs отсутствие) сам по себе нарушение честного копирайтинга.
Минимальным выравниванием (только связность) — отклонено: страницы услуг после ручного переноса разошлись по структуре.

## Watch out
lint-anatomy порядок секций принуждается только на главных осях главной — выравнивание услуг сверять с patterns.md вручную; 6 из 9 страниц услуг вообще без ценовой отметки (факт на 2026-12-17).

## In the code:
www/services/*/index.html и www/services/index.html — страницы скоупа выравнивания
docs/design-system/patterns.md — эталон формы
docs/adr/ADR-008-quality-gates.md — гейты приёмки
