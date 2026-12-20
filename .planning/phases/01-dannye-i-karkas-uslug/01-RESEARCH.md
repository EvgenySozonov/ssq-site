# Phase 1: Данные и каркас услуг (перепланирование) - Research

**Researched:** 2026-12-21
**Domain:** статический каркас `www/` без сборки (ADR-003) + гейты Design OS + UAT по скриншотам
**Confidence:** HIGH — все ключевые утверждения проверены чтением файлов репозитория в этой сессии; внешние технологии фазе не нужны, новых пакетов нет. Прежнее содержимое этого файла (Astro 7.4, zod, vitest, lines.json, getStaticPaths) — история снятого каркаса, перезаписано целиком.

## Summary

Фаза почти целиком определена локальными контрактами: 16 статических страниц в `www/`, эталоны формы — [docs/design-system/patterns.md](../../../docs/design-system/patterns.md), автоматические гейты — 5 линтеров Design OS + `site-map-build.cjs --check` + grep-свёрки связности, ручной слой — приёмка владельца по скриншотам (ADR-008). Проверка текущего состояния (grep-аудит этой сессии): **все 5 линтеров сейчас зелёные**, карта сайта свежая (16 страниц), `lint-anatomy` пройден. Реальная работа фазы — (1) замена всех цен «от … ₽» на «по смете» внутри 11 страниц скоупа (18 вхождений на 8 страницах после свёрки 2026-12-21 — больше, чем одна страница розеток из формулировки D-01); (2) сверка шаблона девяти страниц услуг с эталоном и паттернами; (3) формальная приёмка REQ-growth-extensibility — скилл-контур уже существует и пробный прогон уже пройден.

Главная структурная находка: **девять страниц услуг — это один тонкий шаблон** (breadcrumb `small-print` → header с h1/lead/ценой → hairline → CTA `btn-primary`; FAQ и «шаги работ» отсутствуют на всех девяти — grep по `<section` даёт 1 секцию на каждой, по `<details>` — 0). Эталон «цена услуги „по смете“» в patterns.md — сама страница [zamena-provodki/index.html](../../../www/services/elektromontazh/zamena-provodki/index.html). Поэтому «выравнивание к эталону» для услуг — унификация этого шаблона и цен, а не достройка секций: добавлять hero/шаги/FAQ не из чего («сохранение содержимого» + правило «не сочинять» из скилла). «Где применимо» из D-02 трактуется так: для 9 услуг сейчас не применимо — это разрыв с буквальным чтением D-02 и вопрос владельцу (Open Question 2).

**Primary recommendation:** разбить фазу на 5 безопасных батчей — цены → шаблон услуг → посадочные → обзорная → финальные скрины; каждый батч закрывает прогоном 5 гейтов + `--check` + grep-свёрки; acceptance REQ-growth-extensibility закрывать контрольным прогоном скилла (операция B в worktree, без коммита), а не новыми файлами; `nyquist_compliant: false` до реальной приёмки владельца (D-11).

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

### Выравнивание страниц услуг
- **D-01:** Цены — только «по смете» на всех страницах скоупа; неподтверждённое
  «от 800 ₽» на странице розеток также становится «по смете» (правило честного
  копирайтинга; цифры владельцем не подтверждены).
- **D-02:** Структура страниц приводится к эталону
  [patterns.md](../../../docs/design-system/patterns.md) (hero, шаги работ,
  прайс-блок, FAQ где применимо) с **сохранением содержимого** — выравнивается
  форма, тексты не переписываются.
- **D-03:** Скоуп выравнивания — 11 страниц: 9 услуг + 2 посадочных направления +
  обзор `/services/`.
- **D-04:** Контроль результата — 5 гейтов Design OS + ручная приёмка владельца
  по скриншотам до/после; скриншоты собираются в отчёт фазы.

### Процедура добавления контента (скилл + subagent)
- **D-05:** Операционная процедура «добавить направление / добавить услугу»
  оформляется отдельным проектным скиллом `ssq-add-service-content`
  ([.claude/skills/ssq-add-service-content/SKILL.md](../../../.claude/skills/ssq-add-service-content/SKILL.md)) плюс subagent-определение
  «функциональный администратор» (`.claude/agents/`) — **Reversibility:**
  `reversible` — файловая правка, не контракт.
- **D-06:** Знания о добавлении контента переносятся в скилл; `docs/how-site-works.md`
  удаляется (решение владельца 2026-12-19) — карта URL↔файл генерируется скриптом
  `site-map-build.cjs` в README, дублей нет ([docs-truth](../../../.claude/rules/docs-truth.md)).
- **D-07:** Гейт скилла: полный прогон (5 линтеров Design OS + проверка ссылок +
  чек-лист qa.md) + скриншоты до/после; скилл завершается отчётом, приёмка —
  владелец по скринам.
- **D-08:** ADR-003 остаётся только строкой-указателем на скилл.

