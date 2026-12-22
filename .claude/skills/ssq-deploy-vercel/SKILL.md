---
name: ssq-deploy-vercel
description: "Деплой SSQ-site на Vercel (ADR-012): Git-connect прод, Zero-Config статика www/ без сборки, превью по PR, домен smart-square.ru и DNS-переезд, env-секреты, откат через дашборд. Использовать при любых задачах деплоя/выката/релиза/миграции с Beget, вопросах про Vercel/домен/DNS/секреты и перед обсуждением выката — даже если пользователь просто спросил «как выкатить» или «почему сайт не обновился»."
---

# Деплой SSQ-site на Vercel

Источники решений: [ADR-012](../../../docs/adr/ADR-012-vercel-hosting.md) (Vercel вместо Beget,
форма — внешний сервис), [ADR-003](../../../docs/adr/ADR-003-static-website-no-build.md) (статика
`www/` без сборки). rsync-выкат Beget закрыт — шапка deprecated в
[ssq-deploy-beget](../ssq-deploy-beget/SKILL.md). Форма —
[ssq-form-cgi](../ssq-form-cgi/SKILL.md) (CGI-часть deprecated). Карта страниц — README
(«Карта URL↔файл», `site-map-build.cjs`); добавление страниц — [ssq-add-service-content](../ssq-add-service-content/SKILL.md).

## Модель деплоя

- Прод подключён к GitHub (`EvgenySozonov/ssq-site`): push в `main` →
  авто-деплой; PR → превью-деплой. Ручной выкат не нужен.
- Статика без сборки: **Framework Preset = Other**, **Build Command пустой**,
  Output Directory — `www` (в `vercel.json`: `outputDirectory: "www"`;
  файл создаётся в задаче миграции). Альтернатива — Root Directory `www/` в
  Project Settings; при расхождении — проверять фактическое поведение деплоя.
- Сборка/Node-рантайм в проде отсутствуют ([ADR-012](../../../docs/adr/ADR-012-vercel-hosting.md)).

## Шаги первичной настройки проекта (при миграции с Beget)

1. Vercel → New Project → Import Git Repository (`EvgenySozonov/ssq-site`) →
   Framework Preset **Other**, Build Command пустой, Output Directory `www`.
2. Секреты → Project Settings → **Environment Variables** (имена — совместимы
   с [.env.example](../../../.env.example); значения не печатать, не коммитить).
3. Первый деплой на дефолтный домен `*.vercel.app`; сверить 16 страниц по
   карте URL↔файл в README.
4. Домен: Project → **Settings → Domains** → добавить `smart-square.ru` и
   `www.smart-square.ru`; рекомендованные DNS-записи Vercel выводит в
   дашборде (не подставлять значения по памяти). Так как NS домена сейчас на
   Beget — либо сменить NS на Vercel, либо внести A/CNAME у Beget; выбор
   фиксируется в задаче миграции.
5. Редирект `smart-sq.ru → smart-square.ru` воспроизвести в Vercel (Domains,
   Redirect to), пока домен `smart-sq.ru` жив у регистратора.
6. Smoke: все страницы прод-домена отвечают 200; smoke-тест формы — после
   переключения формы на внешний сервис.

## Гейты (до push)

1. Локально (`cd www && python3 -m http.server 8000`) правленные страницы
   открываются, внутренние ссылки живые — чек-лист [docs/qa.md](../../../docs/qa.md).
2. Хедер/футер идентичны во всех правленых страницах.
3. claude-security:scan перед релизом; CONFIRMED-находки = блокер.
4. Форма — по контракту [ssq-form-cgi](../ssq-form-cgi/SKILL.md): без политики
   ПДн и реквизитов ИП (152-ФЗ) не выкатывается.

## Секреты

- Никогда не коммитить `.env` — только [.env.example](../../../.env.example).
- Прод-секреты → Project Settings → Environment Variables (Vercel); значения
  вне git, не печатать.

## Откат (rollback)

- Прод = git: откат — redeploy предыдущего деплоя из дашборда
  (Deployments → промоутить стабильный) или `git revert` + push.
- Ручных резервных копий docroot больше нет; источник истины — git-история.

## Статус миграции с Beget

- Beget продолжает обслуживать прод до завершения переезда; ADR-001
  архивирован статусом Superseded.
- После переезда: DNS прод-домена смотрит на Vercel, хостинг Beget
  отключается, скилл ssq-deploy-beget остаётся архивным.
