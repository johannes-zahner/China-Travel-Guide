"""Lädt die Bilder aus bildliste.txt von Wikimedia Commons, verkleinert sie und ergänzt js/inhalt/bilder.js.
   Aufruf: python werkzeug/bilder.py   Braucht: pip install pillow. Vorhandene Bilder werden übersprungen."""
import io, json, pathlib, re, time, urllib.error, urllib.parse, urllib.request
from PIL import Image
W = pathlib.Path(__file__).resolve().parent.parent; ZIEL = W / 'js/inhalt/bilder.js'
def hole(u):
    for _ in range(8):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'commons-image-fetch/1.0'}), timeout=40).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 and e.code < 500: raise
            w = int(e.headers.get('retry-after') or 15) + 5; print('Server bremst, Pause', w, 's', flush=True); time.sleep(w)
    raise SystemExit('Server bleibt überlastet, später noch einmal starten')
liste = [[x.strip() for x in z.split(' | ')] for z in (W / 'werkzeug/bildliste.txt').read_text().splitlines() if z.strip() and z[0] != '#']
alt = json.loads(re.search(r'RF\.bilder = (\{.*\});', ZIEL.read_text(), re.S)[1])
offen = [z for z in liste if z[0] not in alt or not (W / f'bilder/{z[0]}.webp').exists()]
info = {}
for i in range(0, len(offen), 40):
    q = urllib.parse.urlencode(dict(action='query', format='json', titles='|'.join('File:' + z[1] for z in offen[i:i + 40]), prop='imageinfo', iiprop='url|size|extmetadata', iiurlwidth=1280, iiextmetadatafilter='LicenseShortName|Artist|LicenseUrl'))
    d = json.loads(hole('https://commons.wikimedia.org/w/api.php?' + q))['query']; norm = {n['to']: n['from'] for n in d.get('normalized', [])}
    for p in d['pages'].values():
        if 'imageinfo' in p: info[norm.get(p['title'], p['title'])[5:]] = p['imageinfo'][0]
        else: print('FEHLT', p['title'])
    time.sleep(1)
for k, datei, text in offen:
    if datei not in info: continue
    b = info[datei]; m = b['extmetadata']; im = Image.open(io.BytesIO(hole(b.get('thumburl') or b['url']))).convert('RGB'); im.thumbnail((800, 800) if k.startswith('es-') else (1200, 1200)); im.save(W / f'bilder/{k}.webp', quality=74, method=6)
    a = re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', m.get('Artist', {}).get('value', ''))).strip(); a = re.sub(r'^This image was produced by me, (.*?)\. The pictures.*', r'\1', a); a = re.sub(r'^No machine-readable author provided\. (.*?) assumed.*', r'\1', a)[:80]; a = 'unbekannt' if not a or re.match('unknown|unaccredited', a, re.I) else a
    alt[k] = dict(t=text, w=im.width, h=im.height, a=a, l=m.get('LicenseShortName', {}).get('value', '?').replace('Public domain', 'gemeinfrei'), lu=m.get('LicenseUrl', {}).get('value'), s=b['descriptionurl'])
    ZIEL.write_text('/* Bildunterschriften und Nachweise. Alle Bilder: Wikimedia Commons. */\nRF.bilder = ' + json.dumps(alt, ensure_ascii=False, indent=1) + ';\n'); print(k, alt[k]['l'], '|', alt[k]['a'], flush=True); time.sleep(12)
for k, _, text in liste:
    if k in alt: alt[k]['t'] = text
ZIEL.write_text('/* Bildunterschriften und Nachweise. Alle Bilder: Wikimedia Commons. */\nRF.bilder = ' + json.dumps(alt, ensure_ascii=False, indent=1) + ';\n')
