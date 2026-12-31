/* Offline-Betrieb für reise/ und die gemeinsamen Schriften in ../fonts/.
   Grundgerüst: zuerst Netz, sonst Speicher. Bilder und Ton: zuerst Speicher („Stadt herunterladen“ füllt ihn).
   Safari fragt Ton stückweise an (Range); darum schneiden wir gespeicherte Dateien hier selbst zu. */
const KERN = 'reise-kern-9', MEDIEN = 'reise-medien';
const GERUEST = ['./', 'index.html', 'css/reise.css', 'js/app.js', 'js/plaene.js', 'js/unterwegs.js', 'js/inhalt/unterwegs.js', 'js/inhalt/bilder.js', 'js/inhalt/orte.js', 'js/inhalt/ton.js', 'js/inhalt/verbotene-stadt.js', 'js/inhalt/himmelstempel.js', 'js/inhalt/sommerpalast.js', 'js/inhalt/grosse-mauer.js', 'js/inhalt/hutongs.js', 'js/inhalt/tiananmen.js', 'js/inhalt/lamatempel.js', 'js/inhalt/datong.js', 'js/inhalt/xian.js', 'js/inhalt/chengdu.js', 'js/inhalt/mehr-peking-1.js', 'js/inhalt/mehr-peking-2.js', 'js/inhalt/mehr-peking-3.js', 'js/inhalt/mehr-datong.js', 'js/inhalt/mehr-xian-1.js', 'js/inhalt/mehr-xian-2.js', 'js/inhalt/mehr-chengdu-1.js', 'js/inhalt/mehr-chengdu-2.js',
  '../fonts/alegreya.woff2', '../fonts/alegreya-sans.woff2', '../fonts/alegreya-sans-fett.woff2', '../fonts/zeichen.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(KERN).then(c => c.addAll(GERUEST)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('reise-kern-') && k !== KERN) await caches.delete(k);
  await self.clients.claim();
})()));

async function stueck(req, res) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range') || ''); if (!m) return res;
  const b = await res.blob(), n = b.size;
  const a = m[1] ? +m[1] : Math.max(0, n - +m[2]), z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (a >= n) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${a}-${z}/${n}`, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !(u.href.startsWith(self.registration.scope) || /\/fonts\/[^/]+\.woff2$/.test(u.pathname))) return;
  if (/\/(audio|bilder)\//.test(u.pathname)) {
    e.respondWith(caches.open(MEDIEN).then(c => c.match(u.href)).then(r => r ? stueck(e.request, r) : fetch(e.request)));
  } else {
    e.respondWith((async () => {
      const c = await caches.open(KERN);
      const alt = async () => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? c.match('index.html') : undefined);
      const netz = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
      // Gestörtes Netz: nach 3 Sekunden die gespeicherte Fassung nehmen, statt endlos zu warten.
      const r = await Promise.race([netz.catch(alt), new Promise(f => setTimeout(f, 3000)).then(alt)]);
      return r || netz.catch(() => Response.error());
    })());
  }
});
