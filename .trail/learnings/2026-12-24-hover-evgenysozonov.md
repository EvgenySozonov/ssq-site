---
title: "У карточек «Как идёт работа» hover — только ролл заголовка, скрим двухступенчатый под читаемость"
author: EvgenySozonov
date: 2026-12-24
branch: main
cost: { minutes: 15, tokens: 1202464 }
id: l-21e8edca
scope: repo
status: active
replaces: l-d9afbbb7
src: agent
touches:
  - docs/memory.md
  - docs/reports/2026-12-24-hallmark-audit-landing.md
  - docs/reports/2026-12-24-hallmark-remediation-plan.md
  - www/styles/app.css
  - design-os/product-plan/sections/process-steps/spec.md
  - docs/design-system/guidelines.md
  - design-os/product-plan/preview/process-steps/screenshot-1280-hover.png
  - design-os/product-plan/preview/process-steps/index.html
  - design-os/product-plan/preview/process-steps/screenshot-1280.png
  - design-os/product-plan/preview/process-steps/screenshot-400.png
---

## Decided
Владелец (2026-12-24, после аудита Hallmark) пересмотрел прежнее решение: цвет у фото постоянный, на hover уезжает вверх только заголовок по буквам; зум фото и смена цвета текста сняты. Скрим `.pflow-card::after` стал двухступенчатым: снизу плотная зона под текстом, сверху мягкая под номер шага. Замер под штрихами: заголовки 5,9–7,2:1, описания 7,2–7,8:1, номера 3,3–5,9:1 (было 2,3–2,8:1).
Владелец (2026-12-24, пакет 3 плана по аудиту Hallmark): зазоры между секциями главной — лестница 144 / 120 / 160 / 128 / 160, а не одно значение; «Ориентиры по ценам» собраны без карточек (две колонки, hairline сверху, `.price-row`); в секции гарантии вынесена цифра «3 года» классом `.figure-lg` с подписью «гарантия по договору». Правила «секция начинается с h2 или факта-строки» и «пустоту закрывает масса, не абзацы» записаны в guidelines.

## Tried and ruled out
- Оставить зум фото (прежнее решение) — отменено: Hallmark считает масштабирование картинки на hover дефектом, и это был один из трёх эффектов на одном элементе.
- Сплошная эспрессо-плашка под текстом вместо градиента — отклонено владельцем при обсуждении: меняет композицию карточки.
- Слабое усиление скрима «чуть-чуть» — не работает: для 4,5:1 фон под текстом должен иметь относительную яркость ≤0,16, сейчас в худшей точке 0,34.
- Ступень 96px (`.mt-24`) как более контрастная — отклонено: порог «не меньше 120px» между секциями, 96 его нарушает.
- Крупная цифра «от 1 800 ₽» в шапке сметы — отклонено: страница уже обещает «смета до старта», якорная цена тянет внимание к самому дешёвому.
- Полная подпись «с гарантией по договору, с протоколами тестов линий» под цифрой — сокращена до «гарантия по договору», иначе дублировала строку списка почти дословно.

## Watch out
`.pflow-media` теперь без `transform` и без `transition` — не возвращайте зум «для живости»: это снова нарушит «один сигнал». Номера шагов (30px, крупный текст) держат порог 3:1, а не 4,5:1 — не путать при следующем замере.

In the code: `www/styles/app.css` — `.pflow-card::after` (два градиента), `.pflow-media` (без перехода), блок `@media (hover:hover) and (pointer:fine)` (только `.pflow-card:hover .pflow-roll`); спека — `design-os/product-plan/sections/process-steps/spec.md` (вариант 8c); house rule про капс — `docs/design-system/guidelines.md`.
`.card` на главной больше не используется (остался на страницах услуг) — не возвращайте карточные подложки в смету, это ломает рулированный ритм. Отдельная, ещё не решённая проблема: `approach-smart-home.jpg` весит 4,9 МБ при 3584×5376 и уходит в прод как есть.

In the code: `www/index.html` (классы секций, `.figure-lg`, смета без `.card`), `www/styles/app.css` (`.mt-30`, `.mt-40`, `.figure-lg`), `docs/design-system/guidelines.md` (раздел «Секции»).
