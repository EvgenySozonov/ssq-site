# Дизайн-система SSQ (AYOCIN) — обзор

Структура, каноничность, методология. Тема — AYOCIN (актуальна с 2026-12-01;
до неё Solstice 2026-11-18, до него «Ночная медь»). Полный лог решений —
[../memory.md](../memory.md).

## Карта и каноничность

| Файл | Что здесь | Что НЕ здесь |
|---|---|---|
| [../../www/styles/tokens.css](../../www/styles/tokens.css) | **значения токенов** — единственный источник | роли, приёмы |
| [tokens.md](tokens.md) | роли токенов, a11y, адаптации от референса | значения (ссылка), приёмы |
| [guidelines.md](guidelines.md) | видение AYOCIN, компоненты референса, Do/Don't, imagery | наши токены, паттерны сайта |
| [patterns.md](patterns.md) | эталоны паттернов сайта (файл + критерий сверки) | токены, приёмы |
| [../how-site-works.md](../how-site-works.md) | структура сайта, деплой, форма | дизайн |

Каждый факт — в одном месте: значения в CSS, роли в tokens.md, правила в
guidelines.md, паттерны в patterns.md; всё остальное — указатели.

## Как устроен код-слой

- `www/styles/tokens.css` — semantic-токены (`@layer theme`) + макет
  (`--container`, `--gutter`); правка любого значения — только здесь
- `www/styles/app.css` — utility-слой Tailwind + класс-слой AYOCIN
  (`.card`, `.price-row`, `.band-*`, `.field`); подключает токены
  `@import "./tokens.css"` FIRST
- 16 страниц подключают `/styles/app.css`
- правки не требуют сборки — все файлы статические

## Методология слоёв (проверена независимым агентом 2026-12-10)

Индустриальная норма — три слоя, носители различаются:

1. **Фундамент** — token-словарь. Стандартная организация — 2–3 уровня
   (конвенция, не формальный стандарт:  встречаются primitive→semantic→component
   и base/semantic): примитив — сырые значения, semantic — роли, component —
   токены компонентов. Компоненты ссылаются только на semantic; перекрашивание
   меняет привязку semantic→primitive. Формат обмена — W3C Design Tokens
   (DTCG JSON, стабильная версия 2025.10); компиляция — Style Dictionary
   (в 2025 де-Amazonизирован, теперь <https://styledictionary.com/>).
2. **Компоненты + документация** — реализация + usage (когда не использовать);
   стандарт — Storybook + visual regression; без автоматизации — markdown
   со ссылками на эталоны (наш вариант — [patterns.md](patterns.md)).
3. **Истина дизайна** — у многих команд Figma Variables/Styles + генерация кода;
   частая, не единственная практика. У SSQ канон — код (одна истина,
   осознанно: один владелец).

Признаки зрелости (не стандарт, а конвенции): governance (кто меняет токены),
changelog, отдельное версионирование, adoption-метрика. A11y-контраст цветовых
ролей проверяется на уровне semantic-слоя — так проверялась AA-адаптация
темы 2026-11 ([../memory.md](../memory.md)).

Калибровка по масштабу: 1 владелец/продукт — канон + токены + эталоны (наш
случай); небольшая команда — + Storybook/генерация; несколько продуктов — +
governance/версионирование/Figma. AYOCIN соответствует «малой» калибровке
осознанно.

## Материалы

- W3C Design Tokens Format Module (2025.10): <https://designtokens.org/tr/2025.10/>
- Style Dictionary: <https://styledictionary.com/>
- Storybook: <https://storybook.js.org/docs>
- Atomic Design: <https://atomicdesign.bradfrost.com/>
- Material Design 3 — token-архитектура:
  <https://m3.material.io/foundations/design-tokens/overview>
- Sparkbox Foundry (adoption), Nathan Curtis (governance):
  <https://www.sparkbox.com/foundry>
