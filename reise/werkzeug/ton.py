"""Erzeugt audio/<station>.mp3 und js/inhalt/ton.js (Dauer, Größe, Beginn jedes Absatzes).
   Aufruf: python werkzeug/ton.py [Station …]   Nur geänderte Texte werden neu gesprochen.
   ALT=<Ordner einer früheren Fassung von reise/> davor: unveränderte Absätze kommen aus deren Aufnahmen, das geht viel schneller.
   Braucht einen Mac mit Apple-Chip, Python 3.12 und: pip install mlx-audio lameenc soundfile
   Stimme: Serena aus Qwen3-TTS (Apache 2.0). Whisper hört jeden Absatz gegen; bei Abweichungen wird neu gesprochen."""
import difflib, hashlib, json, os, pathlib, re, sys, tempfile, warnings
warnings.filterwarnings('ignore')
import numpy as np, lameenc, soundfile as sf, mlx.core as mx
from mlx_audio.tts.utils import load_model as lade_stimme
from mlx_audio.stt.utils import load_model as lade_ohr
from sprechtext import WURZEL, inhalte, glatt
STIMME, OHR, SPRECHER = 'mlx-community/Qwen3-TTS-12Hz-1.7B-CustomVoice-8bit', 'mlx-community/whisper-large-v3-turbo-4bit', 'serena'
ART = 'Ruhiger, warmer Erzähler eines Museums-Audioguides, deutliches Hochdeutsch, gemächliches Tempo.'
PAUSE, VERSUCHE, GUT = .8, 4, .95

def mp3(a, rate, ziel):
    laut = np.abs(a) > .01
    a = a * min(.94 / max(np.abs(a).max(), 1e-6), .1 / max(np.sqrt(np.mean(a[laut] ** 2)), 1e-6))
    e = lameenc.Encoder(); e.set_bit_rate(48); e.set_in_sample_rate(rate); e.set_channels(1); e.set_quality(2); e.silence()
    ziel.write_bytes(e.encode((a * 32767).astype(np.int16).tobytes()) + e.flush())

def rand_weg(a, r):
    """Stille am Anfang und Ende auf 0,08 s kürzen."""
    i = np.flatnonzero(np.abs(a) > .012); k = int(.08 * r)
    return a[max(0, i[0] - k):i[-1] + k] if len(i) else a

ZAHLWORT = r'hundert|tausend|zig$|zehn$|^(zwei|drei|vier|fünf|sechs|sieben|acht|neun|elf|zwölf)$'
def namen(alle): return {w.lower() for _, t in alle for p in t for n in re.findall(r'\{([^|]+)\|', p) for w in re.findall(r'\w+', n)}
def woerter(t): return re.findall(r'\w+', re.sub(r'\bein(?=hundert|tausend)', '', glatt(t).lower().replace('ß', 'ss')))
def vergleich(soll, ist, egal):
    """Ähnlichkeit 0–1 und Abweichungen. Chinesische Namen kann das Ohr nicht zuverlässig schreiben, sie zählen nicht."""
    a, b, diff, fehler = woerter(soll), woerter(ist), [], 0
    for g, i, j, x, y in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if g == 'equal' or ''.join(a[i:j]) == ''.join(b[x:y]): continue
        diff.append(f"{' '.join(a[i:j])} → {' '.join(b[x:y])}")
        if any(re.search(ZAHLWORT, w) for w in a[i:j]) and ''.join(a[i:j]) != ''.join(b[x:y]).replace('eine', 'ein'): fehler += 3  # falsch gesprochene Zahlen sind schlimmer als verschluckte Silben
        if not any(w in egal or w.rstrip('s') in egal for w in a[i:j]) or y - x > j - i + 3: fehler += max(j - i, y - x)
    return 1 - fehler / max(len(a), 1), diff

def frueher(ordner):
    """Absätze aus früheren Aufnahmen: {Station: {Sprechtext: Tonspur}}"""
    o = pathlib.Path(ordner); ton = json.loads((o / 'js/inhalt/ton.js').read_text().split('=', 1)[1].rstrip(' ;\n')); texte = dict(inhalte(o))
    def hol(k):
        if k not in ton or not (o / f'audio/{k}.mp3').exists(): return {}
        a, r = sf.read(o / f'audio/{k}.mp3', dtype='float32'); m = ton[k]['m'] + [ton[k]['d'] + PAUSE - .5]
        return {glatt(t): rand_weg(a[int(max(0, m[i] - .1) * r):int((m[i + 1] - .35) * r)], r) for i, t in enumerate(texte[k])}
    return hol

if __name__ == '__main__':
    hol = frueher(os.environ['ALT']) if os.environ.get('ALT') else lambda k: {}
    datei = WURZEL / 'js/inhalt/ton.js'; alt = json.loads(datei.read_text().split('=', 1)[1].rstrip(' ;\n')) if datei.exists() else {}
    alle = inhalte(); neu = {k: alt[k] for k, _ in alle if k in alt}; egal = namen(alle); offen = []
    for k, t in alle:
        h = hashlib.sha1(json.dumps([[glatt(p) for p in t], SPRECHER, ART, PAUSE]).encode()).hexdigest()[:10]
        if (sys.argv[1:] and k not in sys.argv[1:]) or (alt.get(k, {}).get('h') == h and (WURZEL / 'audio' / f'{k}.mp3').exists()): continue
        offen.append((k, t, h))
    if offen: stimme, ohr = lade_stimme(STIMME), lade_ohr(OHR)
    for k, absaetze, h in offen:
        teile, marken, n, da = [], [], 0, hol(k)
        for i, t in enumerate(absaetze):
            best = (-1, None, [])
            for v in range(VERSUCHE if glatt(t) not in da else 0):
                mx.random.seed(1000 * v + i)
                aus = list(stimme.generate(text=glatt(t), voice=SPRECHER, lang_code='german', instruct=ART, verbose=False)); r = aus[0].sample_rate
                a = rand_weg(np.concatenate([np.array(x.audio, np.float32) for x in aus]), r)
                with tempfile.NamedTemporaryFile(suffix='.wav') as f: sf.write(f.name, a, r); ist = ohr.generate(f.name, language='de', verbose=False).text
                g, d = vergleich(t, ist, egal)
                if g > best[0]: best = (g, a, d)
                if g >= GUT: break
            if glatt(t) in da: a, r = da[glatt(t)], 24000
            else: g, a, d = best; print(f'  {k} {i + 1}: {g:.2f}, Versuch {v + 1}', ' | '.join(d), flush=True)
            vor = int((PAUSE if teile else .25) * r); teile += [np.zeros(vor, np.float32), a]; n += vor; marken.append(round(n / r, 2)); n += len(a)
        teile.append(np.zeros(int(.6 * r), np.float32)); n += int(.6 * r)
        ziel = WURZEL / 'audio' / f'{k}.mp3'; mp3(np.concatenate(teile), r, ziel)
        neu[k] = {'d': round(n / r, 1), 'b': ziel.stat().st_size, 'm': marken, 'h': h}
        if k in alt: neu[k]['v'] = alt[k].get('v', 1) + 1  # neue Fassung: App hängt ?v=… an, damit niemand die alte aus dem Speicher hört
        datei.write_text('/* Erzeugt von werkzeug/ton.py: d: Dauer, b: Bytes, m: Beginn der Absätze, h: Prüfsumme, v: Fassung. */\nRF.ton = ' + json.dumps(neu, ensure_ascii=False) + ';\n')
        print(k, neu[k]['d'], 's', flush=True)
    print('gesamt', round(sum(v['d'] for v in neu.values()) / 60, 1), 'Minuten')
