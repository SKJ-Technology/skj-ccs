import re
p = 'worker.js'
s = open(p, encoding='utf-8').read()

def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    assert n == cnt, (n, cnt, old[:80])
    s = s.replace(old, new)

# 1. CSS: light rules scoped under html.theme-light; dark rules generated from them; theme option css
start = s.find('#app{background:#fff;color:#202124}')
end = s.find('`;\nfunction head(', start)
assert start != -1 and end != -1
light_block = s[start:end].strip().replace('\n\n', '\n')
rules = []; depth = 0; cur = ''
for ch in light_block:
    cur += ch
    if ch == '{': depth += 1
    elif ch == '}':
        depth -= 1
        if depth == 0:
            rules.append(cur.strip()); cur = ''
assert ''.join(rules).replace(' ', '') == light_block.replace(' ', '').replace('\n', ''), 'rule parse mismatch'
light_rules = []
dark_rules = []
def to_dark(r):
    sel, body = r.split('{', 1)
    dsel = 'html.theme-dark ' + sel
    b = body
    for a, c in [
        ('background:#fff', 'background:#101018'),
        ('background:#F1F3F4', 'background:#1b1b26'),
        ('background:#F7F8F9', 'background:#1b1b26'),
        ('background:#DADCE0', 'background:#2a2a36'),
        ('background:#C4EED0', 'background:#173d24'),
        ('background:#FFF8E1', 'background:#3a2f00'),
        ('border:1px solid #F2D68A', 'border:1px solid #b8860b'),
        ('color:#8A5300', 'color:#ffd54d'),
        ('#E8EAED', '#22222e'),
        ('color:#202124', 'color:#e9e9f0'),
        ('color:#5F6368', 'color:#a6a6b8'),
        ('color:#1E8E3E', 'color:#6DD58C'),
        ('color:#0B6B2F', 'color:#6DD58C'),
        ('color:#B3261E', 'color:#ff8a8a'),
        ('border:1px solid #DADCE0', 'border:1px solid #33333f'),
        ('background:#191922', 'background:#191922'),
    ]:
        b = b.replace(a, c)
    return dsel + '{' + b
for r in rules:
    assert r.startswith('#app'), r[:40]
    light_rules.append('html.theme-light ' + r)
    dark_rules.append(to_dark(r))
overrides = [
    'html.theme-dark #app{background:#0b0b0f;color:#e9e9f0}',
    'html.theme-dark #app .topbar{background:#0b0b0f}',
    'html.theme-dark #app #settings{background:#0b0b0f}',
    'html.theme-dark #app #chatview{background:#0b0b0f}',
    'html.theme-dark #app .srow2{background:#0b0b0f}',
    'html.theme-dark #app .switch .slider:before{background:#c9c9d6}',
    'html.theme-light #app .sgroup{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#5F6368;margin:14px 16px 6px;font-weight:700}',
    'html.theme-dark #app .sgroup{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8a8a9c;margin:14px 16px 6px;font-weight:700}',
    '#app .themeopt{cursor:pointer}',
    '#app .themeopt input[type="radio"]{width:22px;height:22px;min-width:22px;padding:0;margin:0;flex:0 0 auto;border:0;border-radius:50%;background:transparent;accent-color:#1E8E3E}',
    'html.theme-dark #app .themeopt input[type="radio"]{background:transparent;accent-color:#4CAF50}',
]
new_css = '\n'.join(light_rules) + '\n' + '\n'.join(dark_rules) + '\n' + '\n'.join(overrides)
s = s[:start] + new_css + s[end:]

# ---------- 2. head(): inline theme script ----------
rep('<style>${CSS}</style></head><body>`;',
    '<style>${CSS}</style>\n<script>(function(){try{var app=${light ? \'true\' : \'false\'};var t=localStorage.getItem(\'ccs_theme\')||\'auto\';var d=window.matchMedia&&window.matchMedia(\'(prefers-color-scheme: dark)\').matches;var dark=(t===\'dark\')||(t!==\'light\'&&d);var r=document.documentElement;r.classList.remove(\'theme-light\',\'theme-dark\');r.classList.add(dark?\'theme-dark\':\'theme-light\');if(app){var m=document.querySelector(\'meta[name="theme-color"]\');if(m)m.setAttribute(\'content\',dark?\'#0b0b0f\':\'#ffffff\');}}catch(e){}})();</script>\n</head><body>`;')

# ---------- 3. changelog line ----------
rep('konta administratorów<br>• jasny wygląd',
    'konta administratorów<br>• Ustawienia pod adresem /chat/settings i wybór motywu: automatyczny (z systemu), jasny, ciemny<br>• jasny wygląd')

# ---------- 4. COMMON_JS: BASE + theme functions ----------
rep("function soundOn(){try{return localStorage.getItem('ccs_sound')!=='0';}catch(e){return true;}}",
    "const APPDIV=document.getElementById('app');\nconst BASE=(APPDIV&&APPDIV.dataset.base)||'/chat';\nconst IS_SETTINGS=!!(APPDIV&&APPDIV.dataset.settings==='1');\nfunction themePref(){try{const t=localStorage.getItem('ccs_theme');return (t==='light'||t==='dark')?t:'auto';}catch(e){return 'auto';}}\nfunction applyTheme(pref){const p=(pref==='light'||pref==='dark')?pref:'auto';const dark=p==='dark'||(p==='auto'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);const r=document.documentElement;r.classList.remove('theme-light','theme-dark');r.classList.add(dark?'theme-dark':'theme-light');const m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',dark?'#0b0b0f':'#ffffff');document.querySelectorAll('input[name=\"themeopt\"]').forEach(el=>{el.checked=(el.value===p);});}\nfunction setTheme(p){try{localStorage.setItem('ccs_theme',p);}catch(e){}applyTheme(p);}\nfunction soundOn(){try{return localStorage.getItem('ccs_sound')!=='0';}catch(e){return true;}}")

