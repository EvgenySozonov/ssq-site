---
phase: 01-dannye-i-karkas-uslug
verified: 2026-12-22T02:30:00Z
status: passed
score: 8/9 must-haves verified
behavior_unverified: 1
nyquist_compliant: true
overrides_applied: 0
re_verification: first-run; владелец 2026-12-22: UAT 4/4 pass, all human_verification items closed, phase accepted
covered_files:
  - ".planning/phases/01-dannye-i-karkas-uslug/01-01-PLAN.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-01-SUMMARY.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-02-PLAN.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-02-SUMMARY.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-03-PLAN.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-03-SUMMARY.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-04-PLAN.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-04-SUMMARY.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-05-PLAN.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-05-SUMMARY.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-06-PLAN.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-06-SUMMARY.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-07-PLAN.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-07-SUMMARY.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-08-PLAN.md"
  - ".planning/phases/01-dannye-i-karkas-uslug/01-08-SUMMARY.md"
  - "www/services/elektromontazh/index.html"
  - "www/services/elektromontazh/podklyuchenie-plit-i-tehniki/index.html"
  - "www/services/elektromontazh/ustanovka-shchita/index.html"
  - "www/services/elektromontazh/zamena-rozetok-vyklyuchateley/index.html"
  - "www/services/umniy-dom/index.html"
  - "www/services/umniy-dom/umnoe-rele-osvescheniya/index.html"
  - "www/services/umniy-dom/umnye-rozetki/index.html"
  - "www/services/umniy-dom/umnyy-termostat/index.html"
covered_digest: "v4:sha256:415ab5f7f512b2f4b83ebf3f55d4855124cdfd4dc114c4258163edec8895efa9"
behavior_unverified_items:
  - truth: "UAT по docs/test-case.md пройден для страниц услуг текущей реализации (SC-3 ROADMAP)"
    test: "Сценарии human-check (а)–(г) из 01-08-SUMMARY.md — приёмка владельца по скринам screens/01-08/ (или живой http://localhost:8000)"
    expected: "Иерархия /services/ читается, формы совпадают с эталонами patterns.md, цены «по смете», w400 без горизонтального скролла, правый край не обрезается; подпись владельца по скринам (D-10)"
    why_human: "Визуальная читаемость иерархии/тонов и приёмка владельца — подписное решение (D-10, ADR-008); линкер доказывает существование файлов, но не визуальное качество"
human_verification: # harvest 01-08-SUMMARY (D-09, сценарии а–г)
  - test: "Сценарий (а) — навигация по разделам услуг: пройти /services/ → обе посадочные → все 9 услуг; возвратные ссылки «Все услуги направления» (test-case.md п.1/2/4)"
    expected: "Иерархия читается: nav-оглавление с якорями, цены «по смете», формы совпадают с эталонами patterns.md, возвратные ссылки работают"
    why_human: "Читаемость иерархии и навигационная логика автоматом не проверяются (D-10)"
  - test: "Сценарий (б) — контрольный прогон REQ-growth-extensibility: открыть 01-07-control-run-report.md и screens/01-07/"
    expected: "Отчёт показывает полный прогон операции B с зелёными гейтами; демо-страниц в www/ нет; процедура понятна владельцу для будущего добавления направления"
    why_human: "Готовность владельца пользоваться runbook'ом — субъективная оценка, автоматом не выражается"
  - test: "Сценарий (в) — форма на /contacts/: 6 пунктов чек-листа «Форма» qa.md (подсветка, доставка в Telegram не проверяется до Phase 4, honeypot, без чекбокса — блокировка, лимитатор, недоступный эндпоинт) + FAQ-аккордеон <details> без JS"
    expected: "Форма валидирует поля, honeypot маскируется под успех, FAQ details раскрываются руками и с клавиатуры"
    why_human: "Интерактивный сценарий формы — ядро ручного UAT (qa.md); honeypot/лимитирование линтерами не покрываются"
  - test: "Сценарий (г) — визуальная приёмка финальных скринов 11 страниц скоупа screens/01-08/ против эталонов patterns.md (w1280/w400)"
    expected: "Формы соответствуют эталонам, тема AYOCIN, на w400 без горизонтального скролла; известное наблюдение обрезки правого края на w400-скринах (Deferred 01-04-SUMMARY) проверяется на живом рендере"
    why_human: "Тон/оформление «выглядит как задумано» — подписное решение владельца (D-10); nyquist_compliant: false до подписи"
---

> Приёмка владельца 2026-12-22: UAT 4/4 pass (01-UAT.md) — все human_verification закрыты, фаза принята.


# Phase 01: Данные и каркас услуг (перепланирование) — Verification Report

