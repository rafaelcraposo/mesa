// Serviço do Telegram da Mesa (Cloudflare Worker)
// Configuração no Cloudflare: segredo BOT_TOKEN, variável PROJECT_ID, KV ligado com o nome KV.
// Depois de publicar, abra uma vez:  https://<seu-worker>/setup
const SITE = 'https://rafaelcraposo.github.io/mesa/';
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization,content-type', 'access-control-allow-methods': 'GET,POST,OPTIONS' };
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', ...CORS } });
const tg = (env, method, body) => fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then(r => r.json());
async function hookSecret(env) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mesa:' + env.BOT_TOKEN)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 40); }
function fsVal(v) { if (!v) return null; if ('stringValue' in v) return v.stringValue; if ('booleanValue' in v) return v.booleanValue; if ('integerValue' in v) return +v.integerValue; if ('doubleValue' in v) return v.doubleValue; if ('mapValue' in v) { const o = {}; for (const k in (v.mapValue.fields || {})) o[k] = fsVal(v.mapValue.fields[k]); return o; } if ('nullValue' in v) return null; return null; }
// Quem está chamando? Lê o próprio cadastro no Firestore usando o token de login da pessoa (as regras do banco valem aqui também).
async function caller(req, env) {
  const tok = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!tok) return null;
  let uid; try { uid = JSON.parse(atob(tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).user_id; } catch { return null; }
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${env.PROJECT_ID}/databases/(default)/documents/users/${uid}`, { headers: { authorization: 'Bearer ' + tok } });
  if (!r.ok) return null;
  const f = (await r.json()).fields || {}; const u = {}; for (const k in f) u[k] = fsVal(f[k]);
  return u.active === false ? null : { uid, ...u };
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    if (url.pathname === '/setup') {
      const r = await tg(env, 'setWebhook', { url: url.origin + '/tg', secret_token: await hookSecret(env), allowed_updates: ['message'] });
      const me = await tg(env, 'getMe', {});
      return json({ webhook: r, bot: me.result && me.result.username });
    }
    if (url.pathname === '/tg' && req.method === 'POST') {
      if (req.headers.get('x-telegram-bot-api-secret-token') !== await hookSecret(env)) return new Response('no', { status: 403 });
      const up = await req.json(); const m = up.message; if (!m) return new Response('ok');
      const chat = m.chat.id;
      const st = (m.text || '').match(/^\/start\s+([a-f0-9]{16,64})$/i);
      if (st) {
        await env.KV.put('pend:' + chat, st[1], { expirationTtl: 1800 });
        await tg(env, 'sendMessage', { chat_id: chat, text: 'Olá! Para ligar seus avisos da Mesa, toque no botão abaixo e compartilhe o seu número.', reply_markup: { keyboard: [[{ text: '📱 Compartilhar meu número', request_contact: true }]], resize_keyboard: true, one_time_keyboard: true } });
      } else if (m.contact) {
        const code = await env.KV.get('pend:' + chat);
        if (code && m.contact.user_id === m.from.id) {
          await env.KV.put('code:' + code, JSON.stringify({ chat, phone: m.contact.phone_number, name: [m.from.first_name, m.from.last_name].filter(Boolean).join(' ') }), { expirationTtl: 1800 });
          await env.KV.delete('pend:' + chat);
          await tg(env, 'sendMessage', { chat_id: chat, text: '✅ Número recebido.', reply_markup: { remove_keyboard: true } });
          await tg(env, 'sendMessage', { chat_id: chat, text: 'Toque no botão para concluir no site da Mesa:', reply_markup: { inline_keyboard: [[{ text: 'Concluir no site da Mesa', url: SITE + '?tg=' + code + '#notif' }]] } });
        } else await tg(env, 'sendMessage', { chat_id: chat, text: 'Compartilhe o seu próprio número, depois de tocar em Conectar Telegram no site.', reply_markup: { remove_keyboard: true } });
      } else if (/^\/start/.test(m.text || '')) {
        await tg(env, 'sendMessage', { chat_id: chat, text: 'Para receber avisos, entre no site da Mesa, vá em Notificações e toque em "Conectar Telegram".' });
      }
      return new Response('ok');
    }
    if (url.pathname === '/claim') {
      const code = url.searchParams.get('code') || ''; if (!/^[a-f0-9]{16,64}$/i.test(code)) return json({ error: 'code' }, 400);
      const v = await env.KV.get('code:' + code); if (!v) return json({ pending: true });
      await env.KV.delete('code:' + code); return json(JSON.parse(v));
    }
    if (url.pathname === '/notify' && req.method === 'POST') {
      const u = await caller(req, env); if (!u || !['admin', 'agent'].includes(u.role)) return json({ error: 'forbidden' }, 403);
      const { items } = await req.json(); let ok = 0, fail = 0;
      for (const it of (items || []).slice(0, 300)) { if (!it.chat || !it.text) continue; const r = await tg(env, 'sendMessage', { chat_id: it.chat, text: String(it.text).slice(0, 3500), disable_web_page_preview: true }); r.ok ? ok++ : fail++; }
      return json({ ok, fail });
    }
    if (url.pathname === '/test' && req.method === 'POST') {
      const u = await caller(req, env); if (!u || !u.tg || !u.tg.chat) return json({ error: 'sem telegram' }, 400);
      const r = await tg(env, 'sendMessage', { chat_id: u.tg.chat, text: '🔔 Teste da Mesa: seus avisos estão funcionando.' });
      return json({ ok: r.ok }, r.ok ? 200 : 500);
    }
    return new Response('Mesa · serviço do Telegram', { headers: CORS });
  }
};
