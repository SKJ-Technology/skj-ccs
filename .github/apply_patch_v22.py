p = 'worker.js'
s = open(p, encoding='utf-8').read()

# 1) wersja 0.2.2 w calym interfejsie (tytuly, naglowki, meta, stopka)
assert s.count('0.2.1') == 9, s.count('0.2.1')
s = s.replace('0.2.1', '0.2.2')

# 2) changelog: nowy wpis 0.2.2 (wyglad) + przeniesione linijki wygladu z 0.2.1
i = s.find('<b>0.2.2</b> — Większe zabezpieczenia przed wyciekami!')
j = s.find('<br><br><b>0.2</b>', i)
assert i != -1 and j != -1
old_block = s[i:j]
# sanity: block must contain moved lines
for frag in ['/chat/settings', 'jasny wygląd 1:1', 'nowy wygląd listy czatów']:
    assert frag in old_block, frag
new_block = ('<b>0.2.2</b> — Wygląd wzorowany na WhatsApp<br>'
    '• nowy wygląd: wyszukiwarka i ostrzeżenia pod nią, lista czatów bez awatarów, menu trzech kropek, ekran Ustawień, dolna nawigacja i przycisk FAB<br>'
    '• jasny motyw 1:1 jak w mockupie: zielony nagłówek<br>'
    '• Ustawienia pod adresem /chat/settings i wybór motywu: automatyczny (z systemu), jasny, ciemny<br>'
    '<br><b>0.2.1</b> — Większe zabezpieczenia przed wyciekami! Od teraz konta mają inne interfejsy i pliki niż konta administratorów<br>'
    '• czat długi przewija się w okienku czatu, a nie rozciąga strony<br>'
    '• nowa wiadomość podnosi czat na górę listy<br>'
    '• status pod ostatnią wysłaną wiadomością: wysyłanie / wysłano / dostarczono / przeczytano (odświeżanie co 15 s)<br>'
    '• wiadomości i liczniki w bazie D1; dzienny limit 300 wiadomości i jego licznik usunięte<br>'
    '• odświeżanie co 15 s zamiast co 3 s i mniej odczytów z bazy<br>'
    '• powiadomienia push w PWA, gdy przyjdzie nowa wiadomość (przycisk «Powiadomienia» w nagłówku)<br>'
    '• ostrzeżenie nad czatem: nie podawaj nikomu danych osobowych<br>'
    '• komunikat «Nie odpowiadamy za to co wysyłasz» na logowaniu i przy wyborze czatu')
s = s[:i] + new_block + s[j:]

# 3) kontrole
assert s.count('0.2.1') == 1, s.count('0.2.1')   # tylko naglowek historycznego wpisu
assert s.count('Wygląd wzorowany na WhatsApp') == 1
assert 'wersja 0.2.2' in s
open(p, 'w', encoding='utf-8').write(s)
print('patched ok', len(s))
