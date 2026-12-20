# Phase 1: Данные и каркас услуг (перепланирование) - Pattern Map

**Mapped:** 2026-12-21
**Files analyzed:** 14 (11 страниц скоупа + SKILL.md/субагент + VALIDATION-контракт)
**Analogs found:** 14 / 14 — все файлы правятся, не создаются; аналоги — живые файлы того же скоупа

## Файлы все — модификация, создание новых НЕ ожидается

Единственный «новый» артефакт фазы — уже существующие `.claude/skills/ssq-add-service-content/SKILL.md` и `.claude/agents/functional-admin.md` (созданы и закоммичены раньше); фаза их не пишет, только прогоняет.

## File Classification

| Файл (все существуют, правятся) | Role | Data Flow | Эталон-аналог | Match |
|---|---|---|---|---|
| `www/services/elektromontazh/{zamena-provodki,razvodka-elektriki}/index.html` | страница услуги (шаблон) | static content | `zamena-provodki/index.html` — эталон сам | exact |
| `www/services/elektromontazh/{zamena-rozetok-vyklyuchateley,ustanovka-shchita,podklyuchenie-plit-i-tehniki}/index.html` | страница услуги (2 секции правки: цена + шаблон) | static content | `zamena-provodki/index.html:2` | exact |
| `www/services/umniy-dom/{umnoe-rele-osvescheniya,umnye-rozetki,umnyy-termostat}/index.html` | страница услуги (цена + шаблон) | static content | `zamena-provodki/index.html:2` | exact |
| `www/services/umniy-dom/umnyy-dom-pod-klyuch/index.html` | страница услуги (только шаблон, цена уже «по смете») | static content | `zamena-provodki/index.html:2` | exact |
| `www/services/elektromontazh/index.html` | посадочная направления (nav-оглавление price-row) | static content | сам страница — эталон Навигатора (patterns.md:13) | exact |
| `www/services/umniy-dom/index.html` | посадочная направления | static content | `www/services/elektromontazh/index.html` | exact |
| `www/services/index.html` | обзорная (card-паттерн) | static content | сама страница — эталон (patterns.md:17) | exact |
| `www/index.html` | главная — **ВНЕ скоупа (Phase 2)**; D-01 не покрывает; только контрольная фикcация расхождения 7×«от … ₽» в отчёте | — | — | n/a |
| `docs/test-case.md`, `docs/qa.md` | UAT-контракты | static content | сами файлы; правки только если приёмка выявит пробел | exact |
| `.planning/phases/01-.../01-VALIDATION.md` | validation-контракт | — | перезаписана уже (D-11) | done |

Все пути git-трекед (проверено `git ls-files`, 2026-12-21); зеркал в скоупе нет.

## Pattern Assignments

### Шаблон 9 страниц услуг (батчи 1–2)

**Эталон:** [www/services/elektromontazh/zamena-provodki/index.html](../../../www/services/elektromontazh/zamena-provodki/index.html) (весь HTML — строка 2, файлы однострочные)

Единый тонкий шаблон: `<head>` (canonical, AYOCIN-шрифты, `/styles/app.css`) → пилл-хедер → `<section class="shell mt-6 sm:mt-10">` → breadcrumb `small-print` → `<header class="mb-10 max-w-2xl">` с `h1`/`lead`/ценой → hairline → CTA `btn-primary` → колофон-футер.

**Ключевые фрагменты эталона (строка 2):**

Breadcrumb + заголовочный блок + цена:
```html
<p class="small-print mb-6"><a href="/services/elektromontazh/" class="text-text-muted no-underline">Все услуги направления</a></p>
<header class="mb-10 max-w-2xl"><h1>Замена проводки</h1>
<p class="lead mt-5">Замена старой проводки под ключ: демонтаж, монтаж, тест линий и протокол</p>
<span class="small-print">по смете</span></header>
<div class="mt-10 border-t border-line"></div>
<a href="/contacts/" class="btn btn-primary mt-2 inline-flex no-underline">Получить расчёт</a>
```

Целевая форма цены (единственно допустимая, D-01):
```html
<span class="small-print">по смете</span>
```
Правка = замена содержимого `<span class="small-print">` / `<b>` («от 800 ₽» → «по смете»), классы и обёртки не трогать (Pitfall 2 RESEARCH).

**lint-anatomy маркер** [design-os/os.json](../../../design-os/os.json), `anatomy.markers.price-value`:
`"price-value": "по смете|от\s[0-9][^<]{0,15}₽"` — regex допускает обе формы, поэтому линтер цену НЕ ловит; обязательна grep-свёрка `grep -rn 'от [0-9].*₽' www/services` → пусто.

