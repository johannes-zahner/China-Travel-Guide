/* Seiten für unterwegs: #buchen, #zug, #hilfe, #fahrer-<stadt>, #essen-<stadt>, #tee-<stadt>. Dazu die Großanzeige und der Epochenstreifen.
   Inhalte: js/inhalt/unterwegs.js. app.js ruft RF.seite(id, h) auf; h enthält die Bausteine esc, sprich, merk, bild. */
{
  const TAG = 864e5, stadtVon = (id) => RF.staedte.find((s) => s.id === id);
  let esc, sprich, merk, bild;
  const block = (t, h, k = '') => `<section class="block ${k}"><div>${t ? `<h2>${t}</h2>` : ''}${h}</div></section>`;
  const titel = (n, k) => `<div class="titel"><h1>${esc(n)}</h1><p>${esc(k)}</p></div>`;
  const gross = (o) => esc(JSON.stringify(o));

  /* ---- Dem Fahrer zeigen ---- */
  const zettel = ([, n, hz, wo]) => gross({ n, hz, wo, vor: '师傅，请送我到：', nach: '谢谢！' });
  const fahrerZeile = (f) => `<li><button type="button" class="wahl" data-gross="${zettel(f)}"><b>${esc(f[1])}</b><span class="zeichen" lang="zh-CN">${esc(f[2])}</span><small>${esc(f[4])}</small></button></li>`;
  RF.fahrerKnoepfe = (o) => { const l = (RF.fahrer[o.stadt] || []).filter((f) => f[0] === o.id); return l.map((f) => `<button type="button" class="knopf zweit" data-gross="${zettel(f)}">Dem Fahrer zeigen${l.length > 1 ? ': ' + esc(f[1].replace('Große Mauer, ', '')) : ''}</button><p class="hinweis">${esc(f[4])}</p>`).join(''); };
  function fahrer(s) {
    const hotel = merk.lies('hotel', {})[s.id] || '';
    return titel('Dem Fahrer zeigen', 'Tipp auf ein Ziel. Es erscheint groß auf Chinesisch, auch ohne Internet.') +
      block('Dein Hotel', `<label for="hotel">Name und Adresse auf Chinesisch. Kopier sie aus der Buchung oder lass sie dir an der Rezeption eintippen.</label><textarea id="hotel" rows="3" lang="zh-CN" data-stadt="${s.id}">${esc(hotel)}</textarea><button type="button" class="knopf" id="hotelZeig" ${hotel.trim() ? '' : 'disabled'}>Hotel zeigen</button>`) +
      block('Ziele', `<ul class="wahlen">${RF.fahrer[s.id].map(fahrerZeile).join('')}</ul>`) +
      block('So klappt es', '<p>Nimm ein Taxi mit Schild und Taxameter oder bestell in der App DiDi, die gibt es auf Englisch und auch in Alipay. Wer dich am Bahnhof anspricht, ist fast nie ein echtes Taxi.</p>');
  }

  /* ---- Speisekarte ---- */
  const chili = (n) => ['nicht scharf', 'leicht scharf', 'scharf', 'sehr scharf'][n];
  const karte = ([hz, py, n, t, , , b], unten) => `<li><button type="button" class="wahl${RF.bilder[b] ? ' mitbild' : ''}" data-gross="${gross({ n, hz, py, b: RF.bilder[b] && b, vor: '我要这个：', nach: '谢谢！' })}"><b>${esc(n)}</b><span class="zeichen" lang="zh-CN">${esc(hz)}</span><i>${esc(py)}</i>${bild(b, 'loading="lazy"')}<small>${esc(t)}</small><small class="art">${unten}</small></button></li>`;
  const speise = (x) => karte(x, `<span>${x[4] ? esc(x[4][0].toUpperCase() + x[4].slice(1)) : 'Ohne Fleisch'}</span><span class="schaerfe s${x[5]}">${chili(x[5])}</span>`);
  function essen(s) {
    return titel(`Essen in ${s.n}`, 'Tipp auf ein Gericht, dann kannst du es zeigen oder vorlesen lassen. Die Bilder sind Beispiele, auf deinem Teller kann es anders aussehen.') +
      block('', `<ul class="wahlen">${RF.speisen[s.id].map(speise).join('')}</ul>`) +
      block('Überall und nie scharf', `<ul class="wahlen">${RF.speisen.ueberall.map(speise).join('')}</ul>`) +
      block('Zeichen erkennen', `<p>Diese Zeichen stehen auf jeder Karte. Steht nur 肉 (ròu, Fleisch) da, ist fast immer Schwein gemeint.</p><div class="zeichenliste">${RF.zeichen.map(([hz, py, d]) => `<button type="button" data-sprich="${hz}" aria-label="${esc(d)}, ${esc(py)} anhören"><span class="zeichen" lang="zh-CN">${hz}</span><b>${esc(d)}</b><small>${esc(py)}</small></button>`).join('')}</div>`) +
      block('', '<p class="hinweis">Rezepte ändern sich von Küche zu Küche. „Ohne Fleisch“ heißt hier: kein Fleisch im Gericht selbst. Brühe oder Schmalz können trotzdem drin sein. Bei einer Allergie zeig dem Personal die passende Karte unter <a href="#hilfe">Wenn etwas schiefgeht</a>.</p>') +
      block('Dazu', links([['tee-' + s.id, 'Tee', `Was man in ${s.n} trinkt`]]));
  }

  /* ---- Tee ---- */
  const teeZeile = (x) => karte(x, `<span>${esc(x[4])}</span>${x[5] ? '' : '<span class="schaerfe">ohne Koffein</span>'}`);
  function tee(s) {
    const T = RF.tee;
    return titel(`Tee in ${s.n}`, 'Tipp auf einen Tee, dann kannst du ihn zeigen oder vorlesen lassen. Die Bilder sind Beispiele.') +
      block('', `<ul class="wahlen">${T[s.id].map(teeZeile).join('')}</ul>`) +
      block('So geht es', `<dl>${T.regeln.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`) +
      block('Zum Zeigen', `<ul class="wahlen">${T.saetze.map(([hz, py, n]) => `<li><button type="button" class="wahl" data-gross="${gross({ n, hz, py, vor: '', nach: '' })}"><b>${esc(n)}</b><span class="zeichen" lang="zh-CN">${esc(hz)}</span><i>${esc(py)}</i></button></li>`).join('')}</ul>`) +
      block('Überall in China', `<ul class="wahlen">${T.ueberall.map(teeZeile).join('')}</ul>`) +
      block('Weiter', links([...(T.links[s.id] || []), ['essen-' + s.id, 'Speisekarte', `Was man in ${s.n} isst`]]));
  }
  RF.kartenBilder = (sid) => [RF.speisen, RF.tee].flatMap((l) => [...l[sid], ...l.ueberall]).map((x) => x[6]).filter((b) => RF.bilder[b]);

  /* ---- Schnellzug und U-Bahn ---- */
  const schritte = (l) => `<ol class="schritte">${l.map(([n, t, ...z]) => `<li><h3>${esc(n)}</h3><p>${esc(t)}</p>${z.length ? `<div class="schilder">${z.map(([hz, py, d]) => `<button type="button" data-sprich="${hz}" aria-label="${esc(d)}, ${esc(py)} anhören"><span class="zeichen" lang="zh-CN">${hz}</span><small>${esc(d)}</small></button>`).join('')}</div>` : ''}</li>`).join('')}</ol>`;
  const zug = () => titel('Schnellzug und U-Bahn', 'Je fünf Schritte, mit den Schildern, die du suchst.') + block('Mit dem Schnellzug', schritte(RF.fahren.zug)) + block('Mit der U-Bahn', schritte(RF.fahren.metro) + '<p class="hinweis">Stand: November 2026. Für Datong haben wir keine sicheren Angaben zur U-Bahn-Zahlung gefunden; ein Taxi ist dort einfacher.</p>');

  /* ---- Wenn etwas schiefgeht ---- */
  function hilfe() {
    const H = RF.hilfe, anruf = (l) => `<ul class="liste weg">${l.map(([nr, n, k]) => `<li><a href="tel:${nr.replace(/\s/g, '')}"><span>${esc(n)}<small>${esc(k)}</small></span><b>${esc(nr)}</b></a></li>`).join('')}</ul>`;
    return titel('Wenn etwas schiefgeht', 'Tipp auf eine Nummer, um anzurufen. Die Karten kannst du zeigen, auch ohne Internet.') +
      block('Notruf', anruf(H.notruf) + '<p class="hinweis">Dort spricht oft niemand Englisch. Bitte jemanden neben dir, für dich zu sprechen, und zeig eine der Karten.</p>') +
      block('Zum Zeigen', `<ul class="wahlen">${H.karten.map(([hz, py, n]) => `<li><button type="button" class="wahl" data-gross="${gross({ n, hz, py, vor: '', nach: '' })}"><b>${esc(n)}</b><span class="zeichen" lang="zh-CN">${esc(hz)}</span></button></li>`).join('')}</ul>`) +
      block('Was tun?', `<dl>${H.faelle.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`) +
      block('Botschaft und Konsulat', anruf(H.vertretung) + '<p class="hinweis">Stand: Dezember 2026. Quelle: <a href="https://www.auswaertiges-amt.de/de/service/laender/china-node/china-200470">Auswärtiges Amt</a></p>');
  }

  /* ---- Buchungskalender ---- */
  const fmt = (o) => new Intl.DateTimeFormat('de-DE', o);
  const tagF = fmt({ weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC' }), uhrD = fmt({ hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Berlin' }), tagD = fmt({ weekday: 'short', day: 'numeric', month: 'long', timeZone: 'Europe/Berlin' });
  const heute = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
  function rechne(b, wert) {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(wert || ''); if (!m) return null;
    const ziel = Date.UTC(+m[1], m[2] - 1, +m[3]), ab = ziel - (b.frei ?? b.rat) * TAG, r = { ziel, ab, zu: b.zu?.includes(new Date(ziel).getUTCDay()) };
    if (b.uhr) { const jetzt = new Date(ab + (b.uhr - 8) * 36e5); r.wann = `${tagF.format(ab)}, ${b.uhr} Uhr in China. In Deutschland ist es dann ${uhrD.format(jetzt)} Uhr${tagD.format(jetzt) === tagF.format(ab) ? '' : ' am ' + tagD.format(jetzt)}.`; r.offen = Date.now() >= jetzt; }
    else { r.wann = tagF.format(ab) + '.'; r.offen = heute() >= ab; }
    r.vorbei = heute() > ziel; return r;
  }
  const stand = () => merk.lies('buchen', {});
  function auskunft(b, e = {}) {
    const r = rechne(b, e.d); if (!r) return `<p class="hinweis">${b.frei ? `Der Verkauf beginnt ${b.frei === 14 ? 'etwa zwei Wochen' : b.frei + ' Tage'} vorher${b.uhr ? `, um ${b.uhr} Uhr in China` : ''}.` : `Unser Rat: mindestens ${b.rat} Tage vorher.`}</p>`;
    return `${r.zu ? `<p class="warnung">${esc(b.zuText || 'Montags geschlossen. Such einen anderen Tag.')}</p>` : ''}<p class="wann">${r.vorbei ? 'Der Tag ist vorbei.' : e.ok ? 'Gebucht.' : `<b>${b.frei ? (r.offen ? 'Verkauf läuft seit' : 'Buchen ab') : 'Buchen bis spätestens'}</b> ${esc(r.wann)}`}</p>`;
  }
  function naechste() {
    const s = stand(), l = RF.buchen.map((b) => [b, rechne(b, s[b.id]?.d)]).filter(([b, r]) => r && !r.vorbei && !s[b.id].ok).sort((a, b) => a[1].ab - b[1].ab), ok = RF.buchen.filter((b) => s[b.id]?.ok).length;
    return `<p>${ok} von ${RF.buchen.length} gebucht.</p>${l.length ? `<ol class="naechste">${l.map(([b, r]) => `<li class="${r.offen && b.frei ? 'jetzt' : ''}"><b>${esc(b.n)}</b><span>${r.offen && b.frei ? 'jetzt buchen' : (b.frei ? 'ab ' : 'bis ') + tagF.format(r.ab)}</span></li>`).join('')}</ol>` : '<p class="hinweis">Trag unten deine Tage ein. Dann steht hier, was du wann buchen musst.</p>'}`;
  }
  function buchen() {
    const s = stand();
    return titel('Buchungskalender', 'Trag ein, wann du wohin willst. Die Seite rechnet aus, ab wann du buchen kannst. Alles bleibt auf diesem Gerät.') +
      block('Als Nächstes', `<div id="naechste" aria-live="polite">${naechste()}</div>`) +
      block('Deine Tage', `<ul class="buchungen">${RF.buchen.map((b) => { const e = s[b.id] || {}; return `<li data-buchung="${b.id}" class="${e.ok ? 'fertig' : ''}"><h3>${b.seite || RF.orte[b.id] ? `<a href="#${b.seite || b.id}">${esc(b.n)}</a>` : esc(b.n)}</h3><p>${esc(b.t)}</p>
        <div class="felder"><label>Dein Tag<input type="date" value="${esc(e.d || '')}" min="2026-12-01" max="2028-12-31"></label><label class="haken"><input type="checkbox" ${e.ok ? 'checked' : ''}>Gebucht</label></div><div class="auskunft">${auskunft(b, e)}</div></li>`; }).join('')}</ul>`) +
      block('', '<p class="hinweis">Vorlaufzeiten und Schließtage: Stand November 2026. Die Häuser ändern sie manchmal kurzfristig, vor allem rund um Feiertage und den Volkskongress Anfang März. Das Datum gilt für den Beginn des Verkaufs, nicht für freie Plätze.</p>');
  }
  document.addEventListener('change', (ev) => {
    const li = ev.target.closest('[data-buchung]'); if (!li) return;
    const s = stand(), id = li.dataset.buchung, d = li.querySelector('[type=date]').value, ok = li.querySelector('[type=checkbox]').checked;
    s[id] = { d, ok }; merk.setz('buchen', s); li.classList.toggle('fertig', ok);
    li.querySelector('.auskunft').innerHTML = auskunft(RF.buchen.find((b) => b.id === id), s[id]); document.getElementById('naechste').innerHTML = naechste();
  });
  document.addEventListener('input', (ev) => {
    if (ev.target.id !== 'hotel') return; const h = merk.lies('hotel', {}); h[ev.target.dataset.stadt] = ev.target.value; merk.setz('hotel', h);
    document.getElementById('hotelZeig').disabled = !ev.target.value.trim();
  });

  /* ---- Großanzeige ---- */
  let wach = null;
  const feld = document.createElement('dialog'); feld.id = 'gross'; feld.setAttribute('aria-label', 'Zum Zeigen'); document.body.append(feld);
  function zeigGross(o) {
    const lang = o.hz.length;
    feld.innerHTML = `<div class="zettel" lang="zh-CN">${o.b ? bild(o.b) : ''}${o.vor ? `<p class="satz">${esc(o.vor)}</p>` : ''}<p class="hz" style="--z:${lang <= 4 ? 4.4 : lang <= 6 ? 6.3 : lang <= 16 ? 5.3 : 9}">${esc(o.hz)}</p>${o.wo ? `<p class="adr">${esc(o.wo)}</p>` : ''}${o.nach ? `<p class="satz">${esc(o.nach)}</p>` : ''}</div>
      <div class="unten"><p>${esc(o.n)}${o.py ? (/[.!?]$/.test(o.n) ? ' ' : ', ') + esc(o.py) : ''}${o.b ? `<small>Bild: ${esc(RF.bilder[o.b].t)}</small>` : ''}</p><div><button type="button" data-sprich="${esc(o.vor + o.hz)}">Vorlesen</button><button type="button" class="voll" data-gross-zu>Schließen</button></div></div>`;
    feld.showModal(); navigator.wakeLock?.request('screen').then((w) => { feld.open ? wach = w : w.release(); }).catch(() => {});
  }
  feld.addEventListener('close', () => { wach?.release(); wach = null; window.speechSynthesis?.cancel(); });
  document.addEventListener('click', (ev) => {
    const g = ev.target.closest('[data-gross]'); if (g) zeigGross(JSON.parse(g.dataset.gross));
    if (ev.target.closest('#hotelZeig')) zeigGross({ n: 'Dein Hotel', hz: document.getElementById('hotel').value.trim(), vor: '师傅，请送我到：', nach: '谢谢！' });
    if (ev.target.closest('[data-gross-zu]')) feld.close();
  });
  addEventListener('hashchange', () => feld.open && feld.close());
  /* Ohne Netz und ohne heruntergeladene Stadt fehlen die Bilder: dann nur den Text zeigen */
  document.addEventListener('error', (ev) => { const b = ev.target; if (b.matches?.('.wahl img, .zettel img')) { b.closest('.wahl')?.classList.remove('mitbild'); b.remove(); } }, true);

  /* ---- Epochenstreifen an jeder Station ---- */
  RF.epochenVon = (s) => (s.ep ?? RF.epVon.station[s.id] ?? RF.epVon.ort[s.ort?.id] ?? '').split(' ').filter((x) => RF.epochen[x]);
  RF.streifen = (s, e) => {
    const l = RF.epochenVon(s); if (!l.length) return '';
    return `<section class="epochen" aria-label="Epoche"><div class="band" aria-hidden="true">${Object.entries(RF.epochen).map(([id, x]) => `<i class="${l.includes(id) ? 'an' : ''}" style="--f:${x[3]}"></i>`).join('')}</div>${l.map((id) => { const x = RF.epochen[id]; return `<a href="../index.html#epoche-${id}" style="--f:${x[3]}"><i></i><span><b>${e(x[0])}</b>, ${e(x[1])}<small>In Europa: ${e(x[2])}</small></span></a>`; }).join('')}</section>`;
  };

  /* ---- Links dorthin ---- */
  const links = (l) => `<ul class="liste weg">${l.map(([a, n, k]) => `<li><a href="#${a}"><span>${esc(n)}<small>${esc(k)}</small></span><span aria-hidden="true">→</span></a></li>`).join('')}</ul>`;
  RF.unterwegsStart = () => block('Für unterwegs', links([['buchen', 'Buchungskalender', 'Was du wann reservieren musst'], ['zug', 'Schnellzug und U-Bahn', 'In je fünf Schritten'], ['hilfe', 'Wenn etwas schiefgeht', 'Notruf, Botschaft und Karten zum Zeigen']]));
  RF.unterwegsStadt = (s) => block('Für unterwegs', links([['fahrer-' + s.id, 'Dem Fahrer zeigen', 'Alle Ziele groß auf Chinesisch'], ['essen-' + s.id, 'Speisekarte', 'Was du hier essen solltest'], ['tee-' + s.id, 'Tee', 'Was man hier trinkt'], ['zug', 'Schnellzug und U-Bahn', 'In je fünf Schritten'], ['hilfe', 'Wenn etwas schiefgeht', 'Notruf, Botschaft und Karten zum Zeigen']]));

  RF.start = (h) => { ({ esc, sprich, merk, bild } = h); };
  RF.seite = (id) => {
    const [, a, sid] = /^(fahrer|essen|tee)-(\w+)$/.exec(id) || [], s = stadtVon(sid);
    if (id === 'buchen') return { n: 'Buchungskalender', hoch: ['Alle Städte', ''], html: buchen };
    if (id === 'hilfe') return { n: 'Wenn etwas schiefgeht', hoch: ['Alle Städte', ''], html: hilfe };
    if (id === 'zug') return { n: 'Schnellzug und U-Bahn', hoch: ['Alle Städte', ''], html: zug };
    if (s) return { n: a === 'fahrer' ? 'Dem Fahrer zeigen' : `${a === 'tee' ? 'Tee' : 'Essen'} in ${s.n}`, hoch: [s.n, s.id], stadt: s, html: () => ({ fahrer, essen, tee })[a](s) };
    return null;
  };
}