# ---------- 5. menuSettings -> navigation, settingsback -> back to chat ----------
rep("$('#menuSettings').addEventListener('click',()=>{ $('#topmenu').classList.add('hidden'); showView('settings'); });",
    "$('#menuSettings').addEventListener('click',()=>{ $('#topmenu').classList.add('hidden'); location.href=BASE+'/settings'; });")
rep("$('#settingsback').addEventListener('click',()=>showView('chats'));",
    "$('#settingsback').addEventListener('click',()=>{ let back=false; try{ if(document.referrer){ const u=new URL(document.referrer); if(u.origin===location.origin && u.pathname===BASE) back=true; } }catch(e){} if(back) history.back(); else location.href=BASE; });")

# ---------- 6. theme wiring + initial settings view ----------
rep("(function(){ const st=$('#soundtog');",
    "applyTheme(themePref());\ndocument.querySelectorAll('input[name=\"themeopt\"]').forEach(el=>el.addEventListener('change',()=>{ if(el.checked) setTheme(el.value); }));\ntry{ if(window.matchMedia){ const mq=window.matchMedia('(prefers-color-scheme: dark)'); const onSys=()=>{ if(themePref()==='auto') applyTheme('auto'); }; if(mq.addEventListener) mq.addEventListener('change',onSys); else if(mq.addListener) mq.addListener(onSys); } }catch(e){}\n(function(){ const st=$('#soundtog');")
rep("refresh();\nsetInterval(()=>{ if(ME && !document.hidden) refresh(); }, 15000);",
    "if(IS_SETTINGS) showView('settings');\nrefresh();\nsetInterval(()=>{ if(ME && !document.hidden) refresh(); }, 15000);")

# ---------- 7. appPage(kind, settings) ----------
rep("function appPage(kind) {\n  const admin = kind !== 'chat';\n  const owner = kind === 'owner';\n  const title = owner ? 'SKJ CCS 0.2.1 — panel właściciela' : (admin ? 'SKJ CCS 0.2.1 — panel administratora' : 'SKJ CCS 0.2.1 — czat');\n  return head(title, true) + `\n<main>\n<div id=\"app\">",
    "function appPage(kind, settings) {\n  const admin = kind !== 'chat';\n  const owner = kind === 'owner';\n  const base = owner ? '/chatPlus' : (admin ? '/chatForAdmins' : '/chat');\n  const title = settings ? 'SKJ CCS 0.2.1 — ustawienia' : (owner ? 'SKJ CCS 0.2.1 — panel właściciela' : (admin ? 'SKJ CCS 0.2.1 — panel administratora' : 'SKJ CCS 0.2.1 — czat'));\n  return head(title, true) + `\n<main>\n<div id=\"app\" data-base=\"${base}\"${settings ? ' data-settings=\"1\"' : ''}>")

# ---------- 8. settings HTML: theme section ----------
rep("""      <button class="srow2" id="chlogbtn2" type="button">""",
    """      <div class="sgroup">Motyw</div>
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
      <button class="srow2" id="chlogbtn2" type="button">""")

# ---------- 9. routes ----------
rep("""    if (method === 'GET' && (path === '/chat' || path === '/chatForAdmins' || path === '/chatPlus')) {
      if (!user) return redirect('/');
      const r = myRolePage || 'user';
      const want = path === '/chat' ? 'chat' : (path === '/chatForAdmins' ? 'admin' : 'owner');
      const allowed = want === 'chat' ? true : (want === 'admin' ? (r === 'admin' || r === 'owner') : r === 'owner');
      if (!allowed) return redirect(r === 'owner' ? '/chatPlus' : (r === 'admin' ? '/chatForAdmins' : '/chat'));
      return html(appPage(want));
    }""",
    """    const settingsSuffix = '/settings';
    const isSettingsPath = path.endsWith(settingsSuffix) && (path === '/chat/settings' || path === '/chatForAdmins/settings' || path === '/chatPlus/settings');
    const pageBase = path.slice(0, path.endsWith(settingsSuffix) ? -settingsSuffix.length : path.length);
    if (method === 'GET' && (path === '/chat' || path === '/chatForAdmins' || path === '/chatPlus' || isSettingsPath)) {
      if (!user) return redirect('/');
      const r = myRolePage || 'user';
      const want = pageBase === '/chat' ? 'chat' : (pageBase === '/chatForAdmins' ? 'admin' : 'owner');
      const allowed = want === 'chat' ? true : (want === 'admin' ? (r === 'admin' || r === 'owner') : r === 'owner');
      if (!allowed) return redirect(r === 'owner' ? '/chatPlus' : (r === 'admin' ? '/chatForAdmins' : '/chat'));
      return html(appPage(want, isSettingsPath));
    }""")

open(p, 'w', encoding='utf-8').write(s)
print('patched ok', len(s))
