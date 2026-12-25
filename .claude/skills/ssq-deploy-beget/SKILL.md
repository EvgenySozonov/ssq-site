---
name: ssq-deploy-beget
description: "Деплой SSQ-site на Beget Shared: rsync www/ по SSH, откат (rollback), CGI-эндпоинт contact.py, секреты (.env/.env-ssq). Использовать при любых задачах деплоя/выката/релиза, вопросах про Beget/CGI/rsync/откат, настройке секретов Telegram-бота и перед обсуждением выката формы — даже если пользователь просто спросил «как выкатить» или «где лежат секреты»."
---

# Деплой SSQ-site на Beget Shared

> ⚠️ **DEPRECATED (2026-12-22)**: ADR-001 Superseded →
> [ADR-012](../../../docs/adr/site/ADR-012-vercel-hosting.md) — хостинг переезжает на Vercel,
> rsync-деплой и CGI-контур закрываются. Актуальный скилл деплоя —
> [ssq-deploy-vercel](../ssq-deploy-vercel/SKILL.md). Оставшееся ниже верно только
> до завершения миграции (Beget обслуживает прод на переходный период).

Источники решений: [ADR-001](../../../docs/adr/site/ADR-001-beget-hosting-rsync-deploy.md) (Beget Shared,
rsync-деплой) и [ADR-003](../../../docs/adr/site/ADR-003-static-website-no-build.md) (снятие Astro,
сайт = статика `www/`).
Карта страниц — README (секция «Карта URL↔файл», генерируется `site-map-build.cjs`); добавление страниц — скилл [ssq-add-service-content](../ssq-add-service-content/SKILL.md).

## Целевая модель

Beget Shared не умеет Node в рантайме → в проде статика + CGI. С 2026-12-09
сайт целиком статический (`www/`, 16 HTML-страниц): сборки нет, `www/` и есть
прод. Node-сервер в прод не вставлять; при задачах, которым нужен Node
(CRM-интеграции сложнее вебхука) — пересмотреть хостинг (VPS).

## Пайплайн выката

`rsync www/` по SSH → корень сайта (включая `cgi-bin/contact.py` и `.htaccess`).
Обязательные исключения — Python bytecode CGI не выкатывается:

```bash
rsync -az --delete --backup --backup-dir="$HOME/releases/backup-$(date +%s)" \
  --exclude='__pycache__/' --exclude='*.pyc' \
  www/ user@server:public_html/
```
CGI для `.py` в панели Beget был включён при первом выкате формы; повторная
настройка не нужна.

## Гейты выката (последовательность)

1. Правленные страницы открываются локально (`cd www && python3 -m http.server 8000`),
   внутренние ссылки живые — чек-лист [docs/common/qa.md](../../../docs/common/qa.md) зелёный.
2. Хедер/футер идентичны во всех правленых страницах.
3. Форма не выкатывается без политики ПДн и реквизитов ИП (152-ФЗ) — правило
   [docs/common/security-checklist.md](../../../docs/common/security-checklist.md); политика на `/legal/privacy/`, форма ссылается, чекбокс обязателен.
4. claude-security:scan перед релизом; CONFIRMED-находки = блокер.

## Секреты

- Никогда не коммитить `.env` — только [.env.example](../../../.env.example). (Правило CLAUDE.md.)
- Прод-секреты — в `/home/<user>/.env-ssq` вне docroot; путь задаёт
  `SSQ_ENV_PATH`; переменные окружения имеют приоритет над файлом.
- rsync секретный файл не трогает — создаётся вручную один раз.
- Если сгенерирован новый токен Telegram-бота: не печатать, не коммитить,
  дать владельцу команду для ручного размещения в `.env-ssq`.

## CGI-эндпоинт `cgi-bin/contact.py`

Эндпоинт — часть `www/` и уходит в деплой вместе с ним
([www/cgi-bin/contact.py](../../../www/cgi-bin/contact.py) + `.htaccess` с
`AddHandler cgi-script .py` + `ExecCGI`). Полный контракт эндпоинта
(валидация, honeypot, rate-limit, доставка в Telegram, 400/502) — в скилле
[ssq-form-cgi](../ssq-form-cgi/SKILL.md).

## Откат (rollback)

- Перед выкатом прежний docroot складывается в `~/releases/backup-<timestamp>/`
  (`rsync --backup --backup-dir`).
- Откат = обратный rsync из backup-каталога.
- Симлинки неприменимы: docroot Beget Shared фиксирован; каталог-симлинк
  сломает путь сайта.

## После выката — smoke-тест из прода

- Тестовая заявка через форму из прода реально доходит до Telegram ([docs/common/test-case.md](../../../docs/common/test-case.md)). Сбой доставки виден сразу:
  эндпоинт отвечает честным `502 {ok:false}`, а не маскирует успех.
- `smart-sq.ru` отвечает 301-редиректом на smart-square.ru.
