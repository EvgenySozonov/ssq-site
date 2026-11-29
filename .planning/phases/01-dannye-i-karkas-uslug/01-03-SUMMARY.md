---
phase: 01-dannye-i-karkas-uslug
plan: 03
subsystem: contacts-data
tags: [site-json, contacts, placeholders, human-check]
requires:
  - phase: 01-01
    provides: siteSchema в lib/data.ts
provides:
  - site.json = 8 полей §4.6 + живой тест siteSchema.parse
  - contacts.astro де-хардкоден: workingHours/address из site.json
  - e2e-демонстрация теста добавляемости (третье направление собирается/удаляется без правки кода)
affects: [Phase 2 футер, Phase 3 микроразметка LocalBusiness, Phase 4 выкат]
actuals:
  tokens: 22000
  tasks: 2
  commits: 1
tech-stack:
  added: []
  patterns: []
key-files:
  created: []
  modified: [site/src/data/site.json, site/src/pages/contacts.astro]
key-decisions:
  - "Все 4 новых поля site.json — плейсхолдеры по решению владельца 2026-11-29 (email mail@smart-square.ru, address «Москва и область», workingHours «Пн–Сб, 9:00–20:00», telegram t.me/smart-square) — заменить фактами из таблицы Pattern 5 01-RESEARCH.md (помечено ⏳)"
  - "Мета-описание contacts.astro и копирайт главной («Москва и область», часы в тексте) не де-хардкодены — по A5 плана это копирайт-строки, не контактные факты; мета/футер — Phase 2/3"
requirements-completed: [REQ-services-lines-hierarchy]
duration: 15мин
completed: 2026-11-29
status: complete  # human-приёмка (визуальная) — в батче end-of-phase UAT
---

# Plan 01-03 Summary: site.json §4.6 + де-хардкод контактов

## Accomplishments
- site.json расширен до 8 полей §4.6; живой тест siteSchema.parse(site.json) зелёный (гейт npm test).
- contacts.astro: расписание и регион рендерятся из {siteData.workingHours} / {siteData.address}; grep-гейт хардкодов чист (совпадения «Москва и область» остались только в copy-строках вне контактного блока).
- e2e-тест добавляемости выполнен исполнителем 2026-11-29: запись slug «test» в lines.json -> `npm run build` -> /services/test/ собралась (17 страниц); откат записи -> маршрут исчез. Ручная подпись владельца остаётся на end-of-phase UAT.

## Human-check (батч end-of-phase UAT, verify-phase)
- Визуальная приёмка /services/ + посадочных + страниц услуг: Solstice-токены, «от … ₽» с NBSP, «по смете», отсутствие «от 0 ₽».
- Добавляемость: воспроизведение по шагам из Accomplishments (правка только lines.json).
- Контакты: сверить /contacts/ с src/data/site.json; правка JSON + пересборка = факт в рендере.
- Preview: cd site && npm run preview -> http://localhost:4321
