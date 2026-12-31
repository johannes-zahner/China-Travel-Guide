/* Gemeinsame Grundlagen: Zeitachse, Jahreszahlen, Farben, Verweise zwischen den Daten, Aussprache. */
{
  const HEUTE = 2027;
  CH.HEUTE = HEUTE;
  CH.$ = (id) => document.getElementById(id);
  CH.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  CH.klemm = (x, a, b) => Math.min(b, Math.max(a, x));
  CH.ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Bereiche der Ereignisse */
  CH.bereiche = {
    pol: ['Politik und Krieg', '#a33327'], phi: ['Denken und Glauben', '#6a4c93'], erf: ['Erfindungen und Wissen', '#1f6f86'],
    kun: ['Kunst und Literatur', '#b0721a'], all: ['Alltag und Gesellschaft', '#4f7a3a'], han: ['Handel und Austausch', '#2c5aa0']
  };

  /* ---- Gestauchte Zeitachse: u(Jahr) läuft von 0 bis CH.U. Innerhalb eines Stücks ist sie gleichmäßig. ---- */
  const innen = {
    frueh: [[-3000, .52]], bronze: [[-1600, .24], [-1046, .68]], zhou: [[-453, .48]], han: [[-206, .15], [9, .52], [25, .58]],
    teilung: [[280, .22], [317, .36], [439, .62]], tang: [[618, .17], [763, .62]], song: [[960, .14], [1127, .62]],
    qing: [[1790, .42]], vr: [[1978, .44]]
  };
  const st = [];                                  // Stücke: [Jahr0, Jahr1, u0, u1]
  let u = 0;
  for (const e of CH.epochen) {
    const p = [[e.y0, 0], ...(innen[e.id] || []), [e.y1, 1]];
    for (let i = 1; i < p.length; i++) st.push([p[i - 1][0], p[i][0], u + p[i - 1][1] * e.w, u + p[i][1] * e.w]);
    e.u0 = u; u += e.w; e.u1 = u;
  }
  CH.stuecke = st; CH.U = u;
  CH.u = (y) => { for (const s of st) if (y <= s[1]) return s[2] + (Math.max(y, s[0]) - s[0]) / (s[1] - s[0]) * (s[3] - s[2]); return u; };
  CH.jahrVon = (x) => { for (const s of st) if (x <= s[3]) return s[0] + (Math.max(x, s[2]) - s[2]) / (s[3] - s[2]) * (s[1] - s[0]); return HEUTE; };

  /* ---- Jahreszahlen ---- */
  const eins = (y, nc) => y < 0 ? `${-y} v. Chr.` : nc && y < 500 ? `${y} n. Chr.` : String(y);
  CH.jahr = (y) => { y = Math.floor(y); if (y >= HEUTE - 1) return 'heute'; if (y === 0) y = 1; return eins(y, true); };
  CH.spanne = (a, b, ca) => {
    const v = ca ? 'um ' : '';
    if (!b || b === a) return v + eins(a, true);
    if (b >= HEUTE - 1) return `${v || 'seit '}${eins(a, true)}${v ? ' bis heute' : ''}`;
    if (a < 0 && b < 0) return `${v}${-a}–${-b} v. Chr.`;
    if (a < 0) return `${v}${-a} v. Chr. – ${b} n. Chr.`;
    return `${v}${a}–${b}${b < 500 ? ' n. Chr.' : ''}`;
  };

  /* ---- Farben ---- */
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  CH.misch = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const hell = (h) => { const [r, g, b] = rgb(h).map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  CH.auf = (h) => { const l = hell(h); return (1.05 / (l + .05)) >= ((l + .05) / .069) ? '#ffffff' : '#18262b'; };

  /* ---- Verzeichnisse ---- */
  const ver = (liste) => Object.fromEntries(liste.map((x) => [x.id, x]));
  CH.ereignisse.sort((a, b) => a.y - b.y || a.p - b.p);
  CH.E = ver(CH.ereignisse); CH.R = ver(CH.reiche); CH.EP = ver(CH.epochen); CH.F = ver(CH.faeden); CH.O = ver(CH.orte);
  CH.epocheVon = (y) => CH.epochen.find((e) => y < e.y1) || CH.epochen.at(-1);
  for (const e of CH.ereignisse) { e.her = {}; e.faeden = []; }
  for (const e of CH.ereignisse) for (const [z, w] of Object.entries(e.zu)) if (CH.E[z]) CH.E[z].her[e.id] = w;
  for (const f of CH.faeden) for (const s of f.s) CH.E[s[0]]?.faeden.push(f);
  CH.epochen.forEach((e) => { e.auf = CH.auf(e.farbe); });
  const zaehler = {};
  for (const r of CH.reiche) {
    const n = zaehler[r.ep] = (zaehler[r.ep] ?? -1) + 1;
    r.farbe = CH.misch(CH.EP[r.ep].farbe, n % 2 ? '#18262b' : '#ffffff', [0, .24, .16, .4, .3, .12][n % 6]);
    r.auf = CH.auf(r.farbe);
  }

  /* In der privaten Vorschau auf claude.ai fehlt der Ordner reise/, dort entfallen Tab und Sprünge */
  CH.ohneReise = /claude/.test(location.hostname) || location.hash === '#ohne-reise'; if (CH.ohneReise) document.documentElement.classList.add('ohne-reise');
  /* Sprünge in den Reiseführer (reise/) */
  CH.reise = {
    verbotene: ['verbotene-stadt', 'Verbotene Stadt'], mingfall: ['verbotene-stadt', 'Verbotene Stadt und Kohlehügel'], hundert: ['verbotene-stadt', 'Verbotene Stadt'],
    mauer2: ['grosse-mauer', 'Große Mauer'], opium2: ['sommerpalast', 'Sommerpalast'], selbst: ['sommerpalast', 'Sommerpalast'],
    gruendung: ['tiananmen', 'Tiananmen'], tiananmen: ['tiananmen', 'Tiananmen'], viermai: ['tiananmen', 'Tiananmen'],
    yungang: ['yungang', 'Yungang-Grotten'], terrakotta: ['terrakotta-armee', 'Terrakotta-Armee'], einigung: ['terrakotta-armee', 'Terrakotta-Armee'],
    xuanzang: ['wildganspagode', 'Große Wildganspagode'], changan: ['stadtmauer-xian', 'Stadtmauer von Xi’an'], zhangqian: ['muslimisches-viertel', 'Muslimisches Viertel in Xi’an'],
    masken: ['sanxingdui', 'Sanxingdui'], dujiangyan: ['dujiangyan', 'Dujiangyan'], tee: ['teehaeuser', 'Teehäuser in Chengdu'], kublai: ['hutongs', 'Hutongs in Peking'],
    beben1556: ['stelenwald', 'Stelenwald in Xi’an'], hui1862: ['muslimisches-viertel', 'Muslimisches Viertel in Xi’an'], beben2008: ['dujiangyan', 'Dujiangyan'], wangxizhi: ['stelenwald', 'Stelenwald in Xi’an'], liaogr: ['datong-altstadt', 'Altstadt von Datong']
  };

  /* ---- Gespeichertes ---- */
  CH.merke = (k, v) => { try { localStorage.setItem('china-' + k, JSON.stringify(v)); } catch { /* privat */ } };
  CH.hole = (k, d) => { try { return JSON.parse(localStorage.getItem('china-' + k)) ?? d; } catch { return d; } };
  CH.gelesen = new Set(CH.hole('gelesen', []));

  /* ---- Aussprache: Chinesische Stimme des Geräts, funktioniert auf dem iPhone auch offline ---- */
  const stimme = () => {
    const l = speechSynthesis.getVoices().filter((v) => /^zh[-_](CN|Hans)|^cmn/i.test(v.lang));
    return l.find((v) => /premium|enhanced|erweitert/i.test(v.name)) || l.find((v) => /ting|li-?mu|yu-?shu/i.test(v.name)) || l[0];
  };
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  CH.sprich = (text, fertig) => {
    if (!('speechSynthesis' in window)) return fertig('Dieses Gerät kann nicht vorlesen.');
    speechSynthesis.cancel();
    const s = new SpeechSynthesisUtterance(text.replace(/·/g, '')), v = stimme();
    if (!v && speechSynthesis.getVoices().length) return fertig('Auf diesem Gerät fehlt eine chinesische Stimme. iPhone: Einstellungen, Bedienungshilfen, Gesprochene Inhalte, Stimmen, Chinesisch.');
    s.lang = 'zh-CN'; if (v) s.voice = v; s.rate = .78;
    s.onend = () => fertig(); s.onerror = (e) => fertig(/interrupted|canceled/.test(e.error) ? '' : 'Die Aussprache ließ sich nicht abspielen.');
    speechSynthesis.speak(s);
  };

  /* ---- Kopfzeile: Wo bin ich? ---- */
  CH.leisten = {};                                  // Ansichten der Zeit: epochen.js, strom.js
  CH.hauptreiche = new Set(['shang', 'wzhou', 'zhanguo', 'qin', 'whan', 'ohan', 'wjin', 'sui', 'tangd', 'nsong', 'ssong', 'yuand', 'mingd', 'qingd', 'repd', 'mao', 'reformzeit', 'xizeit']);
  CH.reichBei = (y) => CH.reiche.filter((r) => y >= r.y0 && y < r.y1).sort((a, b) => CH.hauptreiche.has(b.id) - CH.hauptreiche.has(a.id) || (b.y1 - b.y0) - (a.y1 - a.y0))[0];
  let kopf = '';
  CH.kopf = (n, s, f, id) => { const z = n + s + f + id; if (z === kopf) return; kopf = z; CH.$('hierName').textContent = n; CH.$('hierJahr').textContent = s; CH.$('hier').style.setProperty('--f', f); CH.$('hier').dataset.t = id; };
}
