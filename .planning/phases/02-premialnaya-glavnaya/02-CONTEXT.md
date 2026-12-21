# Phase 2: Премиальная главная - Context

**Gathered:** 2026-12-22
**Status:** Ready for planning

<domain>
## Phase Boundary

Главная продаёт премиальность без скидок: перестройка структуры [www/index.html](../../../www/index.html)
под канон ROADMAP SC-1 ([design-system/patterns.md](../../../docs/design-system/patterns.md) — эталон)
на теме AYOCIN с честным копирайтингом — до правового гейта и выката (Phase 4).

- Состав секций (канон, итог фазы 2): Hero → Услуги → Стандарты (4) → Процесс (4) →
  Цены (2 карточки направлений) → CTA-футер. Секции Работы/Отзывы/FAQ — вне вёрстки
  до появления данных (D-13).
- Ценовой слой: главный CTA «Бесплатный выезд для замера», все цены «по смете» (D-01).
- Вне скоупа: остальные маршруты релиза (Phase 3), правовой гейт и rsync-выкат (Phase 4),
  наполнение Работ/Отзывов/FAQ (вернётся при появлении данных).

</domain>

<decisions>
## Implementation Decisions

### Ценовой слой
- **D-01:** 7 неподтверждённых ориентиров «от … ₽» → «по смете» (закрытие WR-01
  Phase 1; правило честного копирайтинга [memory.md](../../../docs/memory.md)).
- **D-02:** Формат прайс-блока — 2 карточки направлений (текущий паттерн
  `price-row`); цены синхронизированы со страницами услуг (посадочные: nav-`b`
  + span-слоты; карточка главной = `price-row`). Синхронность со страницами
  услуг поддерживается grep-свёркой.

### Структура
- **D-03:** Порядок секций — канон ROADMAP SC-1 с итоговой фазовой структурой.
- **D-04:** Работы/Отзывы/FAQ — секции скрыты (не верстаются) при пустых коллекциях;
  места в каноне ROADMAP/этой структуре фиксируются записью, в HTML главной их нет
  (минимум мёртвого кода).
- **D-05:** Стандарты работы = 4 проверяемых обязательства (фикс-смета, гарантия
  3 года, фотофиксация, документы/протоколы тестов); из текущих 5 исключается
  «Обучение сценариям» (не отдельное проверяемое обязательство).
- **D-06:** Процесс = текущие 4 шага (Заявка → Смета и договор → Монтаж → Сдача),
  тексты сохраняются.
- **D-07:** Секция Услуги = переиспользование текущей «Один подрядчик, две инженерии»
  (переименование заголовка под канон, вёрстка сохраняется).

### Контент
- **D-08:** Hero сохраняется целиком (h1/lead/CTA/фото hero-living-room.jpg);
  правки — только выравнивание структуры по patterns.md.
- **D-09:** Весь визуал главной сохраняется (hero-living-room, hero-pendant-lights,
  direction-umniy-dom).
- **D-10:** Все тексты главной сохраняются as-is; правятся только структура секций
  и ценовой слой (правило сохранения содержимого Phase 1 D-02).
- **D-11:** CTA-первый экран — «Бесплатный выезд для замера» (ROADMAP SC-3 подтверждает
  текущий CTA).
- **D-11a:** Мелкий попутный fix — экранирование `&` в Google Fonts URL (IN-01
  review Phase 1): в скоупе Phase 2 (правится главная).

### Приёмка
- **D-12:** Контроль — автоматические гейты (5 линтеров Design OS + site-map --check +
  линкер + grep-свёрки цен: 0 «от … ₽» на главной) + ручная приёмка владельца по
  скриншотам до/после (desktop + ~400px) — скрины собираются в фазовый отчёт.
- **D-13:** Приёмка «Работы/Отзывы/FAQ вне вёрстки» — grep-свёрка отсутствия
  заглушек (0 вхождений «Скоро», empty-state каркасов в www/index.html).

