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

## 2026-12-24. Главная: лестница зазоров, смета без карточек, крупная цифра гарантии
- Пакет 3 плана по [аудиту Hallmark](reports/2026-12-24-hallmark-remediation-plan.md):
  зазоры между секциями перестали быть одинаковыми — 144 / 120 / 160 / 128 / 160 px
  (добавлены классы `.mt-30` и `.mt-40` на шкале `--spacing`); смысл: разная ступень отделяет
  разные смыслы, а не «ещё одна секция».
- «Ориентиры по ценам» собраны без карточек: две колонки с hairline-линией сверху и
  рулированной сметой (`.price-row`), как в эталоне [patterns.md](design-system/patterns.md).
- В секции гарантии вынесена цифра «3 года» классом `.figure-lg` (`--text-5xl`, display-шрифт)
  с подписью «гарантия по договору» — единственная цифра страницы, вынесенная вstatement.
- Правила «секция начинается с h2 или факта-строки» и «пустоту закрывает масса, не абзацы»
  записаны в [guidelines.md](design-system/guidelines.md).

## 2026-12-24. «Как идёт работа» v8c: один сигнал на hover, скрим под читаемость
- Пакет 2 плана по [аудиту Hallmark](reports/2026-12-24-hallmark-remediation-plan.md):
  у карточек снят зум фото (`scale(1.1)`) и смена цвета текста на hover — остался только
  ролл заголовка по буквам. Причина: правило «один сигнал на элемент, обратная связь
  не на изображении»; фото и текст теперь неподвижны.
- Скрим `.pflow-card::after` переделан в двухступенчатый: снизу плотная зона под текстом
  (`espresso` 92% у кромки → 58% к 46% высоты → прозрачно к 60%), сверху мягкая под номер
  (52% → прозрачно к 36%). Замер под штрихами: заголовки 5,9–7,2:1, описания 7,2–7,8:1,
  номера 3,3–5,9:1 (было 2,3–2,8:1 у заголовков) — [app.css](../www/styles/app.css).
- Капс мелких подписей (`.small-print`) остаётся как house rule AYOCIN, записано в
  [guidelines.md](design-system/guidelines.md) — внешние чек-листы (Hallmark, гейт 67)
  считают это дефектом, у нас это осознанный выбор.
- Спека секции — вариант 8c ([spec.md](../design-os/product-plan/sections/process-steps/spec.md)),
  тесты и превью-эталон синхронизированы, три скриншота превью пересобраны.

## 2026-12-24. Класс-слой: альфа-литералы → color-mix, шаг 4px, :active у ссылок
- Пакет 1 плана по [аудиту Hallmark](reports/2026-12-24-hallmark-remediation-plan.md): в
  [app.css](../www/styles/app.css) четыре цвета с альфой переведены на `color-mix` с существующими
  токенами (`--color-bg` 70% и 18%, `--color-text-muted` 70%, `--color-espresso-surface` 18%);
  дублирующие блоки `@supports` удалены — проект и так зависит от `color-mix` (скрим `.pflow-card::after`).
  Новые токены и `tokens:build` не понадобились.
- Уточнение к аудиту: у `.text-bg/70` и `.field::placeholder` литерал был **автофоллбэком** Tailwind
  (следом шёл `@supports` с токеном), а у `::selection` фоллбэк и современная ветка ссылались на разные
  токены — это и была настоящая ошибка. Единственным значением литерал был у двух правил `band-espresso`.
- Шаг 4px: `.btn` 10→12px, `.field` 10→12px. Поле стало 49px против кнопки 48px (было 45 против 48) —
  паритет высот улучшился, но требование «поле равно кнопке» (гейт 39a) остаётся открытым.
- Нажатие у текстовых ссылок: `a:not(.btn):active{opacity:.7}`; у кнопок `:active` был.
- Проверка: пиксельный диф против прежнего CSS при тёплом кэше шрифтов — на главной изменились только
  строки 753–800 (метка CTA), на `/contacts/` форма выросла на 16px, цветовые замены дали 0 пикселей
  разницы. Гейты Design OS 5/5, TDD секции 5/5, на 400px горизонтального скролла нет.

## 2026-12-24. Hero главной — новое фото: 3D-визуализация вместо гостиной с камином
- Решение владельца: hero заменяется кадром «кухня-гостиная с сенсорным управлением на
  столешнице». Файл [hero-living-room.jpg](../www/images/hero-living-room.jpg) перезаписан,
  исходник 5824×3264
  сжат до 1920×1076 (q82, 304 КБ вместо 4,7 МБ): hero — LCP-элемент, полноразмерный
  исходник отдавать нельзя.
- В разметке обновлены `alt` (прежний описывал камин, которого на кадре нет) и
  `width`/`height` 1024×694 → 1920×1076 (соотношение то же, сдвига макета нет).
- Происхождение и лицензия не указаны — файл предоставлен владельцем; в таблице
  провенанса [landing-images-sources.md](references/landing-images-sources.md) записано
  честно, без домыслов. Для остальных ассетов правило CC0/Burst не меняется.

