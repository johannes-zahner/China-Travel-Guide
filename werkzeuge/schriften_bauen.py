"""Baut die Schriften der App (samt reise/): Fredoka für Überschriften, Nunito für Text und Bedienung, Noto Serif SC für Schriftzeichen.
Aufruf: python3 werkzeuge/schriften_bauen.py <Ordner mit Fredoka.ttf Nunito.ttf NunitoI.ttf N.ttf>   (braucht fonttools, brotli)
Quellen: github.com/google/fonts, ofl/fredoka, ofl/nunito, ofl/notoserifsc. Eine fehlende Datei wird übersprungen, die alte Fassung bleibt.
Fredoka und Nunito fehlen einige Pinyin-Töne (ǐ ǒ ǚ …). mische() setzt sie aus Grundbuchstabe und Akzent derselben Schrift zusammen.
Nach neuen chinesischen Begriffen erneut ausführen, danach sw_bauen.py."""
import os, re, sys, unicodedata
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.varLib.instancer import instantiateVariableFont

src, root = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
LATEIN = [(0x20, 0x7E), (0xA0, 0x17F), (0x1CD, 0x1DC), (0x2C9, 0x2CB), (0x300, 0x30C), (0x1E00, 0x1EFF), (0x2010, 0x2026), (0x2030, 0x203A), (0x20AC, 0x20AC), (0x2190, 0x2193), (0x2212, 0x2212)]
LUFT = 45                                                            # Mindestabstand zwischen Buchstabe und Akzent
TOENE = 'ĀāĒēĚěĪīŌōŪūǍǎǏǐǑǒǓǔǕǖǗǘǙǚǛǜřę'


def anker(font, basis, akzent):
    """Verschiebung des Akzents laut Ankerpunkten (GPOS mark), sonst None."""
    g = font['GPOS'].table
    nrn = {i for r in g.FeatureList.FeatureRecord if r.FeatureTag in ('mark', 'mkmk') for i in r.Feature.LookupListIndex}
    for i in sorted(nrn):
        for t in g.LookupList.Lookup[i].SubTable:
            t = getattr(t, 'ExtSubTable', t)
            if t.LookupType != 4 or akzent not in t.MarkCoverage.glyphs or basis not in t.BaseCoverage.glyphs: continue
            m = t.MarkArray.MarkRecord[t.MarkCoverage.glyphs.index(akzent)]
            b = t.BaseArray.BaseRecord[t.BaseCoverage.glyphs.index(basis)].BaseAnchor[m.Class]
            if b: return b.XCoordinate - m.MarkAnchor.XCoordinate, b.YCoordinate - m.MarkAnchor.YCoordinate


def lage(font, basis, akzent):
    gl = font['glyf']; b, m = gl[basis], gl[akzent]
    x, y = anker(font, basis, akzent) or (round((b.xMin + b.xMax - m.xMin - m.xMax) / 2), 0)
    return x, max(y, round(b.yMax + LUFT - m.yMin)) if m.yMin > 0 else y   # Fredoka setzt Akzente so tief, dass sie ankleben


def mische(font, enden):
    """Fehlende Tonbuchstaben ergänzen. enden: feste Schnitte an den Enden der Gewichtsachse (einer, wenn es keine Achse gibt)."""
    cmap, neu = font.getBestCmap(), []
    for z in TOENE:
        if ord(z) in cmap: continue
        grund, ton = unicodedata.normalize('NFD', z)[:-1], unicodedata.normalize('NFD', z)[-1]
        grund = unicodedata.normalize('NFC', grund)
        basis, akzent = cmap.get(0x131 if grund == 'i' else ord(grund)), cmap.get(ord(ton))
        if not basis or not akzent: print('  nicht möglich:', z); continue
        wo = [lage(f, basis, akzent) for f in enden]
        g = Glyph(); g.numberOfContours = -1; g.components = []
        for n, (x, y) in ((basis, (0, 0)), (akzent, wo[0])):
            k = GlyphComponent(); k.glyphName, k.x, k.y, k.flags = n, x, y, 0x4; g.components.append(k)
        g.components[0].flags |= 0x200                                # Laufweite des Grundbuchstabens
        name = 'uni%04X' % ord(z)
        font.setGlyphOrder(font.getGlyphOrder() + [name]) if name not in font.getGlyphOrder() else None
        font['glyf'][name] = g; g.recalcBounds(font['glyf'])
        font['hmtx'][name] = (font['hmtx'][basis][0], getattr(g, 'xMin', 0))
        for t in font['cmap'].tables:
            if t.isUnicode(): t.cmap[ord(z)] = name
        if 'gvar' in font:
            breit = enden[1]['hmtx'][basis][0] - enden[0]['hmtx'][basis][0]
            d = [(0, 0), (wo[1][0] - wo[0][0], wo[1][1] - wo[0][1]), (0, 0), (breit, 0), (0, 0), (0, 0)]
            font['gvar'].variations[name] = [TupleVariation({'wght': (0, 1, 1)}, d)]
        neu.append(z)
    if 'gvar' in font: v = font['gvar'].variations; font['gvar'].variations = {n: v[n] if n in v else [] for n in font.getGlyphOrder()}
    if 'HVAR' in font and neu: del font['HVAR']                       # Breiten kommen dann aus gvar
    print('  ergänzt:', ' '.join(neu))


def lade(datei): return TTFont(os.path.join(src, datei))


def schreibe(font, aus, zeichen):
    o = subset.Options(); o.layout_features = ['*']; o.flavor = 'woff2'
    s = subset.Subsetter(o); s.populate(unicodes=zeichen); s.subset(font)
    ziel = os.path.join(root, 'fonts', aus); subset.save_font(font, ziel, o); print(aus, os.path.getsize(ziel))


latein = [c for a, b in LATEIN for c in range(a, b + 1)]
da = lambda f: os.path.exists(os.path.join(src, f)) or print('fehlt, übersprungen:', f)
if da('Fredoka.ttf'):
    f = instantiateVariableFont(lade('Fredoka.ttf'), {'wght': 600, 'wdth': 100}); mische(f, [f]); schreibe(f, 'fredoka.woff2', latein)
if da('Nunito.ttf'):
    enden = [instantiateVariableFont(lade('Nunito.ttf'), {'wght': w}) for w in (400, 700)]
    f = instantiateVariableFont(lade('Nunito.ttf'), {'wght': (400, 400, 700)}); mische(f, enden); schreibe(f, 'nunito.woff2', latein)
if da('NunitoI.ttf'):
    f = instantiateVariableFont(lade('NunitoI.ttf'), {'wght': 400}); mische(f, [f]); schreibe(f, 'nunito-kursiv.woff2', latein)
if da('N.ttf'):
    txt = ''
    for d, _, fs in os.walk(root):
        if '.git' in d: continue
        for n in fs:
            if n.endswith(('.js', '.html', '.json')): txt += open(os.path.join(d, n), encoding='utf8', errors='ignore').read()
    han = set(re.findall(r'[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]', txt)) | {'·'}
    print(len(han), 'Schriftzeichen'); schreibe(lade('N.ttf'), 'zeichen.woff2', [ord(c) for c in han])