**Claude's Discretion:**
- Порядок перестройки секций и разбиение на планы (tracer-first по канону).
- Переименование заголовков под канон («Стандарты работы», «Процесс», «Услуги»).
- Точная вёрстка ценового блока в рамках паттерна 2 карточек направлений.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Каркас и решения
- [docs/design-system/patterns.md](../../../docs/design-system/patterns.md) — эталон секций (canonical)
- [.planning/ROADMAP.md](../../ROADMAP.md) — Phase 2 SC-1…4 (канон структуры, «Работы/Отзывы скрыты»)
- [01-CONTEXT.md](../01-dannye-i-karkas-uslug/01-CONTEXT.md) — контекст Phase 1 (правило цен, содержимого)
- [ADR-003](../../../docs/adr/ADR-003-static-website-no-build.md) — статический каркас
- [ADR-005](../../../docs/adr/ADR-005-design-system-ayocin.md) — тема AYOCIN
- [ADR-006](../../../docs/adr/ADR-006-design-os.md) — токены + 5 линтеров
- [ADR-008](../../../docs/adr/ADR-008-quality-gates.md) — гейты + ручной слой приёмки
- [docs/memory.md](../../../docs/memory.md) — честный копирайтинг (средний уровень достоверности)
- [.planning/WINDOWS.md](../../WINDOWS.md) — cross-wave ledger (WR-01, deferred наблюдения)
- [.planning/REQUIREMENTS.md](../../REQUIREMENTS.md) — REQ-premium-positioning scope

### Инфраструктура проверки
- [docs/qa.md](../../../docs/qa.md) — чеклисты приёмки
- [docs/test-case.md](../../../docs/test-case.md) — сценарии «что увидеть глазами»
- [01-VALIDATION.md](../01-dannye-i-karkas-uslug/01-VALIDATION.md) — Validation Architecture фазы 1
- [ssq-usability-heuristics](../../../.claude/skills/ssq-usability-heuristics/SKILL.md) — юзабилити-эвристики для страницы
</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- Живая главная [www/index.html](../../../www/index.html) — все секции канона уже в вёрстке; правки структурные + ценовой слой
- Эталон посадочной [www/services/elektromontazh/index.html](../../../www/services/elektromontazh/index.html) — паттерн nav-<b>+span цен (Phase 1)
- 5 линтеров Design OS + site-map-build — автоматический контроль
- Design OS «логика → код» скиллы (ssq-section-spec / ssq-design-screen) — для секций, если вёрстка новая потребуется
- Точные grep-формы Phase 1 (RESEARCH) — свёрки цен (`grep -rnoE 'от [0-9][^<]{0,15}₽' www/index.html` → 0)

### Established Patterns
- Хедер/футер идентичны всем страницам (lint-parity)
- Токены через [www/styles/tokens.css](../../../www/styles/tokens.css) (генерируемый; руками не править)
- Скрин-конвейер Chrome headless CLI (прецедент Phase 1, Playwright MCP недоступен)

### Integration Points
- CTA-первый экран и CTA-футер сохраняются; ссылки на `/services/`, `/contacts/` не меняются
- README карта URL↔файл не меняется (главная остаётся [www/index.html](../../../www/index.html))
</code_context>

<specifics>
## Specific Ideas

- Канон ROADMAP SC-1 — эталон структуры; секции переименовываются под канон без переписывания контента.
- Правило честного копирайтинга — единственный ценовой формат «по смете» до подтверждённых цифр.
- Скрин-конвейер фазы — Chrome headless CLI (прецедент Phase 1); Playwright MCP недоступен в субагентах.

</specifics>

<deferred>
## Deferred Ideas

- Наполнение FAQ (вопросы от владельца) — вернётся к приёму FAQ контента, вне Phase 2.
- Наполнение Работ/Отзывов — при появлении кейсов/отзывов.
</deferred>

---

*Phase: 02-Премиальная главная*
*Context gathered: 2026-12-22*
