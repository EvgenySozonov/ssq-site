# UX-карта SSQ-site: путь заявки, экраны и переходы, состояния формы

**Назначение:** единая карта фактического пути пользователя по 16 статическим HTML-страницам — экраны, рёбра переходов, состояния формы и разрывы пути. Актуальная карта URL ↔ файл — секция «Карта URL↔файл» [README.md](../../README.md); маршруты/каркас — [adr/ADR-003-static-website-no-build.md](../adr/site/ADR-003-static-website-no-build.md).

**Скоп документа — флоу и состояния.** Каталог UI-паттернов не здесь: токены — [www/styles/tokens.css](../../www/styles/tokens.css), дизайн-система AYOCIN — [design-system/index.md](design-system/index.md).

**Канон — не здесь.** Документ описывает фактическое поведение кода и помечает планы ⏳. Канонические источники:

| Что | Канон |
|---|---|
| Маршруты, файлы | секция «Карта URL↔файл» [README.md](../../README.md); деплой — скилл [ssq-deploy-beget](../../.claude/skills/ssq-deploy-beget/SKILL.md) |
| Контракт формы (поля, honeypot, rate-limit, 400/502, доставка) | [ssq-form-cgi](../../.claude/skills/ssq-form-cgi/SKILL.md) |
| Гейты и ручные испытания формы | [qa.md](qa.md) + [test-case.md](test-case.md) |
| Ревью юзабилити (шкала 0–4) | [docs/site/reports/](../site/reports/), [ssq-usability-heuristics](../../.claude/skills/ssq-usability-heuristics/SKILL.md) |
| Решения по UX | [memory.md](memory.md) и ADR в [docs/site/adr/](../adr/site/) |

## Обслуживание документа (анти-устаревание)

Обновлять раздел **до коммита** правки по триггеру:

| Триггер | Что обновить | Проверка |
|---|---|---|
| Добавлен/удалён маршрут | § Экраны + § Рёбра переходов | `find www -name "index.html" | sort` |
| Правка хедера/футера/меню | § Рёбра переходов | `grep -rn "href" www --include=index.html` + гейт `lint-parity` |
| Правка формы или [api/contact.js](../../www/api/contact.js) | § Состояния формы — только ссылка на контракт, без его дублирования | [qa.md](qa.md), «Форма» + [security-checklist.md](security-checklist.md) |
| Добавлена/удалена страница услуги | § Экраны + § Путь заявки | `find www/services -name "index.html" | sort` |
| `/portfolio/` встроен в навигацию | § Путь заявки + § Разрывы | `grep -rn 'href="/portfolio/"' www --include=index.html` |
| Смена темы/токенов | Сюда не заносить — только [design-system/index.md](design-system/index.md) | [design-system/tokens.md](design-system/tokens.md) |

## Путь заявки (золотой путь)

```mermaid
graph LR
  H["Главная /"] -->|"хедер и кнопка «Смотреть услуги»"| S["/services/"]
  H -->|"карточки направлений и цены"| SL["Страница направления"]
  S -->|"карточка направления"| SL
  SL -->|"навигатор «Что вы ищете?»"| AN["Якорь услуги"]
  AN -->|"заголовок услуги"| SV["Отдельная страница услуги"]
  SL -->|"CTA направления или услуги"| C["/contacts/"]
  SV -->|"«Получить расчёт»"| C
  H -->|"CTA главной"| C
  C -->|"успешная отправка"| OK["sending → ok, form.reset(), role=status"]
  C -->|"ошибка сети или сервера"| TEL["текст ошибки + tel:"]
  H -->|"tel: в хедере и финальном CTA"| TEL
  P["/portfolio/ — вне навигации"] -.->|"входящих рёбер нет"| NONE["вход только по прямому URL ⏳"]
```

## Экраны

Проверка: `find www -name "index.html" | sort` — 16 файлов.

| Маршрут | Статус | Файл | Вход через |
|---|---|---|---|
| `/` | есть | [www/index.html](../../www/index.html) | логотип любой страницы, прямой URL |
| `/services/` | есть | [www/services/index.html](../../www/services/index.html) | хедер/футер, главная |
| `/services/elektromontazh/` | есть | [www/services/elektromontazh/index.html](../../www/services/elektromontazh/index.html) | `/services/`, главная, пять страниц услуг направления |
| `/services/umniy-dom/` | есть | [www/services/umniy-dom/index.html](../../www/services/umniy-dom/index.html) | `/services/`, главная, четыре страницы услуг направления |
| `/services/<направление>/<услуга>/` | 9 страниц есть | 5 файлов в [www/services/elektromontazh/](../../www/services/elektromontazh) и 4 в [www/services/umniy-dom/](../../www/services/umniy-dom) | заголовки услуг на странице направления, прямой URL |
| `/contacts/` | есть | [www/contacts/index.html](../../www/contacts/index.html) | хедер/футер, CTA главной, направлений и услуг |
| `/portfolio/` | есть, осознанно вне навигации | [www/portfolio/index.html](../../www/portfolio/index.html) | только прямой URL; `noindex, nofollow` |
| `/legal/privacy/` | есть; реквизиты и срок хранения ⏳ | [www/legal/privacy/index.html](../../www/legal/privacy/index.html) | футер и согласие в форме |
| 404 | отсутствует | — | неверные URL обрабатывает хостинг без отдельной страницы сайта |

