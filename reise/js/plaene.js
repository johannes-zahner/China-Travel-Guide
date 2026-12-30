/* Lagepläne als SVG, 100 × 104 Einheiten, Norden oben. Vereinfacht, aber in den Proportionen richtig. */
RF.plaene = {
  'verbotene-stadt': (() => {
    const h = (x, y, w, t) => `<rect class="dach" x="${x - w / 2}" y="${y - t / 2}" width="${w}" height="${t}"/><path class="first" d="M${x - w / 2 + .8} ${y}H${x + w / 2 - .8}"/>`;
    const hof = (x, y, w, t) => `<rect class="hof" x="${x}" y="${y}" width="${w}" height="${t}"/>`;
    const palast = (x0, y0) => [0, 1].map(i => [0, 1, 2].map(j => hof(x0 + i * 5.2, y0 + j * 5, 4.6, 4.4) + h(x0 + 2.3 + i * 5.2, y0 + 1.6 + j * 5, 3.2, 1.1)).join('')).join('');
    return `
      <rect class="wasser" x="14.5" y="10.5" width="71" height="84"/><rect class="grund" x="17.5" y="13.5" width="65" height="78"/>
      <rect class="mauer" x="18" y="14" width="64" height="77"/>
      <path class="huegel" d="M28 8.5C33 3 41 4 45 2.5S55 .8 60 3s9 1.500 12 5.500z"/>
      <path class="wasser2" d="M18.500 84H27C33 84 34 85.500 40 86.500S46 84.500 50 84.500 55 86.500 60 86.500 67 84 73 84H81.500"/>
      ${hof(38, 57, 24, 21)}${hof(41, 34.5, 18, 14.5)}${hof(36, 38.5, 4.2, 8)}${hof(41, 18, 18, 14.5)}${hof(62, 18, 14, 29)}
      <path class="terrasse" d="M43 72H57V69H60V51.500H40V69H43z"/>
      ${h(50, 91, 15, 3)}${h(43, 93, 1.8, 6)}${h(57, 93, 1.8, 6)}${h(50, 77, 12, 2.4)}${h(50, 65, 14, 4.6)}${h(50, 59.5, 3.4, 2.6)}${h(50, 55, 11, 3)}
      ${h(50, 48.7, 9, 1.8)}${h(50, 43, 10, 3)}${h(50, 39.6, 2.8, 1.8)}${h(50, 36.5, 9, 2)}${h(38.1, 43.2, 3.4, 2)}${h(50, 14.5, 9, 2.4)}
      ${palast(29.5, 21)}
      ${h(69, 38, 7, 2.2)}${h(69, 30, 6, 1.8)}${h(69, 24, 6, 1.6)}<path class="wand" d="M64.500 46H73.500"/>
      ${[[44, 21], [46, 27], [55, 20], [56, 26], [43.500, 25], [53, 29]].map(([x, y]) => `<circle class="baum" cx="${x}" cy="${y}" r="1.300"/>`).join('')}
      <text x="66" y="99.700">Süden, Eingang</text><text x="84" y="8.600" class="nord">N</text><path class="nordpfeil" d="M84 1.800l1.600 3.400H82.400z"/>`;
  })(),
  'himmelstempel': `
      <path class="wald" d="M8 98V38C8 14 26 3 50 3S92 14 92 38V98z"/><path class="grenze" d="M8 98V38C8 14 26 3 50 3S92 14 92 38V98z"/>
      <path class="weg breit" d="M50 30V84"/><path class="weg" d="M92 38H58M50 90V98"/>
      <rect class="hof" x="37" y="11" width="26" height="25"/><circle class="terrasse" cx="50" cy="22" r="9.500"/><circle class="blau" cx="50" cy="22" r="5.500"/>
      <circle class="hof" cx="50" cy="65" r="7.500"/><circle class="blau" cx="50" cy="63.500" r="2.800"/>
      <rect class="hof" x="38" y="73" width="24" height="19"/><circle class="terrasse" cx="50" cy="82.500" r="8"/><circle class="terrasse" cx="50" cy="82.500" r="5.500"/>
      <rect class="dach" x="22" y="48" width="8" height="8"/><path class="gang" d="M88 34H68V28H63"/>
      <text x="26" y="60.500">Fastenpalast</text><text x="83" y="45.500">Osttor</text><text x="97" y="8.600">N</text><path class="nordpfeil" d="M97 1.800l1.600 3.400H95.400z"/>`,
  'sommerpalast': `
      <path class="wald" d="M10 12C26 2 74 2 90 14L94 40 88 96H18L6 60z"/><path class="grenze" d="M10 12C26 2 74 2 90 14L94 40 88 96H18L6 60z"/>
      <path class="huegel" d="M22 27C28 12 66 10 74 27z"/>
      <path class="wasser" d="M26 32H72C78 38 82 46 83 56S80 88 70 92 28 92 20 76 16 40 26 32z"/>
      <path class="damm" d="M27 34C22 48 25 66 36 91"/><circle class="insel" cx="57" cy="66" r="4"/><path class="weg breit" d="M61 66H81"/>
      <path class="gang" d="M70 31H34"/><rect class="dach" x="44" y="19.500" width="6" height="6"/><rect class="dach" x="74" y="31" width="6" height="6"/><rect class="dach" x="82" y="27" width="5" height="6"/><rect class="terrasse" x="28" y="29.500" width="6" height="2.400"/>
      <text x="50" y="50">Kunming-See</text><text x="30" y="102.500">Westdamm</text><text x="97" y="8.600">N</text><path class="nordpfeil" d="M97 1.800l1.600 3.400H95.400z"/>`,
};