### UAT-контракт фазы
- **D-09:** Ручной UAT: форма (все 6 пунктов qa.md) + навигация по разделам
  услуг + FAQ-аккордеон.
- **D-10:** Подпись приёмки — только владелец, по скриншотам (desktop + ~400px);
  автоматические гейты — необходимое, но не достаточное условие.
- **D-11:** Новый [01-VALIDATION.md](01-VALIDATION.md): automated = 5 гейтов + линкер + grep-свёрки
  связности; manual = владелец по скриншотам; `nyquist_compliant: false` до реальной
  приёмки. Старый VALIDATION остаётся историческим (draft, не повышать).
- **D-12:** Состав скриншотов — 11 страниц скоупа до/после каждой правки +
  финальные `/` и `/contacts/` в финал фазы.

### Claude's Discretion
- Порядок правок страниц внутри фазы и разбиение на планы.
- Конкретный вид скриншот-набора (разрешения, полнота страницы).
- Формат grep-свёрок в VALIDATION (детализация шагов).

### Deferred Ideas (OUT OF SCOPE)
- Нет — обсуждение осталось в границах фазы. Подтверждение реальных «от»-цен
  вернётся при появлении подтверждённых цифр (правило честности, вне фазы).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| REQ-services-lines-hierarchy | `/services/` → направления → услуги; хедер/футер без расхождений (lint-parity) | Иерархия уже существует (16 страниц, карта в README); секция «Гейты и связность» даёт автоматические доказательства acceptance: lint-parity + `--check` + линкер; батчи разбиения — секция «Разбиение на безопасные правки» |
| REQ-growth-extensibility | Процедура добавления направления описана в скилле и воспроизводима без правок каркаса | Скилл + субагент уже существуют и закоммичены; формальное закрытие — контрольный прогон операции B (секция «Закрытие REQ-growth-extensibility») |
</phase_requirements>

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Выравнивание структуры 11 страниц | Статический слой `www/` (HTML) | — | Каркас без сборки: правка файла = правка сайта (ADR-003) |
| Автоматический контроль | Хост-инструменты репо (5 линтеров `design-os/`, node-хелперы) | — | Проверки требуют Node ≥22 + python3, но не выполняются в проде (Beget — без Node, ADR-001) |
| Карта URL↔файл и sitemap | Генератор [.claude/helpers/site-map-build.cjs](../../../.claude/helpers/site-map-build.cjs) | README (секция `site-map:begin`) | Генерируется из дерева `www/`, руками не править |
| Ценовая политика («по смете») | Статический слой (тексты страниц) | grep-гейт | Данные живут в HTML, не в JSON (lines.json — исторический, superseded ADR-003) |
| UAT-приёмка | Ручной слой (владелец по скриншотам) | Playwright-сцены (скилл webapp-testing) | ADR-008: автоматика необходима, не достаточна |
| Кросс-файловая синхронизация хедера/футера | lint-parity | grep-свёрка | Хедер/футер копированы в 16 файлов, расхождение = баг |

## Standard Stack

### Core (уже установлены и проверены — ничего не ставить)
| Инструмент | Версия | Назначение | Проверка |
|---------|---------|---------|--------------|
| Node | ≥22 (engine design-os); в окружении 26.7.0 | линтеры, `site-map-build.cjs` | [VERIFIED: design-os/package.json `"engines": {"node": ">=22"}` + `node --version` → 26.7.0, сессия 2026-12-21] |
| python3 | в окружении 3.14.7 | все 5 линтеров (`lints/*.py`), локальный сервер | [VERIFIED: python3 --version, сессия] |
| Style Dictionary | ^5.0.0 (уже в design-os) | генерация tokens.css — вне правок фазы | [VERIFIED: design-os/package.json] |

**Фаза не устанавливает зависимостей.** `npm install` не выполняется.

### Supporting
| Инструмент | Пurpose | Когда |
|---------|---------|--------------|
| [.claude/helpers/site-map-build.cjs](../../../.claude/helpers/site-map-build.cjs) (--check) | гейт свежести README-карты + sitemap.xml (qa.md п.6) | после структурных правок |
| [.claude/helpers/md-link-check.cjs](../../../.claude/helpers/md-link-check.cjs) | линкер изменённых `.md` (план, отчёт) | после правки любого md |
| Playwright MCP (скилл webapp-testing) | скриншоты 11 страниц до/после, desktop ~1280px + ~400px | каждый батч (D-04, D-12) |
| `python3 -m http.server 8000` (из `www/`) | локальный сервер для скринов и ручных сценариев | перед Playwright |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| grep-линкер HTML-ссылок | отдельный helper `.claude/helpers/html-link-check.cjs` | helper детерминирован и остаётся в гейтах, но это новый код; команда-конвейер — ноль кода (дискреция: формат grep-свёрок, D-11) |
| скриншоты Playwright MCP | ручные скрины владельца | MCP даёт воспроизводимый набор до/после; ручные — только финал после приёмки |

## Package Legitimacy Audit

