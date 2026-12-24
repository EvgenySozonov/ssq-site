---
title: "Зум фото в «Как идёт работа» вернули: секция держится на приближении кадра"
author: EvgenySozonov
date: 2026-12-24
branch: main
cost: { minutes: 52, tokens: 10721000 }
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
Владелец (2026-12-24) поставил в секцию «Один подрядчик, две инженерии» съёмку своего щита (`IMG_0706.HEIC`, 4032×3024) — Wiren Board 8, реле, дискретные входы на DIN-рейке. Это первый кадр на сайте, снятый на объекте, а не сток и не рендер; стоковый `hero-pendant-lights.jpg` удалён.

## Tried and ruled out
- Оставить только ролл заголовка (решение пакета 2) — отменено владельцем: без приближения карточка теряет «рассмотреть кадр», а ролл читается как случайная анимация текста.
- Возвращать заодно и смену цвета текста — отклонено: владелец просил только зум.
- Кадр 960 px (385 КБ) — отклонено: секция показывает картинку на 664 px, нужен запас на retina; взято 1200 px.
- q65/q75 на 1200 px — отклонено: 435 и 522 КБ, то есть разброс мал, а потери на мелкой текстуре проводов заметнее.
- WebP — не отклонено, а отложено: даст ~200 КБ без правок разметки, если владелец скажет.

## Watch out
Зум обёрнут отдельным медиа-запросом `(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)` — под reduced-motion остаётся только ролл. Не переносите это правило обратно в общий hover-блок: тогда масштаб сработает и при выключенных анимациях. Скрим двухступенчатый, контраст под штрихами 5,9–7,8:1 — зум на него не влияет.

In the code: `www/styles/app.css` — `.pflow-media` (scale(1) + transition), блок `@media (hover:hover) and (pointer:fine)` (ролл), отдельный блок с `prefers-reduced-motion:no-preference` (зум); спека `design-os/product-plan/sections/process-steps/spec.md` — вариант 8d.
Фото детальное (провода, DIN-рейки), поэтому при 1200 px даже q70 даёт 485 КБ — вдвое тяжелее соседних. Не «оптимизируйте» его до 960 из общих соображений: потеряется смысл кадра. Стоковые фото сайта помечены как временные, а это фото — материал владельца, его не заменять.

In the code: `www/images/approach-panel-automation.jpg` (1200×900, q70), `<img>` в `www/index.html` (секция `aria-labelledby="approach"`), исходник `assets/source/IMG_0706.HEIC`, провенанс — `docs/references/landing-images-sources.md`.
