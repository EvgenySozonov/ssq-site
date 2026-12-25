---
name: ssq-deploy-vercel
description: "Деплой SSQ-site на Vercel (ADR-012): Git-connect прод, Zero-Config статика www/ без сборки, превью по PR, домен smart-square.ru и DNS-переезд, env-секреты, откат через дашборд. Использовать при любых задачах деплоя/выката/релиза/миграции с Beget, вопросах про Vercel/домен/DNS/секреты и перед обсуждением выката — даже если пользователь просто спросил «как выкатить» или «почему сайт не обновился»."
---

# Деплой SSQ-site на Vercel

Источники решений: [ADR-012](../../../docs/adr/site/ADR-012-vercel-hosting.md) (Vercel вместо Beget,
форма — внешний сервис), [ADR-003](../../../docs/adr/site/ADR-003-static-website-no-build.md) (статика
`www/` без сборки). rsync-выкат Beget закрыт — шапка deprecated в
[ssq-deploy-beget](../ssq-deploy-beget/SKILL.md). Форма —
[ssq-form-cgi](../ssq-form-cgi/SKILL.md) (CGI-часть deprecated). Карта страниц — README
(«Карта URL↔файл», `site-map-build.cjs`); добавление страниц — [ssq-add-service-content](../ssq-add-service-content/SKILL.md).

## Модель деплоя

- Прод подключён к GitHub (`EvgenySozonov/ssq-site`): push в `main` →
  авто-деплой; PR → превью-деплой. Ручной выкат не нужен.
- Статика без сборки: **Framework Preset = Other**, Build Command пустой,
  **Root Directory = `www`** (так настроено в проекте). Поэтому:
  - статика раздаётся из корня проекта, конфиг — [www/vercel.json](../../../www/vercel.json);
  - серверные функции собираются из `www/api/` — там живёт форма
    [www/api/contact.js](../../../www/api/contact.js) → `/api/contact` ([ADR-013](../../../docs/adr/site/ADR-013-form-vercel-function-telegram.md));
  - файл `vercel.json` в корне репозитория не читается (перенесён в `www/`, 2026-12-25).
- Сборка/Node-рантайм — только функции в `www/api/` ([ADR-013](../../../docs/adr/site/ADR-013-form-vercel-function-telegram.md)); страницы без сборки ([ADR-012](../../../docs/adr/site/ADR-012-vercel-hosting.md)).

## Шаги первичной настройки проекта (при миграции с Beget)

1. Vercel → New Project → Import Git Repository (`EvgenySozonov/ssq-site`) →
   Framework Preset **Other**, Build Command пустой, **Root Directory `www`**
   (именно так, иначе функции из `www/api` не соберутся).
2. Секреты → Project Settings → **Environment Variables** (имена — совместимы
   с [.env.example](../../../.env.example); значения не печатать, не коммитить).
3. Первый деплой на дефолтный домен `*.vercel.app`; сверить 16 страниц по
   карте URL↔файл в README.
4. Домен: Project → **Settings → Domains** → добавить `smart-square.ru` и
   `www.smart-square.ru`; рекомендованные DNS-записи Vercel выводит в
   дашборде (не подставлять значения по памяти). Вариант по DNS: оставить NS
   регистратора и заменить только A/CNAME записи у него (реализовано) или
   сменить NS целиком на Vercel.
5. Редирект `smart-sq.ru → smart-square.ru` воспроизвести в Vercel (Domains,
   Redirect to), пока домен `smart-sq.ru` жив у регистратора.
6. Smoke: все страницы прод-домена отвечают 200; smoke-тест формы — после
   переключения формы на внешний сервис.

## Гейты (до push)

1. Локально (`cd www && python3 -m http.server 8000`) правленные страницы
   открываются, внутренние ссылки живые — чек-лист [docs/common/qa.md](../../../docs/common/qa.md).
2. Хедер/футер идентичны во всех правленых страницах.
3. claude-security:scan перед релизом; CONFIRMED-находки = блокер.
4. Форма — по контракту [ssq-form-cgi](../ssq-form-cgi/SKILL.md): без политики
   ПДн и реквизитов ИП (152-ФЗ) не выкатывается.

## Секреты

- Никогда не коммитить `.env` — только [.env.example](../../../.env.example).
- Прод-секреты → Project Settings → Environment Variables (Vercel); значения
  вне git, не печатать.

## Статус миграции с Beget

- **Миграция завершена 2026-12-22.** Прод — `smart-square.ru` на Vercel,
  проект `ssq-site-www` (имя с суффиксом `-www` — фактическое, после импорта).
- DNS: NS остался на reg.ru (регистратор); в зоне reg.ru заменены записи:
  `A @` → IP из дашборда Vercel, `CNAME www` → `cname.vercel-dns.com`,
  TTL 3600. Значения A-записи сверять с кнопкой Copy в Vercel Domains — они
  менялись со временем (старое значение 76.76.21.21 сейчас отдаёт 404).
- Beget-скилл хранится как архив; хостинг и секреты `.env-ssq` Beget
  отключаются вручную владельцем.

## Проверка прода из окружения агентов

- DNS прод-домена проверять через DoH, не через локальные resolvers:
  `curl -H "accept: application/dns-json" "https://cloudflare-dns.com/dns-query?name=smart-square.ru&type=A"`.
- HTTPS к прод-домену из локали может рваться (VPN-перехват DNS, direct к
  Vercel-ингрессу блокируется). Рабочий канал по HTTP 80: запросы с
  `Host`-заголовком на ингресс (`curl -H "Host: smart-square.ru"
  http://76.76.21.241/…`) — 308 = редирект на HTTPS (норма), 404 = домен
  не привязан. Полные HTTP(S)-контент-проверки — на `*.vercel.app`-домен
  проекта (через VPN он достаётся).

## Откат (rollback)

- Прод = git: откат — redeploy предыдущего деплоя из дашборда
  (Deployments → промоутить стабильный) или `git revert` + push.
- Ручных резервных копий docroot больше нет; источник истины — git-история.
