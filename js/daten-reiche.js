/* Epochen und Reiche.
   Jahre v. Chr. sind negativ (-221 = 221 v. Chr.).
   Epoche: w = Höhe in der Übersicht (die Zeitachse ist gestaucht, damit auch kurze Epochen lesbar sind).
   Reich:  seg = [[von, bis, links, rechts], …] Lage der Spalte, 0–1. Norden steht links, Süden rechts. */
window.CH = { epochen: [], reiche: [], ereignisse: [], faeden: [], orte: [], europa: [], staaten: [], lagen: [], bilder: {} };

CH.epochen = [
  { id: 'frueh', n: 'Frühe Kulturen', y0: -5000, y1: -2070, w: .95, farbe: '#a86200', stoff: 'Erdbraun wie Yangshao-Keramik', bild: 'yangshao',
    k: 'Dörfer, Hirse, Reis und Jade',
    t: 'China beginnt nicht an einem Ort. Am Gelben Fluss wächst Hirse, am Jangtse Reis, und an vielen Stellen entstehen eigene Kulturen mit Keramik, Jade und ersten Städten. Geschrieben wird noch nicht: Was wir wissen, kommt aus der Erde.' },
  { id: 'bronze', n: 'Könige der Bronzezeit', y0: -2070, y1: -770, w: 1, farbe: '#1e5d58', stoff: 'Dunkelgrün wie die Patina alter Bronze', bild: 'bronze',
    k: 'Xia, Shang und Westliche Zhou',
    t: 'Aus Kulturen werden Königreiche. Die Shang ritzen die ersten chinesischen Schriftzeichen in Knochen, die Zhou erfinden das „Mandat des Himmels“: Wer schlecht regiert, verliert das Recht zu herrschen. Diese Idee begleitet China bis heute.' },
  { id: 'zhou', n: 'Zerfall und Philosophen', y0: -770, y1: -221, w: 1, farbe: '#a5c66f', stoff: 'Hellgrün wie Bambus, auf dem man damals schrieb', bild: 'konfuzius',
    k: 'Östliche Zhou: viele Reiche, große Denker',
    t: 'Der Zhou-König regiert nur noch dem Namen nach. Hunderte Kleinstaaten bekämpfen sich, bis sieben übrig sind. Gerade in diesem Chaos fragen Denker wie Konfuzius und Laozi, wie Ordnung möglich ist. Am Ende schluckt das straff organisierte Qin alle anderen.' },
  { id: 'han', n: 'Das erste Kaiserreich', y0: -221, y1: 220, w: 1.1, farbe: '#793cc3', stoff: 'Violett wie das Han-Purpur, die Farbe auf den Tonkriegern', bild: 'terrakotta',
    k: 'Qin und Han: China wird eins',
    t: 'Qin eint China mit Gewalt und zerbricht nach 15 Jahren. Die Han übernehmen den Bauplan, mildern ihn mit Konfuzius ab und regieren vier Jahrhunderte. Nach ihnen nennt sich heute die Mehrheit der Chinesen „Han“.' },
  { id: 'teilung', n: 'Zeit der Teilung', y0: 220, y1: 589, w: 1, farbe: '#8a8883', stoff: 'Grau wie die Steinbuddhas von Yungang', bild: 'yungang',
    k: 'Drei Reiche, Jin, Nord und Süd',
    t: 'Dreieinhalb Jahrhunderte lang gibt es kaum ein geeintes China. Steppenvölker herrschen im Norden, chinesische Adelsfamilien fliehen in den Süden. Der Buddhismus wird zur Massenreligion, und der Süden wird erstmals wirtschaftlich wichtig.' },
  { id: 'tang', n: 'Weltreich Sui und Tang', y0: 589, y1: 907, w: 1.1, farbe: '#f17c00', stoff: 'Orange wie die Dreifarben-Glasur der Tang', bild: 'tangpferd',
    k: 'Kaiserkanal, Dichter, Seidenstraße',
    t: 'Die Sui einen das Land und verausgaben sich, die Tang ernten. Chang’an ist wohl die größte Stadt der Welt, voller Händler, Mönche und Musiker aus ganz Asien. Dann bricht 755 ein General den Glanz, und die Macht zersplittert langsam.' },
  { id: 'song', n: 'Song und ihre Rivalen', y0: 907, y1: 1279, w: 1.15, farbe: '#a4e4d3', stoff: 'Seladon wie Song-Porzellan', bild: 'qingming',
    k: 'Reich, erfindungsreich, bedrängt',
    t: 'Die Song sind militärisch schwach und wirtschaftlich beispiellos: Papiergeld, Buchdruck, Kompass, Millionenstädte. Im Norden herrschen nacheinander Kitan, Jurchen und Mongolen. China ist in dieser Zeit nur einer von mehreren Staaten.' },
  { id: 'yuan', n: 'Mongolenherrschaft', y0: 1279, y1: 1368, w: .95, farbe: '#27a5d0', stoff: 'Türkis wie Yuan-Glasur', bild: 'kublai',
    k: 'Yuan: China als Teil eines Weltreichs',
    t: 'Zum ersten Mal regieren Eroberer ganz China. Kublai Khan macht Peking zur Hauptstadt, Karawanen ziehen sicher von Italien bis an den Pazifik. Seuchen, Fluten und Misstrauen beenden die Herrschaft nach knapp hundert Jahren.' },
  { id: 'ming', n: 'Ming', y0: 1368, y1: 1644, w: 1.05, farbe: '#122a98', stoff: 'Kobaltblau wie Ming-Porzellan', bild: 'verbotene',
    k: 'Verbotene Stadt und Große Mauer',
    t: 'Ein Bauernsohn vertreibt die Mongolen. Seine Nachfolger bauen die Verbotene Stadt, schicken riesige Flotten bis Afrika und ziehen sich dann zurück. Fast alles, was man heute als Große Mauer besichtigt, stammt aus dieser Zeit.' },
  { id: 'qing', n: 'Qing', y0: 1644, y1: 1912, w: 1.2, farbe: '#ffdc2e', stoff: 'Gelb wie die Dachziegel des Kaiserpalasts', bild: 'qianlong',
    k: 'Größte Ausdehnung, tiefer Fall',
    t: 'Die Mandschu verdoppeln das Reichsgebiet ungefähr und prägen damit Chinas heutige Grenzen. Im 19. Jahrhundert treffen Opium, Kanonenboote und Bürgerkriege auf einen erstarrten Hof. 1912 endet das Kaisertum nach über 2000 Jahren.' },
  { id: 'republik', n: 'Republik und Krieg', y0: 1912, y1: 1949, w: .95, farbe: '#1e1e2b', stoff: 'Tinte wie die Zeitungen des Umbruchs', bild: 'sunyatsen',
    k: 'Warlords, Japan, Bürgerkrieg',
    t: 'Die Republik soll China retten und zerfällt in Machtbereiche von Generälen. Nationalisten und Kommunisten kämpfen gegeneinander, dann gegen Japan, dann wieder gegeneinander. Am Ende gibt es zwei chinesische Regierungen, und das ist bis heute so.' },
  { id: 'vr', n: 'Volksrepublik', y0: 1949, y1: 2027, w: 1.2, farbe: '#a80036', stoff: 'Rot wie die Staatsflagge', bild: 'gruendung',
    k: 'Von Mao bis heute',
    t: 'Mao formt das Land mit Kampagnen um, die Millionen das Leben kosten. Nach seinem Tod öffnet Deng Xiaoping die Wirtschaft, und Hunderte Millionen Menschen entkommen der Armut. Politisch bleibt die Partei allein an der Macht, unter Xi Jinping straffer als zuvor.' }
];

