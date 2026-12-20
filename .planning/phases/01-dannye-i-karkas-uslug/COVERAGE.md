# API Coverage — Phase 1 (Данные и каркас услуг)

No external API integration: фаза — выравнивание статического HTML www/services/** (батчи из 01-RESEARCH.md) плюс контрольный прогон существующего скилла ssq-add-service-content; единственные «внешние» вызовы — локальные гейты (python3-линтеры design-os, node-хелперы site-map-build.cjs / md-link-check.cjs), прод не затрагивается (выкат — Phase 4).

Вердикт детектора api-coverage.cjs по скоупу фазы (5 планов 01-04…01-08 + секция ROADMAP): `{ "detected": false, "signals": [] }` (прогон 2026-12-21) — чекпойнт Full API Coverage не активируется.
