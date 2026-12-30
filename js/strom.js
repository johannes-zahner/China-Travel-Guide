/* Ansicht „Zeitstrom“ (Klassen z3…): quer statt hoch. Oben fließen die Reiche als Bänder (Norden oben, Süden unten),
   darunter liegt zu jedem Ereignis eine Karte. Wischen in der einen Hälfte bewegt die andere mit.
   z = Pixel je Einheit der gestauchten Zeitachse, m = Zeitpunkt in der Mitte, stufe = wie viele Ereignisse. */
{
  const { $, klemm, esc } = CH;
  const box = $('strom');
  const ic = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  box.innerHTML = `<div class="z3s"><canvas aria-hidden="true"></canvas></div><div class="z3d" tabindex="-1" aria-label="Ereignisse, nach links und rechts wischen"></div>
    <div class="z3f"><button type="button" data-z3="-1" aria-label="Weniger Ereignisse">${ic('minus')}</button><div class="bahn"><div class="farben">${CH.epochen.map((e) => `<i style="flex:${e.w};background:${e.farbe}"></i>`).join('')}</div><input type="range" min="0" max="1" step="any" value="0" aria-label="Zeit"></div><button type="button" data-z3="1" aria-label="Mehr Ereignisse">${ic('plus')}</button></div>`;
  const [flaeche, deck, fuss] = box.children, cv = flaeche.firstChild, g = cv.getContext('2d'), regler = fuss.querySelector('input'), knopf = fuss.querySelectorAll('button');
  const STUFEN = [0, 180, 350, 720], ZMIN = 60, ZMAX = 1500;
  let W = 390, H = 260, z = STUFEN[1], m = 0, stufe = 1, wahl = null, faden = null, filter = new Set(Object.keys(CH.bereiche)), europa = false;
  let liste = [], schritt = 300, akt = -1, quelle = null, lauf = 0;
  const extra = new Set();
  const pos = (e) => CH.u(e.y), hell = '#f6f7f3', tinte = '#18262b', tinte2 = '#4d5d61', akzent = '#b3261e';

  /* ---- Karten ---- */
  const kurz = (y) => CH.spanne(y).replace(' v. Chr.', ' v.').replace(' n. Chr.', '');
  const link = (id, r) => `<button type="button" data-z3e="${id}" aria-label="${r ? 'Führte zu' : 'Kam aus'}: ${esc(CH.E[id].n)}"><small>${r ? 'Führte zu' : 'Kam aus'}</small><b>${esc(CH.E[id].n)}</b></button>`;
  function karte(e) {
    const b = CH.bilder[e.bild], her = Object.keys(e.her), zu = Object.keys(e.zu).filter((x) => CH.E[x]);
    const l = [...(her[0] ? [link(her[0], 0)] : []), ...zu.slice(0, her[0] ? 1 : 2).map((x) => link(x, 1))], eu = europa && CH.europa.reduce((a, x) => Math.abs(CH.u(x[0]) - pos(e)) < Math.abs(CH.u(a[0]) - pos(e)) ? x : a);
    return `<article class="z3k${b ? ' mitbild' : ''}${CH.gelesen.has(e.id) ? ' gelesen' : ''}" data-id="${e.id}" style="--c:${CH.bereiche[e.c][1]};--f:${CH.epocheVon(e.y).farbe}">
      <button type="button" class="z3h" data-t="er:${e.id}">${b ? `<i class="z3b" data-b="${b.f}"></i>` : ''}<span class="z3w"><span class="j">${CH.spanne(e.y, e.y2, e.ca)}</span><b>${esc(e.n)}</b><span class="kz">${esc(e.k)}</span>${b ? '' : `<span class="v">${esc(e.v)}</span>`}${eu && Math.abs(CH.u(eu[0]) - pos(e)) < .12 ? `<span class="eu">Europa ${kurz(eu[0])}: ${esc(eu[1])}</span>` : ''}</span></button>
      ${l.length ? `<div class="z3v">${l.join('')}</div>` : ''}</article>`;
  }
  function neu(ziel) {                              // Karten nach Stufe, Filter oder Faden neu auflegen
    const vor = ziel || liste[akt]?.id, imFaden = faden && new Set(faden.s.map((s) => s[0]));
    liste = CH.ereignisse.filter((e) => imFaden ? imFaden.has(e.id) : e.id === ziel || e.id === wahl || extra.has(e.id) || (e.p <= stufe && filter.has(e.c)));
    for (const e of liste) e.u3 = pos(e);
    deck.innerHTML = liste.length ? liste.map(karte).join('') : '<p class="z3leer">Alle Bereiche sind ausgeblendet. Über die Suche oben rechts blendest du sie wieder ein.</p>';
    knopf[0].disabled = stufe === 1; knopf[1].disabled = stufe === 3; akt = -1; messe();
    const i = liste.findIndex((e) => e.id === vor); setze(i < 0 ? naechste(m) : i);
  }
  const messe = () => { const k = deck.firstElementChild; if (k && liste.length) schritt = liste.length > 1 ? deck.children[1].getBoundingClientRect().left - k.getBoundingClientRect().left : 300; };
  const naechste = (u) => { let b = 0; liste.forEach((e, i) => { if (Math.abs(e.u3 - u) < Math.abs(liste[b].u3 - u)) b = i; }); return b; };
  const bruch = (u) => { const n = liste.length; if (!n || u <= liste[0].u3) return 0; if (u >= liste[n - 1].u3) return n - 1; let i = 0; while (liste[i + 1].u3 <= u) i++; return i + (u - liste[i].u3) / (liste[i + 1].u3 - liste[i].u3); };
  const fest = (an) => { deck.style.scrollSnapType = an ? '' : 'none'; };

  /* ---- Bewegen: Strom, Karten oder Regler führen, die anderen folgen ---- */
  let ruhe = 0;
  const fuehrt = (q) => { quelle = q; clearTimeout(ruhe); if (q) fest(false); };
  const fertig = () => { clearTimeout(ruhe); ruhe = setTimeout(() => { quelle = null; fest(true); }, 90); };
  const halt = () => { cancelAnimationFrame(lauf); lauf = 0; };
  function setze(i) { if (!liste.length) return male(); halt(); fuehrt('sprung'); m = liste[i].u3; deck.scrollLeft = i * schritt; aktuell(i); male(); fertig(); }
  function gehe(i, dauer = 650, z1 = z) {
    if (!liste.length) return; halt(); if (CH.ruhig) { z = z1; return setze(i); }
    fuehrt('fahrt'); const m0 = m, s0 = deck.scrollLeft, z0 = z, t0 = performance.now(), l = Math.log(z1 / z);
    const s = (t) => { const x = klemm((t - t0) / dauer, 0, 1), e = x < .5 ? 4 * x ** 3 : 1 - ((-2 * x + 2) ** 3) / 2; m = m0 + (liste[i].u3 - m0) * e; z = z0 * Math.exp(l * e); deck.scrollLeft = s0 + (i * schritt - s0) * e; male(); if (x < 1) lauf = requestAnimationFrame(s); else { z = z1; setze(i); } };
    lauf = requestAnimationFrame(s);
  }
  const strom = (u) => { m = klemm(u, liste[0]?.u3 ?? 0, liste.at(-1)?.u3 ?? CH.U); const f = bruch(m); deck.scrollLeft = f * schritt; aktuell(Math.round(f)); male(); };
  deck.addEventListener('scroll', () => {
    if (quelle || !liste.length) return; let f = klemm(deck.scrollLeft / schritt, 0, liste.length - 1); if (Math.abs(f - Math.round(f)) < .02) f = Math.round(f); const i = Math.min(Math.floor(f), liste.length - 2), a = liste[Math.max(0, i)], b = liste[i + 1] || a;
    m = a.u3 + (b.u3 - a.u3) * (f - Math.max(0, i)); aktuell(Math.round(f)); male();
  }, { passive: true });
  deck.addEventListener('pointerdown', () => { halt(); clearTimeout(ruhe); quelle = null; fest(true); });
  function aktuell(i) {
    if (i === akt || !liste[i]) return; const k = deck.children; k[akt]?.classList.remove('jetzt'); akt = i; k[i].classList.add('jetzt');
    for (let j = Math.max(0, i - 3); j <= Math.min(liste.length - 1, i + 3); j++) { const b = k[j].querySelector('[data-b]'); if (b) { b.style.backgroundImage = `url(${b.dataset.b})`; b.removeAttribute('data-b'); } }
  }
  function springe(id, z1, dauer) {
    if (!liste.some((e) => e.id === id)) { const e = CH.E[id]; if (!e) return; extra.add(id); const alt = m; neu(); m = alt; deck.scrollLeft = bruch(m) * schritt; }
    gehe(liste.findIndex((e) => e.id === id), dauer, z1);
  }
  function setzStufe(n, z1) { n = klemm(n, 1, 3); if (n !== stufe) { stufe = n; neu(); } gehe(naechste(m), 300, z1 || STUFEN[n]); }

  /* ---- Zeichnen ---- */
  const schraff = (() => { const c = document.createElement('canvas'); c.width = c.height = 10; const x = c.getContext('2d'); x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = 2; x.beginPath(); for (const o of [-10, 0, 10]) { x.moveTo(o, 10); x.lineTo(o + 10, 0); } x.stroke(); return g.createPattern(c, 'repeat'); })();
  let bild = 0; const male = () => { if (!bild) bild = requestAnimationFrame(zeichne); };
  const X = (u) => W / 2 + (u - m) * z;
  const jahrM = () => CH.jahrVon(m) + .01;             // gegen Rundung knapp unter dem vollen Jahr
  const OBEN = 26, unterStrom = () => H - 74;
  const lage = (t) => OBEN + 3 + t * (unterStrom() - OBEN - 6);
  function band(r) {                                // Umriss eines Reichs: Kanten gleiten bei jeder Verschiebung
    const s = r.seg, x = s.map((q) => [X(CH.u(q[0])), X(CH.u(q[1]))]), n = s.length - 1, d = (i) => Math.min(16, (x[i][1] - x[i][0]) / 2, (x[i + 1][1] - x[i + 1][0]) / 2);
    const r0 = Math.min(7, (x[n][1] - x[0][0]) / 2), a = lage(s[0][2]) + 1, b = lage(s[0][3]) - 1, a1 = lage(s[n][2]) + 1, b1 = lage(s[n][3]) - 1, L = x[0][0] + .75, R = Math.max(L + 2, x[n][1] - .75);
    g.beginPath(); g.moveTo(L, a + r0); g.quadraticCurveTo(L, a, L + r0, a);
    for (let i = 0; i < n; i++) { const p = x[i][1], e = d(i), y0 = lage(s[i][2]) + 1, y1 = lage(s[i + 1][2]) + 1; g.lineTo(p - e, y0); g.bezierCurveTo(p, y0, p, y1, p + e, y1); }
    g.lineTo(R - r0, a1); g.quadraticCurveTo(R, a1, R, a1 + r0); g.lineTo(R, b1 - r0); g.quadraticCurveTo(R, b1, R - r0, b1);
    for (let i = n - 1; i >= 0; i--) { const p = x[i][1], e = d(i), y0 = lage(s[i + 1][3]) - 1, y1 = lage(s[i][3]) - 1; g.lineTo(p + e, y0); g.bezierCurveTo(p, y0, p, y1, p - e, y1); }
    g.lineTo(L + r0, b); g.quadraticCurveTo(L, b, L, b - r0); g.closePath();
  }
  function name(r) {
    let best = null;
    for (const s of r.seg) { const a = Math.max(6, X(CH.u(s[0]))), b = Math.min(W - 6, X(CH.u(s[1]))), h = lage(s[3]) - lage(s[2]), w = (b - a) * Math.min(h, 60); if (b > a && (!best || w > best.w)) best = { a, b, h, w, y: (lage(s[2]) + lage(s[3])) / 2 }; }
    if (!best) return; const { a, b, h, y } = best, zeilen = h > 42 && r.n.includes(' ') ? [r.n.slice(0, r.n.lastIndexOf(' ')), r.n.slice(r.n.lastIndexOf(' ') + 1)] : [r.n];
    g.fillStyle = r.auf; g.textAlign = 'center';
    for (const l of zeilen.length > 1 ? [[r.n], zeilen] : [zeilen]) for (const f of [21, 18, 15]) {
      if (f * l.length > h - 4) continue; g.font = `700 ${f}px Alegreya, Georgia, serif`; const w = Math.max(...l.map((t) => g.measureText(t).width)); if (w > b - a - 8) continue;
      const jahr = h > f * l.length + 24 && b - a > 96, y0 = y - (l.length - 1) * f * .5 - (jahr ? 9 : 0); l.forEach((t, i) => g.fillText(t, (a + b) / 2, y0 + i * f));
      if (jahr) { g.font = '400 14px "Alegreya Sans", sans-serif'; const t = CH.spanne(r.y0, r.y1, r.ca); if (g.measureText(t).width < b - a - 8) g.fillText(t, (a + b) / 2, y0 + (l.length - 1) * f + f * .5 + 10); }
      return;
    }
    /* Zu schmal: Name hochkant, wenn er so hineinpasst */
    for (const f of [18, 15]) { g.font = `700 ${f}px Alegreya, Georgia, serif`; if (b - a < f + 5 || g.measureText(r.n).width > h - 12) continue; g.save(); g.translate((a + b) / 2, y); g.rotate(-Math.PI / 2); g.fillText(r.n, 0, 1); g.restore(); return; }
  }
  const dotY = () => H - 44;
  function zeichne() {
    bild = 0; if (box.hidden || !W) return;
    const dpr = Math.min(3, devicePixelRatio || 1); if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.textBaseline = 'middle';
    /* Epochen */
    for (const e of CH.epochen) {
      const a = X(e.u0), b = X(e.u1); if (b < 0 || a > W) continue;
      g.fillStyle = e.farbe; g.globalAlpha = .13; g.fillRect(a, OBEN, b - a, unterStrom() - OBEN); g.globalAlpha = 1; g.fillRect(a, 0, b - a - 1, OBEN - 2);
      const l = Math.max(a, 0) + 8, p = b - l - 6; g.fillStyle = e.auf; g.textAlign = 'left'; g.font = '700 15px "Alegreya Sans", sans-serif';
      if (g.measureText(e.n).width <= p) g.fillText(e.n, l, OBEN / 2 - .5); else if (p > 30) { let t = e.n; while (t.length > 2 && g.measureText(t + '…').width > p) t = t.slice(0, -1); if (t.length > 4) g.fillText(t.trim() + '…', l, OBEN / 2 - .5); }
    }
    /* Reiche */
    for (const r of CH.reiche) {
      if (X(CH.u(r.y1)) < -20 || X(CH.u(r.y0)) > W + 20) continue;
      band(r); g.fillStyle = r.farbe; g.fill(); if (r.unsicher) { g.fillStyle = schraff; g.fill(); }
      if (wahl === 're:' + r.id) { g.strokeStyle = tinte; g.lineWidth = 3; g.stroke(); }
    }
    g.fillStyle = tinte; g.fillRect(W / 2 - 1, OBEN - 2, 2, dotY() - OBEN);
    for (const r of CH.reiche) if (X(CH.u(r.y1)) > 0 && X(CH.u(r.y0)) < W) name(r);
    /* Jahreszahlen */
    const yj = unterStrom() + 10; let letzte = -99; g.font = '400 13px "Alegreya Sans", sans-serif'; g.textAlign = 'center';
    for (const s of CH.stuecke) {
      const a = X(s[2]), b = X(s[3]); if (b < 0 || a > W) continue; const pj = (b - a) / (s[1] - s[0]), st = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find((x) => x * pj >= 58) || 1000;
      for (let y = Math.ceil(s[0] / st) * st; y < s[1]; y += st) { const p = a + (y - s[0]) * pj; if (p > W + 20) break; if (p < -20 || p - letzte < 50) continue; letzte = p; g.fillStyle = tinte2; g.globalAlpha = klemm(Math.abs(p - W / 2) / 24 - 1.2, 0, 1); g.fillText(y === 0 ? '1' : Math.abs(y) + (y < 0 ? ' v.' : ''), p, yj); g.globalAlpha = 1; g.fillRect(p, unterStrom(), 1, 4); }
    }
    /* Verbindungen und Punkte */
    const yp = dotY(), e = liste[akt];
    const bogen = (a, b, f, strich) => { const x0 = X(a), x1 = X(b), t = klemm(Math.abs(x1 - x0) * .22, 10, 46); g.strokeStyle = f; g.lineWidth = 2; g.setLineDash(strich ? [2, 5] : []); g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, yp + 6); g.bezierCurveTo(x0 + (x1 - x0) * .25, yp + 6 + t, x0 + (x1 - x0) * .75, yp + 6 + t, x1, yp + 6); g.stroke(); g.setLineDash([]); };
    if (faden) for (let i = 1; i < liste.length; i++) bogen(liste[i - 1].u3, liste[i].u3, faden.farbe);
    else if (e) { for (const id in e.zu) if (CH.E[id]) bogen(e.u3, pos(CH.E[id]), akzent); for (const id in e.her) bogen(e.u3, pos(CH.E[id]), akzent, true); }
    const da = new Set(liste), nah = new Set(e && !faden ? [...Object.keys(e.zu), ...Object.keys(e.her)] : []);
    for (const q of CH.ereignisse) {
      const x = X(pos(q)), an = da.has(q); if (x < -8 || x > W + 8 || (!an && !nah.has(q.id) && (faden || !filter.has(q.c)))) continue;
      g.fillStyle = faden && an ? faden.farbe : CH.bereiche[q.c][1]; g.globalAlpha = an || nah.has(q.id) ? 1 : .45; g.beginPath(); g.arc(x, yp, an || nah.has(q.id) ? 5 : 2.5, 0, 7); g.fill(); g.globalAlpha = 1; if (an) { g.strokeStyle = hell; g.lineWidth = 1.5; g.stroke(); }
    }
    /* Zeiger in der Mitte */
    g.fillStyle = tinte;
    const y = jahrM(), t = e && Math.abs(e.u3 - m) < .002 ? CH.spanne(e.y).replace('um ', '') : CH.jahr(y); g.font = '700 15px "Alegreya Sans", sans-serif'; g.textAlign = 'center'; const w = g.measureText(t).width + 16;
    g.beginPath(); g.roundRect(W / 2 - w / 2, yj - 11, w, 21, 6); g.fill(); g.fillStyle = hell; g.fillText(t, W / 2, yj);
    if (e) { g.beginPath(); g.arc(W / 2, yp, 8, 0, 7); g.fillStyle = hell; g.fill(); g.lineWidth = 3; g.strokeStyle = tinte; g.stroke(); g.beginPath(); g.arc(W / 2, yp, 4, 0, 7); g.fillStyle = faden ? faden.farbe : CH.bereiche[e.c][1]; g.fill(); }
    if (document.activeElement !== regler || quelle !== 'regler') regler.value = m / CH.U; regler.setAttribute('aria-valuetext', CH.jahr(y));
    const r = CH.reichBei(y), ep = CH.epocheVon(y); CH.kopf(r ? r.n : ep.n, `${CH.jahr(y)} · ${ep.n}`, r ? r.farbe : ep.farbe, r ? 're:' + r.id : 'ka:' + ep.id);
  }

  /* ---- Finger, Maus, Tasten ---- */
  const pkt = new Map(); let tipp = null, start = null, v = 0, tm = 0;
  const greif = () => { const p = [...pkt.values()]; start = { m, z, x: p.reduce((s, q) => s + q[0], 0) / p.length, d: p.length > 1 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0 }; };
  const stufeVon = (q) => q < 250 ? 1 : q < 500 ? 2 : 3;
  cv.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && e.button) return; halt(); fuehrt('strom'); cv.setPointerCapture(e.pointerId); pkt.set(e.pointerId, [e.clientX, e.clientY]); tipp = pkt.size === 1 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; v = 0; greif(); });
  cv.addEventListener('pointermove', (e) => {
    if (!pkt.has(e.pointerId)) return; const alt = pkt.get(e.pointerId)[0]; pkt.set(e.pointerId, [e.clientX, e.clientY]);
    if (tipp && Math.hypot(e.clientX - tipp.x, e.clientY - tipp.y) < 9) return; tipp = null;
    const p = [...pkt.values()], x = p.reduce((s, q) => s + q[0], 0) / p.length;
    if (p.length > 1) z = klemm(start.z * (Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / Math.max(20, start.d)) ** 1.2, ZMIN, ZMAX);
    else { const dt = Math.max(1, e.timeStamp - tm); v = v * .6 + (alt - e.clientX) / dt * .4; }
    tm = e.timeStamp; strom(start.m - (x - start.x) / z);
  });
  const los = (e) => {
    if (!pkt.delete(e.pointerId)) return; if (pkt.size) { greif(); start.zoom = true; return; }
    if (tipp && e.type === 'pointerup' && e.timeStamp - tipp.t < 600) { const t = tipp; tipp = null; fertig(); return antippen(t); }
    const s = stufeVon(z); if (s !== stufe) { stufe = s; neu(); return; }
    if (e.timeStamp - tm > 60 || start.zoom) v = 0; v = klemm(v, -2.2, 2.2);
    gehe(naechste(klemm(m + v * 260 / z, 0, CH.U)), 260 + Math.min(500, Math.abs(v) * 260));
  };
  cv.addEventListener('pointerup', los); cv.addEventListener('pointercancel', los);
  function antippen(t) {
    const b = cv.getBoundingClientRect(), x = t.x - b.left, y = t.y - b.top, u = m + (x - W / 2) / z;
    if (y > unterStrom() + 2) { const n = liste[naechste(u)]; if (n && Math.abs(X(n.u3) - x) < 30) gehe(liste.indexOf(n)); return; }
    if (y < OBEN) { const e = CH.epocheVon(CH.jahrVon(u)); return CH.antippen('ka:' + e.id); }
    const j = CH.jahrVon(u), q = (y - OBEN - 3) / (unterStrom() - OBEN - 6), nah = CH.reiche.flatMap((r) => r.seg.filter((s) => j >= s[0] && j < s[1]).map((s) => [Math.max(s[2] - q, q - s[3], 0), r])).sort((a, b) => a[0] - b[0])[0]; if (nah && nah[0] < .08) CH.antippen('re:' + nah[1].id);
  }
  let rad = 0;
  cv.addEventListener('wheel', (e) => { e.preventDefault(); halt(); fuehrt('strom'); if (e.ctrlKey || e.metaKey) z = klemm(z * Math.exp(-klemm(e.deltaY, -60, 60) * .012), ZMIN, ZMAX); strom(m + (e.ctrlKey || e.metaKey ? 0 : (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / z)); clearTimeout(rad); rad = setTimeout(() => { const s = stufeVon(z); if (s !== stufe) { stufe = s; neu(); } else gehe(naechste(m), 250); }, 160); }, { passive: false });
  regler.addEventListener('input', () => { halt(); fuehrt('regler'); strom(+regler.value * CH.U); });
  regler.addEventListener('change', () => { gehe(naechste(m), 250); });
  addEventListener('keydown', (e) => { if (box.hidden || e.target.matches('input') || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('.inhalt')) return; const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); gehe(klemm(akt + d, 0, liste.length - 1), 280); } if (e.key === '+' || e.key === '-') setzStufe(stufe + (e.key === '+' ? 1 : -1)); });
  box.addEventListener('click', (e) => {
    const s = e.target.closest('[data-z3]'); if (s) return setzStufe(stufe + +s.dataset.z3);
    const l = e.target.closest('[data-z3e]'); if (l) return springe(l.dataset.z3e);
    const t = e.target.closest('[data-t]'); if (!t) return; const i = [...deck.children].indexOf(t.closest('.z3k')); if (i !== akt) gehe(i, 280); else CH.antippen(t.dataset.t);
  });
  new ResizeObserver(() => { if (!cv.clientWidth) return; W = cv.clientWidth; H = cv.clientHeight; messe(); if (akt >= 0 && !lauf) setze(akt); else male(); }).observe(cv);

  const zuReich = (r) => { const l = liste.filter((e) => e.y >= r.y0 && e.y <= r.y1), n = l[0] || liste[naechste(CH.u((r.y0 + r.y1) / 2))]; if (n) gehe(liste.indexOf(n)); };
  CH.leisten.strom = {
    auf: () => { W = cv.clientWidth || W; H = cv.clientHeight || H; if (!liste.length) neu(); else { messe(); setze(Math.max(0, akt)); } },
    jetzt: () => liste.length ? jahrM() : null, ganz: () => { stufe = 1; extra.clear(); neu(); gehe(0, 700, STUFEN[1]); },
    jahr: (y) => { if (liste.length) setze(naechste(CH.u(y))); }, ereignis: (e) => springe(e.id), reich: (r, warum) => warum ? gehe(naechste(CH.u(r.y1))) : zuReich(r), epoche: (e) => gehe(Math.max(0, liste.findIndex((x) => x.y >= e.y0))),
    schritt: (e, n) => springe(e.id, klemm(W * .4 / Math.max(Math.abs(pos(n) - pos(e)), .01), ZMIN, STUFEN[3]), 800),
    wahl: (id) => { wahl = id; male(); },
    faden: (f) => { faden = f; box.classList.toggle('imfaden', !!f); if (!f) { z = STUFEN[stufe]; } if (liste.length) neu(); },
    unten: (h, re = 0) => { box.style.paddingRight = re + 'px'; },
    filter: (f, eu) => { filter = f; europa = eu; if (liste.length || deck.firstChild) neu(); },
    gelesen: (id, j) => deck.querySelector(`[data-id="${id}"]`)?.classList.toggle('gelesen', j)
  };
}
