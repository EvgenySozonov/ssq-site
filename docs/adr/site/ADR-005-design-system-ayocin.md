# ADR-005: Дизайн-система AYOCIN, канон в docs/design-system

- **Статус**: Accepted
- **Дата**: 2026-12-01 / 2026-12-10 (структура), 2026-12-12 (именование)

## Контекст

Тема менялась трижды: «Ночьная медь» (2026-10-16) → Solstice (2026-11-18,
отозвана) → **AYOCIN Style Reference** (2026-12-01, владелец переписал референс).
Монолит `DESIGN.md` (19 КБ) смешивал референсные метрики и факты сайта —
удалён 2026-12-10 с распределением содержимого.

## Решение

- Тема — **AYOCIN** (cream/espresso, Manrope 400/500 + Azeret Mono для цифр).
  Канон правил — [design-system/guidelines.md](../../common/design-system/guidelines.md)
  (пометки: «Systemia = наш Manrope», wash-цвета — только широкими бандами).
- Токены: с 2026-12-11 источник — DTCG ([ADR-006](ADR-006-design-os.md));
  роли и a11y-адаптации (muted/danger затемнены ради AA) —
  [design-system/tokens.md](../../common/design-system/tokens.md).
- Доки разнесены по слоям без дублей: значения → [`www/styles/tokens.css`](../../../www/styles/tokens.css)
  (генерируемый), роли → tokens.md, правила → guidelines.md, эталоны →
  [design-system/patterns.md](../../common/design-system/patterns.md); единая дверь —
  [design-system/index.md](../../common/design-system/index.md).
- **Единого файла design.md в проекте нет**: имя ассоциировано с удалённым
  монолитом, возвращать = путь к дублям (решение владельца 2026-12-12).

## Последствия

- Человек: Storybook-витрина → guidelines; агент: скилл ssq-design-system +
  design-os/os.json.
- aa-контраст проверяется на уровне semantic-токенов; приёмки ловили: якоря
  без явного цвета получают браузерный синий; wash — не бейджи.
