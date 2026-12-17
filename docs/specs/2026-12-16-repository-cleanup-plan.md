# Repository Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Устранить конкурирующие источники истины и следы удалённого Astro в действующих инструкциях, актуализировать planning/правила/сайт, исправить ссылки и удалить только согласованные временные артефакты.

**Architecture:** Работа разделена на независимо проверяемые пакеты: сначала tooling и действующие канонические документы, затем planning и agent-конфигурация, затем Design OS/сайт, после этого массовые ссылки, удаления и финальная проверка. Источники истины редактируются отдельно от generated-артефактов; история сохраняется через маркировку и superseding-записи.

**Tech Stack:** Markdown, JSON, статический HTML/CSS, Python 3 stdlib, Node.js CJS/ESM + `node:test`, существующие Style Dictionary 5 и Storybook 8.6.19, Structurizr Local только при наличии локального Docker-образа, Playwright MCP.

**Spec:** [2026-12-16-repository-cleanup-design.md](2026-12-16-repository-cleanup-design.md)

## Global Constraints

- Текущий сайт — статические HTML в `www/`; Astro, `site/`, `dist/`, JSON-роутинг и прежние unit/e2e-наборы не восстанавливать.
- Не устанавливать зависимости, не использовать внешние сервисы, не выполнять commit/push/деплой.
- Не читать и не изменять локальный `.env`; секретные значения не выводить.
- Generated CSS, Storybook bundle и C4 JSON вручную не редактировать.
- Старые Trail-learnings не редактировать; использовать только superseding workflow.
- Phase 1: `3/3 executed`, `completed_phases=0`; UAT и validation sign-off не закрыты.
- Не удалять tracked-файлы и любые пути вне задачи 13; .git/, `node_modules/`, `.trail/cache/`, Design OS `build/` не трогать.
- В project-owned Markdown ссылки на существующие файлы — активные, относительные от файла-документа; номера строк — текстом после ссылки.
- Изменения архитектурных решений синхронно отражать в ADR и профильном скилле; новых дублей нормативного текста не создавать.
- Невыполненная проверка или недоступный локальный инструмент фиксируется как блокер, а не как успех.
- Каждая задача завершается кратким отчётом: файлы, проверки, результат, блокеры. Commit-шагов нет.

## Review Focus

1. **Смешение истории и текущего контракта:** старый Astro допустим только под явной исторической маркировкой. Проверяется задачами 2, 5–7 и финальным semantic-scan в задаче 14.
2. **Generated-артефакт без синхронного источника:** CSS, Storybook и C4 JSON должны происходить из своих источников. Проверяется задачами 4, 10 и командами hash/diff в задаче 14.
3. **Секреты и защитные правила:** публичные env-шаблоны доступны, реальные env-файлы запрещены; содержимое локального секрета не требуется и не читается. Проверяется синтетическими тестами задачи 8.
4. **Массовые правки ссылок:** кодовые блоки, URL, anchors и команды не должны превращаться в Markdown-ссылки. Проверяется unit-тестами задачи 1 и строгим прогоном задачи 12.
5. **Необратимое удаление:** перед каждым удалением проверяются exact path, ignore-статус и отсутствие в Git; неожиданный файл останавливает пакет. Проверяется preflight/manifest в задаче 13 и Git-контролем задачи 14.

---

### Task 1: Строгий и repo-aware Markdown link checker

**Files:**
- Modify: [.claude/helpers/md-link-check.cjs](../../.claude/helpers/md-link-check.cjs):15-104
- Create: .claude/helpers/md-link-check.test.cjs

**Interfaces:**
- Consumes: существующий stdin JSON hook и список Markdown-файлов argv.
- Produces: CLI `node .claude/helpers/md-link-check.cjs [--root <dir>] [--strict] [files...]`; по умолчанию сохраняется exit 0, `--strict` возвращает exit 1 при findings.

- [ ] **Step 1: Написать failing CLI-тесты**

В [`.claude/helpers/md-link-check.test.cjs`](../../.claude/helpers/md-link-check.test.cjs) использовать `node:test`, `assert/strict`, `child_process.spawnSync` и временные каталоги только внутри ignored `tmp/` с cleanup. Зафиксировать случаи:

1. относительная битая активная ссылка сообщается;
2. внешний URL, `mailto:`, anchor и путь в fenced code block игнорируются;
3. backtick [`www/index.html`](../../www/index.html) в документе `docs/example.md` обнаруживается через `--root <fixture-root>`, хотя от каталога документа этот путь не существует;
4. существующие файлы с расширениями `html`, `css`, `js`, `svg`, `png`, `jpg`, `ico`, `dsl`, `yml` также распознаются;
5. уже активная ссылка не даёт warning;
6. default exit code = 0, `--strict` при finding = 1, без findings = 0.

- [ ] **Step 2: Запустить тесты до исправления**

Run: `node --test .claude/helpers/md-link-check.test.cjs`

Expected: FAIL минимум для repo-root backtick, дополнительных расширений и `--strict`.

- [ ] **Step 3: Реализовать минимальный контракт**

Сохранить текущий stdin-hook. Root определять в порядке: `--root`, `CLAUDE_PROJECT_DIR`, `git rev-parse --show-toplevel`, `cwd`. Backtick token проверять сначала от каталога документа, затем от root; существование файла является обязательным условием warning. Не использовать whitelist расширений: отсекать команды/пробелы/глобы, а затем проверять существующий файл любого типа. Добавить `--strict`, не меняя default hook behavior.

