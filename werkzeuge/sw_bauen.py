"""Erzeugt sw.js: speichert die ganze App beim ersten Öffnen, damit sie offline läuft. Nach jeder Änderung ausführen.
Der Ordner reise/ hat einen eigenen Service Worker (reise/sw.js). Dort setzt dieses Skript nur die Kennung KERN neu."""
import hashlib, os, re
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
fs = ['index.html', 'manifest.webmanifest']
for d in ('css', 'js', 'fonts', 'bilder', 'icons'): fs += sorted(f'{d}/{f}' for f in os.listdir(os.path.join(root, d)) if f.endswith(('.css', '.js', '.woff2', '.webp', '.png')))
h = hashlib.sha256()
for f in fs: h.update(f.encode()); h.update(open(os.path.join(root, f), 'rb').read())
open(os.path.join(root, 'sw.js'), 'w', encoding='utf8').write('''/* Erzeugt von werkzeuge/sw_bauen.py, nicht von Hand ändern. */
const CACHE = 'china-zeit-%s';
const DATEIEN = ['./', %s];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('china-zeit-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), basis = new URL('./', self.location).pathname;
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith(basis + 'reise/')) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((t) => t || fetch(e.request)));
});
''' % (h.hexdigest()[:12], ', '.join(repr(f) for f in fs)))
print(len(fs), 'Dateien', sum(os.path.getsize(os.path.join(root, f)) for f in fs) // 1024, 'KB')

p = os.path.join(root, 'reise/sw.js'); t = open(p, encoding='utf8').read(); h = hashlib.sha256()
for f in re.findall(r"'([^']+)'", re.search(r'GERUEST = \[(.*?)\];', t, re.S)[1]):
    if f != './': h.update(f.encode()); h.update(open(os.path.join(root, 'reise', f), 'rb').read())
h.update(re.sub(r"KERN = '[^']*'", '', t).encode())
open(p, 'w', encoding='utf8').write(re.sub(r"KERN = '[^']*'", f"KERN = 'reise-kern-{h.hexdigest()[:12]}'", t, count=1)); print('reise-kern-' + h.hexdigest()[:12])