## Рёбра переходов

Проверка: `grep -rn "href" www --include=index.html`.

| Откуда | Куда | Файл |
|---|---|---|
| Хедер любой страницы | логотип → `/`; «Услуги» → `/services/`; «Контакты» и CTA → `/contacts/`; телефон → `tel:` | общий хедер в каждом из 16 HTML |
| Футер любой страницы | `/services/`, `/contacts/`, `/legal/privacy/` | общий футер в каждом из 16 HTML |
| Главная | `/contacts/`, `/services/`, обе страницы направлений, `tel:` | [www/index.html](../../www/index.html) |
| `/services/` | обе страницы направлений | [www/services/index.html](../../www/services/index.html) |
| Страница направления | якоря услуг, отдельные страницы услуг, `/contacts/` | [Электромонтаж](../../www/services/elektromontazh/index.html), [Умный дом](../../www/services/umniy-dom/index.html) |
| Страница услуги | родительское направление через «Все услуги направления»; `/contacts/` через CTA | пример: [razvodka-elektriki/index.html](../../www/services/elektromontazh/razvodka-elektriki/index.html) |
| `/contacts/` | `tel:`, `/legal/privacy/` из чекбокса согласия | [www/contacts/index.html](../../www/contacts/index.html) |
| `/portfolio/` | стандартные хедер/футер; отдельных кейсов и фильтра нет | [www/portfolio/index.html](../../www/portfolio/index.html) |

Проверка осознанной сироты: `grep -rn 'href="/portfolio/"' www --include=index.html` — ожидаемо пусто.

## Состояния формы заявки

Реализация — форма и инлайн-`<script>` в [www/contacts/index.html](../../www/contacts/index.html):1-2. Контракт полей, honeypot, rate-limit, доставки и кодов 400/502 — [ssq-form-cgi](../../.claude/skills/ssq-form-cgi/SKILL.md); ниже только фактические состояния UI. Проверка — [qa.md](qa.md), раздел «Форма», и прод-смок из [security-checklist.md](security-checklist.md).

| Состояние | Триггер | Фактическое поведение | Привязка к HTML/JS |
|---|---|---|---|
| idle | первое открытие | поля пусты, статус скрыт | `#contact-status[hidden]` |
| ошибка поля | submit с пустым именем/телефоном или неверным номером РФ | текст под полем, `aria-invalid=true`, фокус на первой ошибке; запрос не отправляется | `[data-error-for]`, валидаторы имени и телефона |
| повторная валидация | ввод в поле с `aria-invalid=true` | ошибка снимается, когда поле стало валидным | обработчик `input` |
| ошибка согласия | чекбокс не отмечен | текст под согласием; снимается при отметке | `#contact-consent-error`, обработчик `change` |
| sending | клиентская валидация пройдена | кнопка `disabled`, стрелка заменяется на `…`, статус скрыт | обработчик `submit` |
| ok | HTTP успех и `data.ok === true` | `form.reset()`, ошибки очищены, показано подтверждение | `#contact-status[role=status]` |
| серверная ошибка | HTTP не успешен или ответ содержит `data.error` | текст сервера либо общий текст + `tel:`; успех не показывается | ветка `else` после `fetch` |
| сетевой отказ | `fetch` бросил исключение | общий текст + `tel:` из `data-phone`/`data-phone-href` | `catch` |
| завершение запроса | любой исход после отправки | кнопка снова доступна, стрелка `→`; показанный статус сохраняется | `finally` |

## Разрывы пути пользователя (факты, решения — за владельцем)

Проверка: `find www -name "index.html" | sort` + `grep -rn "href" www --include=index.html`.

1. **Нет отдельного ребра «все направления»** на страницах направлений: переход на `/services/` доступен через общий хедер/футер, но не через контекстный breadcrumb. Для отдельных страниц услуг обратное ребро к родительскому направлению есть.
2. **404-страница отсутствует.** Пользователь неверного URL не получает фирменную навигацию к услугам и контактам; долг зафиксирован в [qa.md](qa.md).
3. **Политика ПДн содержит незаполненные реквизиты, email и срок хранения.** До их заполнения форма не проходит юридический релизный гейт [security-checklist.md](security-checklist.md).

**Осознанное исключение, не дефект:**
- `/portfolio/` вне навигации и с `noindex, nofollow` — решение владельца 2026-11-17 до публикации реальных фото. Страница имеет стандартные хедер/футер, но другие страницы на неё не ссылаются.

## ⏳ Планы, меняющие карту

| План | Источник | Эффект на карту |
|---|---|---|
| Новое направление или услуга | [product.md](product.md) + [ADR-003](../adr/site/ADR-003-static-website-no-build.md) | ручное создание HTML, новые экраны и ссылки; после правки обновить эту карту |
| Портфолио/кейсы в пути заявки | [.planning/ROADMAP.md](../../.planning/ROADMAP.md) | ребро Главная/Услуги → Кейс → Контакты; снять осознанное исключение только по решению владельца |
| Фирменная 404 | разрыв №2 выше | новый экран и рёбра к `/services/` и `/contacts/` |

**Дата и фактура:** актуализировано 2026-12-17 по 16 HTML-файлам в `www/`; историческая карта каркаса от 2026-11-18 замещена фактическими файлами, ссылками и селекторами текущего сайта.