**N/A** — фаза не устанавливает внешних пакетов; весь инструментарий уже в репозитории и проверен пробными прогонами. Новых npm/pypi-зависимостей нет; скилл `ssq-add-service-content` прямо запрещает установку («Деплой НЕ выполнять», зависимости не упомянуты).

## Architecture Patterns

### System Architecture Diagram

```
                         владелец (приёмка по скриншотам, D-10)
                               ▲ скрины до/после
                               │
  правка HTML 11 страниц ──► ГЕЙТ-КОНВЕЙЕР (локально) ──► git-коммит ──► (вне фазы) rsync → Beget
  www/services/**                │
  (batch 1..N)                   ├─ 5 линтеров: cd design-os && npm run lint
                                 │    (tokens → visual → parity → adoption → anatomy)
                                 ├─ node .claude/helpers/site-map-build.cjs --check
                                 ├─ линкер HTML: href="/…" ведёт на существующий файл
                                 ├─ линкер md: md-link-check.cjs <файл>
                                 └─ grep-свёрки: цены «по смете», отсутствие «от … ₽»
```

Вход = файловые правки; выход = зелёные гейты + скрин-отчёт; прод не затрагивается (выкат — Phase 4, скилл ssq-deploy-beget).

### Recommended Project Structure (затрагивается фазой)

```
www/
├── index.html                     # главная — ВНЕ скоупа (Phase 2), но см. Open Question 1
├── services/
│   ├── index.html                 # обзорная (эталон паттерна .card — сама страница)
│   ├── elektromontazh/
│   │   ├── index.html             # посадочная направления — ЭТАЛОН паттерна «Навигатор»
│   │   └── …(5 услуг)/index.html  # шаблон услуги; zamena-provodki — эталон «по смете»
│   └── umniy-dom/
│       ├── index.html             # посадочная (4 услуги)
│       └── …(4 услуги)/index.html
.claude/
├── skills/ssq-add-service-content/SKILL.md   # существующий runbook (D-05)
├── agents/functional-admin.md                # существующий субагент
└── helpers/site-map-build.cjs                # генератор карты/sitemap
design-os/  (линтеры и os.json — не трогать без смены контракта + бамп CHANGELOG)
```

### Pattern 1: Гейт-последовательность после каждого батча
**What:** фиксированный порядок проверок из скилла (шаг «Гейты»), одинаковый для любого батча.
**When to use:** после каждой правки страниц.
```bash
cd design-os && npm run lint                       # 5 гейтов [VERIFIED: design-os/package.json scripts.lint]
node .claude/helpers/site-map-build.cjs --check    # карта + sitemap
# линкер HTML (конвейер, см. Code Examples)
node .claude/helpers/md-link-check.cjs <правленный md>
```
Замеченный порядок важен: lint-anatomy перехватит сломанную структуру до того, как батч дойдёт до скринов.

### Pattern 2: Разбиение на безопасные правки (ответ на Q1)
Sлоуп фазы — 5 батчей, от наименее к наиболее структурным; каждый батч — отдельная задача с полным прогоном гейтов и скринами до/после:

| Батч | Содержимое | Страницы | Риск |
|------|-----------|----------|------|
| 0 | Аудит + скриншоты «до» (D-12) + grep-сверка структуры с patterns.md | 11 | нулевой (только фиксация) |
| 1 | Цены «от … ₽» → «по смете» (D-01) | 8 страниц, 18 вхождений (см. таблицу ниже) | низкий: меняется только текст `<b>`/`<span>`, классы не трогаются → price-value-маркер остаётся валиден |
| 2 | Унификация шаблона 9 страниц услуг по эталону zamena-provodki + порядок секций patterns.md | 9 | низкий-средний: все 9 уже одного шаблона (по 1 секции) — сверка и точечные выправления |
| 3 | Посадочные 2 направления: nav-оглавление (price-row → «по смете»), сверка с паттерном «Навигатор направления» | 2 | низкий |
| 4 | Обзорная `/services/`: сверка с card-паттерном (эталон — сама страница), правки скорее нулевые | 1 | нулевой |
| 5 | Финальные скрины 11 страниц + `/` и `/contacts/` (D-12), UAT-отчёт, приёмка владельца | — | нулевой |

Предложенный порядок осознанно ставит дешёвые однотипные правки (цены) раньше структурных: батч 1 снижает шум в скринах, батчи 2–3 уже видят «по смете» в эталонном виде.

