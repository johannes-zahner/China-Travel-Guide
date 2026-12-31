/* Praktisches für unterwegs: Epochen der Stationen, Adressen für den Fahrer, Buchungen, Speisekarten, Tee, Zug und U-Bahn.
   Die Seiten dazu baut js/unterwegs.js. */

/* Epochen wie in ../js/daten-reiche.js: id: [Name, Jahre, gleichzeitig in Europa, Farbe] */
RF.epochen = {
  frueh: ['Frühe Kulturen', 'bis 2070 v. Chr.', 'Steinzeit, Ötzi, Stonehenge', '#b9773a'],
  bronze: ['Bronzezeit', '2070–770 v. Chr.', 'Kreta, Mykene, erste Olympische Spiele', '#3d7566'],
  zhou: ['Zerfall und Philosophen', '770–221 v. Chr.', 'Athen, Sokrates, Alexander', '#6f7a38'],
  han: ['Qin und Han', '221 v. Chr. – 220', 'Hannibal, Caesar, das Römische Reich', '#8c2a21'],
  teilung: ['Zeit der Teilung', '220–589', 'Untergang Westroms, Völkerwanderung', '#66707a'],
  tang: ['Sui und Tang', '589–907', 'Karl der Große', '#c5841a'],
  song: ['Song, Liao und Jin', '907–1279', 'Ritter, Kreuzzüge, Kathedralen', '#7da595'],
  yuan: ['Mongolen (Yuan)', '1279–1368', 'die Pest', '#2b7b8c'],
  ming: ['Ming', '1368–1644', 'Gutenberg, Kolumbus, Luther', '#25509c'],
  qing: ['Qing', '1644–1912', 'Barock, Napoleon, Dampfmaschine', '#dcab24'],
  republik: ['Republik', '1912–1949', 'zwei Weltkriege', '#3a4554'],
  vr: ['Volksrepublik', 'seit 1949', 'Teilung und Mauerfall', '#c4202f']
};
/* Welche Epoche zu welcher Station gehört. Reihenfolge: Feld ep in der Station, dann station, dann ort. Leer = kein Streifen. */
RF.epVon = {
  ort: {
    'verbotene-stadt': 'ming qing', himmelstempel: 'ming qing', sommerpalast: 'qing', 'grosse-mauer': 'ming', mutianyu: 'ming', tiananmen: 'vr', lamatempel: 'qing',
    yungang: 'teilung', 'haengendes-kloster': 'teilung', 'yingxian-pagode': 'song', 'terrakotta-armee': 'han', 'stadtmauer-xian': 'ming',
    wildganspagode: 'tang', stelenwald: 'tang', 'han-yangling': 'han', sanxingdui: 'bronze', dujiangyan: 'zhou'
  },
  station: {
    'peking-ueberblick': 'yuan ming qing', 'datong-ueberblick': 'teilung song', 'xian-ueberblick': 'han tang', 'chengdu-ueberblick': 'bronze teilung tang',
    'vs-goldwasser': 'qing', 'vs-harmonie': 'qing', 'vs-geistespflege': 'qing', 'vs-garten': 'qing republik', 'vs-schatz': 'qing', 'vs-kohlehuegel': 'ming',
    'ht-park': 'republik', 'gm-ueberblick': 'han ming', 'gm-badaling': 'ming vr', 'ti-tor': 'ming vr', 'ti-qianmen': 'ming', 'la-konfuzius': 'yuan',
    'hu-ueberblick': 'yuan', 'hu-hofhaus': 'qing', 'hu-trommelturm': 'yuan ming', 'hu-shichahai': 'yuan qing', 'hu-nanluoguxiang': 'yuan',
    'da-mauer': 'ming vr', 'da-shanhua': 'tang song', 'da-huayan': 'song', 'da-drachen': 'ming',
    'sm-tiger': 'zhou', 'sm-siegel': 'han', 'sm-hejiacun': 'tang', 'sm-tang': 'tang', 'mv-ueberblick': 'tang', 'mv-moschee': 'ming', 'mv-tuerme': 'ming',
    'te-ankommen': 'qing', 'te-politik': 'qing republik', 'md-wu': 'han', 'md-strasse': 'song'
  }
};