**Phase Goal:** Направления и услуги — существующие и связанные статические маршруты `/services/<направление>/<услуга>/`; добавление третьего направления — документированная ручная процедура, ноль «каркаса» (сборки нет — ADR-003).
**Verified:** 2026-12-22T02:30:00Z
**Status:** human_needed (автоматический слой весь зелёный; остаётся приёмка владельца по скринам — D-10)
**Re-verification:** No — initial verification

## Goal Achievement

Автоматический слой фазы целиком воспроизведён верифаером в этой сессии (не по SUMMARY-заявкам):

| Гейт | Команда | Факт |
|---|---|---|
| 5 линтеров Design OS | `cd design-os && npm run lint` | 5/5 зелёные, exit 0 |
| Карта/sitemap | `node .claude/helpers/site-map-build.cjs --check` | «ок (16 страниц, sitemap актуален)», exit 0 |
| Линкер HREF по всему www | node-конвейер (222 href/src, root-relative от www/ + фрагменты) | 0 битых файлов, 0 битых якорей |
| Цены скоупа | `grep -rnoE 'от [0-9][^<]{0,15}₽' www/services` | 0 вхождений |
| «По смете» | `grep -o 'по смете'` по 9 услугам + 2 посадочным | 9×1 (услуги), 10 (elektromontazh), 8 (umniy-dom) — все слоты |
| Якоря посадочных | href="#slug" ↔ section id="slug" | 5/5 (elektromontazh), 4/4 (umniy-dom) |
| Форма 9 услуг | независимый скелет-diff против эталона zamena-provodki (нормализация title/meta-description/слагов) | 9/9 FORM_IDENTICAL |
| Только ценовые правки (D-02) | git show 2148c0e/61dcbe0 + нормализация цен | 8/8 страниц — ONLY-PRICE-DIFF |
| md-link-check | 7 planning-md + SKILL.md | все exit 0 |
| Debt-маркеры | TBD/FIXME/XXX/TODO/placeholder по www/services, SKILL.md, functional-admin.md, site-map-build.cjs | 0 |

### Observable Truths

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | SC-1 ROADMAP: `/services/` ведёт на посадочные обоих направлений; каждое посадочное — на все свои услуги; битых внутренних ссылок нет (линкер) | ✓ VERIFIED | линкер верифаера: 222 ссылки, 0 битых; обзорная — 2 карточки href=`/services/{elektromontazh,umniy-dom}/`; якоря 5/5 и 4/4 |
| 2 | SC-2 ROADMAP: процедура добавления направления в скилле ssq-add-service-content и воспроизводима | ✓ VERIFIED | SKILL.md содержит операции A/B, гейты, формат отчёта; контрольный прогон 01-07 ([01-07-control-run-report.md](01-07-control-run-report.md)): 5 демо-URL 200, гейты 1–4 зелёные; изоляция без утечки (0 `demo-napravlenie` в www/README/sitemap, worktree отсутствует, `--check` 16 страниц); человеческий слой приемки — сценарий (б) human_verification |
| 3 | SC-3 ROADMAP: UAT по docs/test-case.md пройден для страниц услуг текущей реализации | ⚠️ PRESENT_BEHAVIOR_UNVERIFIED | автоматизированная часть закрыта (линкер/якоря/FORM_IDENTICAL/гейт-суит); ручной слой — подпись владельца по скринам (D-10) ещё не дана; see human_verification |
| 4 | Ценовые слоты скоупа — только «по смете» (D-01, 18 слотов, 8 страниц) | ✓ VERIFIED | 0 «от …₽» в www/services; git-диффы 01-04 — ONLY-PRICE-DIFF по всем 8 страницам |
| 5 | Форма 9 услуг = эталон zamena-provodki; содержимое сохранено (D-02) | ✓ VERIFIED | независимый скелет-diff 9/9 FORM_IDENTICAL; 01-05/01-06 правок www/ не делали (git log: только 01-04) |
| 6 | Посадочные/обзорная эталонной формы: якорная согласованность 5/5 и 4/4, card-паттерн без карточек будущих направлений (PROH-06-b) | ✓ VERIFIED | grep-сверки верифаера; `card block overflow-hidden` = 2, href на посадочные = 2 |
| 7 | Скрин-набор фазы полон (D-12): screens/01-04…01-08 | ✓ VERIFIED | 32/18/6/12/28 png по каталогам; габариты финальных спот-чекнуты (1280×2600, 400×3200) |
| 8 | Полный гейт-суит фазы зелёный (01-VALIDATION автомат-слой) | ✓ VERIFIED | воспроизведён верифаером — таблица выше |
| 9 | Решение владельца по главной (Open Question 1) принято и зафиксировано | ✓ VERIFIED | «home-out-of-scope» в [(01-04-SUMMARY.md:142)](01-04-SUMMARY.md); 7 ориентиров «от …₽» на главной подтверждены grep (известное расхождение — вход Phase 2) |

