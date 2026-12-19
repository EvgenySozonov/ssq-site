# Roadmap: SSQ-site (студия «Умный квадрат» — электромонтаж и умный дом)

## Overview

Каркас v1.0 переписан под статический сайт в `www/` без сборки ([ADR-003](../docs/adr/ADR-003-static-website-no-build.md), карта — README секция «Карта URL↔файл»); прежний Astro-план фаз 1–4 частично исполнен и затем снят вместе с каркасом — его планы Phase 1 сохранены ниже как executed history, но сама фаза не принята: acceptance двух требований остаётся открытым и требует перепланирования. Дальше: перепланирование Phase 1 под ручное HTML-расширение, затем премиальная главная/страницы релиза на теме AYOCIN ([ADR-005](../docs/adr/ADR-005-design-system-ayocin.md)), затем правовой гейт 152-ФЗ и rsync-выкат ([ADR-001](../docs/adr/ADR-001-beget-hosting-rsync-deploy.md)) с реальной доставкой заявок в Telegram. Калькулятор, фильтр портфолио, фото и блог остаются за пределами v1.0 как будущие фазы (без React-инфраструктуры — DEC-react-deferred).

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): planned milestone work
- Decimal phases (2.1, 2.2): urgent insertions (marked with INSERTED)

- [ ] **Phase 1: Данные и каркас услуг** — перепланирование: направления и услуги как статические HTML; acceptance открыт
- [ ] **Phase 2: Премиальная главная** — витрина по канону AYOCIN: честный копирайтинг, скрывающиеся пустые блоки
- [ ] **Phase 3: Страницы релиза и SEO** — оставшиеся маршруты v1 (цены, о компании, 404) + SEO-база
- [ ] **Phase 4: Правовой гейт 152-ФЗ и выкат** — реквизиты ИП в политике, rsync-выкат, прод-доставка заявок в Telegram

## Phase Details

### Phase 1: Данные и каркас услуг
**Goal**: Направления и услуги — существующие и связанные статические маршруты `/services/<направление>/<услуга>/`; добавление третьего направления — документированная ручная процедура, ноль «каркаса» (сборки нет — [ADR-003](../docs/adr/ADR-003-static-website-no-build.md)).
**Depends on**: текущие 16 страниц `www/` (реализация ниже под Astro снята; acceptance в текущем каркасе не закрыт)
**Requirements**: REQ-services-lines-hierarchy, REQ-growth-extensibility ([.planning/REQUIREMENTS.md](REQUIREMENTS.md))
**Success Criteria** (what must be TRUE):
  1. `/services/` ведёт на посадочные обоих направлений; каждое посадочное — на все свои страницы услуг; битых внутренних ссылок нет (линкер).
  2. Процедура добавления направления описана в скилле [ssq-add-service-content](../.claude/skills/ssq-add-service-content/SKILL.md) (страницы по образцам, карточки, цены «по смете», карта) и воспроизводима.
  3. UAT по [docs/test-case.md](../docs/test-case.md) пройден для страниц услуг текущей реализации (не унаследован от Astro-планов).
**Progress**: 3/3 планов исполнено (Astro-каркас, снят) — `Awaiting UAT / superseded implementation`; фаза не принята, требуется перепланирование после [ADR-003](../docs/adr/ADR-003-static-website-no-build.md).

Plans (executed history — не отмечать принятой):
**Wave 1**
- [x] 01-01-PLAN.md — гейт vitest (npm test) + контрактный слой lib/data.ts: zod-схемы §4.1–§4.6, инварианты D-02/D-06/D-07, тест добавляемости на чистых функциях *(Astro-каркас, снят 2026-12-09)*

**Wave 2** *(выполнено 2026-11-29)*
- [x] 01-02-PLAN.md — данные услуг D-01…D-05 lines/pricing.json + каркас /services/ на getStaticPaths *(Astro-каркас, снят 2026-12-09)*

**Wave 3** *(выполнено 2026-11-29)*
- [x] 01-03-PLAN.md — site.json до контракта §4.6 + де-хардкод contacts.astro + финальная human-check приёмка test-case.md шаг 1 *(Astro-каркас, снят 2026-12-09)*

**Примечания**: DEC-lines-contract (`lines.json`) — исторический для текущего каркаса; см. [PROJECT.md](PROJECT.md).

### Phase 2: Премиальная главная
**Goal**: Главная продаёт премиальность без скидок: структура секций по канону [docs/design-system/patterns.md](../docs/design-system/patterns.md), честный копирайтинг бренда, тема AYOCIN — до правового гейта и выката.
**Depends on**: Phase 1
**Requirements**: REQ-premium-positioning
**Success Criteria** (what must be TRUE):
  1. Секции главной по эталонам: Hero → Услуги (карточки направлений) → Стандарты работы (4 проверяемых обязательства) → Процесс → Работы (скрыт при пустой коллекции) → Цены-превью → Отзывы (скрыт при пустых данных) → FAQ (`<details>`, без JS) → CTA-футер.
  2. Все цвета/шрифты/отступы — только через токены (`design-os/tokens/*.json` → сгенерированный [`www/styles/tokens.css`](../www/styles/tokens.css)), хардкода нет (lint-visual).
  3. Ни одной неподтверждаемой цифры и ни одной «0 ₽» вместо «по смете»; основной CTA — «Бесплатный выезд для замера».
  4. ~400px без горизонтального скролла; `prefers-reduced-motion` отключает анимации; контраст ≥ WCAG AA; навигация с клавиатуры.
