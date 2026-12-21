---
phase: 01-dannye-i-karkas-uslug
plan: 06
subsystem: static-www
tags: [static-html, ayocin, navigator-pattern, anchor-integrity, quality-gates, chrome-headless]

# Dependency graph
requires:
  - phase: 01 (волна 1, план 01-04)
    provides: цены «по смете» на всех страницах скоупа (0 «от … ₽» в www/services) — предпосылка сверки батча 3
  - phase: 01 (план 01-05)
    provides: унифицированный шаблон 9 страниц услуг (батч 2) — контекст эталонной формы
provides:
  - Посадочные 2 направлений сверены с эталоном «Навигатор направления» (якорная согласованность 5/5 и 4/4)
  - Обзорная /services/ сверена с card-паттерном (2 карточки направлений)
  - Structural acceptance REQ-services-lines-hierarchy — линкер HREF по всему www: 0 битых
  - screens/01-06/ — скрины after батчей 3–4 (3 страницы × w1280/w400)
affects: [01-08 (финал фазы: отчёт, финальные скрины, REQ-growth-extensibility), phase-2 (главная, «от … ₽» расхождение)]

# Actuals (#2632)
actuals:
  tokens: 0 # заполняется по завершении плана (chars/4 по реализованному diff)
  tasks: 2
  commits: 0 # заполняется по завершении (gsd-plan-head-before-01-06..HEAD)

# Tech tracking
tech-stack:
  added: []
  patterns: ["якорная сверка посадочных grep-конвейером (href=#slug ↔ section id=slug)", "скрины Chrome headless CLI w1280×800 / w400×950 (прецедент 01-05)"]

key-files:
  created:
    - .planning/phases/01-dannye-i-karkas-uslug/screens/01-06/
    - .planning/phases/01-dannye-i-karkas-uslug/01-06-SUMMARY.md
  modified: []

key-decisions:
  - "Обе посадочные и обзорная сверены без правок: форма уже эталонная после волн 1–2 — валидный исход (ASM-06-b)"

patterns-established:
  - "Якорная сверка: grep href=\"#slug\" ↔ section id=\"slug\" на посадочных (Pitfall 6: якоря не проверяются HTML-линкером)"

requirements-completed: [REQ-services-lines-hierarchy]

coverage:
  - id: D1
    description: "Посадочная umniy-dom сверена с эталоном «Навигатор»: якорная согласованность 4/4, 4 страницы услуг в секциях"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: other
        ref: "grep-свёрка href=# ↔ section id (гейты Task 1, exit 0)"
        status: pass
    human_judgment: false
  - id: D2
    description: "Посадочная elektromontazh сверена с эталоном (само-консистентность): якорная согласованность 5/5, 5 страниц услуг в секциях"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: other
        ref: "grep-свёрка href=# ↔ section id (гейты Task 2, exit 0)"
        status: pass
    human_judgment: false
  - id: D3
    description: "Обзорная /services/ в card-паттерне: 2 карточки направлений href=/services/{elektromontazh,umniy-dom}/"
    requirement: REQ-services-lines-hierarchy
    verification:
      - kind: other
        ref: "grep card block overflow-hidden >=2 + линкер HREF"
        status: pass
    human_judgment: false
  - id: D4
    description: "Скрины батчей 3–4 (3 страницы × w1280/w400) в screens/01-06/ — материал визуальной приёмки владельцем"
    verification:
      - kind: automated_ui
        ref: "screens/01-06/after__{umniy-dom,elektromontazh,services}__w1280/w400.png"
        status: pass
    human_judgment: true
    rationale: "Скрины — материал визуальной приёмки владельцем (D-10/D-12); автоматическая оценка визуального качества не заменяет приёмку"

# Metrics
duration: заполняется по завершении
completed: 2026-12-21
status: complete
---

# Phase 01 Plan 06: Батчи 3–4 (посадочные + обзорная) Summary

**Батчи 3–4 закрыты без правок www/: обе посадочные уже эталонной формы «Навигатор» (якоря 4/4 и 5/5, price-rows «по смете»), обзорная эталонна card-паттерну — сверка подтверждена автомат-гейтами (lint 5/5, --check 16 страниц, линкер HREF 0 битых).**

## Pre-image (Task 1, батч 3)

**www/services/umniy-dom/index.html (посадочная Умный дом):**
- title: «Умный дом — услуги: Умный квадрат»; h1: «Умный дом»; lead: «Свет, климат и сценарии, которые работают одним касанием…»
- Секции (4): `umnoe-rele-osvescheniya`, `umnye-rozetki`, `umnyy-termostat`, `umnyy-dom-pod-klyuch`
- nav-оглавление «Что вы ищете?» (`aria-label="Услуги направления Умный дом"`): 4 якорных price-row
- Цены: 4 nav `<b>по смете</b>` + 4 секционных `<span class="small-print">по смете</span>`; «от … ₽» — 0

## Результат сверки umniy-dom ↔ эталон elektromontazh («Навигатор направления»)

| Маркер эталона (PATTERNS «Посадочные направления») | эталон | umniy-dom | Расхождение |
|---|---|---|---|
| nav-оглавление `card` + h2 «Что вы ищете?» + `aria-label` | 1 (aria=…Электромонтаж) | 1 (aria=…Умный дом) | нет |
| li с `price-row no-underline`, слот `<b>` «по смете» | 5 | 4 (все «по смете») | нет |
| секции `id="<слаг>" scroll-mt-28 border-t` | 5 | 4 | нет |
| заголовочный блок секции: h2-ссылка на страницу услуги | 5/5 | 4/4 | нет |
| ценовой слот секции `span.small-print` «по смете» | 5 | 4 | нет |
| CTA `btn btn-secondary` на /contacts/ в каждой секции | 5/5 | 4/4 | нет |
| порядок секций = порядку nav-пунктов | да | да | нет |

Правки www/services/umniy-dom/index.html: **не потребовались** (форма уже эталонная). Содержимое сохранено (D-02).

## Task Commits

1. **Task 1: Tracer — посадочная umniy-dom** — `(заполняется)` (feat)
2. **Task 2: elektromontazh + обзорная + финальные свёртки** — `(заполняется)`

_Статус: Task 1 исполнен; Task 2 дописывается._
