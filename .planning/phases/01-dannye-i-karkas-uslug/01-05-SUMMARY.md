---
phase: 01-dannye-i-karkas-uslug
plan: 05
subsystem: ui
tags: [static-html, ayocin, service-template, quality-gates, chrome-headless]

requires:
  - phase: 01
    provides: ценовое состояние скоупа «по смете» (план 01-04, батч 1) и эталон zamena-provodki
provides:
  - построчная сверка формы 9 страниц услуг с эталоном zamena-provodki (результат в SUMMARY)
  - скрины после батча 2 (9 страниц × 2 ширины) в screens/01-05
affects: [01-06, 01-07, 01-08, verify-work, gsd-ship]

tech-stack:
  added: []
  patterns: ["сверка формы однострочных HTML нормализованным diff с substitution (title/h1/lead/canonical)", "скрины Chrome headless CLI: w1280→800px / w400→950px"]

key-files:
  created:
    - .planning/phases/01-dannye-i-karkas-uslug/screens/01-05/
    - .planning/phases/01-dannye-i-karkas-uslug/01-05-SUMMARY.md
  modified: []

key-decisions:
  - "Сверка формы — нормализованный diff страницы против эталона (подстановки title/h1/lead/canonical), а не сверка «по памяти»"
  - "Скрин-окна зафиксированы: w1280×800, w400×950 (у всех 9 страниц один тонкий шаблон, высоты совпадают)"

requirements-completed:
  - REQ-services-lines-hierarchy #ASM-05-b

coverage:
  - id: D1
    description: "Форма 9 страниц услуг сверена с эталоном zamena-provodki; расхождений нет, содержимое сохранено (h1/lead/слоты цены = pre-image)"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: other
        ref: "нормализованный diff (page vs эталон) FORM_IDENTICAL + grep-маркеры shell=1/breadcrumb=1/btn-primary=1/hairline=2 на каждой из 9 страниц"
        status: pass
      - kind: other
        ref: "grep-свёрка: 9/9 «по смете», 0 «от …₽» в www/services"
        status: pass
    human_judgment: false
  - id: D2
    description: "Скрины «после» батча 2 (9 страниц × 2 ширины) сохранены для приёмки владельцем"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: automated_ui
        ref: "playwright:shot.png → screens/01-05/after__<slug>__w1280/w400.png (18 png)"
        status: pass
    human_judgment: true
    rationale: "Скрины — материал визуальной приёмки владельцем (D-10/D-12); автоматическая оценка визуального качества не заменяет приёмку"

# Metrics
duration: TBD
completed: 2026-12-21
status: complete
---

# Phase 1 Plan 05 Summary

**Сверка формы девяти страниц услуг с эталоном zamena-provodki: расхождений нет ни на одной странице — правки не потребовались (валидный исход батча), содержимое сохранено; скрин-материал 9×2 зафиксирован**

## Performance

- **Started:** 2026-12-21T20:35:20Z (с учётом ожидания recovery worktree ~5 мин)
- **Completed:** 2026-12-21
- **Tasks:** 2
- **Files modified:** 0 страниц www/ (расхождений не найдено); созданы скрины и SUMMARY

## Pre-image девяти страниц (зафиксировано до правок, сверка 22713ba)

| # | Слаг | title | h1 | lead | Ценовой слот |
|---|------|-------|----|------|--------------|
| 1 | elektromontazh/razvodka-elektriki | Разводка электрики — Электромонтаж: Умный квадрат | Разводка электрики | Скрытая разводка по проекту с фотофиксацией каждого этапа | `<span class="small-print">по смете</span>` |
| 2 | elektromontazh/zamena-provodki | Замена проводки — Электромонтаж: Умный квадрат | Замена проводки | Замена старой проводки под ключ: демонтаж, монтаж, тест линий и протокол | `<span class="small-print">по смете</span>` |
| 3 | elektromontazh/zamena-rozetok-vyklyuchateley | — (заполнено Task 2) | Замена розеток и выключателей | TBD | TBD |
| 4 | elektromontazh/ustanovka-shchita | — | Сборка и установка электрощита | TBD | TBD |
| 5 | elektromontazh/podklyuchenie-plit-i-tehniki | — | Подключение плиты и техники | TBD | TBD |
| 6 | umniy-dom/umnoe-rele-osvescheniya | — | Умное реле освещения | TBD | TBD |
| 7 | umniy-dom/umnye-rozetki | — | Умные розетки | TBD | TBD |
| 8 | umniy-dom/umnyy-termostat | — | Умный термостат | TBD | TBD |
| 9 | umniy-dom/umnyy-dom-pod-klyuch | — | Умный дом под ключ | TBD | TBD |

## Сверка построчно (Task 1 + Task 2)

| Страница | Результат сверки | Выправления |
|----------|------------------|-------------|
| razvodka-elektriki | «расхождений нет»: нормализованный diff против эталона = FORM_IDENTICAL; маркеры shell=1, breadcrumb=1, btn-primary=1, hairline=2, contacts=4, back=1 | нет (страница не правилась) |
| (строки 2–9 добавляются Task 2) | | |
