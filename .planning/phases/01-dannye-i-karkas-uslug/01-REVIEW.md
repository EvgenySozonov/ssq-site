---
phase: 01-dannye-i-karkas-uslug
reviewed: 2026-12-21T00:00:00Z
depth: standard
files_reviewed: 8
files_reviewed_list:
  - www/services/elektromontazh/index.html
  - www/services/elektromontazh/zamena-rozetok-vyklyuchateley/index.html
  - www/services/elektromontazh/ustanovka-shchita/index.html
  - www/services/elektromontazh/podklyuchenie-plit-i-tehniki/index.html
  - www/services/umniy-dom/index.html
  - www/services/umniy-dom/umnoe-rele-osvescheniya/index.html
  - www/services/umniy-dom/umnye-rozetki/index.html
  - www/services/umniy-dom/umnyy-termostat/index.html
findings:
  critical: 0
  warning: 1
  info: 2
  total: 3
status: issues_found
---

# Phase 01: Code Review Report (план 01-04 — цены «по смете», 8 страниц)

**Reviewed:** 2026-12-21
**Depth:** standard
**Files Reviewed:** 8 (+ эталон zamena-provodki для сверки)
**Status:** issues_found (критических находок нет)

## Summary

Ревью скоупа плана [01-04-PLAN.md](01-04-PLAN.md): 18 ценовых слотов 8 страниц заменены на «по смете». **Критических находок НЕТ.**

Фактические диффы фазы (коммит 2148c0e — трассёр, 61dcbe0 — разгон) проверены построчно: правки строго внутри ценовых слотов, обёртки (`span.small-print` / `b`), классы, h1/lead, якорные ссылки nav и хедер/футер не изменены. Автом-гейты фазы перепрогнаны при ревью: lint 5/5 зелёные, `--check: ок (16 страниц, sitemap актуален)`, линкер внутренних HREF — 0 битых.

Автоматические сверки:
- Остатки старых цен: 0 вхождений `от …₽` (включая NBSP-форму `от[\u00A0]?[0-9]…₽`) по всему `www/services`; 0 символов `₽` во всех 8 файлах скоупа.
- Слоты «по смете»: 9/9 страниц услуг; nav-слоты посадочных — 5 `<b>` (elektromontazh) и 4 (umniy-dom) — сходится с бейзлайном.
- Якоря nav: все `href="#…"` соответствуют существующим `id` секций на обеих посадочных (5 и 4 пар), битых якорей нет.
- Внутренние ссылки посадочных на страницы услуг (`/services/elektromontazh/razvodka-elektriki/`, `/services/umniy-dom/umnyy-dom-pod-klyuch/` и остальные) — целевые страницы существуют, 8/8 новых страниц достижимы со своих посадочных (иерархия /services/ → направления → услуги соблюдена).
- Sitemap: все 8 страниц присутствуют.
- Экранирование: неэкранированных `<`/`>` в текстах нет; баланс тегов на всех страницах корректен.
- SEO-канон (title/description/canonical) подстраниц идентичен по форме эталону zamena-provodki (canonical `https://smart-square.ru/…` 9/9, слэш-конец, заголовок «Услуга — Направление: Умный квадрат»).
- Диффы против git-истории: посторонних правок (тексты, alt, классы) в ценовых слотах нет.

Известные вне-фазные наблюдения (не правились фазой и не должны были): расхождение цен главной (решение владельца `home-out-of-scope`, зафиксировано в [01-04-SUMMARY.md](01-04-SUMMARY.md)) и тестовые контактные данные из [CONCERNS.md](.planning/codebase/CONCERNS.md) (см. IN-02).

## Critical Issues

— нет.

## Warnings

### WR-01: Прод-расхождение цен: страницы услуг говорят «по смете», главная показывает 7 ориентиров «от … ₽»

**File:** `www/index.html` (вне скоупа фазы; контекст — все 8 файлов скоупа)
**Issue:** После батча 1 все страницы `www/services` говорят «по смете», тогда как блок главной «Ориентиры по ценам» содержит 7 цен старой формы (`от 800 ₽`, `от 1 500 ₽`, `от 1 800 ₽`, `от 2 500 ₽`, `от 3 500 ₽`, `от 12 000 ₽` ×2). Посетитель живого сайта видит рассинхрон цен между страницами одного сервиса до Phase 2. Состояние осознанно принято владельцем (checkpoint Task 3, исход `home-out-of-scope`, locked D-03) и зафиксировано в [01-04-SUMMARY.md](01-04-SUMMARY.md) как вход Phase 2 — ревью это подтверждает. Помечено как WARNING-реминдер: расхождение должно закрыться в Phase 2 и не должно потеряться при перепланировании.
**Fix:** Устраняется в Phase 2 (переписывание главной). Контроль: в фазовом плане Phase 2 должен фигурировать пункт «цены главной → „по смете“ или подтверждённые цифры»; гейт — `grep -rE 'от[\u00A0 ]?[0-9][^<]{0,15}₽' www` → 0 вхождений по всему `www/`.

## Info

### IN-01: Неэкранированные амперсанды в URL Google Fonts

**File:** `www/services/elektromontazh/zamena-rozetok-vyklyuchateley/index.html:1` (то же во всех 9 страницах услуг — пре-существующее, эталон zamena-provodki идентичен)
**Issue:** `<link rel="stylesheet" href="…css2?family=Manrope:wght@400;500&family=Azeret+Mono:wght@500&display=swap">` — амперсанды в URL не экранированы (`&amp;`). Браузеры корректно толкуют, рендеру ничего не угрожает, но формально это невалидный HTML (HTML5-валидатор — warning).
**Fix:** При следующем касании head (правки фавиконок/шрифтов по всему набору): `&amp;` вместо `&` в href Google Fonts, во всех 16 страницах разом (правка head-слоя — только по всему набору).

### IN-02: Тестовые контактные данные в общем хедере/футере

**File:** `www/services/elektromontazh/index.html:2` (и единообразно все страницы — хедер/футер не в скоупе фазы)
**Issue:** Телефон `+7 (915) 123-45-67` в хедере — тестовое значение (зарегистрировано в [CONCERNS.md](.planning/codebase/CONCERNS.md)). Фаза по контракту хедер/футер не трогала (lint-parity 16/16), находка не является дефектом батча, но блокер выката: до деплоя контактные данные всех страниц должны быть заменены на реальные.
**Fix:** Замена по всему набору 16 страниц разом (правка хедер/футер — только атомарно по всем страницам) + прогон lint-parity.

---

## Проверки, не давшие находок (для трассируемости)

- grep-гейт цен `от [0-9][^<]{0,15}₽` по `www/services` → 0.
- `grep -c '₽'` по всем 8 файлам скоупа → 0.
- Якорные ссылки nav: 5 (elektromontazh) и 4 (umniy-dom) — unchanged; все цели `id` существуют.
- Линкер внутренних HREF по всему `www/` → 0 BROKEN.
- `node .claude/helpers/site-map-build.cjs --check` → ок (16 страниц, sitemap актуален).
- `cd design-os && npm run lint` → 5/5 зелёные (tokens, visual, parity, adoption, anatomy).
- HTML-баланс тегов на 9 страницах услуг → ошибок нет.
- Сверка ценовых слотов с эталоном [patterns.md](docs/design-system/patterns.md) → соответствие («по смете» без цифры; `.price-row` только на посадочных).
- WINDOWS.md: 1 open-отклонение (id 1, lint-tokens worktree) — не связано с 01-04; на ревью скоупа не влияет.

_Reviewed: 2026-12-21_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_
