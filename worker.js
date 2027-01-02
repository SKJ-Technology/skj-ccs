const SALT = 'skj-ccs-v1-salt';
const ITER = 150000;
const TTL = 172800; // 2 dni
// hash = sha256(pbkdf2-sha256(hasło, SALT, 150000))
// konta w KV (user:<login>, number:<numer>); wiadomości, licznik dnia, seen i nazwy w D1 (env.DB)
const USERS_SEED = [
  { username: 'Test1', number: '-TS.01', hash: '9c48055a3d96d66a6df8586705d5b60b850d3aa09f3977f22effdfaf2e2aeb73' },
  { username: 'Test2', number: '-TS.02', hash: 'faedc8f12eeb76b32afd76c933e0a8120d9ffdb8b5552c6557429672ec8f16a1' },
];
const ICON192 = 'iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAAAB00lEQVR42u3dwa2CUBCGUa+hA+uzADe0YwFsaM4WiB2YiZlMBu45BfgM78tl8QcZ637c4F93lwABISAEhIBAQAgIASEgEBACQkAICASEgBAQAgIBISAEhIAQEAgIASEgBAQCQkAICAGBgBAQAkJAICByLN2+0PZ6TPvPeL4/TiDcwkBACAgBISAQEAJCQAgIBESeUfm+sJl3rizd9jInEAJCQAgIAYGAEBACQkAgIAREY2lbWOXOdcbnp656fZxACAgBISAEBAJCQAgIAYGAEBCNLS5Bjcg+FdnLPBeGWxgICAEhIASEgEBACAgBISAIs4U14n1huIWBgBAQAkJAICAEhIAQEAgIASEgBAQCQkAICAEhIBAQAkJACAgEhIAQEAICASEgBISAQEAICAEhICbmNxIb8b4w3MJAQAgIASEgEBACQkAICAREKltYkcjOlfU5lXuZEwgBISAEhIBAQAgIASEgEBACorGx7kfZH8vag2bmuTDcwkBACAgBISAEBAJCQAgIAUFY6RYWMfNe1m3ncgIhIASEgEBACAgBISAQEAJCQJxcuy0MJxACAgEhIASEgEBACAgBISAQEAJCQAgIAYGAEBACQkAgIASEgBAQ/PQFSx8t3hj4mBwAAAAASUVORK5CYII=';
const ICON512 = 'iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAIAAAB7GkOtAAAGIklEQVR42u3X3QnDIBiG0VrcwPkcwBvXcQBvXM4VpBM0BEpofs4ZIKRvAw9fqGO9AHietwkABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAAAQDgiaIJ/quXZAROK7dpBBcAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAACYAIAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAOItQx7LChl6SEeAguU0juAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAGCvUMe69A/oJfkXN+Q2jXBjvn/fvwsAAAEAQAAAEAAABAAAAQAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQAQABMACAAADxJNANeV2zz0+b2kS78/LgAABAAAAQAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAEAAABAEAAABAAAG4lmgD4JrdpBBcAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAACYAIAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABABAAAAQAAAEAAABAOBeogmAb3pJhz4/t2lkFwAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAOwVTQDX1Uvy/htymz4SFwAAAgCAAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAIgAkABAAAAQBAAAAQAADuI9SxrLChl2QEOEhu0wguAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAA2CvUsazwR70kI3BauU0juAAAEAAABAAAAQBAAAAQAAAEAAABAEAAABAAAAQAAAEAQAAAEAAABAAAAQBAAAAQAAAEAAABABAAEwAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgDAWYQ6lhUAXAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAIAAACAAAAgCAAAAgAAAIAAACAIAAACAAAAgAAAIAgAAAIAAACAAAAgCAAAAgAAD87gOIsDBetnVZ9QAAAABJRU5ErkJggg==';
const MANIFEST = {
  name: 'SKJ CCS',
  short_name: 'CCS',
  description: 'Cheap Communication Service',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: '#0b0b0f',
  theme_color: '#0b0b0f',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  ],
};
const SITEMAP_XML = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://ccs.skj-tech.online/</loc>\n    <lastmod>2026-12-31</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n';
const ROBOTS_TXT = 'User-agent: *\nAllow: /\n\nSitemap: https://ccs.skj-tech.online/sitemap.xml\n';
const SW_JS = `const CACHE = 'skj-ccs-v4';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.pathname === '/manifest.webmanifest' || u.pathname.startsWith('/icon-')) {
    e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((k) => k.put(e.request, c)).catch(() => {}); return r; }).catch(() => caches.match(e.request)));
  }
});
async function lastNotifiedTs() {
  try { const c = await caches.open('skj-ccs-meta'); const r = await c.match('/last-notified'); if (!r) return 0; return parseInt(await r.text(), 10) || 0; } catch (e) { return 0; }
}
async function setNotifiedTs(ts) {
  try { const c = await caches.open('skj-ccs-meta'); await c.put('/last-notified', new Response(String(ts))); } catch (e) {}
}
async function myNumber() {
  try { const c = await caches.open('skj-ccs-meta'); const r = await c.match('/me-number'); if (!r) return null; return (await r.text()).trim() || null; } catch (e) { return null; }
}
self.addEventListener('push', (e) => {
  e.waitUntil((async () => {
    let data = null;
    try { data = e.data ? e.data.json() : null; } catch (err) { data = null; }
    if (data && (data.body || data.title)) {
      if (data.from) { const me = await myNumber(); if (me && data.from === me) return; }
      const title = data.title || 'SKJ CCS';
      const body = (data.from ? data.from + ': ' : '') + (data.body || 'Nowa wiadomość');
      await self.registration.showNotification(title, { body, icon: '/icon-192.png', badge: '/icon-192.png', tag: 'skj-ccs-msg', data: { url: data.url || '/chat' } });
      return;
    }
    try {
      const r = await fetch('/api/state', { credentials: 'include' });
      if (!r.ok) return;
      const st = await r.json();
      if (!st || !st.user) return;
      const last = await lastNotifiedTs();
      let best = null;
      for (const m of (st.messages || [])) {
        if (!m || m.from === st.user.number) continue;
        if ((m.ts || 0) > last && (!best || m.ts > best.ts)) best = m;
      }
      if (!best) return;
      await setNotifiedTs(best.ts);
      await self.registration.showNotification('SKJ CCS', { body: best.from + ': ' + String(best.text || '').slice(0, 120), icon: '/icon-192.png', badge: '/icon-192.png', tag: 'skj-ccs-msg', data: { url: '/chat' } });
    } catch (err) {}
  })());
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || '/chat';
  e.waitUntil((async () => {
    const list = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if (c.url.indexOf('/chat') !== -1 && 'focus' in c) { try { await c.focus(); return; } catch (err) {} }
    }
    for (const c of list) {
      if ('focus' in c) { try { await c.focus(); return; } catch (err) {} }
    }
    if (clients.openWindow) await clients.openWindow(target);
  })());
});
`;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
}
function hex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function sha256Hex(text) {
  const bits = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return hex(bits);
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
function getCookie(req, name) {
  const c = req.headers.get('cookie') || '';
  for (const part of c.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return null;
}
async function ensureSeeded(env) {
  if (await env.CCS.get('seed:v1')) return;
  for (const u of USERS_SEED) {
    const uk = 'user:' + u.username.toLowerCase();
    if (!(await env.CCS.get(uk))) await env.CCS.put(uk, JSON.stringify({ username: u.username, number: u.number, hash: u.hash, role: u.username.toLowerCase() === 'test1' ? 'owner' : 'user' }));
    if (!(await env.CCS.get('number:' + u.number))) await env.CCS.put('number:' + u.number, u.username);
  }
  await env.CCS.put('seed:v1', '1');
  await env.CCS.put('users:index', JSON.stringify(USERS_SEED.map((u) => u.username.toLowerCase())));
}
async function vaultKeyFrom(seed) {
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(seed));
  return crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}
async function vaultKey(env) {
  if (!env.VAULT_KEY) throw new Error('Brak sekretu VAULT_KEY');
  return vaultKeyFrom(env.VAULT_KEY);
}
function b64enc(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}
function b64dec(str) {
  const bin = atob(str);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
async function encryptPw(env, pw) {
  const key = await vaultKey(env);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(pw)));
  const all = new Uint8Array(12 + ct.length);
  all.set(iv, 0); all.set(ct, 12);
  return 'enc:' + b64enc(all);
}
async function decryptPw(env, stored) {
  if (!stored) return null;
  if (!String(stored).startsWith('enc:')) return stored;
  try {
    const all = b64dec(String(stored).slice(4));
    const key = await vaultKey(env);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: all.slice(0, 12) }, key, all.slice(12));
    return new TextDecoder().decode(pt);
  } catch { return null; }
}
async function ensureTestVault(env) {
  if (await env.CCS.get('seed:v2')) return;
  for (const login of ['test1', 'test2']) {
    if (!(await env.CCS.get('vault:' + login))) await env.CCS.put('vault:' + login, await encryptPw(env, '1tseT'));
  }
  await env.CCS.put('seed:v2', '1');
}
let dbReady = false;
async function ensureDb(env) {
  if (dbReady) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS messages(id TEXT PRIMARY KEY, from_num TEXT, to_num TEXT, text TEXT, ts INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS seen(number TEXT PRIMARY KEY, app INTEGER, read_json TEXT)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS names(number TEXT PRIMARY KEY, username TEXT)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS mig(flag TEXT PRIMARY KEY)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_messages_from ON messages(from_num, ts)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS idx_messages_to ON messages(to_num, ts)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS push(number TEXT PRIMARY KEY, subs TEXT)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS kv_secret(k TEXT PRIMARY KEY, v TEXT)'),
  ]);
  dbReady = true;
}
async function readBox(env, number) {
  const r = await env.DB.prepare('SELECT id, from_num, to_num, text, ts FROM messages WHERE from_num = ? OR to_num = ? ORDER BY ts DESC LIMIT 500').bind(number, number).all();
  return (r.results || []).slice().reverse().map((m) => ({ id: m.id, from: m.from_num, to: m.to_num, text: m.text, ts: m.ts }));
}
async function putBox(env, number, arr) {
  const list = (arr || []).filter((m) => m && m.id);
  for (let i = 0; i < list.length; i += 40) {
    const batch = list.slice(i, i + 40).map((m) => env.DB.prepare('INSERT OR IGNORE INTO messages(id, from_num, to_num, text, ts) VALUES (?, ?, ?, ?, ?)').bind(String(m.id), String(m.from || ''), String(m.to || ''), String(m.text || ''), Number(m.ts) || 0));
    await env.DB.batch(batch);
  }
}
async function addToBox(env, number, msg) {
  await env.DB.prepare('INSERT OR IGNORE INTO messages(id, from_num, to_num, text, ts) VALUES (?, ?, ?, ?, ?)').bind(String(msg.id), String(msg.from || ''), String(msg.to || ''), String(msg.text || ''), Number(msg.ts) || 0).run();
}
async function migDone(env, number) {
  const row = await env.DB.prepare('SELECT flag FROM mig WHERE flag = ?').bind('kv:' + number).first();
  return !!row;
}
async function migrateBox(env, number) {
  if (!(await migDone(env, number))) {
    const rawBox = await env.CCS.get('box:' + number);
    const rawMig = await env.CCS.get('mig:' + number);
    if (rawBox) {
      try {
        const arr = JSON.parse(rawBox);
        if (Array.isArray(arr) && arr.length) await putBox(env, number, arr);
      } catch {}
    }
    if (rawMig) { /* stary znacznik migracji zostawiony w KV, dane już przeniesione */ }
    await env.DB.prepare('INSERT OR IGNORE INTO mig(flag) VALUES (?)').bind('kv:' + number).run();
  }
  return await readBox(env, number);
}
async function getIndex(env) {
  const raw = await env.CCS.get('users:index');
  if (raw) { try { return JSON.parse(raw); } catch {} }
  try {
    const lu = await env.CCS.list({ prefix: 'user:' });
    if (lu.keys) {
      const names = lu.keys.map((k) => k.name.slice('user:'.length));
      await env.CCS.put('users:index', JSON.stringify(names));
      return names;
    }
  } catch (e) {}
  return USERS_SEED.map((u) => u.username.toLowerCase());
}
async function setIndex(env, names) {
  await env.CCS.put('users:index', JSON.stringify(names));
}
async function readSeen(env, number) {
  const row = await env.DB.prepare('SELECT app, read_json FROM seen WHERE number = ?').bind(number).first();
  if (!row) return { app: 0, read: {} };
  let read = {};
  try { read = JSON.parse(row.read_json || '{}') || {}; } catch { read = {}; }
  return { app: row.app || 0, read };
}
async function saveSeen(env, number, rec) {
  await env.DB.prepare('INSERT INTO seen(number, app, read_json) VALUES (?, ?, ?) ON CONFLICT(number) DO UPDATE SET app = excluded.app, read_json = excluded.read_json').bind(number, rec.app || 0, JSON.stringify(rec.read || {})).run();
}
async function getNameMap(env) {
  const r = await env.DB.prepare('SELECT number, username FROM names').all();
  const map = {};
  for (const row of (r.results || [])) map[row.number] = row.username;
  const have = new Set(Object.values(map).map((v) => String(v).toLowerCase()));
  const names = await getIndex(env);
  const missing = [];
  for (const n of names) {
    if (have.has(String(n).toLowerCase())) continue;
    const u = await getUserByLogin(env, n);
    if (u && map[u.number] === undefined) { map[u.number] = u.username; missing.push([u.number, u.username]); have.add(String(u.username).toLowerCase()); }
  }
  for (let i = 0; i < missing.length; i += 40) {
    await env.DB.batch(missing.slice(i, i + 40).map(([num, uname]) => env.DB.prepare('INSERT INTO names(number, username) VALUES (?, ?) ON CONFLICT(number) DO UPDATE SET username = excluded.username').bind(num, uname)));
  }
  return map;
}
async function setName(env, number, username) {
  await env.DB.prepare('INSERT INTO names(number, username) VALUES (?, ?) ON CONFLICT(number) DO UPDATE SET username = excluded.username').bind(number, username).run();
}
async function readResetMap(env) {
  const raw = await env.CCS.get('resetreqs');
  if (!raw) return {};
  try { const o = JSON.parse(raw) || {}; const now = Date.now(); for (const k of Object.keys(o)) if (!o[k] || o[k].exp < now) delete o[k]; return o; } catch { return {}; }
}
async function putResetMap(env, map) {
  await env.CCS.put('resetreqs', JSON.stringify(map));
}
function roleOf(u) {
  if (!u) return 'user';
  return u.role || (u.username.toLowerCase() === 'test1' ? 'owner' : 'user');
}
async function getUserByLogin(env, login) {
  const raw = await env.CCS.get('user:' + String(login || '').toLowerCase());
  if (!raw) return null;
  try { const u = JSON.parse(raw); u.role = roleOf(u); return u; } catch { return null; }
}
async function getUserByNumber(env, number) {
  const login = await env.CCS.get('number:' + number);
  if (!login) return null;
  return getUserByLogin(env, login);
}
async function hashFor(env, account) {
  const saved = await env.CCS.get('pass:' + account.username.toLowerCase());
  return saved || account.hash;
}
async function currentUser(req, env) {
  const sid = getCookie(req, 'ccs_sid');
  if (!sid) return null;
  const raw = await env.CCS.get('session:' + sid);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}
