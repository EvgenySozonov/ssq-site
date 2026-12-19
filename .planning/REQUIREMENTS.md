# Requirements: SSQ-site

Источник: [docs/product.md](../docs/product.md) (PRD, high). Всего v1-требований: 6. Конкурирующих вариантов приёмки нет.
Актуальный каркас — статический HTML в `www/` без сборки ([ADR-003](../docs/adr/ADR-003-static-website-no-build.md)); acceptances под Astro-автогенерацию заменены, помечены датой.

## REQ-multipage-site
- **Description:** Полнофункциональный многостраничный сайт «Умный квадрат» — услуги разработки умных домов и электромонтажа. Действующий состав: главная, обзор услуг, два направления, девять страниц услуг, контакты, политика ПДн, портфолио (вне навигации, noindex). Цены/о компании/блог/калькулятор — будущие маршруты.
- **Acceptance:** Все маршруты из карты (README секция «Карта URL↔файл») существуют (16 HTML) и связаны между собой: внутренние ссылки ведут только на существующие файлы. (Superseded, 2026-12-09: «собирается `astro build`; Lighthouse ≥ 90» — автогенерации в текущем каркасе нет.)
- **Scope:** сайт целиком, первый релиз.
- **Phase:** Phase 3.

## REQ-premium-positioning
- **Description:** Премиальное позиционирование — дизайн и кейсы продают вместо скидок; аудитория с чеком от сотен тысяч ₽ (владельцы квартир/домов в ремонте/новостройке, Москва и МО). Поведение: сначала работы и цены, затем контакт; лёгкий вход «бесплатный выезд». Тема — AYOCIN ([ADR-005](../docs/adr/ADR-005-design-system-ayocin.md)).
- **Acceptance:** нет в источнике (приёмка — через структуру главной, честный копирайтинг и дизайн-токены AYOCIN). (Superseded, 2026-12-01: приёмка через «Ночную медь». )
- **Scope:** позиционирование, аудитория.
- **Phase:** Phase 2.

## REQ-leads-telegram-form
- **Description:** Заявки — главный KPI: сообщения с формы → Telegram, звонки, повторные визиты. CTA первого экрана — «Бесплатный выезд для замера». Форма → [`www/cgi-bin/contact.py`](../www/cgi-bin/contact.py) (Python CGI, Beget, [ADR-002](../docs/adr/ADR-002-form-cgi-python-telegram.md)) → Telegram; позже — CRM заменой тела эндпоинта (адаптер).
- **Acceptance:** Форма реально доставляет заявки в Telegram (прод-smoke).
- **Scope:** конверсия, форма заявки.
- **Phase:** Phase 4.

## REQ-services-lines-hierarchy
- **Description:** Услуги сгруппированы по направлениям; каждое направление — раздел с посадочной (`/services/elektromontazh/`, `/services/umniy-dom/`). Направления и услуги — отдельные HTML-страницы; статья-обоснование — место блога.
- **Acceptance:** Посадочные обоих направлений и все их страницы услуг существуют и связаны: `/services/` → направления → услуги; общие хедер/футер без расхождений (lint-parity). (Superseded, 2026-12-09: «каркас строит направления циклом по `lines.json`» — JSON-автогенерации в текущем каркасе нет.)
- **Scope:** структура услуг, роутинг.
- **Phase:** Phase 1.

## REQ-growth-extensibility
- **Description:** Рост вместе с компанией: новое направление (например, «Солнечные панели») добавляется документированным ручным процессом — новые HTML-страницы в `www/services/` по образцу существующих, карточка на `/services/`, общий хедер/футер синхронно.
- **Acceptance:** процедура добавления направления описана в скилле [.claude/skills/ssq-add-service-content/SKILL.md](../.claude/skills/ssq-add-service-content/SKILL.md) и воспроизводима без правок «каркаса» (его нет — правки файла = правки сайта). (Superseded, 2026-12-09: «новая запись в `lines.json`, каркас строит раздел автоматически».)
- **Scope:** расширяемость каркаса.
- **Phase:** Phase 1.

## REQ-pdn-consent-152fz
- **Description:** Согласие на обработку персональных данных (чекбокс + политика на `/legal/privacy/` с реквизитами оператора-ИП) — обязательное требование 152-ФЗ до выката формы.
- **Acceptance:** нет в PRD; контракты проверки — [docs/security-checklist.md](../docs/security-checklist.md), [docs/qa.md](../docs/qa.md).
- **Scope:** правовые требования.
- **Phase:** Phase 4.

## Вне v1 (будущие фазы, без v1-REQ)

- Фаза 5 (v1.1): фото объектов и «живой» hero (съёмка — владелец).
- Фаза 6 (v1.1): блог — контент; до каркаса блога — новый ADR (сборка или струкура вручную).
- Фаза 7 (v1.1+): калькулятор и фильтр портфолио — без React-инфраструктуры (DEC-react-deferred).

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| REQ-multipage-site | Phase 3 | Pending |
| REQ-premium-positioning | Phase 2 | Pending |
| REQ-leads-telegram-form | Phase 4 | Pending |
| REQ-services-lines-hierarchy | Phase 1 | Superseded implementation, acceptance не закрыта |
| REQ-growth-extensibility | Phase 1 | Superseded implementation, acceptance не закрыта |
| REQ-pdn-consent-152fz | Phase 4 | Pending |

Покрытие: 6/6 v1-требований, сирот и дублей нет. Реализация Phase 1 (планы 01-01…01-03, Astro-каркас) исполнена и затем снята вместе с каркасом ([ADR-003](../docs/adr/ADR-003-static-website-no-build.md)); в текущем каркасе acceptance двух REQ Phase 1 не закрыт — требуется перепланирование.
