/**
 * Функциональные тесты приёма заявок: `node tests/contact.test.cjs`.
 *
 * Гоняют обработчик `api/contact.js` напрямую (без Vercel и без реального Telegram):
 * мок Telegram API поднимается на свободном порту, адрес подставляется через
 * TELEGRAM_API_BASE. Секреты не нужны.
 */
'use strict';

const http = require('http');
const assert = require('assert');

let mockPort;
let apiPort;
let apiReceived = [];
let apiStatus = 201;

const apiMock = http.createServer((req, res) => {
  let body = '';
  req.on('data', c => { body += c; });
  req.on('end', () => {
    apiReceived.push({ url: req.url, body: body ? JSON.parse(body) : null, key: req.headers['x-site-key'] });
    res.writeHead(apiStatus, { 'content-type': 'application/json' });
    res.end(JSON.stringify(apiStatus < 300 ? { id: '018f0000-0000-7000-8000-000000000999' } : { code: 'error', message: 'mocked' }));
  });
});
let received = [];
let mockStatus = 200;

const mock = http.createServer((req, res) => {
  let body = '';
  req.on('data', c => { body += c; });
  req.on('end', () => {
    received.push({ url: req.url, body: body ? JSON.parse(body) : null });
    res.writeHead(mockStatus, { 'content-type': 'application/json' });
    res.end(JSON.stringify(mockStatus === 200 ? { ok: true, result: { message_id: 1 } } : { ok: false, description: 'mocked failure' }));
  });
});

const call = async (handler, { method = 'POST', body = {}, origin = 'https://www.smart-square.ru', ip = '10.0.0.1' } = {}) => {
  const req = {
    method,
    headers: { origin, host: 'www.smart-square.ru', 'x-forwarded-for': ip, 'content-type': 'application/json' },
    body: JSON.stringify(body),
    socket: { remoteAddress: ip },
  };
  let out = { statusCode: 200, body: null };
  const res = {
    set statusCode(v) { out.statusCode = v; },
    get statusCode() { return out.statusCode; },
    setHeader() { return res; },
    end(payload) { out.body = payload ? JSON.parse(payload) : null; },
    writeHead(code) { out.statusCode = code; return res; },
  };
  await handler(req, res);
  return out;
};

const valid = { name: 'Иван', phone: '+7 (915) 000-11-22', comment: 'Нужен щит', source: 'Google', agree: true, website: '' };