### Anti-Patterns to Avoid
- **Сочинительство в выравнивании:** правка формы (паттерны, классы, порядок) — да; переписывание текстов — нет (D-02 «сохранение содержимого»; скилл: «нехватка текста — стоп и вопрос владельцу»).
- **Правка сгенерированных файлов руками:** [www/styles/tokens.css](../../../www/styles/tokens.css) ([style-tokens.md](../../../.claude/rules/style-tokens.md)), README-секция `site-map:begin` — правятся только генераторами.
- **Точечная правка хедера/футера:** если батч затрагивает их — синхронно во всех 16 страницах, иначе lint-parity красный; в скоупе фазы их трогать не нужно.
- **Апгрейд статуса старого VALIDATION:** 01-VALIDATION.md Astro-эпохи остаётся draft/историческим (D-11), новый контракт — новый файл.
- **Правка os.json «в обход»:** перестановка секций = правка os.json + минорный бамп CHANGELOG (patterns.md). Для скоупа фазы это не ожидается.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Проверка паритета хедера/футера | свой diff-скрипт | `lint-parity` (уже гейт) | сравнивает все 16 страниц, зелёный на бейзлайне [VERIFIED: прогон сессии 2026-12-21] |
| Проверка структуры страниц | свой HTML-парсер | `lint-anatomy` (os.json → anatomy) | контракты уже декларированы; зелёный на бейзлайне |
| Карта URL и sitemap | ручная правка README/sitemap | `site-map-build.cjs` (+ `--check`) | генерируется из дерева www/, гейт qa.md п.6 |
| Скриншоты | ручные скрины браузера | Playwright MCP / webapp-testing | воспроизводимые размеры ~1280/400px (D-10) |
| Процедура добавления страниц | improvisation | скилл ssq-add-service-content + субагент | уже написана, пробный прогон пройден |

**Key insight:** почти весь контроль фазы уже реализован в репозитории; работа планировщика — скомпоновать гейты в батчи, а не писать новые проверки.

## Runtime State Inventory

Фаза — выравнивание (refactor-lite), не rename/migration; категории перечислены явно:

| Category | Items Found | Action Required |
|----------|-------------|------------------|
| Stored data | None — БД/стора нет; sitemap.xml и README-карта — generated, под `--check`-гейтом | правки в www/ автоматически отражаются перегенерацией |
| Live service config | None — прод Beget не затрагивается (выкат Phase 4) | none |
| OS-registered state | None — pm2/launchd/планировщиков нет | none |
| Secrets/env vars | None — форма CGI и секреты вне скоупа (Phase 4, [ssq-deploy-beget](../../../.claude/skills/ssq-deploy-beget/SKILL.md)) | none |
| Build artifacts | `lint-adoption` при каждом прогоне перезаписывает дату в [design-os/governance/ADOPTION.md](../../../design-os/governance/ADOPTION.md) — это generated output, не ручная правка [VERIFIED: .trail/learnings/2026-12-17-docs-design-system-patterns-md-evgenysozonov.md] | не пугаться в diff; руками не править |

## Гейты и связность: покрытие acceptance REQ-services-lines-hierarchy (ответ на Q2)

Acceptance из REQUIREMENTS.md: «Посадочные обоих направлений и все их страницы услуг существуют и связаны: /services/ → направления → услуги; общие хедер/футер без расхождений (lint-parity)». Каждый пункт закрывается автоматикой:

| Пункт acceptance | Автоматическое доказательство | Команда | Точка отказа |
|------------------|-------------------------------|---------|--------------| 
| 16 страниц существуют | `[site-map-build] --check: ок (16 страниц…)` | `node .claude/helpers/site-map-build.cjs --check` | новая/удалённая страница без перегенерации карты |
| /services/ → направления → услуги связаны | линкер HTML (см. Code Examples) | конвейер grep+test (дискреция: helper) | битый href на любом файле www/ |
| хедер/футер без расхождений | lint-parity | `cd design-os && npm run lint` | правка хедера в одном файле |
| структура страниц | lint-anatomy (контракты os.json) | там же | сломанные/переставленные маркеры |

Бейзлайн 2026-12-21: все 5 гейтов зелёные, `--check` — 16 страниц ок [VERIFIED: прогон сессии]. Целевое состояние после фазы: те же гейты зелёные + grep-свёрка цен (нет «от … ₽» в скоупе) + скрин-отчёт.

Дополнительные grep-свёрки связности (формат — дискреция D-11):
1. Ценовое правило: `grep -rn 'от [0-9].*₽' www/services` — ожидание: пусто; `grep -rln 'по смете' www/services/*/*/index.html` — ожидание: все 9 страниц. Замечание: маркер `price-value` в os.json допускает обе формы, поэтому линтер ценовое правило НЕ ловит — grep обязателен.
2. Возвратные ссылки услуг на посадочные: `grep -rc 'href="/services/elektromontazh/"' www/services/elektromontazh/*/index.html` — по 1 на странице (breadcrumb).
3. Якорная согласованность посадочных: каждый `id="<slug>"` секции имеет якорь в nav-оглавлении (грепом по `#<slug>`).

## Закрытие REQ-growth-extensibility (ответ на Q3)

