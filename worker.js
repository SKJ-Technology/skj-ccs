const SALT = 'skj-ccs-v1-salt';
const ITER = 150000;
const TTL = 172800; // 2 dni
// hash = sha256(pbkdf2-sha256(hasło, SALT, 150000))
// konta i książka adresowa siedzą w KV (user:<login>, number:<numer>); to tylko seed przy pierwszym uruchomieniu
const USERS_SEED = [
  { username: 'Test1', number: '-TS.01', hash: '9c48055a3d96d66a6df8586705d5b60b850d3aa09f3977f22effdfaf2e2aeb73' },
  { username: 'Test2', number: '-TS.02', hash: '9c48055a3d96d66a6df8586705d5b60b850d3aa09f3977f22effdfaf2e2aeb73' },
];
const ICON192 = 'iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAAAB00lEQVR42u3dwa2CUBCGUa+hA+uzADe0YwFsaM4WiB2YiZlMBu45BfgM78tl8QcZ637c4F93lwABISAEhIBAQAgIASEgEBACQkAICASEgBAQAgIBISAEhIAQEAgIASEgBAQCQkAICAGBgBAQAkJAICByLN2+0PZ6TPvPeL4/TiDcwkBACAgBISAQEAJCQAgIBESeUfm+sJl3rizd9jInEAJCQAgIAYGAEBACQkAgIAREY2lbWOXOdcbnp656fZxACAgBISAEBAJCQAgIAYGAEBCNLS5Bjcg+FdnLPBeGWxgICAEhIASEgEBACAgBISAIs4U14n1huIWBgBAQAkJAICAEhIAQEAgIASEgBAQCQkAICAEhIBAQAkJACAgEhIAQEAICASEgBISAQEAICAEhICbmNxIb8b4w3MJAQAgIASEgEBACQkAICAREKltYkcjOlfU5lXuZEwgBISAEhIBAQAgIASEgEBACorGx7kfZH8vag2bmuTDcwkBACAgBISAEBAJCQAgIAUFY6RYWMfNe1m3ncgIhIASEgEBACAgBISAQEAJCQJxcuy0MJxACAgEhIASEgEBACAgBISAQEAJCQAgIAYGAEBACQkAgIASEgBAQ/PQFSx8t3hj4mBwAAAAASUVORK5CYII=';
const ICON512 = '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';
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
const SW_JS = "const CACHE = 'skj-ccs-v1';\nself.addEventListener('install', (e) => { self.skipWaiting(); });\nself.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });\nself.addEventListener('fetch', (e) => {\n  if (e.request.method !== 'GET') return;\n  e.respondWith(\n    fetch(e.request).then((r) => {\n      const copy = r.clone();\n      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});\n      return r;\n    }).catch(() => caches.match(e.request))\n  );\n});\n";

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
    if (!(await env.CCS.get(uk))) await env.CCS.put(uk, JSON.stringify({ username: u.username, number: u.number, hash: u.hash }));
    if (!(await env.CCS.get('number:' + u.number))) await env.CCS.put('number:' + u.number, u.username);
  }
  await env.CCS.put('seed:v1', '1');
}
async function getUserByLogin(env, login) {
  const raw = await env.CCS.get('user:' + String(login || '').toLowerCase());
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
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
function png(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes, { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' } });
}
function html(body) {
  return new Response(body, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

const PAGE = `<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>SKJ CCS 0.1</title>
<meta name="theme-color" content="#0b0b0f">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icon-192.png">
<link rel="apple-touch-icon" href="/icon-192.png">
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;background:#0b0b0f;color:#e9e9f0;font:16px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
button,input,textarea{font:inherit}
button{cursor:pointer}
.hidden{display:none!important}
#login{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;padding:24px;gap:12px}
.logo{font-size:34px;font-weight:800;background:linear-gradient(135deg,#6ea8fe,#c084fc);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:#8a8a99;font-size:13px;margin:0 0 12px;text-align:center}
form.card{width:min(100%,360px);display:flex;flex-direction:column;gap:10px}
input{width:100%;padding:13px 14px;border-radius:12px;border:1px solid #2a2a36;background:#14141c;color:#eee;outline:none;font-size:16px}
input:focus{border-color:#6ea8fe}
.btn{padding:13px;border:0;border-radius:12px;background:linear-gradient(135deg,#6ea8fe,#c084fc);color:#111;font-weight:700}
.err{color:#ff8a8a;font-size:13px;min-height:18px;text-align:center}
#app{display:flex;flex-direction:column;height:100%}
header{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#101018;border-bottom:1px solid #22222e}
header b{flex:1;font-size:15px}
.num{color:#8a8a99;font-size:12px;font-weight:400;display:block}
.small{padding:8px 12px;border-radius:9px;border:1px solid #33333f;background:#191922;color:#bbb;font-size:13px}
#chats{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.row{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:#14141c;border:1px solid #22222e}
.row:active{background:#1b1b26}
.row .who{flex:1;min-width:0}
.row .who b{display:block;font-size:15px}
.row .who span{display:block;color:#8a8a99;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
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
#made{position:fixed;right:10px;bottom:6px;font-size:11px;color:#6a6a7a;letter-spacing:.2px}
</style></head><body>
<div id="login">
  <div class="logo">SKJ CCS</div>
  <p class="sub">Cheap Communication Service · wersja 0.1</p>
  <form class="card" id="lform">
    <input id="u" autocomplete="username" placeholder="Login" value="">
    <input id="p" type="password" autocomplete="current-password" placeholder="Hasło">
    <button class="btn" type="submit">Zaloguj</button>
    <button class="small" id="forgot" type="button" style="background:none;border:0;color:#8a8a99">Zapomniałem hasła 😭😭😭</button>
    <div class="err" id="lerr"></div>
  </form>
</div>
<div id="app" class="hidden">
  <header><b>SKJ CCS 0.1<span class="num" id="me"></span></b><button class="small" id="pwdbtn">Zmień hasło</button><button class="small" id="out">Wyloguj</button></header>
  <div id="chats">
    <div id="chatlist" style="display:flex;flex-direction:column;gap:8px"></div>
    <div class="newbar">
      <input id="newnum" placeholder="Numer, np. -TS.02" autocomplete="off" autocapitalize="characters">
      <button class="small" id="newbtn" type="button">Nowy czat</button>
    </div>
    <div id="note"></div>
  </div>
  <div id="chatview" class="hidden">
    <div style="display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid #22222e;background:#101018">
      <button class="small" id="back">←</button><b id="peer" style="font-size:15px"></b>
    </div>
    <div id="msgs"></div>
    <div id="bar">
      <input id="text" placeholder="Wiadomość…" autocomplete="off">
      <button id="send" type="button">➤</button>
    </div>
  </div>
</div>
<div id="pwddlg" class="hidden" style="position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px">
  <div style="width:min(100%,360px);background:#14141c;border:1px solid #2a2a36;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:10px">
    <b style="font-size:16px">Zmień hasło</b>
    <input id="oldpw" type="password" autocomplete="current-password" placeholder="Stare hasło">
    <input id="newpw" type="password" autocomplete="new-password" placeholder="Nowe hasło (min. 5 znaków)">
    <input id="newpw2" type="password" autocomplete="new-password" placeholder="Powtórz nowe hasło">
    <button class="btn" id="pwdok" type="button">Zmień</button>
    <button class="small" id="pwdcancel" type="button">Anuluj</button>
    <div class="err" id="pwderr"></div>
  </div>
</div>
<div id="recdlg" class="hidden" style="position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px">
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
</div>
<div id="codedlg" class="hidden" style="position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px">
  <div style="width:min(100%,360px);background:#14141c;border:1px solid #2a2a36;border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:10px;text-align:center">
    <b style="font-size:16px">Prośby o reset hasła</b>
    <div style="font-size:14px;color:#bbb">Ktoś zapomniał hasła. Kod dla konta:</div>
    <div id="codeval" style="font-size:30px;font-weight:800;letter-spacing:4px;color:#c084fc"></div>
    <button class="small" id="codeclose" type="button">Zamknij</button>
  </div>
</div>
<div id="made">Made with Pally</div>
<script>
const $=s=>document.querySelector(s);
let ME=null, PEER=null, MSGS=[], PENDING=[], RECUSER=null, LASTCODE=null;
function showResetRequests(reqs){
  const sig=reqs.map(r=>r.username+':'+r.code).join(',');
  if(LASTCODE===sig && !$('#codedlg').classList.contains('hidden')) return;
  LASTCODE=sig;
  $('#codeval').innerHTML=reqs.map(r=>'<div style="font-size:16px;color:#8a8a99">'+r.username+'</div><div>'+r.code+'</div>').join('<div style="height:10px"></div>');
  $('#codedlg').classList.remove('hidden');
}
$('#codeclose').addEventListener('click',()=>$('#codedlg').classList.add('hidden'));
function loadPending(){ try{ PENDING=JSON.parse(localStorage.getItem('ccs_pending_'+ME.number)||'[]'); }catch(e){ PENDING=[]; } }
function savePending(){ try{ localStorage.setItem('ccs_pending_'+ME.number, JSON.stringify(PENDING)); }catch(e){} }
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
async function api(path,opt){const r=await fetch(path,{headers:{'content-type':'application/json'},...opt});const d=await r.json().catch(()=>({}));return {ok:r.ok,status:r.status,d}}
function time(ts){return new Date(ts).toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'})}
function partner(m){ return m.from===ME.number ? m.to : m.from; }
function peers(){
  const list=[];
  for(const m of MSGS){ const p = partner(m); if(!list.includes(p)) list.push(p); }
  return list;
}
function renderList(){
  const box=$('#chatlist'); box.innerHTML='';
  const ps=peers();
  for(const p of ps){
    const last=[...MSGS].reverse().find(m=>partner(m)===p);
    const row=document.createElement('div'); row.className='row';
    row.innerHTML='<div class="who"><b>'+esc(p)+'</b><span>'+esc(last?last.text:'')+'</span></div><span style="color:#6a6a7a;font-size:11px">'+(last?time(last.ts):'')+'</span>';
    row.addEventListener('click',()=>openChat(p));
    box.appendChild(row);
  }
  if(!ps.length) box.innerHTML='<p style="color:#8a8a99;font-size:13px;text-align:center;margin:16px 0">Brak czatów. Wpisz numer i zrób nowy czat.</p>';
}
function renderChat(){
  const m=$('#msgs'); m.innerHTML='';
  for(const x of MSGS){
    if(partner(x)!==PEER) continue;
    const el=document.createElement('div');
    el.className='msg '+(x.from===ME.number?'out':'in');
    el.innerHTML=esc(x.text)+'<span class="meta">'+time(x.ts)+'</span>';
    m.appendChild(el);
  }
  m.scrollTop=m.scrollHeight;
}
function openChat(p){ PEER=p; $('#peer').textContent=p; $('#chatview').classList.remove('hidden'); $('#chats').classList.add('hidden'); renderChat(); }
function backToList(){ PEER=null; $('#chatview').classList.add('hidden'); $('#chats').classList.remove('hidden'); renderList(); }
async function refresh(){
  const {ok,d}=await api('/api/state');
  if(!ok){showLogin();return;}
  if(!ME || ME.number!==d.user.number) loadPending();
  ME=d.user; MSGS=(d.messages||[]).slice();
  const ids={}; for(const m of MSGS) ids[m.id]=1;
  PENDING=PENDING.filter(p=>!ids[p.id]);
  for(const p of PENDING) MSGS.push(p);
  MSGS.sort((a,b)=>a.ts-b.ts);
  savePending();
  $('#me').textContent=' · '+d.user.number+' ('+d.user.username+')';
  if(d.resetRequests && d.resetRequests.length){ showResetRequests(d.resetRequests); } else { LASTCODE=null; }
  if(PEER) renderChat(); else renderList();
}
function showLogin(){$('#app').classList.add('hidden');$('#login').classList.remove('hidden')}
function showApp(){$('#login').classList.add('hidden');$('#app').classList.remove('hidden');refresh()}
const SALT='skj-ccs-v1-salt', ITER=150000;
async function deriveHash(pw){
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(SALT),iterations:ITER,hash:'SHA-256'},key,256);
  return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
$('#lform').addEventListener('submit',async e=>{
  e.preventDefault();$('#lerr').textContent='';
  const user=$('#u').value.trim(); const pw=$('#p').value;
  let passhash='';
  try{ passhash=await deriveHash(pw); }catch(err){ $('#lerr').textContent='Przeglądarka nie obsługuje bezpiecznego logowania.'; return; }
  const {ok,d}=await api('/api/login',{method:'POST',body:JSON.stringify({username:user,passhash})});
  if(ok){$('#p').value='';showApp();} else $('#lerr').textContent=d.error||'Nie udało się zalogować.';
});
$('#out').addEventListener('click',async()=>{await api('/api/logout',{method:'POST',body:'{}'});backToList();showLogin()});
$('#pwdbtn').addEventListener('click',()=>{ $('#pwderr').textContent=''; $('#oldpw').value=''; $('#newpw').value=''; $('#newpw2').value=''; $('#pwddlg').classList.remove('hidden'); });
$('#pwdcancel').addEventListener('click',()=>$('#pwddlg').classList.add('hidden'));
$('#pwdok').addEventListener('click',async()=>{
  $('#pwderr').textContent='';
  const oldpw=$('#oldpw').value, newpw=$('#newpw').value;
  if(newpw.length<5){ $('#pwderr').textContent='Nowe hasło musi mieć więcej niż 4 znaki.'; return; }
  if(newpw!==$('#newpw2').value){ $('#pwderr').textContent='Nowe hasła się różnią.'; return; }
  const oldhash=await deriveHash(oldpw), newhash=await deriveHash(newpw);
  const {ok,d}=await api('/api/password',{method:'POST',body:JSON.stringify({oldhash,newhash})});
  if(!ok){ $('#pwderr').textContent=d.error||'Nie udało się zmienić hasła.'; return; }
  $('#pwddlg').classList.add('hidden');
});
$('#forgot').addEventListener('click',async()=>{
  $('#lerr').textContent='';
  RECUSER=$('#u').value.trim();
  if(!RECUSER){ $('#lerr').textContent='Wpisz login, żeby odzyskać hasło.'; return; }
  const {ok,status}=await api('/api/forgot',{method:'POST',body:JSON.stringify({username:RECUSER})});
  if(!ok){ $('#lerr').textContent=status===404?'Osoba nie istnieje':'Nie udało się'; return; }
  $('#reccodein').value=''; $('#recnew').value=''; $('#recnew2').value=''; $('#recerr').textContent='';
  $('#recmsg').textContent='Kod pojawi się na koncie Test1. Wpisz go tu i ustaw nowe hasło.';
  $('#recdlg').classList.remove('hidden');
});
$('#recok').addEventListener('click',async()=>{
  $('#recerr').textContent='';
  const newpw=$('#recnew').value;
  if(newpw.length<5){ $('#recerr').textContent='Nowe hasło musi mieć więcej niż 4 znaki.'; return; }
  if(newpw!==$('#recnew2').value){ $('#recerr').textContent='Nowe hasła się różnią.'; return; }
  const newhash=await deriveHash(newpw);
  const {ok,d}=await api('/api/reset',{method:'POST',body:JSON.stringify({username:RECUSER,code:$('#reccodein').value.trim(),newhash})});
  if(!ok){ $('#recerr').textContent=d.error||'Nie udało się ustawić hasła.'; return; }
  $('#recdlg').classList.add('hidden');
  $('#lerr').textContent='Hasło zmienione — zaloguj się nowym.';
});
$('#reccancel').addEventListener('click',()=>$('#recdlg').classList.add('hidden'));
$('#back').addEventListener('click',backToList);
$('#newbtn').addEventListener('click',async()=>{
  $('#note').textContent='';
  const num=$('#newnum').value.trim().split(' ').join('');
  if(!num) return;
  const {ok,status}=await api('/api/check',{method:'POST',body:JSON.stringify({number:num})});
  if(!ok){$('#note').textContent=(status===404?'Error 404 · Osoba nie istnieje: ':'Błąd: ')+num;return;}
  $('#newnum').value=''; openChat(num);
});
async function send(){
  const text=$('#text').value.trim(); if(!text||!PEER) return;
  const {ok,status,d}=await api('/api/send',{method:'POST',body:JSON.stringify({to:PEER,text})});
  if(!ok){$('#note').textContent=status===404?('Error 404 · Osoba nie istnieje: '+PEER):(d.error||'Błąd wysyłania');return;}
  $('#text').value='';
  const sent={id:d.id||('local:'+Date.now()),from:ME.number,to:PEER,text,ts:d.ts||Date.now(),pending:true};
  MSGS.push(sent); PENDING.push(sent); savePending();
  renderChat(); await refresh();
}
$('#send').addEventListener('click',send);
$('#text').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();send();}});
api('/api/state').then(r=>{if(r.ok)showApp();});
setInterval(()=>{ if(ME && !document.hidden) refresh(); }, 3000);
if('serviceWorker' in navigator){ navigator.serviceWorker.register('/sw.js').catch(()=>{}); }
</script></body></html>`;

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
    if (path.startsWith('/api/')) await ensureSeeded(env);

    if (method === 'GET' && (path === '/' || path === '/index.html')) return html(PAGE);
    if (method === 'GET' && path === '/manifest.webmanifest') return new Response(JSON.stringify(MANIFEST), { headers: { 'content-type': 'application/manifest+json; charset=utf-8', 'cache-control': 'no-cache' } });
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
      return json({ ok: true, user: session }, 200, { 'set-cookie': `ccs_sid=${sid}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${TTL}` });
    }

    if (path === '/api/logout' && method === 'POST') {
      const sid = getCookie(request, 'ccs_sid');
      if (sid) await env.CCS.delete('session:' + sid);
      return json({ ok: true }, 200, { 'set-cookie': 'ccs_sid=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0' });
    }

    const user = await currentUser(request, env);

    if (path === '/api/forgot' && method === 'POST') {
      let body = {};
      try { body = await request.json(); } catch {}
      const username = String(body.username || '').trim();
      const account = await getUserByLogin(env, username);
      if (!account) return json({ error: 'Osoba nie istnieje', code: 404 }, 404);
      const code = hex(crypto.getRandomValues(new Uint8Array(3))).toUpperCase();
      await env.CCS.put('resetreq:' + account.username.toLowerCase(), code, { expirationTtl: 600 });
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
      const saved = await env.CCS.get('resetreq:' + account.username.toLowerCase());
      if (!saved || saved.toUpperCase() !== code) return json({ error: 'Kod jest nieprawidłowy lub wygasł.' }, 401);
      await env.CCS.put('pass:' + account.username.toLowerCase(), await sha256Hex(newhash));
      await env.CCS.delete('resetreq:' + account.username.toLowerCase());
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
      if (!user) return json({ error: 'Nie zalogowano.' }, 401);
      const list = await env.CCS.list({ prefix: 'msg:' });
      const messages = [];
      for (const k of list.keys) {
        const raw = await env.CCS.get(k.name);
        if (raw) { try { messages.push(JSON.parse(raw)); } catch {} }
      }
      const mine = messages.filter((m) => m.from === user.number || m.to === user.number);
      mine.sort((a, b) => a.ts - b.ts);
      const requests = [];
      if (user.username.toLowerCase() === 'test1') {
        const rl = await env.CCS.list({ prefix: 'resetreq:' });
        for (const k of rl.keys) {
          const target = k.name.slice('resetreq:'.length);
          const code = await env.CCS.get(k.name);
          if (code) requests.push({ username: target, code });
        }
      }
      return json({ user, messages: mine.slice(-500), resetRequests: requests });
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
      await env.CCS.put(id, JSON.stringify({ id, from: user.number, to, text, ts }), { expirationTtl: TTL });
      return json({ ok: true, id, ts }, 201);
    }

    return json({ error: 'Not found' }, 404);
}
