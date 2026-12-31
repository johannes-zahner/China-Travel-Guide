/* Rote Fäden (geführte Wege durch die Geschichte), Orte zum Besuchen, Europa zum Vergleich. */

/* Schritt = [Ereignis-id, Satz, der diesen Schritt mit dem vorigen verbindet] */
CH.faeden = [
  { id: 'zehn', n: 'China in zehn Schritten', farbe: '#243b6b',
    t: 'Dreitausend Jahre in einer Viertelstunde. Der beste Anfang, wenn du noch gar nichts weißt.',
    s: [
      ['orakel', 'Hier beginnt die Geschichte, die man lesen kann: Fragen an die Ahnen, in Knochen geritzt.'],
      ['mandat', 'Die Zhou erklären, warum Könige stürzen dürfen. Diese Idee gilt 3000 Jahre.'],
      ['konfuzius', 'Während alles zerfällt, fragt ein Lehrer, wie Menschen gut zusammenleben.'],
      ['einigung', 'Qin beendet den Streit mit Gewalt und erfindet das Kaiserreich.'],
      ['changan', 'Tausend Jahre später ist Chang’an die größte Stadt der Welt und offen für alle.'],
      ['kublai', 'Dann regiert ein Mongole ganz China und macht Peking zur Hauptstadt.'],
      ['verbotene', 'Die Ming vertreiben die Mongolen und bauen dort ihren Palast.'],
      ['opium1', 'Unter den Qing kommen die Kanonen Europas. Das Kaiserreich bricht langsam zusammen.'],
      ['gruendung', 'Nach Krieg und Bürgerkrieg ruft Mao die Volksrepublik aus.'],
      ['reform', 'Deng öffnet das Land. So entsteht das China, in das du reist.']
    ] },
  { id: 'mandat', n: 'Aufstieg und Fall', farbe: '#b3261e',
    t: 'Warum Dynastien kommen und gehen: Wer schlecht regiert, verliert das Mandat des Himmels.',
    s: [
      ['muye', 'Die Zhou stürzen die Shang und müssen erklären, warum sie das durften.'],
      ['mandat', 'Ihre Antwort wird zur Grundregel: Der Himmel gibt und nimmt die Macht.'],
      ['einigung', 'Qin glaubt nicht an Tugend, sondern an Gesetz und Gewalt.'],
      ['chenaufstand', 'Nach nur zwölf Jahren erheben sich die Bauern.'],
      ['gaixia', 'Ein Bauernsohn gewinnt. Das Mandat fragt nicht nach Herkunft.'],
      ['gelbeturbane', 'Vier Jahrhunderte später dasselbe Muster: Seuche, Hunger, Aufstand.'],
      ['kanal', 'Die Sui bauen zu viel und zu schnell, wie einst Qin.'],
      ['huangchao', 'Auch die glanzvollen Tang enden in einem Bauernheer.'],
      ['roteturbane', 'Zwangsarbeit am Gelben Fluss kostet die Mongolen China.'],
      ['minggr', 'Ein Bettelmönch erhält das Mandat.'],
      ['mingfall', 'Der letzte Ming gibt in seinem Abschiedsbrief den Beamten die Schuld.'],
      ['taiping', 'Fast stürzt eine neue Heilslehre die Qing.'],
      ['wuchang', '1911 fällt nicht nur eine Dynastie, sondern die Idee des Kaisers.'],
      ['maotod', 'Trotzdem denken 1976 beim großen Erdbeben viele wieder an das Mandat.']
    ] },
  { id: 'steppe', n: 'Steppe und Mauer', farbe: '#7a5a1e',
    t: 'Reiter gegen Bauern: der längste Konflikt der chinesischen Geschichte. Und oft eine Familiengeschichte.',
    s: [
      ['reiter', 'Zuerst lernt China von den Nomaden reiten.'],
      ['mauer1', 'Dann will es sie aussperren.'],
      ['heqin', 'Weil das nicht klappt, zahlt man mit Seide und Prinzessinnen.'],
      ['luoyangfall', 'Im 4. Jahrhundert übernehmen Steppenvölker den Norden.'],
      ['xiaowen', 'Sie übernehmen vieles und bringen Eigenes mit.'],
      ['himmelskhan', 'Die Tang, Nachfahren solcher Mischfamilien, herrschen über beide Welten.'],
      ['liaogr', 'Mit Peking verliert China seine Schutzpässe.'],
      ['chanyuan', 'Wieder wird Frieden gekauft.'],
      ['jingkang', 'Bis die Jurchen den Kaiser einfach mitnehmen.'],
      ['tschingis', 'Dann kommt der Sturm, der alles überrollt.'],
      ['kublai', 'Ein Steppenherrscher regiert ganz China.'],
      ['tumu', 'Vertrieben, fangen die Mongolen noch einmal einen Kaiser.'],
      ['mauer2', 'Darum bauen die Ming die Mauer, die du kennst.'],
      ['mingfall', 'Sie wird nie gestürmt. Jemand öffnet das Tor.'],
      ['xinjiang1759', 'Erst die Qing, selbst aus dem Norden, beenden den Konflikt für immer.']
    ] },
  { id: 'seidenstrasse', n: 'Seide, Silber, Container', farbe: '#1f6f86',
    t: 'Wie China mit der Welt handelt: vom Kokon bis zur Neuen Seidenstraße.',
    s: [
      ['seide', 'Alles beginnt mit einem Faden.'],
      ['zhangqian', 'Ein Gesandter sucht Verbündete und findet Märkte.'],
      ['buddhismus', 'Mit den Waren reisen Götter.'],
      ['banchao', 'Fast begegnen sich China und Rom.'],
      ['changan', 'Unter den Tang kommt die Welt nach Chang’an.'],
      ['quanzhou', 'Als der Landweg versperrt ist, wird das Meer zur Straße.'],
      ['polo', 'Die Mongolen öffnen den Weg bis Venedig.'],
      ['porzellan', 'Persisches Blau auf chinesischem Weiß erobert die Welt.'],
      ['zhenghe', 'China hat die größte Flotte, und gibt sie auf.'],
      ['silber', 'Nun kommt die Welt zu China und zahlt mit Silber aus Amerika.'],
      ['macartney', 'Britannien will mehr und wird abgewiesen.'],
      ['opium1', 'Darauf antworten Kanonen.'],
      ['reform', '140 Jahre später öffnet China selbst die Tür.'],
      ['wto', 'Und wird zur Fabrik der Welt.'],
      ['seidenstr2', 'Heute baut es die alten Wege neu.']
    ] },
  { id: 'buddha', n: 'Buddhas Weg durch China', farbe: '#8a6a12',
    t: 'Wie eine fremde Religion chinesisch wurde.',
    s: [
      ['buddhismus', 'Mönche kommen mit den Karawanen.'],
      ['dunhuang', 'Am Rand der Wüste malen sie Höhlen aus.'],
      ['faxian', 'Chinesen reisen zu den Quellen.'],
      ['yungang', 'Kaiser lassen sich selbst als Buddha in Stein hauen.'],
      ['shaolin', 'In den Bergen entsteht eine eigene, chinesische Schule.'],
      ['xuanzang', 'Der berühmteste Pilger holt 657 Texte.'],
      ['wuzetian', 'Eine Kaiserin stützt ihre Macht auf Buddha.'],
      ['buddhverbot', 'Der Staat schlägt zu.'],
      ['buchdruck', 'Doch der Glaube bringt der Welt den Druck.'],
      ['romane', 'Und dem Volk den Affenkönig.']
    ] },
  { id: 'konfuzius', n: 'Konfuzius: verehrt, verbrannt, zurückgeholt', farbe: '#4d6b2c',
    t: 'Zweieinhalb Jahrtausende Streit um einen Lehrer.',
    s: [
      ['konfuzius', 'Zu Lebzeiten hört kaum ein Fürst auf ihn.'],
      ['buecher', 'Der Erste Kaiser lässt seine Schriften verbrennen.'],
      ['wudi', 'Achtzig Jahre später beginnt ihr Aufstieg zur Staatslehre.'],
      ['pruefung', 'Wer Beamter werden will, muss sie auswendig können.'],
      ['zhuxi', 'Zhu Xi baut daraus ein Weltbild.'],
      ['ricci', 'Die Jesuiten geben ihm den Namen, unter dem Europa ihn kennt.'],
      ['pruefungsende', '1905 ist er plötzlich nutzlos.'],
      ['viermai', '1919 gilt er als Grund für Chinas Schwäche.'],
      ['kulturrev', '1966 verwüsten Rotgardisten sein Grab.'],
      ['olympia', '2008 eröffnen seine Worte die Olympischen Spiele.']
    ] },
  { id: 'erfindungen', n: 'Papier, Druck, Pulver, Kompass', farbe: '#51606e',
    t: 'Vier Erfindungen, die die Welt veränderten, manchmal gegen ihre Erfinder.',
    s: [
      ['orakel', 'Am Anfang steht die Schrift, in Knochen geritzt.'],
      ['papier', 'Auf Papier wird sie leicht und billig.'],
      ['talas', 'Von hier aus lernt der Westen Papier kennen.'],
      ['pulver', 'Alchemisten suchen Unsterblichkeit und finden Sprengstoff.'],
      ['buchdruck', 'Holztafeln vervielfältigen Gebete.'],
      ['papiergeld', 'Und bald auch Geld.'],
      ['bisheng', 'Einzelne Lettern, 400 Jahre vor Gutenberg.'],
      ['shenkuo', 'Der Kompass weist Schiffen den Weg.'],
      ['zhenghe', 'Damit segelt China bis Afrika.'],
      ['opium1', 'Später kommen Kompass und Pulver als Kanonenboote zurück.']
    ] },
  { id: 'frauen', n: 'Frauen, die Geschichte machten', farbe: '#9a3a63',
    t: 'Generalin, Historikerin, Kaiserin, Dichterin, Revolutionärin. Und Millionen, die niemand gefragt hat.',
    s: [
      ['fuhao', 'Eine Königin führt Heere.'],
      ['mawangdui', 'Eine Fürstin reist im Seidenmantel ins Jenseits.'],
      ['banzhao', 'Eine Gelehrte schreibt die Geschichte der Han zu Ende.'],
      ['wencheng', 'Eine Prinzessin wird zur Außenpolitik.'],
      ['wuzetian', 'Eine Konkubine wird Kaiserin.'],
      ['anlushan', 'Eine Geliebte wird zum Sündenbock.'],
      ['fuesse', 'Die Freiheit der Tang endet in Bandagen.'],
      ['liqingzhao', 'Trotzdem wird eine Frau zur größten Dichterin ihrer Zeit.'],
      ['selbst', 'Cixi regiert ein halbes Jahrhundert lang hinter dem Vorhang.'],
      ['qiujin', 'Eine andere greift zum Schwert, gegen die Dynastie und gegen die Bandagen.'],
      ['viermai', 'Studentinnen gehen auf die Straße.'],
      ['gruendung', 'Das Ehegesetz von 1950 verbietet die Zwangsheirat.'],
      ['tuyouyou', 'Eine Forscherin findet das wichtigste Mittel gegen Malaria.'],
      ['einkind', 'Dreißig Jahre später entscheidet der Staat über Geburten.']
    ] },
  { id: 'schrift', n: 'Vom Knochen zum Handy', farbe: '#3b4a4f',
    t: 'Eine Schrift, die seit über 3000 Jahren lebt. Und warum sie ein Reich zusammenhält.',
    s: [
      ['orakel', 'Priester ritzen Fragen in Knochen. Manche dieser Zeichen erkennt man heute noch.'],
      ['einigung', 'Qin macht aus vielen Schreibweisen eine einzige.'],
      ['papier', 'Bambus ist schwer, Seide teuer. Papier ändert das.'],
      ['wangxizhi', 'Schreiben wird zur Kunst: Ein Pinselstrich verrät den Charakter.'],
      ['pruefung', 'Wer schreiben kann, kann aufsteigen.'],
      ['buchdruck', 'Mit Holztafeln druckt man ganze Bücher.'],
      ['bisheng', 'Bewegliche Lettern gibt es früh. Bei Tausenden Zeichen lohnen sie sich selten.'],
      ['yongle', 'Der größte Text der Welt wird trotzdem mit der Hand geschrieben.'],
      ['viermai', 'Man schreibt nun, wie man spricht.'],
      ['kurzzeichen', 'Die Zeichen werden einfacher. Pinyin hilft beim Lernen, und heute beim Tippen.']
    ] },
  { id: 'wasser', n: 'Wer das Wasser zähmt', farbe: '#1d6a72',
    t: 'Flüsse geben Reis und nehmen Städte. Wer sie nicht beherrscht, verliert das Reich.',
    s: [
      ['wasserstadt', 'Schon vor 5000 Jahren baut man bei Liangzhu Dämme.'],
      ['yu', 'Der sagenhafte Yu bändigt die Flut und wird dafür König.'],
      ['dujiangyan', 'Bei Chengdu teilt man einen Fluss, statt ihn aufzustauen. Das arbeitet noch heute.'],
      ['kanal', 'Ein Kanal verbindet den Reis des Südens mit den Hauptstädten des Nordens.'],
      ['pest', 'Der Gelbe Fluss bricht aus. Hunger und Seuchen folgen.'],
      ['roteturbane', 'Die Arbeiter am Deich werden zu Aufständischen.'],
      ['deich1938', 'Sechs Jahrhunderte später öffnet die eigene Armee den Deich.'],
      ['dreischluchten', 'Heute staut das größte Kraftwerk der Welt den Jangtse.']
    ] },
  { id: 'geld', n: 'Geld und Markt', farbe: '#a04a1a',
    t: 'Salz, Silber, Wechsel, Smartphone: Wie viel Markt verträgt der Staat? Der Streit ist 2000 Jahre alt.',
    s: [
      ['salz', 'Kaiser Wu braucht Geld für Kriege und verkauft das Salz selbst.'],
      ['papiergeld', 'In Chengdu wird Münzgeld zu schwer. Der Staat druckt Scheine.'],
      ['wanganshi', 'Ein Kanzler gibt Bauern Kredit. Die Reichen sind empört.'],
      ['qingming', 'In Kaifeng haben die Läden bis nachts offen.'],
      ['silber', 'Die Ming geben Papiergeld auf und wollen Silber, aus Japan und Amerika.'],
      ['rishengchang', 'Händler aus Shanxi erfinden die Wechselbank.'],
      ['shanghai30', 'Shanghai wird zum Finanzplatz Asiens.'],
      ['sprung', 'Dann soll der Plan alles regeln. Er endet im Hunger.'],
      ['reform', 'Deng lässt den Markt zurück, unter Aufsicht der Partei.'],
      ['wto', 'China wird zur Werkstatt der Welt. Heute zahlt man hier mit dem Handy.']
    ] },
  { id: 'voelker', n: 'Viele Völker, ein Reich', farbe: '#5f4a86',
    t: 'China zählt heute 56 Völker. Wie sie zusammenkamen, friedlich oder nicht.',
    s: [
      ['luoyangfall', 'Völker aus der Steppe gründen Reiche im Norden.'],
      ['xiaowen', 'Ein Kaiser der Tuoba mischt beide Welten.'],
      ['wencheng', 'Tibet ist ein eigenes, starkes Reich und bekommt eine Prinzessin.'],
      ['nanzhao', 'Auch in Yunnan regieren andere.'],
      ['liaogr', 'Die Kitan herrschen nach zwei Gesetzen, für Nomaden und für Bauern.'],
      ['kublai', 'Unter den Mongolen gehört zum ersten Mal alles zu einem Reich, auch Yunnan.'],
      ['zopf', 'Die Mandschu verordnen allen Männern ihren Zopf.'],
      ['xinjiang1759', 'Sie erobern den fernen Westen. Das Reich wird so groß wie nie.'],
      ['hui1862', 'Im Nordwesten zerbricht das Zusammenleben von Han und Muslimen.'],
      ['republik', 'Die Republik verspricht: fünf Völker unter einer Flagge.'],
      ['tibet51', 'Die Volksrepublik setzt ihren Anspruch auf Tibet durch.'],
      ['xinjiang2017', 'Bis heute streitet man, wie viel Eigenes erlaubt ist.']
    ] },
  { id: 'demuetigung', n: 'Demütigung und Aufstieg', farbe: '#c4202f',
    t: 'Die Erzählung, mit der Peking heute Politik macht. Wer sie kennt, versteht die Nachrichten besser.',
    s: [
      ['macartney', 'Noch fühlt sich China als Mittelpunkt der Welt.'],
      ['opium1', 'Dann zeigt Britannien, dass es das nicht ist.'],
      ['opium2', 'Der Sommerpalast brennt.'],
      ['japan95', 'Selbst Japan ist nun stärker.'],
      ['boxer', 'Acht Mächte marschieren in Peking ein.'],
      ['viermai', 'Versailles verschenkt chinesisches Land.'],
      ['nanjing', 'Der Tiefpunkt.'],
      ['gruendung', 'Mao verspricht: nie wieder.'],
      ['nixon', 'Die Weltmacht kommt zu Besuch.'],
      ['hongkong', 'Hongkong kehrt zurück.'],
      ['olympia', 'Die Welt schaut zu.'],
      ['xi', 'Xi nennt es das „Wiedererstarken der chinesischen Nation“.'],
      ['taiwanfrage', 'Für Peking fehlt noch ein Stück.']
    ] }
];

