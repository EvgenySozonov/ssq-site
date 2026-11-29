---
phase: 01-dannye-i-karkas-uslug
plan: 01
subsystem: data-layer
tags: [vitest, zod, contracts, routes, pricing]
requires:
  - phase: setup (каркас 2026-10-18)
    provides: Astro-каркас site/, пакетный гейт npm
provides:
  - гейт npm test (vitest run, 21 тест, один проход без watch)
  - контрактный слой site/src/lib/data.ts: lineSchema/serviceSchema/linesSchema/servicesSchema/pricingItemSchema/pricingSchema/siteSchema + z.infer-типы
  - priceLabel/NO_PRICE (D-06/D-07), byOrderAsc, RouteEntry, buildLineRoutePlan/buildServiceRoutePlan
  - load-слой getLines/getServices/getLineRoutePlan/getServiceRoutePlan (import.meta.glob, fail-fast parse)
  - requireLineSlugs — защита обязательных направлений
affects: [Phase 2 премиальная главная, Phase 3 SEO, все страницы, потребляющие данные услуг]
actuals:
  tokens: 38000
  tasks: 2
  commits: 1
tech-stack:
  added: [vitest ^5.1.0 (devDependencies), zod pin ^4.6.7 (dependencies)]
  patterns: [zod fail-fast при сборке, superRefine-уникальность слага, route-планы как чистые функции]
key-files:
  created: []
  modified: [site/src/lib/data.ts (переименован из lines.ts), site/src/lib/data.test.ts, site/vitest.config.ts (уже был)]
key-decisions:
  - "Переименование lines.ts -> data.ts — по решению владельца 2026-11-29 (соответствие планам, без дублей)"
  - "vitest установлен ранее (сессия 2026-11-17) как vitest ^5.1.0 вместо планового 5.0.5: формальный SUS-checkpoint Task 1 не проводился — установка прошла мимо гейта плана; на 2026-11-29 vitest 5.1.0 — стабильная линейка, security-advisories нет"
  - "getServices(неизвестный slug) возвращает [] вместо throw (по плану 01-02, пустые состояния не роняют сборку); защита обязательных направлений остаётся в requireLineSlugs"
  - "уникальность слага — в схеме (superRefine+Set), не только тестом: невалидные ручные правки роняют build"
patterns-established:
  - "Тест добавляемости на трёх уровнях: чистые функции (fixture), живые данные ([] для отсутствующего файла), e2e-сборка (см. 01-03-SUMMARY)"
requirements-completed: [REQ-services-lines-hierarchy, REQ-growth-extensibility]
duration: 30мин
completed: 2026-11-29
status: complete
---

# Plan 01-01 Summary: Гейт vitest + контрактный слой lib/data.ts

## Accomplishments
- **Гейт `npm test`** зелёный, один проход (`vitest run`), 21 тест в одном сюите.
- **Контрактный слой** `site/src/lib/data.ts`: схемы §4.1 (line), §4.2 (service + note), §4.5 (pricing), §4.6 (site, 8 полей), все типы через `z.infer`; уникальность слага — в схемах linesSchema/servicesSchema (superRefine+Set, zod v4 API `.check`).
- **Единый формат цены** `priceLabel` (D-06/D-07): undefined/0 -> «по смете», иначе «от N ₽» через toLocaleString("ru-RU") — разделитель тысяч NBSP U+00A0 проверен тестом escape-последовательностью.
- **Route-планы** `buildLineRoutePlan`/`buildServiceRoutePlan` — чистые функции, params только строки; Map без записи -> пустой список. Тест добавляемости (фикстура третьего направления) зелёный.
- **Load-слой**: glob services/*.json с фильтром служебного lines.json; getServices(«solnechnye-paneli») = [].

## Deviations
- План предписывал создание data.ts с нуля; фактически файл вырос переименованием рабочей lines.ts (сессии 2026-11-17/18) с расширением. Владелец одобрил переименование 2026-11-29.
- vitest 5.1.0 vs плановый 5.0.5 — см. key-decisions.
- Статический импорт lines.json заменён glob-чтением (план 01-02 требовал статический импорт только lines: отклонение в пользу одного источника — glob; тесты покрывают уникальность и обязательные slugs)
