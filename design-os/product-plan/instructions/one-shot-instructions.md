# One-shot инструкции — пакет `testimonials` (статический сайт)

Пакет Design OS (ADR-011), dry-run 2026-12-20. Реализация целиком одним агентом.
Контент реальных отзывов НЕТ — sample data вымышлены; секция в прод не включается
до появления реальных данных (правило «пусто → скрыто»).

## Перед стартом

Прочитай [../prompts/one-shot-prompt.md](../prompts/one-shot-prompt.md) (правила
работы агента) и указатели [../design-system/README.md](../design-system/README.md).

## Состав пакета

| Файл | Назначение |
|---|---|
| [sections/testimonials/spec.md](../sections/testimonials/spec.md) | спека секции + открытые вопросы |
| [sections/testimonials/data-shape.ts](../sections/testimonials/data-shape.ts) | UI-контракт данных |
| [sections/testimonials/sample-data.ts](../sections/testimonials/sample-data.ts) | sample, не контент |
| [sections/testimonials/tests.md](../sections/testimonials/tests.md) | TDD-спека + чек-лист |
| [sections/testimonials/run-tests.mjs](../sections/testimonials/run-tests.mjs) | раннер кодовых проверок |
| [components/Testimonials.tsx](../components/Testimonials.tsx) | React-компонент (витрина логики) |
| [preview/testimonials/index.html](../preview/testimonials/index.html) | HTML-эталон (режим статики) |

## Шаги

1. Прочитать спеку + контракт + tests.md; собрать ответы на «Открытые вопросы к
   владельцу» из spec.md — без них не кодить.
2. Контент: реальные отзывы — только от владельца. Их нет → единственное корректное
   прод-состояние: секция не рендерится (ни разметки, ни CTA).
3. Для прод-внедрения (когда появятся данные): перенести разметку из
   preview/testimonials/index.html в www по обычному контуру (гейты qa.md /
   ADR-008), заменив sample-тексты реальными; добавить утилиту `lg:grid-cols-3`
   в класс-слой (см. dev-шим в эталоне) и снять шим.
4. Прогнать `node design-os/product-plan/sections/testimonials/run-tests.mjs`
   (проверки 1–5) и чек-лист скриншот-приёмки (позиции 6–10).
5. Отчёт: файлы, что проверено кодом, открытые вопросы.

## Режим React (будущие продукты)

Компонент [components/Testimonials.tsx](../components/Testimonials.tsx) готов как
витрина логики: props-only данные, пусто → `null`, классы совпадают с класс-слоем
(конвертация в HTML — прямая). Интеграция в React-каркас — после снятия ADR-009.
