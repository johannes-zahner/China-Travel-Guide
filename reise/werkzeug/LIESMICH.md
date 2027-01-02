# Reiseführer: So entsteht er

Vereinbart mit dem Nutzer: Stimme Serena, Stationen etwa anderthalb bis zwei Minuten.

- Texte: `js/inhalt/`. Pro Ort eine Datei, dazu `orte.js` mit den Städten. Neue Dateien in `index.html` und in `sw.js` (GERUEST) eintragen.
- Namen zum Antippen im Text: `{Taihedian|太和殿|Tàihédiàn}`.
- Ton: `python werkzeug/ton.py`. Spricht nur geänderte Texte neu und schreibt `js/inhalt/ton.js`. Mit `ALT=<Ordner der vorigen Fassung von reise/>` davor übernimmt es unveränderte Absätze aus den alten Aufnahmen.
- Stimme: „Serena“ aus Qwen3-TTS (Apache 2.0), läuft lokal auf dem Mac. Einrichtung steht oben in `ton.py`. Whisper prüft jeden Absatz.
- Schriftzeichen: `../fonts/zeichen.woff2` enthält nur verwendete Zeichen. Nach neuen Texten `../werkzeuge/schriften_bauen.py` ausführen.
- Weitere Stationen eines Ortes: `js/inhalt/mehr-*.js` mit `RF.mehr(Ort, [Reihenfolge aller Stationen], [neue Stationen])`.
- Lagepläne: `js/plaene.js`, gebaut mit `werkzeug/plaene_bauen.py` aus OpenStreetMap-Daten. Ausschnitte und Punkte stehen in `plaene_orte.py`, die gezeichneten Pläne in `plaene_hand.js`. Die Rohdaten liegen nicht im Repo und müssen über Overpass neu geladen werden.
- Stadtkarten: `js/stadtkarten.js`, gebaut mit `werkzeug/stadtkarten_bauen.py`, ebenfalls aus OpenStreetMap. Neuer Ort in `orte.js`: dort Koordinate (WGS 84) und Kurznamen ergänzen. Seen, die als Relation erfasst sind, brauchen zusätzlich `<daten>.rel.json` mit „out geom“.
- Bilder: Wikimedia Commons. Auswahl in `werkzeug/bildliste.txt`, laden mit `werkzeug/bilder.py` (langsam, sonst sperrt der Server), Nachweise in `js/inhalt/bilder.js`.
- Hilfeseite „Wenn etwas schiefgeht“: `RF.hilfe` in `js/inhalt/unterwegs.js`. Nummern vor der Reise noch einmal prüfen.
- Speisekarten und Tee: `RF.speisen` und `RF.tee` in `js/inhalt/unterwegs.js`. Das letzte Feld ist das Bild (`es-…`), leer heißt: kein passendes freies Bild gefunden.
- Nach dem Laden einer Stadt liegen Bilder und Ton im Cache `reise-medien`. Wird eine Tondatei später ersetzt, muss dieser Name in `sw.js` und `app.js` hochgezählt werden.
