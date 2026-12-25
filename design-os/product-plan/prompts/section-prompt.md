# Section-промпт — шаблон по секциям

Шаблон для передачи агенту одной секции. Подставь `<section-id>` и перечень файлов.

---

Ты реализуешь секцию `<section-id>` сайта по процессу Design OS (ADR-011).

## Вход (обязательно прочитать до кода, в этом порядке)

1. `design-os/product-plan/sections/<section-id>/spec.md` — назначение, структура,
   состояния, границы, открытые вопросы владельца.
2. `design-os/product-plan/sections/<section-id>/data-shape.ts` — контракт данных.
3. `design-os/product-plan/sections/<section-id>/sample-data.ts` — примеры
   (SAMPLE, не контент; реальные данные только от владельца).
4. `design-os/product-plan/sections/<section-id>/tests.md` — критерии готовности.
5. Указатели дизайн-системы: [design-system/README.md](../design-system/README.md).

## Опора (по режиму)

- Статика: `design-os/product-plan/preview/<section-id>/index.html` — HTML-эталон
  под класс-слой [www/styles/app.css](../../../www/styles/app.css).
- React: `design-os/product-plan/components/<SectionId>.tsx`.

## Правила

- Контент — только от владельца; нехватка данных = вопрос, не заглушка.
- Пустые данные → секция не рендерится (честный копирайтинг, docs/common/memory.md).
- Значения — токены AYOCIN (CSS-переменные), hex запрещён (ADR-006).
- Сначала вопросы — потом код; расхождение со спекой = синхронная правка спеки.
- Прод-правки www/ — только через гейты qa.md/ADR-008, приёмка по скриншотам.

## Готово, когда

- Кодовые проверки `tests.md` пройдены (раннер: `run-tests.mjs` при наличии).
- Чек-лист скриншот-приёмки из `tests.md` отработан на preview.
- Отчёт: список файлов, что проверено кодом, что прошло скриншот-приёмкой,
  открытые вопросы к владельцу.
