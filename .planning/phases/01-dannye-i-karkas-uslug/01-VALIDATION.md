---
phase: "1"
slug: "dannye-i-karkas-uslug"
# status lifecycle: draft (seeded by plan-phase) → validated (set by validate-phase §6)
# audit-milestone §5.5 distinguishes NOT-VALIDATED (draft) from PARTIAL (validated + nyquist_compliant: true) (#2117)
status: validated
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-21"
---

# Phase 1 — Validation Strategy

> Приёмка владельца 2026-12-22: 4/4 UAT pass — nyquist_compliant повышен (D-11).

> Per-phase validation contract for feedback sampling during execution.
> Перезапись Astro-эпохи (draft от 2026-10-29) по перепланированному контексту — D-11 [01-CONTEXT.md](01-CONTEXT.md).
> Автоматические команды — из [01-RESEARCH.md](01-RESEARCH.md), секция «## Validation Architecture».

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Нет unit-фреймворка: 5 python-линтеров Design OS + node-хелперы + grep-свёрки (vitest/автотесты сняты с Astro, [ADR-008](../../../docs/adr/ADR-008-quality-gates.md)) |
| **Config file** | design-os/package.json (`lint`), os.json (anatomy); нового конфига не требуется |
| **Quick run command** | `cd design-os && npm run lint` |
| **Full suite command** | `cd design-os && npm run lint` + `node .claude/helpers/site-map-build.cjs --check` + линкер HREF + `node .claude/helpers/md-link-check.cjs <файл>` + grep-свёрки цен |
| **Estimated runtime** | ~15–30 секунд |

---

## Sampling Rate

- **After every task commit:** Run `cd design-os && npm run lint` + точечную grep-свёрку батча
- **After every plan wave:** Run «Full suite command» + grep-свёрку цен (`grep -rn 'от [0-9].*₽' www/services` — пусто в скоупе)
- **Before `/gsd-verify-work`:** Full suite must be green; скрин-отчёт 11 страниц готов
- **Max feedback latency:** ~30 секунд

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 01-0X-01 | 01 | 1 | REQ-services-lines-hierarchy | — | N/A | automated (linters) | `cd design-os && npm run lint` | ✅ | ⬜ pending |
| 01-0X-02 | 01 | 1 | REQ-services-lines-hierarchy | — | N/A | automated (site map) | `node .claude/helpers/site-map-build.cjs --check` | ✅ | ⬜ pending |
| 01-0X-03 | 01 | 1 | REQ-services-lines-hierarchy | — | N/A | automated (grep цен) | `grep -rn 'от [0-9].*₽' www/services` (ожидание: пусто) | ✅ | ⬜ pending |
| 01-0X-04 | 01 | 2 | REQ-services-lines-hierarchy | — | N/A | automated (линкер HREF) | конвейер линкера из [01-RESEARCH.md](01-RESEARCH.md) «Покрытие acceptance» | ✅ | ⬜ pending |
| 01-0X-05 | 01 | 3 | REQ-growth-extensibility | — | N/A | manual-demo | контрольный прогон операции B скилла [ssq-add-service-content](../../../.claude/skills/ssq-add-service-content/SKILL.md) в worktree, отчёт в отчёт фазы | ✅ | ⬜ pending |
| 01-0X-06 | 01 | 3 | UAT D-09/D-10 | — | N/A | manual-only (визуальная приёмка — ADR-008) | сценарии [docs/test-case.md](../../../docs/test-case.md) п.1/2/4 + [docs/qa.md](../../../docs/qa.md) «Форма» | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] Эта перезапись [01-VALIDATION.md](01-VALIDATION.md) — контракт проверки фазы (выполнено при сееде plan-phase)
- [ ] Демонстрация линкера HREF на бейзлайне (в первой волне, до правок) — дискреция планировщика: документированная команда RESEARCH vs новый helper в `.claude/helpers/`

*Остальное покрытие существует — инфраструктура тестов не ставится.*

---

## Manual-Only Verifications

- UAT фазы: форма (6 пунктов qa.md), навигация по разделам услуг, FAQ-аккордеон (D-09); приёмка — владелец по скриншотам desktop + ~400px (D-10), `nyquist_compliant: false` до реальной приёмки (D-11)
- Скриншот-контракт D-12: 11 страниц скоупа до/после каждой правки + финальные `/` и `/contacts/`
- Контрольный прогон REQ-growth-extensibility (операция B — добавить направление) в изолированной копии, отчёт по форме скилла