/* Dem Fahrer zeigen: [Ort oder '', deutscher Name, Schriftzeichen, Lage auf Chinesisch, Hinweis für dich] */
RF.fahrer = {
  peking: [
    ['verbotene-stadt', 'Verbotene Stadt', '故宫东华门', '东城区东华门大街', 'Bis vor das Mittagstor fährt kein Auto. Vom Osttor läufst du etwa zehn Minuten am Graben entlang zum Eingang im Süden.'],
    ['himmelstempel', 'Himmelstempel, Osttor', '天坛公园东门', '东城区天坛东路', 'Das Osttor liegt der Halle der Ernteopfer am nächsten.'],
    ['sommerpalast', 'Sommerpalast, Osttor', '颐和园东宫门', '海淀区新建宫门路19号', 'Am Osttor beginnt der Rundgang.'],
    ['yuanmingyuan', 'Alter Sommerpalast, Osttor', '圆明园遗址公园东门', '海淀区', 'Vom Osttor ist es am kürzesten zu den Ruinen.'],
    ['mutianyu', 'Große Mauer, Mutianyu', '慕田峪长城', '怀柔区渤海镇慕田峪村', 'Mutianyu spricht man „Mutiänjü“. Klär vorher, ob der Fahrer wartet.'],
    ['ming-graeber', 'Ming-Gräber, Heiliger Weg', '明十三陵神路', '昌平区十三陵镇', 'Hier beginnt der Rundgang. Lass den Fahrer am Nordende warten.'],
    ['ming-graeber', 'Ming-Gräber, Changling', '明十三陵长陵', '昌平区十三陵镇', 'Das Grab des Kaisers Yongle.'],
    ['ming-graeber', 'Ming-Gräber, Dingling', '明十三陵定陵', '昌平区十三陵镇', 'Das Grab, in das man hinuntersteigen kann.'],
    ['grosse-mauer', 'Große Mauer, Badaling', '八达岭长城', '延庆区八达岭镇', 'Schneller geht es mit dem Zug bis Badaling Changcheng.'],
    ['grosse-mauer', 'Große Mauer, Jinshanling', '金山岭长城', '河北省承德市滦平县', 'Liegt in der Nachbarprovinz. Nur mit Fahrer für den ganzen Tag.'],
    ['grosse-mauer', 'Große Mauer, Simatai', '司马台长城', '密云区古北水镇', 'Der Zugang läuft über die Wasserstadt Gubei.'],
    ['hutongs', 'Nanluoguxiang', '南锣鼓巷', '东城区地安门东大街', 'Hier beginnt der Rundgang.'],
    ['hutongs', 'Trommelturm', '鼓楼', '东城区钟楼湾', 'Mitten im Rundgang, wenn du die Gassen davor auslassen willst.'],
    ['beihai', 'Beihai-Park, Südtor', '北海公园南门', '西城区文津街1号', 'Die Runde Stadt liegt gleich am Eingang.'],
    ['beihai', 'Tempel der Weißen Pagode', '妙应寺白塔', '西城区阜成门内大街171号', 'Liegt drei Kilometer westlich von Beihai.'],
    ['tiananmen', 'Qianmen, südlich vom Platz', '前门大街', '东城区', 'Am Platz selbst darf kein Auto halten. Von Süden sind es wenige Minuten zu Fuß. Einfacher ist die U-Bahn.'],
    ['lamatempel', 'Lamatempel', '雍和宫', '东城区雍和宫大街12号', 'Der Konfuziustempel liegt in der Gasse gegenüber.'],
    ['tiananmen', 'Dashilan', '大栅栏', '西城区前门大街', 'Zu Fuß von Qianmen aus nur wenige Minuten.'],
    ['', 'Bahnhof Peking Nord', '北京北站', '西城区', 'Hier und in Qinghe fahren die Züge nach Datong ab. Schau auf deine Fahrkarte.'],
    ['', 'Bahnhof Qinghe', '清河站', '海淀区', 'Hier und in Peking Nord fahren die Züge nach Datong ab. Schau auf deine Fahrkarte.']
  ],
  datong: [
    ['yungang', 'Yungang-Grotten', '云冈石窟', '云冈区云冈镇', 'Lass dich am Besucherzentrum absetzen (游客中心).'],
    ['haengendes-kloster', 'Hängendes Kloster', '悬空寺', '浑源县恒山景区', 'Rund 65 Kilometer. Vereinbar gleich die Rückfahrt.'],
    ['datong-altstadt', 'Altstadt, Südtor', '大同古城南门', '平城区永泰门', 'Hier geht es auch auf die Stadtmauer.'],
    ['datong-altstadt', 'Shanhua-Tempel', '善化寺', '平城区南寺街', 'Kurz hinter dem Südtor.'],
    ['datong-museum', 'Museum von Datong', '大同市博物馆', '平城区太和路506号', 'Das Haupthaus in der Neustadt, nicht die Zweigstellen in der Altstadt.'],
    ['yingxian-pagode', 'Holzpagode von Yingxian', '应县木塔', '朔州市应县', 'Rund 80 Kilometer. Gut am selben Tag wie das Hängende Kloster.'],
    ['', 'Bahnhof Datong Süd', '大同南站', '平城区', 'Für die Schnellzüge nach Peking und Xi’an.']
  ],
  xian: [
    ['terrakotta-armee', 'Terrakotta-Armee', '秦始皇兵马俑博物馆', '临潼区秦陵北路', 'Sag dem Fahrer, dass du nirgends sonst halten willst.'],
    ['huaqing', 'Heiße Quellen von Huaqing', '华清宫', '临潼区华清路38号', 'Liegt auf dem Weg zur Terrakotta-Armee.'],
    ['shaanxi-museum', 'Historisches Museum Shaanxi', '陕西历史博物馆', '雁塔区小寨东路91号', 'Es gibt ein zweites Haus im Norden. Diese Adresse ist das alte im Süden.'],
    ['muslimisches-viertel', 'Muslimisches Viertel', '西安钟鼓楼广场', '莲湖区', 'Vom Platz gehst du durch den Trommelturm ins Viertel.'],
    ['stadtmauer-xian', 'Stadtmauer, Südtor', '西安城墙永宁门', '碑林区南门', 'Yongning Men ist der Name des Südtors.'],
    ['stelenwald', 'Stelenwald', '西安碑林博物馆', '碑林区三学街', 'Innen an der Stadtmauer beim Tor Wenchang.'],
    ['wildganspagode', 'Große Wildganspagode', '大雁塔', '雁塔区大慈恩寺', 'Der Eingang zum Tempel liegt im Süden.'],
    ['wildganspagode', 'Qinglong-Tempel, Kirschblüte', '青龙寺遗址博物馆', '雁塔区西影路铁炉庙村', 'Auf dem Hügel Leyouyuan. Zur Blüte im März ist es voll.'],
    ['wildganspagode', 'Tang-Paradies am Qujiang-See', '大唐芙蓉园', '雁塔区芙蓉西路99号', 'Am Abend sind die Paläste beleuchtet.'],
    ['stadtmauer-xian', 'Residenz von Zhang Xueliang', '张学良公馆', '碑林区建国路69号', 'Innerhalb der Mauer, im Südosten.'],
    ['stadtmauer-xian', 'Kloster Guangren', '广仁寺', '莲湖区西北一路152号', 'In der Nordwestecke, innen an der Mauer.'],
    ['han-yangling', 'Han Yangling', '汉景帝阳陵博物院', '咸阳市渭城区机场路东段', 'An der alten Straße zum Flughafen. Vereinbar gleich die Rückfahrt.'],
    ['qianling', 'Kaisergrab Qianling', '乾陵', '咸阳市乾县', 'Rund 80 Kilometer. Vereinbar den ganzen Tag, zusammen mit dem Famen-Tempel.'],
    ['famen', 'Famen-Tempel', '法门寺', '宝鸡市扶风县法门镇', 'Rund 120 Kilometer. Gut am selben Tag wie Qianling.'],
    ['', 'Bahnhof Xi’an Nord', '西安北站', '未央区', 'Für die Schnellzüge nach Datong und Chengdu.']
  ],
  chengdu: [
    ['pandas', 'Panda-Station, Südtor', '成都大熊猫繁育研究基地南门', '成华区熊猫大道1375号', 'Das Südtor ist der Haupteingang. Prüf auf deiner Karte, welches Tor gilt.'],
    ['teehaeuser', 'Volkspark mit Heming-Teehaus', '成都人民公园', '青羊区少城路', 'Das Teehaus (鹤鸣茶社) liegt im Park.'],
    ['teehaeuser', 'Altes Teehaus in Pengzhen', '彭镇观音阁老茶馆', '双流区彭镇', 'Die letzten Meter gehst du zu Fuß. Früh am Morgen fahren.'],
    ['teehaeuser', 'Kuanzhai-Gassen', '宽窄巷子', '青羊区金河路', 'Früh am Morgen ist es dort noch ruhig.'],
    ['teehaeuser', 'Kloster Wenshu', '文殊院', '青羊区文殊院街66号', 'Eigene Metrostation: Wenshu Yuan.'],
    ['teehaeuser', 'Daci-Tempel und Taikoo Li', '大慈寺', '锦江区大慈寺路23号', 'Metrostation Chunxi Lu.'],
    ['teehaeuser', 'Wangjianglou-Park', '望江楼公园', '武侯区望江路30号', 'Am Fluss, neben der Universität.'],
    ['wuhou', 'Wuhou-Tempel', '武侯祠博物馆', '武侯区武侯祠大街231号', 'Die Gasse Jinli liegt gleich daneben.'],
    ['dufu', 'Hütte des Du Fu', '杜甫草堂博物馆', '青羊区青华路37号', 'Der Haupteingang liegt im Süden.'],
    ['mengdingshan', 'Teeberg Mengdingshan', '蒙顶山景区', '雅安市名山区', 'Rund 120 Kilometer. Nur mit Fahrer für den ganzen Tag oder ab Bahnhof Mingshan.'],
    ['sanxingdui', 'Sanxingdui-Museum', '三星堆博物馆', '广汉市西安路133号', 'Rund 40 Kilometer. Oder mit dem Zug bis Guanghan Bei.'],
    ['dujiangyan', 'Dujiangyan, oben am Qinyan-Turm', '都江堰景区秦堰楼', '都江堰市', 'Hier beginnt der Rundgang. Von oben geht es bergab.'],
    ['dujiangyan', 'Dujiangyan, Lidui-Park', '都江堰景区离堆公园', '都江堰市公园路', 'Der untere Eingang am Flaschenhals. Von hier gehst du den Rundgang rückwärts.'],
    ['qingcheng', 'Qingcheng Shan, vorderer Berg', '青城山前山', '都江堰市青城山镇', 'Sag „qiánshān“, vorderer Berg. Der hintere liegt weit weg.'],
    ['', 'Bahnhof Chengdu Ost', '成都东站', '成华区', 'Hier kommen die meisten Züge aus Xi’an an.']
  ]
};

