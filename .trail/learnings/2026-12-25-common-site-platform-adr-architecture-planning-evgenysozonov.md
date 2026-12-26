---
title: "Документация по группам common/site/platform, ADR и architecture — отдельными папками по продуктам; .planning не трогали из-за GSD"
author: EvgenySozonov
date: 2026-12-25
branch: main
cost: { minutes: 14, tokens: 936643 }
id: l-3e0b2119
scope: repo
status: active
replaces: l-36bd2241
src: agent
touches:
  - www/styles/tokens.css
  - design-os/tokens/config.mjs
  - ".planning/STATE.md"
  - design-os/governance/ADOPTION.md
  - docs/platform/specs/2026-12-25-seed-data.md
  - ".env.example"
  - tests/contact.test.cjs
  - www/api/contact.js
  - CLAUDE.md
  - README.md
---

## Decided
- docs/ разбит на группы: common (продукт, дизайн-система, memory, QA, безопасность, UX), site (спеки, отчёты, референсы, контент), platform (api/admin/portal/packages).
- Две сквозные коллекции с подпапками по продуктам: docs/adr/ (site ADR-001…013, platform ADR-014+, common) и docs/architecture/ (site/c4, platform, common). Нумерация ADR сквозная.
- Два репозитория: SSQ-site (статика) и ssq-platform (операционный контур) — ADR-015; контур — модульный монолит — ADR-014.
- .planning не реструктурирован: GSD-скиллы и gsd-tools жёстко адресуют .planning/{PROJECT,REQUIREMENTS,ROADMAP,STATE}.md, config.json, phases/, codebase/, graphs/. Группировка сделана на уровне репозиториев и docs/.
- Kysely 0.29: вложенный DB-интерфейс по схемам не типизирует `selectFrom('schema.table')`. Рабочий вариант — плоские ключи `'identity.users'`; парсер сам раскладывает имя на schema.table.
- `user_roles.scope` задаётся по роли в коде, а не дефолтом БД: owner/manager/accountant — all, foreman/client — own. Иначе прораб видит все проекты.
- Тестовые данные для пагинации вставляются репозиторием напрямую, не через публичный `POST /v1/leads`: у маршрута лимит 10/мин, массовая вставка через API даёт 8 из 25.
- Для тестов БД: если Docker не поднят, `TEST_DATABASE_URL` с локальным Postgres; иначе Testcontainers.
- Локальные скрипты API (server, seed, migrate) сами читают `.env` из корня репозитория через `loadEnvFile()` и **переопределяют** process.env. Node-флаг `--env-file` этого не делает: уже экспортированные переменные побеждают.
- Сид печатает целевую базу (`host:port/db`) до записи — ошибка «не та база» видна сразу.
- Postgres 18 в docker-compose: том монтируется в `/var/lib/postgresql`, не в `/var/lib/postgresql/data`, иначе контейнер падает с подсказкой про pg_upgrade.

## Tried and ruled out
- Разложить .planning по common/site/platform — отклонено: ломает все /gsd-* команды, а чинить пути в ~/.claude/skills пришлось бы вне проекта.
- argon2 для паролей — не собирается: npm 12 блокирует install-скрипты, нативной сборки под Node 26 нет. Взяли `crypto.scrypt` (N=2^15,r=8,p=1).
- Проверка дедупликации на уже существующем клиенте — ложное падение: `find` отдаёт самого старого клиента с этим телефоном; тест на уникальный номер.
- `tsx --env-file=../../.env` — не помог: в оболочке был экспортирован `DATABASE_URL` другого проекта, и сид применил миграции и создал 4 учётки в чужой локальной базе `mission_control`.
- Убирать `--env-file` без замены — нельзя: тогда `.env` не читается вообще.

## Watch out
- www/styles/tokens.css генерируется из design-os/tokens/config.mjs: путь в шапке правится в конфиге, иначе следующая сборка вернёт старый.
- Ссылки в docs относительные: при переносе папки на уровень глубже ломается всё, что выходило за её пределы. Проверять md-link-check по ВСЕМУ docs.
- Ссылки после переносов: ADR — ../adr/site|platform/, модели — ../architecture/site|platform/ (относительно docs/<группа>/); снаружи docs — docs/adr/…, docs/architecture/site/….

In the code: docs/README.md, docs/adr/README.md, docs/architecture/README.md, design-os/tokens/config.mjs
- Падение/прохождение vitest после правки docs — совпадение: тесты не читают документацию.
- `hasAllScope` не должен трактовать отсутствие scope как all: undefined — это «права нет», а не «все проекты».

In the code: ssq-platform/apps/api/src/platform/db-types.ts, apps/api/src/modules/identity/repo.ts, apps/api/src/modules/identity/guards.ts, apps/api/test/helpers/db.ts (отдельный репозиторий контура; здесь — docs/adr/platform/ADR-014-operational-monolith.md)
- Перед `npm run seed` смотреть строку «seed: база …» в выводе; при сомнении задавать `DATABASE_URL` явно.
- Монтирование `pgdata` в старый путь оставляет несовместимый том: при смене пути данные из него не видны.

In the code: ssq-platform/apps/api/src/platform/env-file.ts, apps/api/src/seed/cli.ts, infra/docker-compose.yml, README.md
