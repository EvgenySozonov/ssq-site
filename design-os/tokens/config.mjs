// Style Dictionary v5: DTCG (W3C) → CSS custom properties.
// Выход: design-os/build/tokens.css (:root,:host внутри @layer theme + блок механики).
// Прод-артефакт: `npm run tokens:deploy` копирует в www/styles/tokens.css.
import StyleDictionary from "style-dictionary";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));

StyleDictionary.registerFormat({
  name: "ssq/css-vars",
  format: ({ dictionary, options }) => {
    const lines = dictionary.allTokens.map((t) => {
      const name = t.path
        .map((seg) => seg.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase())
        .join("-");
      const value = t.$value !== undefined ? t.$value : t.value;
      return `    --${name}: ${value};`;
    });
    return [
      "  :root, :host {",
      `    /* примитивы и semantic-токены; aliases разрешены сборкой */`,
      ...lines,
      "  }",
      "",
    ].join("\n");
  },
});

const sd = new StyleDictionary({
  source: [
    join(here, "primitive.color.json"),
    join(here, "semantic.json"),
    join(here, "typography.json"),
    join(here, "radius.json"),
    join(here, "layout.json"),
    join(here, "motion.json"),
  ],
  platforms: {
    theme: {
      buildPath: join(here, "..", "build", ""),
      usesDtcg: true,
      transforms: ["attribute/cti", "name/kebab"],
      files: [
        {
          destination: "theme.css",
          format: "ssq/css-vars",
          options: { outputReferences: true },
        },
      ],
    },
  },
});

await sd.buildAllPlatforms();

// Механика Tailwind: raw-passthrough, в отдельном :root,:host — вне словаря токенов.
const mechanics = JSON.parse(readFileSync(join(here, "tailwind-base.json"), "utf8"));
const mechLines = Object.entries(mechanics)
  .filter(([k]) => k.startsWith("--"))
  .map(([name, { value }]) => `${name}: ${value};`)
  .map((line) => `    ${line}`);

const themeOut = readFileSync(join(here, "..", "build", "theme.css"), "utf8");
const out = [
  "/* Design tokens — SSQ (AYOCIN). СГЕНЕРИРОВАНО design-os/tokens/config.mjs (Style Dictionary 5, W3C DTCG).",
  "   НЕ редактировать от руки: правки значений — в design-os/tokens/*.json → npm run tokens:build && npm run tokens:deploy.",
  "   Роли и a11y — docs/design-system/tokens.md; класс-слой — www/styles/app.css (подключает этот файл первым).",
  `   Сборка: ${new Date().toISOString().slice(0, 10)}. */`,
  "@layer theme {",
  themeOut.trimEnd(),
  "  :root, :host {",
  "    /* Механика Tailwind v4 — машинный слой, не дизайн-токены (design-os/tokens/tailwind-base.json) */",
  ...mechLines,
  "  }",
  "}",
  "",
].join("\n");

mkdirSync(join(here, "..", "build"), { recursive: true });
writeFileSync(join(here, "..", "build", "tokens.css"), out);
console.log("tokens.css собран:", out.split("\n").length, "строк");