/* Wenn etwas schiefgeht: Nummern [Nummer, Name, Hinweis], Karten [Zeichen, Pinyin, Deutsch], Fälle [Frage, Rat] */
RF.hilfe = {
  notruf: [['120', 'Rettungswagen', 'Wenn es schlimm ist, ist ein Taxi ins Krankenhaus oft schneller.'], ['110', 'Polizei', 'Auch bei Diebstahl und Streit mit Taxifahrern.'], ['119', 'Feuerwehr', '']],
  karten: [
    ['我需要医生。', 'Wǒ xūyào yīshēng.', 'Ich brauche einen Arzt.'],
    ['请帮我叫救护车。', 'Qǐng bāng wǒ jiào jiùhùchē.', 'Bitte rufen Sie mir einen Rettungswagen.'],
    ['我的护照丢了。', 'Wǒ de hùzhào diū le.', 'Ich habe meinen Reisepass verloren.'],
    ['我迷路了，请帮帮我。', 'Wǒ mílù le, qǐng bāngbang wǒ.', 'Ich habe mich verlaufen. Bitte helfen Sie mir.'],
    ['请帮我打电话给酒店。', 'Qǐng bāng wǒ dǎ diànhuà gěi jiǔdiàn.', 'Bitte rufen Sie für mich im Hotel an.'],
    ['我不会说中文。', 'Wǒ bú huì shuō Zhōngwén.', 'Ich spreche kein Chinesisch.'],
    ['我对花生严重过敏，吃了会有生命危险。请不要放花生和花生油。', 'Wǒ duì huāshēng yánzhòng guòmǐn, chī le huì yǒu shēngmìng wēixiǎn. Qǐng bú yào fàng huāshēng hé huāshēngyóu.', 'Ich bin schwer allergisch gegen Erdnüsse, Lebensgefahr. Bitte keine Erdnüsse und kein Erdnussöl.'],
    ['我对坚果严重过敏，吃了会有生命危险。', 'Wǒ duì jiānguǒ yánzhòng guòmǐn, chī le huì yǒu shēngmìng wēixiǎn.', 'Ich bin schwer allergisch gegen Nüsse, Lebensgefahr.'],
    ['我对虾、蟹和贝类严重过敏。', 'Wǒ duì xiā, xiè hé bèilèi yánzhòng guòmǐn.', 'Ich bin schwer allergisch gegen Garnelen, Krebse und Muscheln.'],
    ['我不吃肉，也不要肉汤和猪油。', 'Wǒ bù chī ròu, yě bú yào ròutāng hé zhūyóu.', 'Ich esse kein Fleisch, bitte auch keine Fleischbrühe und kein Schmalz.'],
    ['请打表。', 'Qǐng dǎ biǎo.', 'Bitte schalten Sie das Taxameter ein.'],
    ['请在这里等我。', 'Qǐng zài zhèlǐ děng wǒ.', 'Bitte warten Sie hier auf mich.']
  ],
  faelle: [
    ['Reisepass weg', 'Geh zuerst zur Polizei und lass dir den Verlust bescheinigen. Ruf dann die Botschaft oder das Konsulat an. Bevor du ausreisen darfst, muss auch die chinesische Ausländerbehörde zustimmen. Das dauert meist mehrere Tage. Ein Foto vom Pass und vom Einreisestempel auf dem Handy hilft sehr.'],
    ['Krank', 'In den großen Städten haben die großen Krankenhäuser oft eine internationale Abteilung. Dein Hotel weiß, welche. Nimm den Reisepass mit. Du zahlst meist vorher und bekommst Belege für deine Versicherung.'],
    ['Zahlung klappt nicht', 'Versuch es mit der anderen App, also WeChat statt Alipay oder umgekehrt. Bargeld müssen Geschäfte annehmen. Hab immer ein paar kleine Scheine dabei.'],
    ['Verlaufen', 'Zeig einem Taxifahrer dein Hotel. Du trägst es bei jeder Stadt unter „Dem Fahrer zeigen“ ein.']
  ],
  vertretung: [
    ['+86 10 8532 9000', 'Deutsche Botschaft Peking', 'Auch zuständig für Datong und Xi’an. Dongzhimenwai Dajie 17, Chaoyang.'],
    ['+86 28 8528 0800', 'Deutsches Generalkonsulat Chengdu', 'Western Tower, 25. Stock, Renmin Nan Lu 4. Abschnitt 19.'],
    ['+86 10 8532 9202', 'Bereitschaftsdienst für ganz China', 'Nur für Deutsche in echten Notfällen, außerhalb der Bürozeiten.']
  ]
};

