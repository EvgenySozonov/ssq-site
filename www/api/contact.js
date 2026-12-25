/**
 * POST /api/contact — приём заявок с сайта и доставка в Telegram.
 *
 * Контур: статика `www/` на Vercel, эта функция — единственный рантайм
 * (ADR-013 отменяет «внешний сервис форм»; причина — требование доставки
 * уведомлений в Telegram, которое ни один форм-сервис не даёт без реле).
 *
 * Контракт с клиентом (`www/contacts/index.html`):
 *   запрос  → JSON { name, phone, comment, source, agree, website }
 *   ответ   → 200 { ok: true }            заявка принята (или бот в honeypot)
 *             400 { ok: false, error }     ошибка валидации
 *             403 { ok: false, error }     чужой Origin
 *             405 { ok: false, error }     не POST
 *             429 { ok: false, error }     слишком часто с одного IP
 *             502 { ok: false, error }     Telegram не принял заявку
 *             500 { ok: false, error }     не настроены переменные окружения
 *
 * Доставка: основной канал — контур (POST /v1/leads), резервный — Telegram.
 * Если SSQ_API_URL не задан, работает только Telegram (поведение ADR-013).
 *
 * Переменные окружения (Vercel → Settings → Environment Variables):
 *   SSQ_API_URL        — база API контура, например https://api.smart-square.ru
 *   SITE_KEY           — общий секрет сайта (заголовок X-Site-Key)
 *   TELEGRAM_BOT_TOKEN — токен бота (резервный канал)
 *   TELEGRAM_CHAT_ID   — чат/канал получателя
 *   TELEGRAM_API_BASE  — необязательно, только для тестов (мок API)
 */

const MAX = { name: 80, phone: 32, comment: 2000, source: 60 };
const ALLOWED_SOURCES = ['Google', 'Яндекс', 'Соцсети', 'Рекомендация', 'Другое'];
const ALLOWED_ORIGINS = [
  'https://www.smart-square.ru',
  'https://smart-square.ru',
];
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };
const rateHits = new Map(); // best-effort: живёт в пределах инстанса

// Node-рантайм Vercel: ответ пишется в res, возврат значения ничего не значит
function reply(res, status, body) {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(body));
}

function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  const phone = digits.length === 11 && digits[0] === '8' ? '7' + digits.slice(1) : digits;
  return /^7\d{10}$/.test(phone) ? phone : null;
}

const escapeHtml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function originAllowed(origin, host) {
  if (!origin) return true; // curl/серверные клиенты: Origin не приходит
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  // preview-деплои Vercel: <project>-<hash>.vercel.app
  if (host && /^https:\/\/[a-z0-9-]+\.vercel\.app$/.test(origin) && origin.includes(host.split('.')[0])) return true;
  return false;
}

function rateLimited(ip) {
  const now = Date.now();
  const hits = (rateHits.get(ip) || []).filter(t => now - t < RATE_LIMIT.windowMs);
  if (hits.length >= RATE_LIMIT.max) { rateHits.set(ip, hits); return true; }
  hits.push(now);
  rateHits.set(ip, hits);
  if (rateHits.size > 5000) rateHits.clear();
  return false;
}

function buildMessage({ name, phone, comment, source }) {
  const lines = [
    '<b>Новая заявка с сайта</b>',
    `Имя: ${escapeHtml(name)}`,
    `Телефон: <a href="tel:+${phone}">${escapeHtml(phone)}</a>`,
  ];
  if (comment) lines.push(`Комментарий: ${escapeHtml(comment)}`);
  if (source) lines.push(`Источник: ${escapeHtml(source)}`);
  lines.push(`Страница: ${escapeHtml('smart-square.ru')}`);
  return lines.join('\n');
}

async function sendToApi({ name, phone, comment, source }) {
  const base = process.env.SSQ_API_URL;
  if (!base) return { ok: false, skipped: true, status: 0 };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const res = await fetch(`${base.replace(/\/$/, '')}/v1/leads`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-site-key': process.env.SITE_KEY || '' },
      body: JSON.stringify({
        name,
        phone: `+${phone}`,
        message: comment,
        source: source || 'site',
        consent: true,
        honeypot: '',
      }),
      signal: ctrl.signal,
    });
    if (res.ok) return { ok: true };
    console.error('[contact] API контура отклонил заявку', { status: res.status });
    return { ok: false, status: res.status };
  } catch (e) {
    console.error('[contact] API контура недоступен:', e && e.message);
    return { ok: false, status: 0 };
  } finally {
    clearTimeout(timer);
  }
}

async function sendToTelegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return { ok: false, status: 500, error: 'Форма временно недоступна — не настроена доставка' };
  const base = process.env.TELEGRAM_API_BASE || 'https://api.telegram.org';
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(`${base}/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data || data.ok !== true) {
      // подробности — только в лог Vercel: клиенту они не нужны, токен в лог не попадает
      console.error('[contact] Telegram отклонил отправку', {
        status: res.status,
        description: data && data.description,
        chat_id_masked: chatId.slice(0, 3) + '…(' + chatId.length + ' симв.)',
      });
      return { ok: false, status: 502, error: 'Не удалось доставить заявку. Позвоните нам' };
    }
    return { ok: true };
  } catch (e) {
    console.error('[contact] Telegram недоступен:', e && e.message);
    return { ok: false, status: 502, error: 'Не удалось доставить заявку. Позвоните нам' };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return reply(res, 405, { ok: false, error: 'Метод не поддерживается' });

  const origin = req.headers.origin || '';
  if (!originAllowed(origin, req.headers.host || '')) return reply(res, 403, { ok: false, error: 'Запрос отклонён' });

  let payload;
  try {
    payload = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    return reply(res, 400, { ok: false, error: 'Некорректный запрос' });
  }

  const website = String(payload.website || '').trim();
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';

  // honeypot: боту отвечаем как при успехе, заявку не отправляем
  if (website) return reply(res, 200, { ok: true });

  if (rateLimited(ip)) return reply(res, 429, { ok: false, error: 'Слишком много заявок подряд. Позвоните нам' });

  const name = String(payload.name || '').trim();
  const phone = normalizePhone(payload.phone);
  const comment = String(payload.comment || '').trim().slice(0, MAX.comment);
  const source = String(payload.source || '').trim();

  if (name.length < 2 || name.length > MAX.name) return reply(res, 400, { ok: false, error: 'Заполните имя' });
  if (!phone) return reply(res, 400, { ok: false, error: 'Некорректный номер телефона' });
  if (payload.agree !== true) return reply(res, 400, { ok: false, error: 'Без согласия на обработку персональных данных заявку принять нельзя' });
  if (source && (!ALLOWED_SOURCES.includes(source) || source.length > MAX.source)) {
    return reply(res, 400, { ok: false, error: 'Некорректный источник' });
  }

  const viaApi = await sendToApi({ name, phone, comment, source });
  if (viaApi.ok) return reply(res, 200, { ok: true });

  const viaTelegram = await sendToTelegram(buildMessage({ name, phone, comment, source }));
  if (viaTelegram.ok) {
    if (!viaApi.skipped) console.error('[contact] заявка доставлена резервным каналом (Telegram)');
    return reply(res, 200, { ok: true });
  }
  return reply(res, viaTelegram.status, { ok: false, error: viaTelegram.error });
};

module.exports.__test = { normalizePhone, originAllowed, rateLimited, buildMessage, sendToApi, rateHits };
