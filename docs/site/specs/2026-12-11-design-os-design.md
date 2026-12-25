# Design OS SSQ — дизайн-документ (учебный проект)

Дата: 2026-12-11. Владелец выбрал: режим — учебный (полный индустриальный стек,
вхолостую-части помечены `status: educational`); токен-генерация — Style
Dictionary (npm install разрешён, dev-only); слой 2 — настоящий Storybook.

## Цель и что не цель

- **Цель**: построить полный индустриальный стек Design OS на SSQ-site, чтобы
  владелец понял на практике, как такие системы устроены; каждая часть честно
  помечена: работает / educational.
- **Не-цели**: Figma-интеграция (нет аккаунта — поток разобран в учебном доке);
  Chromatic/CI-визуал-регрессия; migration к нескольким продуктам.

## Архитектура

### Слой 1 — токен-пайплайн (реально работает)

```
design-os/tokens/*.json          ← ИСТИНА в формате W3C DTCG
  primitive.color.json           ← сырые значения (porcelain #fcf6ec, espresso #2e2521…)
  semantic.json                  ← роли (bg→porcelain, text/muted, danger, line…)
  typography.json, radius.json, layout.json, motion.json
  tailwind-base.json             ← механика Tailwind (--spacing, --text-*, --default-*)
                                   — генерируется вместе со всеми; помечена don't-edit
design-os/tokens/config.mjs      ← Style Dictionary конфиг
→ `npm run tokens:build` (в design-os/)
→ [`www/styles/tokens.css`](../../../www/styles/tokens.css)          ← ГЕНЕРИРУЕМЫЙ артефакт (коммитится)
```

- Tailwind-механика обязана попадать в генерацию: utilities app.css читают
  `var(--spacing)`, `var(--text-*)` и др. — без них прод ломается. В DTCG хранится
  как плоские строковые `$value` (не composite-типы), значения копируются 1:1
  (`calc(1.25 / .875)`, `.15s`).
- `--dur-micro` (fallback `.12s` в app.css) становится настоящим токеном
  `motion.json` — первый пополнить-токен проекта, computed styles до/после
  сверяются.
- **Миграция** (чеклист порядка): DTCG-модель из текущих значений →
  `tokens:build` → регенерированное форматирование коммитится как новый эталон
  (байтовое совпадение с рукописным файлом НЕ требуется — эквивалентность
  доказывается: (а) сравнением множества token=значение со старым файлом,
  (б) computed styles живых страниц, (в) скриншот-дифф) → базлайн значений
  фиксируется в CHANGELOG → прогон 4 линтеров.
- Formatter: SD built-in `css/variables` даёт `:root` без `@layer` — нужен custom
  formatter (обёртка над `formattedVariables`, selector `:root, :host`,
  обёртка `@layer theme {}`); порядок генерации детерминирован структурой
  DTCG-файлов (группировка по ролям), не сортировкой по имени.
- `tokens.css` теряет статус «ручного источника»: правки значений — только в
  DTCG, CSS регенерируется. [`www/styles/app.css`](../../../www/styles/app.css) остаётся рукописным
  (класс-слой не генерируется).
- Миграция: единый ручной проход — DTCG-модель собирается ровно из текущих
  значений tokens.css (38 токенов + layout + механика), после миграции diff при
  регенерации = 0 до внесения новых значений.

### Слой 2 — Storybook + компоненты (реально работает)

- Storybook 8.6.19 (html-vite) в `design-os/`; `package.json` локальный, node_modules
  вне git; прод не трогается (www/ статичен как и был).
- Превью историй подключает **те же** www/styles/tokens.css + `app.css` —
  сниппеты делят истину с прода, не дублируют стили. Файлы лежат за пределами
  project root сторибука → `viteFinal` добавляет `server.fs.allow` на корень
  репо (иначе Vite fs.strict отрежет ../www). Известный источник отладки —
  закладываем время.
- `design-os/components/*.html` — сниппеты 11 паттернов из
  docs/design-system/patterns.md, помечены `status: educational` (живые страницы
  — истина, сниппеты — витрина).
- Stories: per-pattern (.card, .btn-primary, .price-row, .band-day,
  .band-espresso, .field+форма, .small-print, hero), с do/don't в каждом.

