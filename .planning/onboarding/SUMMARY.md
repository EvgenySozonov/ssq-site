# Onboarding Summary

## Project State
- PROJECT.md: present (актуализирован 2026-12-17 под статический каркас)
- REQUIREMENTS.md: present (acceptance Phase 1 переписаны под ADR-003, старые JSON — superseded)
- ROADMAP.md: present (Phase 1: 3/3 executed history, фаза не принята — перепланирование)
- STATE.md: present (status: pending, completed_phases: 0)

## Codebase Context
- Brownfield repo: yes
- Map readiness: complete (регенерирована 2026-12-17 под каркас `www/` без Astro)
- Codebase map: .planning/codebase/ (7/7 доков; снапшоты-указатели, истина — README «Карта URL↔файл» + docs/adr/)
- Fast map available: yes

## Docs Context
- Existing ADR/PRD/SPEC/RFC candidates: 14 файлов, 13 классификаций (1 ADR, 1 PRD, 4 SPEC, 7 DOC-групп — 8 DOC-файлов, отчёт приёмки учтён); ingest датирован 2026-10-27. С 2026-12-12 архитектурные решения живут в docs/adr/ (ADR-001…010) — при новом ingest классифицировать их заново.

## Owner Resolutions (2026-10-27)
- lines.json contract: `{ slug, title, tagline, order }` (accentColor отклонён) — историческое: контракт снят вместе с Astro-каркасом (superseded [docs/adr/ADR-003-static-website-no-build.md](../../docs/adr/ADR-003-static-website-no-build.md), 2026-12-09)
- React вне первого релиза: калькулятор/фильтр — фазы v1.1+, React-инфраструктуры нет; действует (DEC-react-deferred)
- Метрика успеха: «Готов к выкату» (см. .planning/PROJECT.md; актуализирована под статический каркас 2026-12-16)

## Recommended Next Step
- Перепланирование Phase 1: `/gsd-plan-phase 1` (acceptance REQ-services-lines-hierarchy / REQ-growth-extensibility открыт; UAT 16 страниц текущей реализации не проходил)
