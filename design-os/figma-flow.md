# Figma → код: индустриальный пайплайн (учебный разбор)

> `status: educational` — у SSQ нет Figma-аккаунта; канон у нас = код (DTCG).
> Док разбирает, как этот слой устроен у команд, у которых истина живёт в Figma.

## Полный поток

```
Figma Variables / Styles
  │  (Tokens Studio / Figma Variables API)
  ▼
DTCG JSON  (W3C Design Tokens Format Module, стабильная версия 2025.10)
  │  git-репозиторий токенов  ← единственная точка прав дизайн-значений
  ▼
Style Dictionary  (styledictionary.com; в 2025 де-Amazonизирован)
  │  transforms: name, value   (attribute/cti, name/kebab, …)
  │  formats: css/variables, custom formatter с @layer (наш кейс)
  ▼
Артефакты на все платформы
  CSS custom properties (www/styles/tokens.css)
  Swift / Kotlin / JS / SCSS — из той же истины
  ▼
Потребители: сайт, мобилки, рассылки, дизайн-макеты
```

## Ключевые узлы (что мы построили и почему это тот же узел)

| Узел индустри-пайплайна | В нашей Design OS |
|---|---|
| Токен-репозиторий | `design-os/tokens/*.json` + git |
| Парсер DTCG ($value/$type, aliases) | Style Dictionary, `usesDtcg: true` |
| Именование (camelCase → --css-names) | transform `name/kebab` + собственный сегментный хак в formatter |
| Генерация артефактов | `tokens:build` → [[`build/tokens.css`](build/tokens.css)](build/tokens.css) → `tokens:deploy` |
| Примитивы ≠ семантика | `primitive.color.json` (сырое) → `semantic.json` (роли через aliases) |
| Идемпотентность | lint-tokens: два прогона байт-в-байт |
| Гон между Figma и кодом | у нас канон = код; у Figma-команд канон = Figma, и это их главный источник боли |

## Чего у нас нет и что нужно при появлении Figma

1. Перенос Variables в DTCG (Tokens Studio платный экспорт / Variables API вручную).
2. CI-гейт: пулл-реквест из токен-репо с lint-tokens.
3. Реверс-пайплайн (код → Figma) почти нигде не автоматизирован — обычно правило
   «Figma канон» в одностороннем порядке.

## Проверенные источники

- Спецификация DTCG: https://designtokens.org/tr/2025.10/
- Style Dictionary (форматы, hooks): https://styledictionary.com/docs/
- Кейс «css/layer-tokens» (SD v5, DTCG → @layer): обсуждение в репозитории SD
