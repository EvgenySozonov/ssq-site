---
paths:
  - "www/cgi-bin/**"
  - "www/contacts/**"
  - "www/index.html"
---

# Контракт формы заявок

- Следуй скиллу `ssq-form-cgi` — он единственный источник контракта формы
  (поля, валидация, honeypot, rate-limit, доставка Telegram, 400/502).
- Гейты после правок формы: чек-лист «Форма» из docs/qa.md целиком.
- `.env` не читается из docroot; секреты — вне него (см. ssq-deploy-beget).EOF
cat > .claude/rules/deploy-secrets.md <<'EOF'
---
paths:
  - ".env"
  - ".env.example"
  - "www/**"
---

# Деплой и секреты

- Следуй скиллу `ssq-deploy-beget` (выкат, откат, гейты, smoke-тест).
- Жёсткий гейт: `.env` в git не попадает никогда — только `.env.example`.
- Прод-секреты: `/home/<user>/.env-ssq` вне docroot; новые токены — не
  печатать и не коммитить, дать владельцу команду ручной установки.
- Перед выкатом: гейты скилла деплоя по порядку.EOF
echo done