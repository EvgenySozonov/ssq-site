---
name: ssq-design-screen
description: "React-компонент экрана секции SSQ-site по процессу Design OS «логика → код» (ADR-011, этап 2): компонент React + Tailwind-классы на токенах AYOCIN + TDD-проверка по спеке секции. Использовать ПОСЛЕ ssq-section-spec, при задачах «сделай секцию/блок по спеке», «сопроектируй экран», в Phase 2 и для будущих продуктов. Продуктивные правки www/ не выполняются — HTML-конвертация отдельным шагом ssq-export-product."
---

# Компонент экрана (Section Design, этап 2 из 2)

Правила процесса: [ADR-011](../../../docs/adr/site/ADR-011-design-os-product-plan.md);
структура — [product-plan/README.md](../../../design-os/product-plan/README.md).
Аналог команды `/design-screen` Builder Methods. Требование процесса: спека секции
(`sections/<id>/spec.md` + `data-shape.ts` + `sample-data.ts`) уже создана
скиллом [ssq-section-spec](../ssq-section-spec/SKILL.md) — если её нет, сначала он.

## Шаги

1. Прочитай `product-plan/sections/<id>/spec.md`, `data-shape.ts`, `tests.md`.
2. **Компонент** `product-plan/components/<SectionId>.tsx`: React + Tailwind-классы;
   данные — пропом по интерфейсам `data-shape.ts`; sample-data передавать из
   `sample-data.ts` (в рендере не хардкодить).
3. **Значения** — только токены AYOCIN (ссылки на [tokens/](../../../design-os/tokens/),
   CSS-переменные), hex-значения запрещены ([ADR-006](../../../docs/adr/site/ADR-006-design-os.md)).
   Tailwind-слой у сайта уже Tailwind-подобен ([app.css](../../../www/styles/app.css)) —
   классы компонента сверять с существующим класс-слоем, чтобы конвертация в HTML
   была прямой.
4. **TDD по `tests.md`** — раннер по конвенции прогона 2026-12-19:
   `sections/<id>/run-tests.mjs` (Node из `design-os/` — esbuild-трансформация TSX →
   `react-dom/server` renderToString; зависимости только из design-os/node_modules,
   новых не ставить). Прогнать exit 0; непроверяемое кодом — чек-лист скриншот-приёмки
   рядом с preview. Временный транслированный код класть в `sections/<id>/.build-tmp/`.
5. Доступность: семантические теги, alt, aria по потребности, `motion-safe:`
   для анимаций (паттерн живых страниц www/).

## Правила

- **JSX-атрибут класса — `class`, не `className`**: компонент конвертируется в HTML
  напрямую (ADR-011), прямая конвертация важнее dev-only предупреждения React.
- **Нужной утилиты нет в класс-слое** ([www/styles/app.css](../../../www/styles/app.css)): рабочий вариант —
  локальный shim в preview с пометкой «не прод»; попадание утилиты в класс-слой —
  отдельная правка через гейты ADR-008, не в этом скилле.
- Скриншоты приёмки — рядом с preview (`preview/<id>/screenshot-<w>.png`).
- Компонент — витрина логики, не прод: не трогать `www/`, sitemap, гейты Design OS.
- Один экран = один файл-компонент; подсекции — внутренние функции/подкомпоненты файла.
- Цены — «по смете» (если владелец не дал подтверждённой цифры).
- Расхождение со спекой — остановиться и предложить владельцу правку спеки, а не кода
  (изменение решения = правка спеки синхронно — правило docs-truth).
