# SSQ Design OS

Полный индустриальный стек управления дизайном — учебный проект по заказу
владельца (2026-12-11). Дизайн-док:
[docs/site/specs/2026-12-11-design-os-design.md](../docs/site/specs/2026-12-11-design-os-design.md).
С 2026-12-19 Design OS расширен процессом планирования секций «логика → код»
(модель [Builder Methods](https://github.com/buildermethods/design-os)): спека
секции + TS data-shape + sample data до компонентов; скиллы `ssq-section-spec` →
`ssq-design-screen` → `ssq-export-product`, пакет — [product-plan/](product-plan/README.md),
решение — [ADR-011](../docs/adr/site/ADR-011-design-os-product-plan.md).

## Что здесь работает, а что — вхолостую

| Часть | Статус |
|---|---|
| Токен-пайплайн (DTCG → Style Dictionary → tokens.css) | работает |
| Гейты lint-tokens / lint-visual / lint-parity / lint-adoption / lint-anatomy | работают |
| adoption-метрика → governance/ADOPTION.md | генерируется |
| os.json (манифест истины для агентов) | работает |
| Storybook 8 (html-vite) со сниппетами prod-CSS | работает |
| GOVERNANCE.md / semver (CHANGELOG.md) | `educational` — при одном владельце формализация работает вхолостую |
| Сниппеты в components/ | витрина; истина — живые страницы |

## Быстрый старт

```bash
cd design-os
npm install            # style-dictionary 5 + storybook 8.6.19 (dev-only, ~200 МБ)
npm run tokens:build   # DTCG → build/tokens.css
npm run tokens:deploy  # → www/styles/tokens.css (прод-артефакт)
npm run lint           # 5 гейтов; красный = правь источники, не артефакты
npm run storybook      # витрина сниппетов на прод-CSS — localhost:6006
```

## Движение истины

```
правка значения → design-os/tokens/*.json → tokens:build → tokens:deploy
              → npm run lint → CHANGELOG (semver) → commit
правка паттерна → живая страница (эталон по patterns.md) → сниппет в components/
```

## Манифест для агентов

[os.json](os.json) — машиночитаемая истина: пути, гейты, agent contract,
forbidden-паттерны. Валидируется lint-tokens ([lints/lint-tokens.py](lints/lint-tokens.py)) при каждом прогоне.
