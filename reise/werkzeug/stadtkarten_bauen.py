"""Baut js/stadtkarten.js: je Stadt eine Karte mit allen Orten des Reiseführers, aus OpenStreetMap-Daten.
Aufruf: python3 stadtkarten_bauen.py <Ordner mit <daten>.json>   (Overpass „out geom tags“)
Daten: Straßen motorway, trunk (in der Stadt auch primary), waterway=river, natural=water mit Namen, in der Stadt auch leisure=park und historic=citywalls.
Koordinaten sind WGS 84 wie in OpenStreetMap, nicht die verschobenen aus chinesischen Karten."""
import itertools, json
from plaene_bauen import HIER, teil, entzerren, z
from plaene_orte import trenn

# id: (Breite, Länge, Name auf der Karte). Ein Teil je Ausschnitt, die Umgebung zeigt die Stadt als Rahmen.
STADT = dict(mauern=False, hoefe=False, min_haus=9)
UM = dict(STADT, ohne_strassen=('trunk',))
XIAN_MAUER = [(34.2534, 108.9417), (34.2522, 108.9424), (34.2534, 108.943), (34.2538, 108.9668), (34.2779, 108.9667), (34.2773, 108.9204), (34.2533, 108.9206), (34.2534, 108.9417)]
KARTEN = {
 'peking': [
   dict(STADT, daten='peking-stadt', weg_lassen=('mauer',), mitte=(39.9440, 116.3370), breite=18500, hoehe=96, massstab=3000, punkte={
     'verbotene-stadt': (39.9169, 116.3907, 'Verbotene Stadt'), 'himmelstempel': (39.8823, 116.4066, 'Himmelstempel'), 'sommerpalast': (39.9964, 116.2700, 'Sommerpalast'), 'yuanmingyuan': (40.0088, 116.3022, 'Alter Sommerpalast'),
     'hutongs': (39.9385, 116.3885, 'Hutongs'), 'beihai': (39.9244, 116.3829, 'Beihai'), 'tiananmen': (39.9031, 116.3914, 'Tian’anmen'), 'lamatempel': (39.9460, 116.4110, 'Lamatempel')}),
   dict(UM, daten='peking-um', fluesse=('永定河', '潮白河', '温榆河', '白河'), titel='Die Umgebung', rahmen='Peking', grund='wald', mitte=(40.2000, 116.4000), breite=85000, hoehe=82, massstab=10000, min_mauer=1.2, punkte={
     'grosse-mauer': (40.3560, 116.0160, 'Große Mauer bei Badaling'), 'mutianyu': (40.4400, 116.5597, 'Mutianyu'), 'ming-graeber': (40.2950, 116.2380, 'Ming-Gräber')})],
 'datong': [dict(STADT, daten='datong-um', mitte=(39.8400, 113.4400), breite=83000, hoehe=88, massstab=10000, punkte={
     'yungang': (40.1100, 113.1235, 'Yungang-Grotten'), 'haengendes-kloster': (39.6597, 113.7080, 'Hängendes Kloster'), 'datong-altstadt': (40.0922, 113.2953, 'Altstadt'), 'datong-museum': (40.0880, 113.3579, 'Museum'), 'yingxian-pagode': (39.5650, 113.1820, 'Holzpagode von Yingxian')})],
 'xian': [
   dict(STADT, daten='xian-stadt', weg_lassen=('mauer',), linien=[('mauer', XIAN_MAUER)], mitte=(34.2450, 108.9450), breite=8500, hoehe=94, massstab=1000, punkte={
     'shaanxi-museum': (34.2252, 108.9505, 'Historisches Museum'), 'muslimisches-viertel': (34.2634, 108.9362, 'Muslimisches Viertel'), 'stadtmauer-xian': (34.2531, 108.9415, 'Stadtmauer, Südtor'), 'stelenwald': (34.2556, 108.9481, 'Stelenwald'), 'wildganspagode': (34.2198, 108.9595, 'Große Wildganspagode')}),
   dict(UM, daten='xian-um', fluesse=('渭河', '泾河', '灞河'), titel='Die Umgebung', rahmen='Xi’an', mitte=(34.4000, 108.6600), breite=150000, hoehe=58, massstab=20000, punkte={
     'terrakotta-armee': (34.3850, 109.2741, 'Terrakotta-Armee'), 'huaqing': (34.3641, 109.2086, 'Huaqing'), 'han-yangling': (34.4430, 108.9423, 'Han Yangling'), 'qianling': (34.5725, 108.2139, 'Qianling'), 'famen': (34.4398, 107.8993, 'Famen-Tempel')})],
 'chengdu': [
   dict(STADT, daten='chengdu-stadt', mitte=(30.6920, 104.0830), breite=16000, hoehe=94, massstab=2000, punkte={
     'pandas': (30.7400, 104.1410, 'Pandas'), 'teehaeuser': (30.6594, 104.0558, 'Teehäuser, Volkspark'), 'wuhou': (30.6480, 104.0470, 'Wuhou-Tempel'), 'dufu': (30.6629, 104.0253, 'Du Fu')}),
   dict(UM, daten='chengdu-um', fluesse=('岷江', '青衣江', '金马河', '沱江', '锦江'), massstab_x=78, titel='Die Umgebung', rahmen='Chengdu', mitte=(30.5400, 103.6800), breite=139000, hoehe=92, massstab=20000, punkte={
     'mengdingshan': (30.0826, 103.0464, 'Teeberg Mengdingshan'), 'sanxingdui': (31.0057, 104.2162, 'Sanxingdui'), 'dujiangyan': (31.0041, 103.6100, 'Dujiangyan'), 'qingcheng': (30.9063, 103.5622, 'Qingcheng Shan')})],
}