- [ ] **Step 4: Повторить тесты**

Run: `node --test .claude/helpers/md-link-check.test.cjs && node --check .claude/helpers/md-link-check.cjs`

Expected: все тесты PASS, syntax PASS.

- [ ] **Step 5: Получить baseline реальных findings**

Run: `git ls-files -co --exclude-standard -- '*.md' | grep -v '^\.trail/learnings/' | xargs node .claude/helpers/md-link-check.cjs --strict`

Expected: exit 1 с реальными текущими findings; список сохранить в отчёте задачи. Не исправлять их в этой задаче.

### Task 2: Продуктовый и приёмочный контур

**Files:**
- Modify: [docs/product.md](../product.md):29-43
- Modify: [docs/security-checklist.md](../security-checklist.md):25-70
- Modify: [docs/test-case.md](../test-case.md):3-34
- Modify: [docs/ux-patterns.md](../ux-patterns.md):2-99
- Modify: [docs/specs/ssq-site-stack-design.md](ssq-site-stack-design.md):1-26

**Interfaces:**
- Consumes: ADR-003/005/008 и [docs/how-site-works.md](../how-site-works.md).
- Produces: действующие PRD/QA/UX без Astro-acceptance; старая stack-спека явно `Superseded/Historical`.

- [ ] **Step 1: Зафиксировать запрещённые активные утверждения**

Run scoped grep по пяти файлам для `site/`, `dist/`, `lines.json`, `site.json`, `deploy.sh`, `astro`, `vitest`, `ContactForm.astro`, `form.spec.ts`, `design.md`.

Expected: список исходных вхождений сохранён; это baseline, а не автоматический список для массовой замены.

- [ ] **Step 2: Исправить PRD**

В `product.md` оставить текущее ручное HTML-расширение; существующие и будущие маршруты разделить. Автогенерацию из JSON не описывать как текущую возможность. Ссылки на несуществующий `design.md` заменить на `design-system/index.md`.

- [ ] **Step 3: Исправить release security checklist**

Проверять `www/`, inline-контакты и rsync. Length-валидацию описать один раз по фактическому CGI. Удалённые тесты оставить только в датированном историческом блоке, не как текущее доказательство. Внутренние ссылки на QA/CONCERNS сделать активными.

- [ ] **Step 4: Переписать приёмочные сценарии и UX-карту**

`test-case.md`: 16 HTML, пять гейтов, ручные проверки и rsync, без `deploy.sh`/vitest. `ux-patterns.md`: текущие состояния связать с реальными HTML; старые Astro-шаблоны либо удалить из действующих таблиц, либо явно маркировать историческими.

- [ ] **Step 5: Маркировать старую спеку**

В первые строки [ssq-site-stack-design.md](ssq-site-stack-design.md) добавить `Superseded/Historical`, дату замещения и ссылки на ADR-003/005/008. Основное историческое содержимое не переписывать; битые активные ссылки исправить в задаче 12.

- [ ] **Step 6: Проверить результат**

Run: повторный scoped grep + `node .claude/helpers/md-link-check.cjs docs/product.md docs/security-checklist.md docs/test-case.md docs/ux-patterns.md docs/specs/ssq-site-stack-design.md`.

Expected: в четырёх действующих файлах нет старых команд/путей как текущих требований; в спеке старый стек находится только под исторической шапкой. Findings неактивных ссылок, требующие массовой обработки, передать в задачу 12.

### Task 3: Канонические указатели, гейты и локальные фактические ошибки docs

**Files:**
- Modify: [[`README.md`](../../README.md)](../../README.md):8-73
- Modify: [CLAUDE.md](../../CLAUDE.md):35-93
- Modify: [docs/how-site-works.md](../how-site-works.md):3-65
- Modify: [docs/qa.md](../qa.md):3-52
- Modify: [docs/memory.md](../memory.md):18-20
- Modify: [[`docs/design-system/index.md`](../design-system/index.md)](../design-system/index.md):20-65
- Modify: [docs/design-system/tokens.md](../design-system/tokens.md):54-73
- Modify: [docs/design-system/guidelines.md](../design-system/guidelines.md):13
- Modify: [docs/content/strategy.md](../content/strategy.md):5-50
- Modify: [docs/references/landing-images-sources.md](../references/landing-images-sources.md):5-35
- Modify: [docs/references/globalwaveintegration-reference.md](../references/globalwaveintegration-reference.md):99-108
- Modify: [docs/adr/ADR-003-static-website-no-build.md](../adr/ADR-003-static-website-no-build.md):20
- Modify: [docs/adr/ADR-005-design-system-ayocin.md](../adr/ADR-005-design-system-ayocin.md):21-31
- Modify: [docs/adr/ADR-006-design-os.md](../adr/ADR-006-design-os.md):8-31

**Interfaces:**
- Consumes: пять фактических гейтов из [design-os/package.json](../../design-os/package.json):8-13.
- Produces: единый публичный контракт «5 автоматических гейтов + ручной QA» и актуальные указатели на ADR/design-system.

- [ ] **Step 1: Синхронизировать гейты и token pipeline**

Во всех перечисленных действующих документах зафиксировать пять гейтов по ADR-008. Указать Style Dictionary как генератор, DTCG JSON как источник, HTML без сборки, но tokens:build/deploy для изменения токенов.

