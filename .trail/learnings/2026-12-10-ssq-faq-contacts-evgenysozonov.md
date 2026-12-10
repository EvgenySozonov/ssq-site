---
title: "Эталоны паттернов SSQ: прайс-блок только на главной, форма и FAQ — только на /contacts/"
author: EvgenySozonov
date: 2026-12-10
branch: main
cost: { minutes: 13, tokens: 3762399 }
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

## In the code
- раздел «Эталоны паттернов»: docs/how-site-works.md (11 паттернов + grep-команда)
- токены-слой: www/styles/tokens.css (@layer theme, semantic + mechanical-шкала)
- класс-слой: www/styles/app.css
- докс-структура: docs/design-system/{index,tokens,guidelines,patterns}.md
