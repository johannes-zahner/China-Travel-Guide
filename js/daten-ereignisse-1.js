/* Ereignisse, Teil 1: von den Anfängen bis 589.
   E(id, Jahr, Bis-Jahr|0, Rang 1–3 (1 = zuerst sichtbar), Bereich, Titel, Schriftzeichen, Pinyin, [Breite, Länge],
     Kurz, Ursache, Verlauf, Folgen, { zu: {id: 'Warum'}, w: 'Wikipedia-Titel', ca, legende, bild, peking,
     sicht: [früheres Bild, heutiges Bild], auch: Epoche, unter der es zusätzlich steht })
   Bereiche: pol Politik/Krieg · phi Denken/Glauben · erf Wissen/Erfindung · kun Kunst · all Alltag · han Handel */
CH.E = (id, y, y2, p, c, n, hz, py, ort, k, u, v, f, x = {}) =>
  CH.ereignisse.push(Object.assign({ id, y, y2, p, c, n, hz, py, ort, k, u, v, f, zu: {} }, x));
{
  const E = CH.E;

  /* ---- Frühe Kulturen ---- */
  E('reis', -4900, 0, 1, 'all', 'Reis im Süden, Hirse im Norden', '稻米', 'dàomǐ', [29.96, 121.35],
    'Zwei Getreide teilen China in zwei Esskulturen, bis heute.',
    'Der Jangtse ist warm und nass, der Norden kühl und trocken. Jede Region macht heimisch, was dort wild wächst.',
    'In Hemudu bei Ningbo finden Archäologen große Mengen Reis, Pfahlhäuser und Ruder. Die ersten Schritte zum Reisanbau liegen noch Jahrtausende früher.',
    'Reis ernährt mehr Menschen pro Feld. Später wird der Süden dadurch zum bevölkerungsreichen Zentrum. Bis heute isst man im Norden eher Nudeln, im Süden eher Reis.',
    { ca: 1, w: 'Hemudu-Kultur', zu: { kanal: 'Der Reis des Südens muss in den Norden' } });
  E('banpo', -4500, 0, 2, 'kun', 'Fischgesichter von Banpo', '半坡', 'Bànpō', [34.27, 109.05],
    'Ein Dorf bei Xi’an bemalt Schalen mit rätselhaften Gesichtern.',
    'Sesshafte Bauern brauchen Gefäße für Vorräte und Begräbnisse.',
    'Hinter einem Schutzgraben stehen Dutzende runde und eckige Häuser. Kinder werden in Krügen bestattet, manchmal unter Schalen mit einem Gesicht zwischen Fischen.',
    'Die roten, schwarz bemalten Gefäße gelten als ein erster Höhepunkt chinesischer Kunst. Die Ausgrabung ist heute Museum.',
    { ca: 1, w: 'Banpo-Siedlung', bild: 'yangshao' });
  E('seide', -3500, 0, 2, 'erf', 'Der erste Seidenfaden', '丝绸', 'sīchóu', [34.8, 113.4],
    'Aus dem Kokon einer Raupe entsteht Chinas berühmtester Stoff.',
    'Am Gelben Fluss wachsen Maulbeerbäume, die Nahrung der Seidenraupe.',
    'Reste von Seide in Gräbern der Provinz Henan sind rund 5500 Jahre alt. Die Legende schreibt die Entdeckung Leizu zu, der Frau des Gelben Kaisers, der ein Kokon in den Tee fiel.',
    'Seide wird Kleidung, Geld und Diplomatie. China hütet das Geheimnis der Herstellung über Jahrtausende.',
    { ca: 1, w: 'Seide', zu: { zhangqian: 'Seide wird das begehrteste Gut der Handelswege' } });
  E('goettin', -3500, 0, 3, 'phi', 'Göttinnentempel im Nordosten', '牛河梁', 'Niúhéliáng', [41.3, 119.5],
    'Ein Heiligtum mit Tongesicht und Jadeaugen.',
    'Die Hongshan-Leute errichten auf Hügeln gemeinsame Kultplätze, weitab von ihren Dörfern.',
    'In Niuheliang liegen Steingräber, ein Altar und ein Bau mit lebensgroßen Tonfiguren. Ein Frauengesicht hat Augen aus grüner Jade.',
    'Der Fund zeigte in den 1980er-Jahren: Chinas Anfänge liegen nicht nur am Gelben Fluss.', { ca: 1, w: 'Niuheliang' });
  E('wasserstadt', -3000, 0, 1, 'pol', 'Die Wasserstadt Liangzhu', '良渚古城', 'Liángzhǔ gǔchéng', [30.39, 119.99],
    'Eine der ersten Städte Ostasiens, mit Dämmen und Kanälen.',
    'Reisüberschuss ernährt Handwerker, Bauleute und eine Oberschicht.',
    'Die Stadtmauer umschließt rund drei Quadratkilometer. Ein System aus Erddämmen im Umland hält Hochwasser zurück und zählt zu den ältesten der Welt.',
    'Seit 2019 ist Liangzhu Welterbe. In China gilt es als Beleg für „5000 Jahre Zivilisation“; ob man schon von einem Staat sprechen soll, ist unter Forschern umstritten.',
    { ca: 1, w: 'Liangzhu-Kultur', peking: 'Offiziell gilt Liangzhu als Beweis für einen über 5000 Jahre alten Staat.' });
  E('gelberkaiser', -2600, 0, 2, 'phi', 'Der Gelbe Kaiser', '黄帝', 'Huángdì', [35.58, 109.26],
    'Der sagenhafte Urahn aller Chinesen.',
    'Spätere Zeiten suchen einen gemeinsamen Anfang und finden ihn in einem weisen Urkaiser.',
    'Huangdi soll Stämme geeint und Wagen, Boote, Medizin und Kalender gestiftet haben. Alle Quellen über ihn sind mehr als 2000 Jahre jünger als seine angebliche Regierung.',
    'Bis heute nennen sich Chinesen „Nachkommen von Yan und Huang“. An seinem symbolischen Grab in Shaanxi finden Staatszeremonien statt.',
    { ca: 1, legende: 1, w: 'Gelber Kaiser', zu: { yu: 'Yu gilt als Nachfahre des Gelben Kaisers' } });
  E('taosi', -2150, 0, 3, 'erf', 'Sternwarte von Taosi', '陶寺', 'Táosì', [35.88, 111.5],
    'Ein Halbkreis aus Pfeilern zeigt die Jahreszeiten.',
    'Bauern müssen wissen, wann gesät wird. Wer den Kalender kennt, hat Macht.',
    'In der großen ummauerten Siedlung Taosi stand wohl eine Anlage, durch deren Spalten man den Sonnenaufgang über den Bergen verfolgte.',
    'Himmelsbeobachtung bleibt Aufgabe des Herrschers, vom Orakelkönig bis zum Kaiser.', { ca: 1, w: 'Taosi', zu: { mandat: 'Der Himmel als Quelle von Herrschaft' } });

  /* ---- Bronzezeit ---- */
  E('yu', -2070, 0, 1, 'phi', 'Yu bändigt die Flut', '大禹治水', 'Dà Yǔ zhì shuǐ', [34.7, 110.6],
    'Ein Held leitet das Wasser ab und gründet die erste Dynastie.',
    'Der Gelbe Fluss trägt so viel Schlamm, dass er immer wieder über die Ufer tritt.',
    'Die Sage erzählt, Yus Vater habe Dämme gebaut und sei gescheitert. Yu grub dreizehn Jahre lang Kanäle und ging dreimal an der eigenen Haustür vorbei, ohne einzutreten.',
    'Wer das Wasser beherrscht, darf herrschen: Diese Idee reicht bis zum Drei-Schluchten-Damm.',
    { ca: 1, legende: 1, w: 'Yu der Große', bild: 'yu', zu: { erlitou: 'Gesucht: die Hauptstadt der Xia', dujiangyan: 'Wasserbau als Herrscheraufgabe', dreischluchten: 'Derselbe Traum, 4000 Jahre später' } });
  E('erlitou', -1750, 0, 2, 'pol', 'Paläste in Erlitou', '二里头', 'Èrlǐtou', [34.69, 112.69],
    'Die erste große Hauptstadt der Bronzezeit, vielleicht der Xia.',
    'Am mittleren Gelben Fluss treffen sich Handelswege für Kupfer, Zinn und Salz.',
    'Archäologen legen Straßenraster, Palasthöfe und eine Bronzewerkstatt frei. Ein Toter trug einen Drachen aus über 2000 Türkisplättchen.',
    'Der Palast mit Hof und Südachse wird zum Grundmuster, das man noch in der Verbotenen Stadt erkennt.',
    { ca: 1, w: 'Erlitou-Kultur', peking: 'In China wird Erlitou meist als Hauptstadt der Xia bezeichnet. International gilt das als möglich, aber nicht bewiesen.', zu: { verbotene: 'Der Palastgrundriss mit Südachse', bronzeguss: 'Die ersten Bronzegefäße' } });
  E('bronzeguss', -1300, 0, 3, 'kun', 'Die Kunst des Bronzegusses', '青铜器', 'qīngtóngqì', [36.12, 114.31],
    'Opfergefäße, schwerer als ein Auto.',
    'Wer den Ahnen opfert, braucht heilige Gefäße. Bronze zeigt Rang und Macht.',
    'Shang-Gießer arbeiten mit zusammengesetzten Tonformen statt mit Wachs. Das Houmuwu-Ding, ein Kessel für eine Königin, wiegt 832 Kilogramm.',
    'Die Arbeit in Teilen, Serien und Teams wird zur chinesischen Stärke, später bei Terrakotta, Porzellan und Druck.',
    { ca: 1, w: 'Ding (Gefäß)', bild: 'bronze', zu: { terrakotta: 'Fertigung in Modulen' } });
  E('orakel', -1250, 0, 1, 'erf', 'Die ersten Schriftzeichen', '甲骨文', 'jiǎgǔwén', [36.12, 114.32],
    'Fragen an die Ahnen, eingeritzt in Knochen: Hier beginnt Chinas schriftliche Geschichte.',
    'König Wu Ding will wissen, ob Regen kommt, der Feldzug gelingt oder die Geburt gut verläuft.',
    'Wahrsager erhitzen Schulterblätter und Schildkrötenpanzer, deuten die Risse und ritzen Frage und Antwort daneben. Über 150.000 Bruchstücke sind bekannt. 1899 fielen sie einem Gelehrten auf; man hatte sie als „Drachenknochen“ zu Medizin zermahlen.',
    'Viele Zeichen sind direkte Vorfahren der heutigen. Kein anderes Schriftsystem der Welt ist so lange ununterbrochen in Gebrauch.',
    { ca: 1, w: 'Orakelknochen', bild: 'orakel', zu: { einigung: 'Qin vereinheitlicht die Schrift', simaqian: 'Aus Notizen wird Geschichtsschreibung' } });
  E('fuhao', -1200, 0, 2, 'pol', 'Fu Hao, Königin und Generalin', '妇好', 'Fù Hǎo', [36.13, 114.3],
    'Eine Frau führt Tausende Soldaten ins Feld.',
    'König Wu Ding sichert seine Macht durch Ehen und vertraut seiner Gemahlin Heere an.',
    'Orakelinschriften nennen Fu Hao als Heerführerin und Priesterin. 1976 fand man ihr Grab unberaubt: 468 Bronzen, 755 Jaden und sechzehn mitbestattete Menschen.',
    'Das Grab ist das erste, das sich einer namentlich bekannten Person aus den Orakeltexten zuordnen lässt.',
    { ca: 1, w: 'Fu Hao', zu: { wuzetian: 'Frauen an der Macht bleiben die Ausnahme' } });
  E('masken', -1150, 0, 1, 'kun', 'Die Masken von Sanxingdui', '三星堆', 'Sānxīngduī', [30.99, 104.2],
    'Bronzegesichter mit Stielaugen, wie aus einer anderen Welt.',
    'In Sichuan entsteht abseits der Shang ein eigenes Zentrum mit eigenen Göttern.',
    'In Gruben liegen zerschlagene Masken, Elefantenstoßzähne, Goldblech und ein Bronzebaum. 1986 begann die große Entdeckung, seit 2020 öffnete man sechs weitere Gruben.',
    'China hatte in der Bronzezeit mehrere Hochkulturen. Wer diese Menschen waren, bleibt offen; Schrift hinterließen sie nicht.',
    { ca: 1, w: 'Sanxingdui', bild: 'sanxingdui' });
  E('muye', -1046, 0, 1, 'pol', 'Schlacht von Muye', '牧野之战', 'Mùyě zhī zhàn', [35.4, 114.0],
    'Die Zhou stürzen die Shang.',
    'Der letzte Shang-König Di Xin gilt in den Quellen, geschrieben von seinen Feinden, als grausamer Trinker.',
    'König Wu von Zhou zieht mit Verbündeten nach Osten. Der Überlieferung nach laufen viele Shang-Soldaten über. Di Xin verbrennt sich im Palast.',
    'Ein kleiner Weststaat herrscht plötzlich über ein Riesengebiet und muss erklären, warum er das darf.',
    { ca: 1, w: 'Zhou-Dynastie', zu: { mandat: 'Der Umsturz braucht eine Rechtfertigung' } });
  E('mandat', -1040, 0, 1, 'phi', 'Das Mandat des Himmels', '天命', 'tiānmìng', [34.2, 108.75],
    'Der Himmel leiht die Macht und kann sie zurückfordern.',
    'Die Zhou haben einen König gestürzt und brauchen einen Grund, der größer ist als Gewalt.',
    'Sie erklären: Der Himmel gibt den Auftrag dem Tugendhaften und entzieht ihn dem Tyrannen. Fluten, Hungersnöte und Aufstände gelten seitdem als Zeichen, dass ein Herrscher das Mandat verliert.',
    'Jede neue Dynastie beruft sich darauf. Das macht Aufstände denkbar: Wer gewinnt, hatte das Mandat.',
    { ca: 1, w: 'Mandat des Himmels', zu: { konfuzius: 'Herrschaft verlangt Tugend', chenaufstand: 'Rebellion wird begründbar', minggr: 'Ein Bettelmönch bekommt das Mandat' } });
  E('zhougong', -1038, 0, 3, 'pol', 'Der Herzog von Zhou', '周公', 'Zhōu Gōng', [34.68, 112.45],
    'Ein Onkel regiert für den Kindkönig und gibt die Macht zurück.',
    'König Wu stirbt kurz nach dem Sieg, sein Sohn ist noch ein Kind.',
    'Der Herzog schlägt einen Aufstand nieder, gründet eine Osthauptstadt bei Luoyang, verteilt Lehen an Verwandte und tritt nach sieben Jahren ab.',
    'Für Konfuzius ist er das Ideal: Macht als Pflicht, nicht als Besitz.', { ca: 1, w: 'Herzog von Zhou', zu: { konfuzius: 'Das große Vorbild' } });
  E('gonghe', -841, 0, 3, 'pol', 'Das erste sichere Datum', '共和', 'Gònghé', [34.2, 108.75],
    'Ab hier lässt sich Chinas Geschichte Jahr für Jahr datieren.',
    'König Li besteuert Wälder und Seen und verbietet Kritik.',
    'Das Volk der Hauptstadt vertreibt ihn. Vierzehn Jahre lang regieren andere, die Ära heißt Gonghe.',
    'Die spätere Geschichtsschreibung zählt ab 841 v. Chr. lückenlos. Aus „Gonghe“ macht die Moderne das Wort für „Republik“.', { w: 'Westliche Zhou-Dynastie', zu: { republik: 'Das Wort „Gonghe“ bedeutet heute Republik' } });
  E('haojing', -771, 0, 1, 'pol', 'Der König stirbt, der Hof flieht', '平王东迁', 'Píngwáng dōngqiān', [34.2, 108.8],
    'Die Zhou verlieren ihre Heimat und ihre Macht.',
    'König You verstößt Königin und Thronfolger zugunsten der Favoritin Baosi. Der Großvater des Verstoßenen verbündet sich mit den Quanrong.',
    'Die Angreifer töten den König am Berg Li. Die Legende sagt, er habe zu oft Signalfeuer entzündet, nur um Baosi lachen zu sehen, sodass niemand mehr kam.',
    'Der neue König zieht nach Luoyang und hängt von seinen Fürsten ab. Qin bekommt das verlassene Westland, den Kern seiner späteren Macht.',
    { w: 'Westliche Zhou-Dynastie', zu: { hegemon: 'Die Fürsten füllen die Lücke', shangyang: 'Qin sitzt nun im alten Zhou-Land' } });

  /* ---- Östliche Zhou ---- */
  E('hegemon', -667, 0, 2, 'pol', 'Der erste Hegemon', '春秋五霸', 'Chūnqiū wǔ bà', [36.85, 118.33],
    'Herzog Huan von Qi führt die Staaten im Namen des Königs.',
    'Der König ist schwach, im Norden und Süden drohen Angriffe.',
    'Mit seinem Minister Guan Zhong reformiert der Herzog Steuern und Salzhandel und ruft die Fürsten zu Versammlungen zusammen.',
    'Ein Gleichgewicht der Mächte, das nur so lange hält, wie der Stärkste sich an Regeln hält.', { w: 'Fünf Hegemonen', zu: { jinteilung: 'Als der Großstaat Jin zerbricht, endet das Gleichgewicht' } });
  E('konfuzius', -551, -479, 1, 'phi', 'Konfuzius', '孔子', 'Kǒngzǐ', [35.6, 116.99],
    'Ein wandernder Lehrer, der China mehr prägt als jeder Kaiser.',
    'Fürsten morden, Riten verfallen. Konfuzius fragt, wie Menschen wieder anständig miteinander leben.',
    'Seine Antwort: Menschlichkeit, Respekt in der Familie, Lernen ein Leben lang, Herrscher als Vorbild. An den Höfen findet er kaum Gehör. Erst seine Schüler schreiben die „Gespräche“ auf.',
    'Ab den Han wird seine Lehre Staatsideologie, später Prüfungsstoff in China, Korea und Vietnam. Mao bekämpft ihn, heute ist er wieder erwünscht.',
    { w: 'Konfuzius', bild: 'konfuzius', zu: { schulen: 'Schüler und Gegner antworten', wudi: 'Seine Lehre wird Staatslehre' } });
  E('sunzi', -500, 0, 2, 'phi', 'Die Kunst des Krieges', '孙子兵法', 'Sūnzǐ bīngfǎ', [31.3, 120.6],
    'Der beste Sieg kommt ohne Kampf.',
    'Aus ritterlichen Wagenschlachten werden Kriege auf Leben und Tod. Feldherren brauchen Theorie.',
    'Dreizehn kurze Kapitel lehren Täuschung, Gelände, Spione und Geduld. Zugeschrieben werden sie Sun Wu im Staat Wu; vermutlich entstand der Text erst im 5. bis 4. Jahrhundert v. Chr.',
    'Pflichtlektüre für Generäle bis Mao und heute auch für Manager.', { ca: 1, w: 'Die Kunst des Krieges (Sunzi)', zu: { langermarsch: 'Mao denkt in Sunzis Begriffen' } });
  E('eisen', -500, 0, 3, 'erf', 'Gusseisen für alle', '铸铁', 'zhùtiě', [34.3, 114.0],
    'China gießt Eisen, über tausend Jahre vor Europa.',
    'Aus dem Bronzeguss kennt man heiße Öfen mit starkem Gebläse.',
    'Flüssiges Eisen fließt in Formen: Pflugscharen, Hacken, später Waffen, billig und in Serie.',
    'Mehr Ackerland, mehr Menschen, größere Heere. So werden die Kriege der Streitenden Reiche möglich.', { ca: 1, w: 'Gusseisen', zu: { changping: 'Massenheere brauchen Masseneisen', salz: 'Eisen wird Staatsmonopol' } });
  E('jinteilung', -453, 0, 2, 'pol', 'Der Großstaat Jin zerbricht', '三家分晋', 'sān jiā fēn Jìn', [37.7, 112.45],
    'Drei Adelsfamilien teilen einen Staat unter sich auf.',
    'In Jin sind die Ministerfamilien längst mächtiger als der Herzog.',
    'Han, Zhao und Wei vernichten gemeinsam ihren stärksten Rivalen. 403 v. Chr. erkennt der Zhou-König die drei Räuber offiziell als Fürsten an.',
    'Ab jetzt zählt nur noch Macht. Viele Historiker lassen hier die Zeit der Streitenden Reiche beginnen.', { w: 'Teilung von Jin', zu: { shangyang: 'Wer nicht reformiert, wird geschluckt' } });
  E('glocken', -433, 0, 3, 'kun', 'Die Glocken des Markgrafen Yi', '曾侯乙编钟', 'Zēng Hóu Yǐ biānzhōng', [31.71, 113.35],
    '65 Bronzeglocken, auf denen man noch heute spielen kann.',
    'Selbst Fürsten kleiner Staaten zeigen Rang durch Musik.',
    'Jede Glocke klingt je nach Anschlagstelle in zwei Tönen. Das Spiel umfasst fünf Oktaven. 1978 fand man es in einem überfluteten Grab.',
    'Es beweist ein hoch entwickeltes Verständnis von Tonarten. Das Original steht im Provinzmuseum in Wuhan.', { w: 'Bianzhong' });
  E('laozi', -400, 0, 1, 'phi', 'Laozi und der Weg', '道德经', 'Dàodéjīng', [34.64, 110.92],
    'Weiches besiegt Hartes: der Daoismus.',
    'Auf Chaos antworten die einen mit Regeln. Andere sagen: Zu viele Regeln sind das Problem.',
    'Das „Daodejing“ lobt Einfachheit, Nichterzwingen und die Kraft des Wassers. Der Sage nach schrieb es der alte Laozi an einem Grenzpass, bevor er auf einem Büffel nach Westen ritt. Ob es ihn gab, ist ungewiss.',
    'Neben Konfuzius die zweite Quelle chinesischen Denkens, mit Einfluss auf Malerei, Medizin und Zen.',
    { ca: 1, w: 'Daodejing', bild: 'laozi', zu: { gelbeturbane: 'Aus der Philosophie wird eine Volksreligion', shaolin: 'Daoismus färbt den Zen-Buddhismus' } });
  E('shangyang', -356, 0, 1, 'pol', 'Shang Yang baut Qin um', '商鞅变法', 'Shāng Yāng biànfǎ', [34.35, 108.72],
    'Gesetz statt Herkunft: Aus einem Randstaat wird eine Maschine.',
    'Qin ist arm, abgelegen und wird belächelt. Der Herzog sucht per Ausschreibung einen Berater.',
    'Shang Yang schafft Adelsrechte ab, belohnt Ernten und erbeutete Köpfe mit Rängen und lässt Nachbarn füreinander haften. Als sein Gönner stirbt, wird er nach seinen eigenen Gesetzen gejagt und zerrissen.',
    'Seine Ordnung bleibt. Ohne sie kein Erster Kaiser.', { w: 'Shang Yang', zu: { changping: 'Qins Heer wird unschlagbar', einigung: 'Der Bauplan des Kaiserreichs' } });
  E('schulen', -320, 0, 2, 'phi', 'Hundert Schulen streiten', '百家争鸣', 'bǎi jiā zhēngmíng', [36.86, 118.3],
    'Die kreativste Zeit chinesischer Philosophie.',
    'Sieben Höfe konkurrieren um kluge Köpfe. Wer hier nicht gehört wird, zieht weiter.',
    'Mengzi hält den Menschen für gut, Xunzi für schlecht, Mozi fordert Liebe für alle, Zhuangzi träumt, er sei ein Schmetterling, und die Legalisten vertrauen nur dem Gesetz.',
    'Die Einigung beendet den offenen Streit. Mao benutzt das Motto 1956 wieder, mit bitterem Ausgang.', { ca: 1, w: 'Hundert Schulen', zu: { buecher: 'Qin will nur noch eine Lehre', hundertblumen: 'Mao leiht sich den Namen' } });
  E('reiter', -307, 0, 3, 'pol', 'Hosen gegen Gewänder', '胡服骑射', 'húfú qíshè', [36.6, 114.5],
    'König Wuling von Zhao lässt seine Soldaten reiten wie Nomaden.',
    'Streitwagen sind gegen schnelle Reiterbogenschützen hilflos.',
    'Gegen den Protest des Hofes führt der König Hosen, Gürtel und Reiterei nach Steppenart ein.',
    'China lernt von der Steppe. Zugleich bauen Zhao, Yan und Qin lange Mauern gegen sie.', { w: 'Zhao (Staat)', zu: { mauer1: 'Die Grenzmauern der Staaten' } });
  E('quyuan', -278, 0, 3, 'kun', 'Qu Yuan geht ins Wasser', '屈原', 'Qū Yuán', [28.95, 112.95],
    'Der erste namentlich bekannte Dichter Chinas.',
    'Er warnt den König von Chu vor Qin und wird verbannt.',
    'Als Qin die Hauptstadt von Chu erobert, ertränkt er sich der Überlieferung nach im Fluss Miluo. Fischer rudern hinaus und werfen Reis ins Wasser.',
    'Daran erinnern das Drachenbootfest und die Reispäckchen „zongzi“, jedes Jahr im Frühsommer.', { w: 'Qu Yuan', bild: 'quyuan' });
  E('changping', -260, 0, 2, 'pol', 'Das Gemetzel von Changping', '长平之战', 'Chángpíng zhī zhàn', [35.8, 112.92],
    'Qin vernichtet das Heer von Zhao.',
    'Beide wollen die Festungen von Shangdang. Zhao ersetzt einen vorsichtigen General durch einen theoretisch geschulten.',
    'Qins General Bai Qi kesselt das Zhao-Heer ein und hungert es aus. Laut Sima Qian werden 400.000 Gefangene getötet, vermutlich übertrieben. Massengräber sind gefunden.',
    'Kein Einzelstaat kann Qin mehr aufhalten.', { w: 'Schlacht von Changping', zu: { einigung: 'Der stärkste Gegner ist gebrochen' } });
  E('dujiangyan', -256, 0, 1, 'erf', 'Dujiangyan, Wasser ohne Damm', '都江堰', 'Dūjiāngyàn', [31.0, 103.61],
    'Ein Bewässerungswerk, das seit über 2200 Jahren läuft.',
    'Qin hat Sichuan erobert, doch der Fluss Min überschwemmt oder verdorrt das Land.',
    'Statthalter Li Bing lässt eine Insel in Form eines Fischmauls anlegen, die den Fluss teilt, und einen Berg durchstechen, indem man Fels erhitzt und abschreckt.',
    'Sichuan wird zur Kornkammer. Das Getreide ernährt die Heere, mit denen Qin China erobert.', { w: 'Bewässerungssystem von Dujiangyan', bild: 'dujiangyan', zu: { einigung: 'Korn für Qins Armeen' } });

  /* ---- Qin und Han ---- */
  E('einigung', -221, 0, 1, 'pol', 'Der Erste Kaiser eint China', '秦始皇', 'Qín Shǐhuáng', [34.33, 108.72],
    'Sieben Reiche werden eins, unter einem neuen Titel.',
    'Generationen von Reformen, Sichuans Korn und zerstrittene Gegner.',
    'Zwischen 230 und 221 v. Chr. erobert König Zheng alle sechs Rivalen. Er nennt sich „Erster Erhabener Kaiser“ und lässt Schrift, Münzen, Gewichte und Achsbreiten angleichen. Der alte Adel muss in die Hauptstadt ziehen.',
    'Trotz aller späteren Teilungen gilt Einheit nun als Normalzustand. Der Kaisertitel hält bis 1912.',
    { w: 'Qin Shihuangdi', bild: 'qinshihuang', zu: { mauer1: 'Die Grenze nach Norden wird geschlossen', buecher: 'Einheit auch im Denken', terrakotta: 'Ein Heer für die Ewigkeit', chenaufstand: 'Der Preis der Eile' } });
  E('mauer1', -214, 0, 1, 'pol', 'Die erste Lange Mauer', '万里长城', 'wànlǐ chángchéng', [41.0, 109.9],
    'Alte Grenzwälle werden zu einer Linie verbunden.',
    'Nördlich leben Reitervölker, die Qin gerade aus dem Ordos-Bogen vertrieben hat.',
    'General Meng Tian verbindet mit Soldaten, Sträflingen und Zwangsarbeitern die Wälle der früheren Staaten, meist aus Stampflehm. Von dieser Mauer steht heute kaum etwas.',
    'Die Mauer wird zum Symbol für Schutz und für Tyrannei. Die steinerne Mauer der Fotos kommt erst 1700 Jahre später.',
    { w: 'Chinesische Mauer', sicht: ['Eine einzige Mauer, über 2000 Jahre alt, sogar vom Mond aus zu sehen.', 'Es waren viele Mauern aus vielen Zeiten, oft weit voneinander entfernt. Die Mauer der Fotos stammt aus der Ming-Zeit. Und vom Mond aus sieht man sie nicht.'], zu: { heqin: 'Die Steppe eint sich ebenfalls', chenaufstand: 'Zwangsarbeit schürt Hass', mauer2: 'Die Ming bauen neu, in Stein' } });
  E('buecher', -213, 0, 2, 'phi', 'Die Bücherverbrennung', '焚书坑儒', 'fén shū kēng rú', [34.33, 108.72],
    'Der Kaiser will keine Vergleiche mit früher.',
    'Gelehrte berufen sich auf das Altertum, um die Gegenwart zu kritisieren.',
    'Kanzler Li Si lässt Chroniken und Philosophie einziehen; Medizin, Ackerbau und Orakel bleiben erlaubt. Im Jahr darauf sollen 460 Gelehrte getötet worden sein; Einzelheiten sind umstritten, denn berichtet haben die Gegner.',
    'Han-Gelehrte müssen die Klassiker mühsam rekonstruieren und werden dadurch erst recht wichtig.',
    { w: 'Bücherverbrennung', zu: { wudi: 'Das Pendel schlägt zurück', kulturrev: 'Der Vergleich wird 1966 wieder gezogen' } });
  E('terrakotta', -210, 0, 1, 'kun', 'Die Terrakotta-Armee', '兵马俑', 'bīngmǎyǒng', [34.38, 109.28],
    'Tausende Krieger aus Ton bewachen den toten Kaiser.',
    'Der Kaiser fürchtet den Tod, sucht Unsterblichkeitselixiere und baut fast vierzig Jahre an seinem Grab.',
    'Rund 8000 Soldaten, Pferde und Wagen entstehen aus vorgefertigten Teilen, jedes Gesicht wird einzeln bearbeitet. Einst waren sie bunt bemalt. 1974 stießen Bauern beim Brunnenbau darauf.',
    'Das eigentliche Grab unter dem Hügel ist bis heute ungeöffnet. Man fürchtet, den Inhalt zu zerstören.',
    { w: 'Terrakotta-Armee', bild: 'terrakotta' });
  E('chenaufstand', -209, 0, 3, 'pol', 'Zwei Bauern gegen das Reich', '陈胜吴广起义', 'Chén Shèng Wú Guǎng qǐyì', [33.6, 116.9],
    '„Sind Könige und Fürsten denn als solche geboren?“',
    'Regen hält einen Trupp Zwangsverpflichteter auf. Auf Verspätung steht, so heißt es, der Tod.',
    'Chen Sheng und Wu Guang beschließen, dass Aufstand auch nicht gefährlicher ist. Ihr Heer zerfällt nach einem halben Jahr, doch überall erheben sich andere.',
    'Der erste große Bauernaufstand der chinesischen Geschichte. 206 v. Chr. ergibt sich Qin.',
    { w: 'Chen Sheng', zu: { gaixia: 'Die Erben kämpfen um das Reich' } });
  E('gaixia', -202, 0, 1, 'pol', 'Bauernsohn schlägt Adligen', '楚汉相争', 'Chǔ Hàn xiāngzhēng', [33.5, 117.5],
    'Liu Bang besiegt Xiang Yu und gründet die Han.',
    'Nach dem Fall der Qin teilt der brillante, stolze Xiang Yu das Reich auf und macht sich Feinde.',
    'Vier Jahre Krieg. In Gaixia hört Xiang Yu nachts aus dem feindlichen Lager Lieder seiner Heimat und glaubt alles verloren. Er nimmt Abschied von seiner Geliebten Yu Ji und tötet sich.',
    'Die Han regieren mit Unterbrechung 400 Jahre. Der Abschied lebt weiter in der Pekingoper „Lebewohl, meine Konkubine“.',
    { w: 'Xiang Yu (General)', zu: { heqin: 'Die junge Dynastie ist schwach', wudi: 'Aus dem Provisorium wird ein Weltreich' } });
  E('heqin', -200, 0, 2, 'pol', 'Frieden durch Prinzessinnen', '和亲', 'héqīn', [40.08, 113.3],
    'Die Han zahlen, damit die Xiongnu nicht angreifen.',
    'Kaiser Gaozu wird bei Baideng sieben Tage von Modus Reitern eingekesselt.',
    'China schickt fortan Prinzessinnen, Seide, Wein und Reis in die Steppe. Es ist billiger als Krieg, aber demütigend.',
    'Überfälle gibt es trotzdem immer wieder, aber keinen großen Krieg. Das Reich erholt sich gut sechzig Jahre lang, bis Kaiser Wu zurückschlägt.', { w: 'Heqin', zu: { zhangqian: 'Kaiser Wu sucht Verbündete gegen die Xiongnu', chanyuan: 'Dasselbe Prinzip 1200 Jahre später' } });
  E('mawangdui', -168, 0, 2, 'kun', 'Die Dame von Mawangdui', '马王堆', 'Mǎwángduī', [28.21, 113.02],
    'Eine Tote, so gut erhalten, dass man ihre letzte Mahlzeit kennt.',
    'Reiche Familien der Han richten Gräber ein wie Wohnungen für das Jenseits.',
    'Lady Dai liegt in vier Särgen, umhüllt von zwanzig Lagen Seide. Ein bemaltes Banner zeigt ihre Reise zum Himmel. Ein Gewand aus hauchdünner Seide wiegt nur 49 Gramm. Im Magen: Melonenkerne.',
    'Im Nachbargrab lagen die ältesten fast vollständigen Handschriften des Daodejing. Alles ist im Museum von Changsha zu sehen.', { ca: 1, w: 'Mawangdui', bild: 'mawangdui' });
  E('zhangqian', -138, 0, 1, 'han', 'Zhang Qian öffnet den Westen', '丝绸之路', 'sīchóu zhī lù', [39.5, 98.5],
    'Aus einer gescheiterten Mission wird die Seidenstraße.',
    'Kaiser Wu sucht Verbündete gegen die Xiongnu.',
    'Zhang Qian wird unterwegs gefangen, heiratet, flieht nach zehn Jahren und erreicht das heutige Usbekistan. Ein Bündnis bringt er nicht zurück, dafür Berichte über Städte, Wein und „himmlische Pferde“.',
    'Die Han sichern den Hexi-Korridor mit Festungen und Mauern. Karawanen tragen Seide bis Rom. Der Name „Seidenstraße“ stammt erst aus dem 19. Jahrhundert. Bekannt machte ihn 1877 ein Deutscher, Ferdinand von Richthofen.',
    { w: 'Seidenstraße', bild: 'zhangqian', sicht: ['Man stellte sich eine Straße vor, auf der Karawanen Seide von Chang’an bis nach Rom brachten.', 'Es war ein Netz aus vielen Wegen. Waren gingen von Hand zu Hand, kaum jemand reiste die ganze Strecke. Und es wanderte weit mehr als Seide: Religionen, Pferde, Musik, Krankheiten, Papier.'], zu: { buddhismus: 'Auf demselben Weg kommt Buddha', dunhuang: 'Oasen werden Kultorte', changan: 'Die Welt kommt nach Chang’an', seidenstr2: 'Xi Jinping beruft sich darauf' } });
  E('wudi', -136, 0, 1, 'phi', 'Konfuzius wird Staatslehre', '独尊儒术', 'dú zūn rúshù', [34.32, 108.87],
    'Kaiser Wu legt den Grundstein: Aus einem Philosophen wird das Fundament des Staates.',
    'Ein Großreich lässt sich nicht nur mit Strafen regieren. Es braucht gebildete Beamte und gemeinsame Werte.',
    'Der Kaiser richtet Lehrstühle für die fünf Klassiker ein, 124 v. Chr. eine Akademie. In der Praxis regiert er hart: Man sagt, außen Konfuzius, innen Gesetz. Unter seinen hohen Beamten bleiben Konfuzianer eine Minderheit.',
    'Erst unter seinen Nachfolgern setzt sich die Lehre am Hof durch. Später gilt: Wer Beamter werden will, studiert Konfuzius. Das bleibt so bis 1905.', { w: 'Han Wudi', sicht: ['Kaiser Wu habe die Lehre des Konfuzius mit einem Schlag zur Staatslehre gemacht und alle anderen Schulen verdrängt.', 'Forscherinnen und Forscher haben nachgezählt: Nur wenige seiner hohen Beamten waren Konfuzianer. Der Durchbruch kam erst nach ihm, im 1. Jahrhundert v. Chr. Spätere Gelehrte haben den Anfang verklärt.'], zu: { pruefung: 'Aus Empfehlungen werden Prüfungen', simaqian: 'Der Historiker an Wus Hof', salz: 'Kriege kosten Geld' } });
  E('salz', -117, 0, 3, 'all', 'Der Staat verkauft Salz', '盐铁专卖', 'yán tiě zhuānmài', [34.32, 108.87],
    'Monopole auf Salz und Eisen füllen die Kriegskasse.',
    'Die Feldzüge gegen die Xiongnu haben die Vorräte verbraucht.',
    'Salz, Eisen und zeitweise Alkohol werden Staatssache. 81 v. Chr. streiten Minister und Gelehrte öffentlich: Darf der Staat mit dem Volk um Profit konkurrieren?',
    'Der Streit um Markt und Staat zieht sich durch die ganze chinesische Geschichte. Das Salzmonopol wurde erst 2017 gelockert.', { w: 'Salzregal', zu: { wanganshi: 'Dieselbe Frage bei den Song' } });
  E('simaqian', -91, 0, 2, 'kun', 'Sima Qian schreibt alles auf', '史记', 'Shǐjì', [35.4, 110.45],
    'Der Vater der chinesischen Geschichtsschreibung.',
    'Er verteidigt vor Kaiser Wu einen besiegten General und wird zum Tod verurteilt.',
    'Statt Selbstmord wählt er die Kastration, um das Werk seines Vaters zu beenden. In 130 Kapiteln erzählt er von Kaisern, Mördern, Händlern und Fremden.',
    'Jede Dynastie schreibt fortan die Geschichte ihrer Vorgängerin. Vieles, was du hier über Qin und die frühe Zeit liest, stammt von ihm.', { ca: 1, w: 'Shiji', bild: 'simaqian' });
  E('wangmang', 9, 23, 2, 'pol', 'Wang Mang greift nach dem Thron', '王莽', 'Wáng Mǎng', [34.32, 108.87],
    'Reformer oder Räuber? Eine Dynastie mit nur einem Kaiser.',
    'Kinderkaiser auf dem Thron, Großgrundbesitzer auf dem Land.',
    'Er verstaatlicht Boden, verbietet Sklavenhandel und ändert viermal die Währung. Dann bricht der Gelbe Fluss aus, und Hungernde ziehen als „Rote Augenbrauen“ durchs Land.',
    'Die Han kehren zurück, aber gestützt auf reiche Clans. Das schwächt sie auf Dauer.', { w: 'Wang Mang', zu: { gelbeturbane: 'Das Landproblem bleibt ungelöst' } });
  E('buddhismus', 68, 0, 1, 'phi', 'Buddha kommt nach China', '白马寺', 'Báimǎ sì', [34.72, 112.6],
    'Eine indische Religion wandert über die Seidenstraße ein.',
    'Händler und Mönche aus Zentralasien bringen ihren Glauben mit.',
    'Der Legende nach träumt Kaiser Ming von einem goldenen Mann und schickt Boten aus. Sie kehren mit zwei Mönchen und einem weißen Pferd voller Schriften zurück.',
    'Als die Han zerbrechen, bietet der Buddhismus Trost, den Konfuzius nicht gibt. Er wird chinesisch und wandert weiter nach Korea und Japan.',
    { ca: 1, w: 'Tempel des weißen Pferdes', zu: { dunhuang: 'Höhlen voller Buddhas', yungang: 'Kaiser lassen Buddhas meißeln', faxian: 'Mönche suchen die Originale' } });
  E('banchao', 97, 0, 3, 'han', 'Fast bis nach Rom', '甘英', 'Gān Yīng', [38.5, 68.0],
    'Ein Gesandter kehrt am Meer um, kurz vor dem Ziel.',
    'General Ban Chao hat das Tarimbecken unter Kontrolle und will wissen, wer am anderen Ende kauft.',
    'Gan Ying kommt bis an ein Meer im Westen, wohl den Persischen Golf. Parther erzählen ihm, die Überfahrt dauere bis zu zwei Jahre. Sie verdienen als Zwischenhändler.',
    'China und Rom wissen voneinander, treffen sich aber kaum. 166 erscheinen Händler, die sich als Gesandte Marc Aurels ausgeben.', { w: 'Gan Ying' });
  E('papier', 105, 0, 1, 'erf', 'Papier', '造纸术', 'zàozhǐshù', [34.7, 112.6],
    'Der Eunuch Cai Lun macht aus Lumpen ein Weltmedium.',
    'Bambusstreifen sind schwer, Seide ist teuer, die Verwaltung wächst.',
    'Cai Lun verbessert ein älteres Verfahren: Baumrinde, Hanf, Lumpen und Fischernetze werden zu Brei und auf Siebe geschöpft. Er legt es dem Kaiser vor.',
    'Schreiben wird billig. Nach 751 gelangt das Wissen in die islamische Welt, im 13. und 14. Jahrhundert nach Italien und Deutschland.',
    { w: 'Papier', zu: { buchdruck: 'Ohne Papier kein Druck', papiergeld: 'Auch Geld wird aus Papier', talas: 'Der Weg nach Westen' } });
  E('zhangheng', 132, 0, 2, 'erf', 'Der Erdbebenmelder', '地动仪', 'dìdòngyí', [34.7, 112.6],
    'Acht Drachen, acht Kröten, eine Kugel.',
    'Erdbeben gelten als Zeichen des Himmels. Der Hof will sofort wissen, wo es bebt.',
    'Zhang Heng baut ein Bronzegefäß, in dem ein Mechanismus bei Erschütterung eine Kugel aus einem Drachenmaul fallen lässt und die Richtung anzeigt. Das Original ist verloren, Nachbauten sind Vermutungen.',
    'Zhang Heng berechnet auch Pi und kartiert Sterne: ein Universalgelehrter seiner Zeit.', { w: 'Zhang Heng' });
  E('gelbeturbane', 184, 0, 1, 'pol', 'Aufstand der Gelben Turbane', '黄巾起义', 'Huángjīn qǐyì', [37.0, 115.5],
    'Eine Heilslehre bringt die Han ins Wanken.',
    'Seuchen, Hunger und ein Hof, an dem Eunuchen und Clans sich bekämpfen.',
    'Der Heiler Zhang Jue verspricht ein Zeitalter des Großen Friedens. Hunderttausende tragen gelbe Tücher. Der Aufstand wird nach Monaten zerschlagen, Ableger kämpfen jahrelang weiter.',
    'Die Generäle, die ihn niederwerfen, geben ihre Armeen nicht zurück. Aus ihnen werden die Herren der Drei Reiche.',
    { w: 'Aufstand der Gelben Turbane', zu: { chibi: 'Generäle kämpfen um die Reste', taiping: 'Dasselbe Versprechen: „Großer Frieden“' } });
  E('chibi', 208, 0, 1, 'pol', 'Schlacht an der Roten Wand', '赤壁之战', 'Chìbì zhī zhàn', [29.87, 113.62],
    'Brennende Schiffe verhindern die Wiedervereinigung.',
    'Cao Cao beherrscht den Norden und den Han-Kaiser. Nun will er den Süden.',
    'Sun Quan und Liu Bei verbünden sich. Cao Caos Soldaten sind seekrank, die Schiffe aneinandergekettet. Brander setzen sie in Flammen.',
    'China bleibt dreigeteilt. Kaum eine Schlacht ist berühmter, durch den Roman „Die Drei Reiche“, Opern und Filme.', { w: 'Schlacht von Chibi', bild: 'chibi', zu: { dreireiche: 'Drei Lager, drei Kaiser' } });

  /* ---- Zeit der Teilung ---- */
  E('dreireiche', 220, 0, 1, 'pol', 'Drei Kaiser zugleich', '三国', 'Sānguó', [34.7, 112.6],
    'Die Han enden, Wei, Shu und Wu entstehen.',
    'Nach Cao Caos Tod sieht sein Sohn keinen Grund mehr, einen Schattenkaiser zu dulden.',
    'Cao Pi lässt den letzten Han-Kaiser „freiwillig“ abdanken. Liu Bei und Sun Quan erkennen das nicht an und machen sich selbst zu Kaisern.',
    'Sechzig Jahre Krieg, die Bevölkerung in den Steuerlisten schrumpft drastisch. Zugleich entsteht Chinas größter Heldenstoff.', { w: 'Zeit der Drei Reiche', zu: { zhugeliang: 'Shu kämpft um das Erbe der Han', romane: 'Daraus wird ein Roman' } });
  E('zhugeliang', 234, 0, 3, 'pol', 'Zhuge Liang stirbt im Feldlager', '诸葛亮', 'Zhūgě Liàng', [34.27, 107.6],
    'Der klügste Kanzler Chinas scheitert an der Übermacht.',
    'Er hat dem sterbenden Liu Bei versprochen, die Han wiederherzustellen.',
    'Fünfmal zieht er durch die Berge gegen Wei. Beim letzten Feldzug stirbt er mit 53 Jahren an Erschöpfung auf der Ebene von Wuzhang.',
    'Er wird zum Inbegriff von Klugheit und Treue. In Chengdu steht sein Tempel.', { w: 'Zhuge Liang' });
  E('jineinigung', 280, 0, 3, 'pol', 'Eine Einheit auf Zeit', '西晋统一', 'Xī Jìn tǒngyī', [32.06, 118.8],
    'Die Jin besiegen Wu und einen China für ein Vierteljahrhundert.',
    'Shu ist 263 gefallen, Wu durch Machtkämpfe gelähmt.',
    'Eine in Sichuan gebaute Flotte fährt den Jangtse hinab. Eisenketten im Fluss schmelzen die Angreifer mit Fackeln.',
    'Aus Sorge vor Usurpatoren gibt der Kaiser seinen Söhnen eigene Armeen. Das wird das Problem.', { w: 'Jin Wudi', zu: { luoyangfall: 'Acht Prinzen zerstören das Reich' } });
  E('luoyangfall', 311, 0, 1, 'pol', 'Luoyang brennt, der Adel flieht', '永嘉之乱', 'Yǒngjiā zhī luàn', [34.72, 112.63],
    'Der Norden geht verloren, der Süden wird chinesisch.',
    'Prinzen der Jin bekriegen sich ab 291 und werben Reiter der Xiongnu und Xianbei an. Die merken, wie schwach der Hof ist.',
    'Xiongnu-Truppen nehmen Luoyang ein und den Kaiser gefangen. Rund eine Million Menschen ziehen in den folgenden Jahrzehnten nach Süden.',
    'Der Schwerpunkt Chinas beginnt an den Jangtse zu wandern. Manche Familien im Süden führen ihren Stammbaum bis heute auf diese Flucht zurück.',
    { w: 'Fünf Barbaren', zu: { wangxizhi: 'Die Eliten blühen im Süden auf', feishui: 'Der Norden will alles', yungang: 'Neue Herrscher suchen neue Götter' } });
  E('wangxizhi', 353, 0, 2, 'kun', 'Das Treffen am Orchideenpavillon', '兰亭序', 'Lántíng xù', [29.95, 120.5],
    'Das berühmteste Schriftstück Chinas entsteht bei einem Trinkspiel.',
    'Geflohene Adelsfamilien finden im Süden Muße und schöne Landschaft.',
    'Bei Shaoxing sitzen 42 Freunde an einem Bach. Weinbecher treiben vorbei; vor wem einer hält, der dichtet oder trinkt. Wang Xizhi schreibt das Vorwort, leicht angetrunken und unübertroffen.',
    'Kalligrafie wird zur höchsten Kunst. Kaiser Taizong soll das Original mit ins Grab genommen haben. Erhalten sind Kopien.', { w: 'Wang Xizhi', bild: 'lanting' });
  E('dunhuang', 366, 0, 1, 'kun', 'Die Höhlen von Dunhuang', '莫高窟', 'Mògāo kū', [40.04, 94.8],
    'Tausend Jahre Malerei in der Wüste.',
    'Dunhuang ist die letzte Oase vor der Wüste. Reisende stiften für gute Heimkehr.',
    'Ein Mönch sieht tausend Buddhas im Abendlicht und schlägt die erste Höhle. Bis ins 14. Jahrhundert kommen Hunderte dazu, 492 davon sind bemalt.',
    'Um 1900 findet man eine zugemauerte Bibliothek mit rund 50.000 Schriften, darunter das älteste datierte gedruckte Buch. Vieles kauften Europäer billig auf; es liegt heute in London und Paris.',
    { w: 'Mogao-Grotten', bild: 'dunhuang', zu: { buchdruck: 'Hier lag das Diamant-Sutra' } });
  E('feishui', 383, 0, 2, 'pol', 'Schlacht am Fei-Fluss', '淝水之战', 'Féishuǐ zhī zhàn', [32.6, 116.8],
    'Ein Rückzug wird zur Flucht, der Süden bleibt frei.',
    'Fu Jian von der Früheren Qin hat den Norden geeint und will ganz China.',
    'Sein riesiges, bunt gemischtes Heer soll ein Stück zurückweichen, um den Gegner über den Fluss zu lassen. Jemand ruft „Wir sind geschlagen“, und die Ordnung löst sich auf.',
    'Sein Reich zerfällt sofort. Die Teilung in Nord und Süd dauert noch zwei Jahrhunderte.', { w: 'Fu Jian', zu: { yungang: 'Die Tuoba steigen im Norden auf' } });
  E('faxian', 399, 412, 3, 'phi', 'Faxian wandert nach Indien', '法显', 'Fǎxiǎn', [34.3, 108.9],
    'Mit über sechzig Jahren zu Fuß durch die Wüste.',
    'In China fehlen verlässliche Ordensregeln.',
    'Faxian geht durch die Taklamakan, „nur Totengebeine weisen den Weg“, studiert in Indien und kehrt auf dem Seeweg über Sri Lanka zurück.',
    'Sein Reisebericht ist eine Hauptquelle für das alte Indien und ein Vorbild für Xuanzang.', { w: 'Faxian', zu: { xuanzang: 'Der berühmtere Nachfolger' } });
  E('yungang', 460, 0, 2, 'kun', 'Die Buddhas von Yungang', '云冈石窟', 'Yúngāng shíkū', [40.11, 113.13],
    'Ein Reitervolk meißelt Kaiser als Buddhas in den Fels.',
    'Nach einer Buddhistenverfolgung will ein neuer Kaiser der Nördlichen Wei Buße tun und Größe zeigen.',
    'Bei Datong entstehen in gut sechzig Jahren 51.000 Figuren, die größte 17 Meter hoch. Man sieht Einflüsse aus Indien, Zentralasien und sogar Griechenland.',
    'Nach dem Umzug des Hofes setzt man das Werk in Longmen bei Luoyang fort, nun mit chinesischeren Gesichtern.', { w: 'Yungang-Grotten', bild: 'yungang', zu: { xiaowen: 'Derselbe Hof zieht nach Luoyang' } });
  E('xiaowen', 494, 0, 2, 'pol', 'Ein Kaiser verbietet die eigene Sprache', '孝文帝改革', 'Xiàowéndì gǎigé', [34.56, 112.47],
    'Die Nördlichen Wei übernehmen vieles aus China und bringen Eigenes mit.',
    'Eine kleine Kriegerschicht kann Millionen Bauern nicht auf Dauer vom Pferd aus regieren.',
    'Kaiser Xiaowen täuscht einen Feldzug vor und verlegt so den Hof nach Luoyang. Adlige müssen Chinesisch sprechen, chinesische Namen annehmen und einheiraten.',
    'Aus der Mischung entsteht die Elite der Sui und Tang. Die Garnisonen im Norden aber rebellieren.', { w: 'Nördliche Wei-Dynastie', sicht: ['Eroberer aus der Steppe würden früher oder später „chinesisch“. Man nannte das Sinisierung.', 'Der Einfluss lief in beide Richtungen. Die Steppe brachte Reitkunst, Hosen, Musik und eigene Familienregeln mit. Auch das Kaiserhaus der Tang stammt aus solchen gemischten Familien.'], zu: { sui: 'Die Mischfamilien einen China' } });
  E('shaolin', 495, 0, 2, 'phi', 'Das Kloster Shaolin', '少林寺', 'Shàolín sì', [34.51, 112.94],
    'Wiege des Chan-Buddhismus und des Kung-Fu, zumindest in der Legende.',
    'Kaiser Xiaowen fördert Klöster nahe der neuen Hauptstadt.',
    'Das Kloster wird für einen indischen Mönch gebaut. Später soll Bodhidharma hier neun Jahre vor einer Wand meditiert haben. Belegt ist, dass 13 Mönche 621 für die Tang kämpften.',
    'Chan wird in Japan zu Zen. Der Kampfsport ist sicher ab der Ming-Zeit bezeugt; heute ist Shaolin eine Weltmarke.', { w: 'Shaolin' });
}
