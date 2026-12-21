---
status: testing
phase: 01-Данные и каркас услуг
source: 01-VERIFICATION.md
started: 2026-12-22T00:05:00Z
updated: 2026-12-22T00:05:00Z
---

## Summary

total: 4
passed: 0
issues: 0
pending: 4
skipped: 0
blocked: 0

## Tests

### 1. Навигация по разделам услуг (D-09)
expected: |
  Пройти /services/ → обе посадочные → все 9 страниц услуг → возвратные «Все услуги направления».
  Иерархия читается; цены на всех страницах скоупа «по смете»; формы по patterns.md; якоря оглавлений ведут на свои секции (5/5 и 4/4).
result: [pending]

### 2. Контрольный прогон REQ-growth-extensibility (01-07)
expected: |
  Открыть .planning/phases/01-dannye-i-karkas-uslug/01-07-control-run-report.md + screens/01-07/ (12 png).
  Полный прогон операции B скилла ssq-add-service-content с зелёными гейтами; demo-страниц в www/ НЕТ;
  процедура добавления направления понятна владельцу и воспроизводима без правок каркаса.
result: [pending]

### 3. Форма на /contacts/ и FAQ-аккордеон (D-09, qa.md)
expected: |
  6 пунктов чек-листа «Форма» qa.md: подсветка пустых обязательных; заявка с чекбоксом приходит в Telegram;
  без чекбокса — блокировка; honeypot маскирует; лимитатор отклоняет; ошибка эндпоинта видна пользователю (+телефон).
  FAQ-аккордеон <details> работает без JS; клавиатурная навигация.
result: [pending]

### 4. Визуальная приёмка screens/01-08/ (D-10/D-12)
expected: |
  28 png (14 URL × w1280/w400) против эталонов patterns.md: структура, цены «по смете», колофон.
  Отдельно проверить наблюдение Deferred 01-04-SUMMARY: обрезку правого края на w400 (capture-артефакт или пре-существующий layout).
result: [pending]

## Gaps
