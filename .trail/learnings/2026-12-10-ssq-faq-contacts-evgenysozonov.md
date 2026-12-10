---
title: "Эталоны паттернов SSQ: прайс-блок только на главной, форма и FAQ — только на /contacts/"
author: EvgenySozonov
date: 2026-12-10
branch: main
cost: { minutes: 1, tokens: 1876 }
id: l-7e0fbda2
scope: repo
status: active
src: agent
touches:
  - docs/how-site-works.md
  - www/index.html
  - www/services/elektromontazh/zamena-provodki/index.html
  - www/contacts/index.html
---

## Decided
Повторяющиеся UI-паттерны получили по одному файлу-эталону в разделе
«Эталоны паттернов» в docs/how-site-works.md. Правка паттерна сверяется с
эталоном, в остальные места переносится копированием по grep-перечню, не по
памяти; reason: после снятия Astro нет сборки и сниппет-словаря, поэтому
единственный pointer паттерна — живая страница с ним.

## Tried and ruled out
- Справочная страница со сниппетами — fails: дублирует живые страницы и
  расползается от них при каждой правке, otherwise в репо появились бы две
  копии одного паттерна.
- Держать карту классов в голове, без переписи — fails: перепись grep'ом
  нашла противоречащие ожиданиям факты ( ниже), потому память здесь врёт.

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

## In the code
- раздел «Эталоны паттернов»: docs/how-site-works.md (11 паттернов + grep-команда)