/* Buchen: frei = Tage vorher, an denen der Verkauf beginnt; uhr = Stunde in China; rat = unser Rat, wo es keine feste Regel gibt; zu = Schließtage (1 = Montag) */
RF.buchen = [
  { id: 'verbotene-stadt', n: 'Verbotene Stadt', frei: 7, uhr: 20, zu: [1], t: 'Am schwersten zu bekommen. Halt die Reisepassnummern bereit.' },
  { id: 'tiananmen', n: 'Tian’anmen-Platz', frei: 7, zu: [1], zuText: 'Montags ist das Mao-Mausoleum zu. Der Platz selbst ist offen.', t: 'Kostenlos, aber nur mit Anmeldung. Nimm denselben Tag wie für die Verbotene Stadt.' },
  { id: 'mausoleum', seite: 'ti-mitte', n: 'Mao-Mausoleum', frei: 6, zu: [1], t: 'Kostenlos, aber mit eigener Anmeldung. Nur vormittags.' },
  { id: 'nationalmuseum', seite: 'ti-museum', n: 'Nationalmuseum', frei: 7, uhr: 17, zu: [1], t: 'Kostenlos, aber nur mit Anmeldung und Reisepass. Oft schnell weg.' },
  { id: 'prinz-gong', seite: 'hu-gong', n: 'Residenz des Prinzen Gong', rat: 5, zu: [1], t: 'Bei den Hutongs. An Wochenenden sehr gefragt.' },
  { id: 'himmelstempel', n: 'Himmelstempel', rat: 2, zu: [1], zuText: 'Montags sind die Hallen ganz oder zeitweise zu.', t: 'Kombikarte nehmen, sonst siehst du nur den Park.' },
  { id: 'sommerpalast', n: 'Sommerpalast', rat: 3, t: 'Online mit Reisepass.' },
  { id: 'lamatempel', n: 'Lamatempel und Konfuziustempel', rat: 3, zu: [1], zuText: 'Montags ist der Konfuziustempel zu.', t: 'Zwei getrennte Karten.' },
  { id: 'yungang', n: 'Yungang-Grotten', frei: 7, t: 'Für denselben Tag gibt es online nichts mehr.' },
  { id: 'haengendes-kloster', n: 'Hängendes Kloster', frei: 7, t: 'Nur über Trip.com, nur 100 Karten am Tag für Gäste aus dem Ausland. Frag am Vortag, ob offen ist.' },
  { id: 'terrakotta-armee', n: 'Terrakotta-Armee', rat: 5, t: 'Nur über das offizielle Angebot des Museums. Wie früh der Verkauf beginnt, konnten wir nicht sicher klären.' },
  { id: 'shaanxi-museum', n: 'Historisches Museum Shaanxi', frei: 5, uhr: 17, zu: [1], zuText: 'Montags ist das Museum meist zu.', t: 'Oft schnell ausverkauft. Bitte dein Hotel um Hilfe.' },
  { id: 'stelenwald', n: 'Stelenwald', rat: 3, t: 'Über den WeChat-Auftritt des Museums.' },
  { id: 'pandas', n: 'Pandas', frei: 14, t: 'Vormittag wählen. An Wochenenden früh ausverkauft.' },
  { id: 'sanxingdui', n: 'Sanxingdui-Museum', frei: 5, uhr: 20, t: 'Vor Ort gibt es keine Karten.' },
  { id: 'dujiangyan', n: 'Dujiangyan', rat: 3, t: 'Online mit Reisepass.' }
];

