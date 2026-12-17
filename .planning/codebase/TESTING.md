# Testing Patterns

> Снапшот карты (2026-12-17); Astro-версия (2026-10-27, vitest/Playwright-наборы) — в
> git-истории файла. Текущий контракт — [docs/qa.md](../../docs/qa.md) и
> [ADR-008](../../docs/adr/ADR-008-quality-gates.md).

## Автоматические гейты (пять линтеров Design OS, python stdlib)

Запуск: `cd design-os && npm run lint` (вход — [design-os/README.md](../../design-os/README.md)):

1. `lint-tokens` — синхрон DTCG ↔ сгенерированного `tokens.css`, идемпотентность, манифест `os.json`
2. `lint-visual` — запрет хардкода цветов в HTML
3. `lint-parity` — хедер/футер одинаковы на 16 страницах
4. `lint-adoption` — покрытие токенов → `ADOPTION.md`
5. `lint-anatomy` — контракт структуры страниц

## Ручной слой

- [docs/qa.md](../../docs/qa.md) — глобальные проверки каждой итерации + чек-лист «Форма» (honeypot, consent, rate-limit, 400/502, прод-smoke Telegram) + 152-ФЗ + доступность.
- [docs/test-case.md](../../docs/test-case.md) — приёмочные сценарии «что увидеть глазами» (16 страниц).
- claude-security:scan — перед каждым релизом; CONFIRMED-находки = блокер выката.

## Playwright MCP (UI-приёмка)

- Сценарии: отсутствие h-скролла на ~400px, навигация по страницам, error-ветка формы,
  FAQ-аккордеон, скриншоты финальной приёмки.
- Правило: ручная проверка «увидеть глазами» остаётся за владельцем по скриншотам,
  а не по живому сайту.
- Инструментарий — скилл webapp-testing (`.claude/skills/webapp-testing/`).

## Unit-тесты CGI

В текущем каркасе unit-набора для [`www/cgi-bin/contact.py`](../../www/cgi-bin/contact.py) нет (набор снят вместе с `site/`;
история — git). Ручной чек-лист «Форма» в [docs/qa.md](../../docs/qa.md) — действующий контракт.
Возврат тестов — отдельное решение ([.planning/ROADMAP.md](../ROADMAP.md), Phase 1+).

## Что не автоматизировано

- Прод-доставка заявок — только прод-smoke владельцем с реального устройства.
- Смысловые расхождения контактов между страницами (lint-parity ловит только разметку).
- Deploy-гейты — держатся скиллом ssq-deploy-beget, не тестом.
