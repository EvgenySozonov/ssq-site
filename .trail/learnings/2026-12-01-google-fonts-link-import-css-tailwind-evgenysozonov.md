---
title: "Google Fonts подключается только link-тегом: @import из CSS Tailwind v4 глотает при сборке"
author: EvgenySozonov
date: 2026-12-01
branch: redesign/solstice
cost: { minutes: 8, tokens: 6516343 }
id: l-940cd0eb
scope: repo
status: active
src: agent
touches:
  - site/src/styles/tokens.css
  - site/src/styles/global.css
  - site/src/layouts/BaseLayout.astro
  - site/src/pages/index.astro
  - site/src/pages/services/index.astro
  - site/src/pages/contacts.astro
  - "site/src/pages/services/[line]/index.astro"
  - "site/src/pages/services/[line]/[service]/index.astro"
  - site/src/pages/portfolio/index.astro
  - site/src/components/ContactForm.astro
---

## Decided
Шрифты (Manrope 400/500 + Azeret Mono) подключаются <link rel="stylesheet" href="fonts.googleapis.com ..."> в head BaseLayout.astro с preconnect; внешние @import в CSS не использовать.

## Tried and ruled out
@import url(fonts.googleapis.com/...) в global.css после @import "tailwindcss" — отклонено фактом: Tailwind v4 поглощает внешние URL-импорты при сборке, в dist/@astro/*.css googleapis не остаётся, прод рендерил system-ui fallback без предупреждений в build.

## Watch out
Проверка подключения: после build grep по dist на googleapis/Manrope пустой = шрифтов нет; в рантайме document.fonts (family + status loaded) — в preview Manrope и Azeret Mono грузятся. document.fonts срзу после goto без document.fonts.ready может отдать пустой список — дождаться ready.

## In the code
site/src/layouts/BaseLayout.astro (head, link + preconnect); site/src/styles/global.css (комментарий над @import tailwindcss).
