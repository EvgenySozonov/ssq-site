---
name: ssq-design-system
description: "Дизайн-система SSQ (тема AYOCIN) и Design OS: доки docs/common/design-system, DTCG-источник design-os/tokens, генерация tokens.css (Style Dictionary), линтеры-гейты, os.json. Использовать при правках стилей/токенов www/, вопросах темы/палитры/паттернов и перед рестайлами — даже если пользователь сказал просто «поменяй цвет» или «переставь вёрстку»."
---

# Дизайн-система SSQ (AYOCIN) — операционная сводка

Докс главнее скилла; вход в докс — [docs/common/design-system/index.md](../../../docs/common/design-system/index.md).
Скилл не дублирует докс — только указатели и правила применения.

## Где что искать

| Нужен факт | Иди в |
|---|---|
| значение токена (источник) | [design-os/tokens/*.json](../../../design-os/tokens/) — DTCG, править здесь; tokens.css генерируется |
| роль токена / a11y / адаптации | [tokens.md](../../../docs/common/design-system/tokens.md) |
| приёмы, Do/Don't, компоненты референса | [guidelines.md](../../../docs/common/design-system/guidelines.md) |
| где паттерн живёт, чем сверять | [patterns.md](../../../docs/common/design-system/patterns.md) |
| класс-слой | [app.css](../../../www/styles/app.css) (@import токенов первым) |

## Правила правок

0. Манифест для агентов — [design-os/os.json](../../../design-os/os.json) (истина, гейты, контракт). Валидируется lint-tokens при каждом прогоне.
1. Значение токена меняется в design-os/tokens/*.json → `npm run tokens:build && npm run tokens:deploy`; менять www/styles/tokens.css от руки = дубли.
2. Прежде чем править паттерн — `grep -rln "<класс>" www --include=index.html`,
   правка во всех вхождениях (сверка с эталоном из patterns.md).
3. Новый токен — запись в design-os/tokens/*.json + строка-роль в docs/common/design-system/tokens.md,
   затем tokens:build/deploy и CHANGELOG.
4. Шрифты — `<link>` в head каждой страницы, никогда `@import` из CSS (прошлый
   сбой: каркас Tailwind v4 терял Google Fonts при сборке).
5. Хедер/футер — во всех 16 страницах синхронно.

## Гейты после правок

- страницы открываются локально (`cd www && python3 -m http.server 8000`);
- `cd design-os && npm run lint` — пять гейтов Design OS зелёные ([ADR-008](../../../docs/adr/site/ADR-008-quality-gates.md));
- чек-лист [docs/common/qa.md](../../../docs/common/qa.md): 400px без h-скролла,
  `prefers-reduced-motion`, ссылки живые;
- правки формы — чек-лист «Форма» из qa.md целиком.