/* Orte, die man heute besuchen kann (auf der Karte ein- und ausblendbar). r = Rang (1 zuerst sichtbar) */
{
  const O = (id, r, n, hz, py, ort, t, ev, x = {}) => CH.orte.push(Object.assign({ id, r, n, hz, py, ort, t, ev }, x));
  O('peking', 1, 'Peking', '北京', 'Běijīng', [39.91, 116.4], 'Auf einer einzigen Achse liegen Kaiserreich und Volksrepublik: Trommelturm, Kohlehügel, Verbotene Stadt, Tiananmen, Himmelstempel. Die Mauer erreichst du bei Mutianyu oder Jinshanling.', ['kublai', 'verbotene', 'mauer2', 'mingfall', 'opium2', 'viermai', 'gruendung', 'tiananmen'], { reise: 'peking' });
  O('xian', 1, 'Xi’an', '西安', 'Xī’ān', [34.26, 108.94], 'Hauptstadt von mehr als zehn Dynastien. Terrakotta-Armee, Große Wildganspagode, Stelenwald, eine befahrbare Stadtmauer aus der Ming-Zeit und das muslimische Viertel als Echo der Seidenstraße.', ['banpo', 'einigung', 'terrakotta', 'zhangqian', 'xuanzang', 'changan', 'nestorianer', 'beben1556', 'hui1862', 'xian1936'], { reise: 'xian' });
  O('chengdu', 1, 'Chengdu', '成都', 'Chéngdū', [30.66, 104.07], 'Teehäuser, Pandas und viel Geschichte: die Masken von Sanxingdui, die Wasserbauten von Dujiangyan, der Tempel für Zhuge Liang. Und der Geburtsort des Papiergelds.', ['masken', 'dujiangyan', 'zhugeliang', 'papiergeld', 'beben2008'], { reise: 'chengdu' });
  O('datong', 1, 'Datong', '大同', 'Dàtóng', [40.08, 113.3], 'Die Yungang-Grotten mit ihren riesigen Buddhas, das Hängende Kloster am Heng Shan und Holzbauten der Liao.', ['heqin', 'yungang', 'liaogr'], { reise: 'datong' });
  O('luoyang', 2, 'Luoyang', '洛阳', 'Luòyáng', [34.62, 112.45], 'Longmen-Grotten, Tempel des Weißen Pferdes, und nicht weit davon Shaolin.', ['buddhismus', 'luoyangfall', 'xiaowen', 'shaolin', 'wuzetian']);
  O('nanjing_o', 2, 'Nanjing', '南京', 'Nánjīng', [32.06, 118.8], 'Stadtmauer und Grab des ersten Ming-Kaisers, Mausoleum Sun Yat-sens, Gedenkstätte für das Massaker.', ['minggr', 'zhenghe', 'taiping', 'republik', 'nanjing']);
  O('shanghai_o', 1, 'Shanghai', '上海', 'Shànghǎi', [31.23, 121.47], 'Der Bund gegenüber von Pudong: Kolonialzeit und Gegenwart auf einen Blick. Dazu das Gründungshaus der Partei und das jüdische Viertel Hongkou.', ['kpch', 'shanghai1927', 'shanghai30', 'wto']);
  O('hangzhou', 2, 'Hangzhou', '杭州', 'Hángzhōu', [30.25, 120.15], 'Westsee, das Grab des Yue Fei, das Ende des Kaiserkanals und nebenan die Ruinen von Liangzhu.', ['wasserstadt', 'kanal', 'yuefei', 'qiujin']);
  O('dunhuang_o', 1, 'Dunhuang', '敦煌', 'Dūnhuáng', [40.14, 94.66], 'Die Mogao-Grotten am Rand der Taklamakan. Karten früh buchen, die Zahl der Besucher ist begrenzt.', ['zhangqian', 'dunhuang', 'buchdruck']);
  O('qufu', 2, 'Qufu', '曲阜', 'Qūfù', [35.6, 116.99], 'Tempel, Residenz und Friedhof der Familie Kong, gut achtzig Generationen seit Konfuzius.', ['konfuzius', 'kulturrev']);
  O('anyang', 3, 'Anyang', '安阳', 'Ānyáng', [36.1, 114.35], 'Yinxu, die letzte Hauptstadt der Shang, und das Museum der chinesischen Schrift.', ['orakel', 'fuhao', 'bronzeguss']);
  O('changsha', 2, 'Changsha', '长沙', 'Chángshā', [28.21, 113.0], 'Das Provinzmuseum mit der Dame von Mawangdui.', ['mawangdui']);
  O('wuhan', 3, 'Wuhan', '武汉', 'Wǔhàn', [30.59, 114.3], 'Glocken des Markgrafen Yi im Provinzmuseum und das Haus des Aufstands von 1911.', ['glocken', 'wuchang', 'covid']);
  O('chengde', 2, 'Chengde', '承德', 'Chéngdé', [40.99, 117.94], 'Sommerresidenz der Qing mit Tempeln im tibetischen Stil. Hier empfing Qianlong Lord Macartney.', ['macartney', 'xinjiang1759']);
  O('jingdezhen', 3, 'Jingdezhen', '景德镇', 'Jǐngdézhèn', [29.29, 117.2], 'Seit tausend Jahren Porzellanstadt, mit alten Brennöfen und jungen Werkstätten.', ['porzellan']);
  O('quanzhou_o', 3, 'Quanzhou', '泉州', 'Quánzhōu', [24.9, 118.6], 'Qingjing-Moschee von 1009, Schiffswracks und Tempel der maritimen Seidenstraße.', ['quanzhou']);
  O('jiayuguan', 2, 'Jiayuguan', '嘉峪关', 'Jiāyùguān', [39.8, 98.22], 'Die Festung am Westende der Ming-Mauer. Dahinter begann für viele die Fremde.', ['mauer2', 'zhangqian']);
  O('lhasa', 2, 'Lhasa', '拉萨', 'Lāsà', [29.65, 91.12], 'Potala und Jokhang. Ausländer brauchen eine Sondergenehmigung und eine geführte Tour.', ['wencheng', 'tibet1720', 'tibet51']);
  O('hongkong_o', 2, 'Hongkong', '香港', 'Xiānggǎng', [22.28, 114.17], 'Hafen, Peak und Doppeldeckertram: 156 Jahre britische Geschichte.', ['opium1', 'hongkong', 'hk2019']);
  O('macau_o', 3, 'Macau', '澳门', 'Àomén', [22.19, 113.54], 'Portugiesische Plätze neben chinesischen Tempeln und Casinos.', ['macau']);
  O('taipeh', 2, 'Taipeh', '台北', 'Táiběi', [25.1, 121.55], 'Im Palastmuseum liegen die Schätze, die 1949 aus Peking kamen.', ['taiwan49']);
  O('kaifeng', 3, 'Kaifeng', '开封', 'Kāifēng', [34.8, 114.35], 'Die Song-Hauptstadt liegt meterhoch unter Schlamm; ein Park stellt die Qingming-Rolle nach.', ['songgr', 'qingming', 'jingkang']);
  O('pingyao', 3, 'Pingyao', '平遥', 'Píngyáo', [37.2, 112.18], 'Fast vollständig erhaltene Stadt aus Ming und Qing, einst Bankenzentrum des Reichs.', ['rishengchang']);
}

