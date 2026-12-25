# Дизайн-система SSQ (AYOCIN) — обзор

Структура, каноничность, методология. Тема — AYOCIN (актуальна с 2026-12-01;
до неё Solstice 2026-11-18, до него «Ночная медь»). Архитектурные решения —
[../adr/](../../adr) (ADR-001…010), не-архитектурные — [../memory.md](../memory.md).

## Карта и каноничность

| Файл | Что здесь | Что НЕ здесь |
|---|---|---|
| [../../design-os/tokens/](../../../design-os/tokens) | **источник значений** (DTCG JSON, правки здесь) | роли, приёмы |
| [../../[`www/styles/tokens.css`](../../../www/styles/tokens.css)](../../../www/styles/tokens.css) | сгенерированные значения (Style Dictionary) | правки от руки, роли |
| [tokens.md](tokens.md) | роли токенов, a11y, адаптации от референса | значения (ссылка), приёмы |
| [guidelines.md](guidelines.md) | видение AYOCIN, компоненты референса, Do/Don't, imagery | наши токены, паттерны сайта |
| [patterns.md](patterns.md) | эталоны паттернов сайта (файл + критерий сверки) | токены, приёмы |
| [../../README.md](../../../README.md) | карта URL↔файл (генерируется), деплой — скилл ssq-deploy-beget | дизайн |
| [../../design-os/README.md](../../../design-os/README.md) | Design OS: DTCG-источник, Style Dictionary, линтеры, Storybook, governance | роли, приёмы |

Каждый факт — в одном месте: значения в DTCG (правки там, tokens.css только
генерируется), роли в tokens.md, правила в guidelines.md, паттерны в
patterns.md; всё остальное — указатели.

## Как устроен код-слой (с 2026-12-11 — генерируемый)

- www/styles/tokens.css — **сгенерированный артефакт** (Style Dictionary 5,
  W3C DTCG); истина значений — `design-os/tokens/*.json`; НЕ редактировать от руки
- [`www/styles/app.css`](../../../www/styles/app.css) — utility-слой Tailwind + класс-слой AYOCIN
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

## Design OS

Полный индустриальный стек (учебный проект, 2026-12-11): токен-пайплайн DTCG →
Style Dictionary → tokens.css, 5 линтеров-гейтов (qa.md п. 5), Storybook-витрина
на prod-CSS, governance/CHANGELOG, манифест для агентов [`design-os/os.json`](../../../design-os/os.json).
Вход — [../../design-os/README.md](../../../design-os/README.md); учебный разбор
Figma-пайплайна — [../../design-os/figma-flow.md](../../../design-os/figma-flow.md).

## Материалы

- W3C Design Tokens Format Module (2025.10): <https://designtokens.org/tr/2025.10/>
- Style Dictionary: <https://styledictionary.com/>
- Storybook: <https://storybook.js.org/docs>
- Atomic Design: <https://atomicdesign.bradfrost.com/>
- Material Design 3 — token-архитектура:
  <https://m3.material.io/foundations/design-tokens/overview>
- Sparkbox Foundry (adoption), Nathan Curtis (governance):
  <https://www.sparkbox.com/foundry>
