#!/usr/bin/env node
/**
 * Гейт аудита страниц SSQ-site.
 *
 * Что проверяет на всех страницах www/ (1280px, затем 400px):
 *   1. горизонтальный скролл;
 *   2. битые картинки и <img> без alt;
 *   3. контраст текста по пикселям под штрихами (WCAG AA: 4,5:1; 3:1 для крупного);
 *   4. вес ассетов больше 400 КБ (по файлам www/);
 *   5. дубли id, порядок заголовков, один h1;
 *   6. доступные имена у полей и кнопок.
 * Плюс статически по CSS: есть ли :focus-visible и :active у контролов.
 *
 * Запуск: node .claude/helpers/page-audit.cjs [--json] [--only=/services/]
 * Выход: 1 — есть замечания, 0 — чисто. Playwright берётся из локального
 * node_modules, из PATH или из кэша npx; ставить его в проект не обязательно.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const net = require('net');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '../..');
const WWW = path.join(ROOT, 'www');
const WEIGHT_LIMIT = 400 * 1024; // 400 КБ
const CONTRAST_NORMAL = 4.5;
const CONTRAST_LARGE = 3.0;
const ARGS = process.argv.slice(2);
const AS_JSON = ARGS.includes('--json');
const ONLY = (ARGS.find(a => a.startsWith('--only=')) || '').replace('--only=', '') || null;

// ── Playwright: ищем, не устанавливая в проект ──────────────────────────────
function loadPlaywrightCandidates() {
  const dirs = [process.env.PLAYWRIGHT_PATH, 'playwright', 'playwright-core'];
  const home = process.env.HOME || '';
  const npx = path.join(home, '.npm/_npx');
  if (fs.existsSync(npx)) {
    for (const d of fs.readdirSync(npx)) {
      dirs.push(path.join(npx, d, 'node_modules/playwright'));
      dirs.push(path.join(npx, d, 'node_modules/playwright-core'));
    }
  }
  const mods = [];
  for (const d of dirs.filter(Boolean)) {
    try { const m = require(d); if (m.chromium) mods.push({ path: d, m }); } catch (e) { /* следующий */ }
  }
  // сначала те, чей chromium уже скачан в кэш браузеров
  const cache = path.join(home, 'Library/Caches/ms-playwright');
  const installed = fs.existsSync(cache)
    ? new Set(fs.readdirSync(cache).filter(d => d.startsWith('chromium')).map(d => d.split('-').pop()))
    : new Set();
  const rev = p => {
    try {
      const core = require(path.join(p, '..', 'playwright-core', 'browsers.json'));
      return String((core.browsers.find(b => b.name === 'chromium') || {}).revision || '');
    } catch (e) { return ''; }
  };
  return mods.sort((a, b) => (installed.has(rev(a.path)) ? 0 : 1) - (installed.has(rev(b.path)) ? 0 : 1));
}

// ── Минимальный PNG-декодер (без зависимостей) ──────────────────────────────
function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const body = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = body.readUInt32BE(0); height = body.readUInt32BE(4);
      const depth = body[8]; colorType = body[9];
      if (depth !== 8) throw new Error('PNG depth ' + depth + ' не поддержан');
    } else if (type === 'IDAT') idat.push(body);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const nch = colorType === 6 ? 4 : colorType === 2 ? 3 : 0;
  if (!nch) throw new Error('цветовой тип PNG ' + colorType + ' не поддержан');
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * nch;
  const out = Buffer.alloc(stride * height);
  let p = 0, prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const f = raw[p++];
    const line = Buffer.from(raw.subarray(p, p + stride)); p += stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= nch ? line[x - nch] : 0, b = prev[x], c = x >= nch ? prev[x - nch] : 0;
      if (f === 1) line[x] = (line[x] + a) & 255;
      else if (f === 2) line[x] = (line[x] + b) & 255;
      else if (f === 3) line[x] = (line[x] + ((a + b) >> 1)) & 255;
      else if (f === 4) {
        const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c);
        line[x] = (line[x] + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 255;
      }
    }
    line.copy(out, y * stride); prev = line;
  }
  return { width, height, nch, data: out };
}

const luminance = (r, g, b) => {
  const f = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (l1, l2) => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);

