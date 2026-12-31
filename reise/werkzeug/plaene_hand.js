/* Lagepläne als SVG, 100 × 104 Einheiten, Norden oben. Vereinfacht, aber in den Proportionen richtig. */
RF.plaene = {
  'verbotene-stadt': (() => {
    const h = (x, y, w, t) => `<rect class="dach" x="${x - w / 2}" y="${y - t / 2}" width="${w}" height="${t}"/><path class="first" d="M${x - w / 2 + .8} ${y}H${x + w / 2 - .8}"/>`;
    const hof = (x, y, w, t) => `<rect class="hof" x="${x}" y="${y}" width="${w}" height="${t}"/>`;
    const palast = (x0, y0) => [0, 1].map(i => [0, 1, 2].map(j => hof(x0 + i * 5.2, y0 + j * 5, 4.6, 4.4) + h(x0 + 2.3 + i * 5.2, y0 + 1.6 + j * 5, 3.2, 1.1)).join('')).join('');
    return `
      <rect class="wasser" x="14.5" y="10.5" width="71" height="84"/><rect class="grund" x="17.5" y="13.5" width="65" height="78"/>
      <rect class="mauer" x="18" y="14" width="64" height="77"/>
      <path class="huegel" d="M28 8.5C33 3 41 4 45 2.5S55 .8 60 3s9 1.5 12 5.5z"/>
      <path class="wasser2" d="M18.5 84H27C33 84 34 85.5 40 86.5S46 84.5 50 84.5 55 86.5 60 86.5 67 84 73 84H81.5"/>
      ${hof(38, 57, 24, 21)}${hof(41, 34.5, 18, 14.5)}${hof(36, 38.5, 4.2, 8)}${hof(41, 18, 18, 14.5)}${hof(62, 18, 14, 29)}
      <path class="terrasse" d="M43 72H57V69H60V51.5H40V69H43z"/>
      ${h(50, 91, 15, 3)}${h(43, 93, 1.8, 6)}${h(57, 93, 1.8, 6)}${h(50, 77, 12, 2.4)}${h(50, 65, 14, 4.6)}${h(50, 59.5, 3.4, 2.6)}${h(50, 55, 11, 3)}
      ${h(50, 48.7, 9, 1.8)}${h(50, 43, 10, 3)}${h(50, 39.6, 2.8, 1.8)}${h(50, 36.5, 9, 2)}${h(38.1, 43.2, 3.4, 2)}${h(50, 14.5, 9, 2.4)}
      ${palast(29.5, 21)}
      ${h(69, 38, 7, 2.2)}${h(69, 30, 6, 1.8)}${h(69, 24, 6, 1.6)}<path class="wand" d="M64.5 46H73.5"/>
      ${[[44, 21], [46, 27], [55, 20], [56, 26], [43.5, 25], [53, 29]].map(([x, y]) => `<circle class="baum" cx="${x}" cy="${y}" r="1.3"/>`).join('')}
      <text x="66" y="99.700">Süden, Eingang</text><text x="84" y="8.6" class="nord">N</text><path class="nordpfeil" d="M84 1.8l1.6 3.4H82.4z"/>`;
  })(),
  'grosse-mauer': `
      <rect class="land" x="0" y="0" width="100" height="104"/>
      <path class="wald" d="M0 88C10 80 20 74 28 66S44 56 58 54 80 44 100 36V0H0z"/><path class="wald" d="M0 104V92C6 84 14 84 18 104z"/>
      <path class="wasser2" d="M68 0C66 14 74 20 70 30S60 40 62 50 72 66 70 78 62 92 64 104"/><path class="wasser" d="M66 40C70 38 74 42 72 47S64 49 63 45 64 41 66 40z"/>
      <path class="hof" d="M31 84h17v15H31z"/><path class="dach" d="M37.5 88h4v6h-4z"/>
      <path class="weg" d="M39 84C36 76 28 72 22 66L12 55M42 84C46 72 50 60 53 49M46 85C58 70 66 50 74 34L86 21"/>
      <path class="mauer linie" d="M0 63L5 58 9 60 13 56 17 60 21 65 25 60 28 52 33 50 37 44 42 45 45 42 49 46 53 47 57 42 60 36 65 33 69 27 74 24 78 22 82 22 86 19 90 16 95 14 100 9"/>
      <text x="39" y="102.5">Peking</text><text x="17" y="52.5">Badaling</text><text x="32" y="69">Juyongguan</text><text x="39" y="38">Jiankou</text><text x="59" y="53.5">Mutianyu</text><text x="72" y="16.5">Jinshanling</text><text x="90" y="25.5">Simatai</text>
      <path class="massstab" d="M4 100v1h16v-1"/><text x="12" y="99.4">20 km</text><text x="96" y="8.6">N</text><path class="nordpfeil" d="M96 2l1.6 3.4H94.4z"/>`,
  'haengendes-kloster': (() => {
    const haus = (x, y, b, h, dach) => `<rect class="wandrot" x="${x}" y="${y}" width="${b}" height="${h}"/><path class="gitter" d="M${x + .8} ${y + h * .35}h${b - 1.6}M${x + .8} ${y + h * .75}h${b - 1.6}"/>` + (dach ? `<path class="dach" d="M${x - 2} ${y}Q${x + 1} ${y - 1} ${x + 2.5} ${y - 4.5}H${x + b - 2.5}Q${x + b - 1} ${y - 1} ${x + b + 2} ${y}z"/>` : `<path class="dach" d="M${x - 1.5} ${y}l1.5-1.8h${b}l1.5 1.8z"/>`);
    const stelzen = (x0, x1, y, n) => Array.from({ length: n }, (_, i) => `M${x0 + (x1 - x0) * i / (n - 1)} ${y}v${11 + (i * 7 % 5)}`).join('');
    return `
      <rect class="himmel" x="0" y="0" width="100" height="104"/><path class="fels" d="M0 22L12 14 24 17 38 6 54 3 70 8 82 5 100 16V104H0z"/>
      <path class="fels2" d="M6 30L20 26 34 30M60 18L76 22 94 20M4 44L16 46M40 22L52 20M12 76L28 80M70 82L92 78M38 84L58 88"/><path class="fels3" d="M10 34Q50 22 92 32L94 66Q50 74 8 66z"/>
      <path class="stelze" d="${stelzen(14, 40, 62, 6)}${stelzen(44, 60, 62, 5)}${stelzen(64, 90, 62, 6)}"/>
      ${haus(10, 54, 12, 8, true)}${haus(26, 55, 14, 7)}${haus(27, 47, 12, 6.5)}${haus(28, 39, 10, 6.5, true)}
      <path class="steg" d="M40 62h24M40 60.2h24"/>${haus(46, 55, 10, 6.5, true)}
      ${haus(65, 55, 15, 7)}${haus(66, 47, 13, 6.5)}${haus(67, 39, 11, 6.5, true)}${haus(82, 54, 9, 8, true)}
      <path class="wasser" d="M0 104V98Q20 95 46 99T100 96V104z"/><text x="33" y="33">Südturm</text><text x="72" y="33">Nordturm</text><text x="52" y="70.5">Stege</text><text x="80" y="103">Schlucht des Jinlong</text>`;
  })(),
  'yingxian-pagode': (() => {
    const stock = (y, b, h) => `<rect class="wandrot" x="${50 - b / 2}" y="${y}" width="${b}" height="${h}"/><path class="gitter" d="${[-.3, -.1, .1, .3].map(k => `M${50 + b * k} ${y}v${h}`).join('')}"/><path class="konsole" d="M${50 - b / 2 - 1} ${y - .6}h${b + 2}"/><path class="dach" d="M${50 - b / 2 - 7} ${y - .2}Q${50 - b / 2} ${y - 2} ${50 - b / 2 + 1} ${y - 5}H${50 + b / 2 - 1}Q${50 + b / 2} ${y - 2} ${50 + b / 2 + 7} ${y - .2}Q50 ${y - 1.8} ${50 - b / 2 - 7} ${y - .2}z"/>`;
    return `
      <rect class="himmel" x="0" y="0" width="100" height="104"/><path class="land" d="M0 95H100V104H0z"/>
      <path class="terrasse" d="M22 91H78V95H22zM27 87.5H73V91H27z"/>
      ${stock(30, 26, 6)}${stock(42.5, 30, 6.5)}${stock(55.5, 34, 6.5)}${stock(68, 38, 6.5)}${stock(80, 40, 7.5)}
      <path class="dach" d="M16 79.8Q26 78 31 75.5H69Q74 78 84 79.8Q50 77.5 16 79.8z"/>
      <path class="dach" d="M30 30Q44 24 48.5 18H51.5Q56 24 70 30Q50 27.5 30 30z"/><path class="stelze" d="M50 18V6M48.5 15h3M48 12.5h4M48.5 10h3"/>
      <text x="50" y="4.5">67 Meter</text><text x="86" y="31">5. Stock</text><text x="88" y="43">4. Stock</text><text x="89" y="56">3. Stock</text><text x="91" y="68">2. Stock</text><text x="92" y="86">Erdgeschoss</text>`;
  })(),
  'shaanxi-museum': `
      <rect class="land" x="0" y="0" width="100" height="104"/>
      <path class="weg breit" d="M50 104V82M50 78V52M18 78V50M82 78V50M30 78H70M50 46V22"/>
      <rect class="hof" x="6" y="54" width="32" height="26"/><rect class="hof" x="62" y="54" width="32" height="26"/><rect class="hof" x="33" y="20" width="34" height="26"/><rect class="hof" x="6" y="6" width="24" height="16"/><rect class="hof" x="70" y="6" width="24" height="16"/><rect class="terrasse" x="42" y="82" width="16" height="13"/>
      <text class="titel" x="22" y="51.5">Halle 1: Urzeit bis Qin</text><text class="titel" x="78" y="51.5">Halle 3: ab Sui und Tang</text><text class="titel" x="50" y="17.5">Halle 2: Han und Teilung</text><text x="18" y="26">Sonderschau Tang-Gold</text><text x="82" y="26">Wandmalereien</text><text x="50" y="99.5">Eingang</text><text x="26" y="102.5">Schema, nicht maßstäblich</text>`,
};
/* Höhe der Pläne in Einheiten, wo sie nicht 104 ist. */
RF.planhoehe = {};
