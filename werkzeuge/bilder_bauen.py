"""Macht aus heruntergeladenen Originalen die kleinen Bilder der App und js/daten-bilder.js.
Aufruf: python3 werkzeuge/bilder_bauen.py <Ordner mit wahl.json, texte.json und roh/>   (braucht pillow)
Nur die getönten Bänder neu, nach geänderten Epochenfarben: python3 werkzeuge/bilder_bauen.py --baender   (nimmt die fertigen Bilder aus bilder/)
texte.json: {id: [Bildunterschrift, [links, oben, rechts, unten] oder null]}, Zuschnitt in Anteilen 0–1."""
import json, os, re, sys, html
from PIL import Image, ImageOps
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); nur_baender = sys.argv[1] == '--baender'; src = os.path.join(root, 'werkzeuge/bilder-quelle') if nur_baender else sys.argv[1]
Image.MAX_IMAGE_PIXELS = None
wahl, texte = (json.load(open(os.path.join(src, f), encoding='utf8')) for f in ('wahl.json', 'texte.json'))
ziel = os.path.join(root, 'bilder'); os.makedirs(ziel, exist_ok=True)
ep = re.findall(r"id: '(\w+)', n: '[^']+', y0.*?farbe: '(#\w+)'.*?bild: '(\w+)'", open(os.path.join(root, 'js/daten-reiche.js'), encoding='utf8').read())
out = {}
def lade(k, schnitt):
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, 'roh', k))).convert('RGB')
    if schnitt: w, h = im.size; im = im.crop((int(schnitt[0] * w), int(schnitt[1] * h), int(schnitt[2] * w), int(schnitt[3] * h)))
    return im
for k, (t, schnitt) in ({} if nur_baender else texte).items():
    im = lade(k, schnitt); im.thumbnail((860, 760), Image.LANCZOS)
    im.save(os.path.join(ziel, k + '.webp'), quality=76, method=6)
    v = wahl[k]; wer = html.unescape(re.sub(r'<[^>]*(>|$)', '', v[6])).split('\n')[0]
    wer = re.split(r' / |Note:|（Before| at English| from Xinzheng', re.sub(r'^(The |Series|https|Photoed|Orihara1).*', '', wer))[0].strip(' ,/')[:60]
    out[k] = dict(f=f'bilder/{k}.webp', b=im.width, h=im.height, t=t, u=v[5], l=(wer + ', ' if wer and 'nknown' not in wer else '') + 'gemeinfrei')
for eid, farbe, bild in ep:                       # Bänder der Übersicht: in der Farbe der Epoche getönt
    if bild not in texte: print('Band ohne Bild', eid); continue
    im = ImageOps.autocontrast(ImageOps.grayscale(Image.open(os.path.join(ziel, bild + '.webp')).convert('RGB') if nur_baender else lade(bild, texte[bild][1])), cutoff=1)
    f = tuple(int(farbe[i:i + 2], 16) for i in (1, 3, 5))
    hell = sum(f) / 765                            # dunkle Farben stärker aufhellen, sonst erkennt man das Bild nicht
    tief, licht = tuple(int(c * .42) for c in f), tuple(int(c + (255 - c) * (.5 if hell > .3 else .72)) for c in f)
    im = ImageOps.fit(im, (420, 300), Image.LANCZOS, centering=(.5, .3))
    ImageOps.colorize(im, tief, licht, mid=f if hell > .3 else tuple(int(c + (255 - c) * .22) for c in f)).save(os.path.join(ziel, f'band-{eid}.webp'), quality=70, method=6)
    out['band-' + eid] = dict(f=f'bilder/band-{eid}.webp')
if nur_baender: sys.exit(print(len(ep), 'Bänder'))
open(os.path.join(root, 'js/daten-bilder.js'), 'w', encoding='utf8').write('/* Erzeugt von werkzeuge/bilder_bauen.py. f Datei, t Unterschrift, l Urheber/Lizenz, u Quelle */\nCH.bilder = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n')
print(len(texte), 'Bilder', sum(os.path.getsize(os.path.join(ziel, f)) for f in os.listdir(ziel)) // 1024, 'KB')