Требование (REQUIREMENTS.md): «процедура добавления направления описана в скилле SKILL.md и воспроизводима без правок „каркаса“». Фактическое состояние [VERIFIED: чтение сессии]:
- Скилл существует: [.claude/skills/ssq-add-service-content/SKILL.md](../../../.claude/skills/ssq-add-service-content/SKILL.md) — шаг 0, операции A (услуга) и B (направление), гейты, формат отчёта.
- Субагент существует: [.claude/agents/functional-admin.md](../../../.claude/agents/functional-admin.md).
- Пробный прогон пройден: «Пробный прогон в worktree прошёл: страница + карточки + карта + sitemap, гейты зелёные» [VERIFIED: .trail/learnings/2026-12-19-ssq-site-claude-helpers-site-map-evgenysozonov.md].

Что осталось для формальной приёмки (рекомендация):
1. **Контрольный (формальный) прогон** операции B «добавить направление» по скиллу в изолированном месте (worktree или временные файлы), с полным гейт-прогоном и отчётом по формату скилла — демонстрирует «воспроизводимость» на дату приёмки, без коммита в www/ (reversible по D-05).
2. Запись результата acceptance в отчёт фазы (строка «REQ-growth-extensibility: acceptance закрыт прогоном, артефакты — …»).
3. Убедиться, что ссылки в скилле живы (`md-link-check.cjs` по SKILL.md) — гейт 4 скилла это уже требует.

Никаких новых файлов «каркаса» писать не нужно — требование закрывается демонстрацией и записью, а не кодом.

## UAT-контракт (ответ на Q4)

Применимые к текущим страницам сценарии [docs/test-case.md](../../../docs/test-case.md):

| Сценарий test-case.md | Статус для этой фазы | Как проверять |
|-----------------------|----------------------|---------------|
| п.1 Статический каркас и карта (16 страниц, ссылки) | применим полностью | `find www -name "index.html" | wc -l` = 16; карта README; сервер + линкер |
| п.2 AYOCIN, структура, адаптивность | применим полностью | 5 гейтов; 400px без h-скролла (Playwright MCP); reduced-motion, клавиатура |
| п.3 Главная | вне скоупа (Phase 2), но финальный скрин `/` берётся (D-12) | визуальная регрессия «не поломали» |
| п.4 Направления и услуги | применим полностью (ядро UAT) | якоря nav, 5+4 услуг открываются, breadcrumb «Все услуги направления», CTA на /contacts/ |
| п.5 Контакты и форма | форма вне скоупа правок, но D-09 требует 6 пунктов qa.md «Форма» при UAT | прогон по чек-листу qa.md (6 пунктов); FAQ-аккордеон на /contacts/ (нативные `<details>` — [VERIFIED: test-case.md:41]) |
| п.6 Портфолио | вне скоупа | нет |
| п.7 Деплой и прод | Phase 4 | нет |

Скрин-набор (D-12, дискреция — разрешения): 11 страниц скоупа до/после каждой правки + финальные `/` и `/contacts/`; ширины ~1280px (desktop) и ~400px (мобильная) — согласованы с гейтом 5 скилла. Сервер: `cd www && python3 -m http.server 8000` → http://localhost:8000. Скрин-отчёт собирается в отчёт фазы (D-04); подпись — владелец (D-10).

## Validation Architecture

> `.planning/config.json` не существует → ключ `workflow.nyquist_validation` отсутствует → секция обязательна (treat as enabled).

### Test Framework
| Property | Value |
|----------|-------|
| Framework | Нет unit-фреймворка: автопроверки = 5 python-линтеров Design OS + node-хелперы + grep-свёрки (vitest/Playwright-автотесты удалены с Astro-каркасом, ADR-008) |
| Config file | design-os/package.json (script `lint`), os.json (anatomy); нового конфига не требуется — Wave 0 только на новый файл 01-VALIDATION.md |
| Quick run command | `cd design-os && npm run lint` (~секунды) |
| Full suite command | линтеры + `node .claude/helpers/site-map-build.cjs --check` + линкер HTML/HREF + `md-link-check.cjs` по правленым md + grep-свёрки цен |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| REQ-services-lines-hierarchy | иерархия /services/ связна, паритет хедера/футера | automated (linters + linker + --check) | `cd design-os && npm run lint && node .claude/helpers/site-map-build.cjs --check` + линкер | гейты есть; линкер — команда (✓) |
| REQ-services-lines-hierarchy | цены «по смете» в скоупе | automated (grep) | `grep -rn 'от [0-9].*₽' www/services` (пусто) | ✓ (команда из VALIDATION) |
| REQ-growth-extensibility | скилл воспроизводим | manual-demo | контрольный прогон операции B в worktree, отчёт по форме скилла | процедура есть (✓) |
| UAT D-09/D-10 | приёмка владельцем | manual-only (обоснование: ADR-008 — визуальная приёмка за владельцем по скринам) | сценарии test-case.md п.1/2/4 + qa.md «Форма» | ✓ |

### Sampling Rate
- **Per task commit:** `cd design-os && npm run lint` + точечные grep-свёрки батча
- **Per wave merge:** полный suite (линтеры + --check + линкер + md-link-check)
- **Phase gate:** полный suite зелёный + скрин-отчёт 11 страниц + приёмка владельца до `/gsd-verify-work`; `nyquist_compliant: false` до реальной приёмки (D-11)