// ── Список страниц и ассетов ─────────────────────────────────────────────────
function findPages(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) findPages(full, acc);
    else if (e.name === 'index.html') acc.push(full);
  }
  return acc;
}
const route = file => '/' + path.relative(WWW, path.dirname(file)).split(path.sep).filter(Boolean).join('/') + (path.relative(WWW, path.dirname(file)) ? '/' : '');
function heavyAssets() {
  const exts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.heic', '.avif', '.mp4']);
  const out = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else if (exts.has(path.extname(e.name).toLowerCase())) {
        const size = fs.statSync(full).size;
        if (size > WEIGHT_LIMIT) out.push({ file: '/' + path.relative(WWW, full), kb: Math.round(size / 1024) });
      }
    }
  })(WWW);
  return out.sort((a, b) => b.kb - a.kb);
}

// ── Статические проверки CSS ─────────────────────────────────────────────────
function cssChecks() {
  const issues = [];
  for (const f of fs.readdirSync(path.join(WWW, 'styles'))) {
    if (f !== 'app.css') continue; // токены генерируются, состояний контролов там нет
    const css = fs.readFileSync(path.join(WWW, 'styles', f), 'utf8');
    if (!/:focus-visible/.test(css)) issues.push(`${f}: нет правил :focus-visible`);
    if (!/:active/.test(css)) issues.push(`${f}: нет правил :active`);
    if (/transition:\s*all/.test(css)) issues.push(`${f}: найден transition: all`);
  }
  return issues;
}

