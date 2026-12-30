/* Zeitleiste: Übersicht → Reiche → Ereignisse, stufenlos.
   k = Vergrößerung (1 = alle Epochen passen auf den Schirm), o = oberer Rand in Pixeln.
   Ereignisse werden nach Rang verteilt: Wer Platz hat, wird sichtbar, bei mehr Platz mit Text, dann mit Bild. */
{
  const { $, klemm, esc } = CH;
  const box = $('zeit'), boegen = $('boegen');
  const RAND = 54, KMAX = 110;
  let W = 390, H = 600, S = 600 /* Höhe der Übersicht, im Querformat größer als das Fenster H */, k = 1, o = 0, wahl = null, faden = null, unten = 0, rechts = 0;
  let filter = new Set(Object.keys(CH.bereiche)), europa = CH.hole('europa', false);
  const px = (y) => CH.u(y) / CH.U * S * k;            // Jahr → Pixel im Ganzen
  const jahrBei = (p) => CH.jahrVon(p / (S * k) * CH.U);
  const mache = (cls, html, t) => { const b = document.createElement(t ? 'button' : 'div'); if (t) { b.type = 'button'; b.dataset.t = t; b.tabIndex = -1; } b.className = cls; b.innerHTML = html; b.style.display = 'none'; b._an = false; box.insertBefore(b, boegen); return b; };
  const zeig = (el, an) => { if (el._an !== an) { el._an = an; el.style.display = an ? '' : 'none'; if (el.tagName === 'BUTTON') el.tabIndex = an ? 0 : -1; } };

  /* ---- Bausteine ---- */
  for (const e of CH.epochen) {
    e.el = mache('ep', `<div class="feld"></div>${CH.bilder['band-' + e.id] ? `<div class="bild" style="background-image:url(${CH.bilder['band-' + e.id].f})"></div>` : ''}<div class="worte"><b>${esc(e.n)}</b><span>${esc(e.k)}</span></div><span class="zahl">${CH.jahr(e.y0)}</span>`, 'ep:' + e.id);
    e.el.style.setProperty('--f', e.farbe); e.el.style.setProperty('--auf', e.auf);
    e.el.setAttribute('aria-label', `${e.n}, ab ${CH.jahr(e.y0)}: ${e.k}`);
    e.kinder = [...e.el.children]; e.feld = e.kinder[0]; e.rest = e.kinder.slice(1);
  }
  const teile = [];
  for (const r of CH.reiche) {
    const gross = r.seg.reduce((a, s) => (s[1] - s[0]) * (s[3] - s[2]) > (a[1] - a[0]) * (a[3] - a[2]) ? s : a);
    for (const s of r.seg) {
      const i = r.seg.indexOf(s), el = mache('re' + (r.unsicher ? ' unsicher' : '') + (i ? ' kommt' : '') + (i < r.seg.length - 1 ? ' geht' : ''), `<div class="n"><span>${esc(r.n)}</span> <em lang="zh">${r.hz}</em><small>${CH.spanne(r.y0, r.y1, r.ca)}</small></div>`, 're:' + r.id);
      el.style.setProperty('--f', r.farbe); el.style.setProperty('--auf', r.auf);
      el.setAttribute('aria-label', `${r.n}, ${CH.spanne(r.y0, r.y1, r.ca)}`);
      const t = { r, s, el, n: el.firstChild, gross: s === gross };
      if (!t.gross) t.n.style.visibility = 'hidden';
      teile.push(t);
    }
  }
  /* Einträge der rechten Spalte: Kapitelanfänge, Ereignisse, „Warum ging es unter?“, Europa */
  const posten = [];
  const neu = (art, y, p, id, titel, jahr, kurz, bild, farbe) => {
    const el = mache('er ' + art, `<i class="p"></i><span class="k">${bild ? '<span class="bi"></span>' : ''}<b>${esc(titel)}${jahr ? `<s>${jahr}</s>` : ''}</b><span class="kz">${esc(kurz || '')}</span></span>`, art === 'eu' ? 'eu:' : (art === 'wende' ? 'we:' : art === 'kapitel' ? 'ka:' : 'er:') + id);
    if (farbe) el.style.setProperty('--c', farbe);
    const pk = mache('pk', ''); if (farbe) pk.style.setProperty('--c', farbe);
    const q = { art, y, p, id, el, pk, bild, ab: 0, ziel: 0, stufe: 0, da: false, punkt: el.firstChild };
    posten.push(q); return q;
  };
  for (const e of CH.epochen) neu('kapitel', e.y0, 0, e.id, e.n, '', e.t);
  for (const e of CH.ereignisse) { e.q = neu('ev', e.y, e.p, e.id, e.n, CH.spanne(e.y, 0, 0).replace(' v. Chr.', ' v.').replace(' n. Chr.', ''), e.k, CH.bilder[e.bild], CH.bereiche[e.c][1]); e.q.c = e.c; e.q.el.classList.toggle('gelesen', CH.gelesen.has(e.id)); }
  const haupt = new Set(['shang', 'wzhou', 'zhanguo', 'qin', 'whan', 'ohan', 'wjin', 'sui', 'tangd', 'nsong', 'ssong', 'yuand', 'mingd', 'qingd', 'repd']);
  for (const r of CH.reiche) if (!r.offen) neu('wende', r.y1, haupt.has(r.id) ? 1.5 : 3.5, r.id, `Ende: ${r.n}. Warum?`, '', r.ende);
  for (const [y, t] of CH.europa) neu('eu', y, 4, '', `Europa ${CH.spanne(y, 0, 0).replace(' v. Chr.', ' v.').replace(' n. Chr.', '')}: ${t}`, '', '');
  posten.sort((a, b) => a.y - b.y || a.p - b.p);
  const nachRang = [...posten].sort((a, b) => a.p - b.p);
  const HOCH = { ev: [30, 92, 222], kapitel: [40, 150, 150], wende: [30, 74, 74], eu: [26, 26, 26] };
  const jahre = Array.from({ length: 40 }, () => mache('jahr', ''));

  /* ---- Verteilen: möglichst nah am wahren Zeitpunkt, ohne Überlappung (kleinste Quadrate, in Blöcken) ---- */
  const erlaubt = (q) => faden ? faden.s.some((s) => s[0] === q.id) && q.art === 'ev' : q.art === 'eu' ? europa : q.art !== 'ev' || filter.has(q.c) || q.id === wahl;
  function setze(liste) {                           // liste nach Zeit sortiert; schreibt q.neu, liefert größte Verschiebung
    const b = [];
    for (const q of liste) {
      const h = HOCH[q.art][q.stufe];
      let n = { a: b.length ? b.at(-1).z + 1 : 0, z: 0, h, s: q.soll, g: 1, x: q.soll };
      n.a = n.z = q._i; b.push(n);
      while (b.length > 1 && b.at(-2).x + b.at(-2).h > b.at(-1).x) {
        const c = b.pop(), v = b.at(-1);
        v.s += c.s - v.h * c.g; v.g += c.g; v.h += c.h; v.z = c.z; v.x = Math.max(0, v.s / v.g);
      }
    }
    let max = 0;
    for (const n of b) { let y = n.x; for (let i = n.a; i <= n.z; i++) { const q = liste[i]; q.neu = y; max = Math.max(max, Math.abs(y - q.soll)); y += HOCH[q.art][q.stufe]; } }
    return max;
  }
  let kZuletzt = 0;
  function verteile() {
    kZuletzt = k;
    const frei = faden ? 400 : 26, kand = nachRang.filter(erlaubt);
    for (const q of posten) { q.soll = px(q.y) - (q.art === 'kapitel' ? 0 : 15); q.stufe = 0; q.drin = false; }
    /* Aufnehmen: Rasterprüfung hält es schnell; nur in der Nachbarschaft wird verschoben */
    let liste = [];
    const versuch = (l) => { l.forEach((q, i) => { q._i = i; }); return setze(l); };
    for (const q of kand) {
      let i = liste.findIndex((x) => x.y > q.y || (x.y === q.y && x.p > q.p)); if (i < 0) i = liste.length;
      const a = Math.max(0, i - 7), z = Math.min(liste.length, i + 7);
      const teil = [...liste.slice(a, i), q, ...liste.slice(i, z)];
      if (versuch(teil) <= frei) { liste.splice(i, 0, q); q.drin = true; }
    }
    for (const st of [1, 2]) for (const q of kand) {
      if (!q.drin || q.art === 'eu' || (st === 2 && !q.bild) || q.stufe !== st - 1) continue;
      const i = liste.indexOf(q), teil = liste.slice(Math.max(0, i - 8), i + 9);
      const vorher = versuch(teil); q.stufe = st; if (versuch(teil) > Math.max(st === 1 ? 20 : 16, vorher + .5)) q.stufe = st - 1;
    }
    versuch(liste);
    for (const q of posten) { q.ziel = q.drin ? q.neu - q.soll : 0; if (!q.da) q.ab = q.ziel; }
  }

  /* ---- Zeichnen ---- */
  let bild = 0, wach = true;
  const male = () => { if (!bild) bild = requestAnimationFrame(zeichne); };
  function zeichne() {
    bild = 0;
    if (box.hidden) return;
    if (k !== kZuletzt) verteile();
    const a = klemm((k - 1.35) / 1.3, 0, 1), b = klemm((k - 4) / 3.5, 0, 1), breit = W > 700;
    for (const e of CH.epochen) {
      const y0 = e.u0 / CH.U * S * k - o, h = e.w / CH.U * S * k, an = y0 < H && y0 + h > 0;
      zeig(e.el, an); if (!an) continue;
      e.el.style.transform = `translateY(${y0}px)`; e.el.style.height = Math.ceil(h) + 'px';
      e.el.classList.toggle('knapp', h < 42);
      e.feld.style.opacity = 1 - a * .86;
      const off = Math.min(Math.max(0, -y0), Math.max(0, h - 60));
      for (const c of e.rest) { c.style.opacity = 1 - a; c.style.visibility = a === 1 ? 'hidden' : ''; if (!c.classList.contains('bild')) c.style.transform = `translateY(${off}px)`; }
    }
    /* Reiche */
    const schmalB = breit ? 190 : 80, feldB = (W - RAND - 6) * (1 - b) + schmalB * b;
    for (const t of teile) {
      const y0 = px(t.s[0]) - o, h = px(t.s[1]) - px(t.s[0]), an = a > 0 && y0 < H && y0 + h > 0;
      zeig(t.el, an); if (!an) continue;
      const bw = (t.s[3] - t.s[2]) * feldB, st = t.el.style;
      st.transform = `translate(${RAND + t.s[2] * feldB}px,${y0}px)`; st.width = bw + 'px'; st.height = Math.max(2, h) + 'px'; st.opacity = a;
      const schmal = bw < 92; if (t.schmal !== schmal) { t.schmal = schmal; t.el.classList.toggle('schmal', schmal); }
      if (t.gross) {
        const sicht = Math.min(H - unten, y0 + h) - Math.max(0, y0), noetig = schmal ? t.r.n.length * 7.4 + 14 : 26;
        const zu = h < (schmal ? Math.min(noetig, 200) : 20) || bw < 15;
        t.n.style.opacity = zu ? 0 : 1;
        const off = klemm(-y0, 0, Math.max(0, h - noetig - (schmal ? 30 : 20)));
        t.n.style.transform = `translateY(${off}px)`;
        const hz = t.n.children[1]; hz.style.display = schmal && (sicht < noetig + 60 || h - off < noetig + 60) ? 'none' : '';
        if (!schmal) t.n.children[2].style.display = h > 44 ? '' : 'none';
      }
      t.el.classList.toggle('wahl', wahl === 're:' + t.r.id);
    }
    /* Jahreszahlen */
    let j = 0;
    if (a > 0) {
      let letzte = -99;
      for (const s of CH.stuecke) {
        const y0 = s[2] / CH.U * S * k - o, y1 = s[3] / CH.U * S * k - o;
        if (y1 < -20 || y0 > H) continue;
        const pj = (y1 - y0) / (s[1] - s[0]), stufe = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find((x) => x * pj >= 46) || 1000;
        for (let y = Math.ceil(s[0] / stufe) * stufe; y < s[1] && j < 40; y += stufe) {
          const p = y0 + (y - s[0]) * pj; if (p < -14) continue; if (p > H) break; if (p - letzte < 30) continue;
          letzte = p; const el = jahre[j++]; zeig(el, true); const txt = y === 0 ? '1' : String(Math.abs(y)) + (y < 0 ? ' v.' : '');
          if (el._t !== txt) el.textContent = el._t = txt;
          el.style.transform = `translateY(${p - 6}px)`; el.style.opacity = a;
        }
      }
    }
    while (j < 40) zeig(jahre[j++], false);
    /* Ereignisse */
    const x = RAND + feldB + 20, bw = Math.min(W - x - 8 - rechts, 520);
    let bewegt = false;
    for (const q of posten) {
      const wy = q.soll - o, an = b > .55 && wy > -260 && wy < H + 40;
      const da = an && q.drin;
      if (Math.abs(q.ziel - q.ab) > .4) { q.ab = CH.ruhig || !q.da ? q.ziel : q.ab + (q.ziel - q.ab) * .22; if (an) bewegt = true; } else q.ab = q.ziel;
      zeig(q.el, da);
      if (da) {
        const st = q.el.style, h = HOCH[q.art][q.stufe], y = wy + q.ab;
        st.transform = `translate(${x}px,${y}px)`; st.width = bw + 'px'; st.height = h + 'px'; st.opacity = klemm((b - .55) / .35, 0, 1);
        const cl = q.stufe === 2 ? 'l' : q.stufe === 1 ? 'm' : '';
        if (q.cl !== cl) { q.el.classList.remove('m', 'l'); if (cl) q.el.classList.add(cl); q.cl = cl; if (cl === 'l' && !q.geladen) { q.geladen = 1; q.el.querySelector('.bi').style.backgroundImage = `url(${q.bild.f})`; } }
        q.punkt.style.top = klemm(px(q.y) - o - y - 5, 8, h - 16) + 'px';
      }
      q.da = da;
      const pk = an && !q.drin && q.art === 'ev' && !faden && filter.has(q.c); zeig(q.pk, pk);
      if (pk) q.pk.style.transform = `translate(${x - 10}px,${px(q.y) - o - 2}px)`;
    }
    maleBoegen(x, b);
    kopf();
    $('raus').hidden = $('ganz').hidden = k <= 1.001; $('rein').disabled = k >= KMAX - .01;
    if (bewegt) male();
  }
  const ort = (q) => { const y = px(q.y) - o; return q.da ? klemm(y, q.soll - o + q.ab + 10, q.soll - o + q.ab + HOCH[q.art][q.stufe] - 8) : y; };
  function maleBoegen(x, b) {
    let s = '';
    if (b > .5 && faden) {
      const p = faden.s.map((t) => ort(CH.E[t[0]].q)).filter((y) => y > -3000 && y < H + 3000);
      boegen.style.setProperty('--fa', faden.farbe);
      for (let i = 1; i < p.length; i++) { const d = Math.min(30, Math.abs(p[i] - p[i - 1]) * .3); s += `<path class="faden" d="M${x - 8} ${p[i - 1]}C${x - 8 - d} ${p[i - 1]} ${x - 8 - d} ${p[i]} ${x - 8} ${p[i]}"/>`; }
    } else if (b > .5 && CH.E[wahl]) {
      const e = CH.E[wahl], y0 = ort(e.q);
      const bogen = (id, cls) => { const y1 = klemm(ort(CH.E[id].q), -400, H + 400), d = klemm(Math.abs(y1 - y0) * .35, 18, 76); s += `<path class="${cls}" d="M${x - 9} ${y0}C${x - 9 - d} ${y0} ${x - 9 - d} ${y1} ${x - 9} ${y1}"/>`; };
      Object.keys(e.zu).forEach((id) => CH.E[id] && bogen(id, '')); Object.keys(e.her).forEach((id) => bogen(id, 'her'));
    }
    if (boegen._s !== s) boegen.innerHTML = boegen._s = s;
  }

  /* ---- Kopfzeile: Wo bin ich? ---- */
  let kopfAlt = ''; const kopfR = new Set([...haupt, 'mao', 'reformzeit', 'xizeit']);
  CH.mitte = () => jahrBei(o + (H - unten) * .42);
  function kopf() {
    let n = 'Chinas Geschichte', s = '5000 v. Chr. bis heute', f = '#b3261e', id = '';
    if (k > 1.3) {
      const y = CH.mitte(), e = CH.epocheVon(y);
      const r = CH.reiche.filter((r) => y >= r.y0 && y < r.y1).sort((a, b) => kopfR.has(b.id) - kopfR.has(a.id) || (b.y1 - b.y0) - (a.y1 - a.y0))[0];
      n = k > 4 && r ? r.n : e.n; f = e.farbe; id = k > 4 && r ? 're:' + r.id : 'ka:' + e.id;
      s = `${CH.jahr(k > 14 ? y : Math.round(y / 10) * 10)}${k > 4 && r && r.n !== e.n ? ' · ' + e.n : ''}`;
    }
    CH.kopf(n, s, f, id);
  }
  CH.kopf = (n, s, f, id) => { const z = n + s + f; if (z === kopfAlt) return; kopfAlt = z; $('hierName').textContent = n; $('hierJahr').textContent = s; $('hier').style.setProperty('--f', f); $('hier').dataset.t = id; };

  /* ---- Bewegen ---- */
  const grenzen = () => { k = klemm(k, 1, KMAX); o = klemm(o, 0, Math.max(0, S * k - (H - unten))); };
  let lauf = 0;
  const halt = () => { cancelAnimationFrame(lauf); lauf = 0; };
  function fahre(k1, o1, dauer = 620) {
    halt(); k1 = klemm(k1, 1, KMAX); o1 = klemm(o1, 0, Math.max(0, S * k1 - (H - unten)));
    if (CH.ruhig || dauer === 0) { k = k1; o = o1; return male(); }
    /* Zoom logarithmisch; der Punkt, der in beiden Ansichten an derselben Stelle liegt, bleibt stehen */
    const k0 = k, o0 = o, t0 = performance.now(), l = Math.log(k1 / k0), m0 = (o0 + H / 2) / k0, m1 = (o1 + H / 2) / k1;
    const schritt = (t) => {
      const x = klemm((t - t0) / dauer, 0, 1), e = x < .5 ? 4 * x ** 3 : 1 - ((-2 * x + 2) ** 3) / 2;
      k = k0 * Math.exp(l * e);
      const g = Math.abs(l) < .02 ? e : (1 - Math.exp(-l * e)) / (1 - Math.exp(-l));
      o = (m0 + (m1 - m0) * g) * k - H / 2;
      if (x === 1) { k = k1; o = o1; }
      grenzen(); male(); lauf = x < 1 ? requestAnimationFrame(schritt) : 0;
    };
    lauf = requestAnimationFrame(schritt);
  }
  const zoome = (f, y, dauer = 260) => { const k1 = klemm(k * f, 1, KMAX); fahre(k1, (o + y) * k1 / k - y, dauer); };
  CH.zeigJahr = (y, k1, anteil = .3, dauer) => { k1 = k1 || Math.max(k, 9); fahre(k1, CH.u(y) / CH.U * S * k1 - (H - unten) * anteil, dauer); };
  CH.zeigSpanne = (a, b) => { const s = H - unten, k1 = klemm(s * .92 / ((CH.u(b) - CH.u(a)) / CH.U * S), 1, KMAX); fahre(Math.max(k1, 7.6), CH.u(a) / CH.U * S * Math.max(k1, 7.6) - s * .03); };
  CH.zeitWahl = (id) => { if (wahl && CH.E[wahl]) CH.E[wahl].q.el.classList.remove('wahl'); wahl = id; if (CH.E[id]) CH.E[id].q.el.classList.add('wahl'); kZuletzt = 0; male(); };
  CH.zeitFaden = (f) => { faden = f; kZuletzt = 0; male(); };
  CH.zeitUnten = (h, re = 0) => { unten = h; rechts = re; if (h) $('tipp').hidden = true; box.querySelector('.lupe').style.display = h ? 'none' : ''; grenzen(); male(); };
  CH.zeitFilter = (f, eu) => { filter = f; europa = eu; kZuletzt = 0; male(); };
  CH.zeitStand = () => ({ k, y: CH.mitte() });
  CH.zeitK = () => k;

  /* ---- Finger, Maus, Tasten ---- */
  const pkte = new Map(); let tipp = null, v = 0, letzterTipp = 0, griff = null;
  const oben = () => box.getBoundingClientRect().top;
  const messe = () => { const p = [...pkte.values()]; griff = { o, k, y: p.reduce((s, q) => s + q, 0) / p.length, d: p.length > 1 ? Math.abs(p[0] - p[1]) : 0, n: p.length }; };
  const abst = new Map();
  box.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.lupe') || (e.pointerType === 'mouse' && e.button)) return;
    halt(); $('tipp').hidden = true;
    pkte.set(e.pointerId, e.clientY - oben()); abst.set(e.pointerId, [e.clientX, e.clientY]);
    tipp = pkte.size === 1 ? { x: e.clientX, y: e.clientY, t: e.timeStamp, el: e.target.closest('[data-t]') } : null;
    v = 0; messe2();
  });
  const messe2 = () => { messe(); if (pkte.size > 1) { const [a, b] = [...abst.values()]; griff.d = Math.hypot(a[0] - b[0], a[1] - b[1]); } };
  let tm = 0;
  addEventListener('pointermove', (e) => {
    if (!pkte.has(e.pointerId)) return;
    const y = e.clientY - oben(), alt = pkte.get(e.pointerId); pkte.set(e.pointerId, y); abst.set(e.pointerId, [e.clientX, e.clientY]);
    if (tipp && Math.hypot(e.clientX - tipp.x, e.clientY - tipp.y) > 9) tipp = null;
    if (tipp) return;
    const p = [...pkte.values()], m = p.reduce((s, q) => s + q, 0) / p.length;
    if (p.length > 1) {
      const [a, b] = [...abst.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      k = klemm(griff.k * (d / Math.max(20, griff.d)) ** 1.25, 1, KMAX); o = (griff.o + griff.y) * k / griff.k - m; v = 0;
    } else { o = griff.o + griff.y - m; const dt = Math.max(1, e.timeStamp - tm); v = v * .6 + (alt - y) / dt * .4; }
    tm = e.timeStamp; grenzen(); male();
  });
  const los = (e) => {
    if (!pkte.delete(e.pointerId)) return; abst.delete(e.pointerId);
    if (pkte.size) return messe2();
    if (tipp && e.type === 'pointerup' && e.timeStamp - tipp.t < 600) {
      const t = tipp; tipp = null;
      if (e.timeStamp - letzterTipp < 300 && !t.el?.matches('.er')) { letzterTipp = 0; return zoome(2.4, t.y - oben()); }
      letzterTipp = e.timeStamp; if (t.el) CH.antippen(t.el.dataset.t); return;
    }
    if (e.timeStamp - tm > 60) v = 0;
    if (Math.abs(v) > .05 && !CH.ruhig) { let z = performance.now(); const gleit = (t) => { const dt = Math.min(40, t - z); z = t; o += v * dt; v *= .9965 ** dt; const v0 = o; grenzen(); male(); lauf = Math.abs(v) > .015 && o === v0 ? requestAnimationFrame(gleit) : 0; }; lauf = requestAnimationFrame(gleit); }
  };
  addEventListener('pointerup', los); addEventListener('pointercancel', los);
  box.addEventListener('click', (e) => { if (e.detail === 0) { const t = e.target.closest('[data-t]'); if (t) CH.antippen(t.dataset.t); } });
  box.addEventListener('wheel', (e) => {
    e.preventDefault(); halt(); $('tipp').hidden = true;
    const y = e.clientY - oben(), d = e.deltaMode ? e.deltaY * 20 : e.deltaY;
    if (e.ctrlKey || e.metaKey || (k === 1 && S <= H)) { const k1 = klemm(k * Math.exp(-klemm(d, -60, 60) * (e.ctrlKey ? .012 : .006)), 1, KMAX); o = (o + y) * k1 / k - y; k = k1; } else o += d;
    grenzen(); male();
  }, { passive: false });
  for (const t of ['gesturestart', 'gesturechange']) document.addEventListener(t, (e) => e.preventDefault());
  box.addEventListener('focusin', (e) => { if (!e.target.matches(':focus-visible')) return; box.scrollTop = 0; });
  $('rein').onclick = () => zoome(2, H * .42); $('raus').onclick = () => zoome(.5, H * .42); $('ganz').onclick = () => fahre(1, 0);
  addEventListener('keydown', (e) => {
    if (box.hidden || e.target.matches('input') || e.altKey || e.ctrlKey || e.metaKey) return;
    const f = { '+': () => zoome(1.6, H * .42), '-': () => zoome(1 / 1.6, H * .42), ArrowDown: () => fahre(k, o + H * .3, 200), ArrowUp: () => fahre(k, o - H * .3, 200), PageDown: () => fahre(k, o + H * .8, 300), PageUp: () => fahre(k, o - H * .8, 300), Home: () => fahre(1, 0) }[e.key];
    if (f && !e.target.closest('.inhalt')) { e.preventDefault(); f(); }
  });
  new ResizeObserver(() => { if (!box.clientHeight) return; const y = CH.mitte(), alt = H; W = box.clientWidth; H = box.clientHeight; S = Math.max(H, 450); if (alt !== H && k > 1) o = CH.u(y) / CH.U * S * k - (H - unten) * .42; kZuletzt = 0; grenzen(); male(); }).observe(box);
  CH.zeitMale = () => { kopfAlt = ''; W = box.clientWidth || W; H = box.clientHeight || H; S = Math.max(H, 450); male(); };
}
