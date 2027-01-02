"""Baut js/plaene.js: Lagepläne als vereinfachte SVG-Pfade aus OpenStreetMap-Daten, dazu die Punkte der Stationen.
Aufruf: python3 plaene_bauen.py <Ordner mit <ort>.json (Overpass „out geom tags“)>
Handgezeichnete Pläne stehen in plaene_hand.js und werden unverändert übernommen. Orte und Koordinaten: plaene_orte.py"""
import json, math, pathlib, re, sys
from plaene_orte import ORTE, HAND_PUNKTE
HIER = pathlib.Path(__file__).resolve().parent; OSM = pathlib.Path(sys.argv[1])

def flaeche(p): return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))) / 2
def duenn(p, eps):
    if len(p) < 3: return p
    (x1, y1), (x2, y2) = p[0], p[-1]; L = math.hypot(x2 - x1, y2 - y1); m, k = 0, 0
    for i in range(1, len(p) - 1):
        x, y = p[i]; d = abs((x2 - x1) * (y1 - y) - (x1 - x) * (y2 - y1)) / L if L > 1e-6 else math.hypot(x - x1, y - y1)
        if d > m: m, k = d, i
    return duenn(p[:k + 1], eps)[:-1] + duenn(p[k:], eps) if m > eps else [p[0], p[-1]]
def z(v): return re.sub(r'^(-?)0\.', r'\1.', f'{v:.1f}'.removesuffix('.0')) if abs(v) >= .05 else '0'
def pfad(p, zu):
    s, vor = f'M{z(p[0][0])} {z(p[0][1])}', (round(p[0][0], 1), round(p[0][1], 1)); s += 'l' if len(p) > 1 else ''; erst = True
    for x, y in p[1:]:
        dx, dy = round(x - vor[0], 1), round(y - vor[1], 1)
        if not dx and not dy: continue
        s += ('' if erst or dx < 0 else ' ') + z(dx) + ('' if dy < 0 else ' ') + z(dy); vor = (round(vor[0] + dx, 1), round(vor[1] + dy, 1)); erst = False
    return '' if erst else s + ('z' if zu else '')
def ringe(e):
    """Linien eines Elements; Relationen: äußere Glieder zu Ringen verketten."""
    if e['type'] == 'way': return [[(g['lat'], g['lon']) for g in e.get('geometry', []) if g]]
    st = [[(g['lat'], g['lon']) for g in m.get('geometry', []) if g] for m in e.get('members', []) if m.get('type') == 'way' and m.get('role') != 'inner']
    st, fertig = [s for s in st if len(s) > 1], []
    while st:
        r = st.pop(0)
        while r[0] != r[-1]:
            for i, s in enumerate(st):
                if s[0] == r[-1]: r += s[1:]
                elif s[-1] == r[-1]: r += s[::-1][1:]
                elif s[-1] == r[0]: r = s[:-1] + r
                elif s[0] == r[0]: r = s[::-1][:-1] + r
                else: continue
                st.pop(i); break
            else: break
        fertig.append(r)
    return fertig
def schneide(p, x0, y0, x1, y1):
    """Fläche auf ein Rechteck zuschneiden (Sutherland-Hodgman)."""
    for ax, w, vz in ((0, x0, 1), (0, x1, -1), (1, y0, 1), (1, y1, -1)):
        q = []
        for a, b in zip(p[-1:] + p[:-1], p):
            ia, ib = (a[ax] - w) * vz >= 0, (b[ax] - w) * vz >= 0
            if ia != ib: t = (w - a[ax]) / (b[ax] - a[ax]); q.append(tuple(a[i] + t * (b[i] - a[i]) for i in (0, 1)))
            if ib: q.append(b)
        p = q
        if not p: return p
    return p
def linien(p, x0, y0, x1, y1):
    """Linie an den Rand schneiden, gibt Teilstücke zurück."""
    aus, akt = [], []
    for a, b in zip(p, p[1:]):
        t0, t1, dx, dy, ok = 0, 1, b[0] - a[0], b[1] - a[1], True
        for d, q in ((-dx, a[0] - x0), (dx, x1 - a[0]), (-dy, a[1] - y0), (dy, y1 - a[1])):
            if d == 0: ok &= q >= 0
            elif d < 0: t0 = max(t0, q / d)
            else: t1 = min(t1, q / d)
        if not ok or t0 > t1: continue
        c, d = (a[0] + t0 * dx, a[1] + t0 * dy), (a[0] + t1 * dx, a[1] + t1 * dy)
        if akt and math.dist(akt[-1], c) < 1e-6: akt.append(d)
        else:
            if akt: aus.append(akt)
            akt = [c, d]
    if akt: aus.append(akt)
    return aus

