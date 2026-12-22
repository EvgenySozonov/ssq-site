# Назначение файла

- Лог решений проекта. С 2026-12-12 разделён по типу: **архитектурные решения живут в
  [ADR-файлах](adr/) с полным контекстом и статусами** — ниже только указатель;
  **не-архитектурные решения вносятся сюда целиком**.
- Новые архитектурные решения: создаём `adr/ADR-NNN-<slug>.md` (номер по порядку,
  формат: Статус/Контекст/Решение/Последствия) и добавляем строку в таблицу ниже.

# Архитектурные решения — указатель

| ADR | Решение | Статус |
|---|---|---|
| [ADR-001](adr/ADR-001-beget-hosting-rsync-deploy.md) | Хостинг Beget Shared, деплой rsync; Vercel/Node-контур отклонены | Accepted |
| [ADR-002](adr/ADR-002-form-cgi-python-telegram.md) | Заявки: Python CGI (stdlib) → Telegram; CRM нет, адаптер на будущее | Accepted |
| [ADR-003](adr/ADR-003-static-website-no-build.md) | Многостраничная статика `www/` без сборки; Astro снят; git-история не переписывается | Accepted (supersedes «Astro-стек», 2026-10-16) |
| [ADR-004](adr/ADR-004-form-cgi-security.md) | Безопасность CGI: rate-limit XFF, Origin-гейт, лимиты длины, /tmp fail-open | Accepted |
| [ADR-005](adr/ADR-005-design-system-ayocin.md) | Дизайн-система AYOCIN; канон в docs/design-system; единого design.md нет | Accepted |
| [ADR-006](adr/ADR-006-design-os.md) | Design OS: DTCG → Style Dictionary → tokens.css, 5 линтеров, Storybook, os.json | Accepted (в части educational — честно помечено) |
| [ADR-007](adr/ADR-007-agent-permissions.md) | Политика прав агентов: allow/ask/deny, секреты вне git никогда | Accepted |
| [ADR-008](adr/ADR-008-quality-gates.md) | Контроль качества: линтеры Design OS + чеклисты qa.md + Playwright MCP + security:scan | Accepted (актуализировано 2026-12-09) |
| [ADR-009](adr/ADR-009-react-postponed.md) | React/фреймворк клиента — только после названной причины | Accepted |
| [ADR-010](adr/ADR-010-c4-docs.md) | Архдок — C4 в Structurizr DSL (модель требует ревизии после снятия Astro) | Accepted |
| [ADR-011](adr/ADR-011-design-os-product-plan.md) | Design OS — процесс «логика → код» по модели Builder Methods: спека секции + TS data-shape до React-компонента; двухрежимный пакет (React / HTML-эталон); Product Planning остаётся у GSD | Accepted |
| [ADR-012](adr/ADR-012-vercel-hosting.md) | Хостинг Vercel вместо Beget (ADR-001/002/004 superseded); форма — внешний сервис, выбор при реализации | Accepted |

Удалённые устаревшие записи (Astro-стек «вариант A», ESLint-гейты, «Ночная медь»,
lines.json, ядро v1.0 от 2026-11-17 и пр.) — в git-истории этого файла.

# Не-архитектурные решения

## 2026-12-19. Карта URL↔файл генерируется, how-site-works.md удалён
- `docs/how-site-works.md` удалён (решение владельца): дублировал дерево `www/` и устаревал первым.
- Карта URL↔файл — генерируется скриптом [.claude/helpers/site-map-build.cjs](../.claude/helpers/site-map-build.cjs)
  (источник — дерево `www/`); свежая таблица — секция «Карта URL↔файл» в [README.md](../README.md),
  продукт — [www/sitemap.xml](../www/sitemap.xml) (долг закрыт досрочно). Гейт `--check` — п.6 [qa.md](qa.md).
- Процедура добавления направлений/услуг — скилл
  [.claude/skills/ssq-add-service-content/SKILL.md](../.claude/skills/ssq-add-service-content/SKILL.md)
  + субагент «функциональный администратор» [.claude/agents/functional-admin.md](../.claude/agents/functional-admin.md)
  (решения D-05…D-08 — в [01-CONTEXT.md](../.planning/phases/01-dannye-i-karkas-uslug/01-CONTEXT.md)).

## 2026-10-16. Честный копирайтинг
- Компания только создаётся: многолетнего опыта, сданных объектов и отзывов нет.
- Правило: ни одной цифры, которую нельзя подтвердить. Вместо «опыта N лет» продаём
  проверяемые стандарты работы (фикс-смета, фотофиксация, документация, гарантия
  3 года) — формулировки в [content/strategy.md](content/strategy.md).
- Секции «Работы» и «Отзывы» — скрываются при пустых данных; цены без
  подтверждения — «по смете» (маркер price-value в [ADR-006](adr/ADR-006-design-os.md)).

## 2026-10-16. Контент ведёт владелец сам
- Через git/Markdown — CMS не нужна. Тексты в [content/strategy.md](content/strategy.md)
  и правки прямо в `www/`.

## 2026-10-16. Лид на первом экране
- «Бесплатный выезд для замера» — низкий порог входа; премиальность несёт дизайн.
- На главной: основной CTA «Заказать бесплатный замер», вторичный — «Смотреть услуги».

## 2026-10-16. 152-ФЗ — до выката формы
- Политика ПДн ([legal/privacy](../www/legal/privacy/index.html)) + обязательный
  чекбокс согласия до выката; форма ссылается на политику. Не предмет «потом»;
  гейт — [security-checklist.md](security-checklist.md) и [qa.md](qa.md).
