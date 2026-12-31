/* Städte in Reisereihenfolge, ihre Orte und allgemeine Hinweise. Orte ohne eigene Inhaltsdatei gelten als „in Arbeit“. */
RF.stadt({
  id: 'peking', n: 'Peking', hz: '北京', py: 'Běijīng', farbe: '#9b2a1c', stoff: 'Rot wie die Palastmauern', bild: 'vs-jingshan',
  k: 'Hauptstadt der Ming, der Qing und der Volksrepublik. Alles Wichtige liegt auf einer Linie.',
  orte: [
    ['verbotene-stadt', 'Verbotene Stadt', '故宫'], ['himmelstempel', 'Himmelstempel mit Himmelsaltar', '天坛'], ['sommerpalast', 'Sommerpalast', '颐和园'],
    ['grosse-mauer', 'Große Mauer', '长城'], ['hutongs', 'Hutongs', '胡同'], ['tiananmen', 'Tian’anmen-Platz', '天安门广场'], ['lamatempel', 'Lamatempel und Konfuziustempel', '雍和宫'],
  ],
  stationen: [{
    id: 'peking-ueberblick', n: 'Peking verstehen', hz: '北京', py: 'Běijīng', bild: ['vs-daecher'], wo: 'Zum Einstieg, am besten schon im Flugzeug.',
    t: [
      'Der Name {Peking|北京|Běijīng} bedeutet schlicht nördliche Hauptstadt. Das klingt selbstverständlich, ist es aber nicht. Die Stadt liegt am Rand: kein großer Fluss, trockene Winter, im Frühjahr Staub aus der Steppe. Bis zur Großen Mauer ist es kaum eine Autostunde. Wer China von hier aus regiert, sitzt direkt hinter der Tür zum Norden.',
      'Genau deshalb wurde Peking Hauptstadt. Die mächtigsten Gegner Chinas kamen aus der Steppe, und zweimal zogen sie selbst hier ein. Im 13. Jahrhundert baute der Mongole {Kublai Khan|忽必烈|Hūbìliè} an dieser Stelle seine Residenz. Die Ming vertrieben die Mongolen und regierten zunächst in Nanjing, bis Kaiser Yongle die Hauptstadt um 1420 hierher zurückholte. 1644 kamen die Mandschu, wieder ein Volk aus dem Norden. Sie übernahmen den Palast fast unverändert.',
      'Am besten verstehst du Peking als Schachtel in einer Schachtel. Innen der Palast. Darum die Kaiserstadt mit Seen, Speichern und Werkstätten. Darum die Wohnstadt mit ihren grauen Gassen, den {Hutongs|胡同|hútòng}. Und außen eine gewaltige Stadtmauer. Die Mauer wurde im 20. Jahrhundert größtenteils abgerissen, unter ihr fährt heute die U-Bahn-Linie 2. An ihren Stationen erkennst du die alten Tore. Alles, was auf „men“ endet, war eines, denn „men“ heißt Tor.',
      'Mitten hindurch läuft von Süden nach Norden die Zentralachse, knapp acht Kilometer lang. Auf ihr liegen der {Tian’anmen|天安门|Tiān’ānmén}-Platz, die Verbotene Stadt, der Kohlehügel und der Trommelturm. Der Himmelstempel liegt gleich daneben.',
      'Heute leben hier rund zweiundzwanzig Millionen Menschen. Zwischen sechsspurigen Straßen und Glastürmen wirkt die Stadt manchmal abweisend. Dann bieg einfach in eine Gasse ein. Nach fünfzig Metern hörst du Vögel in Käfigen, jemand schält Knoblauch, und zwei alte Herren streiten über einen Schachzug.',
    ],
    schau: 'Nimm als Kompass die Mittelachse: Fast jede Sehenswürdigkeit liegt auf ihr, östlich oder westlich davon.',
    f: [['Einwohner', 'rund 22 Millionen'], ['Hauptstadt', 'mit Unterbrechungen seit dem 13. Jahrhundert']],
    zeit: [['ereignis-kublai', 'Kublai Khan'], ['ereignis-yongle', 'Kaiser Yongle'], ['ereignis-mingfall', 'Das Jahr 1644']],
  }],
  tipps: [
    ['Zeitplan', 'Vier bis fünf Tage. Tag 1: Tian’anmen-Platz, Verbotene Stadt, Kohlehügel. Tag 2: Große Mauer. Tag 3: Himmelstempel am Morgen, danach Lamatempel und Konfuziustempel. Tag 4: Sommerpalast, am Abend die Hutongs. Ein fünfter Tag ist Reserve für schlechtes Wetter oder ausverkaufte Karten.'],
    ['Montags', 'Zu sind die Verbotene Stadt, das Mao-Mausoleum und der Konfuziustempel, dazu ganz oder teilweise die Hallen im Himmelstempel. Gut für den Montag: die Große Mauer, der Sommerpalast oder die Hutongs.'],
    ['Wetter im März', 'Tagsüber meist um 10 bis 15 Grad, nachts nahe null. Trocken und windig, manchmal mit Staub aus der Steppe. Nimm eine Jacke, Lippenpflege und eine Maske mit.'],
    ['Anfang März', 'Dann tagt der Nationale Volkskongress. Rund um den Tian’anmen-Platz gibt es mehr Kontrollen und kurzfristige Sperrungen. Plan dort etwas Luft ein.'],
    ['Essen', 'Peking-Ente mit dünnen Pfannkuchen, Zhajiangmian (Nudeln mit dunkler Sojabohnenpaste), Lammfeuertopf aus dem Kupferkessel und morgens Jianbing, ein gefüllter Crêpe von der Straße.'],
  ],
});
RF.stadt({ id: 'datong', n: 'Datong', hz: '大同', py: 'Dàtóng', farbe: '#8a6a3b', stoff: 'Sandstein wie die Buddhas von Yungang', bild: 'yu-buddha20', k: 'Hauptstadt eines Steppenvolks, das Buddhas in den Fels schlug.',
  orte: [['yungang', 'Yungang-Grotten', '云冈石窟'], ['haengendes-kloster', 'Hängendes Kloster', '悬空寺'], ['datong-altstadt', 'Altstadt von Datong', '大同古城'], ['yingxian-pagode', 'Holzpagode von Yingxian', '应县木塔']],
  stationen: [{
    id: 'datong-ueberblick', n: 'Datong verstehen', hz: '大同', py: 'Dàtóng', bild: ['da-luft'], wo: 'Im Zug von Peking, kurz hinter den Bergen.',
    t: [
      'Der Zug fährt aus Peking hinaus, durch Tunnel und Berge, und auf der anderen Seite ist alles anders. Die Erde ist gelb, die Luft trocken, der Himmel weit. {Datong|大同|Dàtóng} liegt auf über tausend Metern Höhe, zwischen zwei Linien der Großen Mauer. Hier treffen sich zwei Welten: im Süden die Bauern, im Norden die Reiter der Steppe.',
      'Meistens war das ein Problem. Für ein Volk aber war es genau der richtige Platz. Die {Tuoba|拓跋|Tuòbá} kamen als Nomaden aus dem Norden und machten diesen Ort 398 zu ihrer Hauptstadt. Von hier aus eroberten sie ganz Nordchina. Fast hundert Jahre lang war das heutige Datong eine der wichtigsten Städte Asiens. Aus dieser Zeit stammen die Grotten von Yungang.',
      'Dann zog der Hof weg. Gut fünfhundert Jahre später kamen die nächsten Reiter, die Kitan, und nach ihnen die Jurchen. Beide machten Datong zu einer ihrer Nebenhauptstädte. Ihnen verdankst du einige der ältesten Holzbauten Chinas.',
      'Unter den Ming wurde es eine Garnison, im 20. Jahrhundert die Stadt der Kohle. Lange hieß es, hier sei sogar der Schnee schwarz. Das ist vorbei.',
      'Datong ist kein Ort, an dem dir alles glatt serviert wird. Dafür stehst du hier vor Dingen, für die andere um die halbe Welt fliegen, und manchmal bist du mit ihnen fast allein.',
    ],
    schau: 'Achte auf alles, was nicht nach dem China der Postkarten aussieht: Steppengesichter, Lammfleisch, breite Straßen und viel Wind.',
    f: [['Hauptstadt der Nördlichen Wei', '398 bis 494'], ['Höhe', 'über 1.000 Meter']], zeit: [['ereignis-yungang', 'Die Buddhas von Yungang'], ['ereignis-xiaowen', 'Der Umzug nach Luoyang'], ['ereignis-liaogr', 'Die Kitan']],
  }],
  tipps: [
    ['Anreise', 'Mit dem Schnellzug ab Peking in knapp zwei bis zweieinhalb Stunden. Die meisten Züge halten am Bahnhof Datong Nan im Süden der Stadt.'],
    ['Zeitplan', 'Zwei volle Tage reichen gut: einer für Yungang und die Altstadt, einer für das Hängende Kloster und die Holzpagode.'],
    ['Wetter im März', 'Kälter als in Peking. Nachts deutlich unter null, tagsüber oft um 5 bis 10 Grad, dazu Wind und Staub.'],
    ['Essen', 'Daoxiao Mian, die mit dem Messer geschnittenen Nudeln, Shaomai mit Lamm und Youmian, Nudeln aus Hafermehl. Und zu allem Essig.'],
  ],
});
RF.stadt({ id: 'xian', n: 'Xi’an', hz: '西安', py: 'Xī’ān', farbe: '#7a4a35', stoff: 'Gebrannter Ton wie die Armee', bild: 'tk-reihe', k: 'Anfang der Seidenstraße und Hauptstadt von Qin, Han und Tang.',
  orte: [['terrakotta-armee', 'Terrakotta-Armee', '兵马俑'], ['shaanxi-museum', 'Historisches Museum Shaanxi', '陕西历史博物馆'], ['muslimisches-viertel', 'Muslimisches Viertel', '回民街'], ['stadtmauer-xian', 'Stadtmauer', '西安城墙'], ['stelenwald', 'Stelenwald', '碑林'], ['wildganspagode', 'Große Wildganspagode', '大雁塔'], ['han-yangling', 'Han Yangling', '汉阳陵']],
  stationen: [{
    id: 'xian-ueberblick', n: 'Xi’an verstehen', hz: '西安', py: 'Xī’ān', bild: ['sx-mauer'], wo: 'Auf dem Weg in die Stadt.',
    t: [
      '{Xi’an|西安|Xī’ān} heißt Frieden im Westen. Doch der Name, bei dem Chinesen glänzende Augen bekommen, ist ein anderer: {Chang’an|长安|Cháng’ān}, langer Frieden. So hieß die Stadt, als sie die Mitte der Welt war.',
      'Stell dir drei Schichten vor. Ganz unten liegt Qin. 221 v. Chr. vereinte der Erste Kaiser von hier aus das Land, und seine Tonsoldaten bewachen ihn bis heute. Darüber liegt Han. Von hier brach um 138 v. Chr. der Gesandte {Zhang Qian|张骞|Zhāng Qiān} nach Westen auf, und aus seinem Weg wurde die Seidenstraße. Nach dieser Dynastie nennt sich heute die größte Volksgruppe Chinas: Han.',
      'Die dritte Schicht ist die strahlendste. Unter den Tang, zwischen 618 und 907, lebten hier vielleicht eine Million Menschen, unter ihnen Perser, Türken, Koreaner und Japaner. Kaiserliche Prüfungen, Poesie, Polo, persischer Wein. In Japan baute man Kyoto nach dem Grundriss dieser Stadt.',
      '904 ließ ein General die Paläste abreißen und das Holz auf dem Fluss davonflößen. Danach wurde aus der Weltstadt eine Provinzstadt. Die Mauer, die du heute siehst, umschließt nur etwa ein Siebtel der alten Fläche.',
      'Trotzdem hat Xi’an etwas behalten. Es ist hier bodenständiger als in Peking, lauter, würziger. Und bei fast jeder Baugrube steht ein Archäologe daneben.',
    ],
    schau: 'Vieles, was nach Tang aussieht, ist neu gebaut. Die echten Tang-Bauten erkennst du leicht: Es sind die beiden Wildganspagoden.',
    f: [['Hauptstadt', 'mit Unterbrechungen über 1.000 Jahre'], ['Einwohner', 'rund 13 Millionen']], zeit: [['ereignis-einigung', 'Der Erste Kaiser'], ['ereignis-zhangqian', 'Zhang Qian öffnet den Westen'], ['ereignis-changan', 'Chang’an, die Weltstadt'], ['ereignis-xian1936', 'Der Präsident wird entführt']],
  }],
  tipps: [
    ['Anreise', 'Ab Datong fahren direkte Schnellzüge. Der schnellste brauchte im November 2026 knapp fünf Stunden, andere bis zu sechs. Mit dem Weg zum Flughafen ist ein Flug kaum schneller. Prüf den Fahrplan früh, es gibt nur wenige direkte Züge am Tag, und Ende Dezember 2026 hat er gewechselt.'],
    ['Zeitplan', 'Drei Tage sind gut: einer für die Terrakotta-Armee, einer für Museum und Wildganspagode, einer für Stadtmauer, Stelenwald und Muslimisches Viertel. Mit einem vierten Tag lohnt sich Han Yangling, das Grab mit den kleinen Tonfiguren.'],
    ['Wetter im März', 'Tagsüber meist 10 bis 17 Grad, nachts um 5. Es wird Frühling, Ende März blühen die Kirschbäume am Tempel Qinglong.'],
    ['Essen', 'Roujiamo, Yangrou Paomo, Biangbiang-Nudeln und Liangpi, kalte Nudeln mit Chili-Öl. Im Muslimischen Viertel ohne Schweinefleisch.'],
  ],
});
RF.stadt({ id: 'chengdu', n: 'Chengdu', hz: '成都', py: 'Chéngdū', farbe: '#3d6b45', stoff: 'Grün wie Bambus und junger Tee', bild: 'te-heming', k: 'Tee, Pandas und die rätselhaftesten Bronzemasken der Welt.',
  orte: [['pandas', 'Pandas', '大熊猫基地'], ['teehaeuser', 'Teehäuser', '茶馆'], ['mengdingshan', 'Teeberg Mengdingshan', '蒙顶山'], ['sanxingdui', 'Sanxingdui-Museum', '三星堆'], ['dujiangyan', 'Bewässerungswerk Dujiangyan', '都江堰']],
  stationen: [{
    id: 'chengdu-ueberblick', n: 'Chengdu verstehen', hz: '成都', py: 'Chéngdū', bild: ['cd-stadt'], wo: 'Im Zug von Xi’an, nach den vielen Tunneln.',
    t: [
      'Drei bis vier Stunden braucht der Schnellzug von Xi’an, und er fährt fast nur durch Berge. Der Dichter {Li Bai|李白|Lǐ Bái} schrieb über diesen Weg, er sei schwerer als der Aufstieg in den blauen Himmel. Genau das ist der Schlüssel zu {Chengdu|成都|Chéngdū}. Ringsum Gebirge, in der Mitte eine fruchtbare Ebene. Man kam schwer hinein, und wer drin war, hatte es gut.',
      'Hier entstand vor über dreitausend Jahren eine eigene Kultur, von der im Norden kaum jemand wusste. Du triffst sie in Sanxingdui. 316 v. Chr. eroberte Qin das Land und baute kurz darauf das Bewässerungswerk von Dujiangyan. Seitdem heißt Sichuan das Land des Überflusses.',
      'Wenn im Norden alles zusammenbrach, floh man hierher. Im 3. Jahrhundert regierte {Liu Bei|刘备|Liú Bèi} hier eines der Drei Reiche. 756 kam der Tang-Kaiser auf der Flucht vor den Rebellen, und wenig später der Dichter {Du Fu|杜甫|Dù Fǔ}, der sich hier eine Hütte mit Strohdach baute. Und um das Jahr 1000 druckten Händler in dieser Stadt das erste Papiergeld der Welt.',
      'Heute wohnen hier über zwanzig Millionen Menschen. Trotzdem sagt man: Komm als junger Mensch nicht nach Chengdu, sonst willst du nie wieder weg. Das Essen ist scharf, der Tee ist heiß, und Eile gilt als schlechtes Benehmen.',
    ],
    schau: 'Kau einmal ein einzelnes Korn Sichuanpfeffer. Er ist nicht scharf, er kribbelt und macht die Lippen taub.',
    f: [['Einwohner', 'über 20 Millionen'], ['Beiname', 'Land des Überflusses']], zeit: [['ereignis-masken', 'Die Masken von Sanxingdui'], ['ereignis-dreireiche', 'Drei Kaiser zugleich'], ['ereignis-papiergeld', 'Das erste staatliche Papiergeld'], ['ereignis-anlushan', 'Die Flucht des Kaisers']],
  }],
  tipps: [
    ['Anreise', 'Schnellzug ab Xi’an in drei bis vier Stunden, mehrmals täglich.'],
    ['Zeitplan', 'Vier Tage: Pandas und Teehäuser, Sanxingdui, Dujiangyan, dazu ein ganzer Tag für den Teeberg Mengdingshan.'],
    ['Wetter im März', 'Mild und grau, 10 bis 18 Grad, oft ein wenig Regen. Rapsfelder und Pfirsichbäume blühen.'],
    ['Essen', 'Mapo Doufu, Dandan Mian, Feuertopf. „Wēilà“ heißt leicht scharf und ist oft immer noch ziemlich scharf. Für Feuertopf gibt es Kessel mit einer milden Hälfte.'],
    ['Noch mehr Zeit?', 'Die Strohhütte des Dichters Du Fu, der Wuhou-Tempel für die Helden der Drei Reiche oder der Riesenbuddha von Leshan, eine gute Zugstunde entfernt.'],
  ],
});
RF.hinweise = {
  saetze: [['Guten Tag', '你好', 'Nǐ hǎo'], ['Danke', '谢谢', 'Xièxie'], ['Wie viel kostet das?', '多少钱？', 'Duōshao qián?'], ['Nicht scharf, bitte', '不要辣', 'Bú yào là'], ['Ich möchte dieses', '我要这个', 'Wǒ yào zhège'], ['Wo ist die Toilette?', '洗手间在哪里？', 'Xǐshǒujiān zài nǎli?'], ['Die Rechnung, bitte', '买单', 'Mǎidān']],
};
