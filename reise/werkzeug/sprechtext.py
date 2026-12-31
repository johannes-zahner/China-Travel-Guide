"""Macht aus Lesetext Sprechtext: Zahlen ausschreiben, Namens-Markierungen auflösen."""
import json, re, subprocess, pathlib
WURZEL = pathlib.Path(__file__).resolve().parent.parent

def inhalte(wurzel=WURZEL):
    """Alle Stationen aus js/inhalt/*.js als [(id, [Absätze])], gelesen mit node."""
    js = """const fs=require('fs'),d=process.argv[1];const RF={r:[],stadt(s){(s.stationen||[]).forEach(x=>this.r.push([x.id,x.t]))},ort(o){o.stationen.forEach(x=>this.r.push([x.id,x.t]))},mehr(id,reihe,neue){neue.forEach(x=>this.r.push([x.id,x.t]))}};
    for(const f of fs.readdirSync(d).sort())if(!['ton.js','bilder.js'].includes(f))new Function('RF',fs.readFileSync(d+'/'+f,'utf8'))(RF);console.log(JSON.stringify(RF.r))"""
    return json.loads(subprocess.check_output(['node', '-e', js, str(wurzel / 'js/inhalt')]))

E = ['null','ein','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn']
Z = ['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig']
def zahl(n, ende=True):
    if n < 20: return 'eins' if n == 1 and ende else E[n]
    if n < 100: return (E[n % 10] + 'und' if n % 10 else '') + Z[n // 10]
    if n < 1000: return E[n // 100] + 'hundert' + (zahl(n % 100) if n % 100 else '')
    return zahl(n // 1000, False) + 'tausend' + (zahl(n % 1000) if n % 1000 else '')
def jahr(n): return zahl(n // 100) + 'hundert' + (zahl(n % 100) if n % 100 else '') if 1100 <= n < 2000 else zahl(n)
def ordnung(n):
    s = {1:'erst',3:'dritt',7:'siebt',8:'acht'}.get(n) or zahl(n) + ('t' if n < 20 else 'st')
    return s + 'en'
MONATE = 'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember'

def glatt(t):
    t = re.sub(r'\{([^|]+)\|[^}]+\}', r'\1', t)
    t = re.sub(r'\bv\. Chr\.', 'vor Christus', t).replace('n. Chr.', 'nach Christus').replace('z. B.', 'zum Beispiel')
    t = re.sub(r'\b(\d{1,2})\. (?=(%s|Jahrhundert))' % MONATE, lambda m: ordnung(int(m[1])) + ' ', t)
    t = re.sub(r'\b(\d{1,3})\.(\d{3})\b', lambda m: zahl(int(m[1] + m[2])), t)
    t = re.sub(r'\b(\d{4})\b', lambda m: jahr(int(m[1])), t)
    t = re.sub(r'\b(\d+)\b', lambda m: zahl(int(m[1])), t)
    return t.replace('„', '').replace('“', '').replace('U-Bahn-Linie', 'U-Bahn Linie')