function b64u(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64uDec(str) {
  const pad = '='.repeat((4 - (String(str).length % 4)) % 4);
  const bin = atob(String(str).replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function catBytes(...arrs) {
  let len = 0;
  for (const a of arrs) len += a.length;
  const out = new Uint8Array(len);
  let off = 0;
  for (const a of arrs) { out.set(a, off); off += a.length; }
  return out;
}
async function hkdfExtract(salt, ikm) {
  const key = await crypto.subtle.importKey('raw', salt, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, ikm));
}
async function hkdfExpand(prk, info, len) {
  const key = await crypto.subtle.importKey('raw', prk, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const t = new Uint8Array(await crypto.subtle.sign('HMAC', key, catBytes(info, new Uint8Array([1]))));
  return t.slice(0, len);
}
async function getVapid(env) {
  const readStored = async () => {
    const pubRow = await env.DB.prepare('SELECT v FROM kv_secret WHERE k = ?').bind('vapid:pub').first();
    const jwkRow = await env.DB.prepare('SELECT v FROM kv_secret WHERE k = ?').bind('vapid:jwk').first();
    if (pubRow && jwkRow) { try { return { pub: pubRow.v, jwk: JSON.parse(jwkRow.v) }; } catch {} }
    return null;
  };
  const stored = await readStored();
  if (stored) return stored;
  const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const jwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
  const pub = b64u(catBytes(new Uint8Array([4]), b64uDec(jwk.x), b64uDec(jwk.y)));
  await env.DB.batch([
    env.DB.prepare('INSERT OR IGNORE INTO kv_secret(k, v) VALUES (?, ?)').bind('vapid:pub', pub),
    env.DB.prepare('INSERT OR IGNORE INTO kv_secret(k, v) VALUES (?, ?)').bind('vapid:jwk', JSON.stringify(jwk)),
  ]);
  const again = await readStored();
  return again || { pub, jwk };
}
async function vapidJwt(endpoint, vapid) {
  const enc = new TextEncoder();
  const b64 = (o) => b64u(enc.encode(JSON.stringify(o)));
  const now = Math.floor(Date.now() / 1000);
  const header = b64({ typ: 'JWT', alg: 'ES256' });
  const payload = b64({ aud: new URL(endpoint).origin, exp: now + 43200, sub: 'mailto:skj-tech@hotmail.com' });
  const input = header + '.' + payload;
  const key = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: vapid.jwk.x, y: vapid.jwk.y, d: vapid.jwk.d, ext: true, key_ops: ['sign'] }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(input));
  return input + '.' + b64u(new Uint8Array(sig));
}
async function encryptPush(sub, plaintext) {
  const uaPub = b64uDec(sub.keys.p256dh);
  const authSecret = b64uDec(sub.keys.auth);
  const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const asPair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPubRaw = new Uint8Array(await crypto.subtle.exportKey('raw', asPair.publicKey));
  const ecdhSecret = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, asPair.privateKey, 256));
  const enc = new TextEncoder();
  const keyInfo = catBytes(enc.encode('WebPush: info\0'), uaPub, asPubRaw);
  const ikm = await hkdfExpand(await hkdfExtract(authSecret, ecdhSecret), keyInfo, 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hkdfExtract(salt, ikm);
  const cek = await hkdfExpand(prk, enc.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdfExpand(prk, enc.encode('Content-Encoding: nonce\0'), 12);
  const aesKey = await crypto.subtle.importKey('raw', cek, { name: 'AES-GCM' }, false, ['encrypt']);
  const body = new Uint8Array(plaintext.length + 1);
  body.set(plaintext, 0);
  body[plaintext.length] = 2;
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce, tagLength: 128 }, aesKey, body));
  const hdr = new Uint8Array(16 + 4 + 1 + 65);
  hdr.set(salt, 0);
  hdr.set(new Uint8Array([0, 0, 16, 0]), 16);
  hdr[20] = 65;
  hdr.set(asPubRaw, 21);
  return catBytes(hdr, ct);
}
async function sendPushTo(env, number, fromNum, text) {
  let row = null;
  try { row = await env.DB.prepare('SELECT subs FROM push WHERE number = ?').bind(number).first(); } catch (e) { return; }
  if (!row || !row.subs) return;
  let subs = [];
  try { subs = JSON.parse(row.subs) || []; } catch (e) { return; }
  if (!Array.isArray(subs) || !subs.length) return;
  const vapid = await getVapid(env);
  const payload = new TextEncoder().encode(JSON.stringify({ title: 'SKJ CCS', body: String(text || '').slice(0, 120), from: fromNum, url: '/chat' }));
  const dead = [];
  await Promise.all(subs.map(async (s) => {
    try {
      if (!s || !s.endpoint || !s.keys || !s.keys.p256dh || !s.keys.auth) return;
      const jwt = await vapidJwt(s.endpoint, vapid);
      const body = await encryptPush(s, payload);
      const res = await Promise.race([
        fetch(s.endpoint, {
          method: 'POST',
          headers: {
            'Authorization': 'vapid t=' + jwt + ', k=' + vapid.pub,
            'Content-Encoding': 'aes128gcm',
            'Content-Type': 'application/octet-stream',
            'TTL': '3600',
            'Urgency': 'normal',
          },
          body,
        }),
        new Promise((r) => setTimeout(() => r({ status: 0 }), 4000)),
      ]);
      if (res && (res.status === 404 || res.status === 410)) dead.push(s.endpoint);
    } catch (e) {}
  }));
  if (dead.length) {
    const left = subs.filter((s) => !s || !dead.includes(s.endpoint));
    try {
      await env.DB.prepare('INSERT INTO push(number, subs) VALUES (?, ?) ON CONFLICT(number) DO UPDATE SET subs = excluded.subs').bind(number, JSON.stringify(left)).run();
    } catch (e) {}
  }
}
function png(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes, { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' } });
}
function redirect(loc) {
  return new Response(null, { status: 302, headers: { Location: loc, 'cache-control': 'no-store' } });
}
function html(body) {
  return new Response(body, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'content-security-policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; frame-ancestors 'none'" } });
}

const CSS = `*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;background:#0b0b0f;color:#e9e9f0;font:16px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
button,input,textarea{font:inherit}
button{cursor:pointer}
.hidden{display:none!important}
main{display:flex;flex-direction:column;height:100%}
#login{display:flex;flex-direction:column;align-items:center;height:auto;min-height:100dvh;padding:12vh 20px calc(24px + env(safe-area-inset-bottom));background:#0b0b0f;color:#fff;overflow-y:auto}
html.theme-light body{background:#fff;color:#111}
#login .ltitle{font-size:clamp(46px,15vw,60px);font-weight:800;color:#fff;margin:0 0 24px;text-align:center;line-height:1.05;letter-spacing:-.5px}
#login form{width:100%;flex:1;display:flex;flex-direction:column;align-items:center;min-height:0}
#login input{width:min(66%,260px);padding:8px 4px;border:0;border-bottom:2px solid #3BBF5C;border-radius:0;background:transparent;color:#fff;outline:none;font-size:17px;text-align:center}
#login input::placeholder{color:#e9e9f0;opacity:.95}
#login input:focus{border-bottom-color:#4CD66B}
#login .llink{background:none;border:2px solid #4d8dff;border-radius:8px;color:#fff;font-size:16px;padding:4px 8px;line-height:1.3}
#login .lforgot{margin-top:44px}
#login .lchlog{margin-top:8px}
#login .lver{color:#3BBF5C;font-size:clamp(27px,8.5vw,36px);font-weight:800;margin-top:clamp(28px,10vh,90px);letter-spacing:.5px;text-align:center}
#login .lnext{margin-top:clamp(22px,7vh,60px);width:100%;max-width:440px;padding:14px;border:0;border-radius:999px;background:#2e3331;color:#8a918d;font-size:17px;font-weight:600}
#login .lnext.on{background:#3BBF5C;color:#fff}
#login .ldisc{margin-top:12px;width:100%;max-width:440px;padding:8px 12px;border-radius:12px;background:#3a2f00;border:1px solid #b8860b;color:#ffd54d;font-weight:700;font-size:12.5px;text-align:center;line-height:1.35}
#login .err{margin-top:6px}
html.theme-light #login{background:#fff;color:#111}
html.theme-light #login .ltitle{color:#111}
html.theme-light #login input{color:#111;border-bottom-color:#1E8E3E}
html.theme-light #login input::placeholder{color:#111;opacity:.8}
html.theme-light #login input:focus{border-bottom-color:#0B6B2F}
html.theme-light #login .llink{color:#111;border-color:#4285f4}
html.theme-light #login .lver{color:#1E8E3E}
html.theme-light #login .lnext{background:#E4E6E5;color:#7A7F7C}
html.theme-light #login .lnext.on{background:#1E8E3E;color:#fff}
html.theme-light #login .ldisc{background:#FFF8E1;border:1px solid #F2D68A;color:#8A5300;font-weight:600}
.logo{font-size:34px;font-weight:800;background:linear-gradient(135deg,#6ea8fe,#c084fc);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:#a6a6b8;font-size:13px;margin:0 0 12px;text-align:center}
form.card{width:min(100%,360px);display:flex;flex-direction:column;gap:10px}
input{width:100%;padding:13px 14px;border-radius:12px;border:1px solid #2a2a36;background:#14141c;color:#eee;outline:none;font-size:16px}
input:focus{border-color:#6ea8fe}
.btn{padding:13px;border:0;border-radius:12px;background:linear-gradient(135deg,#6ea8fe,#c084fc);color:#111;font-weight:700}
.err{color:#ff8a8a;font-size:13px;min-height:18px;text-align:center}
#app{display:flex;flex-direction:column;flex:1;min-height:0;height:100%}
header{display:flex;align-items:center;gap:8px;padding:12px 16px;background:#101018;border-bottom:1px solid #22222e;flex:0 0 auto}
header .brand{display:flex;flex-direction:column;min-width:0;flex:1}
header .brandtxt{font-size:26px;font-weight:800;line-height:1.1;background:linear-gradient(135deg,#6ea8fe,#c084fc);-webkit-background-clip:text;background-clip:text;color:transparent}
.num{color:#a6a6b8;font-size:12px;font-weight:400;display:block}
#searchwrap{position:relative;display:flex;align-items:center}
#searchwrap svg{position:absolute;left:13px;width:18px;height:18px;color:#8a8a9c;pointer-events:none}
#search{padding-left:38px;border-radius:999px;background:#191922}
#bottomnav{display:flex;border-top:1px solid #22222e;background:#101018;flex:0 0 auto;padding-bottom:env(safe-area-inset-bottom)}
#app #bottomnav{position:relative;z-index:10}
#bottomnav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 6px 7px;background:none;border:0;color:#8a8a9c;font-size:12px;font-weight:600}
#bottomnav button.on{color:#6ea8fe}
#bottomnav svg{width:22px;height:22px}
#settings{flex:1;min-height:0;overflow-y:auto;padding:12px;display:flex;flex-direction:column}
.stitle{font-size:20px;font-weight:800;margin:2px 4px 6px}
.sgroup{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8a8a9c;margin:14px 4px 6px;font-weight:700}
.srow{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;padding:14px;border-radius:12px;background:#14141c;border:1px solid #22222e;color:#e9e9f0;font-size:15px;margin:0 0 8px}
.srow:active{background:#1b1b26}
.srow.danger{color:#ff8a8a}
.empty{color:#a6a6b8;font-size:13px;text-align:center;margin:24px 0}
.switch{position:relative;display:inline-block;width:46px;height:26px;flex:0 0 auto}
.switch input{opacity:0;width:0;height:0;position:absolute}
.switch .slider{position:absolute;inset:0;background:#2a2a36;border-radius:999px;transition:.15s;cursor:pointer}
.switch .slider:before{content:"";position:absolute;width:20px;height:20px;left:3px;top:3px;border-radius:50%;background:#c9c9d6;transition:.15s}
.switch input:checked + .slider{background:linear-gradient(135deg,#6ea8fe,#c084fc)}
.switch input:checked + .slider:before{transform:translateX(20px);background:#111}
.row .when{color:#9a9aac;font-size:11.5px;white-space:nowrap;padding-top:2px}
.small{padding:8px 12px;border-radius:9px;border:1px solid #33333f;background:#191922;color:#bbb;font-size:13px}
#chats{flex:1;min-height:0;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.row{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:#14141c;border:1px solid #22222e}
.row:active{background:#1b1b26}
.row .who{flex:1;min-width:0}
.row .who b{display:block;font-size:15px}
.row .who span{display:block;color:#a6a6b8;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.newbar{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #22222e;background:#101018}
.newbar input{flex:1}
#chatview{display:flex;flex-direction:column;flex:1;min-height:0}
#msgs{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:14px}
.msg{max-width:85%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:15px;line-height:1.45}
.msg.out{align-self:flex-end;background:linear-gradient(135deg,#3b82f6,#8b5cf6);color:#fff;border-bottom-right-radius:4px}
.msg.in{align-self:flex-start;background:#1c1c26;border-bottom-left-radius:4px}
.msg .meta{display:block;font-size:10px;opacity:.55;margin-top:4px}
#bar{display:flex;gap:8px;padding:10px 12px max(10px,env(safe-area-inset-bottom));border-top:1px solid #22222e;background:#101018}
#text{flex:1}
#send{width:52px;flex:0 0 auto;border:0;border-radius:12px;background:linear-gradient(135deg,#6ea8fe,#c084fc);color:#111;font-weight:800}
#note{font-size:12px;color:#ff8a8a;padding:0 14px 8px;text-align:center;min-height:16px}
.warnbox{background:#3a2f00;border:1px solid #b8860b;color:#ffd54d;font-weight:700;font-size:13.5px;text-align:center;padding:10px 12px;border-radius:12px;margin-bottom:10px;line-height:1.35}
.disclaimer{font-size:12px;color:#9a9aac;text-align:center;line-height:1.35;margin-bottom:10px}
.row .who span{font-size:13px}
html.theme-light #app{background:#fff;color:#202124}
html.theme-light #app input{background:#F1F3F4;border-color:transparent;color:#202124}
html.theme-light #app input:focus{border-color:#1E8E3E}
html.theme-light #app .topbar{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 4px;background:#fff;position:relative;flex:0 0 auto}
html.theme-light #app .topbar .title{font-size:24px;font-weight:700;color:#1E8E3E;letter-spacing:.2px}
html.theme-light #app .iconbtn{background:none;border:0;padding:6px;color:#5F6368;display:flex;align-items:center;justify-content:center;border-radius:50%}
html.theme-light #app .iconbtn svg{width:24px;height:24px}
html.theme-light #app #topmenu{position:absolute;top:48px;right:12px;background:#fff;border:1px solid #E8EAED;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.15);padding:6px 0;min-width:170px;z-index:30;display:flex;flex-direction:column}
html.theme-light #app #topmenu button{background:none;border:0;text-align:left;padding:11px 16px;font-size:15px;color:#202124}
html.theme-light #app #topmenu button:active{background:#F1F3F4}
html.theme-light #app #searchwrap{margin:8px 16px 10px;position:relative;display:flex;align-items:center}
html.theme-light #app #searchwrap svg{position:absolute;left:14px;width:20px;height:20px;color:#5F6368;pointer-events:none}
html.theme-light #app #search{width:100%;padding:13px 16px 13px 44px;border-radius:26px;background:#F1F3F4;border:0;color:#202124;font-size:16px}
html.theme-light #app #search::placeholder{color:#5F6368}
html.theme-light #app .warnbox{background:#FFF8E1;border:1px solid #F2D68A;color:#8A5300;font-weight:600;font-size:13px;text-align:center;padding:9px 12px;border-radius:12px;margin:0 16px 8px;line-height:1.35}
html.theme-light #app #chats{gap:0;padding:0 0 8px}
html.theme-light #app #chatlist{display:flex;flex-direction:column}
html.theme-light #app .row{display:flex;align-items:center;gap:12px;padding:13px 16px;background:#fff;border:0;border-bottom:1px solid #E8EAED;border-radius:0}
html.theme-light #app .row:active{background:#F7F8F9}
html.theme-light #app .row .who{flex:1;min-width:0}
html.theme-light #app .row .who b{display:block;font-size:16px;font-weight:600;color:#202124}
html.theme-light #app .row .who span{display:block;color:#5F6368;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
html.theme-light #app .row .when{color:#5F6368;font-size:12.5px;white-space:nowrap;padding-top:0;align-self:flex-start;margin-top:2px}
html.theme-light #app #fab{position:fixed;right:18px;bottom:calc(84px + env(safe-area-inset-bottom));width:56px;height:56px;border-radius:50%;background:#1E8E3E;color:#fff;border:0;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.25);z-index:20}
html.theme-light #app #fab svg{width:26px;height:26px}
html.theme-light #app #newbar{position:fixed;left:12px;right:12px;bottom:calc(150px + env(safe-area-inset-bottom));background:#fff;border:1px solid #E8EAED;border-radius:16px;box-shadow:0 4px 16px rgba(0,0,0,.15);padding:10px;display:flex;gap:8px;z-index:25;flex-wrap:wrap}
html.theme-light #app #newbar input{flex:1;background:#F1F3F4;border-radius:24px;border:0;padding:12px 16px;color:#202124}
html.theme-light #app #newbar #newbtn{background:#1E8E3E;color:#fff;border:0;border-radius:24px;padding:10px 16px;font-weight:600}
html.theme-light #app #note{width:100%;font-size:12px;color:#B3261E;text-align:center;padding:0;min-height:0}
html.theme-light #app #note:empty{display:none}
html.theme-light #app #bottomnav{display:flex;justify-content:space-around;align-items:center;background:#fff;border-top:1px solid #E8EAED;padding:6px 12px calc(6px + env(safe-area-inset-bottom));flex:0 0 auto}
html.theme-light #app #bottomnav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 8px;background:none;border:0;color:#5F6368;font-size:12px;font-weight:600;border-radius:16px}
html.theme-light #app #bottomnav button svg{width:22px;height:22px}
html.theme-light #app #bottomnav button.on{color:#0B6B2F}
html.theme-light #app #bottomnav button.on svg{background:#C4EED0;border-radius:16px;padding:5px 20px;box-sizing:content-box}
html.theme-light #app #settings{flex:1;min-height:0;overflow-y:auto;padding:0;display:flex;flex-direction:column;background:#fff}
html.theme-light #app .sbar{display:flex;align-items:center;gap:14px;padding:14px 16px;flex:0 0 auto}
html.theme-light #app .sbar button{background:none;border:0;color:#202124;font-size:22px;padding:2px 6px;display:flex;align-items:center}
html.theme-light #app .sbar h2{font-size:22px;font-weight:500;margin:0;color:#202124}
html.theme-light #app .srow2{display:flex;align-items:center;gap:16px;width:100%;text-align:left;padding:16px;background:#fff;border:0;border-bottom:1px solid #E8EAED;color:#202124;font-size:16px}
html.theme-light #app .srow2:active{background:#F7F8F9}
html.theme-light #app .srow2 svg{width:24px;height:24px;color:#5F6368;flex:0 0 auto}
html.theme-light #app .srow2 .stx{flex:1;min-width:0}
html.theme-light #app .srow2 .stt{display:block;font-size:16px;color:#202124}
html.theme-light #app .srow2 .sts{display:block;font-size:13px;color:#5F6368;margin-top:2px;line-height:1.35}
html.theme-light #app .srow2 .chev{color:#5F6368;font-size:20px}
html.theme-light #app .srow2.danger .stt{color:#B3261E}
html.theme-light #app .empty{color:#5F6368}
html.theme-light #app .small{padding:8px 12px;border-radius:18px;border:1px solid #DADCE0;background:#fff;color:#0B6B2F;font-size:13px;font-weight:600}
html.theme-light #app .switch .slider{background:#DADCE0}
html.theme-light #app .switch .slider:before{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3)}
html.theme-light #app .switch input:checked + .slider{background:#1E8E3E}
html.theme-light #app .switch input:checked + .slider:before{background:#fff}
html.theme-light #app #chatview{background:#fff}
html.theme-light #app .chatbar{display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid #E8EAED;background:#fff;flex:0 0 auto}
html.theme-light #app .chatbar button{background:none;border:0;color:#202124;font-size:22px;padding:2px 6px}
html.theme-light #app .chatbar b{font-size:16px;font-weight:600;color:#202124}
html.theme-light #app #msgs{padding:12px}
html.theme-light #app .msg{font-size:15px;line-height:1.4}
html.theme-light #app .msg.out{background:#1E8E3E;color:#fff}
html.theme-light #app .msg.in{background:#F1F3F4;color:#202124}
html.theme-light #app .msg .meta{font-size:10.5px;opacity:.7}
html.theme-light #app #bar{background:#fff;border-top:1px solid #E8EAED;padding:8px 10px calc(8px + env(safe-area-inset-bottom));align-items:center}
html.theme-light #app #bar input{flex:1;border-radius:24px;background:#F1F3F4;border:0;padding:12px 18px;color:#202124}
html.theme-light #app #send{width:46px;height:46px;border-radius:50%;background:#1E8E3E;color:#fff;border:0;font-size:18px;font-weight:700;flex:0 0 auto}
html.theme-dark #app{background:#101018;color:#e9e9f0}
html.theme-dark #app input{background:#1b1b26;border-color:transparent;color:#e9e9f0}
html.theme-dark #app input:focus{border-color:#6DD58C}
html.theme-dark #app .topbar{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 4px;background:#101018;position:relative;flex:0 0 auto}
html.theme-dark #app .topbar .title{font-size:24px;font-weight:700;color:#6DD58C;letter-spacing:.2px}
html.theme-dark #app .iconbtn{background:none;border:0;padding:6px;color:#a6a6b8;display:flex;align-items:center;justify-content:center;border-radius:50%}
html.theme-dark #app .iconbtn svg{width:24px;height:24px}
html.theme-dark #app #topmenu{position:absolute;top:48px;right:12px;background:#101018;border:1px solid #22222e;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.15);padding:6px 0;min-width:170px;z-index:30;display:flex;flex-direction:column}
html.theme-dark #app #topmenu button{background:none;border:0;text-align:left;padding:11px 16px;font-size:15px;color:#e9e9f0}
html.theme-dark #app #topmenu button:active{background:#1b1b26}
html.theme-dark #app #searchwrap{margin:8px 16px 10px;position:relative;display:flex;align-items:center}
html.theme-dark #app #searchwrap svg{position:absolute;left:14px;width:20px;height:20px;color:#a6a6b8;pointer-events:none}
html.theme-dark #app #search{width:100%;padding:13px 16px 13px 44px;border-radius:26px;background:#1b1b26;border:0;color:#e9e9f0;font-size:16px}
html.theme-dark #app #search::placeholder{color:#a6a6b8}
html.theme-dark #app .warnbox{background:#3a2f00;border:1px solid #b8860b;color:#ffd54d;font-weight:600;font-size:13px;text-align:center;padding:9px 12px;border-radius:12px;margin:0 16px 8px;line-height:1.35}
html.theme-dark #app #chats{gap:0;padding:0 0 8px}
html.theme-dark #app #chatlist{display:flex;flex-direction:column}
html.theme-dark #app .row{display:flex;align-items:center;gap:12px;padding:13px 16px;background:#101018;border:0;border-bottom:1px solid #22222e;border-radius:0}
html.theme-dark #app .row:active{background:#1b1b26}
html.theme-dark #app .row .who{flex:1;min-width:0}
html.theme-dark #app .row .who b{display:block;font-size:16px;font-weight:600;color:#e9e9f0}
html.theme-dark #app .row .who span{display:block;color:#a6a6b8;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
html.theme-dark #app .row .when{color:#a6a6b8;font-size:12.5px;white-space:nowrap;padding-top:0;align-self:flex-start;margin-top:2px}
html.theme-dark #app #fab{position:fixed;right:18px;bottom:calc(84px + env(safe-area-inset-bottom));width:56px;height:56px;border-radius:50%;background:#1E8E3E;color:#fff;border:0;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.25);z-index:20}
html.theme-dark #app #fab svg{width:26px;height:26px}
html.theme-dark #app #newbar{position:fixed;left:12px;right:12px;bottom:calc(150px + env(safe-area-inset-bottom));background:#101018;border:1px solid #22222e;border-radius:16px;box-shadow:0 4px 16px rgba(0,0,0,.15);padding:10px;display:flex;gap:8px;z-index:25;flex-wrap:wrap}
html.theme-dark #app #newbar input{flex:1;background:#1b1b26;border-radius:24px;border:0;padding:12px 16px;color:#e9e9f0}
html.theme-dark #app #newbar #newbtn{background:#1E8E3E;color:#fff;border:0;border-radius:24px;padding:10px 16px;font-weight:600}
html.theme-dark #app #note{width:100%;font-size:12px;color:#ff8a8a;text-align:center;padding:0;min-height:0}
html.theme-dark #app #note:empty{display:none}
html.theme-dark #app #bottomnav{display:flex;justify-content:space-around;align-items:center;background:#101018;border-top:1px solid #22222e;padding:6px 12px calc(6px + env(safe-area-inset-bottom));flex:0 0 auto}
html.theme-dark #app #bottomnav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 8px;background:none;border:0;color:#a6a6b8;font-size:12px;font-weight:600;border-radius:16px}
html.theme-dark #app #bottomnav button svg{width:22px;height:22px}
html.theme-dark #app #bottomnav button.on{color:#6DD58C}
html.theme-dark #app #bottomnav button.on svg{background:#173d24;border-radius:16px;padding:5px 20px;box-sizing:content-box}
html.theme-dark #app #settings{flex:1;min-height:0;overflow-y:auto;padding:0;display:flex;flex-direction:column;background:#101018}
html.theme-dark #app .sbar{display:flex;align-items:center;gap:14px;padding:14px 16px;flex:0 0 auto}
html.theme-dark #app .sbar button{background:none;border:0;color:#e9e9f0;font-size:22px;padding:2px 6px;display:flex;align-items:center}
html.theme-dark #app .sbar h2{font-size:22px;font-weight:500;margin:0;color:#e9e9f0}
html.theme-dark #app .srow2{display:flex;align-items:center;gap:16px;width:100%;text-align:left;padding:16px;background:#101018;border:0;border-bottom:1px solid #22222e;color:#e9e9f0;font-size:16px}
html.theme-dark #app .srow2:active{background:#1b1b26}
html.theme-dark #app .srow2 svg{width:24px;height:24px;color:#a6a6b8;flex:0 0 auto}
html.theme-dark #app .srow2 .stx{flex:1;min-width:0}
html.theme-dark #app .srow2 .stt{display:block;font-size:16px;color:#e9e9f0}
html.theme-dark #app .srow2 .sts{display:block;font-size:13px;color:#a6a6b8;margin-top:2px;line-height:1.35}
html.theme-dark #app .srow2 .chev{color:#a6a6b8;font-size:20px}
html.theme-dark #app .srow2.danger .stt{color:#ff8a8a}
html.theme-dark #app .empty{color:#a6a6b8}
html.theme-dark #app .small{padding:8px 12px;border-radius:18px;border:1px solid #33333f;background:#101018;color:#6DD58C;font-size:13px;font-weight:600}
html.theme-dark #app .switch .slider{background:#2a2a36}
html.theme-dark #app .switch .slider:before{background:#101018;box-shadow:0 1px 2px rgba(0,0,0,.3)}
html.theme-dark #app .switch input:checked + .slider{background:#1E8E3E}
html.theme-dark #app .switch input:checked + .slider:before{background:#101018}
html.theme-dark #app #chatview{background:#101018}
html.theme-dark #app .chatbar{display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid #22222e;background:#101018;flex:0 0 auto}
html.theme-dark #app .chatbar button{background:none;border:0;color:#e9e9f0;font-size:22px;padding:2px 6px}
html.theme-dark #app .chatbar b{font-size:16px;font-weight:600;color:#e9e9f0}
html.theme-dark #app #msgs{padding:12px}
html.theme-dark #app .msg{font-size:15px;line-height:1.4}
html.theme-dark #app .msg.out{background:#1E8E3E;color:#fff}
html.theme-dark #app .msg.in{background:#1b1b26;color:#e9e9f0}
html.theme-dark #app .msg .meta{font-size:10.5px;opacity:.7}
html.theme-dark #app #bar{background:#101018;border-top:1px solid #22222e;padding:8px 10px calc(8px + env(safe-area-inset-bottom));align-items:center}
html.theme-dark #app #bar input{flex:1;border-radius:24px;background:#1b1b26;border:0;padding:12px 18px;color:#e9e9f0}
html.theme-dark #app #send{width:46px;height:46px;border-radius:50%;background:#1E8E3E;color:#fff;border:0;font-size:18px;font-weight:700;flex:0 0 auto}
html.theme-dark #app{background:#0b0b0f;color:#e9e9f0}
html.theme-dark #app .topbar{background:#0b0b0f}
html.theme-dark #app #settings{background:#0b0b0f}
html.theme-dark #app #chatview{background:#0b0b0f}
html.theme-dark #app .srow2{background:#0b0b0f}
html.theme-dark #app .switch .slider:before{background:#c9c9d6}
html.theme-light #app .sgroup{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#5F6368;margin:14px 16px 6px;font-weight:700}
html.theme-dark #app .sgroup{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8a8a9c;margin:14px 16px 6px;font-weight:700}
#app .themeopt{cursor:pointer}
#app .themeopt input[type="radio"]{width:22px;height:22px;min-width:22px;padding:0;margin:0;flex:0 0 auto;border:0;border-radius:50%;background:transparent;accent-color:#1E8E3E}
html.theme-dark #app .themeopt input[type="radio"]{background:transparent;accent-color:#4CAF50}`;
function head(title, light) {
  return `<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title>
<meta name="theme-color" content="${light ? '#ffffff' : '#0b0b0f'}">
<meta name="description" content="SKJ CCS — prosty komunikator po numerze: czaty, konta i książka adresowa. Numer zamiast telefonu, np. -PL.000000001.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://ccs.skj-tech.online/">
<meta property="og:title" content="SKJ CCS 0.2.2 — Cheap Communication Service">
<meta property="og:description" content="Prosty komunikator po numerze: czaty, konta i książka adresowa.">
<meta property="og:url" content="https://ccs.skj-tech.online/">
<meta property="og:type" content="website">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icon-192.png">
<link rel="apple-touch-icon" href="/icon-192.png">
<style>${CSS}</style>
<script>(function(){try{var app=${light ? 'true' : 'false'};var t=localStorage.getItem('ccs_theme')||'auto';var d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var dark=(t==='dark')||(t!=='light'&&d);var r=document.documentElement;r.classList.remove('theme-light','theme-dark');r.classList.add(dark?'theme-dark':'theme-light');if(app){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',dark?'#0b0b0f':'#ffffff');}}catch(e){}})();</script>
</head><body>`;
}

const CHLOG_DLG = `<div id="chlogdlg" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:16px">
  <div style="width:min(100%,400px);max-height:85vh;overflow:auto;background:#14141c;border:1px solid #2a2a36;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:8px">
    <b style="font-size:16px">Changelog</b>
    <div style="font-size:14px;color:#bbb;line-height:1.5"><b>0.2.2</b> — Wygląd wzorowany na WhatsApp<br>• nowy wygląd: wyszukiwarka i ostrzeżenia pod nią, lista czatów bez awatarów, menu trzech kropek, ekran Ustawień, dolna nawigacja i przycisk FAB<br>• jasny motyw 1:1 jak w mockupie: zielony nagłówek<br>• Ustawienia pod adresem /chat/settings i wybór motywu: automatyczny (z systemu), jasny, ciemny<br><br><b>0.2.1</b> — Większe zabezpieczenia przed wyciekami! Od teraz konta mają inne interfejsy i pliki niż konta administratorów<br>• czat długi przewija się w okienku czatu, a nie rozciąga strony<br>• nowa wiadomość podnosi czat na górę listy<br>• status pod ostatnią wysłaną wiadomością: wysyłanie / wysłano / dostarczono / przeczytano (odświeżanie co 15 s)<br>• wiadomości i liczniki w bazie D1; dzienny limit 300 wiadomości i jego licznik usunięte<br>• odświeżanie co 15 s zamiast co 3 s i mniej odczytów z bazy<br>• powiadomienia push w PWA, gdy przyjdzie nowa wiadomość (przycisk «Powiadomienia» w nagłówku)<br>• ostrzeżenie nad czatem: nie podawaj nikomu danych osobowych<br>• komunikat «Nie odpowiadamy za to co wysyłasz» na logowaniu i przy wyborze czatu<br><br><b>0.2</b> — pierwsza aktualizacja<br>• konta i książka adresowa w bazie (nie w kodzie)<br>• panel „Zarządzaj użytkownikami” dla Test1 i adminów: tworzenie kont z numerem -PL.000000001, usuwanie, role Admin i Właściciel<br>• odzyskiwanie hasła kodem widocznym tylko na koncie Test1<br>• PWA — można zainstalować jako aplikację<br>• wysłane wiadomości czekające na serwer nie znikają po odświeżeniu<br>• tworzenie konta z własnym hasłem (wpisywanym dwa razy)<br>• prośby o reset hasła widzą wszyscy admini i właściciele<br>• nazwa czatu: numer • nazwa użytkownika<br>• admin/właściciel może zmienić hasło innemu kontu (przycisk „Hasło” w panelu)<br>• nazwa konta nie może zawierać spacji<br>• właściciel ma guzik „Podgląd hasła” w panelu (pyta o hasło zalogowanego konta); hasła w bazie są zaszyfrowane, a po 5 złych próbach podgląd blokuje się na 15 minut<br>• przy tworzeniu konta można wybrać prefiks -TS. (wtedy numer ma 2 cyfry, np. -TS.03)<br>• poprawka wyglądu nagłówka na telefonie (przyciski nie nachodzą na pasek)<br>• wersja 0.1: logowanie, czaty, zmiana hasła</div>
    <button class="small" id="chlogclose" type="button">Zamknij</button>
  </div>
</div>`;

const REC_DLG = `<div id="recdlg" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px">
  <div style="width:min(100%,360px);background:#14141c;border:1px solid #2a2a36;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:10px;text-align:center">
    <b style="font-size:16px">Odzyskiwanie dostępu</b>
    <div id="recmsg" style="font-size:14px;color:#bbb">Wpisz kod i nowe hasło.</div>
    <input id="reccodein" autocomplete="off" autocapitalize="characters" placeholder="Kod">
    <input id="recnew" type="password" autocomplete="new-password" placeholder="Nowe hasło (min. 5 znaków)">
    <input id="recnew2" type="password" autocomplete="new-password" placeholder="Powtórz nowe hasło">
    <button class="btn" id="recok" type="button">Ustaw nowe hasło</button>
    <button class="small" id="reccancel" type="button">Zamknij</button>
    <div class="err" id="recerr"></div>
  </div>
</div>`;

const LOGIN_JS = `
const $=s=>document.querySelector(s);
let RECUSER=null;
const SALT='skj-ccs-v1-salt', ITER=150000;
async function deriveHash(pw){
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(SALT),iterations:ITER,hash:'SHA-256'},key,256);
  return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
async function api(path,opt){const r=await fetch(path,{headers:{'content-type':'application/json'},...opt});const d=await r.json().catch(()=>({}));return {ok:r.ok,status:r.status,d}}
function updNext(){const b=$('#lnext');if(!b)return;const ok=$('#u').value.trim().length>0&&$('#p').value.length>0;b.disabled=!ok;b.classList.toggle('on',ok);}
$('#u').addEventListener('input',updNext);
$('#u').addEventListener('change',updNext);
$('#p').addEventListener('input',updNext);
$('#p').addEventListener('change',updNext);
setTimeout(updNext,50);
$('#chlogbtn').addEventListener('click',()=>$('#chlogdlg').classList.remove('hidden'));
$('#chlogclose').addEventListener('click',()=>$('#chlogdlg').classList.add('hidden'));
$('#lform').addEventListener('submit',async e=>{
  e.preventDefault();$('#lerr').textContent='';
  const user=$('#u').value.trim(); const pw=$('#p').value;
  let passhash='';
  try{ passhash=await deriveHash(pw); }catch(err){ $('#lerr').textContent='Przeglądarka nie obsługuje bezpiecznego logowania.'; return; }
  const {ok,d}=await api('/api/login',{method:'POST',body:JSON.stringify({username:user,passhash})});
  if(!ok){ $('#lerr').textContent=d.error||'Nie udało się zalogować.'; return; }
  $('#p').value=''; updNext();
  location.href = d.role==='owner' ? '/chatPlus' : (d.role==='admin' ? '/chatForAdmins' : '/chat');
});
$('#forgot').addEventListener('click',async()=>{
  $('#lerr').textContent='';
  RECUSER=$('#u').value.trim();
  if(!RECUSER){ $('#lerr').textContent='Wpisz login, żeby odzyskać hasło.'; return; }
  const {ok,status}=await api('/api/forgot',{method:'POST',body:JSON.stringify({username:RECUSER})});
  if(!ok){ $('#lerr').textContent=status===404?'Osoba nie istnieje':'Nie udało się'; return; }
  $('#reccodein').value=''; $('#recnew').value=''; $('#recnew2').value=''; $('#recerr').textContent='';
  $('#recmsg').textContent='Kod pojawi się u admina lub właściciela konta. Wpisz go tu i ustaw nowe hasło.';
  $('#recdlg').classList.remove('hidden');
});
$('#recok').addEventListener('click',async()=>{
  $('#recerr').textContent='';
  const newpw=$('#recnew').value;
  if(newpw.length<5){ $('#recerr').textContent='Nowe hasło musi mieć więcej niż 4 znaki.'; return; }
  if(newpw!==$('#recnew2').value){ $('#recerr').textContent='Nowe hasła się różnią.'; return; }
  const newhash=await deriveHash(newpw);
  const {ok,d}=await api('/api/reset',{method:'POST',body:JSON.stringify({username:RECUSER,code:$('#reccodein').value.trim(),newhash,newplain:newpw})});
  if(!ok){ $('#recerr').textContent=d.error||'Nie udało się ustawić hasła.'; return; }
  $('#recdlg').classList.add('hidden');
  $('#lerr').textContent='Hasło zmienione — zaloguj się nowym.';
});
$('#reccancel').addEventListener('click',()=>$('#recdlg').classList.add('hidden'));
`;

function loginPage() {
  return head('SKJ CCS 0.2.2 — logowanie') + `
<main>
<div id="login">
  <h1 class="ltitle">Zaloguj</h1>
  <form id="lform">
    <input id="u" autocomplete="username" placeholder="login" value="">
    <input id="p" type="password" autocomplete="current-password" placeholder="hasło">
    <button class="llink lforgot" id="forgot" type="button">Zapomniałem hasła 😭</button>
    <button class="llink lchlog" id="chlogbtn" type="button">Changelog</button>
    <div class="lver">SKJ CCS 0.2.2</div>
    <button class="lnext" id="lnext" type="submit" disabled>Dalej</button>
    <div class="ldisc">Nie odpowiadamy za to co wysyłasz</div>
    <div class="err" id="lerr"></div>
  </form>
</div>
</main>
` + REC_DLG + CHLOG_DLG + '<script>' + LOGIN_JS + '</script></body></html>';
}

const PWD_DLG = `<div id="pwddlg" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px">
  <div style="width:min(100%,360px);background:#14141c;border:1px solid #2a2a36;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:10px">
    <b style="font-size:16px">Zmień hasło</b>
    <input id="oldpw" type="password" autocomplete="current-password" placeholder="Stare hasło">
    <input id="newpw" type="password" autocomplete="new-password" placeholder="Nowe hasło (min. 5 znaków)">
    <input id="newpw2" type="password" autocomplete="new-password" placeholder="Powtórz nowe hasło">
    <button class="btn" id="pwdok" type="button">Zmień</button>
    <button class="small" id="pwdcancel" type="button">Anuluj</button>
    <div class="err" id="pwderr"></div>
  </div>
</div>`;

const COMMON_JS = `
const $=s=>document.querySelector(s);
let ME=null, PEER=null, MSGS=[], PENDING=[], NAMES={}, ROLE='user', USERLIST=[], LASTCODE=null, STATUS={}, SEENINIT=false, MARKED={}, LASTIN=null, SOUNDREADY=false;
function label(p){ return NAMES[p] ? p+' • '+NAMES[p] : p; }
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
async function api(path,opt){const r=await fetch(path,{headers:{'content-type':'application/json'},...opt});const d=await r.json().catch(()=>({}));return {ok:r.ok,status:r.status,d}}
async function sha256x(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}
const SALT='skj-ccs-v1-salt', ITER=150000;
async function deriveHash(pw){
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(SALT),iterations:ITER,hash:'SHA-256'},key,256);
  return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
function time(ts){return new Date(ts).toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})}
function listTime(ts){const d=new Date(ts||Date.now()),n=new Date();const a=new Date(n.getFullYear(),n.getMonth(),n.getDate()),b=new Date(d.getFullYear(),d.getMonth(),d.getDate());const days=Math.round((a-b)/86400000);if(days===0)return time(ts);if(days===1)return 'Wczoraj';return d.toLocaleDateString('pl-PL',{day:'2-digit',month:'2-digit',year:'numeric'});}
function lastIncomingAny(){let best=null;for(const m of MSGS){if(m.from===ME.number)continue;if(!best||m.ts>=best.ts)best=m;}return best;}
const APPDIV=document.getElementById('app');
const BASE=(APPDIV&&APPDIV.dataset.base)||'/chat';
const IS_SETTINGS=!!(APPDIV&&APPDIV.dataset.settings==='1');
function themePref(){try{const t=localStorage.getItem('ccs_theme');return (t==='light'||t==='dark')?t:'auto';}catch(e){return 'auto';}}
function applyTheme(pref){const p=(pref==='light'||pref==='dark')?pref:'auto';const dark=p==='dark'||(p==='auto'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);const r=document.documentElement;r.classList.remove('theme-light','theme-dark');r.classList.add(dark?'theme-dark':'theme-light');const m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',dark?'#0b0b0f':'#ffffff');document.querySelectorAll('input[name="themeopt"]').forEach(el=>{el.checked=(el.value===p);});}
function setTheme(p){try{localStorage.setItem('ccs_theme',p);}catch(e){}applyTheme(p);}
function soundOn(){try{return localStorage.getItem('ccs_sound')!=='0';}catch(e){return true;}}
function beep(){if(!soundOn())return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ac=window.__ac||(window.__ac=new AC());if(ac.state==='suspended')ac.resume().catch(()=>{});const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=880;g.gain.value=0.08;o.connect(g);g.connect(ac.destination);const t=ac.currentTime;o.start(t);g.gain.setValueAtTime(0.08,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.25);o.stop(t+0.27);}catch(e){}}
function partner(m){ return m.from===ME.number ? m.to : m.from; }
function peers(){
  const last={};
  for(const m of MSGS){ const p=partner(m); if(!(p in last) || m.ts>last[p]) last[p]=m.ts; }
  return Object.keys(last).sort((a,b)=>last[b]-last[a]);
}
async function markSeen(peer){ try{ await api('/api/seen',{method:'POST',body:JSON.stringify({readPeer:peer||null})}); }catch(e){} }
function lastIncomingId(peer){ let id=null; for(const m of MSGS){ if(m.from===peer) id=m.id; } return id; }
function loadPending(num){ try{ PENDING=JSON.parse(localStorage.getItem('ccs_pending_'+num)||'[]'); }catch(e){ PENDING=[]; } }
function savePending(){ try{ localStorage.setItem('ccs_pending_'+ME.number, JSON.stringify(PENDING)); }catch(e){} }
function renderList(){
  const box=$('#chatlist'); box.innerHTML='';
  const ps=peers();
  const q=(($('#search')&&$('#search').value)||'').trim().toLowerCase();
  const shown=q?ps.filter(p=>label(p).toLowerCase().includes(q)):ps;
  for(const p of shown){
    const last=[...MSGS].reverse().find(m=>partner(m)===p);
    const row=document.createElement('div'); row.className='row';
    row.innerHTML='<div class="who"><b>'+esc(label(p))+'</b><span>'+esc(last?last.text:'')+'</span></div><span class="when">'+(last?listTime(last.ts):'')+'</span>';
    row.addEventListener('click',()=>openChat(p));
    box.appendChild(row);
  }
  if(!ps.length) box.innerHTML='<p style="color:#5F6368;font-size:14px;text-align:center;margin:24px 0">Brak czatów. Kliknij zielony przycisk, żeby zrobić nowy czat.</p>';
  else if(!shown.length) box.innerHTML='<p style="color:#5F6368;font-size:14px;text-align:center;margin:24px 0">Brak wyników.</p>';
}
function renderChat(){
  const m=$('#msgs'); m.innerHTML='';
  let lastOutId=null;
  for(const x of MSGS){ if(partner(x)===PEER && x.from===ME.number) lastOutId=x.id; }
  for(const x of MSGS){
    if(partner(x)!==PEER) continue;
    const el=document.createElement('div');
    el.className='msg '+(x.from===ME.number?'out':'in');
    let st='';
    if(x.from===ME.number && x.id===lastOutId){
      const v=STATUS[x.id];
      st='<span class="meta" style="opacity:.8">'+(x.pending?'wysyłanie':(v==='read'?'przeczytano':(v==='delivered'?'dostarczono':'wysłano')))+'</span>';
    }
    el.innerHTML=esc(x.text)+'<span class="meta">'+time(x.ts)+'</span>'+st;
    m.appendChild(el);
  }
  m.scrollTop=m.scrollHeight;
}
function showView(v){
  PEER=null;
  $('#chatview').classList.add('hidden');
  $('#chats').classList.toggle('hidden', v!=='chats');
  $('#settings').classList.toggle('hidden', v!=='settings');
  $('#bottomnav').classList.toggle('hidden', v!=='chats');
  $('#navChats').classList.toggle('on', v==='chats');
  const tb=$('#topbar'); if(tb) tb.classList.toggle('hidden', v!=='chats');
  const nb=$('#newbar'); if(nb) nb.classList.add('hidden');
  $('#blockedscreen').classList.add('hidden');
  $('#settingsaccount').classList.add('hidden');
  $('#settingsnotif').classList.add('hidden');
  $('#settingsmain').classList.remove('hidden');
  if(v==='chats') renderList();
}
function openChat(p){ PEER=p; $('#peer').textContent=label(p); $('#chatview').classList.remove('hidden'); $('#chats').classList.add('hidden'); $('#settings').classList.add('hidden'); $('#bottomnav').classList.add('hidden'); $('#topbar').classList.add('hidden'); $('#newbar').classList.add('hidden'); renderChat(); MARKED[p]=lastIncomingId(p); markSeen(p); }
function backToList(){ showView('chats'); }
async function refresh(){
  const {ok,d}=await api('/api/state');
  if(!ok || !d.user){ location.href='/'; return; }
  if(!ME || ME.number!==d.user.number) loadPending(d.user.number);
  ME=d.user; MSGS=(d.messages||[]).slice(); NAMES=d.names||{};
  if(window.__meNum!==d.user.number){ window.__meNum=d.user.number; try{ if(window.caches) caches.open('skj-ccs-meta').then(c=>c.put('/me-number', new Response(String(d.user.number)))).catch(()=>{}); }catch(e){} }
  if(PEER) $('#peer').textContent=label(PEER);
  const ids={}; for(const m of MSGS) ids[m.id]=1;
  PENDING=PENDING.filter(p=>!ids[p.id]);
  for(const p of PENDING) MSGS.push(p);
  MSGS.sort((a,b)=>a.ts-b.ts);
  savePending();
  ROLE=d.role||'user';
  $('#me').textContent=d.user.number+' ('+d.user.username+')'+(ROLE==='owner'?' · właściciel':(ROLE==='admin'?' · admin':''));
  STATUS=d.status||{};
  { const li2=lastIncomingAny(); if(SOUNDREADY && li2 && LASTIN && li2.id!==LASTIN) beep(); if(li2) LASTIN=li2.id; SOUNDREADY=true; }
  if(!SEENINIT){ SEENINIT=true; markSeen(PEER||null); }
  if(PEER){ const li=lastIncomingId(PEER); if(li && li!==MARKED[PEER]){ MARKED[PEER]=li; markSeen(PEER); } }
  if(window.onState) window.onState(d);
  if(PEER) renderChat(); else renderList();
}
async function send(){
  const text=$('#text').value.trim(); if(!text||!PEER) return;
  const {ok,status,d}=await api('/api/send',{method:'POST',body:JSON.stringify({to:PEER,text})});
  if(!ok){$('#note').textContent=status===404?('Error 404 · Osoba nie istnieje: '+PEER):(d.error||'Błąd wysyłania'); return;}
  $('#text').value='';
  const sent={id:d.id||('local:'+Date.now()),from:ME.number,to:PEER,text,ts:d.ts||Date.now(),pending:true};
  MSGS.push(sent); PENDING.push(sent); savePending();
  renderChat(); await refresh();
}
$('#out').addEventListener('click',async()=>{ await api('/api/logout',{method:'POST',body:'{}'}); location.href='/'; });
$('#search').addEventListener('input',renderList);
$('#navChats').addEventListener('click',()=>showView('chats'));
$('#menubtn').addEventListener('click',e=>{ e.stopPropagation(); $('#topmenu').classList.toggle('hidden'); });
document.addEventListener('click',e=>{ const m=$('#topmenu'); if(m && !m.classList.contains('hidden') && !e.target.closest('#topmenu') && !e.target.closest('#menubtn')) m.classList.add('hidden'); });
$('#menuSettings').addEventListener('click',()=>{ $('#topmenu').classList.add('hidden'); location.href=BASE+'/settings'; });
$('#menuChangelog').addEventListener('click',()=>{ $('#topmenu').classList.add('hidden'); $('#chlogdlg').classList.remove('hidden'); });
$('#menuLogout').addEventListener('click',()=>{ $('#topmenu').classList.add('hidden'); $('#out').click(); });
$('#settingsback').addEventListener('click',()=>{ let back=false; try{ if(document.referrer){ const u=new URL(document.referrer); if(u.origin===location.origin && u.pathname===BASE) back=true; } }catch(e){} if(back) history.back(); else location.href=BASE; });
$('#setAccountBtn').addEventListener('click',()=>{ $('#settingsmain').classList.add('hidden'); $('#settingsaccount').classList.remove('hidden'); });
$('#accountback').addEventListener('click',()=>{ $('#settingsaccount').classList.add('hidden'); $('#settingsmain').classList.remove('hidden'); });
$('#setNotifBtn').addEventListener('click',()=>{ $('#settingsmain').classList.add('hidden'); $('#settingsnotif').classList.remove('hidden'); });
$('#notifback').addEventListener('click',()=>{ $('#settingsnotif').classList.add('hidden'); $('#settingsmain').classList.remove('hidden'); });
$('#fab').addEventListener('click',()=>{ const nb=$('#newbar'); nb.classList.toggle('hidden'); if(!nb.classList.contains('hidden')) $('#newnum').focus(); });
$('#blockedbtn').addEventListener('click',()=>{ $('#settingsmain').classList.add('hidden'); $('#blockedscreen').classList.remove('hidden'); });
$('#blockedback').addEventListener('click',()=>{ $('#blockedscreen').classList.add('hidden'); $('#settingsmain').classList.remove('hidden'); });
applyTheme(themePref());
document.querySelectorAll('input[name="themeopt"]').forEach(el=>el.addEventListener('change',()=>{ if(el.checked) setTheme(el.value); }));
try{ if(window.matchMedia){ const mq=window.matchMedia('(prefers-color-scheme: dark)'); const onSys=()=>{ if(themePref()==='auto') applyTheme('auto'); }; if(mq.addEventListener) mq.addEventListener('change',onSys); else if(mq.addListener) mq.addListener(onSys); } }catch(e){}
(function(){ const st=$('#soundtog'); try{ st.checked=soundOn(); }catch(e){} st.addEventListener('change',()=>{ try{ localStorage.setItem('ccs_sound', st.checked?'1':'0'); }catch(e){} if(st.checked) beep(); }); })();
$('#back').addEventListener('click',backToList);
$('#newbtn').addEventListener('click',async()=>{
  $('#note').textContent='';
  const num=$('#newnum').value.trim().split(' ').join('');
  if(!num) return;
  const {ok,status}=await api('/api/check',{method:'POST',body:JSON.stringify({number:num})});
  if(!ok){$('#note').textContent=(status===404?'Error 404 · Osoba nie istnieje: ':'Błąd: ')+num;return;}
  $('#newnum').value=''; openChat(num);
});
$('#send').addEventListener('click',send);
$('#text').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();send();}});
$('#pwdbtn').addEventListener('click',()=>{ $('#pwderr').textContent=''; $('#oldpw').value=''; $('#newpw').value=''; $('#newpw2').value=''; $('#pwddlg').classList.remove('hidden'); });
$('#pwdcancel').addEventListener('click',()=>$('#pwddlg').classList.add('hidden'));
$('#pwdok').addEventListener('click',async()=>{
  $('#pwderr').textContent='';
  const oldpw=$('#oldpw').value, newpw=$('#newpw').value;
  if(newpw.length<5){ $('#pwderr').textContent='Nowe hasło musi mieć więcej niż 4 znaki.'; return; }
  if(newpw!==$('#newpw2').value){ $('#pwderr').textContent='Nowe hasła się różnią.'; return; }
  const oldhash=await deriveHash(oldpw), newhash=await deriveHash(newpw);
  const {ok,d}=await api('/api/password',{method:'POST',body:JSON.stringify({oldhash,newhash,newplain:newpw})});
  if(!ok){ $('#pwderr').textContent=d.error||'Nie udało się zmienić hasła.'; return; }
  $('#pwddlg').classList.add('hidden');
});
$('#chlogbtn2').addEventListener('click',()=>$('#chlogdlg').classList.remove('hidden'));
$('#chlogclose').addEventListener('click',()=>$('#chlogdlg').classList.add('hidden'));
if(IS_SETTINGS) showView('settings');
refresh();
setInterval(()=>{ if(ME && !document.hidden) refresh(); }, 15000);
if('serviceWorker' in navigator){ navigator.serviceWorker.register('/sw.js').catch(()=>{}); }
if('Notification' in window && 'PushManager' in window && 'serviceWorker' in navigator){
  const pb=$('#pushbtn');
  if(pb){
    pb.classList.remove('hidden');
    window.__pushSub=null;
    function pushB64(s){ const pad='='.repeat((4-s.length%4)%4); const b=atob((s+pad).replace(/-/g,'+').replace(/_/g,'/')); const o=new Uint8Array(b.length); for(let i=0;i<b.length;i++) o[i]=b.charCodeAt(i); return o; }
    window.__refreshPush=async()=>{
      let on=false;
      try{ if(Notification.permission==='granted'){ const reg=await navigator.serviceWorker.ready; window.__pushSub=await reg.pushManager.getSubscription(); on=!!window.__pushSub; } }catch(e){}
      pb.textContent=on?'Powiadomienia: włączone':'Powiadomienia';
    };
    pb.addEventListener('click',async()=>{
      try{
        if(window.__pushSub){
          if(!confirm('Wyłączyć powiadomienia push?')) return;
          const ep=window.__pushSub.endpoint;
          try{ await api('/api/push/unsubscribe',{method:'POST',body:JSON.stringify({endpoint:ep})}); }catch(e){}
          try{ await window.__pushSub.unsubscribe(); }catch(e){}
          window.__pushSub=null; await window.__refreshPush(); return;
        }
        if(Notification.permission!=='granted'){
          const p=await Notification.requestPermission();
          if(p!=='granted'){ return; }
        }
        const reg=await navigator.serviceWorker.ready;
        let sub=await reg.pushManager.getSubscription();
        if(!sub){
          const {ok,d}=await api('/api/push/key');
          if(!ok||!d.key) throw new Error('brak klucza');
          sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pushB64(d.key)});
        }
        const j=sub.toJSON();
        const r=await api('/api/push/subscribe',{method:'POST',body:JSON.stringify({endpoint:j.endpoint,keys:j.keys})});
        if(!r.ok) throw new Error(r.d.error||'błąd');
        window.__pushSub=sub; await window.__refreshPush();
      }catch(e){ alert('Nie udało się włączyć powiadomień: '+(e&&e.message?e.message:e)); }
    });
    window.__refreshPush();
  }
}
`;

const CODEDLG = `<div id="codedlg" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px">
  <div style="width:min(100%,360px);background:#14141c;border:1px solid #2a2a36;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:12px;text-align:center">
    <b style="font-size:16px">Prośby o reset hasła</b>
    <div style="font-size:14px;color:#bbb">Ktoś zapomniał hasła. Kod dla konta:</div>
    <div id="codeval" style="font-size:30px;font-weight:800;letter-spacing:4px;color:#c084fc"></div>
    <button class="small" id="codeclose" type="button">Zamknij</button>
  </div>
</div>`;

function adminDlg(kind) {
  const own = kind === 'owner';
  return `<div id="admindlg" class="hidden" style="position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:16px">
  <div style="width:min(100%,420px);max-height:90vh;overflow:auto;background:#14141c;border:1px solid #2a2a36;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:10px">
    <b style="font-size:16px">Użytkownicy</b>
    <div id="userlist" style="display:flex;flex-direction:column;gap:8px"></div>
    ` + (own ? '<button class="small" id="revealbtn" type="button">Podgląd hasła</button>\n    <div id="pwdview" style="font-size:13px;color:#bbb;line-height:1.5"></div>' : '') + `
    <b style="font-size:14px;margin-top:6px">Utwórz konto</b>
    <input id="newuser" placeholder="Nazwa użytkownika" autocomplete="off">
    <input id="newpass" type="password" autocomplete="new-password" placeholder="Hasło (min. 5 znaków)">
    <input id="newpass2" type="password" autocomplete="new-password" placeholder="Powtórz hasło">
    <div style="display:flex;gap:6px">
      <select id="newprefix" style="width:110px;padding:13px 8px;border-radius:12px;border:1px solid #2a2a36;background:#14141c;color:#eee;font-size:15px"></select>
      <input id="newnumber" placeholder="000000001" value="000000001" inputmode="numeric" style="flex:1">
    </div>
    <button class="btn" id="createbtn" type="button">Utwórz</button>
    <div class="err" id="adminerr"></div>
    <button class="small" id="adminclose" type="button">Zamknij</button>
  </div>
</div>` + CODEDLG;
}

const ADMIN_JS = `
const PREFIXES=['PL','US','GB','DE','FR','ES','IT','SK','CZ','UA','LT','NL','SE','NO','CA','AU','JP','BR','IN','TS'];
function showResetRequests(reqs){
  const sig=reqs.map(r=>r.username+':'+r.code).join(',');
  if(LASTCODE===sig && !$('#codedlg').classList.contains('hidden')) return;
  LASTCODE=sig;
  $('#codeval').innerHTML=reqs.map(r=>'<div style="font-size:16px;color:#a6a6b8">'+esc(r.username)+'</div><div>'+esc(r.code)+'</div>').join('<div style="height:10px"></div>');
  $('#codedlg').classList.remove('hidden');
}
$('#codeclose').addEventListener('click',()=>$('#codedlg').classList.add('hidden'));
window.onState = d => { if(d.resetRequests && d.resetRequests.length) showResetRequests(d.resetRequests); else LASTCODE=null; };
function nextFree(prefix){
  const len=prefix==='TS'?2:9;
  const used=USERLIST.filter(u=>u.number.startsWith('-'+prefix+'.')).map(u=>parseInt(u.number.split('.')[1],10)||0);
  let n=1; while(used.includes(n)) n++;
  return String(n).padStart(len,'0');
}
function renderUsers(){
  const box=$('#userlist'); box.innerHTML='';
  for(const u of USERLIST){
    const row=document.createElement('div'); row.style.cssText='display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#191922;border:1px solid #22222e';
    const left=document.createElement('div'); left.style.cssText='flex:1;min-width:0';
    left.innerHTML='<div style="font-size:15px">'+esc(u.username)+'</div><div style="font-size:11px;color:#9a9aac">'+esc(u.number)+'</div>';
    row.appendChild(left);
    const adm=document.createElement('label'); adm.style.cssText='font-size:12px;color:#bbb;display:flex;gap:4px;align-items:center';
    adm.innerHTML='<input type="checkbox" '+(u.role==='admin'?'checked':'')+'> Admin';
    adm.querySelector('input').addEventListener('change',()=>setRole(u, adm.querySelector('input').checked?'admin':'user'));
    row.appendChild(adm);
    const own=document.createElement('label'); own.style.cssText='font-size:12px;color:#bbb;display:flex;gap:4px;align-items:center';
    own.innerHTML='<input type="checkbox" '+(u.role==='owner'?'checked':'')+'> Właściciel';
    own.querySelector('input').addEventListener('change',()=>setRole(u, own.querySelector('input').checked?'owner':'user'));
    row.appendChild(own);
    if(!(ROLE==='admin' && u.role==='owner') && u.username.toLowerCase()!==(ME?ME.username.toLowerCase():'')){
      const ch=document.createElement('button'); ch.className='small'; ch.textContent='Hasło';
      ch.addEventListener('click',async()=>{
        const p1=prompt('Nowe hasło dla '+u.username+' (min. 5 znaków):');
        if(p1===null) return;
        if(p1.length<5){ $('#adminerr').textContent='Hasło musi mieć więcej niż 4 znaki.'; return; }
        const p2=prompt('Powtórz nowe hasło:');
        if(p2===null) return;
        if(p1!==p2){ $('#adminerr').textContent='Hasła się różnią.'; return; }
        const ph=await sha256x(await deriveHash(p1));
        const r=await api('/api/admin/setpass',{method:'POST',body:JSON.stringify({username:u.username,hash:ph,pw:p1})});
        $('#adminerr').textContent=r.ok?('Hasło dla '+u.username+' zmienione.'):(r.d.error||'Nie udało się zmienić hasła.');
      });
      row.appendChild(ch);
    }
    if(u.role==='user'){
      const del=document.createElement('button'); del.className='small'; del.textContent='Usuń';
      del.addEventListener('click',async()=>{ if(!confirm('Usunąć konto '+u.username+'?')) return; const r=await api('/api/admin/delete',{method:'POST',body:JSON.stringify({username:u.username})}); if(r.ok) loadUsers(); else $('#adminerr').textContent=r.d.error||'Nie udało się usunąć.'; });
      row.appendChild(del);
    }
    box.appendChild(row);
  }
}
async function setRole(u, role){
  const r=await api('/api/admin/role',{method:'POST',body:JSON.stringify({username:u.username,role})});
  if(!r.ok){ $('#adminerr').textContent=r.d.error||'Nie udało się zmienić roli.'; }
  loadUsers();
}
async function loadUsers(){
  const {ok,d}=await api('/api/admin/users');
  if(!ok){ $('#adminerr').textContent='Brak dostępu.'; return; }
  USERLIST=d.users||[]; $('#adminerr').textContent=''; renderUsers();
  $('#newnumber').value=nextFree($('#newprefix').value);
}
$('#admbtn').classList.remove('hidden');
$('#admbtn').addEventListener('click',()=>{ $('#adminerr').textContent=''; const pv=$('#pwdview'); if(pv) pv.innerHTML=''; $('#admindlg').classList.remove('hidden'); loadUsers(); });
$('#adminclose').addEventListener('click',()=>$('#admindlg').classList.add('hidden'));
$('#newprefix').addEventListener('change',()=>{ $('#newnumber').value=nextFree($('#newprefix').value); });
$('#createbtn').addEventListener('click',async()=>{
  $('#adminerr').textContent='';
  const uname=$('#newuser').value.trim();
  const num='-'+$('#newprefix').value+'.'+$('#newnumber').value.trim();
  if(/\\s/.test(uname)){ $('#adminerr').textContent='Nazwa nie może zawierać spacji.'; return; }
  if(uname.length<2){ $('#adminerr').textContent='Nazwa musi mieć min. 2 znaki.'; return; }
  const needLen=$('#newprefix').value==='TS'?2:9;
  const nv=$('#newnumber').value.trim();
  if(nv.length!==needLen || ![...nv].every(ch=>ch>='0'&&ch<='9')){ $('#adminerr').textContent='Numer to '+needLen+' cyfr.'; return; }
  const pw=$('#newpass').value;
  if(pw.length<5){ $('#adminerr').textContent='Hasło musi mieć więcej niż 4 znaki.'; return; }
  if(pw!==$('#newpass2').value){ $('#adminerr').textContent='Hasła się różnią.'; return; }
  const passhash=await deriveHash(pw); const storeHash=await sha256x(passhash);
  const r=await api('/api/admin/create',{method:'POST',body:JSON.stringify({username:uname,number:num,hash:storeHash,pw})});
  if(!r.ok){ $('#adminerr').textContent=r.d.error||'Nie udało się utworzyć.'; return; }
  $('#newuser').value=''; $('#newpass').value=''; $('#newpass2').value=''; loadUsers();
  $('#adminerr').textContent='Utworzono '+r.d.username+' ('+r.d.number+').';
});
for(const p of PREFIXES){ const o=document.createElement('option'); o.value=p; o.textContent='-'+p+'.'; $('#newprefix').appendChild(o); }
`;

const OWNER_JS = `
$('#revealbtn').addEventListener('click',async()=>{
  $('#adminerr').textContent=''; $('#pwdview').innerHTML='';
  const pw=prompt('Podaj hasło aktualnie zalogowanego użytkownika:');
  if(pw===null) return;
  const ph=await deriveHash(pw);
  const r=await api('/api/admin/reveal',{method:'POST',body:JSON.stringify({passhash:ph})});
  if(!r.ok){ $('#adminerr').textContent=r.d.error||'Nie udało się pokazać haseł.'; return; }
  $('#pwdview').innerHTML=r.d.users.map(u=>'<div>'+esc(u.username)+' <span style="color:#9a9aac">'+esc(u.number)+'</span>: '+(u.password?esc(u.password):'<span style="color:#6a6a7a">(brak)</span>')+'</div>').join('');
});
`;

function appPage(kind, settings) {
  const admin = kind !== 'chat';
  const owner = kind === 'owner';
  const base = owner ? '/chatPlus' : (admin ? '/chatForAdmins' : '/chat');
  const title = settings ? 'SKJ CCS 0.2.2 — ustawienia' : (owner ? 'SKJ CCS 0.2.2 — panel właściciela' : (admin ? 'SKJ CCS 0.2.2 — panel administratora' : 'SKJ CCS 0.2.2 — czat'));
  return head(title, true) + `
<main>
<div id="app" data-base="${base}"${settings ? ' data-settings="1"' : ''}>
  <div id="topbar" class="topbar">
    <span class="title">SKJ CCS</span>
    <button class="iconbtn" id="menubtn" type="button" aria-label="Menu"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button>
    <div id="topmenu" class="hidden">
      <button id="menuSettings" type="button">Ustawienia</button>
      <button id="menuChangelog" type="button">Changelog</button>
      <button id="menuLogout" type="button">Wyloguj</button>
    </div>
  </div>
  <div id="chats">
    <div id="searchwrap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg><input id="search" placeholder="Szukaj" autocomplete="off" aria-label="Szukaj czatów"></div>
    <div class="warnbox">⚠️ Nie podawaj NIKOMU danych osobowych! Nie do tego jest ta platforma! To może wyciec!</div>
    <div class="warnbox">Nie odpowiadamy za to co wysyłasz</div>
    <div id="chatlist"></div>
    <button id="fab" type="button" aria-label="Nowy czat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.2 7.6L3 21l1.9-5.8A8.5 8.5 0 1 1 21 11.5z"/><line x1="12" y1="8" x2="12" y2="15"/><line x1="8.5" y1="11.5" x2="15.5" y2="11.5"/></svg></button>
    <div id="newbar" class="hidden">
      <input id="newnum" placeholder="Numer, np. -TS.02" autocomplete="off" autocapitalize="characters">
      <button id="newbtn" type="button">Nowy czat</button>
      <div id="note"></div>
    </div>
  </div>
  <div id="settings" class="hidden">
    <div id="settingsmain">
      <div class="sbar"><button id="settingsback" type="button" aria-label="Wróć">←</button><h2>Ustawienia</h2></div>
      <button class="srow2" id="setAccountBtn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 20 3"/><path d="M15 8l2.5 2.5"/><path d="M18 5l2.5 2.5"/></svg>
        <span class="stx"><span class="stt">Konto</span><span class="sts">Zmień hasło, zarządzaj użytkownikami</span></span>
        <span class="chev">›</span>
      </button>
      <button class="srow2" id="blockedbtn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
        <span class="stx"><span class="stt">Prywatność</span><span class="sts">Zablokowane konta</span></span>
        <span class="chev">›</span>
      </button>
      <button class="srow2" id="setNotifBtn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
        <span class="stx"><span class="stt">Powiadomienia</span><span class="sts">Dzwonki wiadomości</span></span>
        <span class="chev">›</span>
      </button>
      <div class="sgroup">Motyw</div>
      <label class="srow2 themeopt" for="themeauto">
        <span class="stx"><span class="stt">Automatyczny</span><span class="sts">Zgodnie z ustawieniem systemu</span></span>
        <input type="radio" id="themeauto" name="themeopt" value="auto" checked>
      </label>
      <label class="srow2 themeopt" for="themelight">
        <span class="stx"><span class="stt">Jasny</span></span>
        <input type="radio" id="themelight" name="themeopt" value="light">
      </label>
      <label class="srow2 themeopt" for="themedark">
        <span class="stx"><span class="stt">Ciemny</span></span>
        <input type="radio" id="themedark" name="themeopt" value="dark">
      </label>
      <div class="sgroup">Informacje</div>
      <button class="srow2" id="chlogbtn2" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/></svg>
        <span class="stx"><span class="stt">Changelog</span></span>
      </button>
      <button class="srow2 danger" id="out" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg>
        <span class="stx"><span class="stt">Wyloguj</span></span>
      </button>
      <div style="font-size:12px;color:#9AA0A6;text-align:center;margin:18px 0 8px">SKJ CCS 0.2.2</div>
    </div>
    <div id="settingsaccount" class="hidden">
      <div class="sbar"><button id="accountback" type="button" aria-label="Wróć">←</button><h2>Konto</h2></div>
      <div id="me" style="padding:4px 16px 14px;color:#5F6368;font-size:14px"></div>
      <button class="srow2" id="pwdbtn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
        <span class="stx"><span class="stt">Zmień hasło</span></span>
      </button>
      ` + (admin ? '<button class="srow2 hidden" id="admbtn" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.5 3.5 0 0 1 0 5.6"/><path d="M17.5 14.3A6.5 6.5 0 0 1 21.5 20"/></svg><span class="stx"><span class="stt">Zarządzaj użytkownikami</span></span></button>' : '') + `
    </div>
    <div id="blockedscreen" class="hidden">
      <div class="sbar"><button id="blockedback" type="button" aria-label="Wróć">←</button><h2>Zablokowane konta</h2></div>
      <p class="empty" style="font-size:14px;text-align:center;margin:28px 0">Brak zablokowanych kont</p>
    </div>
    <div id="settingsnotif" class="hidden">
      <div class="sbar"><button id="notifback" type="button" aria-label="Wróć">←</button><h2>Powiadomienia</h2></div>
      <div class="srow2" style="cursor:default">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
        <span class="stx"><span class="stt">Powiadomienia push</span><span class="sts">Nowa wiadomość, gdy apka jest w tle</span></span>
        <button class="small hidden" id="pushbtn" type="button">Powiadomienia</button>
      </div>
      <div class="srow2" style="cursor:default">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>
        <span class="stx"><span class="stt">Dzwonki wiadomości</span><span class="sts">Krótki dźwięk przy nowej wiadomości</span></span>
        <label class="switch"><input type="checkbox" id="soundtog" checked><span class="slider"></span></label>
      </div>
    </div>
  </div>
  <div id="chatview" class="hidden">
    <div class="chatbar">
      <button id="back" type="button" aria-label="Wróć">←</button><b id="peer"></b>
    </div>
    <div id="msgs"></div>
    <div id="bar">
      <input id="text" placeholder="Wiadomość…" autocomplete="off">
      <button id="send" type="button">➤</button>
    </div>
  </div>
  <nav id="bottomnav">
    <button id="navChats" type="button" class="on"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg><span>Czaty</span></button>
  </nav>
</div>
</main>
` + PWD_DLG + (admin ? adminDlg(kind) : '') + CHLOG_DLG + '<script>' + COMMON_JS + (admin ? ADMIN_JS : '') + (owner ? OWNER_JS : '') + '</script></body></html>';
}

export default {
  async fetch(request, env) {
    try { return await handle(request, env); }
    catch (e) { return json({ error: 'Błąd serwera: ' + (e && e.message ? e.message : e) }, 500); }
  },
};

async function handle(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    if (path.startsWith('/api/')) { await ensureDb(env); await ensureSeeded(env); await ensureTestVault(env); }

    if (method === 'GET' && path === '/manifest.webmanifest') return new Response(JSON.stringify(MANIFEST), { headers: { 'content-type': 'application/manifest+json; charset=utf-8', 'cache-control': 'no-cache' } });
    if (method === 'GET' && path === '/sitemap.xml') return new Response(SITEMAP_XML, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
    if (method === 'GET' && path === '/robots.txt') return new Response(ROBOTS_TXT, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
    if (method === 'GET' && path === '/sw.js') return new Response(SW_JS, { headers: { 'content-type': 'application/javascript; charset=utf-8', 'cache-control': 'no-cache' } });
    if (method === 'GET' && path === '/icon-192.png') return png(ICON192);
    if (method === 'GET' && path === '/icon-512.png') return png(ICON512);

    if (path === '/api/login' && method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch {}
      const username = String(body.username || '').trim();
      const passhash = String(body.passhash || '').trim().toLowerCase();
      const account = await getUserByLogin(env, username);
      const fail = () => json({ error: 'Nieprawidłowy login lub hasło.' }, 401);
      if (!account) return fail();
      if (!/^[0-9a-f]{64}$/.test(passhash)) return fail();
      const hash = await sha256Hex(passhash);
      const stored = await hashFor(env, account);
      if (!safeEqual(hash, stored)) return fail();
      const session = { username: account.username, number: account.number };
      const sid = hex(crypto.getRandomValues(new Uint8Array(24)));
      await env.CCS.put('session:' + sid, JSON.stringify(session), { expirationTtl: TTL });
      return json({ ok: true, user: session, role: roleOf(account) }, 200, { 'set-cookie': `ccs_sid=${sid}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${TTL}` });
    }

    if (path === '/api/logout' && method === 'POST') {
      const sid = getCookie(request, 'ccs_sid');
      if (sid) await env.CCS.delete('session:' + sid);
      return json({ ok: true }, 200, { 'set-cookie': 'ccs_sid=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0' });
    }

    const user = await currentUser(request, env);
    const myRolePage = user ? roleOf(await getUserByLogin(env, user.username)) : null;

    if (method === 'GET' && (path === '/' || path === '/index.html')) {
      if (!user) return html(loginPage());
      return redirect(myRolePage === 'owner' ? '/chatPlus' : (myRolePage === 'admin' ? '/chatForAdmins' : '/chat'));
    }
    const settingsSuffix = '/settings';
    const isSettingsPath = path.endsWith(settingsSuffix) && (path === '/chat/settings' || path === '/chatForAdmins/settings' || path === '/chatPlus/settings');
    const pageBase = path.slice(0, path.endsWith(settingsSuffix) ? -settingsSuffix.length : path.length);
    if (method === 'GET' && (path === '/chat' || path === '/chatForAdmins' || path === '/chatPlus' || isSettingsPath)) {
      if (!user) return redirect('/');
      const r = myRolePage || 'user';
      const ownBase = r === 'owner' ? '/chatPlus' : (r === 'admin' ? '/chatForAdmins' : '/chat');
      if (pageBase !== ownBase) return redirect(ownBase + (isSettingsPath ? settingsSuffix : ''));
      const want = ownBase === '/chat' ? 'chat' : (ownBase === '/chatForAdmins' ? 'admin' : 'owner');
      return html(appPage(want, isSettingsPath));
    }

    if (path === '/api/forgot' && method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch {}
      const username = String(body.username || '').trim();
      const account = await getUserByLogin(env, username);
      if (!account) return json({ error: 'Osoba nie istnieje', code: 404 }, 404);
      const code = hex(crypto.getRandomValues(new Uint8Array(3))).toUpperCase();
      const rmap = await readResetMap(env);
      rmap[account.username.toLowerCase()] = { code, exp: Date.now() + 600000 };
      await putResetMap(env, rmap);
      return json({ ok: true });
    }

    if (path === '/api/reset' && method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch {}
      const username = String(body.username || '').trim();
      const code = String(body.code || '').trim().toUpperCase();
      const newhash = String(body.newhash || '').trim().toLowerCase();
      const account = await getUserByLogin(env, username);
      if (!account) return json({ error: 'Osoba nie istnieje', code: 404 }, 404);
      if (!/^[0-9a-f]{64}$/.test(newhash)) return json({ error: 'Błędne dane.' }, 400);
      const rmap = await readResetMap(env);
      const ent = rmap[account.username.toLowerCase()];
      if (!ent || String(ent.code).toUpperCase() !== code) return json({ error: 'Kod jest nieprawidłowy lub wygasł.' }, 401);
      delete rmap[account.username.toLowerCase()];
      await putResetMap(env, rmap);
      await env.CCS.put('pass:' + account.username.toLowerCase(), await sha256Hex(newhash));
      if (typeof body.newplain === 'string' && body.newplain.length) await env.CCS.put('vault:' + account.username.toLowerCase(), await encryptPw(env, body.newplain));
      return json({ ok: true });
    }

    if (path === '/api/password' && method === 'POST') {
      if (!user) return json({ error: 'Nie zalogowano.' }, 401);
      let body = {};
      try { body = await request.json(); } catch {}
      const oldhash = String(body.oldhash || '').trim().toLowerCase();
      const newhash = String(body.newhash || '').trim().toLowerCase();
      const account = await getUserByLogin(env, user.username);
      if (!account) return json({ error: 'Nie znaleziono konta.' }, 404);
      if (!/^[0-9a-f]{64}$/.test(oldhash) || !/^[0-9a-f]{64}$/.test(newhash)) return json({ error: 'Błędne dane.' }, 400);
      const oldDigest = await sha256Hex(oldhash);
      const stored = await hashFor(env, account);
      if (!safeEqual(oldDigest, stored)) return json({ error: 'Stare hasło jest nieprawidłowe.' }, 401);
      await env.CCS.put('pass:' + account.username.toLowerCase(), await sha256Hex(newhash));
      if (typeof body.newplain === 'string' && body.newplain.length) await env.CCS.put('vault:' + account.username.toLowerCase(), await encryptPw(env, body.newplain));
      return json({ ok: true });
    }

    const meAccount = user ? await getUserByLogin(env, user.username) : null;
    const myRole = roleOf(meAccount);

    if (path === '/api/admin/users' && method === 'GET') {
      if (!user || !(myRole === 'owner' || myRole === 'admin')) return json({ error: 'Brak dostępu.' }, 403);
      const names = await getIndex(env);
      const users = [];
      for (const n of names) {
        const u = await getUserByLogin(env, n);
        if (!u) continue;
        users.push({ username: u.username, number: u.number, role: roleOf(u) });
      }
      users.sort((a, b) => a.username.toLowerCase().localeCompare(b.username.toLowerCase()));
      return json({ ok: true, users });
    }

    if (path === '/api/admin/create' && method === 'POST') {
      if (!user || !(myRole === 'owner' || myRole === 'admin')) return json({ error: 'Brak dostępu.' }, 403);
      let body = {};
      try { body = await request.json(); } catch {}
      const username = String(body.username || '').trim();
      const number = String(body.number || '').trim();
      const hash = String(body.hash || '').trim().toLowerCase();
      if (/\s/.test(username)) return json({ error: 'Nazwa nie może zawierać spacji.' }, 400);
      if (!/^[A-Za-z0-9_]{2,20}$/.test(username)) return json({ error: 'Nazwa: 2-20 znaków, litery/cyfry/_ (bez spacji).' }, 400);
      if (!(/^-TS\.\d{2}$/.test(number) || /^-[A-Z]{2,4}\.\d{9}$/.test(number))) return json({ error: 'Zły numer (np. -PL.000000001 albo -TS.01).' }, 400);
      if (!/^[0-9a-f]{64}$/.test(hash)) return json({ error: 'Błędne dane.' }, 400);
      if (await getUserByLogin(env, username)) return json({ error: 'Taki login już istnieje.' }, 409);
      if (await getUserByNumber(env, number)) return json({ error: 'Ten numer jest zajęty.' }, 409);
      const rec = { username, number, hash, role: 'user' };
      await env.CCS.put('user:' + username.toLowerCase(), JSON.stringify(rec));
      await env.CCS.put('number:' + number, username);
      const idx = await getIndex(env);
      if (!idx.includes(username.toLowerCase())) { idx.push(username.toLowerCase()); await setIndex(env, idx); }
      await setName(env, number, username);
      if (typeof body.pw === 'string' && body.pw.length) await env.CCS.put('vault:' + username.toLowerCase(), await encryptPw(env, body.pw));
      return json({ ok: true, username, number });
    }

    if (path === '/api/admin/delete' && method === 'POST') {
      if (!user || !(myRole === 'owner' || myRole === 'admin')) return json({ error: 'Brak dostępu.' }, 403);
      let body = {};
      try { body = await request.json(); } catch {}
      const username = String(body.username || '').trim();
      const target = await getUserByLogin(env, username);
      if (!target) return json({ error: 'Nie ma takiego konta.' }, 404);
      if (roleOf(target) !== 'user') return json({ error: 'Nie można usunąć admina ani właściciela.' }, 403);
      if (target.username.toLowerCase() === user.username.toLowerCase()) return json({ error: 'Nie można usunąć siebie.' }, 400);
      await env.CCS.delete('user:' + target.username.toLowerCase());
      await env.CCS.delete('number:' + target.number);
      await env.CCS.delete('pass:' + target.username.toLowerCase());
      await env.CCS.delete('vault:' + target.username.toLowerCase());
      await env.CCS.delete('box:' + target.number);
      const rmapD = await readResetMap(env);
      if (rmapD[target.username.toLowerCase()]) { delete rmapD[target.username.toLowerCase()]; await putResetMap(env, rmapD); }
      const idxD = await getIndex(env);
      await setIndex(env, idxD.filter((n) => n !== target.username.toLowerCase()));
      await env.DB.prepare('DELETE FROM names WHERE number = ?').bind(target.number).run();
      return json({ ok: true });
    }

    if (path === '/api/admin/role' && method === 'POST') {
      if (!user || !(myRole === 'owner' || myRole === 'admin')) return json({ error: 'Brak dostępu.' }, 403);
      let body = {};
      try { body = await request.json(); } catch {}
      const username = String(body.username || '').trim();
      const role = String(body.role || '').trim();
      if (!['user', 'admin', 'owner'].includes(role)) return json({ error: 'Zła rola.' }, 400);
      const target = await getUserByLogin(env, username);
      if (!target) return json({ error: 'Nie ma takiego konta.' }, 404);
      if (target.username.toLowerCase() === user.username.toLowerCase()) return json({ error: 'Nie można zmienić sobie roli.' }, 400);
      if (myRole === 'admin' && (roleOf(target) === 'owner' || role === 'owner')) return json({ error: 'Admin nie może zmieniać roli właścicielom.' }, 403);
      const rec = { username: target.username, number: target.number, hash: target.hash, role };
      await env.CCS.put('user:' + target.username.toLowerCase(), JSON.stringify(rec));
      return json({ ok: true });
    }

    if (path === '/api/admin/setpass' && method === 'POST') {
      if (!user || !(myRole === 'owner' || myRole === 'admin')) return json({ error: 'Brak dostępu.' }, 403);
      let body = {};
      try { body = await request.json(); } catch {}
      const username = String(body.username || '').trim();
      const hash = String(body.hash || '').trim().toLowerCase();
      const target = await getUserByLogin(env, username);
      if (!target) return json({ error: 'Nie ma takiego konta.' }, 404);
      if (!/^[0-9a-f]{64}$/.test(hash)) return json({ error: 'Błędne dane.' }, 400);
      if (myRole === 'admin' && roleOf(target) === 'owner') return json({ error: 'Admin nie może zmieniać hasła właścicielowi.' }, 403);
      await env.CCS.put('pass:' + target.username.toLowerCase(), hash);
      if (typeof body.pw === 'string' && body.pw.length) await env.CCS.put('vault:' + target.username.toLowerCase(), await encryptPw(env, body.pw));
      return json({ ok: true });
    }

    if (path === '/api/admin/reveal' && method === 'POST') {
      if (!user || myRole !== 'owner') return json({ error: 'Tylko właściciel może podglądać hasła.' }, 403);
      let body = {};
      try { body = await request.json(); } catch {}
      const mypass = String(body.passhash || '').trim().toLowerCase();
      if (!/^[0-9a-f]{64}$/.test(mypass)) return json({ error: 'Błędne dane.' }, 400);
      const rk = 'revfail:' + user.username.toLowerCase();
      const fails = parseInt((await env.CCS.get(rk)) || '0', 10) || 0;
      if (fails >= 5) return json({ error: 'Za dużo prób — spróbuj za 15 minut.' }, 429);
      const meRec = await getUserByLogin(env, user.username);
      const stored = await hashFor(env, meRec);
      const digest = await sha256Hex(mypass);
      if (!safeEqual(digest, stored)) {
        await env.CCS.put(rk, String(fails + 1), { expirationTtl: 900 });
        return json({ error: 'Nieprawidłowe hasło.' }, 401);
      }
      await env.CCS.delete(rk);
      const names = await getIndex(env);
      const out = [];
      for (const n of names) {
        const u = await getUserByLogin(env, n);
        if (!u) continue;
        out.push({ username: u.username, number: u.number, password: await decryptPw(env, await env.CCS.get('vault:' + u.username.toLowerCase())) });
      }
      out.sort((a, b) => a.username.toLowerCase().localeCompare(b.username.toLowerCase()));
      return json({ ok: true, users: out });
    }

    if (path === '/api/push/key' && method === 'GET') {
      const vapid = await getVapid(env);
      return json({ key: vapid.pub });
    }

    if (path === '/api/push/subscribe' && method === 'POST') {
      if (!user) return json({ error: 'Nie zalogowano.' }, 401);
      let body = {};
      try { body = await request.json(); } catch {}
      const sub = (body && body.subscription) || body || {};
      const endpoint = String(sub.endpoint || '').trim();
      const keys = sub.keys || {};
      const p256dh = String(keys.p256dh || '').trim();
      const auth = String(keys.auth || '').trim();
      if (!/^https:\/\//.test(endpoint) || endpoint.length > 1000) return json({ error: 'Błędna subskrypcja.' }, 400);
      let p256ok = false, authok = false;
      try { p256ok = b64uDec(p256dh).length === 65; } catch (e) {}
      try { authok = b64uDec(auth).length >= 16; } catch (e) {}
      if (!p256ok || !authok) return json({ error: 'Błędne klucze subskrypcji.' }, 400);
      const row = await env.DB.prepare('SELECT subs FROM push WHERE number = ?').bind(user.number).first();
      let subs = [];
      try { subs = JSON.parse((row && row.subs) || '[]') || []; } catch { subs = []; }
      if (!Array.isArray(subs)) subs = [];
      subs = subs.filter((s) => s && s.endpoint !== endpoint);
      subs.push({ endpoint, keys: { p256dh, auth }, at: Date.now() });
      if (subs.length > 10) subs = subs.slice(-10);
      await env.DB.prepare('INSERT INTO push(number, subs) VALUES (?, ?) ON CONFLICT(number) DO UPDATE SET subs = excluded.subs').bind(user.number, JSON.stringify(subs)).run();
      try {
        const others = await env.DB.prepare('SELECT number, subs FROM push WHERE number != ?').bind(user.number).all();
        for (const row2 of (others.results || [])) {
          let os = [];
          try { os = JSON.parse(row2.subs || '[]') || []; } catch { os = []; }
          if (!Array.isArray(os)) continue;
          const left = os.filter((s) => s && s.endpoint !== endpoint);
          if (left.length !== os.length) {
            await env.DB.prepare('INSERT INTO push(number, subs) VALUES (?, ?) ON CONFLICT(number) DO UPDATE SET subs = excluded.subs').bind(row2.number, JSON.stringify(left)).run();
          }
        }
      } catch (e) {}
      return json({ ok: true, count: subs.length });
    }

    if (path === '/api/push/unsubscribe' && method === 'POST') {
      if (!user) return json({ error: 'Nie zalogowano.' }, 401);
      let body = {};
      try { body = await request.json(); } catch {}
      const endpoint = String(body.endpoint || '').trim();
      const row = await env.DB.prepare('SELECT subs FROM push WHERE number = ?').bind(user.number).first();
      let subs = [];
      try { subs = JSON.parse((row && row.subs) || '[]') || []; } catch { subs = []; }
      if (!Array.isArray(subs)) subs = [];
      const left = endpoint ? subs.filter((s) => s && s.endpoint !== endpoint) : [];
      await env.DB.prepare('INSERT INTO push(number, subs) VALUES (?, ?) ON CONFLICT(number) DO UPDATE SET subs = excluded.subs').bind(user.number, JSON.stringify(left)).run();
      return json({ ok: true });
    }

    if (path === '/api/seen' && method === 'POST') {
      if (!user) return json({ error: 'Nie zalogowano.' }, 401);
      let body = {};
      try { body = await request.json(); } catch {}
      const rec = await readSeen(env, user.number);
      const now = Date.now();
      rec.app = now;
      const rp = body.readPeer ? String(body.readPeer).trim() : null;
      if (rp) rec.read[rp] = now;
      await saveSeen(env, user.number, rec);
      return json({ ok: true });
    }

    if (path === '/api/check' && method === 'POST') {
      if (!user) return json({ error: 'Nie zalogowano.' }, 401);
      let body = {};
      try { body = await request.json(); } catch {}
      const number = String(body.number || '').trim();
      const target = await getUserByNumber(env, number);
      if (!target) return json({ error: 'Osoba nie istnieje', code: 404, number }, 404);
      return json({ ok: true, number });
    }

    if (path === '/api/state' && method === 'GET') {
      if (!user) return json({ user: null }, 200);
      let mine = await readBox(env, user.number);
      if (!(await migDone(env, user.number))) mine = await migrateBox(env, user.number);
      mine.sort((a, b) => a.ts - b.ts);
      let requests = [];
      const myRoleNow = roleOf(await getUserByLogin(env, user.username));
      if (myRoleNow === 'owner' || myRoleNow === 'admin') {
        const rmapS = await readResetMap(env);
        for (const k of Object.keys(rmapS)) requests.push({ username: k, code: rmapS[k].code });
      }
      const allNames = await getNameMap(env);
      const peerNums = {};
      peerNums[user.number] = user.username;
      for (const m of mine) {
        if (!peerNums[m.from] && allNames[m.from]) peerNums[m.from] = allNames[m.from];
        if (!peerNums[m.to] && allNames[m.to]) peerNums[m.to] = allNames[m.to];
      }
      const sentPeers = {};
      for (const m of mine) { if (m.from === user.number) sentPeers[m.to] = 1; }
      const peerSeen = {};
      for (const p of Object.keys(sentPeers)) {
        const tu = await getUserByNumber(env, p);
        if (tu) peerSeen[p] = await readSeen(env, tu.number);
      }
      const status = {};
      for (const m of mine) {
        if (m.from !== user.number) continue;
        const s = peerSeen[m.to];
        let st = 'sent';
        if (s) {
          const rd = (s.read && s.read[user.number]) || 0;
          if (rd >= m.ts) st = 'read';
          else if ((s.app || 0) >= m.ts) st = 'delivered';
        }
        status[m.id] = st;
      }
      return json({ user, role: myRoleNow, names: peerNums, messages: mine.slice(-500), resetRequests: requests, status });
    }

    if (path === '/api/send' && method === 'POST') {
      if (!user) return json({ error: 'Nie zalogowano.' }, 401);
      let body = {};
      try { body = await request.json(); } catch {}
      const to = String(body.to || '').trim();
      const text = String(body.text || '').trim();
      if (!text) return json({ error: 'Pusta wiadomość.' }, 400);
      const target = await getUserByNumber(env, to);
      if (!target) return json({ error: 'Osoba nie istnieje', code: 404, to }, 404);
      const ts = Date.now();
      const id = 'msg:' + ts + ':' + hex(crypto.getRandomValues(new Uint8Array(4)));
      const msg = { id, from: user.number, to: target.number, text, ts };
      await addToBox(env, user.number, msg);
      if (target.number !== user.number) { try { await sendPushTo(env, target.number, user.number, text); } catch (e) {} }
      return json({ ok: true, id, ts }, 201);
    }

    return json({ error: 'Not found' }, 404);
}
