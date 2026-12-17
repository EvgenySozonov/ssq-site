# Architecture — снапшот карты кодбейза

> Этот док — снапшот-обзор, **не конкурирующий источник истины**: текущая структура сайта,
> карта URL↔файл и деплой — [docs/how-site-works.md](../../docs/how-site-works.md);
> архитектурные решения — [docs/adr/](../../docs/adr/). Прошлый Astro-каркас снят 2026-12-09
> ([ADR-003](../../docs/adr/ADR-003-static-website-no-build.md)); описание Astro-версии этой карты
> — в git-истории файла (до коммита `fbfa67e`).

Обновлено: 2026-12-17.

## System Overview

Сайт — 16 собранных HTML-страниц в `www/`, без сборки: правка файла = правка сайта
([ADR-003](../../docs/adr/ADR-003-static-website-no-build.md)). Единственный динамический контур —
CGI-форма заявок. Стили — Design OS: значения в DTCG `design-os/tokens/*.json`, прод-CSS
генерируется Style Dictionary ([ADR-006](../../docs/adr/ADR-006-design-os.md)).

- **Карта URL↔файл** — [docs/how-site-works.md](../../docs/how-site-works.md) (16 страниц: `/`,
  обзор услуг, 2 направления, 9 услуг, контакты, политика ПДн, портфолио noindex).
- **Хедер/футер** скопированы в каждую страницу; паритет принуждает `lint-parity`
  (гейты Design OS, [ADR-008](../../docs/adr/ADR-008-quality-gates.md)).
- **Контактные данные** — inline в HTML (телефон, endpoint `data-endpoint`,
  `data-phone`/`data-phone-href` на форме); контракт — скилл
  [ssq-form-cgi](../../.claude/skills/ssq-form-cgi/SKILL.md).

## Слои

| Слой | Назначение | Где |
|---|---|---|
| Страницы | статические HTML, общие хедер/футер | `www/**/*.html` |
| Стили | utility-слой + AYOCIN-классы (`.card`, `.price-row`, `.field`, `.band-*`) | [`www/styles/app.css`](../../www/styles/app.css), подключает сгенерированные токены |
| Токены | источник — DTCG JSON; [`www/styles/tokens.css`](../../www/styles/tokens.css) генерируется, руками не править | `design-os/tokens/*.json` → Style Dictionary |
| CGI | прием POST, honeypot, rate-limit, доставка в Telegram Bot API (только stdlib) | [www/cgi-bin/contact.py](../../www/cgi-bin/contact.py) |
| Гейты | 5 линтеров Design OS + ручные проверки qa.md | `design-os/`, [docs/qa.md](../../docs/qa.md) |

## Data Flow (форма заявки)

1. `/contacts/` → статический HTML; форма: `data-endpoint="/cgi-bin/contact.py"`,
   `data-phone`, `data-phone-href`; honeypot-поле `website`; инлайн-валидация
   (имя, телефон, согласие 152-ФЗ).
2. CGI `contact.py`: parse → honeypot (заполнен → маскированный 200 `{ok:true}`) →
   rate-limit по IP (файловый счётчик, /tmp, fail-open) → валидация (лимиты
   name ≤ 100, comment ≤ 1000) → Telegram sendMessage (timeout 5s).
3. Ответы: 200 `{ok:true}` / 400 `{ok:false, error}` / 502 `{ok:false}` — тихой потери
   заявки нет; при сбое клиент показывает телефон напрямую.

Безопасность CGI: Origin-гейт, XFF-резолв, лимиты длины — [ADR-004](../../docs/adr/ADR-004-form-cgi-security.md);
чеклист выката — [docs/security-checklist.md](../../docs/security-checklist.md).

## Constraints

- В проде Beget Shared нет Node: только статика + Python CGI, stdlib-only ([ADR-001](../../docs/adr/ADR-001-beget-hosting-rsync-deploy.md)).
- Секреты Telegram-токена вне docroot: `/home/<user>/.env-ssq`; `.env` не в git.
- Node/npm — только dev-only контур Design OS (`design-os/`, вне git).
- Правки токенов — через `npm run tokens:build && npm run tokens:deploy` + semver-бамп
  CHANGELOG ([ADR-006](../../docs/adr/ADR-006-design-os.md)); generated (`tokens.css`,
  Storybook-сборка, C4 JSON) руками не править.
- Все анимации уважают `prefers-reduced-motion`.

Смежные доки карты: [STACK.md](STACK.md), [STRUCTURE.md](STRUCTURE.md), [CONVENTIONS.md](CONVENTIONS.md),
[INTEGRATIONS.md](INTEGRATIONS.md), [TESTING.md](TESTING.md), [CONCERNS.md](CONCERNS.md);
C4-модель — [docs/architecture/c4/](../../docs/architecture/c4/README.md).
