#!/usr/bin/env node
/**
 * Диагностика доставки заявок в Telegram: `node tools/telegram-check.cjs`.
 *
 * Ничего не меняет и никуда не пишет. Спрашивает Bot API:
 *   getMe      — какой бот соответствует токену;
 *   getUpdates — какие чаты реально писали этому боту (там же настоящий chat_id);
 *   getChat    — виден ли боту чат из TELEGRAM_CHAT_ID и что он о нём отвечает.
 *
 * Токен берётся только из окружения и никогда не печатается:
 *   TELEGRAM_BOT_TOKEN='…' node tools/telegram-check.cjs
 *   TELEGRAM_BOT_TOKEN='…' TELEGRAM_CHAT_ID='-100…' node tools/telegram-check.cjs
 */
'use strict';

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;
const base = process.env.TELEGRAM_API_BASE || 'https://api.telegram.org';

const mask = v => (v ? String(v).slice(0, 3) + '…(' + String(v).length + ' симв.)' : 'не задан');

async function call(method, params) {
  const url = `${base}/bot${token}/${method}` + (params ? '?' + new URLSearchParams(params) : '');
  const res = await fetch(url);
  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

(async () => {
  if (!token) {
    console.error('Задайте токен: TELEGRAM_BOT_TOKEN=\'…\' node tools/telegram-check.cjs');
    process.exit(2);
  }

  console.log('── getMe');
  const me = await call('getMe');
  if (!me.data || me.data.ok !== true) {
    console.log('  ошибка:', me.status, me.data && me.data.description);
    console.log('  вывод: токен нерабочий — перевыпустите у @BotFather и замените TELEGRAM_BOT_TOKEN');
    process.exit(1);
  }
  const bot = me.data.result;
  console.log(`  бот: @${bot.username} (id ${bot.id})`);
  console.log(`  вывод: открывайте в Telegram именно @${bot.username} — не другого бота`);

  console.log('\n── getUpdates (кто писал этому боту)');
  const upd = await call('getUpdates');
  const chats = [];
  for (const u of (upd.data && upd.data.result) || []) {
    const chat = (u.message && u.message.chat) || (u.my_chat_member && u.my_chat_member.chat);
    if (chat && !chats.some(c => c.id === chat.id)) chats.push({ id: chat.id, type: chat.type, title: chat.title || chat.username || chat.first_name });
  }
  if (!chats.length) {
    console.log('  пусто: этому боту никто не писал');
    console.log('  вывод: отправьте @' + bot.username + ' команду /start и повторите скрипт');
  } else {
    for (const c of chats) console.log(`  ${c.id}  (${c.type})  ${c.title || ''}`);
    console.log('  вывод: chat_id для личного чата — ваш id; для группы/канала — отрицательный');
  }

  console.log('\n── TELEGRAM_CHAT_ID в функции');
  console.log(`  сейчас: ${mask(chatId)}`);
  if (!chatId) {
    console.log('  вывод: переменная не задана');
  } else {
    const ch = await call('getChat', { chat_id: chatId });
    if (ch.data && ch.data.ok === true) {
      console.log(`  getChat: ok — ${ch.data.result.type}, ${ch.data.result.title || ch.data.result.username || ch.data.result.first_name || ''}`);
      console.log('  вывод: чат боту виден; если доставка всё равно падает, смотрите ответ sendMessage в логе функции');
    } else {
      console.log('  getChat:', ch.status, ch.data && ch.data.description);
      console.log('  вывод: этот id боту недоступен — поставьте id из getUpdates выше и сделайте Redeploy');
    }
  }

  const match = chats.some(c => String(c.id) === String(chatId));
  console.log('\n── итог');
  console.log(`  id из TELEGRAM_CHAT_ID ${match ? 'совпадает с чатом, который писал боту' : 'НЕ совпадает ни с одним чатом из getUpdates'}`);
  process.exit(match ? 0 : 1);
})().catch(e => { console.error('сбой:', e.message); process.exit(2); });