- [ ] **Step 2: Исправить указатели и хронологию**

Ссылки на удалённые записи `memory.md` перенацелить на профильные ADR или убрать обещание записи. Хронология тем: «Ночная медь» → Solstice → AYOCIN. Удалить дубль design-system в README.

- [ ] **Step 3: Исправить локальные факты**

Обновить проектные команды и область Swagger в CLAUDE; устранить повреждённое слово. В content strategy выбрать одно правило для года основания. В реестре изображений указать `www/images/` и четыре JPG. В GWI reference синхронизировать утверждение о телефоне с датированным usability-отчётом. В ADR-006 использовать `npm run tokens:build && npm run tokens:deploy`.

- [ ] **Step 4: Проверить команды и ссылки**

Run: `node .claude/helpers/md-link-check.cjs README.md CLAUDE.md docs/how-site-works.md docs/qa.md docs/memory.md docs/design-system/*.md docs/content/strategy.md docs/references/*.md docs/adr/*.md`

Expected: битых активных ссылок нет; оставшиеся неактивные refs включены в baseline задачи 12.

- [ ] **Step 5: Проверить отсутствие конкурирующего числа гейтов**

Run scoped grep по действующим файлам для `4 гейт`, `4 линтер`, `автоматических гейтов.*нет`, `автоматизации пока нет`.

Expected: совпадений нет; датированный design-os spec v1.0.0 в проверку не входит.

### Task 4: C4 от DSL до generated JSON

**Files:**
- Modify: [docs/architecture/c4/workspace.dsl](../architecture/c4/workspace.dsl):10-45
- Modify: [docs/architecture/c4/README.md](../architecture/c4/README.md):3-32
- Regenerate: [docs/architecture/c4/workspace.json](../architecture/c4/workspace.json)

**Interfaces:**
- Consumes: текущие ADR-001/002/003/006/008 и локальный Structurizr Local.
- Produces: DSL как единственный ручной источник; JSON только как экспорт того же DSL или явно зарегистрированный блокер.

- [ ] **Step 1: Исправить DSL и runbook**

Модель должна описывать статические HTML в `www/`, CGI, Design OS и rsync без Astro/MDX/`dist/`/`deploy.sh`. README ссылается на актуальные канонические документы, а не на superseded stack-спеку. GitHub либо связать с PO в Context, либо убрать из обещанного состава вида.

- [ ] **Step 2: Проверить локальный генератор без загрузки**

Run: `docker image inspect structurizr/structurizr` и `docker ps -a --filter name=ssq-c4`.

Expected: если Docker/образ отсутствует, не выполнять `docker run` с потенциальным pull; перейти к Step 5 с блокером JSON.

- [ ] **Step 3: Экспортировать JSON только при доступном локальном инструменте**

Использовать существующий Structurizr Local и его фактический локальный export workflow. Не редактировать JSON вручную и не декодировать/пересобирать base64 самостоятельно. Не запускать контейнер, если это требует сети или скачивания образа.

- [ ] **Step 4: Проверить синхронность**

Expected: экспортированная модель содержит текущие названия/технологии, а встроенная DSL-копия совпадает с `workspace.dsl`; прежнего Node 20/24 drift нет.

- [ ] **Step 5: Зарегистрировать fallback**

Если экспорт невозможен локально, в README рядом со ссылкой на JSON указать `требует перегенерации`, а в отчёте задачи зафиксировать точную причину. Не выдавать C4 JSON за обновлённый.

### Task 5: Активный planning и согласованное состояние

**Files:**
- Modify: [.planning/PROJECT.md](../../.planning/PROJECT.md):5-54
- Modify: [.planning/REQUIREMENTS.md](../../.planning/REQUIREMENTS.md):3-58
- Modify: [.planning/ROADMAP.md](../../.planning/ROADMAP.md):3-108
- Modify: [.planning/STATE.md](../../.planning/STATE.md):1-100
- Modify: [.planning/state.json](../../.planning/state.json):1-32

**Interfaces:**
- Consumes: текущие PRD/ADR, фактические 16 HTML и три исторических SUMMARY.
- Produces: state contract 1.0.0 без новых неподдерживаемых статусов; Phase 1 pending/replanning, не executing.

- [ ] **Step 1: Пересобрать PROJECT и REQUIREMENTS**

Оставить ссылки на PRD/ADR вместо дублей архитектуры. Сохранить шесть REQ-ID. Для `REQ-services-lines-hierarchy` acceptance заменить на существование и связность статических маршрутов; `REQ-growth-extensibility` переформулировать под документированное ручное HTML-расширение. Старые JSON acceptance явно `Superseded`, не выполненные в текущем каркасе.

- [ ] **Step 2: Переписать ROADMAP от текущего состояния**

Убрать активные требования Astro, «Ночной меди», `design.md`, `deploy.sh` и автогенерации. Три старых плана Phase 1 остаются `[x]` как executed history, но сама фаза не отмечается принятой. Progress Phase 1: `3/3`, `Awaiting UAT / superseded implementation`, не `Not started`.

- [ ] **Step 3: Синхронизировать STATE.md**

Frontmatter: `milestone: v1.0`, осмысленное `milestone_name`, `current_phase: 1`, `status: pending`, `completed_phases: 0`, `total_plans: 3`, `completed_plans: 3`. Тело должно повторять те же значения и указывать next action «перепланирование после ADR-003». Generated schema-example блок не считать фактическим статусом и не редактировать.