/* Gleichzeitig in Europa */
CH.europa = [
  [-5000, 'Erste Bauern in Mitteleuropa'], [-3300, 'Ötzi stirbt in den Alpen'], [-2560, 'Ägypten: Cheops-Pyramide'], [-2500, 'Stonehenge bekommt seine großen Steine'],
  [-1700, 'Paläste der Minoer auf Kreta'], [-1250, 'Mykene, Ramses II.'], [-1180, 'Zusammenbruch der Bronzezeit'], [-776, 'Erste Olympische Spiele'],
  [-753, 'Sagenhafte Gründung Roms'], [-508, 'Demokratie in Athen'], [-399, 'Sokrates trinkt den Schierling'], [-323, 'Tod Alexanders des Großen'], [-218, 'Hannibal zieht über die Alpen'],
  [-146, 'Rom zerstört Karthago'], [-44, 'Caesar wird ermordet'], [9, 'Varusschlacht'], [79, 'Vesuv begräbt Pompeji'], [117, 'Größte Ausdehnung Roms'], [180, 'Tod Marc Aurels'],
  [313, 'Christentum wird erlaubt'], [410, 'Westgoten plündern Rom'], [476, 'Ende Westroms'], [529, 'Benedikt gründet Monte Cassino'], [622, 'Mohammed geht nach Medina'],
  [711, 'Araber in Spanien'], [800, 'Karl der Große wird Kaiser'], [962, 'Otto I. wird Kaiser'], [1066, 'Schlacht bei Hastings'], [1099, 'Kreuzritter in Jerusalem'], [1163, 'Baubeginn von Notre-Dame'], [1241, 'Mongolen bei Liegnitz'],
  [1291, 'Schweizer Bundesbrief'], [1347, 'Die Pest erreicht Europa'], [1415, 'Jan Hus wird verbrannt'], [1453, 'Fall Konstantinopels, Gutenbergs Bibel'], [1492, 'Kolumbus in Amerika'], [1517, 'Luthers Thesen'], [1588, 'Untergang der Armada'], [1618, 'Beginn des Dreißigjährigen Kriegs'],
  [1648, 'Westfälischer Friede'], [1683, 'Osmanen vor Wien'], [1740, 'Friedrich II. wird König'], [1789, 'Französische Revolution'], [1815, 'Wiener Kongress'], [1848, 'Märzrevolution'], [1871, 'Deutsches Kaiserreich'],
  [1914, 'Erster Weltkrieg'], [1918, 'Weimarer Republik'], [1933, 'Hitler an der Macht'], [1945, 'Kriegsende'], [1957, 'Römische Verträge'], [1968, 'Studentenrevolte, Prager Frühling'], [1989, 'Die Berliner Mauer fällt'], [2002, 'Euro-Bargeld'], [2015, 'Flüchtlingskrise'], [2022, 'Russland überfällt die Ukraine']
];