### Слой 2b — принудительные гейты (реально работают, python stdlib)

```
design-os/lints/lint-visual.py    ← в 16 страницах запрещён хардкод: hex-цвета,
                                    px-радиусы вне токенов (allowlist: механика _tw не здесь)
design-os/lints/lint-tokens.py    ← regen-дифф == 0 (см. выше)
design-os/lints/lint-parity.py    ← хедер/футер идентичны во всех страницах
design-os/lints/lint-adoption.py  ← % страниц, потребляющих var(--color-*) и классы
                                    AYOCIN; пишет governance/ADOPTION.md
```

Все вызываются одинаково: `design-os/lints/<файл>`; включаются в
[qa.md](../../common/qa.md) как обязательные гейты. Python stdlib — нет зависимостей.

### Слой 3 — governance и манифест (educational, кроме os.json)

- [`design-os/os.json`](../../../design-os/os.json) — машиночитаемый манифест: пути истины, зоны, гейты,
  agent-contract (какой файл для какой правки). Реально потребляется скиллом
  `ssq-design-system` и любыми агентами.
- [`design-os/governance/GOVERNANCE.md`](../../../design-os/governance/GOVERNANCE.md) — роли (Владелец = approver, агенты =
  исполнители), процесс правки токена → status: educational
- `CHANGELOG.md` — semver дизайн-системы, старт `1.0.0` (реально ведётся)
- `ADOPTION.md` — генерируемая метрика (реально)
- `figma-flow.md` — учебный разбор индустри-потока Figma Variables → Tokens
  Studio (DTCG) → Style Dictionary → артефакты, с диаграммой; помечен учебным

## Движение истины (после миграции)

```
правка значения  →  design-os/tokens/*.json  →  npm run tokens:build
                 →  www/styles/tokens.css    →  lint-tokens + lint-visual
                 →  CHANGELOG (semver)       →  commit
правка паттерна  →  живая страница (эталон)  →  сниппет в components/ (витрина)
```

## Файлы, затронутые снаружи design-os/

- [docs/qa.md](../../common/qa.md) — в гейты добавляются линтеры design-os
- [docs/design-system/index.md](../../common/design-system/index.md) — карта
  пополняется design-os/ + tokens.css становится «генерируемым»
- скилл ssq-design-system, README, docs/memory.md — синхронизируются
- [docs/design-system/tokens.md](../../common/design-system/tokens.md) — остаётся
  рукописным (роли), значения по-прежнему в CSS

## Границы и риски

- npm install (~200 МБ node_modules) — только в design-os/, в [`.gitignore`](../../../.gitignore);
  прод не затронут: rsync `www/` как был.
- Storybook-сниппеты могут отстать от живых страниц → mitigated: lint-parity
  не проверяет сниппеты; в README помечено «сниппет — витрина, не истина».
- Учебные части не имитируются как боевые — везде явная метка `educational`.

## Критерии приёмки

1. `npm run tokens:build` из чистого клона создаёт tokens.css **побайтово
   идентичный коммиту в новом (генерированном) форматировании**; исход
   миграции — см. чеклист выше, байтовое совпадение со старым рукописным
   файлом не требуется.
2. Все 4 линтера зелёные; lint-visual краснеет при подсовывании хардкода —
   механика: фикстура `lints/fixtures/hardcoded.html` с заведомо грязной
   строкой, запуск на указанной копии tmp-каталога.
3. Storybook запускается (`npm run storybook`), истории видят токены из
   prod-файла (fs.allow-фикс из слоя 2); проверка: computed style сниппета
   `--color-bg` = `#fcf6ec`.
4. Прод-вёрстка не меняется ни на пиксель: метод миграции 2026-12-10 —
   computed styles живых страниц (body/band-day/band-espresso/радиусы/шрифты)
   сверяются до и после + скриншот-дифф трёх контрольных страниц.
5. os.json читаем скриптом: `lints/lint-tokens.py` валидирует манифест
   (пути истины, гейты) до прогона остальных линтеров.
6. Node: pinned по `.nvmrc` в design-os/ (актуальный LTS, фиксируется при
   установке).
