# ADR-010: Архитектурная документация — C4 в Structurizr DSL

- **Статус**: Accepted (модель требует ревизии после снятия Astro)
- **Дата**: 2026-10-17

## Контекст

Нужен способ описывать архитектуру, читаемый и обновляемый; выбор между
Mermaid и C4.

## Решение

- **C4-модель в Structurizr DSL** + Structurizr Lite (Docker) для рендера:
  [c4/](../../architecture/common/README.md) — 5 видов (Context, Containers,
  FormFlow, Production, DeployPipeline).
- Docker принят **только как тулинг C4** (Lite); dev-runtime сайта остаётся
  без Node ([ADR-003](ADR-003-static-website-no-build.md)).

## Последствия

- ⚠️ Модель описывает Astro-стек — ревизия при следующем обновлении модели
  (контейнеры не отражают снятие Astro 2026-12-09 и Design OS 2026-12-11).
- Правила ведения — README в папке c4/.
