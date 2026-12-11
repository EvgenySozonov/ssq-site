# CHANGELOG — дизайн-система SSQ (AYOCIN)

Semver отслеживает ДИЗАЙН-СИСТЕМУ, не сайт. Правки токенов и класс-слоя = версия;
новые значения без ломки совместимости = minor; изменение смысла/имён токена = major.
Формат: Keep a Changelog.

## [1.0.0] — 2026-12-11 — первый релиз под Design OS

### Добавлено
- Источник истины токенов переехал в DTCG (design-os/tokens/*.json):
  8 примитивов-цветов, 10 semantic-цветов, 3 радиуса, 4 шрифта + weight,
  макет (container/gutter), движение (--dur-micro: 0.12s).
- `--dur-micro` — первый токен, добавленный через пайплайн (раньше был
  неявным fallback `.12s` в app.css); computed styles не изменились.
- tokens.css стал генерируемым артефактом (Style Dictionary 5, W3C DTCG 2025.10).
- Гейты: lint-tokens, lint-visual, lint-parity, lint-adoption (python stdlib).

### Эквивалентность миграции
Сборка значения-в-значение против рукописного tokens.css от 2026-12-10:
изменений значений нет; дельта — только 8 vars примитивов + --dur-micro (см. выше).

[1.0.0]: design-os/governance/CHANGELOG.md