**Plans**: TBD

Plans:
- [ ] 02-01: TBD

### Phase 3: Страницы релиза и SEO
**Goal**: Оставшиеся маршруты первого релиза в едином стиле с корректной мета-разметкой — многостраничный сайт без болванок и пустых обещаний.
**Depends on**: Phase 1, Phase 2
**Requirements**: REQ-multipage-site
**Success Criteria** (what must be TRUE):
  1. `/pricing/` с открытыми ценами («от …» / «по смете»); `/about/` — 4 проверяемых стандарта вместо биографии с цифрами; `/portfolio/` — честное пустое состояние (открывается, вне навигации).
  2. Несуществующий URL отвечает самостоятельной 404-страницей в общем стиле (долг приёмки 2026-10-18 не закрыт).
  3. У будущих разделов (блог, калькулятор) — честные решения при появлении: файл есть → маршрут есть; заглушки не создаются.
  4. У каждой страницы собственные title/description, `<html lang="ru">`, OG-теги; sitemap/robots и schema.org — по решению Phase 3.
**Plans**: TBD

Plans:
- [ ] 03-01: TBD

**UI hint**: yes

### Phase 4: Правовой гейт 152-ФЗ и выкат
**Goal**: Сайт легально принимает заявки на проде Beget через rsync `www/` по SSH: форма доставляет в Telegram, все гейты зелёные — состояние «готов к выкату» владельца подтверждено продом, а не локалью.
**Depends on**: Phase 1, Phase 2, Phase 3
**Requirements**: REQ-leads-telegram-form, REQ-pdn-consent-152fz
**Success Criteria** (what must be TRUE):
  1. `/legal/privacy/` — политика с реквизитами оператора (ИП: ФИО/ИНН/ОГРНИП), чекбокс согласия формы связан с ней; выкат без политики заблокирован [docs/security-checklist.md](../docs/security-checklist.md).
  2. Деплой rsync `www/` (включая `cgi-bin/contact.py` + `.htaccess`, без `__pycache__` и `*.pyc`) отработал end-to-end; rollback в `~/releases/backup-<ts>/` проверен обратным rsync.
  3. Прод-smoke с реального устройства: заявка с прод-формы приходит в Telegram; без согласия — блокировка; honeypot — маскированный «успех» без доставки; отказ Telegram → 502 и телефон как альтернативный канал; rate-limit по IP активен.
  4. Секреты только в `/home/<user>/.env-ssq` (`.env` не в git); claude-security:scan без CONFIRMED-находок; пять линтеров Design OS + ручные проверки [docs/qa.md](../docs/qa.md) зелёные.
  5. Контактные данные реальны и не заглушки (телефон/email/адрес/часы утверждены владельцем); `smart-sq.ru` отвечает 301 на основной домен.
**Plans**: TBD

Plans:
- [ ] 04-01: TBD

**Примечания**: Действия владельца, без которых фаза не стартует: реквизиты ИП и реальные контакты, токены Telegram-бота, включение CGI в панели Beget, DNS/301 smart-sq.ru. Контракт CGI — [ADR-002](../docs/adr/ADR-002-form-cgi-python-telegram.md), безопасность — [ADR-004](../docs/adr/ADR-004-form-cgi-security.md).

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Данные и каркас услуг | 3/3 | Awaiting UAT / superseded implementation — перепланирование | - |
| 2. Премиальная главная | 0/TBD | Not started | - |
| 3. Страницы релиза и SEO | 0/TBD | Not started | - |
| 4. Правовой гейт 152-ФЗ и выкат | 0/TBD | Not started | - |

## За пределами v1.0 (v1.1 и далее — будущие фазы)

Формализуются при старте следующего milestones (`/gsd-new-milestone`); сейчас зафиксированы решением владельца (2026-10-27):

- **Фаза 5 (v1.1): Фото объектов и «живой» hero** — съёмка (действие владельца, 5–7 кадров минимум одного объекта), full-bleed фото под текстом без CLS.
- **Фаза 6 (v1.1): Блог** — контент-план и статьи-обоснования направлений; выбор механизма (ручной HTML или возврат сборки) — через новый ADR в момент появления второго формата контента.
- **Фаза 7 (v1.1+): Калькулятор и фильтр портфолио** — интерактив без React-инфраструктуры (vanilla `<script>`-острова по образцу формы контактов); React не добавляется, пока остров не обоснует её необходимость (DEC-react-deferred). CRM-адаптер — отдельным контуром по мере появления второго процесса.
