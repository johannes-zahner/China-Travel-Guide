/* Ereignisse, Teil 2: 589 bis 1644. Aufbau siehe daten-ereignisse-1.js */
{
  const E = CH.E;

  /* ---- Sui und Tang ---- */
  E('sui', 589, 0, 1, 'pol', 'China ist wieder eins', '隋朝统一', 'Suí cháo tǒngyī', [32.06, 118.8],
    'Nach fast vier Jahrhunderten fällt der Süden an den Norden.',
    'Yang Jian, General aus einer Mischfamilie des Nordens, hat sich 581 zum Kaiser gemacht.',
    'Er baut eine Flotte, lässt Hunderttausende Flugblätter mit den Sünden des Südkaisers verteilen und nimmt Nanjing fast kampflos. Der letzte Chen-Kaiser versteckt sich in einem Brunnen.',
    'Einheitliche Gesetze, Münzen und Bezirke. Wie einst die Qin schaffen die Sui das Gerüst für eine lange Dynastie nach ihnen.',
    { w: 'Sui-Dynastie', zu: { kanal: 'Nord und Süd müssen verbunden werden', pruefung: 'Der Kaiser will vom Adel unabhängig werden' } });
  E('kanal', 605, 610, 1, 'erf', 'Der Kaiserkanal', '大运河', 'Dà Yùnhé', [33.6, 119.1],
    'Die längste künstliche Wasserstraße der Welt verbindet Nord und Süd.',
    'Die Hauptstadt liegt im Norden, der Reis wächst im Süden, und alle großen Flüsse fließen von West nach Ost.',
    'Kaiser Yang lässt ältere Kanäle verbinden, mit Millionen Zwangsarbeitern, von Hangzhou über Luoyang bis in die Nähe von Peking. Zur Eröffnung reist er mit Drachenbooten, die von Menschen gezogen werden.',
    'Das Volk hasst ihn dafür, doch alle späteren Dynastien leben davon. Teile sind bis heute in Betrieb.',
    { w: 'Kaiserkanal', bild: 'kanal', zu: { goguryeo: 'Nachschub für den Krieg im Norden', tanggr: 'Zwangsarbeit führt zum Aufstand', changan: 'Der Süden ernährt die Hauptstadt' } });
  E('pruefung', 605, 0, 1, 'all', 'Die Beamtenprüfung', '科举', 'kējǔ', [34.68, 112.45],
    'Wer regieren will, muss lernen, nicht nur erben.',
    'Kaiser wollen Beamte, die ihnen verpflichtet sind und nicht ihrem Clan.',
    'Die Sui beginnen mit Prüfungen, unter Kaiserin Wu und vor allem den Song werden sie zum Hauptweg ins Amt. Geprüft werden Klassiker, Dichtung und Staatsfragen, tagelang in engen Zellen.',
    'Jungen im ganzen Reich lernen dieselben Texte. Das hält China kulturell zusammen, auch in Zeiten der Teilung. Frauen bleiben ausgeschlossen.',
    { ca: 1, w: 'Chinesische Beamtenprüfung', bild: 'pruefung', zu: { wuzetian: 'Sie fördert Aufsteiger', zhuxi: 'Seine Kommentare werden Pflichtstoff', pruefungsende: '1300 Jahre später abgeschafft' } });
  E('goguryeo', 612, 0, 3, 'pol', 'Desaster in Korea', '隋征高句丽', 'Suí zhēng Gāogōulí', [40.6, 124.5],
    'Eine Million Mann, kaum Heimkehrer.',
    'Kaiser Yang will das Reich Goguryeo unterwerfen, das bis in die Mandschurei reicht.',
    'Laut Chronik zieht ein Heer von über einer Million Mann los. Am Salsu-Fluss lockt General Eulji Mundeok die Truppen in eine Falle. Zwei weitere Feldzüge scheitern.',
    'Deserteure und Bauern erheben sich. 618 wird der Kaiser von der eigenen Garde ermordet.', { w: 'Goguryeo', zu: { tanggr: 'Die Sui stürzen' } });
  E('tanggr', 618, 626, 2, 'pol', 'Die Tang und ein Brudermord', '玄武门之变', 'Xuánwǔmén zhī biàn', [34.28, 108.95],
    'Der beste Kaiser Chinas beginnt mit einem Verbrechen.',
    'Der Gouverneur Li Yuan nutzt das Chaos und gründet 618 die Tang. Sein zweiter Sohn Li Shimin gewinnt die Schlachten, ist aber nicht der Erbe.',
    '626 lauert er seinen Brüdern am Xuanwu-Tor auf und tötet sie. Der Vater dankt wenig später ab. Li Shimin wird Kaiser Taizong.',
    'Er hört auf Kritiker, senkt Lasten und gilt als Musterkaiser. Seine Gespräche mit den Ministern liest man bis heute als Führungshandbuch.',
    { w: 'Tang Taizong', bild: 'taizong', zu: { himmelskhan: 'Taizong wendet sich der Steppe zu' } });
  E('himmelskhan', 630, 0, 3, 'pol', 'Der Himmlische Khan', '天可汗', 'Tiān Kèhán', [41.8, 111.0],
    'Ein Kaiser Chinas wird auch Herr der Steppe.',
    'Die Osttürken standen 626 noch kurz vor der Hauptstadt.',
    'Taizong nutzt Schneewinter und Streit unter den Türken und nimmt ihren Khan gefangen. Die Stämme geben ihm den Titel „Himmlischer Khan“.',
    'Die Tang reichen bald bis Zentralasien. Sie regieren die Steppe mit, statt sich hinter Mauern zu verstecken.', { w: 'Tang Taizong', zu: { changan: 'Sichere Wege nach Westen', talas: 'Die Expansion stößt an Grenzen' } });
  E('nestorianer', 635, 0, 3, 'phi', 'Christen in Chang’an', '景教', 'Jǐngjiào', [34.26, 108.94],
    'Neunhundert Jahre vor den Jesuiten erreicht das Christentum China.',
    'Die Seidenstraße bringt Religionen mit: Manichäer, Zoroastrier, Muslime, Christen.',
    'Der Mönch Alopen aus Persien darf die „Leuchtende Religion“ lehren. Eine Stele von 781 erzählt davon auf Chinesisch und Syrisch.',
    'Mit dem Verbot fremder Religionen 845 verschwindet die Gemeinde weitgehend. Die Stele steht im Stelenwald von Xi’an.', { w: 'Nestorianische Stele' });
  E('xuanzang', 629, 645, 1, 'phi', 'Xuanzangs Reise nach Westen', '玄奘西行', 'Xuánzàng xī xíng', [34.22, 108.96],
    'Ein Mönch holt heimlich die heiligen Schriften aus Indien.',
    'Die chinesischen Übersetzungen widersprechen sich.',
    'Trotz Ausreiseverbot zieht Xuanzang durch Wüste und Hochgebirge, studiert in Nalanda und kehrt nach rund 16 Jahren mit 657 Texten zurück. Der Kaiser empfängt ihn mit Ehren.',
    'Für die Schriften entsteht die Große Wildganspagode in Xi’an. Aus der Reise wird der Roman mit dem Affenkönig.',
    { w: 'Xuanzang', bild: 'xuanzang', zu: { romane: 'Der Mönch und der Affenkönig', buddhverbot: 'Klöster werden reich und mächtig' } });
  E('wencheng', 641, 0, 3, 'pol', 'Eine Prinzessin für Tibet', '文成公主', 'Wénchéng gōngzhǔ', [29.65, 91.12],
    'Heiratspolitik zwischen zwei Großmächten.',
    'Songtsen Gampo greift an, um eine Tang-Braut zu bekommen.',
    'Prinzessin Wencheng reist nach Lhasa und bringt der Überlieferung nach eine Buddhastatue, Handwerker und Samen mit. Die Statue im Jokhang gilt als die heiligste Tibets.',
    'Zwei Jahrzehnte Frieden, dann Kriege um die Seidenstraße.',
    { w: 'Wen Cheng (Prinzessin)', peking: 'Peking stellt die Heirat als Beginn der tibetisch-chinesischen Einheit dar. Tibetische Quellen betonen, dass auch eine nepalesische Prinzessin kam und Tibet eigenständig war.' });
  E('wuzetian', 690, 705, 1, 'pol', 'Wu Zetian, Kaiserin aus eigenem Recht', '武则天', 'Wǔ Zétiān', [34.56, 112.47],
    'Die einzige Frau in über 2000 Jahren, die selbst den Kaisertitel trug.',
    'Als Konkubine zweier Kaiser steigt sie auf und regiert, als ihr Mann erkrankt.',
    '690 gründet sie ihre eigene Dynastie Zhou mit Hauptstadt Luoyang. Sie fördert Prüfungen, Landwirtschaft und Buddhismus und lässt Gegner von Spitzeln verfolgen.',
    'Mit über achtzig wird sie gestürzt. Konfuzianische Historiker malen sie als Monster, heute sieht man auch die fähige Politikerin. Der große Buddha von Longmen soll ihre Züge tragen.',
    { w: 'Wu Zetian', bild: 'longmen', zu: { changan: 'Sie hinterlässt ein stabiles Reich' } });
  E('changan', 742, 0, 1, 'all', 'Chang’an, Hauptstadt der Welt', '长安', 'Cháng’ān', [34.26, 108.94],
    'Vielleicht eine Million Menschen, Musik aus Kutscha, Wein aus Persien.',
    'Frieden, Kaiserkanal und Seidenstraße bringen unter Kaiser Xuanzong Reichtum.',
    '108 ummauerte Viertel im Schachbrett, ein Ost- und ein Westmarkt, Tempel vieler Religionen. Frauen reiten und spielen Polo. Abends schließen die Tore.',
    'Nara und Kyoto in Japan kopieren den Stadtplan. Die heutige Stadtmauer von Xi’an umfasst nur etwa ein Siebtel der Tang-Stadt.',
    { ca: 1, w: 'Chang’an', bild: 'tangpferd', zu: { libai: 'Die Stadt der Dichter', anlushan: 'Glanz macht sorglos' } });
  E('libai', 744, 0, 2, 'kun', 'Li Bai trifft Du Fu', '李白杜甫', 'Lǐ Bái, Dù Fǔ', [34.65, 112.43],
    'Die beiden größten Dichter Chinas begegnen sich.',
    'Dichten gehört zur Prüfung, zum Fest und zum Abschied. Jeder Gebildete kann es.',
    'Li Bai, der Trinker und Träumer, ist 43 und gerade vom Hof entlassen. Du Fu, der Ernste, ist 32. Sie wandern, trinken und schreiben einander Gedichte, dann sehen sie sich nie wieder.',
    'Li Bais Mondgedicht kennt in China jedes Kind. Du Fu wird zur Stimme der Leidenden im Bürgerkrieg.', { w: 'Li Bai', bild: 'libai', zu: { anlushan: 'Du Fu beschreibt den Krieg' } });
  E('talas', 751, 0, 2, 'pol', 'Schlacht am Talas', '怛罗斯之战', 'Dáluósī zhī zhàn', [42.52, 72.23],
    'China und das Kalifat stoßen in Zentralasien zusammen.',
    'Beide Reiche wollen die Städte der Seidenstraße.',
    'Verbündete Karluken wechseln die Seite, das Tang-Heer wird geschlagen. Unter den Gefangenen sollen Papiermacher gewesen sein.',
    'Der islamische Westen lernt um diese Zeit die Papierherstellung. Wichtiger für Chinas Rückzug ist aber der Bürgerkrieg vier Jahre später.', { w: 'Schlacht am Talas' });
  E('anlushan', 755, 763, 1, 'pol', 'Der Aufstand des An Lushan', '安史之乱', 'Ān Shǐ zhī luàn', [39.9, 116.4],
    'Ein Günstling des Kaisers zerbricht das goldene Zeitalter.',
    'Kaiser Xuanzong ist in die Konkubine Yang Guifei vernarrt und überlässt Grenzgenerälen ganze Heere. An Lushan, halb Sogdier, halb Türke, führt drei davon.',
    'Er nimmt beide Hauptstädte ein. Auf der Flucht zwingen die Soldaten den Kaiser, Yang Guifei töten zu lassen. Nur mit Hilfe der Uiguren siegen die Tang nach acht Jahren.',
    'Die Steuerlisten zählen danach zwei Drittel weniger Menschen, durch Tod, Flucht und zerfallene Verwaltung. Die Tang ziehen sich aus Zentralasien zurück, Fremde gelten nun als verdächtig.',
    { w: 'An-Lushan-Rebellion', bild: 'yangguifei', zu: { huangchao: 'Generäle regieren die Provinzen', buddhverbot: 'Das offene China verschließt sich' } });
  E('tee', 760, 0, 2, 'all', 'Lu Yu schreibt das Buch vom Tee', '茶经', 'Chájīng', [30.87, 120.1],
    'Aus Medizin wird das Nationalgetränk.',
    'Buddhistische Mönche trinken Tee, um beim Meditieren wach zu bleiben.',
    'Lu Yu beschreibt Anbau, Wasser, Geschirr und die richtige Haltung. Tee wird damals als Ziegel gepresst, zermahlen und gekocht.',
    'Der Staat besteuert Tee und tauscht ihn gegen Pferde aus Tibet. Tausend Jahre später wird Europas Teedurst zum Auslöser des Opiumkriegs.',
    { ca: 1, w: 'Chajing', zu: { macartney: 'Britannien zahlt Silber für Tee' } });
  E('buddhverbot', 845, 0, 2, 'phi', 'Kaiser Wuzong schließt die Klöster', '会昌灭佛', 'Huìchāng miè fó', [34.27, 108.95],
    'Der große Schlag gegen den Buddhismus.',
    'Klöster besitzen Land, zahlen keine Steuern und horten Metall. Der Kaiser ist überzeugter Daoist.',
    'Über 4600 Klöster werden zerstört, 260.000 Mönche und Nonnen in den Laienstand gezwungen, Glocken zu Münzen geschmolzen. Auch Christen und Manichäer trifft es.',
    'Der Buddhismus erholt sich, vor allem als Chan und Volksglaube, aber nie wieder als Macht im Staat.', { w: 'Tang Wuzong' , zu: { zhuxi: 'Konfuzianer füllen die geistige Lücke' } });
  E('pulver', 850, 0, 2, 'erf', 'Schießpulver aus Versehen', '火药', 'huǒyào', [34.0, 108.5],
    'Auf der Suche nach Unsterblichkeit finden Alchemisten Sprengstoff.',
    'Daoisten experimentieren mit Schwefel, Salpeter und Honig für Lebenselixiere.',
    'Ein Text aus dem 9. Jahrhundert warnt: Beim Mischen seien Hände und Bärte verbrannt und das Haus gleich mit.',
    'Die Song bauen daraus Feuerlanzen, Bomben und erste Raketen. Über Mongolen und Araber erreicht das Pulver im 13. Jahrhundert Europa.',
    { ca: 1, w: 'Schwarzpulver', zu: { yamen: 'Song und Mongolen kämpfen mit Bomben', opium1: 'Tausend Jahre später kommt es als Kanone zurück' } });
  E('buchdruck', 868, 0, 1, 'erf', 'Das älteste datierte gedruckte Buch', '金刚经', 'Jīngāng jīng', [40.04, 94.8],
    'Das Diamant-Sutra, rund 600 Jahre vor Gutenbergs Bibel.',
    'Buddhisten sammeln Verdienst, indem sie heilige Texte vervielfältigen.',
    'Jede Seite wird spiegelverkehrt in eine Holztafel geschnitten, eingefärbt und abgerieben. Am Ende steht, dass Wang Jie es für seine Eltern drucken ließ, „zur kostenlosen Verteilung“.',
    'Unter den Song werden Bücher billig. Mehr Menschen lesen, mehr bestehen Prüfungen. Das Original liegt in der British Library.',
    { w: 'Diamant-Sutra', bild: 'diamant', zu: { bisheng: 'Der nächste Schritt: einzelne Lettern', papiergeld: 'Auch Geldscheine werden gedruckt' } });
  E('huangchao', 875, 884, 2, 'pol', 'Ein durchgefallener Kandidat zerstört die Tang', '黄巢起义', 'Huáng Cháo qǐyì', [34.27, 108.95],
    'Der Salzschmuggler Huang Chao zieht durch ganz China.',
    'Dürre, Steuern und ein Staat, der seine Provinzen nicht mehr kontrolliert.',
    'Er plündert Kanton, wo viele ausländische Händler sterben, und nimmt 881 Chang’an ein. Ein Dichter klagt: „Auf den Himmelsstraßen tritt man auf die Knochen der Minister.“',
    'Der alte Adel ist ausgelöscht, die Stadt ruiniert. 907 setzt ein General den letzten Tang ab.', { w: 'Aufstand des Huang Chao', zu: { songgr: 'Fünfzig Jahre Generäle, dann die Song' } });

  /* ---- Song und Rivalen ---- */
  E('liaogr', 938, 0, 2, 'pol', 'Peking fällt an die Kitan', '燕云十六州', 'Yān Yún shíliù zhōu', [39.9, 116.4],
    'Sechzehn Bezirke, um die China 400 Jahre trauert.',
    'Ein General braucht Hilfe, um im Norden Kaiser zu werden.',
    'Shi Jingtang verspricht dem Kitan-Herrscher das Land um Peking und Datong und nennt ihn „Vater“. Die Kitan erhalten damit die Pässe, an denen man Reiter aufhalten könnte.',
    'Die nordchinesische Ebene liegt offen. Alle Kriege der Song gegen den Norden haben hier ihren Grund. Erst die Ming holen das Gebiet zurück.',
    { w: 'Spätere Jin-Dynastie (Fünf Dynastien)', zu: { chanyuan: 'Die Song versuchen es zurückzuholen' } });
  E('songgr', 960, 0, 1, 'pol', 'Ein Umtrunk beendet das Zeitalter der Generäle', '杯酒释兵权', 'bēi jiǔ shì bīngquán', [34.8, 114.35],
    'Zhao Kuangyin gründet die Song und entlässt seine Generäle beim Wein.',
    'Soldaten haben ihn selbst per Putsch zum Kaiser gemacht. Das soll keinem Zweiten gelingen.',
    'Beim Trinken fragt er die Kommandeure, was sie täten, wenn man ihnen den gelben Mantel umlegte. Am nächsten Tag bitten alle um den Ruhestand und bekommen reiche Güter.',
    'Zivilbeamte führen den Staat, Truppen und Generäle werden getrennt gehalten. Das verhindert Putsche und schwächt die Verteidigung.',
    { w: 'Song Taizu', bild: 'songtaizu', zu: { chanyuan: 'Schwaches Militär, teurer Frieden', bisheng: 'Eine Gesellschaft der Bücher', jingkang: 'Die Schwäche rächt sich' } });
  E('chanyuan', 1005, 0, 2, 'pol', 'Frieden kaufen in Chanyuan', '澶渊之盟', 'Chányuān zhī méng', [35.76, 115.03],
    'Zwei Kaiser nennen sich Brüder, einer zahlt.',
    'Die Kitan stehen nahe der Song-Hauptstadt, keiner kann siegen.',
    'Die Song zahlen jährlich 100.000 Unzen Silber und 200.000 Ballen Seide. Das ist viel weniger, als ein Krieg kosten würde.',
    'Über hundert Jahre Frieden und Handel. Aber China erkennt erstmals einen zweiten „Sohn des Himmels“ an.', { w: 'Liao-Dynastie', zu: { jingkang: 'Der Bruch des Friedens wird zum Fehler' } });
  E('papiergeld', 1024, 0, 1, 'han', 'Das erste staatliche Papiergeld', '交子', 'jiāozǐ', [30.66, 104.07],
    'In Chengdu ersetzt ein Zettel Kilos von Eisenmünzen.',
    'In Sichuan zahlt man mit schwerem Eisengeld. Kaufleute geben sich deshalb Quittungen.',
    'Der Staat übernimmt das private System und gibt Scheine mit fester Laufzeit und Deckung heraus.',
    'Handel wird leichter. Später drucken Song, Yuan und Ming zu viel, und das Geld verliert seinen Wert. Europa folgt erst im 17. Jahrhundert.',
    { w: 'Banknote', bild: 'papiergeld', zu: { polo: 'Marco Polo staunt über Geld aus Papier', pest: 'Inflation schwächt die Yuan', silber: 'Nach der Inflation will China Silber' } });
  E('bisheng', 1040, 0, 1, 'erf', 'Bewegliche Lettern', '活字印刷', 'huózì yìnshuā', [34.8, 114.35],
    'Der Handwerker Bi Sheng druckt mit einzelnen Zeichen aus Ton.',
    'Der Buchmarkt wächst, Holztafeln sind für jedes Buch neu zu schneiden.',
    'Er brennt Zeichen einzeln und setzt sie mit Wachs in einen Eisenrahmen. Wir wissen davon nur durch den Gelehrten Shen Kuo.',
    'Bei Tausenden Schriftzeichen bleibt der Holzdruck in China oft praktischer. Korea druckt im 13. Jahrhundert mit Metall, Gutenberg um 1450.', { ca: 1, w: 'Bi Sheng', zu: { shenkuo: 'Shen Kuo hält es fest' } });
  E('wanganshi', 1069, 0, 2, 'pol', 'Wang Anshis Neue Politik', '王安石变法', 'Wáng Ānshí biànfǎ', [34.8, 114.35],
    'Ein Kanzler will den Staat zum Kreditgeber der Bauern machen.',
    'Heer und Beamte verschlingen die Einnahmen, Bauern verschulden sich bei Wucherern.',
    'Staatskredite, neue Steuern, Milizen, Preiskontrollen. Konservative um den Historiker Sima Guang halten dagegen.',
    'Die Reformen werden mehrfach zurückgenommen und wieder eingeführt. Die Lagerkämpfe lähmen den Hof bis zu seinem Fall.', { w: 'Wang Anshi', zu: { jingkang: 'Ein zerstrittener Hof' } });
  E('shenkuo', 1088, 0, 2, 'erf', 'Kompass und „Traumbach-Gespräche“', '指南针', 'zhǐnánzhēn', [32.2, 119.45],
    'Shen Kuo beschreibt die Magnetnadel, und Schiffe finden den Weg.',
    'Lange dient der Magnet dem Feng Shui. Seefahrer brauchen Richtung auch bei Wolken.',
    'In seinem Notizbuch erklärt Shen Kuo, dass die Nadel nicht genau nach Süden zeigt. Er schreibt auch über Fossilien, Erdöl und Druck. Um 1119 ist der Kompass auf Schiffen belegt.',
    'Chinesische Dschunken fahren offen übers Meer. Zusammen mit Papier, Druck und Schießpulver zählt der Kompass zu den „Vier großen Erfindungen“.',
    { ca: 1, w: 'Shen Kuo', zu: { quanzhou: 'Seehandel wird planbar', zhenghe: 'Die großen Flotten' } });
  E('fuesse', 1100, 0, 2, 'all', 'Das Füßebinden', '缠足', 'chánzú', [34.8, 114.3],
    'Ein Schönheitsideal verstümmelt Mädchen über Jahrhunderte.',
    'Es beginnt wohl als Mode bei Tänzerinnen am Hof und verbreitet sich in der Oberschicht.',
    'Mädchen ab etwa fünf Jahren werden die Zehen unter die Sohle gebunden, bis die Knochen brechen. Kleine Füße gelten als Zeichen von Zucht und als Voraussetzung einer guten Heirat.',
    'In der Qing-Zeit ist es auch bei vielen Bauern üblich, nicht aber bei den Mandschu. Reformer bekämpfen es ab den 1890ern; nach 1949 verschwindet es.',
    { ca: 1, w: 'Lotosfuß', zu: { viermai: 'Frauenrechte werden Thema' } });
  E('tausendli', 1113, 0, 3, 'kun', 'Tausend Li Flüsse und Berge', '千里江山图', 'Qiān lǐ jiāngshān tú', [34.8, 114.35],
    'Ein Achtzehnjähriger malt zwölf Meter Landschaft in Blau und Grün.',
    'Kaiser Huizong ist ein schlechter Politiker und ein großer Künstler. Er gründet eine Malakademie.',
    'Wang Ximeng malt mit Malachit und Azurit in sechs Monaten eine Welt aus Bergen, Booten und Dörfern. Danach verliert sich seine Spur.',
    'Landschaft wird zur höchsten Gattung der Malerei. Das Bild liegt im Palastmuseum Peking und wird selten gezeigt.', { w: 'Song-Dynastie', bild: 'tausendli' });
  E('qingming', 1120, 0, 1, 'all', 'Ein Tag in Kaifeng', '清明上河图', 'Qīngmíng shànghé tú', [34.8, 114.3],
    'Eine Bildrolle zeigt über 800 Menschen beim Leben.',
    'Kaifeng ist mit rund einer Million Menschen Handelszentrum am Kanal. Die Sperrstunde ist gefallen.',
    'Zhang Zeduan malt fünf Meter Alltag: Garküchen, Kamele, Wahrsager, Ruderer, die ihren Mast unter der Brücke nicht umgelegt bekommen.',
    'Die „Mona Lisa Chinas“ ist die beste Quelle für das Stadtleben der Song. Wenige Jahre später liegt die Stadt in Trümmern.',
    { ca: 1, w: 'Qingming-Rolle', bild: 'qingming', zu: { jingkang: 'Kurz vor der Katastrophe' } });
  E('jingkang', 1127, 0, 1, 'pol', 'Zwei Kaiser in Gefangenschaft', '靖康之变', 'Jìngkāng zhī biàn', [34.8, 114.35],
    'Die Jurchen erobern Kaifeng, die Song fliehen nach Süden.',
    'Die Song halfen den Jurchen gegen die Liao und wollten Peking als Lohn. Die Jurchen sahen, wie schwach ihr Partner war.',
    'Nach langer Belagerung werden Kaiser Huizong, sein Sohn und Tausende vom Hof in die Mandschurei verschleppt. Prinzessinnen werden verteilt wie Beute.',
    'Ein entkommener Prinz wird noch 1127 in Yingtian (heute Shangqiu) Kaiser und flieht nach Süden. 1138 wird Hangzhou die Hauptstadt der Südlichen Song. Der Süden wird endgültig zum reichsten Teil Chinas.',
    { w: 'Song Huizong', zu: { yuefei: 'Soll man den Norden zurückholen?', quanzhou: 'Statt Land bleibt das Meer' } });
  E('yuefei', 1142, 0, 2, 'pol', 'Yue Fei muss sterben', '岳飞', 'Yuè Fēi', [30.25, 120.15],
    'Der erfolgreichste General wird vom eigenen Hof getötet.',
    'Yue Fei drängt die Jurchen zurück. Der Kaiser will Frieden, vielleicht auch, weil sonst sein Bruder zurückkäme.',
    'Kanzler Qin Hui lässt ihn verhaften. Auf die Frage nach dem Verbrechen antwortet er: „Vielleicht gab es eines.“',
    'Yue Fei wird zum Nationalhelden. An seinem Grab in Hangzhou knien Eisenfiguren seiner Verräter; früher spuckte man sie an.', { w: 'Yue Fei', bild: 'yuefei' });
  E('zhuxi', 1190, 0, 2, 'phi', 'Zhu Xi ordnet die Welt neu', '朱熹', 'Zhū Xī', [27.75, 118.03],
    'Der Neokonfuzianismus gibt Antworten auf die großen Fragen.',
    'Buddhismus und Daoismus erklären Kosmos und Seele. Der alte Konfuzianismus schweigt dazu.',
    'Zhu Xi verbindet Moral mit einem Weltprinzip, das man durch Lernen erkennt, und wählt vier Bücher als Kern der Bildung aus.',
    'Ab 1313 sind seine Kommentare Prüfungsstoff, für 600 Jahre. Sie prägen auch Korea und Japan und engen die Rolle der Frauen weiter ein.',
    { ca: 1, w: 'Zhu Xi', zu: { pruefungsende: 'Die festgelegte Lehre erstarrt', ricci: 'Mit diesen Gelehrten diskutieren die Jesuiten' } });
  E('quanzhou', 1200, 0, 2, 'han', 'Quanzhou, Hafen der Welt', '泉州', 'Quánzhōu', [24.9, 118.6],
    'Moscheen, Hindutempel und Dschunken: die maritime Seidenstraße.',
    'Der Landweg ist versperrt, der Hof braucht Zölle.',
    'Schiffe mit wasserdichten Schotten bringen Porzellan bis Ostafrika und kehren mit Gewürzen und Weihrauch zurück. Araber nennen die Stadt Zaitun; davon kommt vielleicht unser Wort „Satin“.',
    'China ist die führende Seemacht Asiens. Die Ming verspielen das im 15. Jahrhundert. Die alte Moschee steht noch.',
    { ca: 1, w: 'Quanzhou', zu: { polo: 'Von hier segelt Marco Polo heim', zhenghe: 'Erfahrung aus Jahrhunderten Seefahrt' } });
  E('tschingis', 1206, 0, 1, 'pol', 'Tschingis Khan', '成吉思汗', 'Chéngjísī Hán', [48.8, 109.2],
    'Temüdschin eint die Mongolen und verändert die Welt.',
    'Die Steppe ist zerstritten, die Jin halten die Stämme absichtlich gegeneinander in Schach.',
    'Eine Versammlung ruft ihn zum Khan aus. Er mischt Stämme in Tausendschaften, belohnt Treue statt Herkunft und lernt von Gefangenen, wie man Städte belagert.',
    'Bis zu seinem Tod 1227 erobert er Nordchina zum Teil und Zentralasien ganz. Millionen sterben, zugleich entstehen sichere Wege durch Eurasien.',
    { w: 'Dschingis Khan', bild: 'tschingis', zu: { zhongdu: 'Der Angriff auf die Jin', kublai: 'Der Enkel wird Kaiser' } });
  E('zhongdu', 1215, 0, 3, 'pol', 'Die Mongolen nehmen Peking', '中都', 'Zhōngdū', [39.88, 116.35],
    'Die Hauptstadt der Jin brennt einen Monat lang.',
    'Der Jin-Hof ist nach Kaifeng geflohen, die Stadt ist ausgehungert.',
    'Nach langer Belagerung fällt Zhongdu. Reisende berichten von Bergen aus Knochen.',
    'Unter den Gefangenen ist Yelü Chucai, ein Kitan-Gelehrter. Er überzeugt die Khane, dass besteuerte Bauern mehr bringen als tote.', { w: 'Jin-Dynastie (1125–1234)', zu: { kublai: 'Hier baut Kublai seine Hauptstadt' } });
  E('yamen', 1279, 0, 1, 'pol', 'Das Ende der Song im Meer', '崖山海战', 'Yáshān hǎizhàn', [22.2, 113.08],
    'Der letzte Kaiser ist sieben Jahre alt.',
    'Jahrzehnte hielten die Song stand. 1273 fiel die Festung Xiangyang durch Wurfmaschinen persischer Ingenieure, 1276 ergab sich Hangzhou.',
    'Die letzte Flotte liegt aneinandergekettet vor der Küste bei Yamen und wird eingeschlossen. Der Minister Lu Xiufu nimmt den Kindkaiser auf den Rücken und springt ins Wasser.',
    'Zum ersten Mal wird ganz China von Eroberern aus der Steppe regiert.', { w: 'Schlacht von Yamen' });

  /* ---- Yuan ---- */
  E('kublai', 1271, 0, 1, 'pol', 'Kublai Khan wird Kaiser', '忽必烈', 'Hūbìliè', [39.93, 116.4],
    'Ein Mongole gründet die Yuan und baut Peking.',
    'Kublai hat seinen Bruder im Kampf um den Khanstitel besiegt und stützt sich auf China.',
    'Er wählt den Namen „Yuan“ (Uranfang) aus einem chinesischen Klassiker und verlegt die Hauptstadt nach Dadu. Seen und Achsen dieser Stadt prägen Peking noch heute.',
    'Mongolen, Zentralasiaten, Nordchinesen und Südchinesen haben verschiedene Rechte. Provinzen heißen bis heute so, wie die Yuan sie nannten.',
    { w: 'Kublai Khan', auch: 'yuan', bild: 'kublai', zu: { yamen: 'Er vollendet die Eroberung des Südens', japan1281: 'Der Khan will auch die Inseln', polo: 'Fremde sind am Hof willkommen', roteturbane: 'Zurücksetzung erzeugt Hass' } });
  E('polo', 1275, 1291, 1, 'han', 'Marco Polo in China', '马可·波罗', 'Mǎkě Bōluó', [39.93, 116.42],
    'Ein Venezianer erzählt Europa von einem Land, das ihm keiner glaubt.',
    'Unter den Mongolen kann man vergleichsweise sicher von Europa bis Peking reisen.',
    'Er dient nach eigener Aussage Kublai und beschreibt Papiergeld, Kohle und Hangzhou, „die edelste Stadt der Welt“. Mauer, Tee und Schriftzeichen erwähnt er nicht oder kaum; die meisten Forscher halten seine Reise trotzdem für echt.',
    'Sein Buch weckt Europas Neugier. Kolumbus besaß ein Exemplar mit Randnotizen.',
    { w: 'Marco Polo', auch: 'yuan', bild: 'polo', zu: { silber: 'Europa sucht den Seeweg nach Asien' } });
  E('japan1281', 1274, 1281, 3, 'pol', 'Der „Göttliche Wind“', '元日战争', 'Yuán Rì zhànzhēng', [33.6, 130.35],
    'Zwei Invasionen Japans scheitern, auch am Sturm.',
    'Japan ignoriert Kublais Aufforderung zur Unterwerfung.',
    'Koreanische und chinesische Werften bauen in Eile Tausende Schiffe. 1274 und 1281 landen die Truppen, Samurai und Taifune halten sie auf.',
    'Japan nennt den Sturm „Kamikaze“. Für die Yuan ist es ein teurer Prestigeverlust.', { w: 'Mongoleninvasionen in Japan', bild: 'japan1281' });
  E('guoshoujing', 1281, 0, 3, 'erf', 'Ein Kalender auf 26 Sekunden genau', '郭守敬', 'Guō Shǒujìng', [34.4, 113.14],
    'Guo Shoujing vermisst Himmel und Wasser.',
    'Kublai will einen Kalender für sein ganzes Reich, dazu Wasser für Peking.',
    'An 27 Orten wird der Sonnenstand gemessen, auch persische Astronomen arbeiten am Hof. Guo berechnet das Jahr mit 365,2425 Tagen, dem Wert unseres heutigen Kalenders, 300 Jahre früher.',
    'Der Kalender bleibt fast 400 Jahre in Kraft. Die Sternwarte in Dengfeng steht noch.', { w: 'Guo Shoujing', zu: { ricci: 'Später korrigieren Jesuiten den Kalender' } });
  E('theater', 1290, 0, 3, 'kun', 'Das Theater erobert die Städte', '元杂剧', 'Yuán zájù', [39.93, 116.4],
    'Arbeitslose Gelehrte schreiben Stücke für alle.',
    'Die Mongolen setzen die Beamtenprüfung jahrzehntelang aus. Gebildete suchen andere Arbeit.',
    'Guan Hanqing schreibt „Schnee im Hochsommer“: Eine unschuldig hingerichtete Frau ruft den Himmel als Zeugen an, und es schneit im Juni.',
    'Umgangssprache wird literaturfähig. Von hier führt ein Weg zu den großen Romanen und zur Pekingoper.', { ca: 1, w: 'Guan Hanqing', zu: { romane: 'Erzählen in Alltagssprache' } });
  E('porzellan', 1330, 0, 1, 'kun', 'Blau-weißes Porzellan', '青花瓷', 'qīnghuācí', [29.29, 117.2],
    'Persisches Kobalt trifft chinesischen Ton: der erste Welt-Bestseller.',
    'Im mongolischen Weltreich reisen Farben, Formen und Kunden.',
    'In Jingdezhen malen Handwerker mit Kobalt aus Persien auf weißes Porzellan und brennen bei rund 1300 Grad. Viele Schalen sind für den islamischen Markt gemacht.',
    'Unter den Ming wird es zum Inbegriff Chinas und auf Englisch schlicht „china“ genannt. Delft und Meißen ahmen es nach.',
    { ca: 1, w: 'Chinesisches Porzellan', bild: 'porzellan', zu: { silber: 'Europa zahlt mit Silber' } });
  E('pest', 1331, 1354, 2, 'all', 'Seuchen, Fluten, Hunger', '元末灾荒', 'Yuán mò zāihuāng', [35.0, 115.3],
    'Ein Katastrophenvierteljahrhundert zermürbt die Yuan.',
    'Das Klima wird kälter, der Staat druckt Geld ohne Deckung.',
    'Epidemien raffen ganze Landstriche dahin; ob es dieselbe Pest war wie in Europa, ist ungeklärt. 1344 bricht der Gelbe Fluss aus und verlagert sein Bett.',
    'Viele sehen darin den Entzug des Mandats. Zhu Yuanzhang verliert fast seine ganze Familie und geht als Junge ins Kloster.', { ca: 1, w: 'Yuan-Dynastie', zu: { roteturbane: 'Zwangsarbeit am Fluss löst den Aufstand aus', minggr: 'Der spätere Kaiser verliert seine Familie' } });
  E('roteturbane', 1351, 0, 1, 'pol', 'Die Roten Turbane', '红巾起义', 'Hóngjīn qǐyì', [33.0, 115.8],
    'Ein einäugiger Steinmann ruft zum Aufstand.',
    '150.000 Bauern müssen den Gelben Fluss umleiten, hungrig und schlecht bezahlt.',
    'Geheimbündler vergraben eine Steinfigur mit einem Auge und lassen sie „finden“, passend zu einer Prophezeiung. Der Aufstand der Weißer-Lotos-Anhänger breitet sich rasend aus.',
    'Unter den Rebellen macht ein ehemaliger Bettelmönch Karriere: Zhu Yuanzhang.', { w: 'Aufstand der Roten Turbane', zu: { minggr: 'Zhu besiegt erst Rivalen, dann die Yuan' } });

  /* ---- Ming ---- */
  E('minggr', 1368, 0, 1, 'pol', 'Vom Bettelmönch zum Kaiser', '朱元璋', 'Zhū Yuánzhāng', [32.06, 118.8],
    'Zhu Yuanzhang gründet die Ming und vertreibt die Mongolen.',
    'Er kontrolliert den reichen Jangtse und hat seine Rivalen in einer riesigen Seeschlacht auf dem Poyang-See besiegt.',
    'In Nanjing ruft er sich zum Kaiser Hongwu aus. Seine Truppen nehmen Dadu ein, der letzte Yuan-Kaiser reitet in die Steppe zurück.',
    'Bauern bekommen Land, Korruption wird mit dem Tod bestraft. Die Dynastie heißt „die Helle“.',
    { w: 'Hongwu', bild: 'hongwu', zu: { hongwu: 'Aus Vorsicht wird Verfolgungswahn', verbotene: 'Sein Sohn baut die neue Hauptstadt' } });
  E('hongwu', 1380, 0, 3, 'pol', 'Kein Kanzler mehr', '废丞相', 'fèi chéngxiàng', [32.06, 118.8],
    'Der Kaiser regiert allein, zum Schaden seiner Nachfolger.',
    'Hongwu verdächtigt seinen Kanzler Hu Weiyong der Verschwörung.',
    'Er lässt ihn hinrichten und schafft das Amt nach anderthalb Jahrtausenden ab. In den Säuberungen sterben Zehntausende.',
    'Alles hängt nun am Kaiser. Ist er faul oder jung, regieren Eunuchen und Sekretäre.', { w: 'Hongwu', zu: { mingfall: 'Ein System ohne Korrektur' } });
  E('verbotene', 1406, 1420, 1, 'kun', 'Die Verbotene Stadt', '紫禁城', 'Zǐjìnchéng', [39.917, 116.397],
    'Hunderttausende bauen den Mittelpunkt der Welt.',
    'Yongle hat seinem Neffen den Thron geraubt und verlegt die Hauptstadt in sein eigenes Machtgebiet nach Peking.',
    'Baumstämme aus Sichuan reisen jahrelang auf Flüssen, riesige Steinblöcke gleiten im Winter auf künstlichem Eis. 1420 ist der Palast fertig, 1421 brennen die Haupthallen nach einem Blitzschlag ab und werden neu gebaut.',
    '24 Kaiser wohnen hier bis 1912, Puyi sogar bis 1924. Alles liegt auf einer Achse, die man heute noch ablaufen kann.',
    { w: 'Verbotene Stadt', bild: 'verbotene', zu: { mauer2: 'Die Hauptstadt liegt nahe der Grenze', tumu: 'Nah am Feind' } });
  E('zhenghe', 1405, 1433, 1, 'han', 'Zheng Hes Schatzflotten', '郑和下西洋', 'Zhèng Hé xià xīyáng', [32.06, 118.75],
    'Siebenmal fährt die größte Flotte der Welt bis nach Afrika.',
    'Yongle will Tribut und Ansehen, nachdem er den Thron geraubt hat.',
    'Der muslimische Eunuch Zheng He führt über 200 Schiffe und rund 27.000 Mann nach Indien, Arabien und Kenia. Er bringt eine Giraffe mit, die man für ein Fabeltier hält.',
    'Nach 1433 ist Schluss: zu teuer, und die Mongolen sind die größere Sorge. Als die Portugiesen kommen, ist das Meer leer.',
    { w: 'Zheng He', bild: 'giraffe', zu: { macau: 'Europäer füllen die Lücke', seidenstr2: 'Heute Symbol der maritimen Seidenstraße' } });
  E('yongle', 1408, 0, 3, 'kun', 'Ein Lexikon in 11.000 Bänden', '永乐大典', 'Yǒnglè dàdiǎn', [32.06, 118.8],
    'Das größte Nachschlagewerk vor Wikipedia.',
    'Yongle will als Freund der Gelehrten gelten, von denen viele ihn für einen Räuber halten.',
    'Über 2000 Gelehrte schreiben ab, was in rund 8000 Werken steht, von Astronomie bis Theater.',
    'Es bleibt handgeschrieben und geht größtenteils verloren, vieles davon 1900. Rund 400 Bände sind weltweit erhalten.', { w: 'Yongle-Enzyklopädie' });
  E('tumu', 1449, 0, 2, 'pol', 'Der Kaiser wird entführt', '土木堡之变', 'Tǔmùbǎo zhī biàn', [40.4, 115.6],
    'Ein Ausflug in den Krieg endet in Gefangenschaft.',
    'Der Eunuch Wang Zhen drängt den jungen Kaiser Zhengtong zu einem Feldzug gegen die Oiraten.',
    'Bei der Festung Tumu, ohne Wasser, wird das Heer vernichtet. Der Kaiser sitzt auf dem Boden und wartet auf die Gefangennahme. Peking setzt kurzerhand seinen Bruder ein.',
    'Die Ming gehen in die Defensive und beginnen, in Stein zu bauen.', { w: 'Tumu-Krise', zu: { mauer2: 'Mauern statt Feldzüge' } });
  E('macau', 1557, 0, 2, 'han', 'Portugiesen in Macau', '澳门', 'Àomén', [22.19, 113.54],
    'Europas erste dauerhafte Niederlassung in China.',
    'Portugal sucht Gewürze, Seide und einen Hafen. Die Ming suchen Kontrolle.',
    'Gegen Pacht dürfen sich die Händler auf einer Halbinsel niederlassen. Sie verdienen als Zwischenhändler zwischen China und Japan.',
    'Durch Macau kommen Jesuiten, Süßkartoffeln, Chili und Tabak ins Land. Die Rückgabe folgt erst 1999.', { w: 'Macau', zu: { ricci: 'Das Tor für Missionare', suesskartoffel: 'Neue Pflanzen aus Amerika' } });
  E('mauer2', 1570, 0, 1, 'pol', 'Die Große Mauer aus Stein', '明长城', 'Míng chángchéng', [40.68, 117.23],
    'Fast alles, was du auf Fotos siehst, stammt aus dieser Zeit.',
    '1550 stand der Mongolenfürst Altan Khan vor Peking.',
    'General Qi Jiguang lässt nördlich der Hauptstadt rund 1200 Wachtürme und Mauern aus Ziegel und Stein errichten. Signalfeuer melden Angriffe in Stunden.',
    'Am besten schützt am Ende ein Handelsfrieden (1571). 1644 fällt die Mauer nicht, sie wird geöffnet. Vom Mond aus sieht man sie übrigens nicht.',
    { ca: 1, w: 'Chinesische Mauer', bild: 'mauer', zu: { mingfall: 'Ein General öffnet das Tor' } });
  E('silber', 1571, 0, 1, 'han', 'Silber aus Amerika', '白银', 'báiyín', [24.4, 118.1],
    'Manila verbindet China mit den Minen von Potosí: der erste Welthandel.',
    'Papiergeld ist wertlos geworden, der Staat verlangt Steuern in Silber.',
    'Spanische Galeonen bringen Silber von Mexiko nach Manila, Händler aus Fujian tauschen es gegen Seide und Porzellan. Ein großer Teil des Silbers der Welt landet in China.',
    'Städte und Handwerk boomen. Als der Zufluss um 1640 stockt, verschärft das die Krise des Staates.',
    { w: 'Manila-Galeone', zu: { mingfall: 'Stockendes Silber, leere Kassen', macartney: 'Der Westen sucht etwas anderes zum Tauschen' } });
  E('romane', 1592, 0, 2, 'kun', 'Der Affenkönig und andere Bestseller', '西游记', 'Xīyóu jì', [33.6, 119.0],
    'Die großen Romane der Ming werden Volksliteratur.',
    'Druck ist billig, Städter haben Geld und wollen unterhalten werden.',
    '„Die Reise nach Westen“ erscheint 1592 und wird Wu Cheng’en zugeschrieben: Ein frecher Affe beschützt den Mönch Xuanzang. Schon früher kursieren „Die Drei Reiche“ und „Die Räuber vom Liang-Schan-Moor“.',
    'Mit dem „Traum der Roten Kammer“ bilden sie die vier klassischen Romane. Der Affenkönig lebt weiter in Filmen, in „Dragon Ball“ und in Videospielen.',
    { w: 'Die Reise nach Westen', bild: 'affenkoenig', zu: { rotekammer: 'Der vierte Klassiker' } });
  E('imjin', 1592, 1598, 3, 'pol', 'Krieg um Korea', '万历朝鲜战争', 'Wànlì Cháoxiǎn zhànzhēng', [37.5, 127.0],
    'Japan will über Korea nach China, die Ming greifen ein.',
    'Hideyoshi hat Japan geeint und will mehr.',
    'Ming-Truppen und Admiral Yi Sun-sin mit seinen Schildkrötenschiffen drängen die Japaner in zwei Feldzügen zurück.',
    'Korea ist verwüstet, die Ming sind pleite, und in der Mandschurei hat niemand auf Nurhaci geachtet.', { w: 'Imjin-Krieg', zu: { nurhaci: 'Machtvakuum im Nordosten', japan95: 'Dieselbe Route 300 Jahre später' } });
  E('suesskartoffel', 1593, 0, 3, 'all', 'Die Süßkartoffel rettet Fujian', '番薯', 'fānshǔ', [26.07, 119.3],
    'Eine geschmuggelte Ranke verändert Chinas Bevölkerung.',
    'Taifune und Dürre vernichten in Fujian den Reis.',
    'Der Händler Chen Zhenlong soll die Pflanze, in Schiffstaue geflochten, aus Manila geschmuggelt haben. Der Gouverneur lässt sie überall anbauen.',
    'Süßkartoffel, Mais und Erdnuss wachsen, wo kein Reis gedeiht. Sie tragen zum Bevölkerungsboom der Qing bei.', { w: 'Süßkartoffel', zu: { bevoelkerung: 'Mehr Essen, mehr Menschen' } });
  E('lishizhen', 1596, 0, 3, 'erf', 'Das große Buch der Heilmittel', '本草纲目', 'Běncǎo gāngmù', [30.2, 115.4],
    'Der Arzt Li Shizhen ordnet die Natur.',
    'Alte Arzneibücher sind voller Fehler.',
    '27 Jahre sammelt er, probiert selbst und beschreibt fast 1900 Mittel. Das Werk erscheint erst nach seinem Tod.',
    'Bis heute eine Grundlage der chinesischen Medizin. Auch Darwin zitierte daraus.', { w: 'Bencao Gangmu' });
  E('ricci', 1601, 0, 2, 'phi', 'Ein Jesuit in Peking', '利玛窦', 'Lì Mǎdòu', [39.9, 116.35],
    'Matteo Ricci öffnet mit Uhren und Weltkarten die Tür zum Hof.',
    'Die Jesuiten wollen China von oben bekehren, über die Gelehrten.',
    'Ricci trägt Gelehrtenrobe, spricht und schreibt Chinesisch und schenkt dem Kaiser Uhren. Mit Xu Guangqi übersetzt er Euklid. Seine Weltkarte zeigt China klugerweise nahe der Mitte.',
    'Hundert Jahre lang tauschen Europa und China Wissen aus. Über die Jesuiten lernt Europa „Konfuzius“ kennen, auch den lateinischen Namen.', { w: 'Matteo Ricci', bild: 'ricci', zu: { riten: 'Rom verbietet Riccis Methode' } });
  E('nurhaci', 1616, 0, 2, 'pol', 'Nurhaci eint die Jurchen', '努尔哈赤', 'Nǔ’ěrhāchì', [41.8, 123.45],
    'Aus Pelzhändlern werden die nächsten Kaiser.',
    'Ming-Truppen haben seinen Vater und Großvater getötet. Der Handel mit Ginseng und Pelzen macht ihn reich.',
    'Er ordnet alle Familien in acht Banner und erklärt den Ming 1618 mit „Sieben Kränkungen“ den Krieg.',
    'Sein Sohn nennt das Volk Mandschu und den Staat Qing. Viele Chinesen und Mongolen dienen schon mit.', { w: 'Nurhaci', bild: 'nurhaci', zu: { mingfall: 'Sie warten hinter der Mauer' } });
  E('mingfall', 1644, 0, 1, 'pol', 'Der letzte Ming am Kohlehügel', '明朝灭亡', 'Míng cháo mièwáng', [39.923, 116.396],
    'Ein Kaiser erhängt sich, ein General öffnet die Mauer.',
    'Kälteste Jahrzehnte seit Langem, Dürre, Seuchen, unbezahlte Soldaten. Der entlassene Kurier Li Zicheng führt die Hungernden an.',
    'Im April nimmt Li Peking ein. Kaiser Chongzhen geht auf den Hügel hinter dem Palast. General Wu Sangui steht zwischen Rebellen und Mandschu und lässt am Shanhai-Pass die Mandschu herein.',
    'Die Qing geben sich als Rächer der Ming aus und bleiben 268 Jahre. Den Hügel im Jingshan-Park kannst du besteigen.',
    { w: 'Chongzhen', bild: 'shanhaiguan', zu: { zopf: 'Die Sieger verlangen ein Zeichen', koxinga: 'Ming-Treue fliehen übers Meer', feudatare: 'Wu Sangui wird selbst zum Problem' } });
}
