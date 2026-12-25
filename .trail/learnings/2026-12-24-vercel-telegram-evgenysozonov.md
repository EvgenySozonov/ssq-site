---
title: "Форма на Vercel доставляется функцией в Telegram, а не внешним форм-сервисом"
author: EvgenySozonov
date: 2026-12-24
branch: main
cost: { minutes: 89, tokens: 49543086 }
id: l-980bdc46
scope: repo
status: active
replaces: l-74a6e69a
src: agent
touches:
  - README.md
  - api/contact.js
  - docs/adr/ADR-012-vercel-hosting.md
  - docs/adr/ADR-013-form-vercel-function-telegram.md
  - docs/memory.md
  - docs/qa.md
  - docs/security-checklist.md
  - docs/test-case.md
  - docs/ux-patterns.md
  - tests/contact.test.cjs
---

## Decided
Форма заявок на Vercel доставляется серверной функцией `api/contact.js` → Telegram Bot API, а не внешним форм-сервисом, как предполагал ADR-012. Причина: требование уведомлений в Telegram в ADR-012 сохранялось, а ни Formspree, ни Web3Forms, ни Formcarry не умеют в Telegram нативно — нужен второй аккаунт и реле, то есть две точки отказа на kpi-функции. Плюс их form-data ломает клиентский контракт: клиент шлёт JSON и ждёт `{ok:true}|{error}`, а сервисы отвечают HTML/редиректом.
Заявки на проде доходят: `/contacts/` → `POST /api/contact` (`www/api/contact.js`) → Bot API → канал «Умный квадрат Канал». Функция живёт внутри `www/`, потому что Root Directory проекта Vercel — `www`; корневой `vercel.json` в такой конфигурации не применяется.
Строгий CSP без `'unsafe-inline'` на статическом сайте: инлайновые `style="…"`-атрибуты заменяются классами в `app.css`, инлайновые `<script>`-модули выносятся в `/js/`, и только после этого из `script-src`/`style-src` убирается `'unsafe-inline'`. Стили, которые библиотеки пишут через `element.style` (GSAP), CSP не блокирует — это CSSOM, а не разметка, поэтому анимации остаются работоспособными без хешей и nonce.

## Tried and ruled out
- Внешний сервис + вебхук-реле в Telegram — отклонено: два аккаунта, две точки отказа, honeypot и лимиты размазаны между сервисом и реле.
- Внешний сервис с email-уведомлениями — отклонено: теряется канал владельца, против требования ADR-012.
- Возврат к CGI — исключено: на Vercel `/cgi-bin/contact.py` отдаётся как статика, POST уходит в никуда.
- `api/contact.js` в корне репозитория — не собиралось: при Root Directory `www` Vercel ищет функции в `<root>/api`, и `/api/contact` отдавал 404 NOT_FOUND.
- Внешний форм-сервис — отклонён раньше: нет нативного Telegram, ломает JSON-контракт клиента.
- Догадки по замаскированному `chat_id` в логе функции — бесполезны: маска `569…(10 симв.)` не говорит, канал это или личный чат.
- Nonce/hash для инлайна — отклонено: nonce требует серверной генерации на каждый запрос, а у нас статика; хеши спасают только `<script>` и `<style>`, но не атрибуты `style="…"`, а их было 35.
- `'unsafe-inline'` в `style-src` только для атрибутов (`style-src-attr`) — отклонено: цель была убрать инлайн совсем.
- Оставить инлайновый модуль формы и поставить его хеш в CSP — отклонено: хеш ломается при любой правке скрипта, а внешний файл кэшируется и правится свободно.

## Watch out
Rate-limit в функции живёт в памяти инстанса — при нескольких инстансах лимит мягчает; честно записано в ADR-013, при росте нужен внешний стор. Секреты только в Environment Variables Vercel (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`); без них функция отвечает 500 «не настроена доставка» — это намеренно, тихой потери заявок быть не должно. Правки контура проверяются `node tests/contact.test.cjs` (мок Telegram, секретов не требует).

In the code: `api/contact.js` (обработчик, `__test` для тестов), `tests/contact.test.cjs`, `www/contacts/index.html` (`data-endpoint="/api/contact"`), `docs/adr/ADR-013-form-vercel-function-telegram.md`; ADR-012 в части формы помечен superseded.
Telegram отвечает `400 Bad Request: chat not found` при **валидном** токене, если `chat_id` — личный id аккаунта, который ни разу не писал этому боту, или id канала, где бот не админ. Настоящий id берётся из `getUpdates` (`tools/telegram-check.cjs` печатает его вместе с типами чатов) — для канала это `-100…` из 14 символов. После правки `TELEGRAM_CHAT_ID` обязателен Redeploy: переменные подставляются при сборке, старый деплой продолжает видеть прежнее значение.

In the code: `www/api/contact.js` (обработчик и логи причины отказа), `tools/telegram-check.cjs` (getMe/getUpdates/getChat, токен только из env), `tests/contact.test.cjs` (10 проверок с моком Bot API), `www/contacts/index.html` (`data-endpoint="/api/contact"`).
Пиксельный диф до/после такой замены — обязательный шаг: класс вместо `style` легко теряет свойство (например, `aspect-ratio` у img). Проверять на тёплом кэше шрифтов, иначе диф покажет ложную регрессию. И не убирать `object-src 'none'`/`frame-ancestors` — они дешёвые и работают.

In the code: `www/vercel.json` (headers), `www/js/contact-form.js` (вынесенный модуль), `www/styles/app.css` (`.radius-pill`, `.hero-photo`), класс `aspect-[4/3]` в разметке секций.
