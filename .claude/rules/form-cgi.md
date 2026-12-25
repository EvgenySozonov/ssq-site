---
paths:
  - "www/api/**"
  - "www/contacts/**"
  - "www/index.html"
---

# Контракт формы заявок

- Следуй скиллу [ssq-form-cgi](../skills/ssq-form-cgi/SKILL.md) — он единственный источник контракта формы (поля, валидация, honeypot, rate-limit, доставка Telegram, 400/502); endpoint — `/api/contact` (функция [api/contact.js](../../www/api/contact.js) → Telegram), телефон из HTML `data-phone`/`data-phone-href`.
- Гейты после правок формы: чек-лист «Форма» из [docs/common/qa.md](../../docs/common/qa.md) целиком.
- Секреты формы — только Environment Variables Vercel (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`); в git их нет ([ADR-013](../../docs/adr/site/ADR-013-form-vercel-function-telegram.md)).