def beschrifte(punkte, namen, y0, y1, belegt):
    """Namen neben die Punkte setzen, ohne Überschneidung: alle Lagen durchprobieren (höchstens acht Punkte)."""
    def lagen(i):
        x, y = punkte[i]; b = len(namen[i]) * 1.8 + .5; h = 4.2; aus = []
        for k, (ax, ay, anker) in enumerate([(x + 3.8, y, 'start'), (x - 3.8, y, 'end'), (x, y - 5.6, 'middle'), (x, y + 5.6, 'middle'), (x - 1, y - 5.6, 'start'), (x + 1, y - 5.6, 'end'), (x - 1, y + 5.6, 'start'), (x + 1, y + 5.6, 'end'), (99, y - 5.6, 'end'), (99, y + 5.6, 'end')]):
            x0 = ax if anker == 'start' else ax - b if anker == 'end' else ax - b / 2
            if ax == 99 and not x0 - 3 < x: continue
            aus.append((ax, ay, (x0, ay - h / 2, x0 + b, ay + h / 2), k, anker))
        return aus
    def ueber(a, b): return max(0, min(a[2], b[2]) - max(a[0], b[0])) * max(0, min(a[3], b[3]) - max(a[1], b[1]))
    ids = list(punkte); kreise = {i: (x - 3.1, y - 3.1, x + 3.1, y + 3.1) for i, (x, y) in punkte.items()}
    def kosten(l, i): r = l[2]; return l[3] * .05 + 3 * sum(ueber(r, kreise[j]) for j in ids if j != i) + 3 * sum(ueber(r, b) for b in belegt) + 50 * (max(0, 1 - r[0]) + max(0, r[2] - 99) + max(0, y0 + 1 - r[1]) + max(0, r[3] - y1 + 1))
    gut = {i: sorted(((kosten(l, i), l) for l in lagen(i)), key=lambda a: a[0])[:5] for i in ids}
    paare = lambda w: 5 * sum(ueber(a[1][2], b[1][2]) for a, b in itertools.combinations(w, 2))
    wert, beste = min(((sum(k for k, _ in w) + paare(w), w) for w in itertools.product(*gut.values())), key=lambda a: a[0])
    if wert > 1.5: print('   Namen stoßen an:', round(wert, 1))
    return {i: (round(l[0], 1), round(l[1], 1), l[4]) for i, (_, l) in zip(ids, beste)}

def main():
    aus = {}
    for stadt, teile in KARTEN.items():
        svg, orte, oben = '', {}, 0
        for n, t in enumerate(teile):
            y0 = oben + (8 if n else 0); t = dict(t, y0=y0); namen = {i: p[2] for i, p in t['punkte'].items()}; t['punkte'] = {i: p[:2] for i, p in t['punkte'].items()}
            s, p, rand = teil(t); mx = t.get('massstab_x', 4); belegt = [(mx - 1, rand[3] - 9, mx + 20, rand[3] - 2), (93, y0, 100, y0 + 10)]
            if 'rahmen' in t:                                                # Lage des Stadtausschnitts
                v, m = teile[0], t['breite'] / 100; probe = dict(t, daten=t['daten'], punkte={'m': v['mitte']}); _, q, _ = teil(probe); x, y = q['m']
                b, h = v['breite'] / m, v['breite'] * v['hoehe'] / 100 / m; x0, yo = x - b / 2, y - h / 2
                s += f'<rect class="rahmen" x="{z(x0)}" y="{z(yo)}" width="{z(b)}" height="{z(h)}" rx="1"/><text class="titel" x="{z(x)}" y="{z(y + 1.2)}">{t["rahmen"]}</text>'; belegt.append((min(x0, x - 7), min(yo, y - 3), max(x0 + b, x + 7), max(yo + h, y + 3)))
            if n: s += trenn(oben, t['titel'])
            lokal, weit = entzerren({i: (a, b - y0) for i, (a, b) in p.items()}, t['hoehe'], 6.6)
            p = {i: (a, round(b + y0, 1)) for i, (a, b) in lokal.items()}; l = beschrifte(p, namen, y0, rand[3], belegt)
            orte |= {i: [*p[i], *l[i][:2], namen[i], l[i][2]] for i in p}; svg += s; oben = rand[3]; print(stadt, t['daten'], len(s) // 1000, 'KB', weit or '')
        aus[stadt] = {'h': oben, 'svg': svg, 'orte': orte}
    (HIER.parent / 'js/stadtkarten.js').write_text('/* Erzeugt von werkzeug/stadtkarten_bauen.py. Kartengrundlage: © OpenStreetMap-Mitwirkende, ODbL.\n   orte: id: [x, y, Name x, Name y, Name, Ausrichtung] */\nRF.stadtkarten = ' + json.dumps(aus, ensure_ascii=False, separators=(',', ':')).replace('\\"', "'") + ';\n')

if __name__ == '__main__': main()