// ── Проверки в браузере ──────────────────────────────────────────────────────
async function auditPage(page, url, width) {
  const issues = [];
  await page.setViewportSize({ width, height: 900 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  // прогрев reveal-анимаций, чтобы измерить конечное состояние
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);

  const dom = await page.evaluate(() => {
    const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.01; };
    const _cv = document.createElement('canvas'); _cv.width = _cv.height = 1;
    const _cx = _cv.getContext('2d', { willReadFrequently: true });
    const resolveColor = (cssColor) => {
      const paint = (under) => {
        _cx.clearRect(0, 0, 1, 1);
        _cx.fillStyle = under; _cx.fillRect(0, 0, 1, 1);
        _cx.fillStyle = cssColor; _cx.fillRect(0, 0, 1, 1);
        return _cx.getImageData(0, 0, 1, 1).data;
      };
      const ob = paint('#000'), ow = paint('#fff');
      const a = Math.min(1, Math.max(0, 1 - (ow[0] - ob[0]) / 255));
      if (a <= 0.001) return { c: [0, 0, 0], a: 0 };
      return { c: [ob[0] / a, ob[1] / a, ob[2] / a].map(v => Math.min(255, v)), a };
    };
    const res = {
      scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
      brokenImages: [], noAlt: [], dupIds: [], headings: [], unlabeled: [], texts: [],
    };
    document.querySelectorAll('img').forEach(i => {
      if (!i.complete || !i.naturalWidth) res.brokenImages.push(i.getAttribute('src'));
      if (!i.hasAttribute('alt')) res.noAlt.push(i.getAttribute('src'));
    });
    const seen = new Set();
    document.querySelectorAll('[id]').forEach(el => { const id = el.id; if (seen.has(id)) res.dupIds.push(id); seen.add(id); });
    document.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(h => { if (vis(h)) res.headings.push(Number(h.tagName[1])); });
    document.querySelectorAll('input,select,textarea').forEach(el => {
      if (el.type === 'hidden' || el.getAttribute('aria-hidden') === 'true' || el.tabIndex < 0) return;
      const byFor = el.id && document.querySelector(`label[for="${el.id}"]`);
      const wrapped = el.closest('label');
      if (!byFor && !wrapped && !el.getAttribute('aria-label')) res.unlabeled.push(el.name || el.type || el.tagName);
    });
    document.querySelectorAll('button,a.btn').forEach(el => {
      const name = (el.textContent || '').trim() || el.getAttribute('aria-label');
      if (!name) res.unlabeled.push('кнопка без имени: ' + el.outerHTML.slice(0, 60));
    });
    // текстовые узлы для замера контраста
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const t = n.textContent.trim();
      if (!t) continue;
      const el = n.parentElement;
      if (!el || !vis(el)) continue;
      if (el.closest('[aria-hidden="true"]')) continue;
      // текст, обрезанный контейнером (ролл по буквам: две копии в overflow:hidden) — не измеряем
      const sc = getComputedStyle(el);
      if (sc.overflow === 'hidden' && el.scrollHeight > el.clientHeight + 4) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      const s = getComputedStyle(el);
      const fs = parseFloat(s.fontSize);
      if (fs < 11) continue;
      const col = resolveColor(s.color);
      res.texts.push({
        text: t.slice(0, 40), fs, weight: Number(s.fontWeight) || 400,
        color: col.c, alpha: col.a,
        x: Math.round(r.x + scrollX), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height),
      });
    }
    return res;
  });

  if (dom.scrollW > dom.clientW + 1) issues.push(`${width}px: горизонтальный скролл (${dom.scrollW} > ${dom.clientW})`);
  dom.brokenImages.forEach(s => issues.push(`${width}px: битая картинка ${s}`));
  dom.noAlt.forEach(s => issues.push(`${width}px: <img> без alt — ${s}`));
  dom.dupIds.forEach(id => issues.push(`${width}px: дубль id "${id}"`));
  dom.unlabeled.forEach(x => issues.push(`${width}px: контрол без доступного имени — ${x}`));
  const h1 = dom.headings.filter(h => h === 1).length;
  if (h1 !== 1) issues.push(`${width}px: h1 на странице ${h1} (нужен ровно один)`);
  for (let i = 1; i < dom.headings.length; i++) {
    if (dom.headings[i] - dom.headings[i - 1] > 1) {
      issues.push(`${width}px: пропуск уровня заголовков h${dom.headings[i - 1]} → h${dom.headings[i]}`);
      break;
    }
  }

  // контраст по пикселям: снимаем страницу со скрытым текстом
  if (width >= 1000 && dom.texts.length) {
    await page.addStyleTag({ content: '*,*::before,*::after{color:transparent!important;text-shadow:none!important;-webkit-text-fill-color:transparent!important}' });
    await page.waitForTimeout(150);
    // CDP-снимок всей страницы без ресайза вьюпорта: иначе clamp(...dvh) пересчитывается
    // и координаты элементов перестают совпадать с пикселями снимка
    const cdp = await page.context().newCDPSession(page);
    const docSize = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }));
    const { data } = await cdp.send('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: docSize.w, height: docSize.h, scale: 1 },
    });
    const shot = Buffer.from(data, 'base64');
    await cdp.detach();
    let png;
    try { png = decodePng(shot); } catch (e) { issues.push(`контраст: не удалось разобрать скриншот (${e.message})`); }
    if (png) {
      const worst = [];
      for (const t of dom.texts) {
        const large = t.fs >= 24 || (t.fs >= 18.66 && t.weight >= 700);
        const need = large ? CONTRAST_LARGE : CONTRAST_NORMAL;
        const insetX = Math.max(2, Math.round(t.w * 0.12)), insetY = Math.max(2, Math.round(t.h * 0.2));
        const x0 = Math.max(0, t.x + insetX), y0 = Math.max(0, t.y + insetY);
        const x1 = Math.min(png.width, t.x + t.w - insetX), y1 = Math.min(png.height, t.y + t.h - insetY);
        if (x1 - x0 < 2 || y1 - y0 < 2) continue;
        let min = Infinity, bgWorst = null;
        const stepX = Math.max(1, Math.floor((x1 - x0) / 24)), stepY = Math.max(1, Math.floor((y1 - y0) / 12));
        for (let y = y0; y < y1; y += stepY) {
          for (let x = x0; x < x1; x += stepX) {
            const i = (y * png.width + x) * png.nch;
            const br = png.data[i], bg = png.data[i + 1], bb = png.data[i + 2];
            const eff = [0, 1, 2].map(k => t.alpha * t.color[k] + (1 - t.alpha) * [br, bg, bb][k]);
            const c = ratio(luminance(...eff), luminance(br, bg, bb));
            if (c < min) { min = c; bgWorst = [br, bg, bb]; }
          }
        }
        if (min < need) worst.push({ text: t.text, fs: t.fs, min: Number(min.toFixed(2)), need, bg: bgWorst });
      }
      worst.sort((a, b) => a.min - b.min).slice(0, 12).forEach(w =>
        issues.push(`контраст ${w.min}:1 (нужно ${w.need}:1, ${w.fs}px): «${w.text}» на rgb(${w.bg.join(',')})`));
      if (worst.length > 12) issues.push(`контраст: ещё ${worst.length - 12} элементов ниже порога`);
    }
    await page.evaluate(() => document.querySelectorAll('style').forEach(s => { if (s.textContent.includes('text-fill-color')) s.remove(); }));
  }
  return issues;
}

