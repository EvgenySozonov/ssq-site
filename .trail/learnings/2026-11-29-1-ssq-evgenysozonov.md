---
title: "Фаза 1 SSQ закрыта по планам после сверке: контент услуг заменён на данные планов по решению владельца"
author: EvgenySozonov
date: 2026-11-29
branch: redesign/solstice
cost: { minutes: 25, tokens: 4578319 }
id: l-dafef1d2
scope: repo
status: active
src: agent
touches:
  - site/src/lib/data.test.ts
  - site/src/pages/services/index.astro
  - "site/src/pages/services/[line]/index.astro"
  - site/src/pages/index.astro
  - site/src/pages/contacts.astro
  - "site/src/pages/services/[line]/[service]/index.astro"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-01-PLAN.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-02-PLAN.md"
---

## Decided
- Фаза 1 GSD SSQ-site выполнена 2026-11-29 из фактического состояния (не по чек-листам, которые били молча с октя 6): гейт vitest уже стоял, контрактный слой был lines.ts — по выбору владельца переименован в data.ts и дозаполнен до плана.
- Контент услуг владельца (razvodka/elektroshchit/osveschenie/rezerv-avr, umny-svet 120 000) заменён на услуги-план 01-02 (razvodka-elektriki…, ориентиры 800/12 000/1 500/2 500/1 800/3 500) — ЯВНОЕ решение владельца из трёх вариантов.
- Все 4 новых поля site.json — плейсхолдеры (таблица Pattern 5 01-RESEARCH.md); владелец заменит фактами позже.
- Страницы услуг: секции посадочной стали ссылками (h2-link на [service]), навигатор-якоря GWI сохранён; мёртвых ссылок нет.

## Tried and ruled out
- Слепое исполнение чек-листов планов — отклонено сверкой: реальный код ушёл далеко от планов (рестайл Solstice, свой load-слой, другой контент).
- Правки в lines.ts без переименования — отклонено: планы ссылаются на data.ts, дублей не заводим (владелец выбрал переименование).

## Watch out
- props route-плана Astro передаёт в Astro.props КАК ЕСТЬ (не под ключом имени): props: service -> const service = Astro.props, деструктуризация { service } роняет build с «reading title».
- grep-гейт «0 ₽» ложноположителен: «800 ₽» содержит субстрат «0 ₽»; настоящий инвариант — отсутствие «от 0 ₽».
- zod v4: уникальность слага через z.array(x).check(ctx => ctx.issues.push({code:"custom", input, path})) — ctx.addIssue в superRefine тоже работает.
- Кириллические файлы длинными записями через Write сбоят (мусорные поля) — писать python-структурами/heredoc малые дозы (learning 2026-11-17 подтвердился повторным сбоем).
- Human-check фазы висит на владельце (визуальная приёмка + подпись добавляемости): preview http://localhost:4321, шаги в 01-03-SUMMARY.md.