## 2026-12-24. Секция «Как идёт работа» — v8b: фото в цвете по умолчанию
- Решение владельца: ч/б-старт v8 отменён. В [app.css](../www/styles/app.css) снято правило
  `.pflow-media{filter:saturate(0)}`, из `transition` у `.pflow-media` убран `filter`;
  hover в `@media (hover:hover) and (pointer:fine)` оставляет `scale(1.1)` и ролл заголовка
  (раскраски больше нет — цвет постоянный).
- Причина: обесцвечивание жило только в pointer-fine, поэтому десктоп показывал секцию
  серой, а тач — цветной; правка выравнивает оба контура.
- Цвет натуральный, без палитровой коррекции (грейд + тёплый слой отклонён), скрим `::after`
  по решению владельца не тронут. Скриншот-эмуляция «до» по контрасту совпадает с «после»:
  ч/б не меняет яркость, дефицит контраста на светлых фото существовал и раньше
  (медиана под штрихами 4.2–7.5:1, минимум 2.3–3.8:1 у заголовков карточек 2 и 3).
- Синхронизированы: [spec.md](../design-os/product-plan/sections/process-steps/spec.md) (вариант 8b),
  [tests.md](../design-os/product-plan/sections/process-steps/tests.md) п. 6, комментарии
  `data-shape.ts`, `run-tests.mjs`, [превью-эталон](../design-os/product-plan/preview/process-steps/index.html);
  три скриншота превью пересобраны (1280, 1280 hover, 400).

## 2026-12-24. Секция «Как идёт работа» — v8 «фото-карточки ч/б → цвет»
- Референс владельца — 21st.dev `vaib215/color-change-card`. `npx shadcn add` не применим:
  реестр 21st.dev отдаёт 403 `authentication_required`, а в проекте нет React/сборки (ADR-003).
  Исходник получен из превью-бандла `cdn.21st.dev/vaib215/color-change-card/default/bundle.*.html`.
- Механика перенесена на CSS: сетка 1→2 колонки, карточка `min-height: 256px`, фото
  `saturate(0)` → hover `saturate(1)` + `scale(1.1)`, ролл заголовка по словам и буквам
  (сплит — `initProcessRoll()` в [gsap-anim.js](../www/js/gsap-anim.js), каскад — `--dur-stagger`).
  Новые токены `--dur-reveal` (0.5s) и `--dur-stagger` (0.035s) в
  [motion.json](../design-os/tokens/motion.json).
- Бесконечная drag-карусель (v7) снята целиком: остров `initProcess`, классы `.process-*`,
  подключение `Draggable.min.js` / `InertiaPlugin.min.js`. Файлы плагинов удалены из `www/js/`
  2026-12-24 (решение владельца); в `www/js/` остались `gsap.min.js`, `ScrollTrigger.min.js`, `gsap-anim.js`.
- Отклонения от референса (сознательные): стрелка `↗` заменена номером шага (стрелка на
  неинтерактивной карточке обещает переход); добавлен скрим снизу — без него кремовый текст
  на светлых фото даёт контраст ниже 2:1; заголовки шагов не сокращались (правки текста — за владельцем).
- Фото — четыре новых CC0-снимка ([landing-images-sources.md](references/landing-images-sources.md)),
  ни один не дублирует уже стоящие на сайте. Временный сток до реальной съёмки объектов.
- Спека секции: [spec.md](../design-os/product-plan/sections/process-steps/spec.md); TDD-раннер
  `node design-os/product-plan/sections/process-steps/run-tests.mjs` — 5/5.


## 2026-12-23. Сторонний скилл ui-ux-pro-max: глобальная установка, роль справочная
- Поставлен `ui-ux-pro-max` (nextlevelbuilder/ui-ux-pro-max-skill, MIT, тег v2.15.0)
  командой `gh skill install … --agent claude-code --scope user --allow-hidden-dirs --pin v2.15.0`
  → `~/.claude/skills/ui-ux-pro-max` (3.5 МБ, 70 файлов). В git проекта не попал,
  `~/.claude/settings.json` установка не меняет, хуков не добавляет; удаление — сносом каталога.
- Отклонено: установка в `.claude/skills/` проекта (3.9 МБ в коммите вместе с тест-фикстурами);
  весь плагин через `/plugin marketplace` (тянет 7 скиллов, среди них конкурирующие с Design OS
  `design-system` и `ui-styling`); npm-путь `npm i -g ui-ux-pro-max-cli` (лишний, `gh skill install` нативный).
- Роль — справочник: стили, палитры, типографика, UX-эвристики. Токены и палитра остаются из
  `design-os` (AYOCIN), приоритет у скиллов `ssq-design-system` / `ssq-design-screen`.
  Правило закреплено в [CLAUDE.md](../CLAUDE.md):36, секция «Инструменты и среда».
- Проверка содержимого: в рабочих `scripts/*.py` нет `requests` / `socket` / `subprocess` /
  `os.system` / `eval` / `exec`; из сети только `urllib.parse` в `validate_data.py`; локальный
  поиск (`scripts/search.py`) работает.
- Риск: на запрос про умный дом / электромонтаж скилл рекомендует Glassmorphism, тёмный navy
  `#0F172A` и кислотно-зелёный CTA `#22C55E` — расходится с AYOCIN; следить, чтобы не подменял токены.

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
