# External Integrations

> Снапшот карты (2026-12-17); Astro-версия (2026-10-27) — в git-истории файла.

## APIs & External Services

**Telegram Bot API (единственная внешняя интеграция):**
- Назначение: доставка заявок с `/contacts/` в чат компании
- Реализация: [www/cgi-bin/contact.py](../../www/cgi-bin/contact.py) — вызов
  `https://api.telegram.org/bot{token}/sendMessage` через `urllib.request` (stdlib),
  таймаут `SEND_TIMEOUT_S = 5`
- Auth: `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` — env-переменные процесса CGI;
  приоритет env, иначе файл секретов по пути `SSQ_ENV_PATH` (`.env-ssq` на Beget
  вне docroot, rsync не трогает — [skill ssq-form-cgi](../../.claude/skills/ssq-form-cgi/SKILL.md))
- Сценарий: POST `/cgi-bin/contact.py` (JSON) → honeypot → rate-limit (10/IP/час) →
  валидация (name ≤ 100, phone → `7XXXXXXXXXX`, comment ≤ 1000, `agree`) → sendMessage.
  Honeypot заполнен → маскированный 200 `{ok:true}` без доставки; лимит/валидация →
  400 `{ok:false, error}`; отказ доставки → 502 `{ok:false}` ([ADR-004](../../docs/adr/ADR-004-form-cgi-security.md))

Клиент: инлайн-скрипт в [www/contacts/index.html](../../www/contacts/index.html) — `fetch(data-endpoint)`.

## Data Storage

- Баз данных нет; активных data-файлов нет — контакты и endpoint inline в HTML.
- File storage: статика отдаётся Apache Beget из docroot (`www/`); rate-limit счётчики CGI — файлы в `/tmp` (fail-open, решение 2026-10-29).

## Authentication & Identity

- Сайт публичный, без аутентификации; Telegram-бот авторизуется секретом вне docroot.

## Monitoring & Observability

- stderr CGI / логи Apache Beget; специальных логов нет.

## CI/CD & Deployment

- CI нет. Деплой вручную: rsync `www/` по SSH на Beget (гейты/откат/секреты —
  скилл [ssq-deploy-beget](../../.claude/skills/ssq-deploy-beget/SKILL.md),
  [ADR-001](../../docs/adr/ADR-001-beget-hosting-rsync-deploy.md)); rollback обратным rsync
  из `~/releases/backup-<timestamp>/`. Выкатывать сборку не нужно — содержимое `www/` и есть прод.

## Environment Configuration

**Required env vars:**
- `TELEGRAM_BOT_TOKEN` — токен бота
- `TELEGRAM_CHAT_ID` — целевой чат заявок
- `SSQ_ENV_PATH` (опционально) — путь к файлу секретов на сервере
- `SSQ_FORM_ALLOWED_ORIGINS` (опционально) — Origin-гейт: дополнительные разрешённые origin для отладки

**Secrets location:**
- Локально: env-переменные сессии (файлов `.env` в репо нет — только шаблон [`.env.example`](../../.env.example))
- Сервер: `.env-ssq` вне docroot Beget, задаётся один раз вручную
- В публичный шаблон — только имена переменных, не значения ([.env.example](../../.env.example))

## Webhooks & Callbacks

**Incoming:** `POST /cgi-bin/contact.py` ([www/cgi-bin/contact.py](../../www/cgi-bin/contact.py), Apache handler через
[`www/cgi-bin/.htaccess`](../../www/cgi-bin/.htaccess))
**Outgoing:** только Telegram Bot API sendMessage
