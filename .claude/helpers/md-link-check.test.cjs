const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const SCRIPT = path.join(__dirname, "md-link-check.cjs");
const TMP_ROOT = path.resolve(__dirname, "../../tmp");

function fixture(t) {
  fs.mkdirSync(TMP_ROOT, { recursive: true });
  const root = fs.mkdtempSync(path.join(TMP_ROOT, "md-link-check-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}

function write(root, relativePath, content = "") {
  const file = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  return file;
}

function run(root, args) {
  const result = spawnSync(process.execPath, [SCRIPT, "--root", root, ...args], {
    cwd: root,
    encoding: "utf8",
    input: "",
    env: { ...process.env, CLAUDE_PROJECT_DIR: "" },
  });
  assert.ifError(result.error);
  assert.equal(result.stderr, "");
  return result;
}

test("reports a broken relative Markdown link", (t) => {
  const root = fixture(t);
  const doc = write(root, "docs/example.md", "[broken](missing.md)\n");

  const result = run(root, [doc]);

  assert.equal(result.status, 0);
  assert.match(result.stdout, /docs\/example\.md:1 битая ссылка/);
  assert.match(result.stdout, /missing\.md/);
});

test("ignores external URLs, mailto, anchors and paths in fenced code", (t) => {
  const root = fixture(t);
  const doc = write(
    root,
    "docs/example.md",
    [
      "[external](https://example.com/missing)",
      "[mail](mailto:missing@example.com)",
      "[anchor](#missing)",
      "```sh",
      "`www/index.html`",
      "[broken](missing.md)",
      "```",
      "",
    ].join("\n")
  );

  const result = run(root, [doc]);

  assert.equal(result.status, 0);
  assert.equal(result.stdout, "");
});

test("finds an existing root-relative backtick file reference via --root", (t) => {
  const root = fixture(t);
  write(root, "www/index.html", "<!doctype html>");
  const doc = write(root, "docs/example.md", "`www/index.html`\n");

  const result = run(root, [doc]);

  assert.equal(result.status, 0);
  assert.match(result.stdout, /docs\/example\.md:1 файл-реф `www\/index\.html` неактивен/);
});

test("recognizes existing backtick file references of any file type", (t) => {
  const root = fixture(t);
  const extensions = ["html", "css", "js", "svg", "png", "jpg", "ico", "dsl", "yml"];
  const tokens = extensions.map((extension) => `assets/file.${extension}`);
  for (const token of tokens) write(root, token, "fixture");
  const doc = write(root, "docs/example.md", tokens.map((token) => `\`${token}\``).join("\n"));

  const result = run(root, [doc]);

  assert.equal(result.status, 0);
  for (const [index, token] of tokens.entries()) {
    assert.match(
      result.stdout,
      new RegExp(`docs/example\\.md:${index + 1} файл-реф \`${token.replace(".", "\\.")}\` неактивен`)
    );
  }
});

test("does not warn for a file reference that is already an active link", (t) => {
  const root = fixture(t);
  write(root, "www/index.html", "<!doctype html>");
  const doc = write(root, "docs/example.md", "[`www/index.html`](../www/index.html)\n");

  const result = run(root, [doc]);

  assert.equal(result.status, 0);
  assert.equal(result.stdout, "");
});

test("default and --strict exit codes follow the findings contract", (t) => {
  const root = fixture(t);
  const broken = write(root, "docs/broken.md", "[broken](missing.md)\n");
  const clean = write(root, "docs/clean.md", "[anchor](#section)\n");

  const defaultResult = run(root, [broken]);
  const strictFindingResult = run(root, ["--strict", broken]);
  const strictCleanResult = run(root, ["--strict", clean]);

  assert.equal(defaultResult.status, 0);
  assert.match(defaultResult.stdout, /битая ссылка/);
  assert.equal(strictFindingResult.status, 1);
  assert.match(strictFindingResult.stdout, /битая ссылка/);
  assert.equal(strictCleanResult.status, 0);
  assert.equal(strictCleanResult.stdout, "");
});