(async () => {
  await new Promise(r => mock.listen(0, '127.0.0.1', r));
  mockPort = mock.address().port;
  await new Promise(r => apiMock.listen(0, '127.0.0.1', r));
  apiPort = apiMock.address().port;
  process.env.TELEGRAM_API_BASE = `http://127.0.0.1:${mockPort}`;
  process.env.TELEGRAM_BOT_TOKEN = 'test-token';
  process.env.TELEGRAM_CHAT_ID = '42';
  process.env.SITE_KEY = 'test-site-key';

  const { __test } = require('../www/api/contact.js');
  __test.rateHits.clear();
  const handler = require('../www/api/contact.js');

  const cases = [];
  const check = (name, fn) => cases.push({ name, fn });

  check('нормализация телефона', () => {
    assert.strictEqual(__test.normalizePhone('8 (915) 000-11-22'), '79150001122');
    assert.strictEqual(__test.normalizePhone('+7 915 000 11 22'), '79150001122');
    assert.strictEqual(__test.normalizePhone('12345'), null);
  });

  check('успешная заявка уходит в Telegram', async () => {
    received = [];
    const r = await call(handler, { body: valid });
    assert.strictEqual(r.statusCode, 200);
    assert.deepStrictEqual(r.body, { ok: true });
    assert.strictEqual(received.length, 1);
    assert.match(received[0].url, /\/bot.*\/sendMessage$/);
    assert.strictEqual(received[0].body.chat_id, '42');
    assert.match(received[0].body.text, /Иван/);
    assert.match(received[0].body.text, /79150001122/);
    assert.match(received[0].body.text, /Источник: Google/);
  });

  check('honeypot: ответ как успех, отправки нет', async () => {
    received = [];
    const r = await call(handler, { body: { ...valid, website: 'spam.example' }, ip: '10.0.0.2' });
    assert.strictEqual(r.statusCode, 200);
    assert.deepStrictEqual(r.body, { ok: true });
    assert.strictEqual(received.length, 0);
  });

  check('некорректный телефон — 400', async () => {
    const r = await call(handler, { body: { ...valid, phone: '123' }, ip: '10.0.0.3' });
    assert.strictEqual(r.statusCode, 400);
    assert.match(r.body.error, /телефон/i);
  });

  check('без согласия — 400', async () => {
    const r = await call(handler, { body: { ...valid, agree: false }, ip: '10.0.0.4' });
    assert.strictEqual(r.statusCode, 400);
    assert.match(r.body.error, /согласи/i);
  });

  check('чужой Origin — 403', async () => {
    const r = await call(handler, { body: valid, origin: 'https://evil.example', ip: '10.0.0.5' });
    assert.strictEqual(r.statusCode, 403);
  });

  check('не POST — 405', async () => {
    const r = await call(handler, { method: 'GET', ip: '10.0.0.6' });
    assert.strictEqual(r.statusCode, 405);
  });

  check('rate-limit: 6-й запрос с одного IP — 429', async () => {
    __test.rateHits.clear();
    for (let i = 0; i < 5; i++) await call(handler, { body: valid, ip: '10.9.9.9' });
    const r = await call(handler, { body: valid, ip: '10.9.9.9' });
    assert.strictEqual(r.statusCode, 429);
  });

  check('сбой Telegram — 502 и понятный текст', async () => {
    mockStatus = 500;
    __test.rateHits.clear();
    const r = await call(handler, { body: valid, ip: '10.0.0.7' });
    mockStatus = 200;
    assert.strictEqual(r.statusCode, 502);
    assert.match(r.body.error, /Позвоните/);
  });

  check('нет переменных окружения — 500', async () => {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    delete process.env.TELEGRAM_BOT_TOKEN;
    __test.rateHits.clear();
    const r = await call(handler, { body: valid, ip: '10.0.0.8' });
    process.env.TELEGRAM_BOT_TOKEN = token;
    assert.strictEqual(r.statusCode, 500);
    assert.match(r.body.error, /не настроена доставка/);
  });

  check('заявка уходит в API контура, Telegram не трогаем', async () => {
    process.env.SSQ_API_URL = `http://127.0.0.1:${apiPort}`;
    apiReceived = [];
    received = [];
    apiStatus = 201;
    __test.rateHits.clear();
    const r = await call(handler, { body: valid, ip: '10.1.0.1' });
    delete process.env.SSQ_API_URL;
    assert.strictEqual(r.statusCode, 200);
    assert.strictEqual(apiReceived.length, 1);
    assert.match(apiReceived[0].url, /\/v1\/leads$/);
    assert.strictEqual(apiReceived[0].key, 'test-site-key');
    assert.strictEqual(apiReceived[0].body.consent, true);
    assert.strictEqual(apiReceived[0].body.phone, '+79150001122');
    assert.strictEqual(received.length, 0);
  });

  check('API недоступен — заявка уходит в Telegram', async () => {
    process.env.SSQ_API_URL = `http://127.0.0.1:${apiPort}`;
    apiStatus = 503;
    received = [];
    apiReceived = [];
    __test.rateHits.clear();
    const r = await call(handler, { body: valid, ip: '10.1.0.2' });
    delete process.env.SSQ_API_URL;
    apiStatus = 201;
    assert.strictEqual(r.statusCode, 200);
    assert.strictEqual(apiReceived.length, 1);
    assert.strictEqual(received.length, 1);
  });

  check('оба канала упали — 502', async () => {
    process.env.SSQ_API_URL = `http://127.0.0.1:${apiPort}`;
    apiStatus = 503;
    mockStatus = 500;
    __test.rateHits.clear();
    const r = await call(handler, { body: valid, ip: '10.1.0.3' });
    delete process.env.SSQ_API_URL;
    apiStatus = 201;
    mockStatus = 200;
    assert.strictEqual(r.statusCode, 502);
    assert.match(r.body.error, /Позвоните/);
  });

  let failed = 0;
  for (const c of cases) {
    try { await c.fn(); console.log('ok   ' + c.name); }
    catch (e) { failed++; console.log('FAIL ' + c.name + ' — ' + e.message); }
  }
  mock.close();
  apiMock.close();
  console.log(`\ncontact: ${cases.length - failed}/${cases.length} ok`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error('сбой теста:', e); process.exit(2); });
