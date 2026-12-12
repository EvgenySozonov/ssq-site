---
title: "Эталоны паттернов SSQ: прайс-блок только на главной, форма и FAQ — только на /contacts/"
author: EvgenySozonov
date: 2026-12-10
branch: main
cost: { minutes: 86, tokens: 16187755 }
id: l-7e0fbda2
scope: repo
status: active
src: agent
touches:
  - docs/how-site-works.md
  - www/index.html
  - www/services/elektromontazh/zamena-provodki/index.html
  - www/contacts/index.html
  - README.md
  - docs/design-system/guidelines.md
  - docs/design-system/index.md
  - docs/design-system/patterns.md
  - docs/design-system/tokens.md
  - docs/memory.md
---

## Decided
Повторяющиеся UI-паттерны получили по одному файлу-эталону в разделе
«Эталоны паттернов» в docs/how-site-works.md. Правка паттерна сверяется с
эталоном, в остальные места переносится копированием по grep-перечню, не по
памяти; reason: после снятия Astro нет сборки и сниппет-словаря, поэтому
единственный pointer паттерна — живая страница с ним.
Дизайн-система SSQ переложена в docs/design-system (index/tokens/guidelines/patterns),
токены — в www/styles/tokens.css, класс-слой — в www/styles/app.css; компилят
_baseLayout/*.css удалён, href 16 страниц переключены. reason: владелец заказал
«лучшие традиции без дублей» и выбрал полный вариант (код + доки) из трёх предложенных.
Сборка токенов SSQ переехала в design-os/: источник истины — DTCG-JSON
(design-os/tokens/*.json), tokens.css — генерируемый артефакт (Style Dictionary 5,
`usesDtcg: true`, camel→kebab собственной заменой в formatter, т.к. name/kebab
не кебабляет camelCase-сегменты). Механика Tailwind (--text-*, --spacing…) вошла
в генерацию через tailwind-base.json raw-passthrough, НЕ через словарь DTCG —
потому что Tailwind-имена двойным тире (--text-sm--line-height) из путей SD
не получаются. Причина: utilities app.css читают var(--spacing)/var(--text-*)
напрямую — без механики прод ломается. reason: владелец заказал полный
инду стриальный стек (учебный режим), force-reformat tokens.css принят как
новый эталон, эквивалентность = value-set дельта + computed styles.
Обязательная структура страниц задана данными в design-os/os.json (anatomy:
маркеры-регексы + required-списки по типам страниц), принуждается пятым гейтом
lint-anatomy.py. Порядок секций проверяется только на главных осях главной
(photo-frame → band-day → price-row → band-espresso). Причина: в безсборочном
статике нет шаблон-компонентов, поэтому размещение принуждается контрактом-данными
(аналог content-model CMS-мира), а не компиляцией. Осознанная перестановка секций =
правка os.json + минорный бамп CHANGELOG, красный линтер = сигнал принять решение.

## Tried and ruled out
- Справочная страница со сниппетами — fails: дублирует живые страницы и
  расползается от них при каждой правке, otherwise в репо появились бы две
  копии одного паттерна.
- Держать карту классов в голове, без переписи — fails: перепись grep'ом
  нашла противоречащие ожиданиям факты ( ниже), потому память здесь врёт.
- Править токены в таблице doc-а при живом компиляте (не извлекать) — fails:
  таблица не была бы источником, значения правились бы вслепую в минификате,
  otherwise врёт структура «роли ≠ значения».
- Оставить имя _astro/ (извлечь токены, не переименовывать) — ruled out владельцем:
  половина честности, имя продолжает врать о происхождении.
- Генерить имена var-ов через словарь DTCG для механики — fails: составные
  имена вида --text-sm--line-height не выражаются путями DTCG (одинарные тире).
- Байтовая идентичность с рукописным tokens.css — fails: SD не воспроизводит
  минифицированное форматирование; кастомный подгон — хрупко.
- Свой мини-генератор вместо Style Dictionary — ruled out владельцем: теряется
  индустриальный инструмент, цель учебная.
- Слияние docs/design-system и design-os в одну папку — ruled out: разбивает
  repo-конвенцию «все доки в docs/», churn 10-ков файлов без выгоды; индустрия
  (Carbon/Polaris/Material) разводит docs-site и платформу по слоям в монорепо.
- Схема «все услуги показывают только 'по смете'» — fails: линтер поймал, что 6/9
  страниц услуг показывают конкретные цены; контракт уточнён на маркер
  price-value ('по смете|от\s[0-9]…₽').
- Вшитая в артефакт дата сборки — fails: lint-tokens ловил нестабильный regen
  между днями; дата убрана из генератора, истина дат — CHANGELOG.
- Разделить anatomy и os.json на отдельный файл — ruled out: манифест остаётся
  единственной входной точкой для агентов, линтер валидирует его целиком.

## Watch out
- `.price-row` only в www/index.html и www/services/*/index.html — потому что
  страницы услуг выводят цену иначе: www/services/elektromontazh/zamena-provodki/index.html
  и аналоги содержат только текст «по смете», разметки цены там нет.