### Wave 0 Gaps
- [ ] Новый контракт проверки в [01-VALIDATION.md](01-VALIDATION.md) (перезапись draft-истории, D-11)
- [ ] Решение по линкеру HTML в VALIDATION: документированная команда vs новый helper в [.claude/helpers/](../../../.claude/helpers/) (дискреция)
- Остальное покрытие существует — инфраструктура тестов не ставится.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node | линтеры, site-map-build, md-link-check | ✓ | 26.7.0 (≥22 по engine) | — |
| python3 | 5 линтеров, локальный сервер | ✓ | 3.14.7 | — |
| git, grep/find | свёрки, коммиты | ✓ | системные | — |
| Playwright MCP (webapp-testing) | скриншоты до/после | ✓ (скилл доступен) | — | ручные скрины владельцем (хуже воспроизводимость) |

**Missing dependencies with no fallback:** нет.
**Missing dependencies with fallback:** нет.
Шаг 2.6: внешних зависимостей сверх перечисленных фаза не требует; прод-инструментов (Beget, SSH) не касается.

## Common Pitfalls

### Pitfall 1: Ценовых «от … ₽» больше, чем одна страница розеток
**What goes wrong:** план правит только zamena-rozetok (буквальное чтение D-01) — 17 вхождений на 7 других страницах скоупа остаются.
**Why it happens:** формулировка D-01 называет конкретный пример; фактическая свёрка 2026-12-21 даёт 18 вхождений на 8 страницах скоупа (таблица ниже) + 7 на главной.
**How to avoid:** grep-свёрка цен как обязательный гейт батча 1; таблица вхождений → каждая правка в чек-листе.
**Warning signs:** `grep -rn 'от [0-9].*₽' www --include=index.html` не пустой после батча 1 (кроме www/index.html — Open Question 1).

### Pitfall 2: Слом маркера price-value при замене цены
**What goes wrong:** lint-anatomy сервиса требует `btn-primary` + `price-value`; небрежная правка текста может снести класс `small-print` или `<b>`.
**Why it happens:** маркер у os.json regex-овый: `"price-value": "по смете|от\s[0-9][^<]{0,15}₽"` [VERIFIED: design-os/os.json, ключ anatomy.markers.price-value; цитируется дословно], а «по смете» пишется строчными, без цифры — правка должна лишь заменить содержимое `<b>`/`<span>`, структуру не трогая.
**How to avoid:** правка текста по эталону zamena-provodki (там ровно `<span class="small-print">по смете</span>` — [VERIFIED: www/services/elektromontazh/zamena-provodki/index.html, строка 2, фрагмент `<header class="mb-10 max-w-2xl">…<span class="small-print">по смете</span></header>`]).
**Warning signs:** lint-anatomy красный после ценовой правки.

### Pitfall 3: Главная остаётся с «от … ₽» после выравнивания посадочных
**What goes wrong:** посадочные говорят «по смете», главная («Ориентиры по ценам») — «от 800 ₽ … от 3 500 ₽» (7 вхождений) — расхождение цен между страницами одного сервиса.
**Why it happens:** главная вне скоупа 11 страниц (Phase 2), D-01 покрывает только скоуп.
**How to avoid:** явное решение владельца (Open Question 1) до батча 1; скилл в принципе допускает правку главной (операция A, шаг 3).
**Warning signs:** вопрос в UAT «почему цены различаются».

### Pitfall 4: lint-adoption меняет файл за спиной
**What goes wrong:** в diff коммита неожиданно меняется [design-os/governance/ADOPTION.md](../../../design-os/governance/ADOPTION.md).
**Why it happens:** линтер при прогоне перезаписывает дату — generated output [VERIFIED: trail l-5f745f39].
**How to avoid:** не считать это рукой агента; руками не править; при коммите относить к generated-шуму.
**Warning signs:** diff ADOPTION.md без правок www/.

### Pitfall 5: Переписывание содержимого вместо формы
**What goes wrong:** агент «улучшает» тексты услуг при унификации шаблона.
**Why it happens:** тонкий шаблон подталкивает «дописать» секции.
**How to avoid:** D-02 сохранение содержимого; нехватка контента для секции = секция не появляется (скилл: стоп и вопрос владельцу, заглушки не писать).
**Warning signs:** diff батча 2 затрагивает тексты вне цены/обёрток.

### Pitfall 6: Якоря nav считать «страницами» в линкере
**What goes wrong:** линкер ругается на `href="#zamena-provodki"`.
**How to avoid:** линкер проверяет только href с ведущим `/`; якоря сверяются отдельной свёркой (id ↔ `#slug`).

## Code Examples

