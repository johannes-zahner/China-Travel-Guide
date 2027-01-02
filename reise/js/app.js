/* Ansichten, Audioguide und Offline-Speicher. Adressen: #stadt, #ort, #station (siehe js/inhalt). */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const I = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 3l15 9-15 9z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>',
    laut: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8.500a5 5 0 010 7M18.500 5.500a9 9 0 010 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    zurueck: '<svg viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2L2 10l8 8" fill="none" stroke="currentColor" stroke-width="3"/></svg>',
  };
  const merk = { lies(k, d) { try { return JSON.parse(localStorage.getItem('reise-' + k)) ?? d; } catch { return d; } }, setz(k, v) { try { localStorage.setItem('reise-' + k, JSON.stringify(v)); } catch {} } };
  const gehoert = new Set([merk.lies('gehoert', [])].flat().filter(x => typeof x === 'string'));

  /* ---- Verzeichnis aller Stationen ---- */
  const stationen = Object.create(null);
  const eintragen = (liste, ort, stadt) => liste.forEach((s, i) => { stationen[s.id] = { ...s, nr: i + 1, ort, stadt, liste }; });
  RF.staedte.forEach(s => {
    eintragen(s.stationen || [], null, s);
    s.orte.forEach(([id]) => { const o = RF.orte[id]; if (o) eintragen(o.stationen, o, s); });
  });
  const minuten = id => RF.ton[id] ? Math.max(1, Math.round(RF.ton[id].d / 60)) + ' Min.' : '';
  const tonDatei = id => `audio/${id}.mp3${RF.ton[id]?.v ? '?v=' + RF.ton[id].v : ''}`;   // v: Fassung, damit neue Aufnahmen gespeicherte ersetzen
  const summe = l => Math.round(l.reduce((a, s) => a + (RF.ton[s.id]?.d || 0), 0) / 60);

  /* ---- Bausteine ---- */
  const sprich = (hz, py) => `<button class="sprich" data-sprich="${esc(hz)}" aria-label="${esc(py)} anhören">${I.laut}<span class="zeichen" lang="zh-CN">${esc(hz)}</span><span>${esc(py)}</span></button>`;
  const reich = t => esc(t).replace(/\{([^|]+)\|([^|]+)\|([^}]+)\}/g, (_, n, hz, py) => `<button class="name" data-sprich="${hz}" title="${hz} ${py}">${n}</button>`);
  const bild = (id, extra = '') => { const b = RF.bilder[id]; return b ? `<img src="bilder/${id}.webp" width="${b.w}" height="${b.h}" alt="${esc(b.t)}" ${extra}>` : ''; };
  const dl = (z, k = '') => `<dl class="${k}">${z.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  RF.start({ esc, sprich, merk, bild });
  const zeile = s => `<li><a href="#${s.id}"><span class="nr${gehoert.has(s.id) ? ' gehoert' : ''}">${stationen[s.id].nr}</span><span>${esc(s.n)}</span><small>${minuten(s.id)}</small></a></li>`;
  const ALLE = { id: 'alle', n: 'Alle Städte' };
  const ladeknopf = (s, hinweis = '') => 'serviceWorker' in navigator && 'caches' in window && location.protocol !== 'file:' && window.isSecureContext && window.top === window
    ? `<section class="block"><div><h2>Offline mitnehmen</h2><button class="knopf zweit" id="laden" data-stadt="${s.id}">${esc(s.n)} herunterladen</button>${hinweis}<p class="hinweis" id="ladestand" aria-live="polite"></p></div></section>` : '';

  /* ---- Ansichten ---- */
  const kopf = (hoch, ziel) => { $('kopf').innerHTML = `<nav aria-label="Bereiche">${hoch ? `<a class="hoch" href="#${ziel}">${I.zurueck}${esc(hoch)}</a>` : '<span class="hoch" role="heading" aria-level="1" style="padding-left:10px">Reise durch China</span>'}</nav>`; };

  function start() {
    kopf();
    const h = RF.hinweise;
    return `<div class="staedte">${RF.staedte.map(s => { const da = s.orte.filter(([id]) => RF.orte[id]).length;
      return `<a href="#${s.id}" style="--stadt:${s.farbe}">${bild(s.bild)}<span class="zeichen" lang="zh-CN">${s.hz}</span><span><h2>${s.n}</h2>${esc(s.k)}<small>${s.orte.length} Orte${da === s.orte.length ? '' : da ? `, ${da} fertig` : ', in Arbeit'}</small></span></a>`; }).join('')}</div>
      ${ladeknopf(ALLE, '<p>Mach das noch zu Hause. In China lädt diese Seite vielleicht nur langsam oder gar nicht. Zum Prüfen schalte den Flugmodus ein und hör eine Station an.</p>')}
      ${RF.unterwegsStart()}
      <section class="block"><div><h2>Ein paar Sätze</h2><table class="saetze">${h.saetze.map(([d, hz, py]) => `<tr><td>${esc(d)}</td><td>${sprich(hz, py)}</td></tr>`).join('')}</table></div></section>
      <section class="block"><div><details class="nachweise"><summary>Bildnachweise</summary><ul>${Object.values(RF.bilder).map(b => `<li>${esc(b.t)}: <a href="${esc(b.s)}">${esc(b.a)}</a>, ${b.lu ? `<a href="${esc(b.lu)}">${esc(b.l)}</a>` : esc(b.l)}, verkleinert</li>`).join('')}</ul></details></div></section>`;
  }

  /* Karte einer Stadt mit allen Orten, Nummern wie in der Liste darunter (js/stadtkarten.js) */
  const OSM = '<p class="hinweis">Kartengrundlage: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende</p>';
  const stadtkarte = s => { const k = RF.stadtkarten[s.id]; return k ? `<section class="block"><div><h2>Karte</h2><svg class="plan stadtplan" viewBox="0 0 100 ${k.h}" role="group" aria-label="Karte mit den Orten in und um ${s.n}">${k.svg}${s.orte.map(([id, n], i) => {
    const [x, y, tx, ty, name, anker] = k.orte[id] || []; return x == null || !RF.orte[id] ? '' : `<a href="#${id}" aria-label="${i + 1}: ${esc(n)}"><circle class="griff" cx="${x}" cy="${y}" r="5"/><circle class="punkt" cx="${x}" cy="${y}" r="2.900"/><text x="${x}" y="${y + 1.200}">${i + 1}</text><text class="ortsname" style="text-anchor:${anker}" x="${tx}" y="${ty + 1.200}">${esc(name)}</text></a>`; }).join('')}</svg><p class="hinweis">Tipp auf einen Ort, um ihn zu öffnen.</p>${OSM}</div></section>` : ''; };

  function stadt(s) {
    kopf('Alle Städte', '');
    return `<div class="held">${s.bild ? bild(s.bild) : ''}<div class="wort"><h1>${s.n}</h1>${sprich(s.hz, s.py)}<p>${esc(s.k)}</p></div></div>
      ${s.stationen ? `<section class="block"><div><h2>Zum Einstieg</h2><ul class="liste">${s.stationen.map(zeile).join('')}</ul></div></section>` : ''}
      ${stadtkarte(s)}
      <section class="block"><div><h2>Orte</h2><ul class="liste">${s.orte.map(([id, n, hz], i) => { const o = RF.orte[id];
        return o ? `<li><a href="#${id}"><span class="nr">${i + 1}</span><span>${esc(n)}</span><small>${summe(o.stationen)} Min.</small></a></li>` : `<li><span class="bald"><span class="nr">${i + 1}</span><span>${esc(n)}</span><small>in Arbeit</small></span></li>`; }).join('')}</ul></div></section>
      ${RF.unterwegsStadt(s)}
      ${s.tipps ? `<section class="block"><div><h2>Gut zu wissen</h2>${dl(s.tipps)}</div></section>` : ''}
      ${s.orte.some(([id]) => RF.orte[id]) ? ladeknopf(s) : ''}`;
  }

  function ort(o) {
    const s = RF.staedte.find(s => s.id === o.stadt), p = o.praktisch;
    kopf(s.n, s.id);
    return `<div class="held">${bild(o.bild)}<div class="wort"><h1>${esc(o.n)}</h1>${sprich(o.hz, o.py)}<p>${esc(o.k)}</p></div></div>
      <section class="block"><div><button class="knopf" data-spiel="${(o.stationen.find(x => !x.allein && !gehoert.has(x.id)) || o.stationen[0]).id}">${I.play}${o.stationen.some(x => gehoert.has(x.id)) ? 'Rundgang fortsetzen' : 'Rundgang starten'}</button>
        <p class="hinweis">${o.stationen.length} Stationen, ${summe(o.stationen)} Minuten zum Hören. Zeit vor Ort: ${esc(o.dauer)}.</p></div></section>
      ${RF.plaene[o.id] ? `<section class="block"><h2>Lageplan</h2><svg class="plan" viewBox="0 0 100 ${RF.planhoehe[o.id] || 104}" role="group" aria-label="Lageplan mit Stationen">${RF.plaene[o.id]}${o.stationen.map((x, i) => x.x == null ? '' : `<a href="#${x.id}" class="${gehoert.has(x.id) ? 'gehoert' : ''}" aria-label="Station ${i + 1}: ${esc(x.n)}"><circle class="griff" cx="${x.x}" cy="${x.y}" r="5"/><circle class="punkt" cx="${x.x}" cy="${x.y}" r="2.900"/><text x="${x.x}" y="${x.y + 1.200}">${i + 1}</text></a>`).join('')}</svg>${RF.planhoehe[o.id] ? OSM : ''}</section>` : ''}
      <section class="block"><div><h2>Stationen</h2><ul class="liste">${o.stationen.map(zeile).join('')}</ul></div></section>
      ${RF.fahrerKnoepfe(o) ? `<section class="block"><div><h2>Mit dem Taxi hin</h2>${RF.fahrerKnoepfe(o)}</div></section>` : ''}
      <section class="block"><div><h2>Praktisch</h2>${dl(p.z)}<p class="hinweis">Stand: ${p.stand}. Quelle: ${p.quelle[1] ? `<a href="${p.quelle[1]}">${esc(p.quelle[0])}</a>` : esc(p.quelle[0])}</p></div></section>`;
  }

  function station(s) {
    kopf(s.ort ? s.ort.n : s.stadt.n, s.ort ? s.ort.id : s.stadt.id);
    const vor = s.liste[s.nr - 2], nach = s.liste[s.nr];
    const bilder = s.bild.filter(b => RF.bilder[b]);
    return `${bilder.length ? `<div class="galerie"><div>${bilder.map(b => `<figure class="${RF.bilder[b].h > RF.bilder[b].w ? 'hoch' : ''}">${bild(b)}<figcaption>${esc(RF.bilder[b].t)}</figcaption></figure>`).join('')}</div></div>` : ''}
      <div class="stationskopf"><h1>${esc(s.n)}</h1><div>${sprich(s.hz, s.py)}</div><p class="wo">${esc(s.wo)}</p>
        ${RF.ton[s.id] ? `<button class="knopf" data-spiel="${s.id}" id="hoeren"></button>` : ''}${s.allein ? '<p class="hinweis">Diese Station startet nie von selbst, nur wenn du sie antippst.</p>' : ''}</div>
      ${RF.streifen(s, esc)}
      <article class="block lesetext"><div>${s.t.map((t, i) => `<p data-i="${i}">${reich(t)}</p>`).join('')}</div></article>
      <section class="schau"><div><h2>Schau genau hin</h2><p>${esc(s.schau)}</p></div></section>
      <section class="block">${dl(s.f, 'fakten')}</section>
      ${s.zeit.length ? `<section class="block"><div><h2>In der Geschichte</h2><div class="zeitlinks">${s.zeit.map(([a, t]) => `<a href="../index.html#${a}">${esc(t)}<span aria-hidden="true">→</span></a>`).join('')}</div></div></section>` : ''}
      <nav class="block" aria-label="Stationen"><div class="weiter">${vor ? `<a href="#${vor.id}"><small>Zurück</small>${esc(vor.n)}</a>` : ''}${nach ? `<a href="#${nach.id}"><small>Weiter</small>${esc(nach.n)}<span>${esc(nach.wo)}</span></a>` : ''}</div></nav>`;
  }

  /* Zurück in eine Liste: dort weitermachen, wo man sie verlassen hat */
  const lage = {}, eltern = id => { const s = stationen[id]; return s ? (s.ort || s.stadt).id : Object.hasOwn(RF.orte, id) ? RF.orte[id].stadt : RF.seite(id)?.hoch[1] ?? ''; };
  history.scrollRestoration = 'manual';
  let neueFassung = false, laedt = null, laeuft = null;
  let ansicht = null, seite = null, zuletzt = merk.lies('letzte', {});
  function zeig() {
    if (neueFassung && !laeuft && !laedt) { neueFassung = false; return location.reload(); }
    let id = ''; try { id = decodeURIComponent(location.hash.slice(1)); } catch {}
    const se = RF.seite(id), st = stationen[id], o = Object.hasOwn(RF.orte, id) ? RF.orte[id] : undefined, c = RF.staedte.find(s => s.id === id);
    const farbe = (st?.stadt || se?.stadt || c || RF.staedte.find(s => s.id === o?.stadt))?.farbe || '#a8322a';
    document.documentElement.style.setProperty('--stadt', farbe);
        if (seite !== null) lage[seite] = scrollY; const herauf = seite && eltern(seite) === id; seite = id;
    if (se) kopf(...se.hoch);
    $('inhalt').innerHTML = se ? se.html() : st ? station(st) : o ? ort(o) : c ? stadt(c) : start();
    document.title = (se || st || o || c)?.n ? `${(se || st || o || c).n} – China-Reiseführer` : 'China-Reiseführer';
    ansicht = st ? id : null; scrollTo(0, zuletzt.id === id && zuletzt.y || herauf && lage[id] || 0); knoepfe(); markiere();
    zuletzt = {}; merk.setz('letzte', { id: se || st || o || c ? id : '', z: Date.now() }); merk.setz('zurueck', null);
    if (c) offlineStand(c); else if (!se && !st && !o) offlineStand(ALLE);
  }

  /* ---- Audioguide ---- */
  const ton = $('ton'); let absatz = -1, zieht = false, stelle = 0;
  const tempi = [1, 1.15, 1.3, 1.5, .85]; let tempo = merk.lies('tempo', 1); if (!tempi.includes(tempo)) tempo = 1;
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function spiele(id, ab = 0) {
    const s = stationen[id]; if (!RF.ton[id]) return;
    if (laeuft !== id || ton.error) {
      if (laeuft !== id) stelle = ab; else if (!ab) ab = stelle;
      laeuft = id; absatz = -1; ton.src = tonDatei(id);
      $('spieler').hidden = false; document.body.classList.add('ton');
      $('sp-titel').textContent = s.n; $('sp-titel').href = '#' + id; $('sp-pos').value = 0;
      if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: s.n, artist: s.ort?.n || s.stadt.n, album: 'China-Reiseführer', artwork: [{ src: new URL(`bilder/${s.bild[0] || s.ort.bild}.webp`, location.href).href, type: 'image/webp' }] });
    }
    if (ab) { if (ton.readyState) ton.currentTime = ab; else ton.addEventListener('loadedmetadata', () => { ton.currentTime = ab; }, { once: true }); }
    ton.defaultPlaybackRate = ton.playbackRate = tempo;
    ton.play().catch(knoepfe);   // Fehler meldet der Behandler unten
  }
  function knoepfe() {
    const an = laeuft && !ton.paused;
    $('sp-play').innerHTML = an ? I.pause : I.play; $('sp-play').setAttribute('aria-label', an ? 'Pause' : 'Abspielen'); $('sp-tempo').textContent = String(tempo).replace('.', ',') + '×'; $('sp-tempo').setAttribute('aria-label', 'Tempo ' + $('sp-tempo').textContent);
    if ($('hoeren')) $('hoeren').innerHTML = an && laeuft === ansicht ? `${I.pause}Pause` : `${I.play}Anhören, ${mmss(RF.ton[ansicht].d)}`;
  }
  function markiere() {
    const m = laeuft && RF.ton[laeuft].m; let i = -1;
    if (m) while (i + 1 < m.length && ton.currentTime >= m[i + 1] - .05) i++;
    const neu = i !== absatz; absatz = i;
    document.querySelectorAll('.lesetext p').forEach(p => p.classList.toggle('jetzt', laeuft === ansicht && laeuft && ton.currentTime > 0 && +p.dataset.i === i));
    return neu;
  }
  ton.addEventListener('timeupdate', () => {
    if (!laeuft) return; if (ton.currentTime) stelle = ton.currentTime; if (!zieht) { $('sp-pos').value = 1000 * ton.currentTime / RF.ton[laeuft].d; $('sp-pos').setAttribute('aria-valuetext', `${mmss(ton.currentTime)} von ${mmss(RF.ton[laeuft].d)}`); }
    if (markiere() && laeuft === ansicht && !ton.paused) { const p = document.querySelector('.lesetext p.jetzt'); if (p) { const r = p.getBoundingClientRect(); if (r.bottom > innerHeight - 165 || r.top < 60) p.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } }
  });
  ton.addEventListener('error', () => { $('sp-titel').textContent = 'Kein Netz, kein Ton. Lies solange hier weiter.'; ton.pause(); knoepfe(); });
  ton.addEventListener('waiting', () => { if (laeuft) $('sp-titel').textContent = 'Lädt …'; });
  ton.addEventListener('playing', () => { if (laeuft) $('sp-titel').textContent = stationen[laeuft].n; });
  ton.addEventListener('play', knoepfe); ton.addEventListener('pause', knoepfe);
  /* Stationen mit allein: 1 startet nur, wer sie selbst antippt */
  const daneben = (s, d) => { let i = s.nr - 1 + d; while (s.liste[i]?.allein) i += d; return s.liste[i]; };
  ton.addEventListener('ended', () => {
    gehoert.add(laeuft); merk.setz('gehoert', [...gehoert]);
    const s = stationen[laeuft], n = daneben(s, 1), hier = ansicht === laeuft;
    if (n && RF.ton[n.id]) { spiele(n.id); if (hier) location.hash = n.id; } else knoepfe();
  });
  const springe = d => { if (laeuft) ton.currentTime = Math.max(0, Math.min(RF.ton[laeuft].d, ton.currentTime + d)); };
  const nachbar = d => { const s = stationen[laeuft], n = s && daneben(s, d); if (n) { const hier = ansicht === laeuft; spiele(n.id); if (hier) location.hash = n.id; } };
  if ('mediaSession' in navigator) for (const [a, f] of [['play', () => ton.play()], ['pause', () => ton.pause()], ['seekbackward', () => springe(-15)], ['seekforward', () => springe(15)], ['previoustrack', () => nachbar(-1)], ['nexttrack', () => nachbar(1)]]) try { navigator.mediaSession.setActionHandler(a, f); } catch {}
  $('sp-play').onclick = () => ton.paused ? spiele(laeuft) : ton.pause();
  $('sp-zurueck').onclick = () => springe(-15); $('sp-vor').onclick = () => springe(15);
  $('sp-tempo').onclick = () => { tempo = tempi[(tempi.indexOf(tempo) + 1) % tempi.length]; ton.playbackRate = ton.defaultPlaybackRate = tempo; merk.setz('tempo', tempo); knoepfe(); };
  $('sp-pos').addEventListener('input', () => { zieht = true; });
  $('sp-pos').addEventListener('change', e => { ton.currentTime = e.target.value / 1000 * RF.ton[laeuft].d; zieht = false; });

  /* ---- Chinesische Aussprache: Stimme des Geräts ---- */
  function sage(hz) {
    if (!('speechSynthesis' in window)) return;
    if (!ton.paused) ton.pause();
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(hz); u.lang = 'zh-CN'; u.rate = .8;
    const v = speechSynthesis.getVoices().find(v => /^zh[-_]CN/i.test(v.lang)); if (v) u.voice = v; speechSynthesis.speak(u);
  }
  document.addEventListener('click', e => {
    const w = e.target.closest('.zeitlinks a, .epochen a'); if (w && stationen[ansicht]) { const z = Date.now(); merk.setz('letzte', { id: ansicht, z, y: scrollY }); merk.setz('zurueck', { id: ansicht, n: stationen[ansicht].n, z }); }
    const n = e.target.closest('[data-sprich]'); if (n) return sage(n.dataset.sprich);
    const k = e.target.closest('[data-spiel]'); if (k) { const id = k.dataset.spiel; if (laeuft === id && !ton.paused) ton.pause(); else { spiele(id); if (ansicht !== id) location.hash = id; } return; }
    const l = e.target.closest('#laden'); if (l) return laden(gruppe(l.dataset.stadt));
    const p = e.target.closest('.lesetext p'); if (p && laeuft === ansicht && !getSelection().toString()) spiele(ansicht, RF.ton[ansicht].m[p.dataset.i]);
  });

  /* Punkte im Lageplan liegen oft dicht: es gilt immer der nächste */
  document.addEventListener('click', e => {
    const g = e.detail && e.target.closest('svg.plan'); if (!g || e.target.closest('.hinweis')) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(g.getScreenCTM().inverse()); let a = null, best = 6.5;
    g.querySelectorAll('.punkt').forEach(k => { const w = Math.hypot(k.cx.baseVal.value - p.x, k.cy.baseVal.value - p.y); if (w < best) { best = w; a = k.closest('a'); } });
    if (a) { e.preventDefault(); location.hash = a.getAttribute('href'); }
  });
  /* Ohne Netz und ohne heruntergeladene Stadt fehlen Bilder: dann nur den Text zeigen */
  document.addEventListener('error', e => { const b = e.target; if (b.matches?.('.galerie img')) { const g = b.closest('.galerie'); b.closest('figure').remove(); if (!g.querySelector('figure')) g.remove(); } else if (b.matches?.('.held img')) b.remove(); }, true);

  /* ---- Offline: eine Stadt (oder alle) mit Bildern und Ton speichern ---- */
  const gruppe = id => id === ALLE.id ? ALLE : RF.staedte.find(s => s.id === id);
  const dateien = s => {
    if (s === ALLE) return [...new Set(RF.staedte.flatMap(dateien))];
    const l = Object.values(stationen).filter(x => x.stadt === s), b = new Set([s.bild, ...s.orte.map(([id]) => RF.orte[id]?.bild), ...l.flatMap(x => x.bild), ...RF.kartenBilder(s.id)].filter(Boolean));
    return [...[...b].map(x => `bilder/${x}.webp`), ...l.filter(x => RF.ton[x.id]).map(x => tonDatei(x.id))];
  };
  const mb = s => Math.round(Object.values(stationen).filter(x => s === ALLE || x.stadt === s).reduce((a, x) => a + (RF.ton[x.id]?.b || 0), 0) / 1e6 + dateien(s).filter(x => x.startsWith('bilder/')).length * .13);
  async function offlineStand(s) {
    if (!$('laden')) return; const c = await caches.open('reise-medien'), f = dateien(s);
    const hat = await Promise.all(f.map(x => c.match(x))), da = hat.filter(Boolean).length; if ($('laden')?.dataset.stadt !== s.id || laedt === s.id) return;
    $('ladestand').textContent = da === f.length ? 'Gespeichert. Text, Bilder und Ton funktionieren jetzt ohne Internet.' : da ? `${da} von ${f.length} Dateien sind schon gespeichert, ${f.length - da} sind neu oder fehlen noch. Tipp auf den Knopf, dann werden nur sie geladen.` : `Text, Bilder und Ton, etwa ${mb(s)} MB. Am besten im WLAN.`;
    $('laden').hidden = da === f.length;
  }
  async function laden(s) {
    if (laedt) { $('ladestand').textContent = `Gerade wird ${gruppe(laedt).n} geladen. Tipp danach noch einmal.`; return; }
    laedt = s.id; const stand = h => { if ($('laden')?.dataset.stadt === s.id) { $('ladestand').innerHTML = h; $('laden').disabled = laedt === s.id; } };
    const f = dateien(s), c = await caches.open('reise-medien'); navigator.storage?.persist?.();
    let n = 0;
    try {
      for (const x of f) { if (!await c.match(x)) { const r = await fetch(x); if (r.status !== 200) throw new Error(x); await c.put(x, r); } n++; stand(`${n} von ${f.length} Dateien<progress max="${f.length}" value="${n}"></progress>`); }
      const neu = new Set(f.map(x => new URL(x, location.href).href));                      // überholte Fassungen wegräumen
      for (const q of await c.keys()) { const u = new URL(q.url), alt = f.some(x => new URL(x, location.href).pathname === u.pathname); if (alt && !neu.has(u.href)) await c.delete(q); }
      navigator.serviceWorker.register('../sw.js').catch(() => {});                        // damit auch Epochen, Karte und Fäden ohne Netz gehen
      laedt = null; stand(''); offlineStand(s);
    } catch (e) { laedt = null; stand(e.name === 'QuotaExceededError' ? `Der Speicher auf dem Gerät ist voll (${n} von ${f.length} Dateien gesichert). Schaff Platz und tipp noch einmal.` : `Nach ${n} von ${f.length} Dateien abgebrochen. Prüf die Verbindung und tipp noch einmal, es geht an derselben Stelle weiter.`); }
  }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    const vorher = navigator.serviceWorker.controller?.scriptURL === new URL('sw.js', location.href).href;
    navigator.serviceWorker.register('sw.js').then(r => addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); })).catch(() => {});
    // Neue Fassung geladen: Seite neu öffnen, aber nie mitten in einer Station.
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (vorher) neueFassung = true; });   // zeig() lädt beim nächsten Seitenwechsel neu
  }

  addEventListener('hashchange', zeig); zeig();
}