- `.price-block`, `.hero`, `.band-day`, `.band-espresso` — только в www/index.html;
  форма `data-contact-form`, FAQ-аккордеон и эталон `.btn-primary` — только в
  www/contacts/index.html; reason: переносы копированием на других страницах
  не делались. Прежде чем править паттерн: `grep -rln "<класс>" www --include=index.html`.
- Таблица эталонов указывает только на существующие файлы www/ — при удалении
  страницы строку из таблицы убрать, otherwise мёртвая ссылка (правило активных
  ссылок от 18.11).
- При извлечении токенов без сборки единственная защита — проверка множеств
  token=значение (regex по старому файлу против нового разбиения) + computed
  styles из живой страницы и скриншоты до/после. В 2026-12 проходе: 40
  определений, `#fcf6ec`/`#fdf0c7`/`#2c2722`/радиусы/Manrope 500 — совпали.
- --tw-* (10 машинных) остаются в app.css намеренно — это механика Tailwind,
  не design-токены; верификатор-набор должен исключать их, иначе ложная разница.
- CSS @import обязан стоять первым statements-ом файла: @import после @layer
  блока невалиден — в app.css он вставлен сразу после лицензионного комментария.
- --color-wash-peach / --color-stone в токенах сайта НЕТ (референс-значения,
  не реализованы) — не искать их в tokens.css.
- cat-heredoc для многофайловых правок .md ненадёжен (прошлый слип концевика);
  batch-правки — python-скриптом.
- lint-tokens.py валидирует os.json (truth-пути, гейты) при каждом прогоне —
  новый truth-путь без файла ос-манифеста уронит линтер, это фича.
- Механика и --text-* не дизайн-токены: править синхронно с app.css, lint не
  считает их в value-set-дельту.
- Storybook 8.6.19 html-vite требует react+react-dom в devDeps (dev падал с
  unresolved react) и viteFinal server.fs.allow на корень репо — ../www иначе
  отрезан fs.strict. Запуск CI=1 STORYBOOK_CRASH_REPORTS=false, иначе
  интерактивный промпт крашрепортов рвёт пайп.
- node_modules/build/storybook-static/design-os/storybook-dev.log вне git;
  критерий 1 (regen==committed) считается по www/styles/tokens.css, build/ не
  коммитится.
- Серверы для приёмки: сайт — python http.server 8000 из www/, стори —
  storybook dev 6006; оба фоновые, CGI локально не тестируется (501).
- Тело html у SSQ однострочное: grep -c считает строки — для проверки контента
  использовать grep -o или regex-поиск в lint-е.
- Класс-атрибуты страницы перечисляют utility-классы: маркеры anatomy описаны
  как class="[^"]*\bNAME\b — маркер по подстроке (band-day) ловит и комментарии;
  самопроверка lint-anatomy --selftest вырезает маркер из живого index.html.
- servicesList не имеет btn-primary — проверено grep'ом перед схемой, required
  [card, photo-frame, small-print].

## In the code
- раздел «Эталоны паттернов»: docs/how-site-works.md (11 паттернов + grep-команда)
- токены-слой: www/styles/tokens.css (@layer theme, semantic + mechanical-шкала)
- класс-слой: www/styles/app.css
- докс-структура: docs/design-system/{index,tokens,guidelines,patterns}.md
- pipeline: design-os/tokens/config.mjs → build/tokens.css → tokens:deploy
- гейты: design-os/lints/{lint-tokens,lint-visual,lint-parity,lint-adoption}.py
- манифест: design-os/os.json; CHANGELOG 1.0.0 в design-os/governance/
- схемы: design-os/os.json → anatomy.pages (7 типов, 16 страниц)
- гейт: design-os/lints/lint-anatomy.py (+ --selftest)
- CHANGELOG 1.1.0: design-os/governance/CHANGELOG.md