- [ ] **Step 4: Синхронизировать state.json**

Сохранить `contract: "1.0.0"`, `flavor: "core"`; Phase 1 `status: "pending"`; `next.reason` явно указывает перепланирование и незакрытый UAT. Установить корректное название milestone и фактическое `updated_at` выполнения задачи. Не добавлять самодельный статус `replanning` в JSON.

- [ ] **Step 5: Проверить машинный и текстовый контракт**

Run: `python3 -I -m json.tool .planning/state.json >/dev/null` и Python-assertions для `completed_phases=0`, трёх completed plans в STATE, Phase 1 pending в JSON, отсутствия `executing` как текущего статуса.

Expected: PASS; ROADMAP, REQUIREMENTS, STATE и state.json не противоречат друг другу.

### Task 6: Codebase map, onboarding и исторические planning-артефакты

**Files:**
- Modify: все семь файлов `.planning/codebase/*.md`
- Modify: [.planning/onboarding/SUMMARY.md](../../.planning/onboarding/SUMMARY.md):9-24
- Modify: [.planning/INGEST-CONFLICTS.md](../../.planning/INGEST-CONFLICTS.md):3-22
- Modify: [.planning/intel/SYNTHESIS.md](../../.planning/intel/SYNTHESIS.md):7-10
- Modify: [.planning/archive/plans/ssq-site-implementation-plan.md](../../.planning/archive/plans/ssq-site-implementation-plan.md):1-11
- Modify: [.planning/phases/01-dannye-i-karkas-uslug/01-02-PLAN.md](../../.planning/phases/01-dannye-i-karkas-uslug/01-02-PLAN.md):110-177
- Modify: [.planning/phases/01-dannye-i-karkas-uslug/01-VALIDATION.md](../../.planning/phases/01-dannye-i-karkas-uslug/01-VALIDATION.md):6-77

**Interfaces:**
- Consumes: задачи 2–5.
- Produces: текущая codebase map или указатели; исторические входы с явной границей, без изменения прошлых результатов.

- [ ] **Step 1: Регенерировать codebase map**

ARCHITECTURE не объявляет себя конкурирующим источником истины: текущая структура ссылается на `how-site-works` и ADR. STACK/STRUCTURE/CONVENTIONS/INTEGRATIONS/TESTING/CONCERNS описывают только реальные `www/`, Design OS, CGI и локальные инструменты либо заменяются краткими указателями.

- [ ] **Step 2: Обновить onboarding и ingest**

Onboarding после карты направляет на перепланирование, а не продолжение старого execution. В активных сводках исправить 14 документов/8 DOC. Исторические WARNING связывать с разрешением, не стирать.

- [ ] **Step 3: Маркировать архив и errata**

Архивный план получает шапку «Исторический Astro-план, не исполнять». Для `uminum-dom` добавить erratum, не меняя исходные чекбоксы/результаты. VALIDATION остаётся `draft`, `nyquist_compliant: false`, sign-off не получен; добавить ссылку на необходимость нового контракта по ADR-008.

- [ ] **Step 4: Проверить охват и ссылки**

Run: link checker на всех изменённых Markdown и scoped grep для активных `astro build`, `site/`, `lines.json`, `Ночная медь`, `4 гейт`.

Expected: старый стек остаётся только в явно исторических блоках; статус validation не повышен; classification JSON и SUMMARY не изменены.

### Task 7: Rules, skills, env-шаблон и Git-конфигурация

**Files:**
- Modify: [.claude/rules/form-cgi.md](../../.claude/rules/form-cgi.md):13-29
- Modify: [.claude/rules/style-tokens.md](../../.claude/rules/style-tokens.md):10-14
- Modify: [.claude/rules/deploy-secrets.md](../../.claude/rules/deploy-secrets.md):12-14
- Modify: [.claude/rules/docs-truth.md](../../.claude/rules/docs-truth.md):9-17
- Modify: [.claude/skills/ssq-form-cgi/SKILL.md](../../.claude/skills/ssq-form-cgi/SKILL.md):26-84
- Modify: [.claude/skills/ssq-design-system/SKILL.md](../../.claude/skills/ssq-design-system/SKILL.md):15-36
- Modify: [.claude/skills/ssq-deploy-beget/SKILL.md](../../.claude/skills/ssq-deploy-beget/SKILL.md):8-65
- Modify: [.claude/skills/ssq-usability-heuristics/SKILL.md](../../.claude/skills/ssq-usability-heuristics/SKILL.md):14-15
- Modify: [.claude/settings.json](../../.claude/settings.json):40-90
- Modify: [.env.example](../../.env.example):1-7
- Modify: [[`.gitignore`](../../.gitignore)](../../.gitignore):1-32
- Modify: [[`.ignore`](../../.ignore)](../../.ignore):1-5
- Include unchanged in change set: [.github/copilot-instructions.md](../../.github/copilot-instructions.md), [.github/instructions/mermaid.instructions.md](../../.github/instructions/mermaid.instructions.md)

**Interfaces:**
- Consumes: текущие ADR и HTML `data-phone`/`data-endpoint`.
- Produces: один источник токенов, единый deploy gate pointer, актуальная env-документация; `.env-ssq` и локальные env-варианты ignored.

- [ ] **Step 1: Очистить и синхронизировать rules/skills**