// ── HTTP-сервер на свободном порту ───────────────────────────────────────────
function freePort() {
  return new Promise(resolve => {
    const srv = net.createServer();
    srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
  });
}
async function waitFor(url) {
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch(url); if (r.ok) return; } catch (e) { /* ждём */ }
    await new Promise(r => setTimeout(r, 100));
  }
  throw new Error('сервер не поднялся: ' + url);
}

(async () => {
  const report = { routes: [], css: cssChecks(), heavy: heavyAssets(), problems: [] };
  const pages = findPages(WWW).filter(p => !ONLY || route(p) === ONLY);
  const port = await freePort();
  const srv = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1', '--directory', WWW], { stdio: 'ignore' });
  const base = `http://127.0.0.1:${port}`;
  const candidates = loadPlaywrightCandidates();
  if (!candidates.length) {
    console.error('[page-audit] Playwright не найден. Установите: npm i -D playwright && npx playwright install chromium');
    console.error('             или укажите путь: PLAYWRIGHT_PATH=/path/to/playwright node .claude/helpers/page-audit.cjs');
    process.exit(2);
  }
  let browser = null, usedPath = '';
  for (const c of candidates) {
    try { browser = await c.m.chromium.launch(); usedPath = c.path; break; } catch (e) { /* несовпадающая версия браузера */ }
  }
  if (!browser) {
    console.error('[page-audit] ни одна копия Playwright не запустилась (нет подходящего chromium).');
    console.error('             Поможет: npx playwright install chromium');
    process.exit(2);
  }
  try {
    await waitFor(base + '/index.html');
    const ctx = await browser.newContext({ deviceScaleFactor: 1, reducedMotion: 'no-preference' });
    const page = await ctx.newPage();
    for (const p of pages) {
      const r = route(p);
      const url = base + r + (r.endsWith('/') ? '' : '');
      const issues = [
        ...(await auditPage(page, url.endsWith('/') ? url : url, 1280)),
        ...(await auditPage(page, url, 400)),
      ];
      report.routes.push({ route: r || '/', issues });
      if (issues.length) report.problems.push({ route: r || '/', issues });
    }
    await browser.close();
  } finally {
    srv.kill();
  }

  if (AS_JSON) { console.log(JSON.stringify(report, null, 2)); }
  else {
    console.log(`[page-audit] страниц: ${report.routes.length}, порог веса: ${WEIGHT_LIMIT / 1024} КБ\n`);
    if (report.css.length) { console.log('CSS:'); report.css.forEach(i => console.log('  • ' + i)); }
    if (report.heavy.length) {
      console.log('\nТяжёлые ассеты:');
      report.heavy.forEach(a => console.log(`  • ${a.file} — ${a.kb} КБ`));
    }
    if (report.problems.length) {
      console.log('\nСтраницы с замечаниями:');
      for (const p of report.problems) {
        console.log(`  ${p.route}`);
        [...new Set(p.issues)].slice(0, 12).forEach(i => console.log('    – ' + i));
        if (p.issues.length > 12) console.log(`    … ещё ${p.issues.length - 12}`);
      }
    }
    const total = report.problems.reduce((a, p) => a + p.issues.length, 0) + report.css.length + report.heavy.length;
    console.log(total ? `\n[page-audit] замечаний: ${total}` : '\n[page-audit] чисто');
  }
  process.exit(report.problems.length || report.css.length || report.heavy.length ? 1 : 0);
})().catch(e => { console.error('[page-audit] сбой:', e.message); process.exit(2); });