### Линкер внутренних HTML-ссылок (команда-конвейер, формат — дискреция D-11)
```bash
# Source: qa.md п.2 (grep-метод), оформлен в детерминированный конвейер; запуск из корня репо.
# Проверен прогоном в сессии 2026-12-21 до и после исправления фолбэка на прямой файл,
# включая ловлю favicon.ico/favicon.svg/styles/app.css (href без /index.html).
grep -rhoE 'href="/[^"#?]*"' www --include=index.html \
 | sed -E 's/^href="//; s/"$//' | sort -u \
 | while IFS= read -r p; do
     rel="${p#/}"                                   # "/" -> "" (корень = www/index.html)
     if [ -z "$rel" ]; then f="www/index.html"; else f="www/${rel}/index.html"; fi
     [ -f "$f" ] || [ -f "www/${rel}" ] || echo "BROKEN: $p"
   done
```
Замечания: `#`-якоря исключены шаблоном (`[^"#?]*`); `tel:` не попадает (не начинается с `/`); второй фолбэк обязательный — на статических страницах есть ссылки на ресурсы, а не только на `index.html` (`/favicon.ico`, `/favicon.svg`, `/styles/app.css` — реальный кейс, пойманный прогоном без фолбэка); ожидание — пустой вывод (0 битых).

### Замена цены «от … ₽» → «по смете» (эталон формы)
```html
<!-- было (zamena-rozetok, сессия 2026-12-21): -->
<span class="small-print">от 800 ₽</span>
<!-- стало (форма эталона zamena-provodki, строка 2): -->
<span class="small-print">по смете</span>

<!-- в nav-оглавлении посадочной (price-row, эталон elektromontazh/index.html): -->
<li><a href="#zamena-rozetok-vyklyuchateley" class="price-row no-underline">
  <span class="small-print"> Замена розеток и выключателей</span><b>по смете</b></a></li>
```

### Фактическая таблица ценовых вхождений (сессия 2026-12-21, свёрка grep)
| Страница скоупа | «от … ₽» | «по смете» |
|---|---|---|
| /services/elektromontazh/ (посадочная) | 6 | 4 |
| /services/umniy-dom/ (посадочная) | 6 | 2 |
| zamena-rozetok-vyklyuchateley | 1 | 0 |
| ustanovka-shchita | 1 | 0 |
| podklyuchenie-plit-i-tehniki | 1 | 0 |
| umnoe-rele-osvescheniya | 1 | 0 |
| umnye-rozetki | 1 | 0 |
| umnyy-termostat | 1 | 0 |
| razvodka-elektriki | 0 | 1 |
| zamena-provodki | 0 | 1 |
| umnyy-dom-pod-klyuch | 0 | 1 |
| /services/ (обзорная) | 0 | 0 |
| (вне скоупа) / | 7 | 3 |

Замечание: на посадочных посадочная величина «от» с удвоением (nav + секция) — обе инкарнации правятся в батчах 1 и 3.

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Astro 7.4 SSG, lines.json + zod, vitest-гейт | статический HTML в www/ без сборки | 2026-12-09 (ADR-003) | вся Astro-исследовательская база фазы снята; правки = файлы |
| «от … ₽» как ориентиры | «по смете» до подтверждённых цифр | 2026-12-19 (D-01, честный копирайтинг) | замене подлежат и прежние цифры |
| docs/how-site-works.md | карта README (site-map-build.cjs) | 2026-12-19 (D-06) | один факт — одно место |

**Deprecated/outdated:** lines.json-контракт (DEC-lines-contract — исторический), Astro-гейты (check/lint/vitest), старый 01-VALIDATION.md и старый RESEARCH (история в git).

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Playwright MCP доступен в сессиях исполнения (скриншоты) — подтверждено только из CONTEXT.md/qa.md, живой прогон браузера в исследовании не выполнялся | Environment Availability / UAT | скрин-набор делается вручную владельцем — потеря воспроизводимости, не блокер |
| A2 | «Где применимо» (D-02) для героев/шагов/FAQ на 9 услугах трактуется как «не применимо без нового контента от владельца» | Summary / Open Questions | если владелец ждёт «богатые» страницы услуг — батч 2 вырастет в контентную работу и потребует его текстов |
| A3 | Формальный контрольный прогон скилла в worktree считается достаточным доказательством acceptance REQ-growth-extensibility | Закрытие REQ-growth-extensibility | приёмку может потребовать на прод-подобных файловых правках — тогда прогон повторяется в основном чекауте до коммита |

## Open Questions (RESOLVED 2026-12-21 — каждый вопрос имеет разрешающий механизм в планах)