/* Speisekarten: [Zeichen, Pinyin, Name, Beschreibung, Fleisch oder '', Schärfe 0–3, Bild] */
RF.speisen = {
  peking: [
    ['北京烤鸭', 'Běijīng kǎoyā', 'Peking-Ente', 'Knusprige Haut und Fleisch, eingerollt in dünne Pfannkuchen mit Lauch und süßer Soße.', 'Ente', 0, 'es-ente'],
    ['炸酱面', 'zhájiàngmiàn', 'Nudeln mit Bohnenpaste', 'Dicke Nudeln, dunkle salzige Soße, rohe Gurke. Selbst mischen.', 'Schwein', 0, 'es-zhajiang'],
    ['涮羊肉', 'shuàn yángròu', 'Lammfeuertopf', 'Hauchdünnes Lamm, kurz in heißes Wasser getaucht, dazu Sesamsoße.', 'Lamm', 0, 'es-lammtopf'],
    ['煎饼果子', 'jiānbing guǒzi', 'Gefüllter Crêpe', 'Frühstück von der Straße: Ei, Kräuter und ein knuspriges Blatt Teig. Sag „bú yào là“, wenn du keine Chilisoße willst.', '', 1, 'es-jianbing'],
    ['京酱肉丝', 'jīngjiàng ròusī', 'Fleischstreifen in süßer Soße', 'Mit Lauch, zum Einrollen in Tofublätter oder Pfannkuchen.', 'Schwein', 0, 'es-jingjiang'],
    ['宫保鸡丁', 'gōngbǎo jīdīng', 'Huhn mit Erdnüssen', 'Süß-sauer und leicht scharf. Kommt aus Sichuan, gibt es überall.', 'Huhn', 1, 'es-gongbao'],
    ['卤煮火烧', 'lǔzhǔ huǒshao', 'Innereien-Eintopf mit Brot', 'Altes Arbeiteressen. Für Mutige.', 'Schwein, Innereien', 0, 'es-luzhu'],
    ['豆汁', 'dòuzhī', 'Saurer Bohnentrank', 'Riecht streng, schmeckt sauer. Alte Pekinger lieben ihn, fast alle anderen nicht.', '', 0, 'hu-douzhi'],
    ['驴打滚', 'lǘdǎgǔn', '„Esel, der sich wälzt“', 'Süße Klebreisrolle mit roten Bohnen, in Sojamehl gewendet. Kein Esel drin.', '', 0, 'es-luedagun'],
    ['冰糖葫芦', 'bīngtáng húlu', 'Kandierte Weißdornfrüchte', 'Am Spieß, außen Zucker, innen sauer. Vorsicht, manche haben Kerne.', '', 0, 'es-tanghulu']
  ],
  datong: [
    ['刀削面', 'dāoxiāomiàn', 'Messernudeln', 'Vom Teigblock direkt ins Wasser geschnitten, mit Fleischsoße. Essig dazu.', 'Schwein', 0, 'es-daoxiao'],
    ['百花烧卖', 'bǎihuā shāomài', 'Teigtaschen wie Blüten', 'Oben offen und gekräuselt, gefüllt mit Lamm.', 'Lamm', 0, 'es-shaomai'],
    ['莜面', 'yóumiàn', 'Nudeln aus Hafermehl', 'Kleine Röllchen im Dampfkorb, zum Dippen in Lamm- oder Gemüsesoße.', 'je nach Soße', 0, 'es-youmian'],
    ['羊杂', 'yángzá', 'Lamm-Innereien', 'Kräftige Suppe, oft zum Frühstück, mit Chili-Öl.', 'Lamm, Innereien', 1, 'es-yangza'],
    ['浑源凉粉', 'Húnyuán liángfěn', 'Kalte Stärkenudeln', 'Glasig und glatt, mit Essig, Chili und knusprigen Bohnen. Spezialität vom Ort am Hängenden Kloster.', '', 2, 'es-liangfen'],
    ['铜火锅', 'tóng huǒguō', 'Feuertopf aus Kupfer', 'Schicht für Schicht gefüllt, in der Mitte glüht die Kohle.', 'Lamm oder Schwein', 0, 'es-kupfertopf'],
    ['过油肉', 'guòyóuròu', 'Kurz gebratenes Fleisch', 'Mit Essig, Pilzen und Knoblauch. Der Klassiker aus Shanxi.', 'Schwein', 0, 'es-guoyourou'],
    ['黄糕', 'huánggāo', 'Klebriger Hirsekuchen', 'Man taucht ihn in Soße und schluckt ihn fast ohne zu kauen. Macht lange satt.', '', 0, ''],
    ['兔头', 'tùtóu', 'Kaninchenkopf', 'Geschmort, zum Abnagen. Für Mutige.', 'Kaninchen', 1, 'es-tutou'],
    ['沙棘汁', 'shājízhī', 'Sanddornsaft', 'Sauer, fruchtig, orange. Gut zu fettem Essen.', '', 0, 'es-shaji']
  ],
  xian: [
    ['肉夹馍', 'ròujiāmó', 'Fladenbrot mit Fleisch', 'Lange geschmort und fein gehackt. Im Muslimischen Viertel mit Rind (牛肉夹馍).', 'Schwein', 0, 'mv-roujiamo'],
    ['羊肉泡馍', 'yángròu pàomó', 'Lammsuppe mit Brot', 'Du zerpflückst das Brot selbst, so klein wie Erbsen. Dann gießt die Küche Suppe darauf.', 'Lamm', 0, 'mv-paomo'],
    ['油泼面', 'yóupōmiàn', 'Nudeln mit heißem Öl', 'Breit wie ein Gürtel. Chili und Knoblauch werden mit zischendem Öl übergossen. Oft heißen sie Biangbiang.', '', 2, 'mv-biang'],
    ['凉皮', 'liángpí', 'Kalte Reis- oder Weizennudeln', 'Mit Essig, Gurke und Chili-Öl. Gut an warmen Tagen.', '', 2, 'es-liangpi'],
    ['臊子面', 'sàozimiàn', 'Nudeln in saurer Brühe', 'Dünne Nudeln, viel Brühe, kleine Fleischwürfel.', 'Schwein', 2, 'es-saozi'],
    ['葫芦鸡', 'húlujī', 'Kürbishuhn', 'Erst gekocht, dann gedämpft, dann knusprig gebraten. Angeblich ein Rezept der Tang-Zeit.', 'Huhn', 0, 'es-huluji'],
    ['灌汤包', 'guàntāngbāo', 'Suppenbrötchen', 'Teigtaschen mit heißer Brühe innen. Erst ein Loch beißen, dann trinken. Im Viertel mit Rind oder Lamm.', 'Rind oder Lamm', 0, 'es-guantang'],
    ['羊肉串', 'yángròuchuàn', 'Lammspieße', 'Vom Holzkohlegrill, mit Kreuzkümmel und Chili.', 'Lamm', 1, 'es-spiesse'],
    ['胡辣汤', 'húlàtāng', 'Pfeffersuppe', 'Dickes Frühstück mit Gemüse und Fleischbällchen. Pfeffer, kein Chili.', 'Rind', 2, 'es-hulatang'],
    ['甑糕', 'zènggāo', 'Klebreis mit Datteln', 'Süß, stundenlang gedämpft. In Xi’an sagt man „jìnggāo“.', '', 0, '']
  ],
  chengdu: [
    ['麻婆豆腐', 'mápó dòufu', 'Mapo Tofu', 'Weicher Tofu in roter Soße. Brennt und kribbelt zugleich.', 'etwas Rind', 3, 'es-mapo'],
    ['担担面', 'dàndànmiàn', 'Dandan-Nudeln', 'Kleine Schale, Soße am Boden, gut mischen. Oft mit Erdnüssen.', 'etwas Schwein', 2, 'es-dandan'],
    ['鸳鸯锅', 'yuānyāngguō', 'Feuertopf mit zwei Hälften', 'Eine Seite rot und scharf, eine mild. Das Fleisch bestellst du dazu.', 'nach Wahl', 3, 'es-yuanyang'],
    ['回锅肉', 'huíguōròu', 'Zweimal gegartes Fleisch', 'Erst gekocht, dann im Wok mit Lauch und Bohnenpaste.', 'Schwein', 2, 'es-huiguo'],
    ['夫妻肺片', 'fūqī fèipiàn', '„Lungenscheiben des Ehepaars“', 'Kaltes Rindfleisch und Innereien in Chili-Öl. Lunge ist heute keine mehr drin.', 'Rind, Innereien', 3, 'es-fuqi'],
    ['口水鸡', 'kǒushuǐjī', '„Speichelhuhn“', 'Kaltes Huhn in Chili-Öl. Der Name meint, dass einem das Wasser im Mund zusammenläuft.', 'Huhn', 3, 'es-koushui'],
    ['钟水饺', 'Zhōng shuǐjiǎo', 'Zhongs Teigtaschen', 'In süßlicher Soße mit Chili-Öl und Knoblauch.', 'Schwein', 1, 'es-zhong'],
    ['清汤抄手', 'qīngtāng chāoshǒu', 'Teigtaschen in klarer Brühe', 'Die milde Wahl. „Hóngyóu“ (红油) heißt dagegen: in Chili-Öl.', 'Schwein', 0, 'es-chaoshou'],
    ['樟茶鸭', 'zhāngcháyā', 'Geräucherte Ente', 'Über Tee und Kampferholz geräuchert, dann knusprig gebraten.', 'Ente', 0, 'es-zhangcha'],
    ['三大炮', 'sāndàpào', '„Drei große Kanonen“', 'Klebreisbälle, mit Krach in Sojamehl geworfen, mit Zuckersirup.', '', 0, 'es-sandapao']
  ],
  ueberall: [
    ['番茄炒蛋', 'fānqié chǎodàn', 'Tomaten mit Rührei', 'Leicht süß. Gibt es fast überall.', '', 0, 'es-tomate'],
    ['炒青菜', 'chǎo qīngcài', 'Gebratenes grünes Gemüse', 'Mit Knoblauch. Was gerade frisch ist.', '', 0, 'es-gemuese'],
    ['蛋炒饭', 'dàn chǎofàn', 'Gebratener Reis mit Ei', 'Manchmal mit kleinen Schinkenwürfeln.', '', 0, 'es-chaofan'],
    ['米饭', 'mǐfàn', 'Reis', 'Musst du meist extra bestellen. Er kommt oft zuletzt.', '', 0, 'es-reis']
  ]
};
/* Tee: [Zeichen, Pinyin, Name, Text, Art, Koffein (1 = ja), Bild]. links: Stationen, die dazu passen. */
RF.tee = {
  peking: [
    ['茉莉花茶', 'mòlìhuāchá', 'Jasmintee', 'Der Tee der Pekinger. Grüner Tee, der den Duft frischer Jasminblüten aufgenommen hat.', 'Grüner Tee mit Blütenduft', 1, 'es-t-jasmin'],
    ['大碗茶', 'dàwǎnchá', 'Tee aus der großen Schale', 'Einfacher, kräftiger Tee. Früher tranken ihn Kutscher und Händler im Stehen am Straßenrand.', 'Meist Jasmintee', 1, 'es-t-schale'],
    ['龙井茶', 'lóngjǐngchá', 'Drachenbrunnentee', 'Flache Blätter, mild und ein wenig nussig. Er kommt aus Hangzhou und steht hier auf fast jeder guten Teekarte. Im März ist es meist noch die Ernte vom Vorjahr.', 'Grüner Tee', 1, 'es-t-longjing']
  ],
  datong: [
    ['苦荞茶', 'kǔqiáochá', 'Buchweizentee', 'Geröstete Körner, schmeckt nach Brot und Nüssen. Der bittere Buchweizen wächst auch im Umland von Datong.', 'Getreide, kein echter Tee', 0, 'es-t-kuqiao'],
    ['黄芪茶', 'huángqíchá', 'Tragantwurzeltee', 'Leicht süß und erdig. Die Wurzel stammt vom Hengshan, dem Berg am Hängenden Kloster, und gilt in China als Heilpflanze. Wer Medikamente nimmt oder schwanger ist, lässt ihn besser weg.', 'Wurzel, kein echter Tee', 0, ''],
    ['咸奶茶', 'xián nǎichá', 'Salziger Milchtee', 'Schwarzer Ziegeltee mit Milch und Salz, wie ihn die Mongolen trinken. Die Innere Mongolei beginnt gleich hinter der Großen Mauer. Such ihn in mongolischen Lokalen.', 'Dunkler Tee mit Milch', 1, 'es-t-milch']
  ],
  xian: [
    ['泾阳茯茶', 'Jīngyáng fúchá', 'Fu-Tee aus Jingyang', 'Zu einem Ziegel gepresst und nachgereift, mild und dunkel. Er stammt aus einem Ort gleich nördlich von Xi’an und passt gut zu fettem Lamm. Die gelben Punkte darin heißen „goldene Blüten“. Das ist ein Edelpilz und gewollt.', 'Dunkler Tee', 1, 'es-t-fu'],
    ['八宝茶', 'bābǎochá', 'Tee der acht Schätze', 'Mit Datteln, Goji-Beeren, Trockenfrüchten und Kandiszucker. Vor allem die muslimischen Hui trinken ihn. Er schmeckt süß.', 'Tee mit Früchten', 1, 'es-t-babao'],
    ['汉中仙毫', 'Hànzhōng xiānháo', 'Grüner Tee aus Hanzhong', 'Zart und frisch. Er wächst im Süden der Provinz, hinter dem Qinling-Gebirge.', 'Grüner Tee', 1, '']
  ],
  chengdu: [
    ['碧潭飘雪', 'bìtán piāoxuě', '„Schnee auf grünem Teich“', 'Jasmintee, bei dem weiße Blüten obenauf schwimmen. Der Klassiker im Teehaus.', 'Grüner Tee mit Blütenduft', 1, ''],
    ['竹叶青', 'zhúyèqīng', 'Bambusblatt-Tee', 'Schlanke Knospen vom Berg Emei, die im Glas senkrecht stehen. Mit Bambus hat er nur die Form gemeinsam. In Shanxi heißt ein Kräuterschnaps genauso.', 'Grüner Tee', 1, 'es-t-zhuyeqing'],
    ['蒙顶甘露', 'Méngdǐng gānlù', '„Süßer Tau“ vom Mengding', 'Kleine, gerollte Blätter mit weißem Flaum. Weich und leicht süß. Er kommt von dem Teeberg, der auf deiner Route liegt.', 'Grüner Tee', 1, ''],
    ['蒙顶黄芽', 'Méngdǐng huángyá', 'Gelber Tee vom Mengding', 'Reift ein paar Tage warm verpackt und verliert so alles Herbe. Selten und teurer.', 'Gelber Tee', 1, 'es-t-huangya']
  ],
  ueberall: [
    ['绿茶', 'lǜchá', 'Grüner Tee', 'Frisch und leicht herb. Der häufigste Tee in China.', 'Grüner Tee', 1, 'te-gaiwan'],
    ['红茶', 'hóngchá', '„Roter Tee“, unser Schwarztee', 'Er heißt nach der Farbe in der Tasse. Man trinkt ihn ohne Milch.', 'Schwarzer Tee', 1, 'es-t-schwarz'],
    ['乌龙茶', 'wūlóngchá', 'Oolong', 'Halb grün, halb dunkel, oft blumig. Wird viele Male aufgegossen.', 'Oolong', 1, 'es-t-oolong'],
    ['普洱茶', 'pǔ’ěrchá', 'Pu-Erh', 'Aus Yunnan. Dunkel, weich und erdig, gern nach schwerem Essen.', 'Dunkler Tee', 1, 'es-t-puer'],
    ['菊花茶', 'júhuāchá', 'Chrysanthementee', 'Nur Blüten und heißes Wasser, manchmal mit Kandis. Gut am Abend.', 'Blüten, kein echter Tee', 0, 'es-t-chrys'],
    ['珍珠奶茶', 'zhēnzhū nǎichá', 'Milchtee mit Perlen', 'Kalt oder warm, mit Kugeln aus Tapioka. Ab Werk sehr süß. „Wútáng“ (无糖) heißt ohne Zucker, „shǎotáng“ (少糖) mit wenig.', 'Schwarzer Tee mit Milch', 1, 'es-t-bubble']
  ],
  links: { chengdu: [['te-schale', 'So trinkst du aus der Deckelschale', 'Station in den Teehäusern'], ['mengdingshan', 'Teeberg Mengdingshan', 'Wo der Süße Tau wächst'], ['md-sorten', 'Ein Busch, sechs Farben', 'Warum es so viele Tees gibt']] },
  regeln: [
    ['Bestellen', 'Such dir eine Sorte aus und frag vorher nach dem Preis. Sagst du nur „chá“, bekommst du meist den einfachen Haustee.'],
    ['Nachgießen', 'Die Blätter bleiben in der Kanne oder Schale. Man gießt mehrmals heißes Wasser nach, im Teehaus gehört das zum Preis.'],
    ['Danke sagen', 'Schenkt dir jemand ein, klopf mit zwei Fingern leicht auf den Tisch.'],
    ['Vorsicht', 'Laden dich Fremde auf der Straße zu einer Teezeremonie ein, geh nicht mit. Das ist eine bekannte Masche, vor allem in Peking. Am Ende steht eine sehr hohe Rechnung.']
  ],
  saetze: [
    ['来一壶茶。', 'lái yì hú chá', 'Eine Kanne Tee, bitte'],
    ['来一杯茶。', 'lái yì bēi chá', 'Eine Tasse Tee, bitte'],
    ['请加点热水。', 'qǐng jiā diǎn rèshuǐ', 'Bitte heißes Wasser nachgießen'],
    ['多少钱？', 'duōshao qián', 'Was kostet das?'],
    ['有没有不含咖啡因的茶？', 'yǒu méiyǒu bù hán kāfēiyīn de chá', 'Haben Sie Tee ohne Koffein?'],
    ['不要糖。', 'bú yào táng', 'Ohne Zucker']
  ]
};
/* Zeichen, an denen man auf jeder Karte etwas erkennt */
RF.zeichen = [['牛', 'niú', 'Rind'], ['羊', 'yáng', 'Lamm'], ['猪', 'zhū', 'Schwein'], ['鸡', 'jī', 'Huhn'], ['鸭', 'yā', 'Ente'], ['鱼', 'yú', 'Fisch'], ['虾', 'xiā', 'Garnele'], ['兔', 'tù', 'Kaninchen'], ['杂', 'zá', 'Innereien'],
  ['蛋', 'dàn', 'Ei'], ['豆腐', 'dòufu', 'Tofu'], ['花生', 'huāshēng', 'Erdnuss'], ['面', 'miàn', 'Nudeln'], ['饭', 'fàn', 'Reis'], ['汤', 'tāng', 'Suppe'], ['素', 'sù', 'ohne Fleisch'], ['辣', 'là', 'scharf'], ['麻', 'má', 'betäubend']];

