---
paths:
  - "www/styles/**"
  - "www/**"
---

# Стили и токены

- Для существующих страниц `www/` приоритет у скилла [ssq-design-system](../skills/ssq-design-system/SKILL.md); generic frontend-design (Apache 2.0, лицензия подтверждена 2026-12-17) — только для новых интерфейсов вне сайта.
- Вход в дизайн-систему — [docs/common/design-system/index.md](../../docs/common/design-system/index.md).
- Один источник значений: DTCG `design-os/tokens/*.json` → Style Dictionary → сгенерированный [tokens.css](../../www/styles/tokens.css) (руками не править); роли — в [tokens.md](../../docs/common/design-system/tokens.md).
  Хардкод значений в HTML/классах — баг: сначала токен, потом использование.
- Правка класс-слоя — в [app.css](../../www/styles/app.css); правка паттерна — по эталону
  из [patterns.md](../../docs/common/design-system/patterns.md) и во всех вхождениях (grep перед правкой).
