/* Ereignisse, Teil 4: Nachträge aus allen Epochen (Aufbau wie in Teil 1). Unten: Verbindungen von älteren Ereignissen hierher. */
{
  const E = CH.E;

  E('banzhao', 100, 0, 2, 'kun', 'Ban Zhao beendet die Geschichte der Han', '班昭', 'Bān Zhāo', [34.68, 112.6],
    'Eine Frau schreibt Chinas zweites großes Geschichtswerk zu Ende.',
    'Ihr Bruder Ban Gu arbeitet jahrzehntelang an der Geschichte der Han. Im Jahr 92 stirbt er im Gefängnis, das Werk bleibt unfertig.',
    'Kaiser He holt Ban Zhao in die Hofbibliothek nach Luoyang. Sie ergänzt die fehlenden Teile, unterrichtet die Kaiserin und berät sie später bei der Regierung.',
    'Ihr Buch „Lehren für Frauen“ verlangt Gehorsam, fordert aber auch, dass Mädchen lesen lernen. Fast 2000 Jahre lang zitiert man daraus vor allem den ersten Teil.',
    { ca: 1, w: 'Ban Zhao', bild: 'banzhao', zu: { wuzetian: 'Bildung öffnet auch später Frauen den Weg am Hof' } });

  E('nanzhao', 738, 0, 2, 'pol', 'Nanzhao, das Reich in Yunnan', '南诏', 'Nánzhào', [25.6, 100.27],
    'Im Südwesten entsteht ein eigener Staat, den die Tang nicht besiegen.',
    'Rund um den See Erhai leben sechs kleine Fürstentümer. Die Tang fördern eines davon, als Gegengewicht zu Tibet.',
    'Piluoge vereint sie 738. Doch bald streitet man sich: 751 und 754 gehen zwei Heere der Tang in Yunnan unter. Später steht Nanzhao sogar vor Chengdu.',
    'Auf Nanzhao folgt das buddhistische Reich Dali. Erst die Mongolen erobern es 1253. Seitdem gehört Yunnan zu China, mit über zwanzig Völkern.',
    { w: 'Nanzhao', zu: { anlushan: 'Die Niederlagen schwächen die Tang kurz vor dem Aufstand', kublai: 'Kublai selbst erobert 1253 den Nachfolger Dali' } });

  E('liqingzhao', 1129, 0, 2, 'kun', 'Li Qingzhao auf der Flucht', '李清照', 'Lǐ Qīngzhào', [32.06, 118.8],
    'Chinas berühmteste Dichterin verliert Heimat, Mann und Sammlung.',
    'Sie und ihr Mann Zhao Mingcheng sammeln Bücher, Bronzen und Inschriften. Dann erobern die Jurchen den Norden.',
    'Mit fünfzehn Wagen voller Bücher fliehen sie nach Süden. 1129 stirbt ihr Mann, die Sammlung geht verloren. Sie heiratet noch einmal, lässt sich nach wenigen Monaten scheiden und kommt dafür kurz ins Gefängnis.',
    'Ihre Lieder erzählen in einfachen Worten von Wein, Herbst und Einsamkeit. Nur rund fünfzig sind sicher erhalten. Jedes Schulkind kennt einige davon.',
    { w: 'Li Qingzhao', bild: 'liqingzhao' });

  E('beben1556', 1556, 0, 2, 'all', 'Das tödlichste Erdbeben der Geschichte', '华县地震', 'Huàxiàn dìzhèn', [34.5, 109.76],
    'In einer Winternacht stürzen östlich von Xi’an die Lösshöhlen ein.',
    'Am Wei-Fluss wohnen viele Menschen in Höhlen, die sie in weichen Lössboden gegraben haben. Sie sind im Winter warm, halten aber keinem Beben stand.',
    'Am 23. Januar 1556 bebt die Erde bis nach Xi’an. Die Kleine Wildganspagode verliert ihre Spitze, im Stelenwald zerbrechen Steine.',
    'Alte Berichte zählen 830.000 Tote. Neuere Rechnungen gehen von etwa 100.000 Toten durch das Beben selbst aus; die übrigen starben an Hunger und Seuchen oder waren geflohen.',
    { w: 'Erdbeben in Shaanxi 1556', zu: { beben2008: 'Wieder wird das Bergland im Westen getroffen' } });

  E('weisserlotos', 1796, 1804, 2, 'pol', 'Der Aufstand des Weißen Lotos', '白莲教起义', 'Báiliánjiào qǐyì', [32.0, 109.0],
    'Arme Bergbauern halten die Heere der Qing acht Jahre lang hin.',
    'In den Bergen zwischen Sichuan, Hubei und Shaanxi leben viele Zugewanderte ohne eigenes Land. Beamte pressen sie aus, buddhistische Sekten versprechen eine bessere Zeit.',
    'Kleine Gruppen schlagen zu und verschwinden. Generäle der Qing melden Siege und stecken Geld ein. Erst als Dörfer befestigt werden und eigene Milizen kämpfen, endet der Aufstand.',
    'Der Krieg kostet über 100 Millionen Tael Silber und leert die Staatskasse. Alle sehen, dass die Heere der Mandschu nicht mehr viel taugen.',
    { w: 'Weißer Lotus', zu: { opium1: 'Die Briten treffen auf einen geschwächten Staat', taiping: 'Auch hier retten Milizen die Dynastie' } });

  E('rishengchang', 1823, 0, 2, 'han', 'Die erste Wechselbank', '日升昌', 'Rìshēngchāng', [37.2, 112.18],
    'Ein Papier aus Pingyao ersetzt den gefährlichen Silbertransport.',
    'Händler aus Shanxi verkaufen Farben, Tee und Salz im ganzen Reich. Kisten voller Silber locken Räuber an.',
    'Ein Farbenhändler in Pingyao hat eine Idee: Wer in einer Stadt einzahlt, bekommt einen Wechsel und hebt das Geld in einer anderen ab. Geheime Zeichen schützen vor Fälschung.',
    'Bald gehen auch Steuergelder diesen Weg. Banken nach westlichem Vorbild verdrängen die Häuser aus Shanxi; 1932 schließt Rishengchang. Heute ist es ein Museum.',
    { ca: 1, w: 'Rishengchang', zu: { shanghai30: 'Moderne Banken ziehen nach Shanghai' } });

  E('hui1862', 1862, 1877, 2, 'pol', 'Die Aufstände der Hui', '陕甘回变', 'Shǎn-Gān Huíbiàn', [35.5, 106.5],
    'Muslime und Han töten einander im Nordwesten, ganze Landstriche werden leer.',
    'In Shaanxi und Gansu leben chinesische Muslime, die Hui, seit Jahrhunderten neben den Han. Streit und Misstrauen wachsen. Als die Taiping näher rücken, bewaffnen sich beide Seiten.',
    'Aus Schlägereien werden Massaker. General Zuo Zongtang erobert Stadt um Stadt zurück und danach Xinjiang, wo Yakub Beg einen eigenen Staat gegründet hat.',
    'Mit Hunger und Seuchen sterben wohl Millionen, genaue Zahlen gibt es nicht. Überlebende Hui werden aus den meisten Orten Shaanxis vertrieben. In Xi’an dürfen sie innerhalb der Mauern bleiben, darum gibt es das muslimische Viertel noch.',
    { w: 'Dunganenaufstände', peking: 'Lange galt der Aufstand in China als gerechter Bauernkampf. Heute spricht man in der Öffentlichkeit kaum über ihn, weil er das Bild vom friedlichen Miteinander der Völker stört.', zu: { xinjiang2017: 'Xinjiang wird 1884 Provinz, die Spannungen bleiben' } });

  E('qiujin', 1907, 0, 2, 'pol', 'Qiu Jin, Dichterin mit Schwert', '秋瑾', 'Qiū Jǐn', [30.0, 120.58],
    'Eine Frau verlässt ihre Ehe und stirbt für die Revolution.',
    'Als Kind werden ihr die Füße gebunden, als junge Frau wird sie verheiratet. 1904 lässt sie Mann und zwei Kinder zurück und geht zum Studium nach Japan.',
    'Sie trägt Männerkleidung, lernt fechten und gründet eine Zeitschrift für Frauen, in einfacher Sprache. In Shaoxing leitet sie eine Schule, die heimlich Kämpfer ausbildet. Der Plan fliegt auf. Am 15. Juli 1907 wird sie mit 31 Jahren enthauptet.',
    'Vier Jahre später stürzt die Dynastie. Qiu Jin wird zum Vorbild, für die Republik wie für die Volksrepublik. Ihr Grab liegt am Westsee in Hangzhou.',
    { w: 'Qiu Jin', bild: 'qiujin', zu: { wuchang: 'Ihr Tod empört viele', viermai: 'Frauen gehen auf die Straße' } });

  E('deich1938', 1938, 0, 2, 'pol', 'Der Fluss als Waffe', '花园口决堤', 'Huāyuánkǒu juédī', [34.91, 113.68],
    'Chinas Armee öffnet den Deich des Gelben Flusses, um Japan aufzuhalten.',
    'Japanische Truppen stehen kurz vor dem Bahnknoten Zhengzhou. Chiang Kai-shek hat kaum noch Mittel, sie zu stoppen.',
    'Im Juni 1938 graben und sprengen Soldaten bei Huayuankou eine Lücke in den Deich. Das Wasser überflutet Teile von drei Provinzen. Gewarnt wird fast niemand; die Regierung macht japanische Bomben verantwortlich.',
    'Der Vormarsch stockt für einige Monate. Hunderttausende Menschen sterben durch Flut, Hunger und Seuchen, Millionen fliehen. Wie viele es waren, ist unsicher. Erst 1947 fließt der Fluss wieder in seinem alten Bett.',
    { w: 'Überflutung des Gelben Flusses 1938', bild: 'deich1938', zu: { buergerkrieg: 'Viele Bauern verlieren das Vertrauen in Chiang' } });

  E('kurzzeichen', 1956, 0, 2, 'all', 'Weniger Striche, mehr Leser', '简化字', 'jiǎnhuàzì', [39.91, 116.38],
    'Die Volksrepublik vereinfacht die Schrift und führt Pinyin ein.',
    '1949 können etwa vier von fünf Menschen nicht lesen. Manche Reformer wollen die Schriftzeichen ganz abschaffen.',
    '1956 erscheint die erste Liste der Kurzzeichen: Aus 馬 (Pferd) wird 马, aus 龍 (Drache) wird 龙. Viele davon benutzte man in Briefen schon seit Jahrhunderten. 1958 folgt Pinyin, die Umschrift mit lateinischen Buchstaben.',
    'Heute können fast alle lesen; vor allem die Schulpflicht hat das bewirkt. Auf dem Handy tippt man Pinyin und wählt das Zeichen aus. Taiwan, Hongkong und Macau schreiben weiter mit den alten Zeichen.',
    { w: 'Kurzzeichen' });

  E('hukou', 1958, 0, 2, 'all', 'Hukou: Stadt oder Land?', '户口', 'hùkǒu', [39.92, 116.42],
    'Ein Eintrag im Meldebuch entscheidet, wo man leben darf.',
    'Der Staat will schnell Industrie aufbauen. Dafür sollen die Bauern auf dem Land bleiben und billiges Getreide liefern.',
    'Seit Januar 1958 ist jeder Mensch als Städter oder Bauer eingetragen, meist nach der Mutter. Wer in die Stadt ziehen will, braucht eine Genehmigung. Nur Städter bekommen Lebensmittelkarten.',
    'Während der großen Hungersnot trifft das vor allem die Dörfer. Seit den achtziger Jahren ziehen Hunderte Millionen als Wanderarbeiter in die Städte. Ohne dortigen Hukou haben sie es bei Schule, Rente und Krankenkasse bis heute schwerer; kleinere Städte haben die Regeln gelockert.',
    { w: 'Hukou', zu: { sprung: 'Die Bauern können dem Hunger nicht entfliehen', reform: 'Wanderarbeiter bauen die neuen Städte' } });

  E('tuyouyou', 1972, 0, 2, 'erf', 'Tu Youyou und das Mittel gegen Malaria', '屠呦呦', 'Tú Yōuyōu', [39.94, 116.42],
    'Ein altes Rezept bringt eine Forscherin auf die richtige Spur.',
    'Im Vietnamkrieg sterben viele Soldaten an Malaria. Nordvietnam bittet Peking um Hilfe. Mitten in der Kulturrevolution startet 1967 das geheime Projekt 523.',
    'Tu Youyou prüft mit ihrer Gruppe Hunderte Pflanzen. Bei Ge Hong, einem Gelehrten des 4. Jahrhunderts, liest sie, man solle Beifuß in kaltem Wasser ausdrücken, nicht kochen. Mit einem schonenden Auszug gelingt es. 1972 testet sie ihn zuerst an sich selbst.',
    'Artemisinin hat Millionen Leben gerettet. 2015 bekommt sie den Nobelpreis für Medizin, als erste Forscherin aus der Volksrepublik. Einen Doktortitel hat sie nicht.',
    { w: 'Tu Youyou' });

  E('beben2008', 2008, 0, 2, 'all', 'Das Erdbeben von Sichuan', '汶川地震', 'Wènchuān dìzhèn', [31.0, 103.4],
    'Nicht einmal zwei Minuten verwüsten das Bergland bei Chengdu.',
    'Westlich von Chengdu schiebt sich das Hochland von Tibet gegen das Becken von Sichuan.',
    'Am 12. Mai um 14:28 Uhr bebt die Erde. Etwa 69.000 Menschen sterben, 18.000 bleiben vermisst. Viele Schulen stürzen ein, während Gebäude daneben stehen bleiben. Auch in Dujiangyan fallen Häuser und Tempel.',
    'Eine Welle der Hilfe geht durchs Land, Freiwillige kommen von überall. Eltern fragen nach dem schlechten Beton der Schulen. Wer dazu Listen anlegt, bekommt Ärger; der Bürgerrechtler Tan Zuoren kommt für fünf Jahre ins Gefängnis, offiziell wegen anderer Texte.',
    { w: 'Erdbeben in Sichuan 2008', peking: 'Die Behörden erklärten, die Stärke des Bebens sei der Hauptgrund für die eingestürzten Schulen gewesen. Eltern und unabhängige Fachleute sahen Pfusch am Bau.' });

  for (const [von, nach, warum] of [
    ['simaqian', 'banzhao', 'Sein Werk ist das Vorbild'], ['jingkang', 'liqingzhao', 'Der Hof und die Gebildeten fliehen'], ['papiergeld', 'rishengchang', 'Wieder ersetzt Papier das schwere Metall'],
    ['bevoelkerung', 'weisserlotos', 'Zu viele Menschen, zu wenig Land'], ['taiping', 'hui1862', 'Der Bürgerkrieg greift auf den Nordwesten über'], ['xinjiang1759', 'hui1862', 'Zuo Zongtang erobert Xinjiang zurück'],
    ['fuesse', 'qiujin', 'Sie kämpft gegen den Brauch'], ['krieg37', 'deich1938', 'Verzweiflung im zweiten Kriegsjahr'], ['viermai', 'kurzzeichen', 'Schreiben soll für alle sein'],
    ['gruendung', 'kurzzeichen', 'Der neue Staat will alle lesen lehren'], ['gruendung', 'hukou', 'Der Plan braucht feste Wohnorte'], ['hukou', 'einkind', 'Der Staat zählt und lenkt seine Menschen'], ['tanggr', 'nanzhao', 'Die Tang suchen Verbündete gegen Tibet']
  ]) CH.ereignisse.find((e) => e.id === von).zu[nach] = warum;
}
