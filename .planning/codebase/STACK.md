# Technology Stack

> Снапшот карты (2026-12-17), не конкурирующий источник истины: текущая истина о стеке —
> [docs/how-site-works.md](../../docs/how-site-works.md) + [docs/adr/](../../docs/adr/).
> Astro-стек снят 2026-12-09 ([ADR-003](../../docs/adr/ADR-003-static-website-no-build.md));
> описание Astro-версии — в git-истории этого файла.

## Прод

- **HTML/CSS без сборки**: 16 страниц в `www/`, правка файла = правка сайта.
- **Стили**: [`www/styles/app.css`](../../www/styles/app.css) — utility-слой Tailwind (utilities на
  сгенерированной `@layer theme`-механике из www/styles/tokens.css) + класс-слой
  AYOCIN (`.card`, `.price-row`, `.band-*`, `.field`, `.btn`, `.small-print`).
- **CGI**: [`www/cgi-bin/contact.py`](../../www/cgi-bin/contact.py) — Python 3 stdlib → Telegram Bot API.
- Рантайм-зависимостей нет: vanilla JS (инлайн в контактах), stdlib-only CGI.

## Dev-only (Design OS, вне git — `design-os/node_modules`)

- Node/npm для контура Design OS: DTCG-токены → Style Dictionary 5 → [`www/styles/tokens.css`](../../www/styles/tokens.css)
  (`npm run tokens:build && npm run tokens:deploy`, [ADR-006](../../docs/adr/ADR-006-design-os.md)).
- Пять линтеров-гейтов python-stdlib (`npm run lint`, [ADR-008](../../docs/adr/ADR-008-quality-gates.md)).
- Storybook 8.6.19 (html-vite) — витрина сниппетов на прод-CSS.
- Изменение токенов = правка DTCG + регенерация + semver-бамп CHANGELOG.

## Инструменты качества

- `lint-tokens` (синхрон DTCG↔tokens.css, идемпотентность) · `lint-visual` (хардкод
  цветов) · `lint-parity` (хедер/футер 16 страниц) · `lint-adoption` · `lint-anatomy` —
  вход через [design-os/README.md](../../design-os/README.md).
- Ручные проверки — [docs/qa.md](../../docs/qa.md); Playwright MCP — сценарии UI-приёмки
  (см. [TESTING.md](TESTING.md)).

## Стек AI-среды

- **Claude Code** — основной агент; правила [`CLAUDE.md`](../../CLAUDE.md), политика [`.claude/settings.json`](../../.claude/settings.json) (allow: гейты+коммит; ask: push; deny: `.env`, разрушающие операции).
- **Trail-code** — граф кода и learnings (`.trail/`); поиск — `trail ask`/`trail grep`.
- **claude-mem** — перекрёстная сессийная память и to-do-стейт.
- **superpowers** — процессные скиллы (brainstorm → план → исполнение → ревью).
- **GSD Core** — фазовый workflow (`.planning/`).
- **Playwright MCP** — браузерные проверки.
