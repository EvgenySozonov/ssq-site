#!/usr/bin/env node
/**
 * Генератор карты сайта SSQ-site: URL ↔ файл + sitemap.xml.
 * Источник истины — дерево www/: сканируются все вложенные index.html,
 * таблица в README и sitemap.xml генерируются из него (не пишутся руками).
 *
 * Использование:
 *   node .claude/helpers/site-map-build.cjs              # обновить README + www/sitemap.xml
 *   node .claude/helpers/site-map-build.cjs --check      # гейт: расхождение → exit 1
 *   node .claude/helpers/site-map-build.cjs --sitemap-only   # только sitemap.xml
 *
 * Маркеры секции в README.md: <!-- site-map:begin --> … <!-- site-map:end -->.
 * Стиль — как у md-link-check.cjs: Node stdlib, без зависимостей.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

function resolveRoot() {
  if (process.env.CLAUDE_PROJECT_DIR) return path.resolve(process.env.CLAUDE_PROJECT_DIR);
  try {
    const gitRoot = execFileSync("git", ["rev-parse", "--show-toplevel"], {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (gitRoot) return gitRoot;
  } catch {
    // Вне git-репозитория используется текущий каталог.
  }
  return process.cwd();
}

const CHECK = process.argv.includes("--check");
const SITEMAP_ONLY = process.argv.includes("--sitemap-only");
const root = resolveRoot();
const WWW = path.join(root, "www");
const README = path.join(root, "README.md");
const SITEMAP = path.join(WWW, "sitemap.xml");
const DOMAIN_FALLBACK = "https://smart-square.ru";
const BEGIN = "<!-- site-map:begin -->";
const END = "<!-- site-map:end -->";

// --- скан www/ ---

function collectPages() {
  const pages = [];
  const walk = (dir) => {
    for (const name of fs.readdirSync(dir).sort()) {
      const full = path.join(dir, name);
      const stat = fs.statSync(full);
      if (stat.isDirectory()) {
        walk(full);
      } else if (name === "index.html") {
        pages.push(full);
      }
    }
  };
  walk(WWW);
  return pages;
}

function toRel(abs) {
  return path.relative(root, abs).split(path.sep).join("/");
}
// /services/eX/index.html → /services/eX/; /index.html → /
function toUrl(rel) {
  const sub = rel.replace(/^www\//, "");
  if (sub === "index.html") return "/";
  return "/" + sub.replace(/\/index\.html$/, "") + "/";
}

function pageMeta(abs) {
  const html = fs.readFileSync(abs, "utf8");
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || "";
  const canonical = (html.match(/rel="canonical" href="([^"]+)"/) || [])[1] || "";
  const noindex = /<meta\s+name="robots"\s+content="[^"]*noindex/.test(html);
  let domain;
  try {
    domain = canonical ? new URL(canonical).origin : DOMAIN_FALLBACK;
  } catch {
    domain = DOMAIN_FALLBACK;
  }
  return { abs, rel: toRel(abs), url: toUrl(toRel(abs)), title, noindex, domain: domain || DOMAIN_FALLBACK };
}

const pages = collectPages().map(pageMeta);
if (pages.length === 0) {
  console.error("[site-map-build] www/**/index.html не найдены — проверьте www/");
  process.exitCode = 1;
  process.exit(process.exitCode);
}
const domain = pages.find((p) => p.domain !== DOMAIN_FALLBACK)?.domain || DOMAIN_FALLBACK;

// --- генерация блока README ---

function pagePathFromUrl(url) {
  if (url === "/") return "www/index.html";
  return "www" + url + "index.html";
}

function buildBlock() {
  const lines = [];
  lines.push("<!-- Карта ниже ГЕНЕРИРУЕТСЯ: node .claude/helpers/site-map-build.cjs (источник — дерево www/). Руками не править. -->");
  lines.push("");
  lines.push("| URL | Файл |");
  lines.push("|---|---|");
  for (const p of pages) {
    const file = pagePathFromUrl(p.url);
    const mark = p.noindex ? " (noindex)" : "";
    lines.push(`| \`${p.url}\`${mark} | [${file}](${file}) |`);
  }
  lines.push("");
  lines.push(`Свежая карта: скрипт \`site-map-build.cjs\` (\`--check\` — гейт qa.md). Счётчик страниц: \`${pages.length}\`.`);
  return lines.join("\n");
}

function updateReadme() {
  let text = fs.readFileSync(README, "utf8");
  const block = BEGIN + "\n" + buildBlock() + "\n" + END;
  if (text.includes(BEGIN) && text.includes(END)) {
    const re = new RegExp(escReAll(BEGIN) + "[\\s\\S]*?" + escReAll(END));
    text = text.replace(re, block);
  } else {
    // Секции ещё нет — вставить после раздела «## Структура репозитория».
    const anchor = "[.planning/codebase/STRUCTURE.md]";
    const idx = text.indexOf(anchor);
    if (idx === -1) {
      console.error("[site-map-build] не найдена точка вставки секции карты в README");
      process.exitCode = 1;
      process.exit(process.exitCode);
    }
    const lineEnd = text.indexOf("\n", idx);
    const headingAfter = text.indexOf("\n## ", lineEnd);
    const at = headingAfter === -1 ? text.length : headingAfter + 1;
    text = text.slice(0, at) + "\n<!-- Карта сайтовых страниц (генерируется) -->\n\n" + block + "\n\n" + text.slice(at);
  }
  fs.writeFileSync(README, text);
}

function escReAll(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// --- sitemap.xml ---

function buildSitemap() {
  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${p.domain}${p.url}</loc></url>`);
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join("\n") +
    "\n</urlset>\n"
  );
}

// --- режимы ---

const readmeBlock = BEGIN + "\n" + buildBlock() + "\n" + END;

if (CHECK) {
  const diffs = [];
  let readme = "";
  try {
    readme = fs.readFileSync(README, "utf8");
  } catch {
    diffs.push("README.md не читается");
  }
  const m = readme.match(new RegExp(escReAll(BEGIN) + "[\\s\\S]*?" + escReAll(END)));
  if (!m) diffs.push("секция карты сайта отсутствует в README");
  else if (m[0] !== readmeBlock) diffs.push("карта сайта в README устарела — прогоните node .claude/helpers/site-map-build.cjs");
  let sitemap = "";
  try {
    sitemap = fs.readFileSync(SITEMAP, "utf8");
  } catch {
    diffs.push("sitemap.xml отсутствует");
  }
  if (sitemap && sitemap !== buildSitemap()) diffs.push("sitemap.xml устарел — прогоните node .claude/helpers/site-map-build.cjs");
  if (diffs.length) {
    console.log("[site-map-build] --check: замечания:");
    for (const d of diffs) console.log("  " + d);
    process.exitCode = 1;
  } else {
    console.log(`[site-map-build] --check: ок (${pages.length} страниц, sitemap актуален)`);
  }
} else {
  if (!SITEMAP_ONLY) updateReadme();
  fs.writeFileSync(SITEMAP, buildSitemap());
  console.log(`[site-map-build] обновлено: ${SITEMAP_ONLY ? "sitemap.xml" : "README (карта) + sitemap.xml"} — ${pages.length} страниц`);
}
