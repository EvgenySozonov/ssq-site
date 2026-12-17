# Как устроен сайт: статический HTML, без сборки

С 2026-12-09 сайт — **чистые HTML-страницы в `www/`**, без Astro, без сборки, без Node.
Правка страницы = правка `.html`-файла. CGI-эндпоинт формы не зависит от фреймворка
и работает как раньше.

Прошлый каркас (Astro, `site/`) удалён; архитектурные решения — [adr/](adr/)
(ADR-001…010), лог не-архитектурных решений — [memory.md](memory.md); исторические
доки — [ARCHITECTURE.md](../.planning/codebase/ARCHITECTURE.md)
(частично устарели, см. шапку).

## Карта: URL ↔ файл в www/

| URL | Файл |
|---|---|
| `/` | [www/index.html](../www/index.html) |
| `/services/` | [www/services/index.html](../www/services/index.html) |
| `/services/elektromontazh/` | [www/services/elektromontazh/index.html](../www/services/elektromontazh/index.html) |
| `/services/elektromontazh/<услуга>/` | 5 страниц: щит, разводка, розетки/выключатели, замена проводки, подключение плит/техники |
| `/services/umniy-dom/` | [www/services/umniy-dom/index.html](../www/services/umniy-dom/index.html) |
| `/services/umniy-dom/<услуга>/` | 4 страницы: умный дом под ключ, умные розетки, реле освещения, термостат |
| `/contacts/` | [www/contacts/index.html](../www/contacts/index.html) |
| `/legal/privacy/` | [www/legal/privacy/index.html](../www/legal/privacy/index.html) |
| `/portfolio/` | [www/portfolio/index.html](../www/portfolio/index.html) — вне навигации, noindex (решение 2026-11-17) |
| 404 | **отсутствует** — долг каркаса, см. [qa.md](qa.md) |

Общий хедер/футер **скопирован в каждую страницу** — правка меню = правка всех
16 файлов. Проверка целостности после правок хедера/футера:
`grep -rc "href=\"/services/elektromontazh/" www --include=index.html`

Контактные данные (телефон, endpoint, telegram) — внутри HTML страниц; держать
синхронно на всех.

## Эталоны паттернов

Карта UI-паттернов с файлами-эталонами переехала в дизайн-систему:
[design-system/patterns.md](design-system/patterns.md).

## Форма заявки

- POST на `/cgi-bin/contact.py`: [www/cgi-bin/contact.py](../www/cgi-bin/contact.py)
  (Python 3 stdlib → Telegram Bot API) + [www/cgi-bin/.htaccess](../www/cgi-bin/.htaccess)
- Клиентская валидация — инлайн `<script>` в [www/contacts/index.html](../www/contacts/index.html)
- Контракт (поля, honeypot, rate-limit, 400/502) — скилл [`.claude/skills/ssq-form-cgi/SKILL.md`](../.claude/skills/ssq-form-cgi/SKILL.md)
- Контактные данные на странице — синхронно с CGI-конфигом (секреты — на хостинге, `.env-ssq`)

## Деплой

```
rsync www/ по SSH → docroot Beget
```

Сборка не нужна — содержимое `www/` и есть прод. Гейты, откат, секреты —
скилл [`.claude/skills/ssq-deploy-beget/SKILL.md`](../.claude/skills/ssq-deploy-beget/SKILL.md); проверки — [qa.md](qa.md).

## Запуск локально

```
cd www && python3 -m http.server 8000   # → http://localhost:8000
```

## Правила правок

- Хедер/футер/контакты правятся во всех затронутых страницах — без расхождений.
- Цены: без подтверждённой цифры — «по смете» (правило честного копирайтинга).
- Ссылки на существующие файлы в доках — активные, относительные (правило CLAUDE.md).
