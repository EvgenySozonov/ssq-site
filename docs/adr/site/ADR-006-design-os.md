# ADR-006: Design OS — токен-пайплайн, линтеры, Storybook

- **Статус**: Accepted (учебный проект; вхолостую-части помечены `educational`)
- **Дата**: 2026-12-11 (1.0.0), 2026-12-12 (1.1.0 page-anatomy)

## Контекст

После выноса токенов в www/styles/tokens.css (2026-12-10) владелец заказал
«полный индустриальный стек»; из трёх режимов выбран учебный (агент-первый и
enterprise отклонены). Дизайн-док:
[specs/2026-12-11-design-os-design.md](../../site/specs/2026-12-11-design-os-design.md).

## Решение

- **Истина токенов** — W3C DTCG 2025.10 в `design-os/tokens/*.json`
  (8 примитивов → semantic через aliases; механика Tailwind — raw-passthrough
  `tailwind-base.json`); [`www/styles/tokens.css`](../../../www/styles/tokens.css) — ГЕНЕРИРУЕМЫЙ артефакт
  (Style Dictionary 5, `npm run tokens:build && npm run tokens:deploy`), руками не
  редактируется.
- **Гейты** (python stdlib, npm run lint): lint-tokens (манифест os.json +
  идемпотентность + синхрон), lint-visual (запрет хардкода цветов в HTML),
  lint-parity (хедер/футер 16 страниц), lint-adoption (покрытие → ADOPTION.md),
  lint-anatomy (контракт структуры страниц; порядок — только главная).
  Красный анатом-линтер = «команда принять решение», а не запрет (правка
  os.json + минорный бамп CHANGELOG).
- **Storybook 8.6.19** (html-vite) — витрина сниппетов на прод-CSS
  (`fs.allow` на корень репо); сниппеты — не истина, истина — живые страницы.
- **os.json** — машиночитаемый манифест истины для агентов (пути, гейты,
  contract); валидируется lint-tokens при каждом прогоне.
- CHANGELOG semver от 1.0.0; governance-роли — `educational` при одном
  владельце.

## Последствия

- Node-зависимости — dev-only (`design-os/node_modules` вне git); прод
  неизменен (rsync `www/` как был).
- Критерий правды значений: regen байт-в-байт равен committed; даты сборки в
  артефакт не вшиваются (истина дат — CHANGELOG).
