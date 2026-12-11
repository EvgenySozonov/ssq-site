#!/usr/bin/env python3
"""lint-tokens: os.json валиден, генерация токенов идемпотентна, прод в синхроне.

Гейты: (1) все пути truth из os.json существуют; (2) `tokens:build` регенерирует
байт-в-байт тот же build/tokens.css; (3) deployed www/styles/tokens.css == build.
Красный = токены разъехались: запусти `npm run tokens:build && npm run tokens:deploy`.
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]  # корень репо
OS_JSON = Path(__file__).resolve().parents[1] / "os.json"


def fail(msg):
    print(f"[lint-tokens] ✗ {msg}")
    sys.exit(1)


def main():
    try:
        os_ = json.loads(OS_JSON.read_text(encoding="utf-8"))
    except Exception as e:
        fail(f"os.json не читается: {e}")

    # 1. пути истины существуют (критерий 5: манифест валидируется скриптом)
    for key, rel in os_["truth"].items():
        p = ROOT / rel
        if "*" in str(p):
            matches = list(ROOT.glob(rel))
            if not matches:
                fail(f"os.json → truth.{key}: под маску {rel} не попало ни одного файла")
            continue
        if not p.exists():
            fail(f"os.json → truth.{key}: нет файла {rel}")

    # 2. генерация идемпотентна
    before = (ROOT / "design-os/build/tokens.css").read_text(encoding="utf-8")
    build = subprocess.run(
        ["npm", "run", "tokens:build", "--silent"],
        cwd=ROOT / "design-os",
        capture_output=True,
        text=True,
    )
    if build.returncode != 0:
        fail(f"tokens:build упал:\n{build.stdout}\n{build.stderr}")
    after = (ROOT / "design-os/build/tokens.css").read_text(encoding="utf-8")
    if before != after:
        fail("tokens:build нестабилен: два прогона дают разный вывод")

    # 3. прод-артефакт в синхроне со сборкой
    deployed = ROOT / os_["truth"]["tokensDeployed"]
    if deployed.read_text(encoding="utf-8") != after:
        fail(
            "www/styles/tokens.css отстал от DTCG-источника: "
            "npm run tokens:build && npm run tokens:deploy, затем CHANGELOG"
        )

    print("[lint-tokens] ✓ манифест валиден, генерация идемпотентна, прод в синхроне")


if __name__ == "__main__":
    main()
