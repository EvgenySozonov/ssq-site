---
paths:
  - "www/styles/**"
  - "www/**"
---

# Стили и токены

- Следуй скиллу `ssq-design-system` (вход — [docs/design-system/index.md](../../docs/design-system/index.md)).
- Значения токенов — только в `www/styles/tokens.css`; роли — в
  docs/design-system/tokens.md. Хардкод значений в HTML/классах — баг: сначала
  токен, потом использование.
- Правка класс-слоя — в `www/styles/app.css`; правка паттерна — по эталону
  из docs/design-system/patterns.md и во всех вхождениях (grep перед правкой).