**Score:** 8/9 truths verified (1 present, behavior-unverified — ручной слой SC-3)

### Required Artifacts

| Artifact | Expected | Status | Details |
| -------- | -------- | ------ | ------- |
| `www/services/**` (8 правленных + 4 сверенных страниц) | ценовая форма + эталонная структура | ✓ VERIFIED | гейт-суит + FORM_IDENTICAL 9/9 |
| [SKILL.md](../../../.claude/skills/ssq-add-service-content/SKILL.md) | runbook операций A/B | ✓ VERIFIED | операции, гейты 1–6, формат отчёта; md-link-check exit 0 |
| [functional-admin.md](../../../.claude/agents/functional-admin.md) | субагент «функциональный администратор» | ✓ VERIFIED | существует, упомянут в README:81 |
| [01-07-control-run-report.md](01-07-control-run-report.md) | отчёт контрольного прогона | ✓ VERIFIED | гейты 1–4, изоляция, строка ожидания приёмки |
| `screens/01-04…01-08` | скрин-материал приёмки (D-12) | ✓ VERIFIED | 32+18+6+12+28 png |
| [ADR-003](../../../docs/adr/ADR-003-static-website-no-build.md) | строка-указатель на скилл (D-08) | ✓ VERIFIED | строка 20 — ссылка на SKILL.md, других правок нет |
| `README` секция `site-map:begin` | карта URL↔файл генерируется | ✓ VERIFIED | `--check` зелёный; how-site-works.md отсутствует (D-06) |

### Key Link Verification

| From | To | Via | Status | Details |
| ---- | -- | --- | ------ | ------- |
| [www/services/index.html](../../../www/services/index.html) | обе посадочные | карточки href | ✓ WIRED | 2 карточки, href сходятся с линкером |
| посадочные | 9 страниц услуг | nav-якоря + секции | ✓ WIRED | якоря 5/5, 4/4; линкер 0 битых |
| SKILL.md | README / patterns.md / qa.md / хелперы | ссылки | ✓ WIRED | md-link-check exit 0 |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
| ----------- | ----------- | ----------- | ------ | -------- |
| REQ-services-lines-hierarchy | 01-04, 01-05, 01-06, 01-08 | направления/услуги — страницы, связанные; хедер/футер без расхождений | ? SATISFIED (автом-слой) / NEEDS HUMAN (приёмка) | линкер 0 битых, FORM_IDENTICAL 9/9, lint-parity зелёный, якоря 5/5 и 4/4; формальное закрытие acceptance — после подписи владельца (PROH-08-a) |
| REQ-growth-extensibility | 01-07, 01-08 | процедура описана в скилле и воспроизводима без правок «каркаса» | ? SATISFIED (контрольный прогон) / NEEDS HUMAN (слой ADR-008) | прогон 01-07: изоляция, гейты зелёные, 0 утечки; сценарий (б) human_verification |

Orphaned requirements: нет — оба REQ Phase 1 из .planning/REQUIREMENTS.md заявлены в планах фазы.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
| ---- | ---- | ------- | -------- | ------ |
| — | — | Debt-маркеры (TBD/FIXME/XXX/TODO) в файлах фазы | — | 0 вхождений — чисто |

Открытые находки [01-REVIEW-DISPOSITION.md](01-REVIEW-DISPOSITION.md) (все осознанные, вне скоупа): WR-01 — 7 ориентиров «от …₽» на главной (подтверждено grep, вход Phase 2); IN-01 — неэкранированный `&` в Google Fonts; IN-02 — тестовый телефон в хедере (Phase 4).

### Human Verification Required

4 сценария — harvest из [(01-08-SUMMARY.md)](01-08-SUMMARY.md) (D-09/D-10), сводка во frontmatter `human_verification`:
1. (а) навигация по разделам услуг — test-case.md п.1/2/4;
2. (б) контрольный прогон REQ-growth-extensibility — отчёт 01-07 + скрины;
3. (в) форма /contacts/ — 6 пунктов qa.md + FAQ details;
4. (г) визуальная приёмка финальных скринов 11 страниц скоупа против patterns.md (w1280/w400; проверка обрезки правого края на w400 на живом рендере).

До подписи владельца `nyquist_compliant: false` (D-10/D-11) — [(01-VALIDATION.md)](01-VALIDATION.md) остаётся draft.

### Gaps Summary

Гэпов нет. Автоматический слой фазы (цены, связность, форма, процедурная воспроизводимость, скрины, гейт-суит) верифицирован верифаером независимо — все 8/9 must-haves VERIFIED. Оставшийся пункт (SC-3, ручной UAT) по своей природе не автоматизируется и ждёт приёмки владельца: status human_needed.

---

_Verified: 2026-12-22T02:30:00Z_
_Verifier: Claude (gsd-verifier)_
