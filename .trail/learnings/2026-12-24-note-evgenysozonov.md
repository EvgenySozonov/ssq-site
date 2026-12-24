---
title: "Зум фото в «Как идёт работа» вернули: секция держится на приближении кадра"
author: EvgenySozonov
date: 2026-12-24
branch: main
cost: { minutes: 25, tokens: 3189328 }
id: l-ac02b6de
scope: repo
status: active
replaces: l-21e8edca
src: agent
touches:
  - docs/references/landing-images-sources.md
  - www/images/approach-smart-home.jpg
  - www/index.html
  - docs/design-system/guidelines.md
  - docs/memory.md
  - docs/reports/2026-12-24-hallmark-remediation-plan.md
  - www/styles/app.css
  - assets/source/README.md
  - design-os/product-plan/sections/process-steps/spec.md
  - design-os/product-plan/preview/process-steps/screenshot-1280-hover.png
---

## Decided
Владелец (2026-12-24, через час после обратного решения) вернул `scale(1.1)` у фото на hover. Итог механики секции: зум фото + ролл заголовка по буквам; смена цвета текста остаётся снятой. Гейт 11 Hallmark («один сигнал на элемент, обратная связь не на изображении») зафиксирован как осознанное исключение, а не как долг.

## Tried and ruled out
- Оставить только ролл заголовка (решение пакета 2) — отменено владельцем: без приближения карточка теряет «рассмотреть кадр», а ролл читается как случайная анимация текста.
- Возвращать заодно и смену цвета текста — отклонено: владелец просил только зум.

## Watch out
Зум обёрнут отдельным медиа-запросом `(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)` — под reduced-motion остаётся только ролл. Не переносите это правило обратно в общий hover-блок: тогда масштаб сработает и при выключенных анимациях. Скрим двухступенчатый, контраст под штрихами 5,9–7,8:1 — зум на него не влияет.

In the code: `www/styles/app.css` — `.pflow-media` (scale(1) + transition), блок `@media (hover:hover) and (pointer:fine)` (ролл), отдельный блок с `prefers-reduced-motion:no-preference` (зум); спека `design-os/product-plan/sections/process-steps/spec.md` — вариант 8d.
