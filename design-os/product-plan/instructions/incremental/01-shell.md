# Incremental 01 — shell: токены + каркас (dry-run testimonials)

Базовый шаг перед секциями: окружение и каркас, без секции.

## Что сделать

1. Прочитать указатели дизайн-системы:
   [../../design-system/README.md](../../design-system/README.md) — источник
   токенов и класс-слоя; значения токенов НЕ копировать.
2. Убедиться, что токены собраны: `cd design-os && npm run tokens:build &&
   npm run tokens:deploy` → [www/styles/tokens.css](../../../../www/styles/tokens.css)
   (правка www/ через деплой токенов — штатная команда Design OS).
3. Каркас страницы-владельца секции — по anatomy гейта lint-anatomy
   ([design-os/os.json](../../../os.json)) и эталону главной
   [www/index.html](../../../../www/index.html): shell, band, card, btn,
   small-print — только существующие утилиты app.css.
4. Проверить отсутствие hex в разметке ([.claude/rules/style-tokens.md](../../../../.claude/rules/style-tokens.md)).

## Выход шага

Каркас страницы с токенами и класс-слоем готов к вставке секций; правки прод-верстки
— через контур гейтов qa.md/ADR-008 и приёмку по скриншотам.
