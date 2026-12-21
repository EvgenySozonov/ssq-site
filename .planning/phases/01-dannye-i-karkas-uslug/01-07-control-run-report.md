# 01-07 — Отчёт контрольного прогона скилла ssq-add-service-content

Дата прогона: 2026-12-21. Снапшот изоляции: 22713ba (detached HEAD). Роль исполнителя — субагент «функциональный администратор» ([.claude/agents/functional-admin.md](../../../.claude/agents/functional-admin.md)), runbook — [SKILL.md](../../../.claude/skills/ssq-add-service-content/SKILL.md). Демо-страницы НЕ публикуются, выкат НЕ выполнялся (гейт 6 скилла).

## Операция

Операция B «добавить направление» (+ операция A «добавить услугу»):

- Демо-направление: слаг `demo-napravlenie` (латиница-транслит; назначение — демонстрация механики).
- Демо-услуга: слаг `demo-usluga`.

Демо-URL-ы (локальный сервер worktree, порт 8801):

- `http://localhost:8801/services/demo-napravlenie/` — посадочная направления (HTTP 200)
- `http://localhost:8801/services/demo-napravlenie/demo-usluga/` — страница услуги (HTTP 200)
- `http://localhost:8801/services/` — обзорная с новой карточкой (HTTP 200)
- `http://localhost:8801/` — главная с новой карточкой в «Ориентиры по ценам» (HTTP 200)
- `http://localhost:8801/sitemap.xml` — sitemap с обоими демо-URL (HTTP 200)

## Файлы (в демо-worktree `.tmp/gsd-demo-worktree`)

Созданные:

- `www/services/demo-napravlenie/index.html` — копия [www/services/elektromontazh/index.html](../../../www/services/elektromontazh/index.html): заменены title / description (с пометкой «демо, не для публикации») / canonical / h1 / lead; nav-оглавление после операции B — пустой список, после операции A — li с якорем `#demo-usluga`
- `www/services/demo-napravlenie/demo-usluga/index.html` — копия соседней услуги [www/services/elektromontazh/zamena-provodki/index.html](../../../www/services/elektromontazh/zamena-provodki/index.html): заменены title / description («демо, не для публикации») / canonical / breadcrumb / h1 / lead; цена `по смете`

Правленные:

- [www/services/index.html](../../../www/services/index.html) — карточка направления по образцу существующих (без photo-frame: изображений у владельца нет, правило «без фото лучше заглушки»)
- [www/index.html](../../../www/index.html) — карточка направления в блоке «Ориентиры по ценам» по образцу двух существующих; слот цены `по смете`
- [README.md](../../../README.md) (секция `site-map:begin`) и [www/sitemap.xml](../../../www/sitemap.xml) — регенерированы [.claude/helpers/site-map-build.cjs](../../../.claude/helpers/site-map-build.cjs) (18 страниц: 16 + 2 демо)

Ценовое правило: `от … ₽` на созданных демо-страницах = 0 (`grep -c 'от [0-9].*₽'` по обоим демо-файлам); все ценовые слоты — «по смете».

## Гейты (гейты зелёные; последовательность скилла ш.1–4)

| # | Команда (cwd: демо-worktree) | Результат |
|---|------------------------------|-----------|
| 1 | `cd design-os && npm run lint` (5 линтеров) | ЗЕЛЁНЫЙ: `[lint-tokens] ✓ манифест валиден, генерация идемпотентна, прод в синхроне`; `[lint-visual] ✓ хардкода цветов нет в 18 страницах`; `[lint-parity] ✓ хедер/футер идентичны во всех 18 страницах`; `[lint-adoption] ✓ adoption 100%`; `[lint-anatomy] ✓ 17 страниц соответствуют контракту структуры` (exit 0) |
| 2 | `node .claude/helpers/site-map-build.cjs` → `--check` | ЗЕЛЁНЫЙ: «обновлено: README (карта) + sitemap.xml — 18 страниц»; `--check: ок (18 страниц, sitemap актуален)` (exit 0) |
| 3a | линкер HREF ([RESEARCH Code Examples](01-RESEARCH.md), конвейер `grep href="/…"` → `sort -u` → проверка файла) | ЗЕЛЁНЫЙ: пустой вывод — 0 битых внутренних ссылок |
| 3b | qa-чек-лист [docs/qa.md](../../../docs/qa.md) «Глобальные проверки» п.1–2 (сервер `python3 -m http.server 8801` из `www/`; каждая ссылка href="/…" жива — доказана линкером п.3a) | ЗЕЛЁНЫЙ: GET 200 по всем 5 демо-URL (см. выше) |
| 4 | `node .claude/helpers/md-link-check.cjs .claude/skills/ssq-add-service-content/SKILL.md` (основное дерево) | ЗЕЛЁНЫЙ: exit 0; BROKEN нет (только некритичные замечания «файл-реф неактивен» — 6 вхождений: пути в коде примеров скилла; не битые ссылки) |

Замечание к гейту 1 (прецедент уточнён против бейзлайна [01-RESEARCH.md](01-RESEARCH.md) «Standard Stack»): 4 из 5 линтеров — чистые python3/node-stdlib; `lint-tokens` дополнительно выполняет `npm run tokens:build` (Style Dictionary) и требует сгенерированного `design-os/build/tokens.css`. В изоляцию скопированы существующие проверенные артефакты основного дерева (`design-os/node_modules`, `design-os/build/tokens.css`, `theme.css`) — копирование, не установка: ни одного `npm install`/`pip install` не выполнялось (PROH-07-b не нарушен).

## Скриншоты до/после (desktop 1280 + мобильная 400)

Файлы — [.planning/phases/01-dannye-i-karkas-uslug/screens/01-07/](screens/01-07/) (переживают снятие worktree):

До (base 22713ba): `before-elektromontazh-1280,800.png`, `before-elektromontazh-m-400,900.png`, `before-overview-1280,900.png`, `before-overview-m-400,900.png`, `before-main-1280,900.png`, `before-main-m-400,900.png`.

После (демо): `landing-1280,800.png` (посадочная), `landing-m-400,900.png`, `overview-1280,900.png` (обзорная, карточка демо), `overview-m-400,900.png`, `main-1280,900.png` (главная, карточка в «Ориентиры по ценам»), `main-m-400,900.png`.

Скрины сняты headless-Chromium (кэшированный `chrome-headless-shell` 158.0.8127.18 из `~/Library/Caches/ms-playwright` — предустановленный бинарник, без установки зависимостей). Визуальная сверка: посадочная отрисована (h1 «Демо-направление», навигатор «Демо-услуга — по смете», секция услуги); обзорная/главная — карточка в сетке существующих.

## Сводка

- Бейзлайн формальной приёмки — [01-RESEARCH.md](01-RESEARCH.md) секция «Закрытие REQ-growth-extensibility»: гейты зелёные изолированным прогоном; требование «воспроизводимо без правок каркаса» подтверждено: все правки — копии образцов + регенерация карты, ни один каркасный файл (линтеры, хелперы, токены, стили) не правлен.
- Изоляция: прогон целиком в `.tmp/gsd-demo-worktree` (снимок HEAD); демо-артефакты не коммитятся и не выкатываются.
- Строка ожидания: **Ожидает приёмки владельца по скриншотам** — автоматические гейты не заменяют приёмку (ADR-008). Демо-страницы — артефакт механики, публикуемому сайту не нужны: при приёмке достаточно подтвердить отчёт и скрины; в www/ ничего не переносится.
