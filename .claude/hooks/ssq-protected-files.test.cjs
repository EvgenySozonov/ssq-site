#!/usr/bin/env node
// Тесты PreToolUse-хука ssq-protected-files: synthetic paths, секрет-значений нет.
// Запуск: node --test .claude/hooks/ssq-protected-files.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const HOOK = path.join(__dirname, 'ssq-protected-files.cjs');

function decide(p, tool = 'Write') {
  const r = spawnSync(process.execPath, [HOOK], {
    input: JSON.stringify({ hook_event_name: 'PreToolUse', tool_name: tool, tool_input: { file_path: p } }),
    encoding: 'utf8',
  });
  assert.equal(r.status, 0, `exit 0 всегда, ошибка: ${r.stderr}`);
  return JSON.parse(r.stdout).permissionDecision;
}

test('deny: .env и его варианты', () => {
  assert.equal(decide('.env'), 'deny');
  assert.equal(decide('.env.local'), 'deny');
  assert.equal(decide('secrets/.env'), 'deny');
});

test('deny: .env-ssq, в корне и вложенный', () => {
  assert.equal(decide('.env-ssq'), 'deny');
  assert.equal(decide('secrets/.env-ssq'), 'deny');
});

test('allow: публичные шаблоны и обычные файлы', () => {
  assert.equal(decide('.env.example'), 'allow');
  assert.equal(decide('.env.sample'), 'allow');
  assert.equal(decide('README.md'), 'allow');
});

test('deny: .git и lock-файлы (регресс существующих классов)', () => {
  assert.equal(decide('.git/config'), 'deny');
  assert.equal(decide('package-lock.json'), 'deny');
});

test('allow: notebook_path проходит тем же контрактом', () => {
  const { spawnSync } = require('node:child_process');
  const r = spawnSync(process.execPath, [HOOK], {
    input: JSON.stringify({ hook_event_name: 'PreToolUse', tool_name: 'NotebookEdit', tool_input: { notebook_path: 'tmp/nb.ipynb' } }),
    encoding: 'utf8',
  });
  assert.equal(JSON.parse(r.stdout).permissionDecision, 'allow');
});