**Фактические вхождения цен (grep 2026-12-21, из RESEARCH):**

| Страница | «от … ₽» | «по смете» |
|---|---|---|
| /services/elektromontazh/ | 6 (nav + секция, удвоение) | 4 |
| /services/umniy-dom/ | 6 | 2 |
| zamena-rozetok-vyklyuchateley, ustanovka-shchita, podklyuchenie-plit-i-tehniki | по 1 | 0 |
| umnoe-rele-osvescheniya, umnye-rozetki, umnyy-termostat | по 1 | 0 |
| razvodka-elektriki, zamena-provodki, umnyy-dom-pod-klyuch | 0 | 1 |
| /services/ (обзорная) | 0 | 0 |
| (вне скоупа) / | 7 | 3 |

### Посадочные направления (батч 3)

**Эталон:** [www/services/elektromontazh/index.html:2](../../../www/services/elektromontazh/index.html) — эталон паттерна «Навигатор» (patterns.md:13,16).

nav-оглавление с price-row (вхождения «от» сидят и в `<b>`, и в `<span>` секции — правятся оба):
```html
<nav aria-label="Услуги направления Электромонтаж" class="card mb-12 p-6 sm:p-7"><h2 class="text-xl">Что вы ищете?</h2>
<ul class="grid gap-2"><li><a href="#zamena-provodki" class="price-row no-underline">
<span class="small-print"> Замена проводки</span><b>по смете</b></a></li>…</ul></nav>
```
Секция услуги (та же строка 2):
```html
<section id="zamena-provodki" class="scroll-mt-28 border-t border-line pt-6">
<div class="flex items-baseline justify-between gap-6"><h2><a href="/services/elektromontazh/zamena-provodki/" class="text-text no-underline">Замена проводки</a></h2>
<span class="small-print">по смете</span></div>
<p class="mb-4 max-w-2xl text-text-muted">…</p>
<a href="/contacts/" class="btn btn-secondary mt-2 inline-flex no-underline">Получить расчёт</a></section>
```
Промежуточное состояние цены в nav — копировать как есть (одна `no-underline` — не баг, сверять по эталону):
```html
<li><a href="#zamena-rozetok-vyklyuchateley" class="price-row no-underline"><span class="small-print"> Замена розеток и выключателей</span><b>от 800 ₽</b></a></li>
```
→ правится только `<b>от 800 ₽</b>` → `<b>по смете</b>`.

Сверка якорей: каждый `id="<slug>"` секции имеет `href="#<slug>"` в nav (grep-свёрка RESEARCH п.3).

### Обзорная /services/ (батч 4)

**Эталон:** сама [www/services/index.html](../../../www/services/index.html) — эталон card-паттерна (patterns.md:17). Правки скорее нулевые (Open Question 4 RESEARCH); задача = аудит + скрины.

## Shared Patterns

### Хедер/футер — единый на 16 страницах
Строки 1–2 любого файла www/; правка в одном файле = разрыв lint-parity. **В скоупе фазы НЕ трогать.** Сверка: `cd design-os && npm run lint` (lint-parity зелёный на бейзлайне 2026-12-21).

### Гейт-прогон после каждого батча
```bash
cd design-os && npm run lint
node .claude/helpers/site-map-build.cjs --check
grep -rn 'от [0-9].*₽' www/services        # ожидание: пусто
grep -rln 'по смете' www/services/*/*/index.html   # ожидание: все 9
node .claude/helpers/md-link-check.cjs <правленный md>
```

### Generated-файлы — руками не править
`www/styles/tokens.css` ([.claude/rules/style-tokens.md](../../../.claude/rules/style-tokens.md)), README-секция `site-map:begin` (site-map-build.cjs), `design-os/governance/ADOPTION.md` (lint-adoption перезаписывает дату — generated шум в diff).

### Анти-паттерн фазы
Сохранение содержимого (D-02): правится форма (классы/обёртки/цена), тексты не переписываются; нехватка контента для секции = секция не появляется (заглушки не писать). Diff батча не должен трогать тексты вне цены/обёрток.

## No Analog Found

Пусто — правятся только существующие файлы с живыми эталонами внутри того же скоупа.

## Metadata

**Analog search scope:** `www/` (11 страниц скоупа), `docs/design-system/patterns.md`, `design-os/os.json`, `.claude/rules/*`
**Files scanned:** ~8 прочтений/grep-прогонов
**Pattern extraction date:** 2026-12-21
