/**
 * TDD-раннер секции `testimonials` — проверки 1–5 из tests.md против
 * React-компонента (react-dom/server).
 * Запуск: node design-os/product-plan/sections/testimonials/run-tests.mjs
 * Инфраструктура берётся из design-os/node_modules (esbuild + react) — новых
 * зависимостей нет. Трансформированный модуль складывается в .build-tmp/ рядом
 * (НЕ в tmpdir ОС: react должен резолвиться вверх по дереву от модуля,
 * а node_modules находится в design-os/).
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { transform } from 'esbuild';
import { renderToString } from 'react-dom/server';

import { emptyTestimonialsSection, sampleTestimonialsSection } from './sample-data.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const pkg = pathResolve(here, '../../');

function pathResolve(...parts) {
  return path.resolve(...parts);
}

/** Трансформация TSX → ESM-модуль в .build-tmp/ (react резолвится из design-os/node_modules). */
async function buildComponent() {
  const src = await readFile(path.resolve(pkg, 'components/Testimonials.tsx'), 'utf8');
  const out = await transform(src, { loader: 'tsx', jsx: 'automatic', format: 'esm', target: 'node22' });
  const tmp = path.join(here, '.build-tmp');
  await mkdir(tmp, { recursive: true });
  const file = path.join(tmp, 'Testimonials.mjs');
  await writeFile(file, out.code);
  const { default: Testimonials } = await import(pathToFileURL(file).href);
  return Testimonials;
}

const Testimonials = await buildComponent();
const h = (data) => renderToString(Testimonials({ data }));

let failed = 0;
const check = (n, cond, extra = '') => {
  if (cond) console.log(`ok   ${n} — ${n}`);
  else {
    failed += 1;
    console.error(`FAIL ${n}${extra ? ' :: ' + extra : ''}`);
  }
};

// Записи sample-данных для проверок 2–4.
const s1 = sampleTestimonialsSection.items[0]; // без objectUrl
const s2 = sampleTestimonialsSection.items[1]; // с objectUrl

// 1. Пусто → скрыто (честный копирайтинг): рендер пустой, ни одного узла.
const emptyHtml = h(emptyTestimonialsSection);
check(1, emptyHtml === '', `ожидалась пустая строка, получено: ${JSON.stringify(emptyHtml)}`);

// 2. Заполненные данные: quote/author/date/scope/objectType/heading/kicker.
const html = h(sampleTestimonialsSection);
const hasAll = sampleTestimonialsSection.items.every(
  (t) => html.includes(t.quote) && html.includes(t.author) && html.includes(t.date),
);
check(2, hasAll && html.includes(sampleTestimonialsSection.heading) && html.includes(sampleTestimonialsSection.kicker));

// 3. CTA: a.btn.btn-primary с текстом ctaLabel и href="/contacts/".
const cta = /<a[^>]*href="\/contacts\/"[^>]*class="btn btn-primary"[^>]*>[^<]*Обсудим ваш проект\?[^<]*<\/a>/.test(html);
check(3, cta, html.slice(-600));

// 4. objectUrl опционально: есть у s2 → «Смотреть объект» с href; нет у s1 → и ссылки нет.
check(4, /<a[^>]*href="\/services\/umniy-dom\/"[^>]*>\s*Смотреть объект\s*<\/a>/.test(html)
  && !/<a[^>]*>\s*Смотреть объект/.test(h({ ...sampleTestimonialsSection, items: [s1] })));

// 5. Доступность: aria-labelledby → id заголовка; blockquote/figcaption;
//    motion-safe-переходы на ссылках.
const headingId = /aria-labelledby="testimonials-heading"/.test(html)
  && /id="testimonials-heading"/.test(html);
check(5, headingId && html.includes('<blockquote') && html.includes('<figcaption')
  && html.includes('motion-safe:transition-colors'));

console.log(failed === 0 ? '\nВсе проверки пройдены.' : `\nПровалено проверок: ${failed}`);
process.exit(failed === 0 ? 0 : 1);
