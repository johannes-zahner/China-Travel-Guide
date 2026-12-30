"""Verkleinert die Schriften auf die Zeichen, die in der App (samt reise/) vorkommen.
Aufruf: python3 werkzeuge/schriften_bauen.py <Ordner mit A.ttf AI.ttf S4.ttf S7.ttf N.ttf>   (braucht fonttools, brotli)
Nach neuen chinesischen Begriffen erneut ausführen."""
import os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
src, root = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
txt = ''
for d, _, fs in os.walk(root):
    if '.git' in d: continue
    for f in fs:
        if f.endswith(('.js', '.html', '.json')): txt += open(os.path.join(d, f), encoding='utf8', errors='ignore').read()
han = ''.join(sorted(set(re.findall(r'[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]', txt)))) + '·'
lat = 'U+0020-007E,U+00A0-017F,U+01CD-01DC,U+02C9-02CB,U+0300-030C,U+1E00-1EFF,U+2010-2026,U+2030-203A,U+20AC,U+2190-2193,U+2212,U+00D7'
def mach(a):
    ein, aus, was = a
    ziel = os.path.join(root, 'fonts', aus)
    subprocess.run([sys.executable, '-m', 'fontTools.subset', os.path.join(src, ein), was, '--flavor=woff2', '--layout-features=*', '--output-file=' + ziel], check=True)
    return f'{aus} {os.path.getsize(ziel)}'
print(len(han), 'Schriftzeichen')
with ThreadPoolExecutor(5) as p:
    for r in p.map(mach, [('A.ttf', 'alegreya.woff2', '--unicodes=' + lat), ('AI.ttf', 'alegreya-kursiv.woff2', '--unicodes=' + lat), ('S4.ttf', 'alegreya-sans.woff2', '--unicodes=' + lat), ('S7.ttf', 'alegreya-sans-fett.woff2', '--unicodes=' + lat), ('N.ttf', 'zeichen.woff2', '--text=' + han)]): print(r)
