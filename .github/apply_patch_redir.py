p = 'worker.js'
s = open(p, encoding='utf-8').read()

old = """    if (method === 'GET' && (path === '/chat' || path === '/chatForAdmins' || path === '/chatPlus' || isSettingsPath)) {
      if (!user) return redirect('/');
      const r = myRolePage || 'user';
      const want = pageBase === '/chat' ? 'chat' : (pageBase === '/chatForAdmins' ? 'admin' : 'owner');
      const allowed = want === 'chat' ? true : (want === 'admin' ? (r === 'admin' || r === 'owner') : r === 'owner');
      if (!allowed) return redirect(r === 'owner' ? '/chatPlus' : (r === 'admin' ? '/chatForAdmins' : '/chat'));
      return html(appPage(want, isSettingsPath));
    }"""
new = """    if (method === 'GET' && (path === '/chat' || path === '/chatForAdmins' || path === '/chatPlus' || isSettingsPath)) {
      if (!user) return redirect('/');
      const r = myRolePage || 'user';
      const ownBase = r === 'owner' ? '/chatPlus' : (r === 'admin' ? '/chatForAdmins' : '/chat');
      if (pageBase !== ownBase) return redirect(ownBase + (isSettingsPath ? settingsSuffix : ''));
      const want = ownBase === '/chat' ? 'chat' : (ownBase === '/chatForAdmins' ? 'admin' : 'owner');
      return html(appPage(want, isSettingsPath));
    }"""
assert s.count(old) == 1, s.count(old)
s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)
print('patched ok', len(s))
