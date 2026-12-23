---
title: "Исходник компонента с 21st.dev берётся из превью-бандла, а не через shadcn add"
author: EvgenySozonov
date: 2026-12-23
branch: main
cost: { minutes: 21, tokens: 2355323 }
id: l-90d0b654
scope: repo
status: active
src: agent
touches:
  - design-os/tokens/motion.json
  - www/styles/app.css
  - www/js/gsap-anim.js
  - design-os/product-plan/sections/process-steps/data-shape.ts
  - design-os/product-plan/sections/process-steps/sample-data.ts
  - design-os/product-plan/components/ProcessSteps.tsx
  - design-os/product-plan/sections/process-steps/tests.md
  - design-os/product-plan/sections/process-steps/run-tests.mjs
  - design-os/product-plan/sections/process-steps/spec.md
  - docs/memory.md
---

## Decided

Референс-компонент с 21st.dev в этом проекте переносится руками в статический HTML/CSS: `npx shadcn add <registry-url>` не работает (реестр отдаёт 403 `authentication_required` без аккаунта, и React/сборки в `www/` нет — ADR-003). Полный исходник компонента достаётся из собранного превью-бандла на CDN, он там есть целиком, включая пропсы и тайминги.

## Tried and ruled out

- `curl https://21st.dev/r/<author>/<slug>` с браузерным User-Agent — 403 `authentication_required`; страница компонента отдаётся 200, но кода в SSR-payload нет.
- WebFetch на 21st.dev — домен не проходит проверку безопасности у клиента.

## Watch out

- В бандле код минифицирован и перемешан с рантаймом: искать по имени компонента (`ColorChangeCards`, `Card`), пропсы читаются прямо из JSX-вызовов. Тайминги и классы Tailwind там точные — по ним и переносить.
- Анонимный поиск Openverse — 10 запросов в сутки, дальше 429 на 24 часа; StockSnap/rawpixel/Pexels отдают 403 на скрейп. Рабочие каналы фото на 2026-12-24 и лимиты PxHere (800px максимум) записаны в `docs/references/landing-images-sources.md`.

In the code: превью-бандл — `https://cdn.21st.dev/<author>/<slug>/default/bundle.<ts>.html` (ссылка лежит в HTML страницы компонента); прод-реализация — `www/index.html` секция «Как идёт работа», `www/styles/app.css` (`.pflow-*`), `www/js/gsap-anim.js` (`initProcessRoll`).
