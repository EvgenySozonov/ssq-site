# Design OS product-plan — указатели дизайн-системы (не копии значений)

Правило ADR-011/ADR-006: значения токенов существуют в одном месте. Этот файл —
только указатели для агента-исполнителя. Значения здесь НЕ дублировать.

## Токены (источник значений)

- DTCG-источник: [design-os/tokens/](../../tokens/) (primitive.color.json,
  semantic.json, typography.json, radius.json, motion.json, layout.json).
- Сборка: `cd design-os && npm run tokens:build && npm run tokens:deploy`
  → деплой в [www/styles/tokens.css](../../../www/styles/tokens.css).
- Правила использования токенов в разметке: [.claude/rules/style-tokens.md](../../../.claude/rules/style-tokens.md).

## Класс-слой (классы, которыми верстаются секции)

- Скомпилированный слой: [www/styles/app.css](../../../www/styles/app.css)
  (Tailwind-подобные утилиты + компонентные классы `shell`, `band`, `band-day`,
  `band-espresso`, `card`, `btn`/`btn-primary`/`btn-secondary`/`btn-light`,
  `price-row`, `field`, `small-print`, `photo-frame`).
- Карта классов и правил: [docs/common/design-system/guidelines.md](../../../docs/common/design-system/guidelines.md).
- Эталоны паттернов (что у какого элемента сверять): [docs/common/design-system/patterns.md](../../../docs/common/design-system/patterns.md).
- Каркас и anatomy страниц: [design-os/os.json](../../os.json) (гейт lint-anatomy).

## Ограничения

- hex-значения в разметке и компонентах запрещены — только CSS-переменные токенов.
- Новых утилит в preview можно добавлять только как dev-шим с пометкой
  «не прод»; прод-вариант — через класс-слой app.css по обычному контуру гейтов.