def teil(t):
    """Ein Kartenausschnitt: mitte, breite in Metern, hoehe in Einheiten, y0 (Lage im Plan)."""
    la0, lo0 = t['mitte']; m = t['breite'] / 100; H = t.get('hoehe', 104); Y = t.get('y0', 0)
    um = lambda la, lo: (50 + (lo - lo0) * 111320 * math.cos(math.radians(la0)) / m, Y + H / 2 - (la - la0) * 110950 / m)
    rand = (0, Y, 100, Y + H); min_haus = t.get('min_haus', .5); gold = t.get('gold', ()); aus = {k: [] for k in ('wald', 'hof', 'platz', 'wasser', 'wasser2', 'fein', 'weg', 'breit', 'bahn', 'haus', 'dach', 'steine', 'mauer', 'seil')}
    gold_punkte = [um(*g) for g in t.get('gold_bei', ())]
    ohne = t.get('ohne', ())
    rel = OSM / (t['daten'] + '.rel.json')  # Relationen mit „out geom“, weil „out geom tags“ ihre Glieder weglässt
    for e in [e for e in json.load(open(OSM / (t['daten'] + '.json')))['elements'] if e['type'] == 'way'] + (json.load(open(rel))['elements'] if rel.exists() else []):
        g = e.get('tags', {}); n = g.get('name', ''); hw = g.get('highway'); kl = None; zu = True
        if n and n in ohne: continue
        if 'fluesse' in t and g.get('waterway') == 'river' and n not in t['fluesse']: continue
        if hw and hw in t.get('ohne_strassen', ()): continue
        if g.get('historic') == 'citywalls': kl, zu = t.get('stadtmauer', 'mauer'), False
        elif g.get('building'): kl = 'dach' if n and any(x in n for x in gold) else 'haus'
        elif g.get('natural') == 'water' or g.get('waterway') in ('riverbank', 'dock'): kl = 'wasser'
        elif g.get('waterway') in ('river', 'canal', 'stream') and g.get('tunnel') is None: kl, zu = 'wasser2', False
        elif g.get('barrier') == 'city_wall' or g.get('historic') == 'citywalls': kl, zu = t.get('stadtmauer', 'mauer'), False
        elif g.get('barrier') == 'wall' and t.get('mauern', True): kl, zu = 'steine', False
        elif hw in ('trunk', 'primary', 'secondary', 'motorway'): kl, zu = 'breit', False
        elif hw in ('tertiary', 'unclassified', 'residential', 'living_street', 'pedestrian'): kl, zu = ('platz', True) if g.get('area') == 'yes' else ('weg', False)
        elif hw in ('footway', 'path', 'service', 'steps', 'track') and t.get('wege', True) and g.get('footway') not in ('crossing', 'sidewalk'): kl, zu = 'fein', False
        elif g.get('aerialway') in ('cable_car', 'gondola', 'chair_lift'): kl, zu = 'seil', False
        elif g.get('leisure') in ('park', 'garden') or g.get('landuse') in ('forest', 'grass', 'orchard') or g.get('natural') in ('wood', 'scrub'): kl = 'wald'
        elif g.get('tourism') in ('museum', 'attraction') and t.get('hoefe', True): kl = 'hof'
        if not kl or kl in t.get('weg_lassen', ()): continue
        for r in ringe(e):
            p = [um(*q) for q in r]
            if len(p) < 2: continue
            if zu:
                if p[0] == p[-1]: p = p[:-1]
                if len(p) < 3: continue
                p = schneide(p, *rand)
                f = flaeche(p) if len(p) > 2 else 0
                if f < (min_haus if kl in ('haus', 'dach') else 1.2) * (.3 if kl == 'dach' else 1): continue
                if kl == 'haus' and f > 1500:  # Stadtmauer als Gebäude erfasst: nur der Umriss
                    aus['mauer'].append(pfad(duenn(p[:len(p) // 2 + 1], .5)[:-1] + duenn(p[len(p) // 2:] + p[:1], .5)[:-1], True)); continue
                if kl == 'hof' and not 6 < f < 900: continue
                if kl == 'haus' and any(min(abs(math.dist(gp, (sum(a for a, _ in p) / len(p), sum(b for _, b in p) / len(p)))), 99) < 1.6 for gp in gold_punkte): kl2 = 'dach'
                else: kl2 = kl
                k = max(range(len(p)), key=lambda i: math.dist(p[0], p[i])); eps = .12 if kl2 in ('haus', 'dach') else .3
                p = duenn(p[:k + 1], eps)[:-1] + duenn(p[k:] + p[:1], eps)[:-1]
                if len(p) > 2: aus[kl2].append(pfad(p, True))
            else:
                for q in linien(p, *rand):
                    if kl in ('fein', 'steine') and sum(math.dist(a, b) for a, b in zip(q, q[1:])) < t.get('min_weg', 2.5): continue
                    if kl == 'mauer' and sum(math.dist(a, b) for a, b in zip(q, q[1:])) < t.get('min_mauer', 0): continue
                    aus[kl].append(pfad(duenn(q, .25), False))
    k = {'breit': 'weg', 'weg': 'fein'} if t['breite'] > 4000 else {'breit': 'weg breit', 'weg': 'weg'}
    s = f'<rect class="{t.get("grund", "land")}" x="0" y="{z(Y)}" width="100" height="{z(H)}"/>' + ''.join(f'<path class="{k.get(c, c)}" d="{"".join(v)}"/>' for c, v in aus.items() if v)
    for txt, la, lo, *kl in t.get('namen', ()):
        x, y = um(la, lo); s += f'<text x="{z(x)}" y="{z(y)}"{" class=" + chr(34) + kl[0] + chr(34) if kl else ""}>{txt}</text>'
    for c, punkte in t.get('linien', ()): s += f'<path class="{c}" d="{pfad([um(*p) for p in punkte], False)}"/>'
    s += t.get('dazu', '')
    schritt = t['massstab']; b = schritt / m; mx = t.get('massstab_x', 4); s += f'<path class="massstab" d="M{mx} {z(Y + H - 4)}v1h{z(b)}v-1"/><text x="{z(mx + b / 2)}" y="{z(Y + H - 4.6)}">{schritt if schritt < 1000 else str(schritt // 1000)} {"m" if schritt < 1000 else "km"}</text>'
    s += f'<path class="nordpfeil" d="M96 {z(Y + 2)}l1.600 3.400H94.400z"/><text x="96" y="{z(Y + 8.6)}">N</text>'
    return s, {i: um(*p) for i, p in t['punkte'].items()}, rand

def entzerren(p, H, ab=6.3):
    ur = {k: v for k, v in p.items()}; p = {k: list(v) for k, v in p.items()}; ks = list(p)
    for _ in range(400):
        ruhig = True
        for i, a in enumerate(ks):
            for b in ks[i + 1:]:
                dx, dy = p[b][0] - p[a][0], p[b][1] - p[a][1]; d = math.hypot(dx, dy)
                if d < ab:
                    ruhig = False
                    if d < .01: dx, dy, d = .7, .7, 1
                    v = (ab - d) / 2 + .02; p[a][0] -= dx / d * v; p[a][1] -= dy / d * v; p[b][0] += dx / d * v; p[b][1] += dy / d * v
        for k in ks: p[k][0] = min(96.5, max(3.5, p[k][0])); p[k][1] = min(H - 3.5, max(3.5, p[k][1]))
        if ruhig: break
    weit = {k: round(math.dist(ur[k], p[k]), 1) for k in ks if math.dist(ur[k], p[k]) > 4}
    return {k: [round(v[0], 1), round(v[1], 1)] for k, v in p.items()}, weit

def main():
    plaene, punkte, hoehen = {}, {}, {}
    for ort, teile in ORTE.items():
        s, p, H = '', {}, 0
        for t in teile:
            a, b, r = teil(t); s += a; p |= b; H = max(H, r[3])
        s += ''.join(t.get('zusatz', '') for t in teile); H = max(H, max(t.get('gesamt', 0) for t in teile))
        p |= {k: v for t in teile for k, v in t.get('fest', {}).items()}
        punkte[ort], weit = entzerren(p, H); hoehen[ort] = H; plaene[ort] = s
        print(ort, len(s) // 1000, 'KB', H, weit or '')
    punkte |= HAND_PUNKTE
    hand = (HIER / 'plaene_hand.js').read_text()
    (HIER.parent / 'js/plaene.js').write_text(hand + '\n/* Ab hier erzeugt von werkzeug/plaene_bauen.py. Kartengrundlage: © OpenStreetMap-Mitwirkende, ODbL. */\nObject.assign(RF.plaene, ' + json.dumps(plaene, ensure_ascii=False, separators=(',', ':')).replace('\\"', "'") + ');\nObject.assign(RF.planhoehe, ' + json.dumps(hoehen) + ');\n'
        + '/* Wo die Stationen auf den Plänen liegen. */\nRF.punkte = ' + json.dumps(punkte, ensure_ascii=False).replace('}, ', '},\n  ') + ';\nfor (const o in RF.punkte) for (const s of RF.orte[o]?.stationen || []) if (RF.punkte[o][s.id]) [s.x, s.y] = RF.punkte[o][s.id];\n')

if __name__ == '__main__': main()
