---
name: ssq-export-product
description: "Сборка handoff-пакета design-os/product-plan/ по процессу Design OS (ADR-011, аналог /export-product Builder Methods): проверка артефактов секций, промпты one-shot/по секциям, инструкции, для статического сайта — конвертация React-компонента в HTML-эталон (preview, без выката в www/). Использовать при задачах «собери пакет», «передай секцию агенту», «конвертируй компонент в HTML», при завершении секции перед Phase-реализацией."
---

# Экспорт пакета / конвертация в HTML (Export)

Правила: [ADR-011](../../../docs/adr/site/ADR-011-design-os-product-plan.md); структура
пакета — [product-plan/README.md](../../../design-os/product-plan/README.md).
Аналог `/export-product` Builder Methods. Требование: секции уже прошли
`ssq-section-spec` → `ssq-design-screen`.

Общее для обоих режимов: **промпты и инструкции обязательны в любом режиме**
(правило [product-plan/README](../../../design-os/product-plan/README.md): агент-исполнитель
не получает компоненты без контекста) — `prompts/` и `instructions/` генерируются
и для статики, и для React.

## Режим React (будущие продукты)

1. Проверь комплектность: у каждой export-секции `spec.md`, `data-shape.ts`,
   `sample-data.ts`, `tests.md`, компонент в `components/`.
2. Генерируй/обнови:
   - `prompts/one-shot-prompt.md` — промпт для полной реализации; `prompts/section-prompt.md` — шаблон по секциям;
   - `instructions/one-shot-instructions.md` (все секции) и
     `instructions/incremental/NN-<section>.md` (по секции; 01 — «shell»: токены + каркас);
   - `design-system/` — указатели (НЕ копии) на [tokens/](../../../design-os/tokens/) и класс-слой.
3. В промпты включай правило агента: сначала прочитать спеку и задать уточняющие
   вопросы, потом код (без додумываний — мотив ADR-011).
4. Итог: состав архива `product-plan.zip` (вне git-коммита без согласия владельца)
   или путь к папке для передачи агенту.

## Режим статики (сайт SSQ)

1. Конвертация компонента в HTML-эталон: `product-plan/preview/<section-id>/index.html`
   — разметка под живой класс-слой [app.css](../../../www/styles/app.css), токены —
   [tokens.css-роли](../../../www/styles/tokens.css) (по правилам
   [style-tokens](../../../.claude/rules/style-tokens.md)), sample-данные из `sample-data.ts`.
2. Проверки preview: линтеры Design OS НЕ обязаны проходить (dev-слой), но
   контраст/reduced-motion/семантика — по [qa.md](../../../docs/common/qa.md) вручную.
3. Правки `www/` — НЕ в этом скилле: попадание эталона в прод идёт через обычный
   контур (скилл ssq-add-service-content для услуг / фазовая правка + гейты ADR-008 +
   приёмка владельца по скриншотам).
4. Отчёт: список файлов пакета, что конвертировано, что осталось до прод-внедрения.

## Правила

- Промпты и инструкции всегда сопровождают пакет (агент-исполнитель не должен
  получать компоненты без контекста).
- Не дублировать значения токенов в `design-system/` (указатели, один источник).
- Без согласия владельца: коммитов нет, выката нет, сообщений наружу нет.
