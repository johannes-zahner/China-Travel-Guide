"""Erzeugt js/geo.js aus Natural Earth (gemeinfrei, naturalearthdata.com).
Aufruf: python3 werkzeuge/karte_bauen.py <Ordner mit ne_50m_*.json>   (braucht shapely)"""
import json, os, sys
from shapely.geometry import shape, box
from shapely.ops import unary_union, linemerge

src = sys.argv[1]
B = box(35, -5, 175, 72)
rd = lambda f: json.load(open(os.path.join(src, f + '.json')))['features']

def enc(coords, p=100):
    o, lx, ly = [], 0, 0
    for x, y in coords:
        a, b = round(x * p), round(y * p)
        if o and a == lx and b == ly: continue
        o += [a - lx, b - ly]; lx, ly = a, b
    return o

def polys(g): return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon']
def lines(g): return [l for l in getattr(g, 'geoms', [g]) if l.geom_type == 'LineString']

land = unary_union([shape(f['geometry']).buffer(0).intersection(B) for f in rd('ne_50m_land')]).simplify(.03)
L = []
for p in polys(land):
    if p.area < (.015 if box(95, 10, 135, 45).intersects(p) else .3): continue
    L.append(enc(p.exterior.coords)); L += [enc(i.coords) for i in p.interiors]

R = {1: {'Tuotuo', 'Tongtian', 'Jinsha', 'Chang Jiang', 'Yangtze', 'Huang'},
     2: {'Amur', 'Heilong Jiang', 'Argun’', 'Xi', 'Xun', 'Hongshui', 'Nanpan', 'Han', 'Tarim', 'Yarkant', 'Liao', 'Xiliao', 'Songhua', 'Min', 'Gan', 'Mekong', 'Lancang', 'Yarlung', 'Maquan', 'Brahmaputra', 'Dihang', 'Selenge (Selenga)'}}
flow = {1: [], 2: []}
for f in rd('ne_50m_rivers_lake_centerlines'):
    n = f['properties'].get('name')
    for k in R:
        if n in R[k]:
            g = shape(f['geometry']).intersection(B)
            if not g.is_empty: flow[k] += lines(g)
rivers = {k: [enc(l.simplify(.03).coords) for l in lines(linemerge(v))] for k, v in flow.items()}

lakes = []
for f in rd('ne_50m_lakes'):
    g = shape(f['geometry']).buffer(0)
    if g.intersects(B) and g.area > .15 and 'Reservoir' not in (f['properties'].get('name') or ''):
        lakes += [enc(p.exterior.coords) for p in polys(g.simplify(.02))]

cn = [f for f in rd('ne_50m_admin_0_countries') if f['properties'].get('ADM0_A3') == 'CHN'][0]
main = max(polys(shape(cn['geometry'])), key=lambda p: p.area).simplify(.08)
out = {'land': L, 'fluss': [rivers[1], rivers[2]], 'see': lakes, 'heute': enc(main.exterior.coords)}
dst = os.path.join(os.path.dirname(__file__), '..', 'js', 'geo.js')
open(dst, 'w').write('/* Erzeugt von werkzeuge/karte_bauen.py aus Natural Earth (gemeinfrei). Hundertstel Grad, Differenzen. */\nCH.geo = '
                     + json.dumps(out, separators=(',', ':')) + ';\n')
print(len(L), 'Landringe', {k: len(v) for k, v in rivers.items()}, len(lakes), 'Seen', len(out['heute']) // 2, 'Grenzpunkte', os.path.getsize(dst), 'Byte')