{
  const R = (id, ep, n, hz, py, seg, stadt, k, t, ende, blieb, x = {}) =>
    CH.reiche.push(Object.assign({ id, ep, n, hz, py, seg, stadt, k, t, ende, blieb, y0: Math.min(...seg.map(s => s[0])), y1: Math.max(...seg.map(s => s[1])) }, x));

  /* ---- Frühe Kulturen ---- */
  R('yangshao', 'frueh', 'Yangshao-Kultur', '仰韶文化', 'Yǎngsháo wénhuà', [[-5000, -3000, 0, .5]], 'Dörfer am Gelben Fluss',
    'Hirsebauern mit kunstvoll bemalter Keramik.',
    'In Dörfern wie Banpo bei Xi’an leben Menschen in halb eingetieften Häusern hinter einem Graben. Sie bauen Hirse an, halten Schweine und bemalen ihre Gefäße mit Fischen und Gesichtern.',
    'Kein Untergang, sondern ein Übergang: Die Dörfer werden größer und ungleicher, aus Yangshao wird die Longshan-Kultur.',
    'Hirse, Schweinezucht und die Siedlungen am mittleren Gelben Fluss, der späteren Kernregion Chinas.', { ca: 1, w: 'Yangshao-Kultur' });
  R('hongshan', 'frueh', 'Hongshan-Kultur', '红山文化', 'Hóngshān wénhuà', [[-4700, -2900, .5, .75]], 'Nordosten, nahe der heutigen Inneren Mongolei',
    'Jade und Heiligtümer im Nordosten.',
    'Weit nördlich vom Gelben Fluss entstehen Steingräber, ein „Göttinnentempel“ und Jadefiguren, darunter ein eingerollter Schweinedrache.',
    'Vermutlich trugen Klimawandel und Trockenheit bei; sicher weiß man es nicht.',
    'Jade als heiliges Material und möglicherweise eine der frühesten Formen des Drachens.', { ca: 1, w: 'Hongshan-Kultur' });
  R('liangzhu', 'frueh', 'Liangzhu-Kultur', '良渚文化', 'Liángzhǔ wénhuà', [[-3300, -2300, .75, 1]], 'Liangzhu bei Hangzhou',
    'Eine Wasserstadt mit Dämmen, lange vor den Dynastien.',
    'Im Jangtse-Delta entsteht eine ummauerte Stadt mit Kanälen, Staudämmen und Reisfeldern. Mächtige Tote werden mit Hunderten Jadeobjekten begraben.',
    'Wahrscheinlich machten starke Regenfälle und Überflutungen das Gebiet unbewohnbar.',
    'Jadeformen wie die Röhre „cong“, die spätere Könige weiterverwendeten.', { ca: 1, w: 'Liangzhu-Kultur' });
  R('longshan', 'frueh', 'Longshan-Kultur', '龙山文化', 'Lóngshān wénhuà', [[-3000, -2070, 0, .5]], 'viele ummauerte Siedlungen',
    'Mauern, schwarze Keramik, erste Machthaber.',
    'Auf der Töpferscheibe entstehen eierschalendünne schwarze Gefäße. Siedlungen bekommen Mauern aus Stampflehm, Gräber zeigen große Unterschiede zwischen Arm und Reich.',
    'Um 2000 v. Chr. werden viele Zentren aufgegeben, andere wachsen weiter.',
    'Stampflehmbau, Ahnenkult und Orakelknochen: Bausteine der Bronzezeit.', { ca: 1, w: 'Longshan-Kultur' });

  /* ---- Bronzezeit ---- */
  R('xia', 'bronze', 'Xia', '夏', 'Xià', [[-2070, -1600, 0, 1]], 'vielleicht Erlitou bei Luoyang',
    'Die sagenhafte erste Dynastie, nicht gesichert.',
    'Spätere Texte nennen die Xia als erste Dynastie, gegründet von Yu, dem Bezwinger der Flut. Zeitgenössische Schriftquellen fehlen. Viele chinesische Archäologen setzen sie mit der Kultur von Erlitou gleich, viele westliche Forscher sind vorsichtiger.',
    'Der Überlieferung nach war der letzte König Jie ein Tyrann und wurde von den Shang gestürzt.',
    'Die Vorstellung, dass Herrschaft in Dynastien verläuft: ein guter Gründer, ein schlechter Letzter.', { ca: 1, unsicher: 1, w: 'Xia-Dynastie', sicht: ['Zwei Jahrtausende lang galt die Xia in China als gesicherte erste Dynastie. In den 1920er Jahren zweifelten chinesische Gelehrte selbst daran.', 'Der große Palastort Erlitou ist echt und passt in die Zeit. Aber kein Schriftstück nennt dort den Namen Xia. Das Anfangsjahr 2070 v. Chr. legte ein staatliches Projekt im Jahr 2000 fest; die Frage bleibt offen.'] });
  R('shang', 'bronze', 'Shang', '商', 'Shāng', [[-1600, -1046, 0, .7]], 'zuletzt Yin (Anyang)',
    'Orakelknochen, Bronze und die erste Schrift.',
    'Die Könige der Shang befragen ihre Ahnen über Ernte, Krieg und Zahnschmerzen und lassen die Fragen in Knochen ritzen. So beginnt die belegte Geschichte Chinas. Bronzegefäße dienen dem Opfer, Menschenopfer sind verbreitet.',
    'Die Zhou aus dem Westen schlugen das Shang-Heer um 1046 v. Chr. bei Muye. Lange Kriege im Osten hatten die Shang wohl geschwächt.',
    'Die chinesische Schrift, der Ahnenkult und die Kunst des Bronzegusses.', { ca: 1, w: 'Shang-Dynastie' });
  R('sanxing', 'bronze', 'Sanxingdui', '三星堆', 'Sānxīngduī', [[-1600, -1046, .7, 1]], 'bei Chengdu, Sichuan',
    'Eine rätselhafte Bronzekultur im Südwesten.',
    'Zeitgleich mit den Shang gießt man in Sichuan riesige Masken mit vorstehenden Augen, goldverkleidete Köpfe und einen fast vier Meter hohen Bronzebaum. Kein alter Text erwähnt diese Kultur.',
    'Unklar. Die Schätze wurden zerschlagen, verbrannt und in Gruben vergraben; der Schwerpunkt wanderte später nach Jinsha bei Chengdu.',
    'Der Beweis, dass Chinas Bronzezeit viele Zentren hatte.', { ca: 1, w: 'Sanxingdui' });
  R('wzhou', 'bronze', 'Westliche Zhou', '西周', 'Xī Zhōu', [[-1046, -771, 0, 1]], 'Haojing bei Xi’an',
    'Könige mit dem Mandat des Himmels.',
    'Die Zhou rechtfertigen ihren Umsturz mit einem neuen Gedanken: Der Himmel gibt das Mandat nur dem, der gut regiert. Verwandte und Verbündete erhalten Land und schulden dafür Gefolgschaft.',
    'Die Lehnsfürsten wurden mit jeder Generation fremder und mächtiger. 771 v. Chr. töteten Angreifer aus dem Westen und verbündete Fürsten den König.',
    'Das Mandat des Himmels und das Bild einer goldenen Frühzeit, auf das sich Konfuzius beruft.', { w: 'Westliche Zhou-Dynastie' });

  /* ---- Östliche Zhou ---- */
  R('chunqiu', 'zhou', 'Frühlings- und Herbstzeit', '春秋', 'Chūnqiū', [[-770, -475, 0, 1]], 'Luoyang (Zhou-König)',
    'Ein König ohne Macht, hundert Fürsten mit Ehrgeiz.',
    'Der Hof zieht nach Osten, nach Luoyang. Die Fürsten verbeugen sich noch vor dem König, regieren aber selbst. Reihum führt der Stärkste als „Hegemon“. Der Name stammt von einer Chronik des Staates Lu.',
    'Schwache Staaten wurden geschluckt, starke zerrissen von innen. Als der Großstaat Jin in drei Teile zerfiel, galt keine Regel mehr.',
    'Konfuzius, die Diplomatie der Staaten und die Frage, was gute Herrschaft ist.', { w: 'Zeit der Frühlings- und Herbstannalen' });
  R('zhanguo', 'zhou', 'Streitende Reiche', '战国', 'Zhànguó', [[-475, -221, 0, .7]], 'sieben Hauptstädte',
    'Sieben Großstaaten kämpfen ums Ganze.',
    'Qi, Chu, Yan, Han, Zhao, Wei und Qin rüsten auf: Massenheere, Armbrüste, Eisen, Mauern. Fürsten nennen sich nun selbst König. Wer Ideen hat, zieht von Hof zu Hof; so blühen die „Hundert Schulen“.',
    'Bündnisse gegen Qin hielten nie lange. Zwischen 230 und 221 v. Chr. fiel ein Staat nach dem anderen.',
    'Verwaltung durch Beamte statt Adel, Eisenwerkzeuge und fast alle großen Philosophien.', { w: 'Zeit der Streitenden Reiche' });
  R('qinstaat', 'zhou', 'Staat Qin', '秦国', 'Qín guó', [[-475, -221, .7, 1]], 'Xianyang bei Xi’an',
    'Der raue Westen wird zur Kriegsmaschine.',
    'Die anderen Staaten halten Qin für halb barbarisch. Nach den Reformen des Shang Yang zählt dort aber nur noch Leistung auf dem Feld und im Krieg. Bewässerung in Sichuan macht das Land reich.',
    'Kein Untergang, sondern Verwandlung: 221 v. Chr. wird der König von Qin zum Ersten Kaiser.',
    'Gesetz, Verwaltungsbezirke und Leistungsprinzip, der Bauplan des Kaiserreichs.', { w: 'Qin (Staat)' });

  /* ---- Qin und Han ---- */
  R('qin', 'han', 'Qin', '秦', 'Qín', [[-221, -206, 0, .74]], 'Xianyang',
    'Fünfzehn Jahre, die China für immer prägen.',
    'Der Erste Kaiser vereinheitlicht Schrift, Maße, Münzen und Wagenspuren, teilt das Land in Bezirke und baut Straßen, Mauern und sein Grab. Widerspruch wird hart bestraft.',
    'Zu viel Zwangsarbeit, zu harte Strafen, zu schnelle Umwälzung. Nach dem Tod des Kaisers 210 v. Chr. fälschten Hofleute die Nachfolge, und Aufstände brachen los.',
    'Das Kaisertum, die einheitliche Schrift und die Idee, dass China zusammengehört. Vielleicht auch das Wort „China“ selbst.', { w: 'Qin-Dynastie' });
  R('whan', 'han', 'Westliche Han', '西汉', 'Xī Hàn', [[-206, 9, 0, .74]], 'Chang’an (Xi’an)',
    'Ein Bauernsohn gründet das Vorbild aller Dynastien.',
    'Gründer Liu Bang lockert die Gesetze der Qin, behält aber ihre Verwaltung. Kaiser Wu dehnt das Reich bis Zentralasien, Korea und Vietnam aus und fördert die Lehre des Konfuzius.',
    'Kinderkaiser und die Familien der Kaiserinnen rissen die Macht an sich. Im Jahr 9 setzte sich der Regent Wang Mang selbst auf den Thron.',
    'Die Seidenstraße, konfuzianische Beamte und der Name „Han“ für Volk, Sprache und Schrift.', { w: 'Westliche Han-Dynastie' });
  R('xiongnu', 'han', 'Xiongnu', '匈奴', 'Xiōngnú', [[-209, 93, .76, 1]], 'Steppe der Mongolei',
    'Das erste große Steppenreich an der Nordgrenze.',
    'Unter Modu Chanyu einen sich die Reiternomaden zur gleichen Zeit wie China. Die Han kaufen sie erst mit Seide und Prinzessinnen, dann bekämpfen sie sie jahrzehntelang.',
    'Innere Spaltung: Die südlichen Xiongnu unterwarfen sich den Han, die nördlichen wurden bis etwa 90 n. Chr. geschlagen.',
    'Das Dauerthema der chinesischen Geschichte: Wie lebt ein Bauernreich neben der Steppe?', { w: 'Xiongnu' });
  R('xin', 'han', 'Xin', '新', 'Xīn', [[9, 25, 0, .74]], 'Chang’an',
    'Wang Mangs gescheitertes Reformexperiment.',
    'Wang Mang will die ideale Ordnung der Zhou wiederherstellen: Land umverteilen, Sklavenhandel verbieten, neue Münzen ausgeben. Fast alles endet im Chaos.',
    'Der Gelbe Fluss verlagerte sein Bett, Hunger folgte, Bauernheere wie die „Roten Augenbrauen“ zogen los. 23 wurde Wang Mang getötet.',
    'Die Warnung, dass man eine Gesellschaft nicht per Erlass ins Altertum zurückführt.', { w: 'Xin-Dynastie' });
  R('ohan', 'han', 'Östliche Han', '东汉', 'Dōng Hàn', [[25, 93, 0, .74], [93, 220, 0, 1]], 'Luoyang',
    'Die zweite Hälfte: Papier, Buddha und Großfamilien.',
    'Ein Verwandter des alten Kaiserhauses stellt die Han wieder her, nun mit Hauptstadt Luoyang. Papier wird brauchbar, buddhistische Mönche kommen an. Aber Großgrundbesitzer werden reicher als der Staat.',
    'Eunuchen und Adelsclans bekämpften sich am Hof, 184 erhoben sich die Gelben Turbane. Die Generäle, die sie niederschlugen, behielten danach ihre Armeen.',
    'Papier, Buddhismus und das Muster, nach dem spätere Dynastien zerfallen.', { w: 'Östliche Han-Dynastie' });

  /* ---- Zeit der Teilung ---- */
  R('wei', 'teilung', 'Wei', '魏', 'Wèi', [[220, 266, 0, .36]], 'Luoyang',
    'Das nördliche der Drei Reiche.',
    'Cao Caos Sohn setzt den letzten Han-Kaiser ab. Wei hat die meisten Menschen und die stärkste Armee.',
    'Die Generalsfamilie Sima übernahm Schritt für Schritt die Macht und gründete 266 die Jin.',
    'Militärkolonien, die verwüstetes Land wieder bebauten, und die Dichtung der Familie Cao.', { w: 'Wei-Dynastie' });
  R('shu', 'teilung', 'Shu Han', '蜀汉', 'Shǔ Hàn', [[221, 263, .36, .66]], 'Chengdu',
    'Das kleinste Reich mit den größten Helden.',
    'Liu Bei beansprucht das Erbe der Han. Sein Kanzler Zhuge Liang gilt bis heute als Inbegriff des klugen Strategen.',
    'Zu klein für ständige Feldzüge gegen Wei. 263 ergab sich der Sohn des Gründers.',
    'Die Helden Liu Bei, Guan Yu und Zhuge Liang, verehrt in Tempeln, Opern und Videospielen.', { w: 'Shu Han' });
  R('wu', 'teilung', 'Wu', '吴', 'Wú', [[222, 280, .66, 1]], 'Jianye (Nanjing)',
    'Die Flussmacht im Süden.',
    'Die Familie Sun hält den Jangtse mit einer starken Flotte und erschließt den dünn besiedelten Süden.',
    'Streit um die Nachfolge und ein grausamer letzter Herrscher; 280 fuhr die Jin-Flotte den Jangtse hinab.',
    'Nanjing als Hauptstadt und der Beginn des wirtschaftlichen Aufstiegs im Süden.', { w: 'Wu-Dynastie' });
  R('wjin', 'teilung', 'Westliche Jin', '西晋', 'Xī Jìn', [[266, 280, 0, .66], [280, 304, 0, 1], [304, 316, .3, 1]], 'Luoyang',
    'Eine kurze Einheit.',
    'Die Sima einen China 280 wieder, vergeben aber zu viel Macht an ihre Prinzen.',
    'Acht Prinzen führten Krieg gegeneinander und holten Steppenreiter als Söldner. 311 fiel Luoyang, 316 Chang’an.',
    'Eine Massenflucht nach Süden, die Chinas Schwerpunkt verschiebt.', { w: 'Westliche Jin-Dynastie' });
  R('sechzehn', 'teilung', 'Sechzehn Reiche', '十六国', 'Shíliù guó', [[304, 316, 0, .3], [316, 386, 0, .5], [386, 439, 0, .24]], 'wechselnd',
    'Der Norden in den Händen vieler Völker.',
    'Xiongnu, Xianbei, Jie, Di und Qiang gründen Reiche in schneller Folge. Oft regieren sie mit chinesischen Beratern und fördern den Buddhismus.',
    'Kaum ein Reich überlebte seinen Gründer. Die Nördlichen Wei einten den Norden 439.',
    'Vermischung von Steppe und Ackerland: Aus ihr kommen später die Familien der Sui und Tang.', { w: 'Sechzehn Reiche' });
  R('ojin', 'teilung', 'Östliche Jin', '东晋', 'Dōng Jìn', [[317, 420, .5, 1]], 'Jiankang (Nanjing)',
    'Exil der Eliten am Jangtse.',
    'Geflohene Adelsfamilien setzen in Nanjing einen Jin-Prinzen auf den Thron. Politisch schwach, kulturell glänzend: Kalligrafie, Landschaft, Philosophie.',
    'Generäle waren stärker als Kaiser. 420 setzte der General Liu Yu den letzten Jin ab.',
    'Wang Xizhis Kalligrafie und der Süden als Hüter chinesischer Kultur.', { w: 'Östliche Jin-Dynastie' });
  R('nwei', 'teilung', 'Nördliche Wei', '北魏', 'Běi Wèi', [[386, 439, .24, .5], [439, 535, 0, .5]], 'Pingcheng (Datong), dann Luoyang',
    'Ein Steppenvolk herrscht über Bauern und meißelt Buddhas.',
    'Die Tuoba, ein Zweig der Xianbei, einen den Norden. Kaiser Xiaowen verlegt den Hof nach Luoyang und verordnet chinesische Kleidung, Sprache und Namen. Die Tuoba übernehmen vieles, bringen aber auch Eigenes mit.',
    'Die Garnisonen im Norden fühlten sich verraten und rebellierten ab 523. 535 zerfiel das Reich in Ost und West.',
    'Die Grotten von Yungang und Longmen sowie eine Landverteilung, die Sui und Tang übernehmen.', { w: 'Nördliche Wei-Dynastie' });
  R('nordspaet', 'teilung', 'Nördliche Qi und Zhou', '北齐北周', 'Běi Qí, Běi Zhōu', [[535, 581, 0, .5]], 'Ye und Chang’an',
    'Der Norden teilt sich in Ost und West.',
    'Zwei Militärstaaten ringen um den Norden. Der ärmere Westen (Zhou) organisiert Bauern als Milizen und besiegt 577 den reichen Osten (Qi).',
    'General Yang Jian drängte 581 einen Kinderkaiser vom Thron und gründete die Sui.',
    'Die Milizarmee, mit der Sui und Tang ihr Reich erobern.', { w: 'Nördliche Zhou-Dynastie' });
  R('sued', 'teilung', 'Südliche Dynastien', '南朝', 'Nán cháo', [[420, 589, .5, 1]], 'Jiankang (Nanjing)',
    'Vier kurze Dynastien, eine glänzende Stadt.',
    'Song, Qi, Liang und Chen lösen einander ab. Kaiser Wu von Liang ist so fromm, dass er mehrfach ins Kloster geht und sich freikaufen lässt.',
    'Ein Aufstand verwüstete 549 Nanjing. Die geschwächten Chen fielen 589 an die Sui.',
    'Hunderte Tempel, Gartenkunst und ein reicher Süden.', { w: 'Südliche Dynastien' });

  /* ---- Sui und Tang ---- */
  R('sui', 'tang', 'Sui', '隋', 'Suí', [[581, 589, 0, .5], [589, 618, 0, 1]], 'Daxing (Chang’an)',
    'Einheit im Eiltempo, wie einst Qin.',
    'Nach 370 Jahren Teilung wird China 589 wieder eins. Die Sui graben den Kaiserkanal, legen die Grundlage der Beamtenprüfung und bauen zwei Hauptstädte neu.',
    'Millionen Zwangsarbeiter am Kanal und drei verlorene Feldzüge gegen Goguryeo in Korea lösten Aufstände aus. 618 wurde Kaiser Yang ermordet.',
    'Der Kaiserkanal, die Prüfungen und ein fertiges Reich, das die Tang nur übernehmen mussten.', { w: 'Sui-Dynastie' });
  R('tangd', 'tang', 'Tang', '唐', 'Táng', [[618, 842, 0, .74], [842, 907, 0, 1]], 'Chang’an (Xi’an)',
    'Das offenste und glanzvollste China.',
    'Die Tang herrschen zeitweise bis nach Zentralasien. Perser, Sogdier, Japaner und Koreaner leben in Chang’an. Li Bai und Du Fu schreiben Gedichte, die Schulkinder bis heute auswendig lernen.',
    'Der Aufstand des An Lushan (755) brach das Rückgrat. Militärgouverneure wurden unabhängig, Eunuchen kontrollierten den Hof, der Aufstand des Huang Chao zerstörte 881 die Hauptstadt.',
    'Dichtung, Rechtsordnung und Stadtplan als Vorbild für Japan und Korea. Chinatowns heißen auf Chinesisch „Tang-Leute-Straßen“.', { w: 'Tang-Dynastie' });
  R('tubo', 'tang', 'Tibetisches Großreich', '吐蕃', 'Tǔbō', [[618, 842, .76, 1]], 'Lhasa',
    'Tibet als Großmacht auf Augenhöhe.',
    'Songtsen Gampo eint Tibet. Das Reich kämpft mit den Tang um die Seidenstraße und besetzt 763 sogar kurz Chang’an. 822 schließen beide einen Friedensvertrag, eingemeißelt in Lhasa.',
    'Streit um Nachfolge und Religion ließ das Reich nach 842 zerfallen.',
    'Der tibetische Buddhismus und eine eigene Schrift. Peking betont heute die frühe Verbundenheit, viele Tibeter die damalige Eigenständigkeit.', { ca: 1, w: 'Tibetische Monarchie' });

  /* ---- Song und Nachbarn ---- */
  R('liao', 'song', 'Liao', '辽', 'Liáo', [[907, 1125, 0, .3]], 'Shangjing, mit Peking als Südhauptstadt',
    'Das Reich der Kitan im Norden.',
    'Die Kitan regieren doppelt: Nomaden nach Stammesrecht, Chinesen mit chinesischen Beamten. Die Song zahlen ihnen jedes Jahr Silber und Seide für den Frieden.',
    'Die Jurchen, lange von den Liao ausgebeutet, erhoben sich und zerstörten das Reich 1125, im Bund mit den Song.',
    'Peking als Hauptstadt, Holzpagoden und das russische Wort „Kitai“ für China.', { w: 'Liao-Dynastie' });
  R('fuenf', 'song', 'Fünf Dynastien', '五代', 'Wǔdài', [[907, 960, .3, .65]], 'meist Kaifeng',
    'Fünf Kaiserhäuser in 53 Jahren.',
    'Im Norden putscht General nach General. Eine Dynastie gibt für Hilfe der Kitan sogar sechzehn Grenzbezirke um Peking ab.',
    '960 riefen Soldaten den General Zhao Kuangyin zum Kaiser aus. Diesmal hielt es.',
    'Die Angst der Song vor den eigenen Generälen.', { w: 'Fünf Dynastien und Zehn Reiche' });
  R('zehn', 'song', 'Zehn Reiche', '十国', 'Shíguó', [[907, 960, .65, 1], [960, 979, .8, 1]], 'u. a. Nanjing, Chengdu, Hangzhou',
    'Kleine, wohlhabende Reiche im Süden.',
    'Während der Norden kämpft, handelt der Süden. Tee, Salz, Porzellan und gedruckte Bücher machen die Höfe reich.',
    'Die Song nahmen eines nach dem anderen ein, oft fast ohne Kampf, zuletzt 979.',
    'Deiche, Teegärten und eine neue Liedform, die Song-Dichter berühmt machen.', { w: 'Fünf Dynastien und Zehn Reiche' });
  R('nsong', 'song', 'Nördliche Song', '北宋', 'Běi Sòng', [[960, 979, .3, .8], [979, 1038, .3, 1], [1038, 1127, .5, 1]], 'Kaifeng',
    'Gelehrte statt Generäle.',
    'Die Song halten das Militär klein und die Gelehrten groß. Kaifeng hat rund eine Million Einwohner, Garküchen und Nachtmärkte. Papiergeld, bewegliche Lettern und Kompass verändern die Welt.',
    'Sie halfen den Jurchen gegen die Liao und verrieten damit ihre Schwäche. 1127 nahmen die Jurchen Kaifeng ein und verschleppten Kaiser und Hof.',
    'Die Herrschaft der geprüften Beamten und eine frühe Geldwirtschaft.', { w: 'Song-Dynastie' });
  R('xixia', 'song', 'Westliche Xia', '西夏', 'Xī Xià', [[1038, 1227, .3, .5]], 'Xingqing (Yinchuan)',
    'Das vergessene Reich der Tanguten.',
    'Zwischen Song, Liao und Tibet behaupten sich die Tanguten mit eigener, höchst komplizierter Schrift und kontrollieren einen Teil der Seidenstraße.',
    'Die Mongolen vernichteten das Reich 1227 so gründlich, dass seine Schrift in Vergessenheit geriet. Tschingis Khan starb während dieses Feldzugs.',
    'Königsgräber bei Yinchuan und Tausende Texte aus der Wüstenstadt Khara-Khoto.', { w: 'Westliche Xia-Dynastie' });
  R('jin', 'song', 'Jin', '金', 'Jīn', [[1115, 1125, .15, .3], [1125, 1206, 0, .3], [1206, 1234, .14, .3]], 'Zhongdu (Peking)',
    'Die Jurchen herrschen über Nordchina.',
    'Waldjäger aus der Mandschurei erobern in zwölf Jahren die Liao und die halbe Song-Welt. Danach übernehmen sie viel von der Verwaltung der Song und Liao, behalten aber eigene Schrift und eigene Heeresordnung.',
    'Zwischen Song im Süden und Mongolen im Norden eingeklemmt. Die Song verbündeten sich mit den Mongolen, 1234 fiel die letzte Festung.',
    'Peking als Kaiserhauptstadt. Ihre Nachfahren, die Mandschu, kommen 400 Jahre später wieder.', { w: 'Jin-Dynastie (1125–1234)' });
  R('ssong', 'song', 'Südliche Song', '南宋', 'Nán Sòng', [[1127, 1279, .5, 1]], 'Lin’an (Hangzhou)',
    'Halbes Land, volle Häfen.',
    'Der Hof rettet sich nach Hangzhou. Ohne den Norden lebt das Reich vom Meer: Dschunken mit Kompass fahren bis Indien, der Zoll füllt die Kasse.',
    'Der Widerstand gegen die Mongolen dauerte über vierzig Jahre. 1276 ergab sich Hangzhou, 1279 ertrank der letzte Kindkaiser bei Yamen.',
    'Neokonfuzianismus, Landschaftsmalerei, Seehandel und der reiche Süden bis heute.', { w: 'Südliche Song' });
  R('mongolen', 'song', 'Mongolisches Reich', '大蒙古国', 'Dà Měnggǔ guó', [[1206, 1234, 0, .14], [1234, 1271, 0, .5]], 'Karakorum',
    'Aus der Steppe zur Weltmacht.',
    'Tschingis Khan eint die Stämme und erobert in zwanzig Jahren Nordchina und Zentralasien. Seine Enkel herrschen von Korea bis zur Ukraine.',
    'Das Weltreich teilte sich unter den Enkeln. Kublai nannte seinen Teil ab 1271 Yuan.',
    'Sichere Handelswege quer durch Eurasien und zum ersten Mal wieder ein geeintes China.', { w: 'Mongolisches Reich' });

  /* ---- Yuan, Ming ---- */
  R('yuand', 'yuan', 'Yuan', '元', 'Yuán', [[1271, 1279, 0, .5], [1279, 1368, 0, 1]], 'Dadu (Peking)',
    'Kublai Khans China.',
    'Kublai regiert als chinesischer Kaiser und mongolischer Großkhan zugleich. Mongolen und Zentralasiaten stehen über Chinesen, besonders über denen aus dem Süden. Handel, Theater und Astronomie blühen.',
    'Streit um die Nachfolge, wertloses Papiergeld, Seuchen und Fluten. Aus Zwangsarbeit am Gelben Fluss entstand 1351 der Aufstand der Roten Turbane.',
    'Peking, die Provinzen als Verwaltungsebene und die Zugehörigkeit von Yunnan.', { w: 'Yuan-Dynastie' });
  R('nyuan', 'ming', 'Nördliche Yuan', '北元', 'Běi Yuán', [[1368, 1616, 0, .24], [1616, 1635, 0, .11]], 'Steppe der Mongolei',
    'Die Mongolen kehren in die Steppe zurück.',
    'Vertrieben, aber nicht besiegt: Mongolische Khane bleiben zwei Jahrhunderte lang die Hauptsorge der Ming.',
    'Zersplittert in Stämme; 1635 übergab der letzte Khan der Hauptlinie das Siegel den Mandschu.',
    'Die Große Mauer, wie wir sie kennen, wurde ihretwegen gebaut.', { w: 'Nördliche Yuan-Dynastie' });
  R('mingd', 'ming', 'Ming', '明', 'Míng', [[1368, 1644, .25, 1]], 'Nanjing, ab 1421 Peking',
    'Einheimische Kaiser, Mauern und Meere.',
    'Zhu Yuanzhang, Waisenkind und Bettelmönch, wird Kaiser und misstraut allen. Sein Sohn Yongle baut Peking aus und schickt Zheng Hes Flotten los. Später fließt Silber aus Amerika ins Land, die Städte werden reich, der Hof erstarrt.',
    'Kälte, Missernten und Seuchen, leere Kassen und unbezahlte Soldaten. 1644 nahm der Rebell Li Zicheng Peking ein, der Kaiser erhängte sich. Ein Ming-General öffnete den Mandschu die Mauer.',
    'Verbotene Stadt, Große Mauer, Himmelstempel und die großen Romane.', { w: 'Ming-Dynastie' });
  R('mandschu', 'ming', 'Spätere Jin (Mandschu)', '后金', 'Hòu Jīn', [[1616, 1635, .11, .24], [1635, 1644, 0, .24]], 'Mukden (Shenyang)',
    'Im Nordosten wächst der nächste Kaiser heran.',
    'Nurhaci eint die Jurchen und ordnet sie in acht „Banner“. Sein Sohn Hong Taiji nennt das Volk Mandschu und das Reich ab 1636 Qing.',
    'Kein Ende, sondern Aufstieg: 1644 ziehen sie in Peking ein.',
    'Das Bannersystem, mit dem eine kleine Minderheit ganz China regiert.', { w: 'Spätere Jin-Dynastie (1616–1636)' });

  /* ---- Qing ---- */
  R('qingd', 'qing', 'Qing', '清', 'Qīng', [[1644, 1662, 0, .74], [1662, 1851, 0, 1], [1851, 1864, 0, .74], [1864, 1912, 0, 1]], 'Peking',
    'Die Mandschu und Chinas größtes Reich.',
    'Drei starke Kaiser (Kangxi, Yongzheng, Qianlong) regieren 134 Jahre, erobern Taiwan, die Mongolei, Tibet und Xinjiang. Die Bevölkerung verdreifacht sich. Danach treffen innere Krise und ausländische Übermacht zusammen.',
    'Opiumkriege, der Taiping-Bürgerkrieg mit mindestens 20 Millionen Toten, die Niederlage gegen Japan. Reformen kamen zu spät. 1912 dankte der sechsjährige Puyi ab.',
    'Die Grenzen des heutigen China, ein Vielvölkerstaat und das Gefühl der „Demütigung“, das die Politik bis heute prägt.', { w: 'Qing-Dynastie' });
  R('suedming', 'qing', 'Südliche Ming', '南明', 'Nán Míng', [[1644, 1662, .76, 1]], 'Nanjing, dann auf der Flucht',
    'Die letzten Ming-Prinzen auf der Flucht.',
    'Von Nanjing bis nach Birma versuchen Ming-Prinzen, den Süden zu halten. Der Seefahrer Koxinga kämpft für sie von der Küste aus.',
    'Zerstritten und ohne Geld; 1662 wurde der letzte Prinz hingerichtet.',
    'Koxingas Taiwan und eine lange Sehnsucht nach den Ming in Geheimbünden.', { w: 'Südliche Ming-Dynastie' });
  R('taipingr', 'qing', 'Taiping', '太平天国', 'Tàipíng Tiānguó', [[1851, 1864, .76, 1]], 'Nanjing („Himmlische Hauptstadt“)',
    'Das „Himmlische Reich des Großen Friedens“.',
    'Hong Xiuquan hält sich für den jüngeren Bruder Jesu. Seine Bewegung verspricht gleiches Land für alle und beherrscht elf Jahre lang große Teile des Jangtse-Tals.',
    'Blutige Machtkämpfe innen, Provinzarmeen und westliche Offiziere außen. 1864 fiel Nanjing.',
    'Einer der tödlichsten Bürgerkriege der Geschichte. Die Provinzen bekommen eigene Armeen.', { w: 'Taiping-Aufstand' });

  /* ---- Republik ---- */
  R('mandschukuo', 'republik', 'Mandschukuo', '满洲国', 'Mǎnzhōuguó', [[1932, 1945, 0, .2]], 'Changchun',
    'Japans Marionettenstaat im Nordosten.',
    'Japan besetzt die Mandschurei und setzt Puyi, den letzten Kaiser, als Aushängeschild ein. Bodenschätze und Fabriken dienen Japans Krieg.',
    'Im August 1945 marschierte die Sowjetunion ein.',
    'Schwerindustrie im Nordosten, die der jungen Volksrepublik zugutekam, und das Grauen der „Einheit 731“.', { w: 'Mandschukuo' });
  R('repd', 'republik', 'Republik China', '中华民国', 'Zhōnghuá Mínguó', [[1912, 1931, 0, 1], [1931, 1932, 0, .74], [1932, 1945, .2, .74], [1945, 1949, 0, .74]], 'Peking, Nanjing, im Krieg Chongqing',
    'Asiens junge Republik, von Anfang an umkämpft.',
    'Sun Yat-sen gibt nach Wochen die Präsidentschaft an General Yuan Shikai ab. Nach dessen Tod regieren Warlords. 1928 eint Chiang Kai-shek das Land teilweise von Nanjing aus.',
    'Acht Jahre Krieg gegen Japan, Hyperinflation und Korruption zermürbten die Nationalisten. 1949 floh die Regierung nach Taiwan.',
    'Moderne Schulen, gesprochene Sprache statt klassischer Schriftsprache, und auf Taiwan der Staat selbst.', { w: 'Republik China (1912–1949)' });
  R('kommgeb', 'republik', 'Kommunistische Gebiete', '革命根据地', 'gémìng gēnjùdì', [[1931, 1949, .76, 1]], 'Ruijin, dann Yan’an',
    'Der Gegenstaat auf dem Land.',
    'Erst in den Bergen von Jiangxi, nach dem Langen Marsch in den Lösshöhlen von Yan’an: Hier erprobt Mao Landreform, Guerillakrieg und Parteidisziplin.',
    '1949 wurde aus dem Gegenstaat der Staat.',
    'Maos Führungsanspruch und die Methode der Kampagnen.', { w: 'Chinesische Sowjetrepublik' });

  /* ---- Volksrepublik ---- */
  R('mao', 'vr', 'Mao-Zeit', '毛泽东时代', 'Máo Zédōng shídài', [[1949, 1978, 0, .75]], 'Peking',
    'Revolution ohne Pause.',
    'Landreform, Kollektivierung, Großer Sprung, Kulturrevolution. Lebenserwartung und Alphabetisierung steigen deutlich, zugleich sterben zig Millionen durch Hunger und Verfolgung.',
    'Mao starb 1976, vier Wochen später wurde die „Viererbande“ verhaftet. 1978 setzte sich Deng Xiaoping durch.',
    'Einparteienstaat, geeintes Land, Schulen und Basismedizin, aber auch ein tiefes Trauma. Offiziell gilt Mao als „70 Prozent gut, 30 Prozent schlecht“.', { w: 'Geschichte der Volksrepublik China' });
  R('reformzeit', 'vr', 'Reform und Öffnung', '改革开放', 'gǎigé kāifàng', [[1978, 2012, 0, .75]], 'Peking',
    'Werkstatt der Welt.',
    'Bauern dürfen wieder für sich wirtschaften, Sonderzonen locken Kapital an. In einer Generation ziehen Hunderte Millionen in die Städte. Die Partei teilt den Wohlstand, nicht die Macht; 1989 lässt sie Proteste niederschießen.',
    'Kein Bruch, sondern ein neuer Ton: Korruption, Ungleichheit und Umweltschäden gaben Xi Jinping ab 2012 Argumente für mehr Kontrolle.',
    'Die zweitgrößte Volkswirtschaft der Welt und eine städtische Mittelschicht.', { w: 'Reform- und Öffnungspolitik' });
  R('xizeit', 'vr', 'Xi-Jinping-Ära', '新时代', 'xīn shídài', [[2012, 2027, 0, .75]], 'Peking',
    'Mehr Macht nach außen, mehr Kontrolle nach innen.',
    'Xi bekämpft Korruption und Rivalen, streicht die Amtszeitbegrenzung und setzt auf Technologie, Neue Seidenstraße und Nationalstolz. Überwachung und Zensur nehmen zu.',
    'Diese Zeit läuft noch. Alternde Bevölkerung, Immobilienkrise und das Verhältnis zu den USA und Taiwan sind ihre großen Fragen.',
    'Das wird sich erst zeigen.', { w: 'Xi Jinping', offen: 1 });
  R('taiwan', 'vr', 'Taiwan (Republik China)', '台湾', 'Táiwān', [[1949, 2027, .77, 1]], 'Taipeh',
    'Die andere chinesische Geschichte seit 1949.',
    'Die Nationalisten regieren bis 1987 mit Kriegsrecht. Danach wird Taiwan zur Demokratie, 1996 wählt es erstmals direkt einen Präsidenten. Heute fertigt es die modernsten Chips der Welt.',
    'Taiwan besteht. Peking betrachtet die Insel als abtrünnige Provinz und schließt Gewalt nicht aus. Taiwan regiert sich selbst, nur wenige Staaten erkennen es offiziell an.',
    'Eine lebendige chinesischsprachige Demokratie, die Palastschätze der Verbotenen Stadt und die gefährlichste offene Frage der Region.', { w: 'Republik China (Taiwan)', offen: 1 });
}
