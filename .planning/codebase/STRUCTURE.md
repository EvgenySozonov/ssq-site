# Repository Structure

> Снапшот карты (2026-12-17), не конкурирующий источник истины: актуальная карта
> URL↔файл — [README.md](../../README.md) (секция «Карта URL↔файл», генерируется
> `site-map-build.cjs`); правило расширения — скилл
> [ssq-add-service-content](../../.claude/skills/ssq-add-service-content/SKILL.md).
> Astro-структура `site/` снята 2026-12-09; описание — в git-истории.

## Текущая структура

```text
www/                     # прод: 16 HTML-страниц + styles/ + images/ + cgi-bin/
example/                 # одностраничный референс-макет (read-only, не деплоится)
design-os/               # Design OS: DTCG-токены, Style Dictionary, линтеры, Storybook, governance
docs/                    # PRD, qa, security-checklist, test-case, ux-patterns, adr/, design-system/, architecture/c4/
.claude/                 # правила (.claude/rules), скиллы, hooks, helpers, settings
.planning/               # GSD: PROJECT/REQUIREMENTS/ROADMAP/STATE, codebase/ (эта карта), phases/, archive/
.trail/                  # граф кода (cache/generated) и learnings (immutable past: не редактировать)
```

Полная карта URL↔файл — [README.md](../../README.md) (секция «Карта URL↔файл»); решения —
[docs/adr/](../../docs/adr/) (ADR-001…010).

## Что где описано

| Область | Док |
|---|---|
| Карта сайта | секция «Карта URL↔файл» [README.md](../../README.md); форма — скилл ssq-form-cgi; деплой — скилл ssq-deploy-beget |
| Продукт, аудитория, структура услуг | [docs/product.md](../../docs/product.md) |
| Дизайн-система AYOCIN | [docs/design-system/index.md](../../docs/design-system/index.md) |
| Design OS (токены, гейты) | [design-os/README.md](../../design-os/README.md) |
| C4-модель | [docs/architecture/c4/README.md](../../docs/architecture/c4/README.md) |
| Форма/CGI контракт | [.claude/skills/ssq-form-cgi/SKILL.md](../../.claude/skills/ssq-form-cgi/SKILL.md) |
