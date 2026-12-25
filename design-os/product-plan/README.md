# Design OS product-plan — процесс «логика → код» по модели Builder Methods

Решение: [docs/adr/site/ADR-011-design-os-product-plan.md](../../docs/adr/site/ADR-011-design-os-product-plan.md).
Референс: [buildermethods/design-os](https://github.com/buildermethods/design-os) (MIT).
Дев-слой, в прод не выкатывается.

## Маппинг фаз (дублей нет)

| Фаза Builder Methods | Здесь | Носитель |
|---|---|---|
| 1. Product Planning (`/product-vision`, `/product-roadmap`) | GSD-discuss | [.claude/commands/](../../.claude/commands/), `01-CONTEXT.md` фаз (не заводить повторно) |
| 2. Design System (`/design-tokens`, `/design-shell`) | выполнено | [ADR-005](../../docs/adr/site/ADR-005-design-system-ayocin.md), [ADR-006](../../docs/adr/site/ADR-006-design-os.md), токены [tokens/](../tokens/) |
| 3. Section Design (`/shape-section`, `/design-screen`) | скиллы | `ssq-section-spec` → `ssq-design-screen` |
| 4. Export (`/export-product`) | скилл | `ssq-export-product` |

## Структура пакета

```text
product-plan/
├── sections/<section-id>/     # по секции: spec.md, data-shape.ts, sample-data.ts, tests.md
├── components/                # React + Tailwind компоненты экранов (после ssq-design-screen)
├── prompts/                   # one-shot-prompt.md, section-prompt.md — в coding-agent
├── instructions/              # one-shot-instructions.md, incremental/NN-<section>.md
└── design-system/             # указатели на tokens/ + css-класс-слой (не копии значений)
```

## Правила

1. Логика раньше кода: спека + data-shape + sample data существуют до компонента;
   сначала `ssq-section-spec`, потом `ssq-design-screen`.
2. Контент секции — только от владельца (правило честного копирайтинга действует);
   нехватка данных = вопрос владельцу, не заглушки. Sample data помечать как пример.
3. Компоненты — React + Tailwind-классы; значения — токены AYOCIN через
   `design-system/`-указатели, hex в компонентах запрещён (как в www/).
4. Режим статического сайта: компонент конвертируется агентом в HTML-эталон под
   класс-слой [www/styles/app.css](../../www/styles/app.css); правки `www/` — только
   через гейты [qa.md](../../docs/common/qa.md). В `product-plan/` правки www/ не производятся.
5. Пакет собирается на экспорт целиком: инструкция + промпты всегда в комплекте
   (агент-исполнитель должен получать их без ручного пересказа).
6. Имя секции: `sections/<section-id>/` — kebab-case; доки внутри —
   `[тема].md` (правило нейминга CLAUDE.md).
