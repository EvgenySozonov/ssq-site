/**
 * TDD-раннер секции `process-steps` (вариант 8 «фото-карточки ч/б → цвет») —
 * проверки 1–5 из tests.md против React-компонента (react-dom/server).
 * Запуск: node design-os/product-plan/sections/process-steps/run-tests.mjs
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { transform } from 'esbuild';
import { renderToString } from 'react-dom/server';

import { processSectionData } from './sample-data.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(here, '../..');

async function buildComponent() {
  const src = await readFile(
    path.resolve(pkgRoot, 'components/ProcessSteps.tsx'),
    'utf8',
  );
  const out = await transform(src, { loader: 'tsx', jsx: 'automatic', format: 'esm', target: 'node22' });
  const tmp = path.join(here, '.build-tmp');
  await mkdir(tmp, { recursive: true });
  const file = path.join(tmp, 'ProcessSteps.mjs');
  await writeFile(file, out.code);
  const { default: ProcessSteps } = await import(pathToFileURL(file).href);
  return ProcessSteps;
}

const ProcessSteps = await buildComponent();
const html = renderToString(ProcessSteps({ data: processSectionData }));

let failed = 0;
const check = (n, cond, extra = '') => {
  if (cond) console.log(`ok   ${n}`);
  else {
    failed += 1;
    console.error(`FAIL ${n}${extra ? ' :: ' + extra : ''}`);
  }
};

// 1. Деградация: шаги читаемы; is-rail/is-open/is-active отсутствуют.
check(
  1,
  html.includes('>Как идёт работа</h2>') &&
    html.includes('Заявка и осмотр') &&
    html.includes('Смета и договор') &&
    html.includes('Монтаж') &&
    html.includes('Сдача') &&
    !html.includes('is-rail') &&
    !html.includes('is-open') &&
    !html.includes('is-active') &&
    !html.includes('opacity-0') &&
    !html.includes('invisible'),
);

// 2. Состав: 4 × li.pflow-card; номера 1…4 (decor); фото с alt, размерами и lazy.
const nums = [...html.matchAll(/pflow-num" aria-hidden="true">(\d)</g)].map(m => m[1]);
const imgs = [...html.matchAll(/<img [^>]+>/g)].map(m => m[0]);
check(
  2,
  (html.match(/li class="pflow-card"/g) || []).length === 4 &&
    nums.join('') === '1234' &&
    imgs.length === 4 &&
    imgs.every((tag) => /alt="[^"]+"/.test(tag)) &&
    imgs.every((tag) => /width="\d+"/.test(tag) && /height="\d+"/.test(tag)) &&
    imgs.every((tag) => /loading="lazy"/.test(tag)) &&
    html.includes('Звоните или пишете'),
  `nums: ${nums.join(',')}, imgs: ${imgs.length}`,
);

// 3. Скролл нативный: разметка без пина/sticky/fixed.
check(
  3,
  !html.includes('position:fixed') &&
    !/class="[^"]*\bfixed\b/.test(html) &&
    !html.includes('sticky'),
);

// 4. Токены/классы: pflow-* присутствуют; инлайн-хардкода нет.
check(
  4,
  html.includes('pflow-card') &&
    html.includes('pflow-media') &&
    html.includes('pflow-num') &&
    html.includes('pflow-title') &&
    !/style=/.test(html),
);

// 5. Тир A: h2 + data-pflow-title на карточках (data-anim — один).
check(
  5,
  (html.match(/data-anim/g) || []).length === 1 &&
    (html.match(/data-pflow-title/g) || []).length === 4,
);

console.log(failed ? `\n process-steps: ${5 - failed}/5 ok` : '\n process-steps: 5/5 ok');
if (failed) process.exit(1);
