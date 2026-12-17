# Coding Conventions

> Снапшот карты (2026-12-17); Astro/TS-версия (2026-10-27) — в git-истории файла. Актуальные
> правила — [CLAUDE.md](../../CLAUDE.md) (главный источник), [.claude/rules/](../../.claude/rules/)
> и скиллы; здесь — сжатая сводка по действующему коду.

## Authoritative Sources

- [CLAUDE.md](../../CLAUDE.md) — границы, нейминг доков (`[тема] — [тип].md`), правило активных ссылок, формат ответа.
- [.claude/rules/style-tokens.md](../../.claude/rules/style-tokens.md) — design-значения только через токены.
- [.claude/rules/form-cgi.md](../../.claude/rules/form-cgi.md) — контракт формы/CGI после правок.
- Скиллы: [ssq-design-system](../../.claude/skills/ssq-design-system/SKILL.md), [ssq-form-cgi](../../.claude/skills/ssq-form-cgi/SKILL.md), [ssq-deploy-beget](../../.claude/skills/ssq-deploy-beget/SKILL.md), [ssq-usability-heuristics](../../.claude/skills/ssq-usability-heuristics/SKILL.md).
- Дизайн-канон — [docs/design-system/index.md](../../docs/design-system/index.md).

## Нейминг

- Доки вне структуры — `[тема] — [тип].md`; страницы `www/` — `index.html` по каталогам маршрутов; изображения — kebab-case JPG в `www/images/`.
- Python CGI ([`www/cgi-bin/contact.py`](../../www/cgi-bin/contact.py)) — PEP 8 `snake_case`, константы `UPPER_SNAKE`, типизированные сигнатуры.
- HTML-страницы — русские тексты; e2e/manual-сценарии завязаны на тексты лейблов (тексты лейблов = часть контракта формы).

## CSS/Design

- Все design-значения — через CSS custom properties из сгенерированного
  [www/styles/tokens.css](../../www/styles/tokens.css); хардкод цветов/шрифтов/радиусов в HTML
  запрещён (ловит lint-visual). Точечные радиусы — `style="border-radius: var(--radius-…)"`.
- Утилиты Tailwind используются из `app.css`; источник значений — DTCG `design-os/tokens/*.json`;
  изменение токенов — через `npm run tokens:build && npm run tokens:deploy` + semver-бамп.
- Структура страниц — контракт [lint-anatomy](../../design-os/README.md) (гейт Design OS);
  эталоны паттернов — [docs/design-system/patterns.md](../../docs/design-system/patterns.md).

## JS (инлайн-скрипты)

- Vanilla JS без фреймворка; поведение формы — инлайн `<script type="module">` в
  [`www/contacts/index.html`](../../www/contacts/index.html): валидация с `aria-invalid`, ошибки в связанном
  `<p data-error-for>`, статус — `role="status"`; согласие 152-ФЗ блокирует отправку.
- Правки формы — контракт [ssq-form-cgi](../../.claude/skills/ssq-form-cgi/SKILL.md).

## Error Handling (CGI)

- 200 `{ok:true}`; 400 `{ok:false, error}` с русским дружелюбным текстом (валидация, rate-limit, мусорный JSON); 502 `{ok:false}` при отказе доставки/секретах/таймауте. Тихой потери заявки нет; маскированный успех — только honeypot ([ssq-form-cgi](../../.claude/skills/ssq-form-cgi/SKILL.md), [docs/qa.md](../../docs/qa.md)).

## Comments

- Каждый нетривиальный файл — контракт-блок в шапке (ссылки на доки/ADR + краткое решение);
  инлайн-комментарии — русские, объясняют «почему».
