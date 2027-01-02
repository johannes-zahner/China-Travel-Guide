/* Verbindet alles: Bereiche, Blatt mit Einzelheiten, Suche, Rote Fäden, Links von außen. */
{
  const { $, esc, klemm } = CH;
  const ic = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const buehne = $('buehne'), blatt = $('blatt'), inhalt = $('inhalt');
  let tab = 'epochen', zeitTab = 'epochen' /* zuletzt benutzte Ansicht der Zeit */, offen = null, stand = 0, faden = null, schritt = 0;

  /* ---- Zwei Ansichten der Zeit mit denselben Befehlen (epochen.js, strom.js) ---- */
  const ZL = CH.leisten;
  const istZeit = (t) => t in ZL, alle = (was, ...x) => Object.values(ZL).forEach((z) => z[was](...x));
  const zielBild = () => tab !== 'karte' ? 'karte' : zeitTab === 'strom' ? 'strom' : 'klapp';
  const zeitName = () => zeitTab === 'strom' ? 'Im Zeitstrom' : 'In den Epochen';
  const anderer = () => tab === 'karte' ? zeitTab : 'karte';

  /* ---- Bereiche ---- */
  function zeigTab(t, mitJahr = true) {
    if (t === tab) return;
    const vor = tab, war = istZeit(vor) ? ZL[vor].jetzt() : null /* messen, solange sichtbar */; tab = t;
    for (const s of [...Object.keys(ZL), 'karte', 'faeden']) $(s).hidden = s !== t;
    if (istZeit(t)) zeitTab = t;
    document.querySelectorAll('[data-tab]').forEach((b) => b.dataset.tab === t ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    if (vor === 'karte') CH.karteZuSeite();
    if (t === 'faeden') { zu(); fadenAus(); CH.kopf('Rote Fäden', 'Geführte Wege', '#d13b2a', ''); }
    if (t === 'karte') { requestAnimationFrame(() => { if (mitJahr) CH.karteJahr(offen ? jahrVonOffen() : war ?? CH.karteStand()); CH.karteAuf(); }); }
    if (istZeit(t)) {
      const y = offen && offen !== 'su' ? jahrVonOffen() : vor === 'karte' ? CH.karteStand() : war;
      requestAnimationFrame(() => { ZL[t].auf(); if (!mitJahr) return; if (faden && !offen) fadenZeig(true); else if (offen?.startsWith('er:')) ZL[t].ereignis(CH.E[offen.slice(3)]); else if (y !== null) ZL[t].jahr(y); });
    }
  }
  document.querySelectorAll('[data-tab]').forEach((b) => { b.onclick = () => { if (istZeit(tab) && b.dataset.tab === tab) { zu(); ZL[tab].ganz(); } zeigTab(b.dataset.tab); }; });
  const jahrVonOffen = () => { const [a, id] = offen.split(':'); if (a === 'er') return CH.E[id].y; if (a === 're') { const r = CH.R[id], j = { whan: -50, tangd: 700, qingd: 1760, mongolen: 1260, yuand: 1300, mingd: 1410, qinstaat: -300, zhanguo: -330 }[id]; return j ?? (r.y0 + r.y1) / 2; } if (a === 'ka') return CH.EP[id].y0; return CH.karteStand(); };

  /* ---- Blatt ---- */
  const hoehe = () => buehne.clientHeight, breit = () => innerWidth >= 900;
  const halb = () => Math.min(hoehe() * .56, 460);
  function stell(h) {
    stand = h; blatt.classList.toggle('offen', h > 0);
    blatt.style.transform = h ? `translateY(${breit() ? 0 : hoehe() - h}px)` : '';
    inhalt.style.paddingBottom = (breit() ? 28 : hoehe() - h + 28) + 'px';
    alle('unten', h && !breit() ? Math.min(h, halb()) : 0, h && breit() ? 440 : 0);
  }
  /* Wer aus dem Reiseführer kam, findet dorthin zurück (reise/js/app.js merkt sich Station und Uhrzeit) */
  const ausReise = (k, st) => { if (CH.ohneReise) return null; try { const z = JSON.parse(localStorage.getItem('reise-' + k)); return z && Date.now() - z.z < st * 36e5 ? z : null; } catch { return null; } };
  const zurueck = () => { const z = ausReise('zurueck', 3); return z ? `<a class="zurueck" href="reise/index.html#${encodeURIComponent(z.id)}">${ic('zurueck')}<span>Zurück zu: ${esc(z.n)}</span></a>` : ''; };
  $('reiseTab').addEventListener('click', () => { const z = ausReise('letzte', 12); $('reiseTab').href = 'reise/index.html' + (z?.id ? '#' + encodeURIComponent(z.id) : ''); });
  CH.blattHoehe = () => faden && !$('fbar').hidden ? $('fbar').offsetHeight + 118 : stand && !breit() ? Math.min(stand, halb()) : 0;
  function auf(id, html, art, h) {
    offen = id; $('art').textContent = art; inhalt.innerHTML = zurueck() + html; inhalt.scrollTop = 0;
    stell(h || (stand > halb() + 5 ? stand : halb())); $('fbar').hidden = true;
    if (!/^su/.test(id)) { const h2 = inhalt.querySelector('h2'); if (h2) { h2.tabIndex = -1; h2.style.outline = 'none'; h2.focus({ preventScroll: true }); } }
  }
  function zu() {
    if (!offen) return; offen = null; stell(0); speechSynthesis?.cancel?.();
    alle('wahl', faden ? faden.s[schritt][0] : null); CH.karteWahl(faden ? faden.s[schritt][0] : null); $('sucheAuf').setAttribute('aria-expanded', false);
    if (faden) fadenZeig(false); hash('');
  }
  $('blattZu').onclick = zu;
  addEventListener('keydown', (e) => { if (e.key === 'Escape') offen ? zu() : faden && fadenAus(); });
  { let z = null; const gr = $('griff');
    gr.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || breit()) return; gr.setPointerCapture(e.pointerId); z = { y: e.clientY, h: stand, t: e.timeStamp, l: e.clientY }; blatt.classList.add('zieht'); });
    gr.addEventListener('pointermove', (e) => { if (!z) return; const h = klemm(z.h + z.y - e.clientY, 60, hoehe() - 8); z.v = z.l - e.clientY; z.l = e.clientY; z.n = h; blatt.style.transform = `translateY(${hoehe() - h}px)`; });
    const los = (e) => { if (!z) return; blatt.classList.remove('zieht'); const q = z; z = null; const n = q.n ?? q.h, voll = hoehe() - 8;
      if (Math.abs(e.clientY - q.y) < 6) return stell(q.h > halb() + 5 ? halb() : voll);
      if (n < halb() * .6 || (q.v < -8 && q.h <= halb() + 5)) return zu(); stell(n > (halb() + voll) / 2 || (q.v > 6) ? voll : halb()); };
    gr.addEventListener('pointerup', los); gr.addEventListener('pointercancel', los); }
  /* Wer im halben Blatt nach unten liest, bekommt es ganz */
  inhalt.addEventListener('scroll', () => { if (!breit() && stand && stand <= halb() + 5 && inhalt.scrollTop > 40) stell(hoehe() - 8); }, { passive: true });
  addEventListener('resize', () => { if (offen) stell(stand > halb() + 5 ? hoehe() - 8 : halb()); });

  /* ---- Bausteine ---- */
  const laut = (x) => x.hz ? `<button type="button" class="laut" data-sprich="${x.hz}" aria-label="${esc(x.hz)} vorlesen, ${esc(x.py)}"><span class="ton">${ic('ton')}</span><span><span class="hz${x.hz.length > 6 ? ' lang' : ''}" lang="zh">${x.hz}</span><br><span class="py">${esc(x.py)}</span></span></button><p class="wann" data-fehler hidden></p>` : '';
  const zeile = (t, n, s, f) => `<li><button type="button" data-t="${t}">${f ? `<i class="fp" style="--f:${f}"></i>` : ''}<b>${esc(n)}</b>${s ? `<small>${esc(s)}</small>` : ''}</button></li>`;
  const liste = (h, l) => l.length ? `${h ? `<h3>${h}</h3>` : ''}<ul class="liste">${l.join('')}</ul>` : '';
  const bildHtml = (id) => { const b = CH.bilder[id]; return b ? `<figure><img src="${b.f}" alt="${esc(b.t)}" width="${b.b}" height="${b.h}" loading="lazy"><figcaption>${esc(b.t)}. <a href="${b.u}" target="_blank" rel="noopener">${esc(b.l)}, Wikimedia Commons</a></figcaption></figure>` : ''; };
  const wiki = (w) => w ? `<p><a class="fremd" href="https://de.wikipedia.org/wiki/${encodeURIComponent(w.replace(/ /g, '_'))}" target="_blank" rel="noopener">Bei Wikipedia weiterlesen: ${esc(w)}</a></p>` : '';
  const sicht = (x) => x.sicht ? `<div class="hinweis"><b>Früher sah man es so</b><p>${esc(x.sicht[0])}</p><b>Heute so</b><p>${esc(x.sicht[1])}</p></div>` : '';
  const evZeile = (e, grund) => zeile('er:' + e.id, e.n, `${CH.spanne(e.y, e.y2, e.ca)}${grund ? ' · ' + grund : ''}`);
  const reiseLink = (a, n) => `<li><a href="reise/index.html#${a}"><b>${esc(n)}</b><small>Im Reiseführer öffnen</small></a></li>`;

  /* ---- Ereignis ---- */
  function ereignis(id, fahr = true) {
    const e = CH.E[id]; if (!e) return;
    const orte = CH.orte.filter((o) => o.ev.includes(id)), r = !CH.ohneReise && CH.reise[id];
    auf('er:' + id, `<h2>${esc(e.n)}</h2><p class="wann">${CH.spanne(e.y, e.y2, e.ca)}${e.legende ? ' · Legende, nicht belegt' : ''}</p>${laut(e)}
      <p class="lead">${esc(e.k)}</p>${bildHtml(e.bild)}
      <h3>Wie es dazu kam</h3><p>${esc(e.u)}</p><h3>Was geschah</h3><p>${esc(e.v)}</p><h3>Was daraus wurde</h3><p>${esc(e.f)}</p>
      ${sicht(e)}${e.peking ? `<div class="hinweis"><b>Umstritten</b><p>${esc(e.peking)}</p></div>` : ''}
      <div class="knoepfe"><button type="button" class="knopf voll" data-wo>${ic(zielBild())}${tab === 'karte' ? zeitName() : 'Auf der Karte'}</button><button type="button" class="knopf" data-gelesen aria-pressed="${CH.gelesen.has(id)}">${CH.gelesen.has(id) ? ic('haken') + 'Gelesen' : 'Als gelesen markieren'}</button></div>
      ${liste('Führte zu', Object.entries(e.zu).filter(([z]) => CH.E[z]).map(([z, w]) => evZeile(CH.E[z], w)))}
      ${liste('Kam aus', Object.entries(e.her).map(([z, w]) => evZeile(CH.E[z], w)))}
      ${liste('Teil dieser Fäden', e.faeden.map((f) => zeile(`fa:${f.id}:${f.s.findIndex((s) => s[0] === id)}`, f.n, f.t, f.farbe)))}
      ${liste('Heute besuchen', [...(r ? [reiseLink(...r)] : []), ...orte.map((o) => zeile('or:' + o.id, o.n, o.t.split('. ')[0]))])}
      <h3>Quelle</h3>${wiki(e.w)}`, CH.bereiche[e.c][0]);
    alle('wahl', id); CH.karteWahl(id); hash('ereignis-' + id);
    if (fahr && istZeit(tab)) ZL[tab].ereignis(e);
    if (fahr && tab === 'karte') { if (Math.abs(CH.u(CH.karteStand()) - CH.u(e.y)) > .02) CH.karteGehe(e.y); CH.karteZu(e.ort); }
  }

  /* ---- Reich ---- */
  function reich(id, fahr = true, warum) {
    const r = CH.R[id]; if (!r) return;
    const ev = CH.ereignisse.filter((e) => e.y >= r.y0 && e.y <= r.y1 && e.p < 3), nah = (a, b) => Math.abs(a - b) <= 22, x = CH.reiche.filter((q) => q !== r);
    const vor = x.filter((q) => nah(q.y1, r.y0) && q.y0 < r.y0), nach = x.filter((q) => nah(q.y0, r.y1) && q.y1 > r.y1), neben = x.filter((q) => q.y0 < r.y1 - 22 && q.y1 > r.y0 + 22 && !vor.includes(q) && !nach.includes(q));
    const z = (q) => zeile('re:' + q.id, q.n, `${CH.spanne(q.y0, q.y1, q.ca)} · ${q.k}`, q.farbe);
    auf('re:' + id, `<h2>${esc(r.n)}</h2><p class="wann">${CH.spanne(r.y0, r.y1, r.ca)}${r.unsicher ? ' · nicht gesichert' : ''}<br>Zentrum: ${esc(r.stadt)}</p>${laut(r)}
      <p class="lead">${esc(r.k)}</p><p>${esc(r.t)}</p>
      <h3 id="warum">${r.offen ? 'Wie es weitergeht' : 'Warum ging es zu Ende?'}</h3><p>${esc(r.ende)}</p><h3>Was blieb?</h3><p>${esc(r.blieb)}</p>${sicht(r)}
      <div class="knoepfe"><button type="button" class="knopf voll" data-wo>${ic(zielBild())}${tab === 'karte' ? zeitName() : 'Auf der Karte'}</button></div>
      ${liste('Davor', vor.map(z))}${liste('Danach', nach.map(z))}${liste('Zur gleichen Zeit', neben.map(z))}
      ${liste('Ereignisse', ev.map((e) => evZeile(e)))}<h3>Quelle</h3>${wiki(r.w)}`, 'Reich');
    alle('wahl', 're:' + id); CH.karteWahl(CH.staaten.find((s) => s.reich === id)?.id); hash('reich-' + id);
    if (warum) inhalt.scrollTop = Math.max(0, $('warum').offsetTop - 60);
    if (fahr && istZeit(tab)) ZL[tab].reich(r, warum);
    if (fahr && tab === 'karte') CH.karteGehe(jahrVonOffen());
  }

  /* ---- Epoche ---- */
  function epoche(id, fahr) {
    const e = CH.EP[id]; if (!e) return;
    auf('ka:' + id, `<h2>${esc(e.n)}</h2><p class="wann">${CH.spanne(e.y0, e.y1)}</p><p class="lead">${esc(e.k)}</p>${bildHtml(e.bild)}<p>${esc(e.t)}</p>
      <div class="knoepfe"><button type="button" class="knopf voll" data-wo>${ic(zielBild())}${tab === 'karte' ? zeitName() : 'Auf der Karte'}</button></div>
      ${liste('Reiche', CH.reiche.filter((r) => r.ep === id).map((r) => zeile('re:' + r.id, r.n, `${CH.spanne(r.y0, r.y1, r.ca)} · ${r.k}`, r.farbe)))}
      ${liste('Wichtige Ereignisse', CH.ereignisse.filter((x) => ((x.y >= e.y0 && x.y < e.y1) || x.auch === id) && x.p === 1).map((x) => evZeile(x)))}
      <p class="wann" style="margin-top:18px">Farbe dieser Epoche: ${esc(e.stoff)}.</p>`, 'Epoche');
    hash('epoche-' + id); if (fahr && istZeit(tab)) ZL[tab].epoche(e);
  }

  /* ---- Ort ---- */
  function ort(id) {
    const o = CH.O[id]; if (!o) return;
    auf('or:' + id, `<h2>${esc(o.n)}</h2>${laut(o)}<p class="lead" style="font-size:18px">${esc(o.t)}</p>
      ${o.reise && !CH.ohneReise ? `<div class="knoepfe"><a class="knopf voll" href="reise/index.html#${o.reise}">${ic('reise')}Im Reiseführer</a></div>` : ''}
      ${liste('Was hier geschah', o.ev.map((e) => evZeile(CH.E[e])))}`, 'Ort zum Besuchen');
    if (tab !== 'karte') zeigTab('karte', false); requestAnimationFrame(() => CH.karteZu(o.ort));
  }

  /* ---- Alles Antippbare ---- */
  CH.antippen = (t) => {
    const [a, id, n] = t.split(':');
    if (a === 'ka') return epoche(id); if (a === 'er') return ereignis(id); if (a === 're') return reich(id); if (a === 'we') return reich(id, true, true); if (a === 'or') return ort(id);
    if (a === 'fa') return fadenAn(id, +n || 0);
    if (a === 'st') { const s = CH.staaten.find((s) => s.id === id), y = CH.karteStand(), r = s.reich && (['vr', 'republik', 'qin', 'jurchen'].includes(id) ? CH.reiche.find((r) => ({ vr: ['kommgeb', 'mao', 'reformzeit', 'xizeit'], republik: ['repd'], qin: ['qinstaat', 'qin'], jurchen: ['jin'] })[id].includes(r.id) && y < r.y1 && y >= r.y0) : null) || CH.R[s.reich]; if (r) return reich(r.id, false); CH.karteWahl(id); }
  };
  CH.zurKarte = (id) => { stell(Math.min(stand, halb())); zeigTab(anderer()); requestAnimationFrame(() => requestAnimationFrame(() => { const [a, x] = id.split(':'); if (a === 'er') ereignis(x); else if (a === 're') reich(x); else epoche(x, true); })); };
  $('hier').onclick = () => { const t = $('hier').dataset.t; if (t) CH.antippen(t); };
  buehne.addEventListener('click', (e) => { const b = e.target.closest('.inhalt [data-t], .faeden [data-t]'); if (b) CH.antippen(b.dataset.t); });
  inhalt.addEventListener('click', (e) => {
    const s = e.target.closest('[data-sprich]');
    if (s) { const f = s.nextElementSibling; s.classList.add('spricht'); CH.sprich(s.dataset.sprich, (m) => { s.classList.remove('spricht'); f.hidden = !m; f.textContent = m || ''; }); }
    if (e.target.closest('[data-wo]')) CH.zurKarte(offen);
    const g = e.target.closest('[data-gelesen]');
    if (g) { const id = offen.split(':')[1]; CH.gelesen.has(id) ? CH.gelesen.delete(id) : CH.gelesen.add(id); CH.merke('gelesen', [...CH.gelesen]); const j = CH.gelesen.has(id); g.setAttribute('aria-pressed', j); g.innerHTML = j ? ic('haken') + 'Gelesen' : 'Als gelesen markieren'; alle('gelesen', id, j); }
  });

  /* ---- Suche und Filter ---- */
  let filter = new Set(CH.hole('filter', Object.keys(CH.bereiche))), europa = CH.hole('europa', false); alle('filter', filter, europa);
  const glatt = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’' ·-]/g, '').replace(/ß/g, 'ss');
  let verz = null;
  const suchVerz = () => verz ||= [
    ...CH.epochen.map((e) => ['ka:' + e.id, e.n, CH.spanne(e.y0, e.y1), glatt(e.n), glatt(e.k + e.t), 0, e.farbe]),
    ...CH.reiche.map((r) => ['re:' + r.id, r.n, `${CH.spanne(r.y0, r.y1, r.ca)} · ${r.k}`, glatt(r.n + r.hz + r.py), glatt(r.k + r.t + r.stadt + r.ende + r.blieb), 1, r.farbe]),
    ...CH.ereignisse.map((e) => ['er:' + e.id, e.n, `${CH.spanne(e.y, e.y2, e.ca)} · ${e.k}`, glatt(e.n + '|' + e.hz + '|' + e.py + '|' + Math.abs(e.y)), glatt(e.k + e.u + e.v + e.f), 1 + e.p]),
    ...CH.orte.map((o) => ['or:' + o.id, o.n, 'Ort zum Besuchen', glatt(o.n + o.hz + o.py), glatt(o.t), 2, '#d13b2a'])];
  function suche() {
    alle('wahl', null);
    auf('su', `<div class="suchfeld"><input type="search" id="suchtext" placeholder="Name, Jahr oder Stichwort" aria-label="Suchen" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search"></div><div id="fund"></div>`, 'Suchen und filtern', hoehe() - 8);
    $('sucheAuf').setAttribute('aria-expanded', true); treffer(''); const f = $('suchtext'); f.oninput = () => treffer(f.value); if (breit()) f.focus();
  }
  function treffer(q) {
    const g = glatt(q); let h;
    if (g.length < 2) {
      h = `<h3 style="margin-top:4px">Welche Ereignisse zeigen?</h3><div class="marken">${Object.entries(CH.bereiche).map(([k, [n, c]]) => `<button type="button" data-b="${k}" style="--c:${c}" aria-pressed="${filter.has(k)}">${n}</button>`).join('')}</div>
        <button type="button" class="schalter" role="switch" data-eu aria-checked="${europa}">Zum Vergleich: Was geschah in Europa?</button>
        <p class="wann">Gelesen: ${CH.gelesen.size} von ${CH.ereignisse.length} Ereignissen</p>
        ${liste('Epochen', CH.epochen.map((e) => zeile('ka:' + e.id, e.n, `${CH.spanne(e.y0, e.y1)} · ${e.k}`, e.farbe)))}
        <h3>Über diese App</h3><p>Kartengrenzen sind ungefähr: Vor 1900 gab es selten Linien, eher Einflussgebiete. Im Zeitstrom ist die Zeit gestaucht, damit kurze Epochen lesbar bleiben; die Jahreszahlen zeigen den Maßstab. Todeszahlen und frühe Daten sind Schätzungen.</p><p>Küsten und Flüsse: Natural Earth. Bilder: gemeinfrei, Nachweis jeweils am Bild. Schriften: Fredoka, Nunito, Noto Serif SC (Open Font License).</p>`;
    } else {
      const l = suchVerz().map((x) => { const i = x[3].indexOf(g); return [x, i === 0 ? 0 : i > 0 ? 1 : g.length > 2 && x[4].includes(g) ? 3 : 9]; }).filter((x) => x[1] < 9).sort((a, b) => a[1] - b[1] || a[0][5] - b[0][5]).slice(0, 40);
      h = l.length ? liste('', l.map(([x]) => zeile(x[0], x[1], x[2], x[6]))) : `<p>Nichts gefunden zu „${esc(q)}“. Versuch einen Namen, ein Jahr oder ein Wort wie „Seide“.</p>`;
    }
    $('fund').innerHTML = h;
  }
  $('sucheAuf').onclick = () => { if (offen === 'su') return zu(); if (tab === 'faeden') zeigTab(zeitTab); suche(); };
  inhalt.addEventListener('click', (e) => {
    const b = e.target.closest('[data-b]'); if (b) { const k = b.dataset.b; filter.has(k) ? filter.delete(k) : filter.add(k); b.setAttribute('aria-pressed', filter.has(k)); CH.merke('filter', [...filter]); alle('filter', filter, europa); }
    const u = e.target.closest('[data-eu]'); if (u) { europa = !europa; u.setAttribute('aria-checked', europa); CH.merke('europa', europa); alle('filter', filter, europa); }
  });

  /* ---- Rote Fäden ---- */
  $('fadenListe').innerHTML = CH.faeden.map((f) => `<li><button type="button" data-t="fa:${f.id}:0" style="--f:${f.farbe}"><b>${esc(f.n)}</b><span>${esc(f.t)}</span><small>${f.s.length} Schritte, ${CH.spanne(CH.E[f.s[0][0]].y, CH.E[f.s.at(-1)[0]].y)}</small></button></li>`).join('');
  function fadenAn(id, n = 0) { faden = CH.F[id]; if (!faden) return; schritt = n; offen = null; stell(0); if (tab === 'faeden') zeigTab(zeitTab, false); alle('faden', faden); CH.karteFaden(faden); fadenZeig(true); }
  function fadenAus() { if (!faden) return; faden = null; $('fbar').hidden = true; alle('faden', null); CH.karteFaden(null); alle('wahl', null); CH.karteWahl(null); if (!offen) alle('unten', 0); hash(''); }
  function fadenZeig(fahr) {
    const [id, satz] = faden.s[schritt], e = CH.E[id], b = $('fbar'), letzt = schritt === faden.s.length - 1;
    b.style.setProperty('--f', faden.farbe); b.hidden = false; b.classList.toggle('auf-karte', tab === 'karte');
    b.innerHTML = `<div class="o"><span>${esc(faden.n)} · ${schritt + 1} von ${faden.s.length}</span><button type="button" data-f="aus" aria-label="Faden beenden">${ic('zu')}</button></div><h2>${esc(e.n)}, ${CH.spanne(e.y, 0, e.ca)}</h2><p>${esc(satz)}</p>
      <div class="u"><button type="button" class="mehr" data-f="mehr">Mehr dazu</button><div><button type="button" data-f="ort" aria-label="${tab === 'karte' ? zeitName() + ' zeigen' : 'Auf der Karte zeigen'}">${ic(zielBild())}</button><button type="button" data-f="zurueck" aria-label="Voriger Schritt" ${schritt ? '' : 'disabled'}>${ic('zurueck')}</button><button type="button" class="w" data-f="weiter">${letzt ? 'Fertig' : 'Weiter'}</button></div></div>`;
    alle('wahl', id); CH.karteWahl(id); hash('faden-' + faden.id);
    requestAnimationFrame(() => {
      const h = b.offsetHeight + 16; b.style.bottom = tab === 'karte' ? '112px' : ''; alle('unten', h);
      if (!fahr) return;
      if (istZeit(tab)) ZL[tab].schritt(e, CH.E[(faden.s[schritt + 1] || faden.s[schritt - 1])[0]]);
      else { CH.karteGehe(e.y); CH.karteZu(e.ort, .95); }
    });
  }
  $('fbar').addEventListener('click', (e) => {
    const f = e.target.closest('[data-f]')?.dataset.f; if (!f) return;
    if (f === 'aus' || (f === 'weiter' && schritt === faden.s.length - 1)) return fadenAus();
    if (f === 'weiter') { schritt++; fadenZeig(true); } if (f === 'zurueck') { schritt--; fadenZeig(true); }
    if (f === 'mehr') ereignis(faden.s[schritt][0], false);
    if (f === 'ort') { zeigTab(anderer(), false); requestAnimationFrame(() => fadenZeig(true)); }
  });

  /* ---- Adressen: #epoche-ming #reich-mingd #ereignis-verbotene #karte-1405 #karte--221 #faden-steppe ---- */
  let eigen = '';
  function hash(h) { eigen = h; try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch { /* egal */ } }
  function folge() {
    const h = decodeURIComponent(location.hash.slice(1)).replace(/^zeit$/, 'epochen'); if (!h || h === eigen) return false;
    const [, a, id] = h.match(/^(epoche|reich|ereignis|karte|faden|ort)-(.+)$/) || [];
    if (a === 'epoche' && CH.EP[id]) epoche(id, true); else if (a === 'reich' && CH.R[id]) reich(id); else if (a === 'ereignis' && CH.E[id]) ereignis(id);
    else if (a === 'faden' && CH.F[id]) fadenAn(id); else if (a === 'ort' && CH.O[id]) ort(id);
    else if (h === 'karte' || h === 'faeden' || istZeit(h)) zeigTab(h); else if (a === 'karte' && isFinite(id)) { zeigTab('karte', false); requestAnimationFrame(() => requestAnimationFrame(() => CH.karteJahr(+id))); } else return false;
    return true;
  }
  addEventListener('hashchange', () => { if (!location.hash) { zu(); zeigTab(zeitTab); } else folge(); });
  for (const t of ['gesturestart', 'gesturechange']) document.addEventListener(t, (e) => e.preventDefault());   // iPhone: Seite selbst nicht zoomen
  requestAnimationFrame(() => { ZL[tab].auf(); requestAnimationFrame(folge); });

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
}
