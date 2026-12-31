/* Ansicht „Epochen“ (Klassen z2…): Epoche → Reiche und Ereignisse → Einzelheiten, alles an Ort und Stelle.
   Kein Zoomen: normales Scrollen, eine Epoche und ein Ereignis sind höchstens offen. */
{
  const { $, esc } = CH;
  const box = $('epochen');
  const ic = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  let epoche = null, ereignis = null, wahl = null, faden = null, unten = 0, breite = 0, seite = 0;
  let filter = new Set(Object.keys(CH.bereiche)), europa = false, alles = CH.hole('z2alles', false);
  const extra = new Set();                          // seltene Ereignisse, zu denen ein Sprung geführt hat

  box.innerHTML = CH.epochen.map((e) => `<div class="z2ep" id="z2-${e.id}" style="--f:${e.farbe};--auf:${e.auf}">
    <h2><button type="button" class="z2k" data-z2="ep:${e.id}" aria-expanded="false"><i class="z2b" style="background-image:url(${CH.bilder['band-' + e.id].f})"></i><span><b>${esc(e.n)}</b><small>${CH.spanne(e.y0, e.y1)}</small><small class="kurz">${esc(e.k)}</small></span>${ic('vor')}</button></h2>
    <div class="z2in" hidden></div></div>`).join('');
  const sek = (id) => $('z2-' + id), innen = (id) => sek(id).lastElementChild;

  /* ---- Reiche als Balken: Länge = Dauer, gleiche Höhe = zur gleichen Zeit ---- */
  const mass = document.createElement('canvas').getContext('2d');
  function balken(e) {
    const c = getComputedStyle(innen(e.id)), W = Math.min(640, innen(e.id).clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight)), X = (y) => (Math.min(Math.max(y, e.y0), e.y1) - e.y0) / (e.y1 - e.y0) * W, frei = [];
    mass.font = '700 16px Alegreya, Georgia, serif';
    const t = CH.reiche.filter((r) => r.ep === e.id).sort((a, b) => a.y0 - b.y0).map((r) => {
      const a = X(r.y0), b = Math.max(a + 5, X(r.y1)), n = mass.measureText(r.n).width + 14, drin = b - a >= n, rechts = drin || b + n <= W;
      const von = drin || rechts ? a : b - (b - a) - n, bis = drin ? b : rechts ? b + n : b;
      let z = frei.findIndex((x) => x <= von + .5); if (z < 0) z = frei.length; frei[z] = bis + 3;
      return `<button type="button" class="z2r${drin ? ' drin' : rechts ? '' : ' links'}${r.unsicher ? ' unsicher' : ''}${wahl === 're:' + r.id ? ' wahl' : ''}" data-t="re:${r.id}" style="top:${z * 40}px;left:${von}px;width:${bis - von}px;--f:${r.farbe};--auf:${r.auf};--w:${b - a - 1}px" aria-label="${esc(r.n)}, ${CH.spanne(r.y0, r.y1, r.ca)}"><i></i><span>${esc(r.n)}</span></button>`;
    }).join('');
    const d = e.y1 - e.y0, s = [10, 20, 50, 100, 200, 500, 1000].find((x) => d / x <= 5), l = [];
    for (let y = Math.ceil(e.y0 / s) * s; y < e.y1; y += s) if (X(y) < W - 16 && X(y) > 12) l.push(`<s style="left:${X(y)}px"><em>${y ? Math.abs(y) + (y < 0 ? ' v.' : '') : 1}</em></s>`);
    return `<div class="z2bal" style="height:${frei.length * 40 + 20}px">${l.join('')}${t}</div>`;
  }

  /* ---- Ereignisse ---- */
  const zeigt = (e) => (faden && faden.s.some((s) => s[0] === e.id)) || e.id === wahl || extra.has(e.id) || (filter.has(e.c) && (alles || e.p < 3));
  const kurzJahr = (y) => CH.spanne(y).replace(' v. Chr.', ' v.').replace(' n. Chr.', '');
  const verbund = (h, l) => l.length ? `<h4>${h}</h4><ul>${l.map(([id, w]) => `<li><button type="button" data-z2="er:${id}"><b>${esc(CH.E[id].n)}</b> <s>${kurzJahr(CH.E[id].y)}</s><small>${esc(w)}</small></button></li>`).join('')}</ul>` : '';
  function mehr(e) {
    const b = CH.bilder[e.bild];
    return `${b ? `<img src="${b.f}" alt="${esc(b.t)}">` : ''}<p>${esc(e.v)}</p>
      <div class="knoepfe"><button type="button" class="knopf voll" data-t="er:${e.id}">Alles lesen</button><button type="button" class="knopf" data-z2="wo:${e.id}">${ic('karte')}Auf der Karte</button></div>
      ${verbund('Kam aus', Object.entries(e.her))}${verbund('Führte zu', Object.entries(e.zu).filter(([z]) => CH.E[z]))}`;
  }
  function eintrag(e) {
    const b = CH.bilder[e.bild], auf = ereignis === e.id, n = faden ? faden.s.findIndex((s) => s[0] === e.id) + 1 : 0;
    return `<li class="z2er p${e.p}${auf ? ' auf' : ''}${wahl === e.id ? ' wahl' : ''}${CH.gelesen.has(e.id) ? ' gelesen' : ''}${n ? ' imfaden' : ''}" id="z2e-${e.id}" data-y="${e.y}" style="--c:${CH.bereiche[e.c][1]}">
      <button type="button" class="z2z" data-z2="er:${e.id}" aria-expanded="${auf}"><span class="j">${e.ca ? '<small>um</small> ' : ''}${kurzJahr(e.y)}</span><i class="pt">${n || ''}</i><span class="tx"><b>${esc(e.n)}</b><span>${esc(e.k)}</span></span>${b && e.p === 1 ? `<i class="z2bi" style="background-image:url(${b.f})"></i>` : ''}</button>
      <div class="z2mehr">${auf ? mehr(e) : ''}</div></li>`;
  }
  const gehoert = (x, e) => (x.y >= e.y0 && x.y < e.y1) || x.auch === e.id;      // auch: Kublai wird Kaiser, bevor die Song ganz gefallen sind
  function ereignisListe(e) {
    const drin = (y) => y >= e.y0 && y < e.y1, z = [], frueher = CH.ereignisse.some((x) => x.auch === e.id);
    for (const x of CH.ereignisse) if (gehoert(x, e) && zeigt(x)) z.push([x.y, 2, eintrag(x)]);
    for (const r of CH.reiche) {
      const haupt = CH.hauptreiche.has(r.id) || ['xia', 'chunqiu', 'xin'].includes(r.id); if (!haupt) continue;
      if (r.ep === e.id) z.push([frueher ? r.y0 : Math.max(r.y0, e.y0), 1, `<li class="z2re" data-y="${r.y0}" style="--f:${r.farbe}"><button type="button" data-t="re:${r.id}"><i></i><b>${esc(r.n)}</b><small>${CH.spanne(r.y0, r.y1, r.ca)}</small></button></li>`]);
      if (!r.offen && r.y1 > e.y0 && r.y1 <= e.y1) z.push([r.y1, 0, `<li class="z2we" id="z2w-${r.id}" data-y="${r.y1}"><button type="button" data-t="we:${r.id}">Warum ging ${esc(r.n)} zu Ende?</button></li>`]);
    }
    if (europa) for (const [y, t] of CH.europa) if (drin(y)) z.push([y, 3, `<li class="z2eu" data-y="${y}"><span class="j">${kurzJahr(y)}</span><span>Europa: ${esc(t)}</span></li>`]);
    return z.sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]).join('');
  }
  const anzahl = (e, a) => CH.ereignisse.filter((x) => gehoert(x, e) && filter.has(x.c) && (a || x.p < 3)).length;
  function fuelle() {
    if (!epoche) return; const e = CH.EP[epoche], b = CH.bilder[e.bild]; breite = box.clientWidth;
    innen(e.id).innerHTML = `${b ? `<img class="z2gross" src="${b.f}" alt="${esc(b.t)}">` : ''}<p class="z2t">${esc(e.t)}</p>
      <h3>${e.id === 'frueh' ? 'Welche Kulturen gab es wann?' : 'Wer herrschte wann?'}</h3>${balken(e)}
      <div class="z2wahl"><h3>Was geschah?</h3><div role="group" aria-label="Wie viele Ereignisse"><button type="button" data-z2="al:" aria-pressed="${!alles}">Wichtige ${anzahl(e, false)}</button><button type="button" data-z2="al:1" aria-pressed="${alles}">Alle ${anzahl(e, true)}</button></div></div>
      <ol class="z2l">${ereignisListe(e)}</ol>`;
  }
  const liste = () => { const l = epoche && innen(epoche).querySelector('.z2l'); if (l) l.innerHTML = ereignisListe(CH.EP[epoche]); };

  /* ---- Auf und zu. Was angetippt wurde, bleibt unter dem Finger, dann rollt es sanft nach oben. ---- */
  const rolle = (y, sofort) => box.scrollTo({ top: Math.max(0, y), behavior: sofort || CH.ruhig ? 'auto' : 'smooth' });
  const lage = (el) => el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
  function halte(el, tu) { const v = el()?.getBoundingClientRect().top; tu(); const n = el()?.getBoundingClientRect().top; if (v !== undefined && n !== undefined) box.scrollTop += n - v; }
  function oeffne(id, rollen = true, sofort) {
    if (epoche !== id) halte(() => sek(id || epoche), () => {
      if (epoche) { const s = sek(epoche); s.classList.remove('auf'); s.querySelector('.z2k').setAttribute('aria-expanded', false); innen(epoche).hidden = true; innen(epoche).innerHTML = ''; }
      epoche = id; if (!id) return;
      sek(id).classList.add('auf'); sek(id).querySelector('.z2k').setAttribute('aria-expanded', true); innen(id).hidden = false; fuelle();
    });
    if (id && rollen) rolle(lage(sek(id)), sofort); kopf();
  }
  /* Ereignis unter die stehende Epochenzeile rollen */
  function zeige(id, sofort) { const el = $('z2e-' + id); if (el) rolle(lage(el) - 74, sofort); }
  const epVon = (y) => CH.epocheVon(y).id;
  function geheZu(id, klappen, sofort) {
    const e = CH.E[id], ep = e.auch && epoche !== epVon(e.y) ? e.auch : epVon(e.y); if (e.p === 3 && !alles) extra.add(id);
    if (klappen) ereignis = id;
    const neu = epoche !== ep; oeffne(ep, false); if (!neu) liste();
    zeige(id, sofort || neu); kopf();
  }
  box.addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-t]'); if (t) return CH.antippen(t.dataset.t);
    const b = ev.target.closest('[data-z2]'); if (!b) return; const [a, id] = b.dataset.z2.split(':');
    if (a === 'ep') { if (epoche !== id) ereignis = null; oeffne(epoche === id ? null : id); }
    if (a === 'al') { alles = !!id; CH.merke('z2alles', alles); extra.clear(); halte(() => innen(epoche).querySelector('.z2wahl'), fuelle); }
    if (a === 'wo') CH.zurKarte('er:' + id);
    if (a === 'er') {
      if (!b.classList.contains('z2z')) return geheZu(id, true);
      const zu = ereignis === id; halte(() => $('z2e-' + id), () => { ereignis = zu ? null : id; liste(); });
      $('z2e-' + id).querySelector('.z2z').focus({ preventScroll: true });
      if (!zu) { const el = $('z2e-' + id), h = box.clientHeight - unten; if (lage(el) + el.offsetHeight > box.scrollTop + h) rolle(lage(el) - 74); }
    }
  });

  /* ---- Kopfzeile ---- */
  function jetzt() {
    if (!epoche) return null; const o = box.getBoundingClientRect().top + (box.clientHeight - unten) * .4; let y = CH.EP[epoche].y0;
    for (const l of innen(epoche).querySelectorAll('.z2l > li')) { if (l.getBoundingClientRect().top > o) break; y = +l.dataset.y; }
    return Math.max(y, CH.EP[epoche].y0);
  }
  function kopf() {
    if (box.hidden) return; const y = jetzt();
    if (y === null) return CH.kopf('Chinas Geschichte', '5000 v. Chr. bis heute', '#b3261e', '');
    const r = CH.reichBei(y), e = CH.EP[epoche]; CH.kopf(r ? r.n : e.n, CH.jahr(y), r ? r.farbe : e.farbe, r ? 're:' + r.id : 'ka:' + e.id);
  }
  let bild = 0; box.addEventListener('scroll', () => { if (!bild) bild = requestAnimationFrame(() => { bild = 0; kopf(); }); }, { passive: true });
  new ResizeObserver(() => { if (box.clientWidth && epoche && breite !== box.clientWidth) halte(() => sek(epoche), fuelle); }).observe(box);

  CH.leisten.epochen = {
    auf: kopf, jetzt, ganz: () => { ereignis = null; oeffne(null); rolle(0); },
    jahr: (y) => { const ep = CH.EP[epVon(y)], l = CH.ereignisse.filter((e) => e.y >= ep.y0 && e.y < ep.y1 && e.p < 3), n = l.reduce((a, b) => Math.abs(b.y - y) < Math.abs(a.y - y) ? b : a, l[0]); if (y <= ep.y0) oeffne(ep.id, true, true); else geheZu(n.id, false, true); },
    ereignis: (e) => geheZu(e.id, false), schritt: (e) => geheZu(e.id, false),
    reich: (r, warum) => { oeffne(r.ep, false); const w = warum && $('z2w-' + r.id); rolle(lage(w || innen(r.ep).querySelector('.z2bal')) - (w ? 90 : 110)); },
    epoche: (e) => oeffne(e.id),
    wahl: (id) => { wahl = id; box.querySelectorAll('.z2er.wahl, .z2r.wahl').forEach((x) => x.classList.remove('wahl')); if (id) (id.startsWith('re:') ? box.querySelector(`.z2r[data-t="${id}"]`) : $('z2e-' + id))?.classList.add('wahl'); },
    faden: (f) => { faden = f; if (f) ereignis = null; box.style.setProperty('--fa', f ? f.farbe : ''); liste(); },
    unten: (h, re = 0) => { unten = h; if (re !== seite) { seite = re; requestAnimationFrame(() => { const b = epoche && innen(epoche).querySelector('.z2bal'); if (b && box.clientWidth) b.outerHTML = balken(CH.EP[epoche]); }); } box.style.paddingBottom = h + 'px'; box.style.paddingRight = re + 'px'; },
    filter: (f, eu) => { filter = f; europa = eu; if (epoche) fuelle(); },
    gelesen: (id, j) => $('z2e-' + id)?.classList.toggle('gelesen', j)
  };
}
