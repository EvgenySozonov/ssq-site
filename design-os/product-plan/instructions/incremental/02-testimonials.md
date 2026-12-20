# Incremental 02 — секция `testimonials` (dry-run)

Выполняется после [01-shell.md](01-shell.md). Тестовая секция Design OS; реальных
отзывов нет — прод-состояние: секция скрыта.

## Что сделать

1. Прочитать вход по порядку (из [../../prompts/section-prompt.md](../../prompts/section-prompt.md),
   секция `testimonials`): спека → data-shape → sample-data → tests.md.
2. Прогнать кодовые проверки:
   `node design-os/product-plan/sections/testimonials/run-tests.mjs`
   — 5 проверок (пусто → ноль узлов; полнота карточек; CTA → /contacts/;
   опциональный objectUrl; доступность).
3. Скриншот-приёмка против [../../preview/testimonials/index.html](../../preview/testimonials/index.html):
   брейкпоинты 375/768/1280 (1/2/3 колонки), карточки по эталону `.card`, CTA по
   `.btn-primary`, отсутствие hex, отсутствие гор. скролла.
4. Ответить на открытые вопросы владельца из spec.md (счётчик в kicker, рейтинг,
   лимит длины, маршрут размещения, целевые ссылки objectUrl).

## Выход шага

- Секция как витрина логики (React) + HTML-эталон; прод-внедрение — отдельный
  контур (см. [../one-shot-instructions.md](../one-shot-instructions.md), шаг 3),
  не в этом шаге.
