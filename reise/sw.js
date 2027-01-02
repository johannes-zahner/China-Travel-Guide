/* Offline-Betrieb für reise/ und die gemeinsamen Schriften in ../fonts/.
   Grundgerüst: aus dem Speicher, eine Fassung je KERN. KERN setzt werkzeuge/sw_bauen.py. Bilder und Ton: zuerst Speicher („Stadt herunterladen“ füllt ihn).
   Safari fragt Ton stückweise an (Range); darum schneiden wir gespeicherte Dateien hier selbst zu. */
const KERN = 'reise-kern-d6ddbd08046c', MEDIEN = 'reise-medien';
const GERUEST = ['./', 'index.html', 'css/reise.css', 'js/app.js', 'js/plaene.js', 'js/stadtkarten.js', 'js/unterwegs.js', 'js/inhalt/unterwegs.js', 'js/inhalt/bilder.js', 'js/inhalt/orte.js', 'js/inhalt/ton.js', 'js/inhalt/verbotene-stadt.js', 'js/inhalt/himmelstempel.js', 'js/inhalt/sommerpalast.js', 'js/inhalt/grosse-mauer.js', 'js/inhalt/hutongs.js', 'js/inhalt/tiananmen.js', 'js/inhalt/lamatempel.js', 'js/inhalt/datong.js', 'js/inhalt/xian.js', 'js/inhalt/chengdu.js', 'js/inhalt/mehr-peking-1.js', 'js/inhalt/mehr-peking-2.js', 'js/inhalt/mehr-peking-3.js', 'js/inhalt/mehr-datong.js', 'js/inhalt/mehr-xian-1.js', 'js/inhalt/mehr-xian-2.js', 'js/inhalt/mehr-chengdu-1.js', 'js/inhalt/mehr-chengdu-2.js', 'js/inhalt/mehr-orte-1.js', 'js/inhalt/mehr-orte-2.js', 'js/inhalt/mehr-orte-3.js',
  '../fonts/fredoka.woff2', '../fonts/nunito.woff2', '../fonts/nunito-kursiv.woff2', '../fonts/zeichen.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(KERN).then(c => c.addAll(GERUEST.map(u => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting())));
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
    e.respondWith(caches.open(MEDIEN).then(c => c.match(u.href)).then(r => r ? stueck(e.request, r) : fetch(e.request).catch(async f => {
      // Kein Netz: lieber eine ältere gespeicherte Aufnahme (anderes ?v=) als gar keine.
      const alt = await (await caches.open(MEDIEN)).match(u.href, { ignoreSearch: true }); if (alt) return stueck(e.request, alt); throw f;
    })));
  } else {
    // Immer eine vollständige Fassung aus dem Speicher, nie alte und neue Dateien gemischt. Neues kommt über einen neuen KERN.
    e.respondWith((async () => {
      const c = await caches.open(KERN);
      return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await c.match('index.html')) || fetch(e.request);
    })());
  }
});