Удалить shell-транскрипт из form rule. Токены: DTCG JSON → build → прод-CSS. Форма: HTML `data-phone`, endpoint `/cgi-bin/contact.py`. Числа гейтов не дублировать в rules; design-system перечисляет пять по ADR-008. Все файловые refs оформить активными ссылками.

- [ ] **Step 2: Удалить мёртвые Astro/site settings**

Убрать Prettier-hook для `site/`, allow `npx astro ...` и deny для `site/.env`. Не добавлять форматтер для `www/` без отдельного решения. Сохранить защиту секретов и запрет push без подтверждения.

- [ ] **Step 3: Исправить публичный env-шаблон**

Описать `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, опциональные `SSQ_ENV_PATH` и `SSQ_FORM_ALLOWED_ORIGINS`; `SSQ_ENV_PATH` относить к process environment, а не содержимому читаемого secret-file. `SITE_URL` удалить, если код его не читает. Ссылка ведёт на актуальные ADR/skill. Значения остаются пустыми.

- [ ] **Step 4: Обновить ignore без публикации шаблонов**

В .gitignore убрать graft и добавить эквивалент:

```gitignore
.env
.env.*
!.env.example
!.env.sample
.env-ssq
```

Сохранить существующие правила generated/temp. .ignore перенастроить на реально необходимый поиск или оставить пустым с пояснением; файл не удалять.

- [ ] **Step 5: Проверить конфиги**

Run: `python3 -I -m json.tool .claude/settings.json >/dev/null`, `git check-ignore --no-index -v .env-ssq .env.local`, `git check-ignore --no-index .env.example .env.sample`.

Expected: оба секретных варианта ignored; оба публичных шаблона не ignored; JSON валиден. `.github/` остаётся неотслеживаемым до отдельного commit, но признаётся project-owned и не добавляется в ignore.

- [ ] **Step 6: Зафиксировать лицензионный блокер**

Проверить только локально доступные файлы frontend-skill. Если подтверждённого `LICENSE.txt` нет, не скачивать и не выдумывать лицензию; оставить блокер в итоговом отчёте. Для существующих страниц SSQ в проектных правилах закрепить приоритет ssq-design-system над generic frontend-skill.

### Task 8: Тестируемая защита env и ESM resolver статус-строки

**Files:**
- Modify: [.claude/hooks/ssq-protected-files.cjs](../../.claude/hooks/ssq-protected-files.cjs):10-23
- Modify: [.claude/helpers/ssq-statusline.mjs](../../.claude/helpers/ssq-statusline.mjs):8-43
- Create: [`.claude/hooks/ssq-protected-files.test.cjs`](../../.claude/hooks/ssq-protected-files.test.cjs)

**Interfaces:**
- Consumes: stdin JSON `{tool_name, tool_input:{file_path}}`.
- Produces: deny для `.env`, `.env.*`, `.env-ssq`, кроме .env.example и `.env.sample`; ESM `createRequire(import.meta.url)` для package resolution.

- [ ] **Step 1: Написать failing hook-тесты**

Через `spawnSync` подать synthetic paths: `.env`, `.env.local`, `.env-ssq`, вложенный `secrets/.env-ssq` → deny; [`.env.example`](../../.env.example), `.env.sample`, README.md → allow. Значения секретов не использовать.

- [ ] **Step 2: Подтвердить исходный FAIL**

Run: `node --test .claude/hooks/ssq-protected-files.test.cjs`

Expected: FAIL для `.env-ssq` и вложенного аналога.

- [ ] **Step 3: Расширить hook минимальным regex**

Добавить `(^|/)\.env-ssq$` к защищённым путям, сохранив существующие allow-исключения для публичных шаблонов и остальные protected classes.

- [ ] **Step 4: Исправить ESM resolver**

Добавить `import { createRequire } from 'node:module'` и `const require = createRequire(import.meta.url)` до `fromPkg`; не менять global fallback и остальную statusline-логику.

- [ ] **Step 5: Добавить эквивалентные settings deny-правила**

В [settings.json](../../.claude/settings.json) добавить `Read(.env-ssq)` и `Read(./**/.env-ssq)` в существующем стиле permissions. Не ослаблять текущие deny-записи.

- [ ] **Step 6: Проверить**

Run: `node --test .claude/hooks/ssq-protected-files.test.cjs && node --check .claude/hooks/ssq-protected-files.cjs && node --check .claude/helpers/ssq-statusline.mjs && python3 -I -m json.tool .claude/settings.json >/dev/null`

Expected: PASS. Дополнительно запустить statusline с пустым JSON stdin; ожидается личная строка без uncaught exception, Trail fallback допустим.

### Task 9: Trail superseding и generated index

**Files:**
- Create через Trail: новые записи в `.trail/learnings/`
- Do not edit: все существующие `.trail/learnings/*.md`
- Regenerate only: [.trail/cache/INDEX.md](../../.trail/cache/INDEX.md)

**Interfaces:**
- Consumes: active IDs `l-ba9876bb` и фактические ID двух других записей из frontmatter.
- Produces: superseding decisions для AYOCIN/design-system и актуального docs/design-system/patterns.md.

- [ ] **Step 1: Прочитать frontmatter трёх исходных записей**

Определить точные `id` для Solstice muted, Solstice workflow и FAQ/patterns learning. Не изменять файлы.

- [ ] **Step 2: Создать superseding learning для AYOCIN**

Через `trail note --replaces <solstice-id>` зафиксировать: текущая тема AYOCIN, канон docs/design-system/index.md, единый `design.md` не создаётся. В теле указать причины и ссылки на ADR-005; секретов и транскриптов нет.

- [ ] **Step 3: Обработать второй Solstice и pointer на patterns**

Создать superseding-записи для активного Solstice workflow и устаревшего FAQ/patterns pointer. Актуальный указатель — [`docs/design-system/patterns.md`](../design-system/patterns.md). Не «исправлять» старый текст вручную.

- [ ] **Step 4: Обновить generated Trail index**

Run: `trail build`.

Expected: INDEX использует фактический `.trail/cache/` вместо `graft/`. Если генератор воспроизводит ошибку, INDEX вручную не править; зафиксировать tooling-блокер. Cache не удалять.

- [ ] **Step 5: Проверить live-набор**

Expected: hook больше не выдаёт Solstice/docs/design.md как active; заменённые записи сохранены на диске. Не выполнять commit.

### Task 10: Design OS docs, stories и Storybook regeneration

**Files:**
- Modify: [design-os/README.md](../../design-os/README.md):12-26
- Modify: [design-os/governance/GOVERNANCE.md](../../design-os/governance/GOVERNANCE.md):14-20
- Modify: [design-os/governance/CHANGELOG.md](../../design-os/governance/CHANGELOG.md):19-36
- Modify: [design-os/components/buttons.stories.js](../../design-os/components/buttons.stories.js):5-23
- Modify: [design-os/components/card.stories.js](../../design-os/components/card.stories.js):17-43
- Modify: [design-os/components/form.stories.js](../../design-os/components/form.stories.js):17-21
- Regenerate: `design-os/storybook-static/**`

**Interfaces:**
- Consumes: прод-классы [`www/styles/app.css`](../../www/styles/app.css) и разметка главной/contacts.
- Produces: пять задокументированных гейтов; учебные stories без двойных стрелок и с согласованными базовыми классами.

- [ ] **Step 1: Исправить документацию**

Пять гейтов перечислить по `package.json`; исправить self-links CHANGELOG. Не менять semver только ради документационной правки без необходимости по существующему governance.

- [ ] **Step 2: Исправить stories**

Не добавлять вторую стрелку там, где CSS уже создаёт её; для story с собственным arrow использовать существующий `data-submit-arrow` contract либо убрать явный span. Карточка использует `--color-surface`; form story использует `.field` и существующие классы вместо дублирующих inline-стилей. Negative/Don't stories не «исправлять» в положительные примеры.

- [ ] **Step 3: Проверить исходники**

Run: `node --check` для трёх stories и scoped diff против прод-классов.

Expected: syntax PASS; положительные примеры не содержат выявленных дублей.

- [ ] **Step 4: Перегенерировать Storybook**

Run: `cd design-os && npm run build-storybook`

Expected: успешная сборка существующими зависимостями; `storybook-static/` изменился только как generated output. При отсутствии зависимостей не устанавливать, зарегистрировать блокер.

- [ ] **Step 5: Запустить Design OS lint**

Run: `cd design-os && npm run lint`

Expected: все пять гейтов PASS. Если правки stories не входят в гейты, это не подменяет визуальную проверку задачи 14.

### Task 11: Текущий сайт и deploy-гигиена

**Files:**
- Modify: [www/favicon.svg](../../www/favicon.svg):1-8
- Replace binary: [www/favicon.ico](../../www/favicon.ico)
- Modify: все 16 HTML-страниц `www/` для явного SVG icon link
- Modify: [www/index.html](../../www/index.html):2
- Modify: [www/services/index.html](../../www/services/index.html):2
- Modify: [www/cgi-bin/contact.py](../../www/cgi-bin/contact.py):4-5
- Modify: [.claude/skills/ssq-deploy-beget/SKILL.md](../../.claude/skills/ssq-deploy-beget/SKILL.md) в rsync-контракте

**Interfaces:**
- Consumes: AYOCIN tokens, фактические размеры JPG, существующий rsync workflow.
- Produces: SSQ favicon, корректные intrinsic dimensions, актуальные CGI docs, rsync без Python bytecode.

- [ ] **Step 1: Создать favicon локально**

SVG: нейтральный SSQ-знак/монограмма в существующей палитре AYOCIN, без нового логотипа и редизайна. ICO: настоящий ICO-контейнер с рабочим 32×32 изображением, созданный локально доступными средствами без установки пакетов. Если доступного конвертера нет, зафиксировать блокер ICO, не переименовывать PNG в `.ico`.

- [ ] **Step 2: Подключить SVG на всех 16 страницах**

Добавить одинаковый `<link rel="icon" href="/favicon.svg" type="image/svg+xml">` в head. Сохранить fallback `/favicon.ico`; header/footer и anatomy markers не менять.

- [ ] **Step 3: Исправить размеры**

`direction-umniy-dom.jpg`: 960×640; `direction-electromontazh.jpg`: 960×639; `hero-pendant-lights.jpg`: 960×640. Изменить только HTML `width`/`height`, не CSS aspect-ratio/object-cover.

- [ ] **Step 4: Обновить CGI docstring и rsync-контракт**

Ссылки ведут только на существующие ADR/how-site-works/form skill; удалённый test path убрать. В rsync-команде/инструкции явно исключить `__pycache__/` и `*.pyc`, не выполняя реальный deploy.

- [ ] **Step 5: Проверить статические контракты**

Run: `python3 -I -m py_compile` только с перенаправленным cache вне `www` либо `ast.parse` без записи; `cd design-os && npm run lint`; file-определение ICO и SVG parse.

Expected: пять гейтов PASS, CGI syntax PASS, ICO не распознаётся как PNG, 16 HTML содержат одинаковый SVG icon link.

### Task 12: Все project-owned Markdown-ссылки

**Files:**
- Modify: все оставшиеся project-owned `*.md` с findings baseline, включая `docs/reports/**`, `.claude/skills/webapp-testing/**` и `.github/**`
- Exclude from direct edits: `.trail/learnings/**`
- Do not edit generated: `.trail/cache/**`

**Interfaces:**
- Consumes: checker и `--strict` из задачи 1.
- Produces: ноль findings в поддерживаемом project-owned контуре.

- [ ] **Step 1: Получить полный список**

Run: `git -c core.quotePath=false ls-files -z -co --exclude-standard -- '*.md' | python3 -I -c 'import sys; parts=sys.stdin.buffer.read().split(b"\0"); sys.stdout.buffer.write(b"\0".join(p for p in parts if p and not p.startswith(b".trail/learnings/"))+b"\0")' | xargs -0 node .claude/helpers/md-link-check.cjs --strict`

Expected: exit 1 с остаточными findings. Сравнить с baseline задачи 1, чтобы не пропустить новые документы. Null-delimited pipeline обязателен: кириллица и пробелы в именах не должны теряться.

- [ ] **Step 2: Исправить битые активные ссылки**

Каждую цель вычислять от каталога документа. Не создавать ссылки на несуществующие `design.md`, Astro-файлы или удалённые тесты; перенацелить на реальные канонические документы. Исторический факт в тексте сохранить.

- [ ] **Step 3: Исправить неактивные file refs**

Существующие файлы оформить активной относительной Markdown-ссылкой, номера строк оставить текстом после ссылки. Команды, URL, placeholders, названия классов и code fences не превращать в ссылки. В vendored webapp-testing сделать минимальный локальный patch и отметить его в отчёте.

- [ ] **Step 4: Исправить Markdown-разметку отчётов**

Разнести склеенный список в [`docs/reports/2026-11-02-usability-review-example-index.md`](../reports/2026-11-02-usability-review-example-index.md); Obsidian-only `[[ssq-form-cgi]]` заменить обычной относительной ссылкой; reference-style `[lint-parity]` связать с реальным файлом или сделать текстом.

- [ ] **Step 5: Повторить строгий прогон**

Run: команда Step 1.

Expected: exit 0, вывода findings нет. Отдельно указать, что immutable Trail-learnings и generated cache не входят в этот контур.

### Task 13: Согласованная чистка временных артефактов

**Files:**
- Delete: только раздел 11 согласованного [design doc](2026-12-16-repository-cleanup-design.md)
- Preserve: .git/, `node_modules/`, `.trail/cache/**`, `design-os/build/**`, `.env`, ignore-конфигурацию и каталоги-владельцы

**Interfaces:**
- Consumes: пользовательское одобрение варианта 3 и design doc.
- Produces: manifest удалённых путей; ноль удалённых tracked-файлов.

- [ ] **Step 1: Составить exact preflight manifest**

Перед удалением вывести все текущие файлы под `tmp/`, `.hallmark/`, `.playwright-mcp/`, `.superpowers/`, а также `design-os/storybook-dev.log`, `www/cgi-bin/__pycache__/` и шесть перечисленных `.DS_Store` в корне/.claude/.planning/docs. `.trail/cache/.DS_Store` не трогать из-за запрета изменения cache.

Для каждого кандидата проверить `git check-ignore` и `git ls-files --error-unmatch`; второе должно завершаться отсутствием в индексе. Любой tracked, неignored или неожиданный новый тип файла — STOP и вопрос владельцу.

- [ ] **Step 2: Удалить tmp-снимки и архивы**

Удалить только `tmp/check-head/`, `tmp/ds-before/`, `tmp/ds-after/`, `tmp/playwright-report/`, `tmp/ds-review-draft.md` и два согласованных tar.gz. Не использовать `rm -rf`; применять `rm -r` только после успешного preflight либо отдельные `rm` для файлов. Каталог `tmp/` сохранить.

- [ ] **Step 3: Удалить Hallmark/Playwright/brainstorm artifacts**

В `.hallmark/` удалить согласованные PNG, metadata/log и вложенный `.hallmark/log.json`, сохранив `.hallmark/.gitignore`. В `.playwright-mcp/` удалить только текущие YML/console logs/PNG. В `.superpowers/` удалить только brainstorm session content/state и `.last-port`/`.last-token`. Не использовать wildcard, если в preflight появились новые пути.

- [ ] **Step 4: Удалить оставшиеся явные артефакты**

Удалить `design-os/storybook-dev.log`, `www/cgi-bin/__pycache__/` и только эти шесть `.DS_Store`: корневой, `.claude/`, `.claude/skills/`, `.claude/skills/webapp-testing/`, `.planning/`, `docs/`.

- [ ] **Step 5: Проверить удаление**

Run: `git status --short` и повторный manifest.

Expected: нет удалённых tracked-файлов; `.env`, .git/, `node_modules/`, `.trail/cache/`, Design OS build не затронуты. Сохранить список фактически удалённых путей для финального отчёта.

### Task 14: Полная проверка и независимая приёмка

**Files:**
- Verify: весь working tree
- Create only if requested later: итоговый отдельный Markdown-отчёт; по умолчанию отчёт выдаётся в сессии

**Interfaces:**
- Consumes: результаты и блокеры задач 1–13.
- Produces: доказательный итог по каждой цели design doc; никаких новых исправлений без отдельного review finding.

- [ ] **Step 1: Проверить синтаксис и unit-тесты tooling**

Run:

```bash
node --test .claude/helpers/md-link-check.test.cjs .claude/hooks/ssq-protected-files.test.cjs
node --check .claude/helpers/md-link-check.cjs
node --check .claude/helpers/ssq-statusline.mjs
node --check .claude/hooks/ssq-protected-files.cjs
python3 -I -m json.tool .claude/settings.json >/dev/null
python3 -I -m json.tool .planning/state.json >/dev/null
```

Expected: все PASS.

- [ ] **Step 2: Проверить все Markdown**

Run: строгая команда задачи 12.

Expected: exit 0; исключения только immutable Trail-learnings/generated cache, явно названные в отчёте.

- [ ] **Step 3: Проверить Design OS и tokens**

Run:

```bash
cd design-os
npm run tokens:build
npm run tokens:deploy
npm run lint
npm run build-storybook
cmp build/tokens.css ../www/styles/tokens.css
```

Expected: пять гейтов PASS, Storybook build PASS, `cmp` exit 0. Повторный `tokens:build` не меняет hash.

- [ ] **Step 4: Проверить semantic-drift**

Сканировать действующие README/CLAUDE/docs/.planning/rules/skills для `astro build`, `site/dist`, `site/src`, `lines.json`, `site.json`, `deploy.sh`, `docs/design.md`, `Ночная медь`, `4 гейта`, `4 линтера`.

Expected: совпадения только внутри явно маркированных historical/superseded/erratum блоков. Не применять этот grep к immutable learnings как требование их переписать.

- [ ] **Step 5: Проверить HTML, ресурсы и favicon**

Средствами Python stdlib `html.parser` проверить 16 HTML `www/` и [`example/index.html`](../../example/index.html): каждый локальный `href/src` существует, каждый локальный fragment имеет цель; SVG favicon существует на всех 16 страницах, ICO имеет ICO signature. Проверить фактические JPG dimensions против HTML attributes.

Expected: 0 отсутствующих ресурсов/якорей, 16 одинаковых SVG links, неверных dimensions нет.

- [ ] **Step 6: Выполнить локальную визуальную проверку**

Run: `cd www && python3 -m http.server 8000` как управляемый фоновый процесс; через Playwright MCP проверить главную, `/services/`, `/contacts/` на desktop и 375–400px.

Expected: favicon без Astro и без 404, изображения без distortion, нет горизонтального скролла, форма отображается; реальной отправки в Telegram нет. Остановить только запущенный этой задачей server.

- [ ] **Step 7: Проверить rsync без удалённого подключения**

Выполнить только локальный `rsync --dry-run` в пустой каталог внутри `tmp/` с задокументированными исключениями.

Expected: `__pycache__/` и `*.pyc` отсутствуют в передаваемом списке; SSH/Beget не вызывается. Созданный проверкой временный каталог удалить после фиксации результата.

- [ ] **Step 8: Проверить границы удаления и Git**

Run: `git status --short --ignored`, `git diff --check`, `git diff --stat`.

Expected: нет tracked deletions; diff не содержит whitespace errors; `.env` не читался/не изменялся; `.trail/cache/` и зависимости не включены в изменения.

- [ ] **Step 9: Запустить Trail check**

Run: `trail check`.

Expected: конфликтов нет либо оставшийся конфликт относится только к superseding-записям на не merged branch и описан в отчёте. Не коммитить и не открывать PR.

- [ ] **Step 10: Независимый финальный review**

Свежий read-only агент сопоставляет каждый раздел design doc с diff и результатами проверок. Особо проверить: Phase 1 не принята задним числом, старые learnings не изменены, generated sources синхронны, удаления совпадают с разделом 11.

Expected: findings с `path:line`; P1/P2 исправляются отдельной итерацией до повторного review. Блокеры Docker/LICENSE/Trail generator не скрывать.

- [ ] **Step 11: Выдать итог**

Отчёт содержит: выполненные цели, изменённые файлы по задачам, удалённые файлы, фактические команды и результаты, screenshots/визуальные проверки, оставшиеся блокеры и незакрытый UAT. Не утверждать «всё готово», если C4 JSON, Storybook, ICO или любая проверка остались блокированы.

## Execution Order и зависимости

1. Задача 1 предшествует всем массовым Markdown-правкам.
2. Задачи 2–4 можно выполнять параллельно после задачи 1; задача 4 может завершиться явным tooling-блокером.
3. Задача 5 зависит от задачи 2; задача 6 — от задач 3 и 5.
4. Задача 7 предшествует задаче 8; задача 9 независима, но не редактирует старые learnings.
5. Задачи 10 и 11 независимы друг от друга после задач 2–3; общий файл deploy skill не должен редактироваться двумя исполнителями одновременно — владелец изменения задача 11, задача 7 ограничивается gate pointer.
6. Задача 12 выполняется после завершения всех Markdown-правок задач 2–11.
7. Задача 13 выполняется только после успешного review задачи 12 и exact preflight.
8. Задача 14 выполняется последней; повторные правки требуют повторения затронутых проверок и задачи 12.
