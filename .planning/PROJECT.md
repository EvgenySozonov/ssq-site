# Project: SSQ-site — студия «Умный квадрат» (электромонтаж и умный дом)

## Core Value

Многостраничный сайт компании-подрядчика по электромонтажу и умному дому, который продаёт премиальность работами и ценой (а не скидками) и доставляет заявки в Telegram: без заглушек и плейсхолдеров, с юридическим гейтом 152-ФЗ, готовый к выкату на Beget.

**Метрика успешности (владелец, 2026-10-27; актуализирована под статический каркас 2026-12-16):** «Готов к выкату» — 16 страниц карты (README, секция «Карта URL↔файл») открыты и связаны; форма лидов доставляет до Telegram на проде; пять линтеров Design OS ([ADR-008](../docs/adr/ADR-008-quality-gates.md)) зелёные + ручные проверки [docs/qa.md](../docs/qa.md); rsync-деплой отработал на Beget ([ADR-001](../docs/adr/ADR-001-beget-hosting-rsync-deploy.md)).

## Контекст

- Текущий каркас — статика: 16 собранных HTML-страниц в `www/`, правка файла = правка сайта, сборки нет ([ADR-003](../docs/adr/ADR-003-static-website-no-build.md), карта — README секция «Карта URL↔файл»). Прежний Astro-каркас `site/` снят 2026-12-09; его реализация Phase 1 больше не является основой.
- CGI-форма [`www/cgi-bin/contact.py`](../www/cgi-bin/contact.py) (Python 3 stdlib → Telegram Bot API) пережила смену каркаса ([ADR-002], безопасность — [ADR-004](../docs/adr/ADR-004-form-cgi-security.md)).
- Дизайн — тема AYOCIN: значения в DTCG-токенах Design OS, www/styles/tokens.css генерируется Style Dictionary ([ADR-005](../docs/adr/ADR-005-design-system-ayocin.md), [ADR-006](../docs/adr/ADR-006-design-os.md)).
- Владелец — соло; контент ведёт через git/HTML, CMS не нужна; Claude Code — исполнитель.

## Scope v1.0 «Первый релиз» (текущий)

- В объёме: 16 страниц карты (`/`, обзор услуг, 2 направления, 9 услуг, контакты, политика ПДн, портфолио noindex) + CGI-форма → Telegram + Design OS-контуры (токены, линтеры) + деплой rsync `www/` на Beget.
- Будущие маршруты (цены, о компании, 404, блог, калькулятор) — ручное добавление HTML; до появления файла маршрут не считается существующим.
- Вне объёма v1 (YAGNI): React-инфраструктура, блог-контент, калькулятор, CRM-адаптер, личные кабинеты, мультиязычность, dark-mode-переключатель.

## Будущее (v1.1+, фазы остаются в ROADMAP.md)

- Калькулятор и фильтр портфолио — будущие фазы без React-инфраструктуры (DEC-react-deferred).
- Фото объектов (съёмка — действие владельца, 5–7 кадров), блог-контент — статьи-обоснования направлений.

## Requirements

Реестр: [.planning/REQUIREMENTS.md](REQUIREMENTS.md) (6 v1-требований из [`docs/product.md`](../docs/product.md)).

<decisions locked="owner">
- DEC-lines-contract (2026-10-27): контракт `lines.json` = `{ slug, title, tagline, order }`; `accentColor` отклонён. Исторический: контракта `lines.json` в текущем каркасе больше нет (Superseded [ADR-003], 2026-12-09).
- DEC-react-deferred (2026-10-27): React вне первого релиза; калькулятор/фильтр остаются в роадмапе как будущие фазы без React-инфраструктуры; действует.
</decisions>

### Ключевые решения, действующие по умолчанию

| Решение | Суть | Источник |
|---|---|---|
| Каркас | Статические HTML в `www/`, правка файла = правка сайта, без сборки; Astro снят | [ADR-003](../docs/adr/ADR-003-static-website-no-build.md) |
| Структура услуг | Направление → услуга как отдельные HTML-страницы; новое направление — по скиллу ssq-add-service-content | [.claude/skills/ssq-add-service-content/SKILL.md](../.claude/skills/ssq-add-service-content/SKILL.md) |
| Дизайн | AYOCIN; источники значений — DTCG `design-os/tokens/*.json`, `tokens.css` генерируется, руками не правится; канон — [`docs/design-system/index.md`](../docs/design-system/index.md) | [ADR-005](../docs/adr/ADR-005-design-system-ayocin.md), [ADR-006](../docs/adr/ADR-006-design-os.md) |
| Лиды | Форма → Python CGI (только stdlib) → Telegram Bot API; эндпоинт-адаптер под будущую CRM | [ADR-002](../docs/adr/ADR-002-form-cgi-python-telegram.md) |
| Хостинг | Beget Shared; rsync `www/` по SSH, rollback в `~/releases/backup-<ts>/`; без CI | [ADR-001](../docs/adr/ADR-001-beget-hosting-rsync-deploy.md) |
| Качество | Пять линтеров Design OS + ручные проверки [docs/qa.md](../docs/qa.md) + Playwright MCP; claude-security:scan перед релизом (CONFIRMED блокирует выкат) | [ADR-008](../docs/adr/ADR-008-quality-gates.md) |
| Право | Политика ПДн + чекбокс согласия — обязательны до выката формы (152-ФЗ) | [docs/security-checklist.md](../docs/security-checklist.md) |
| Домены | smart-square.ru основной; smart-sq.ru — 301 | см. [docs/memory.md](../docs/memory.md) |
| Копирайтинг | Честный: ни одной неподтверждаемой цифры; цены без подтверждения — «по смете», никогда «0 ₽» | [docs/content/strategy.md](../docs/content/strategy.md) |

## Constraints (сводка; полный реестр — .planning/intel/constraints.md)

- Гейты итерации: пять линтеров Design OS (`cd design-os && npm run lint`) + мобильные ~400px без горизонтального скролла + `prefers-reduced-motion` + хедер/футер во всех страницах без расхождений.
- Секреты вне docroot: `/home/<user>/.env-ssq`; `.env` не попадает в git (только [`.env.example`](../.env.example)).
- Сгенерированное ([`www/styles/tokens.css`](../www/styles/tokens.css), Storybook-сборка, C4 JSON) — не править от руки; изменения токенов — через `npm run tokens:build && npm run tokens:deploy` + semver-бамп CHANGELOG.
- Докс = источник правды: архитектурные решения правят [docs/adr/](../docs/adr/) синхронно с кодом и скиллами.
