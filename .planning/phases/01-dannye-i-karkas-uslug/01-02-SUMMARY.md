---
phase: 01-dannye-i-karkas-uslug
plan: 02
subsystem: pages-data
tags: [astro-static, services, pricing, getStaticPaths]
requires:
  - phase: 01-01
    provides: контрактный слой lib/data.ts, route-планы, priceLabel
provides:
  - данные услуг: elektromontazh.json (5 услуг), umniy-dom.json (4 услуги), pricing.json (2 группы §4.5 с note «ориентир»)
  - маршруты /services/, /services/[line]/, /services/[line]/[service]/ пререндерены (16 страниц)
  - страницы услуг со ссылками из посадочных; priceLabel — единственное место вывода цены
affects: [Phase 2 премиальная главная, Phase 3 SEO/страницы цен]
actuals:
  tokens: 52000
  tasks: 3
  commits: 1
tech-stack:
  added: []
  patterns: [getStaticPaths one-liner поверх route-плана, InferGetStaticPropsType, секция-заголовок как ссылка]
key-files:
  created: [site/src/data/pricing.json, site/src/pages/services/[line]/[service]/index.astro]
  modified: [site/src/data/services/elektromontazh.json, site/src/data/services/umniy-dom.json, site/src/pages/services/index.astro, site/src/pages/services/[line]/index.astro, site/src/pages/index.astro]
key-decisions:
  - "Контент услуг ЗАМЕНЁН на данные плана 01-02 по явному решению владельца 2026-11-29 (до этого в коде были фактические данные владельца: razvodka/elektroshchit/osveschenie/rezerv-avr, umny-svet 120 000 и др. — затёрты)"
  - "Page-файлы уже существовали в стиле Solstice/AYOCIN (рестайл 2026-11-17), план писался под «Ночную медь»: адаптирован только каркас, визуал сохранён"
  - "Секции услуг на посадочной стали ссылками на [service]-страницы (h2-link) — аналог «карточек-обёрток» плана; навигатор-якоря «Что вы ищете?» сохранён (паттерн GWI досье, эвристика 6)"
  - "props route-плана распаковывается напрямую (Astro.props = props entry wholesale): const line/service = Astro.props"
  - "grep-гейт плана «0 ₽» ложноположителен (субстрат «800 ₽»/«2 000 ₽»): фактический инвариант проверен по «от 0 ₽» — нарушений нет"
requirements-completed: [REQ-services-lines-hierarchy, REQ-growth-extensibility]
duration: 30мин
completed: 2026-11-29
status: complete
---

# Plan 01-02 Summary: Данные услуг + каркас /services/

## Accomplishments
- 5 услуг elektromontazh (razvodka-elektriki, zamena-provodki, zamena-rozetok-vyklyuchateley 800, ustanovka-shchita 12 000, podklyuchenie-plit-i-tehniki 1 500) и 4 услуги umniy-dom (умное реле 2 500, умные розетки 1 800, термостат 3 500, под ключ — по смете); у каждой с priceFrom > 0 — note «ориентир до утверждения прайса владельцем» (D-05).
- pricing.json: группы «Электромонтаж» (3 позиции) и «Умный дом» (2 позиции) с unit и note «ориентир 2026 — до утверждения прайса владельцем». Страницы /pricing/ — Phase 3 (в фазе только данные-контракт).
- Страница услуги [service]/index.astro; обзор/посадочная/услуга пререндерены, ссылочная связность без мёртвых ссылок.
- Локальные дубликаты priceLabel из index.astro и [line]/index.astro удалены (D-06 — один источник).

## Verification highlights
- dist: /services/index.html (обе ссылки посадочных), посадочные, 8 страниц услуг; «по смете» и «от 800» в dist; «от 0 ₽» отсутствует.
- Гейты test/lint/check/build exit 0; 21 vitest-тест.
