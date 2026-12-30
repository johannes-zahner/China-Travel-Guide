/* Karte: Umrisse der Staaten gleiten zwischen Stichjahren. Alles auf einer Leinwand gezeichnet. */
{
  const { $, klemm } = CH;
  const box = $('karte'), cv = $('flaeche'), g = cv.getContext('2d'), schieber = $('schieber');
  const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const TINTE = css('--tinte'), PAPIER = css('--papier'), MEER = css('--meer'), AKZENT = css('--akzent');

  /* ---- Flächentreue Kegelprojektion, Mitte 105° Ost ---- */
  const RAD = Math.PI / 180, S1 = Math.sin(25 * RAD), N = (S1 + Math.sin(47 * RAD)) / 2, C = Math.cos(25 * RAD) ** 2 + 2 * N * S1, R0 = Math.sqrt(C - 2 * N * Math.sin(36 * RAD)) / N;
  const proj = (lon, lat) => { const r = Math.sqrt(C - 2 * N * Math.sin(lat * RAD)) / N, t = N * (lon - 105) * RAD; return [r * Math.sin(t) * 1000, (r * Math.cos(t) - R0) * 1000]; };
  const dec = (a) => { const p = []; let x = 0, y = 0; for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; p.push([x / 100, y / 100]); } return p; };
  const pfad = (listen, zu) => { const p = new Path2D(); for (const l of listen) { l.forEach(([lo, la], i) => { const [x, y] = proj(lo, la); i ? p.lineTo(x, y) : p.moveTo(x, y); }); if (zu) p.closePath(); } return p; };
  const land = pfad(CH.geo.land.map(dec), true), see = pfad(CH.geo.see.map(dec), true), fluss = CH.geo.fluss.map((l) => pfad(l.map(dec)));
  const heute = dec(CH.geo.heute), heutePfad = pfad([heute], true);

  /* ---- Umrisse: glätten, projizieren, auf gleich viele Punkte bringen, aneinander ausrichten ---- */
  const NP = 150;
  const lese = (s) => s.trim().split(/\s+/).map((p) => p.split(',').map(Number));
  const chaikin = (r, zu) => { const n = []; for (let i = 0; i < r.length - (zu ? 0 : 1); i++) { const a = r[i], b = r[(i + 1) % r.length]; n.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } return zu ? n : [r[0], ...n, r.at(-1)]; };
  const flaeche = (r) => { let s = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
  function ring(s) {
    let r = s === 'HEUTE' ? heute.map((p) => proj(...p)) : chaikin(chaikin(lese(s), true), true).map((p) => proj(...p));
    if (flaeche(r) < 0) r.reverse();
    const l = [0]; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; l.push(l[i] + Math.hypot(a[0] - b[0], a[1] - b[1])); }
    const o = []; let j = 0;
    for (let i = 0; i < NP; i++) { const d = i / NP * l.at(-1); while (l[j + 1] < d) j++; const a = r[j], b = r[(j + 1) % r.length], t = (d - l[j]) / (l[j + 1] - l[j] || 1); o.push(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); }
    return o;
  }
  const richte = (a, b) => { let best = 0, m = Infinity; for (let v = 0; v < NP; v++) { let d = 0; for (let i = 0; i < NP; i += 3) { const j = (i + v) % NP; d += (a[2 * i] - b[2 * j]) ** 2 + (a[2 * i + 1] - b[2 * j + 1]) ** 2; } if (d < m) { m = d; best = v; } } const o = []; for (let i = 0; i < NP; i++) { const j = (i + best) % NP; o.push(b[2 * j], b[2 * j + 1]); } return o; };
  for (const s of CH.staaten) { let v = null; s.ringe = s.keys.map(([y, r]) => { let q = ring(r); if (v) q = richte(v, q); v = q; return [y, q]; }); }
  for (const l of CH.linien) l.pfad = pfad([chaikin(chaikin(lese(l.p)))]);
  for (const x of [...CH.ereignisse, ...CH.orte]) x.xy = proj(x.ort[1], x.ort[0]);
  const staedte = [['Peking', 39.9, 116.4], ['Xi’an', 34.3, 108.9], ['Chengdu', 30.7, 104.1], ['Shanghai', 31.2, 121.5], ['Kanton', 23.1, 113.3], ['Nanjing', 32.1, 118.8], ['Lhasa', 29.65, 91.1], ['Ürümqi', 43.8, 87.6]].map(([n, a, b]) => ({ n, xy: proj(b, a) }));

  /* ---- Zustand ---- */
  let jahr = -221, W = 0, H = 0, D = 1, m = 1, tx = 0, ty = 0, sicht = [], gesetzt = false, wahl = null, faden = null, spielt = 0;
  const an = Object.assign({ heute: true, ereignisse: true, wege: true, orte: false }, CH.hole('ebenen', {}));
  const name = (s, y) => s.namen ? s.namen.filter((x) => x[0] <= y).at(-1)?.[1] ?? s.n : s.n;
  /* Stichjahre, an denen sich etwas verändert */
  const wechsel = [...new Set(CH.staaten.flatMap((s) => [s.von, s.bis, ...s.keys.map((x) => x[0])]).map((y) => Math.ceil(y)))].filter((y) => y < CH.HEUTE).sort((a, b) => a - b);

  function rechne() {
    sicht = [];
    for (const s of CH.staaten) {
      if (jahr < s.von || jahr >= s.bis) continue;
      const r = s.ringe; let i = 0; while (i < r.length - 1 && r[i + 1][0] <= jahr) i++;
      let q = r[i][1];
      /* Eroberungen geschehen kurz vor dem nächsten Stichjahr, nicht gleichmäßig über Jahrzehnte */
      const luecke = i < r.length - 1 ? r[i + 1][0] - r[i][0] : 0, dauer = Math.min(luecke, Math.max(12, luecke * .2)), start = luecke ? r[i + 1][0] - dauer : Infinity;
      if (jahr > start) { const t = (jahr - start) / dauer, a = r[i][1], b = r[i + 1][1]; q = a.map((v, j) => v + (b[j] - v) * t); }
      const p = new Path2D(); p.moveTo(q[0], q[1]); for (let j = 2; j < q.length; j += 2) p.lineTo(q[j], q[j + 1]); p.closePath();
      sicht.push({ s, q, p, n: name(s, jahr) });
    }
    /* Beschriftung: weitester Punkt vom Rand, der nicht von einem anderen Staat verdeckt ist */
    const drin = (q, x, y) => { let c = false; for (let i = 0, j = q.length - 8; i < q.length; j = i, i += 8) { if ((q[i + 1] > y) !== (q[j + 1] > y) && x < (q[j] - q[i]) * (y - q[i + 1]) / (q[j + 1] - q[i + 1]) + q[i]) c = !c; } return c; };
    sicht.forEach((z, n) => {
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < z.q.length; i += 2) { x0 = Math.min(x0, z.q[i]); x1 = Math.max(x1, z.q[i]); y0 = Math.min(y0, z.q[i + 1]); y1 = Math.max(y1, z.q[i + 1]); }
      let best = -1; z.r = 0;
      for (let a = .5; a < 13; a++) for (let b = .5; b < 13; b++) {
        const x = x0 + (x1 - x0) * a / 13, y = y0 + (y1 - y0) * b / 13; if (!drin(z.q, x, y)) continue;
        let d = 1e9; for (let i = 0; i < z.q.length; i += 8) d = Math.min(d, Math.hypot((z.q[i] - x) * .6, z.q[i + 1] - y));
        for (let j = n + 1; j < sicht.length && d > best; j++) { const q = sicht[j].q; if (drin(q, x, y)) { d = -1; break; } for (let i = 0; i < q.length; i += 12) d = Math.min(d, Math.hypot((q[i] - x) * .6, q[i + 1] - y)); }
        if (d > best) { best = d; z.l = [x, y]; z.r = d; }
      }
    });
  }

  /* ---- Zeichnen ---- */
  let bild = 0; const male = () => { if (!bild) bild = requestAnimationFrame(zeichne); };
  const S = (p) => [p[0] * m + tx, p[1] * m + ty];
  let treffer = [];
  function zeichne() {
    bild = 0; if (box.hidden || !W) return;
    const welt = () => g.setTransform(D * m, 0, 0, D * m, D * tx, D * ty), schirm = () => g.setTransform(D, 0, 0, D, 0, 0);
    schirm(); g.fillStyle = MEER; g.fillRect(0, 0, W, H);
    welt(); g.fillStyle = '#eef0ea'; g.fill(land);
    g.save(); g.clip(land);
    for (const z of sicht) { g.globalAlpha = .86; g.fillStyle = z.s.farbe; g.fill(z.p); g.globalAlpha = 1; g.lineWidth = (wahl === z.s.id ? 4 : 1.6) / m; g.strokeStyle = wahl === z.s.id ? TINTE : PAPIER; g.stroke(z.p); }
    if (an.heute && jahr < 1949) { g.setLineDash([5 / m, 4 / m]); g.lineWidth = 1.1 / m; g.strokeStyle = TINTE; g.globalAlpha = .5; g.stroke(heutePfad); g.setLineDash([]); g.globalAlpha = 1; }
    g.restore();
    g.lineJoin = g.lineCap = 'round'; g.strokeStyle = '#7fb0bd'; g.lineWidth = 1.9 / m; g.stroke(fluss[0]); g.lineWidth = .8 / m; g.stroke(fluss[1]);
    g.fillStyle = MEER; g.fill(see); g.lineWidth = .8 / m; g.strokeStyle = '#6f8f95'; g.stroke(land);
    if (an.wege) for (const l of CH.linien) {
      if (jahr < l.von || jahr > l.bis) continue;
      const [f, b, d] = { mauer: ['#5a3a22', 3.4, [2.5, 4.5]], weg: [AKZENT, 2, [7, 5]], wasser: ['#1d5f8a', 2.6, []], see: ['#1d5f8a', 2, [7, 5]] }[l.art];
      g.lineCap = l.art === 'mauer' ? 'butt' : 'round'; g.lineWidth = (b + 2) / m; g.strokeStyle = 'rgb(246 247 243 / .75)'; g.setLineDash([]); g.stroke(l.pfad);
      g.lineWidth = b / m; g.strokeStyle = f; g.setLineDash(d.map((x) => x / m)); g.stroke(l.pfad); g.setLineDash([]);
    }
    schirm(); treffer = [];
    const belegt = [];
    const frei = (x, y, b, h) => { if (belegt.some((r) => x < r[2] && x + b > r[0] && y < r[3] && y + h > r[1])) return false; belegt.push([x, y, x + b, y + h]); return true; };
    g.textBaseline = 'middle';
    /* Staatennamen zuerst, damit sie Platz bekommen */
    for (const z of [...sicht].sort((a, b) => b.r - a.r)) {
      if (!z.l) continue; const [x, y] = S(z.l), r = z.r * m, gr = klemm(r * .42, 13, 27); if (r < 7) continue;
      g.font = `700 ${gr}px Alegreya`; const w = z.n.split(/ (?=\S{4})/), zl = g.measureText(z.n).width > r * 3.4 && w.length > 1 ? [w.slice(0, Math.ceil(w.length / 2)).join(' '), w.slice(Math.ceil(w.length / 2)).join(' ')] : [z.n];
      const b = Math.max(...zl.map((t) => g.measureText(t).width)), h = gr * 1.05 * zl.length;
      if (b > r * 5.2 + 18 && wahl !== z.s.id) continue; if (!frei(x - b / 2, y - h / 2, b, h)) continue;
      const f = CH.auf(z.s.farbe); g.textAlign = 'center'; g.fillStyle = f; g.lineWidth = 3; g.strokeStyle = z.s.farbe;
      zl.forEach((t, i) => { const yy = y + (i - (zl.length - 1) / 2) * gr * 1.05; g.strokeText(t, x, yy); g.fillText(t, x, yy); }); g.textAlign = 'left';
    }
    /* Ereignisse dieses Zeitpunkts */
    const u = CH.u(jahr); let nah = [];
    if (faden) nah = faden.s.map((s) => CH.E[s[0]]).filter((e) => e.id === wahl);
    else if (an.ereignisse) nah = CH.ereignisse.map((e) => { const a = CH.u(e.y), b = CH.u(e.y2 || e.y); return [e, u < a ? a - u : u > b ? u - b : 0]; }).filter((x) => x[1] < .085).sort((a, b) => (a[0].id === wahl ? -1 : 0) - (b[0].id === wahl ? -1 : 0) || a[0].p * .02 + a[1] - b[0].p * .02 - b[1]).slice(0, W < 600 ? 6 : 12).map((x) => x[0]);
    const zuletzt = [];
    g.textBaseline = 'middle';
    const punkt = (x, y, f, r = 6) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); g.lineWidth = 2; g.strokeStyle = PAPIER; g.stroke(); };
    nah.forEach((e, i) => {
      const [x, y] = S(e.xy); if (x < -20 || x > W + 20 || y < -20 || y > H + 20) return;
      treffer.push([x, y, 'er:' + e.id]); const w = e.id === wahl;
      g.font = `700 ${w ? 16 : 14}px "Alegreya Sans"`; const b = g.measureText(e.n).width + 10, h = 21;
      let txt = null; for (const [ax, ay] of [[x + 9, y - h / 2], [x - b - 9, y - h / 2], [x - b / 2, y - h - 9], [x - b / 2, y + 9]]) if (ax > 3 && ax + b < W - 3 && frei(ax, ay, b, h)) { txt = [ax, ay]; break; }
      belegt.push([x - 8, y - 8, x + 8, y + 8]);
      zuletzt.push(() => { punkt(x, y, CH.bereiche[e.c][1], w ? 8 : 6); if (txt) { g.font = `700 ${w ? 16 : 14}px "Alegreya Sans"`; g.fillStyle = w ? TINTE : 'rgb(246 247 243 / .93)'; g.beginPath(); g.roundRect(txt[0], txt[1], b, h, 5); g.fill(); g.fillStyle = w ? PAPIER : TINTE; g.fillText(e.n, txt[0] + 5, txt[1] + h / 2 + 1); treffer.push([txt[0] + b / 2, txt[1] + h / 2, 'er:' + e.id, b / 2, h / 2]); } });
    });
    if (an.orte) for (const o of CH.orte) {
      const [x, y] = S(o.xy); if (x < 0 || x > W || y < 0 || y > H || (o.r > 1 && m < .34 * o.r)) continue;
      g.font = '700 14px "Alegreya Sans"'; const b = g.measureText(o.n).width; const p = frei(x + 8, y - 9, b, 18);
      treffer.push([x, y, 'or:' + o.id]);
      zuletzt.push(() => { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillStyle = AKZENT; g.fillRect(-5, -5, 10, 10); g.strokeStyle = PAPIER; g.lineWidth = 2; g.strokeRect(-5, -5, 10, 10); g.restore(); if (p) { g.font = '700 14px "Alegreya Sans"'; g.lineWidth = 4; g.strokeStyle = PAPIER; g.strokeText(o.n, x + 10, y); g.fillStyle = AKZENT; g.fillText(o.n, x + 10, y); } });
    }
    if (an.wege) for (const l of CH.linien) { if (jahr < l.von || jahr > l.bis) continue; const p = lese(l.p), q = p[Math.floor(p.length / 2)], [x, y] = S(proj(...q)); g.font = 'italic 500 14px Alegreya'; const b = g.measureText(l.n).width; if (frei(x - b / 2, y - 22, b, 16)) { g.lineWidth = 3.5; g.strokeStyle = 'rgb(246 247 243 / .9)'; g.strokeText(l.n, x - b / 2, y - 14); g.fillStyle = TINTE; g.fillText(l.n, x - b / 2, y - 14); } }
    /* Heutige Städte zur Orientierung */
    if (!an.orte) for (const s of staedte) { const [x, y] = S(s.xy); if (x < 0 || x > W || y < 0 || y > H) continue; g.font = '400 13px "Alegreya Sans"'; const b = g.measureText(s.n).width; if (!frei(x - 3, y - 8, b + 11, 16)) continue; g.fillStyle = TINTE; g.fillRect(x - 2, y - 2, 4, 4); g.lineWidth = 3; g.strokeStyle = 'rgb(246 247 243 / .7)'; g.strokeText(s.n, x + 6, y); g.fillText(s.n, x + 6, y); }
    for (const f of zuletzt.reverse()) f();
  }

  /* ---- Jahr setzen ---- */
  function setze(y, vonRegler) {
    jahr = klemm(y, -5000, CH.HEUTE - 1); rechne(); male();
    if (!vonRegler) schieber.value = CH.u(jahr) / CH.U;
    $('jahrGross').textContent = CH.jahr(jahr); schieber.setAttribute('aria-valuetext', CH.jahr(jahr));
    const l = CH.lagen.find((x) => jahr < x[1]) || CH.lagen.at(-1), el = $('lage');
    if (el._l !== l) { el._l = l; el.children[0].textContent = l[2]; el.children[1].textContent = l[3]; }
    const e = CH.epocheVon(jahr); if (!box.hidden) CH.kopf(e.n, CH.spanne(e.y0, e.y1), e.farbe, 'ka:' + e.id);
  }
  CH.karteJahr = (y) => { halt(); setze(y); }; CH.karteStand = () => jahr;
  CH.karteWahl = (id) => { wahl = id; male(); };
  CH.karteFaden = (f) => { faden = f; male(); };

  function halt() { if (spielt) { cancelAnimationFrame(spielt); spielt = 0; } $('spiel').innerHTML = '<svg class="i"><use href="#i-spiel"/></svg>'; $('spiel').setAttribute('aria-label', 'Zeit abspielen'); }
  $('spiel').onclick = () => {
    if (spielt) return halt();
    let u = CH.u(jahr), z = performance.now(); if (u > CH.U - .02) u = 0;
    $('spiel').innerHTML = '<svg class="i"><use href="#i-pause"/></svg>'; $('spiel').setAttribute('aria-label', 'Anhalten');
    const los = (t) => { u += Math.min(60, t - z) / 1000 * .115; z = t; setze(CH.jahrVon(u)); spielt = u < CH.U && !box.hidden ? requestAnimationFrame(los) : (halt(), 0); };
    spielt = requestAnimationFrame(los);
  };
  let gleit = 0;
  const gehe = (ziel) => { halt(); cancelAnimationFrame(gleit); if (ziel == null) return; const a = CH.u(jahr), b = CH.u(ziel), t0 = performance.now(), d = CH.ruhig ? 0 : 650; const f = (t) => { const x = d ? klemm((t - t0) / d, 0, 1) : 1; x < 1 ? setze(CH.jahrVon(a + (b - a) * x)) : setze(ziel); if (x < 1) gleit = requestAnimationFrame(f); }; gleit = requestAnimationFrame(f); };
  CH.karteGehe = gehe;
  $('davor').onclick = () => gehe(wechsel.filter((y) => y < Math.floor(jahr)).at(-1));
  $('danach').onclick = () => gehe(wechsel.find((y) => y > Math.floor(jahr)));
  schieber.addEventListener('input', () => { halt(); cancelAnimationFrame(gleit); setze(CH.jahrVon(schieber.value * CH.U), true); });
  $('farben').innerHTML = CH.epochen.map((e) => `<i style="flex:${e.w};background:${e.farbe}"></i>`).join('');

  /* ---- Ebenen ---- */
  const ebenen = [['heute', 'Heutige Grenze Chinas'], ['ereignisse', 'Ereignisse'], ['wege', 'Mauern, Kanäle, Handelswege'], ['orte', 'Orte zum Besuchen']];
  $('ebenenListe').innerHTML = ebenen.map(([k, n]) => `<button type="button" class="schalter" role="switch" data-e="${k}" aria-checked="${an[k]}">${n}</button>`).join('');
  $('ebenen').onclick = () => { const l = $('ebenenListe'); l.hidden = !l.hidden; $('ebenen').setAttribute('aria-expanded', !l.hidden); };
  $('ebenenListe').onclick = (e) => { const b = e.target.closest('[data-e]'); if (!b) return; an[b.dataset.e] = !an[b.dataset.e]; b.setAttribute('aria-checked', an[b.dataset.e]); CH.merke('ebenen', an); male(); };

  /* ---- Ausschnitt ---- */
  const ganz = () => { const A = proj(76, 37), B = proj(131, 47), Cc = proj(110, 18.5), Dd = proj(120, 51), x0 = A[0], x1 = B[0], y0 = Dd[1], y1 = Cc[1], flach = innerHeight <= 460, top = flach ? 8 : 92, un = flach ? 54 : 118, f = Math.min(W / (x1 - x0), (H - top - un) / (y1 - y0)); m = Math.max(f, W < 600 ? W / (x1 - x0) * 1.22 : f); const mx = W < 600 ? proj(109, 35)[0] : (x0 + x1) / 2; tx = W / 2 - mx * m; ty = top + (H - top - un) / 2 - (y0 + y1) / 2 * m; };
  const rand = () => { m = klemm(m, .28, 9); const a = proj(70, 38), b = proj(142, 50), c = proj(108, 12), d = proj(112, 56); tx = klemm(tx, W * .6 - b[0] * m, W * .4 - a[0] * m); ty = klemm(ty, H * .5 - c[1] * m, H * .5 - d[1] * m); };
  CH.karteZu = (ort, nah = 1.3) => { groesse(); const [x, y] = proj(ort[1], ort[0]), m1 = Math.max(m, nah * W / 1100), h = H - (CH.blattHoehe?.() || 110), x0 = tx, y0 = ty, m0 = m, t0 = performance.now(), X = W / 2 - x * m1, Y = 90 + (h - 90) / 2 - y * m1; const f = (t) => { const s = CH.ruhig ? 1 : klemm((t - t0) / 500, 0, 1), e = 1 - (1 - s) ** 3; m = m0 + (m1 - m0) * e; tx = x0 + (X - x0) * e; ty = y0 + (Y - y0) * e; male(); if (s < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const pk = new Map(); let gr = null, tipp = null;
  const messe = () => { const p = [...pk.values()]; gr = { x: p.reduce((s, q) => s + q[0], 0) / p.length, y: p.reduce((s, q) => s + q[1], 0) / p.length, d: p.length > 1 ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) : 0, m, tx, ty }; };
  const ortVon = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); pk.set(e.pointerId, ortVon(e)); tipp = pk.size === 1 ? [ortVon(e), e.timeStamp] : null; $('ebenenListe').hidden = true; $('ebenen').setAttribute('aria-expanded', false); messe(); });
  cv.addEventListener('pointermove', (e) => {
    if (!pk.has(e.pointerId)) return; const q = ortVon(e); pk.set(e.pointerId, q);
    if (tipp && Math.hypot(q[0] - tipp[0][0], q[1] - tipp[0][1]) > 9) tipp = null; if (tipp) return;
    const p = [...pk.values()], x = p.reduce((s, r) => s + r[0], 0) / p.length, y = p.reduce((s, r) => s + r[1], 0) / p.length;
    m = gr.d ? klemm(gr.m * Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / gr.d, .28, 9) : gr.m;
    tx = x - (gr.x - gr.tx) * m / gr.m; ty = y - (gr.y - gr.ty) * m / gr.m; rand(); male();
  });
  let zuletztTipp = 0;
  const los = (e) => {
    if (!pk.delete(e.pointerId)) return; if (pk.size) return messe();
    if (!tipp || e.type !== 'pointerup') return; const [x, y] = tipp[0]; tipp = null;
    const t = treffer.map((t) => [t, t[3] ? (Math.abs(x - t[0]) < t[3] + 4 && Math.abs(y - t[1]) < t[4] + 8 ? 0 : 99) : Math.hypot(x - t[0], y - t[1])]).filter((q) => q[1] < 22).sort((a, b) => a[1] - b[1])[0];
    if (t) return CH.antippen(t[0][2]);
    if (e.timeStamp - zuletztTipp < 300) { const f = 1.9; tx = x - (x - tx) * f; ty = y - (y - ty) * f; m *= f; rand(); male(); return; } zuletztTipp = e.timeStamp;
    const wx = (x - tx) / m, wy = (y - ty) / m; g.setTransform(1, 0, 0, 1, 0, 0); if (!g.isPointInPath(land, wx, wy)) return;
    const z = [...sicht].reverse().find((s) => g.isPointInPath(s.p, wx, wy)); if (z) CH.antippen('st:' + z.s.id);
  };
  cv.addEventListener('pointerup', los); cv.addEventListener('pointercancel', los);
  cv.addEventListener('wheel', (e) => { e.preventDefault(); const [x, y] = ortVon(e), f = Math.exp(-klemm(e.deltaY, -60, 60) * (e.ctrlKey ? .012 : .004)), m1 = klemm(m * f, .28, 9); tx = x - (x - tx) * m1 / m; ty = y - (y - ty) * m1 / m; m = m1; rand(); male(); }, { passive: false });
  function groesse() { if (!box.clientWidth || (gesetzt && W === box.clientWidth && H === box.clientHeight)) return; const w0 = W, h0 = H; W = box.clientWidth; H = box.clientHeight; D = Math.min(2.5, devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; if (!gesetzt || (h0 !== H && W > H !== w0 > h0)) { gesetzt = true; ganz(); setze(jahr); } else { tx += (W - w0) / 2; ty += (H - h0) / 2; } male(); }
  new ResizeObserver(groesse).observe(box);
  document.fonts?.ready.then(male); document.fonts?.addEventListener?.('loadingdone', male);
  CH.karteAuf = () => { groesse(); male(); }; CH.karteZuSeite = halt;
}