/* Schnellzug und U-Bahn: [Überschrift, Text, [Zeichen, Pinyin, Bedeutung]…] */
RF.fahren = {
  zug: [
    ['Karte kaufen', 'Über die App oder Seite von 12306 (gibt es auf Englisch) oder über Trip.com. Bei 12306 musst du deinen Reisepass vorher prüfen lassen, das kann einige Tage dauern. Der Verkauf beginnt etwa zwei Wochen vor der Fahrt. Achte auf den Namen des Bahnhofs, große Städte haben mehrere.'],
    ['Ankommen und Kontrolle', 'Sei eine Stunde vorher da, in Peking eher anderthalb. Dein Reisepass ist die Fahrkarte. Am Eingang geh zur Spur mit Personal, die Automaten lesen meist nur chinesische Ausweise. Danach laufen die Taschen durch ein Röntgengerät.', ['进站口', 'jìnzhànkǒu', 'Eingang'], ['人工通道', 'réngōng tōngdào', 'Spur mit Personal']],
    ['Wartesaal finden', 'Such auf der Anzeigetafel deine Zugnummer, zum Beispiel G2515. Dahinter stehen Wartesaal und Sperre.', ['车次', 'chēcì', 'Zugnummer'], ['候车室', 'hòuchēshì', 'Wartesaal'], ['检票口', 'jiǎnpiàokǒu', 'Sperre']],
    ['Einsteigen', 'Die Sperre öffnet etwa 15 bis 30 Minuten vor der Abfahrt und schließt einige Minuten vorher. Auch hier hilft das Personal mit dem Reisepass. Auf dem Bahnsteig steht die Wagennummer am Boden. Der Zug hält oft nur kurz.', ['车厢', 'chēxiāng', 'Wagen'], ['座位', 'zuòwèi', 'Sitzplatz']],
    ['Aussteigen', 'Behalt den Reisepass griffbereit. Du brauchst ihn manchmal noch einmal am Ausgang. Folge dann den Schildern zu Metro oder Taxi.', ['出站口', 'chūzhànkǒu', 'Ausgang'], ['出租车', 'chūzūchē', 'Taxi'], ['地铁', 'dìtiě', 'U-Bahn']]
  ],
  metro: [
    ['Taschen durchleuchten', 'An jeder Station gibt es eine kurze Kontrolle. Leg die Tasche auf das Band. Getränke musst du manchmal zeigen.'],
    ['Bezahlen', 'Peking: Halt deine Kreditkarte an die Sperre (Visa, Mastercard, Amex, JCB). Chengdu: Das geht seit Juli 2025 ebenso. Xi’an: Ausländische Karten nahmen im November 2026 nur die Schalter einiger Stationen. Überall sonst: Alipay oder WeChat, dort „Transport“ wählen und den Code zeigen.'],
    ['Richtung finden', 'Auf den Schildern steht immer die Endstation. Stationsnamen gibt es auch in lateinischer Schrift.', ['开往', 'kāiwǎng', 'Richtung'], ['换乘', 'huànchéng', 'Umsteigen']],
    ['Mitfahren', 'Meide 7:30 bis 9 Uhr und 17:30 bis 19 Uhr. Die Ansagen kommen auch auf Englisch. Der letzte Zug fährt oft schon zwischen 22:30 und 23 Uhr.'],
    ['Hinaus', 'Benutz dieselbe Karte oder denselben Code wie am Eingang. Die Ausgänge haben Buchstaben, zum Beispiel Exit C. Der richtige spart oft zehn Minuten Weg.', ['出口', 'chūkǒu', 'Ausgang']]
  ]
};
