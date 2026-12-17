---
paths:
  - "www/cgi-bin/**"
  - "www/contacts/**"
  - "www/index.html"
---

# Контракт формы заявок

- Следуй скиллу [ssq-form-cgi](../skills/ssq-form-cgi/SKILL.md) — он единственный источник контракта формы (поля, валидация, honeypot, rate-limit, доставка Telegram, 400/502); endpoint — `/cgi-bin/contact.py`, телефон из HTML `data-phone`/`data-phone-href`.
- Гейты после правок формы: чек-лист «Форма» из [docs/qa.md](../../docs/qa.md) целиком.
- `.env` не читается из docroot; секреты — вне него ([ssq-deploy-beget](../skills/ssq-deploy-beget/SKILL.md), [ADR-004](../../docs/adr/ADR-004-form-cgi-security.md)).