1. **Цены «от … ₽» на главной (7 вхождений, вне скоупа)**
   - Что мы знаем: D-01 покрывает 11 страниц; главная — Phase 2; после батча 1 посадочные говорят «по смете», главная — цифры.
   - Непонятно: править ли «Ориентиры по ценам» в Phase 1 (одна микро-правка) или ждать Phase 2.
   - Рекомендация: спросить владельца чекпоинтом; по умолчанию — не трогать (скоуп D-03), но зафиксировать расхождение в отчёте фазы.
   - **RESOLVED →** Task 3 плана [01-04-PLAN.md](01-04-PLAN.md): блокирующий `checkpoint:decision` владельцу (авто-опция home-out-of-scope = D-03; альтернатива home-fix-now). Исход, гейты/скрины (при правке) или расхождение (7 ориентиров — вход Phase 2) фиксируются в 01-04-SUMMARY.md и переносятся в отчёт фазы — Task 2 плана [01-08-PLAN.md](01-08-PLAN.md).
2. **Трактовка D-02 «где применимо»** для секций hero/шаги/FAQ на страницах услуг (сейчас контента нет)
   - Рекомендация: чекпоинт владельцу с предложением A2 (богатые секции — когда появятся тексты; сейчас выравнивается текущий шаблон).
   - **RESOLVED →** принята трактовка A2 как flagged assumption ASM-05-a плана [01-05-PLAN.md](01-05-PLAN.md): для 9 страниц услуг hero/шаги/FAQ сейчас не применимы — эталон самого тонкого шаблона zamena-provodki; «богатые» секции — отдельная контентная работа при появлении текстов владельца (PROH-05-a: без текста секция не появляется). Дискреция планировщика в границах D-02 («сохранение содержимого») — чекпоинт не требуется.
3. **Формат линкера HTML** — команда-конвейер в VALIDATION или новый helper `.claude/helpers/html-link-check.cjs`
   - Дискреция планировщика (D-11); helper надёжнее и остаётся гейтом, команда — ноль нового кода.
   - **RESOLVED →** дискреция (D-11) решена: выбрана **команда-конвейер, ноль нового кода** — стоит гейтом в verify-блоках планов [01-04-PLAN.md](01-04-PLAN.md) (Task 1, демонстрация на бейзлайне — закрытие Wave 0), [01-05-PLAN.md](01-05-PLAN.md), [01-06-PLAN.md](01-06-PLAN.md), [01-08-PLAN.md](01-08-PLAN.md); в [01-VALIDATION.md](01-VALIDATION.md) — Per-Task Map (01-0X-04, конвейер из RESEARCH «Покрытие acceptance»). Новый helper в `.claude/helpers/` не создаётся.
4. **Нужны ли правки вообще на обзорной /services/**
   - Текущая страница сама является эталоном card-паттерна и формально без дефектов; батч 4 может свестись к аудиту + скринам «после».
   - **RESOLVED →** авторизовано как flagged assumption ASM-06-b плана [01-06-PLAN.md](01-06-PLAN.md): исход «аудит + скрины после, выправлений нет» — валидный результат батча 4, фиксируется постранично в 01-06-SUMMARY.md (сверка, а не правка).

## Sources

### Primary (HIGH confidence)
- Чтение файлов репо в сессии 2026-12-21 (все перечисленные): [docs/design-system/patterns.md](../../../docs/design-system/patterns.md), [docs/qa.md](../../../docs/qa.md), [docs/test-case.md](../../../docs/test-case.md), [docs/adr/ADR-003-static-website-no-build.md](../../../docs/adr/ADR-003-static-website-no-build.md), [docs/adr/ADR-008-quality-gates.md](../../../docs/adr/ADR-008-quality-gates.md), [design-os/os.json](../../../design-os/os.json), [design-os/package.json](../../../design-os/package.json), [.claude/skills/ssq-add-service-content/SKILL.md](../../../.claude/skills/ssq-add-service-content/SKILL.md), [.claude/agents/functional-admin.md](../../../.claude/agents/functional-admin.md), [.claude/rules/style-tokens.md](../../../.claude/rules/style-tokens.md), .trail/learnings/2026-12-17-, 2026-12-19- (3 записи), страницы www/ (grep- и Read-прогоны), README (site-map:begin)
- Прогоны сессии: `cd design-os && npm run lint` — 5/5 зелёные; `site-map-build.cjs --check` — 16 страниц ок; price-grep свёрки (таблица выше)

### Secondary (MEDIUM confidence)
- .planning/REQUIREMENTS.md, .planning/STATE.md, 01-CONTEXT.md (текст требований и решений; планировочные артефакты)

### Tertiary (LOW confidence)
- Прежнее содержимое 01-RESEARCH.md / 01-VALIDATION.md (Astro-эпоха) — только как история снятого каркаса

## Metadata

**Confidence breakdown:**
- Стек и гейты: HIGH — всё локально, проверено прогонами
- Разбиение батчей: HIGH — основано на grep-свёрке фактического состояния страниц
- UAT: HIGH-MEDIUM — сценарии читаны; живой Playwright-прогон не выполнялся (A1)
- REQ-growth-extensibility: HIGH — скилл/субагент/пробный прогон подтверждены чтением и learnings

**Research date:** 2026-12-21
**Valid until:** ~2027-01-20 (стабильные локальные контракты; при появлении текстов владельца для услуг — пересмотр батчей 2/UAT)
