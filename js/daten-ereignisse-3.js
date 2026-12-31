/* Ereignisse, Teil 3: 1644 bis heute. Aufbau siehe daten-ereignisse-1.js
   Feld „peking“: Wo Chinas offizielle Darstellung von der internationalen Forschung abweicht. */
{
  const E = CH.E;

  /* ---- Qing ---- */
  E('zopf', 1645, 0, 2, 'all', 'Haare oder Kopf', '剃发令', 'tìfà lìng', [31.9, 120.28],
    'Jeder Mann muss den Zopf der Mandschu tragen.',
    'Eine kleine Minderheit will sehen, wer sich unterwirft.',
    'Der Befehl lautet: vorne rasieren, hinten flechten, binnen zehn Tagen. „Behalte dein Haar und verliere den Kopf.“ In Yangzhou, Jiangyin und Jiading kommt es zu Massakern.',
    'Was als Demütigung beginnt, ist nach 200 Jahren normal. 1911 schneidet man den Zopf ab, um frei zu sein.', { w: 'Zopf', zu: { wuchang: 'Der Zopf fällt mit der Dynastie' } });
  E('koxinga', 1662, 0, 2, 'pol', 'Koxinga erobert Taiwan', '郑成功', 'Zhèng Chénggōng', [23.0, 120.17],
    'Ein Piratensohn vertreibt die Niederländer.',
    'Koxinga kämpft für die Ming und braucht eine Basis außerhalb der Reichweite der Qing.',
    'Mit Hunderten Schiffen belagert er neun Monate lang Fort Zeelandia. Die Niederländer ziehen ab, wenige Monate später stirbt er.',
    '1683 erobern die Qing die Insel. Damit gehört Taiwan zum ersten Mal zu einem Reich mit Sitz in Peking.',
    { w: 'Zheng Chenggong', bild: 'koxinga', peking: 'Peking feiert ihn als Befreier chinesischen Bodens. Historiker betonen, dass die Insel zuvor von indigenen Völkern bewohnt war und nie zum Kaiserreich gehört hatte.', zu: { taiwan49: 'Wieder zieht sich ein Verlierer nach Taiwan zurück' } });
  E('feudatare', 1673, 1681, 2, 'pol', 'Kangxi besteht seine Prüfung', '三藩之乱', 'Sān fān zhī luàn', [25.0, 102.7],
    'Ein Neunzehnjähriger riskiert den Bürgerkrieg und gewinnt.',
    'Drei übergelaufene Ming-Generäle beherrschen den Süden wie eigene Königreiche, darunter Wu Sangui.',
    'Kangxi entzieht ihnen die Gebiete, der halbe Süden fällt ab. Nach acht Jahren hat er gesiegt, 1683 folgt Taiwan.',
    'Kangxi regiert 61 Jahre, länger als jeder andere Kaiser Chinas. Er spricht mit Jesuiten über Geometrie und mit Bauern über Regen.', { w: 'Wu Sangui', bild: 'kangxi', zu: { nertschinsk: 'Nun ist der Norden dran', tibet1720: 'Das Reich dehnt sich nach Westen' } });
  E('nertschinsk', 1689, 0, 3, 'pol', 'Grenzvertrag mit Russland', '尼布楚条约', 'Níbùchǔ tiáoyuē', [51.98, 116.58],
    'Chinas erster Vertrag mit einer europäischen Macht, auf Augenhöhe.',
    'Kosaken und Mandschu stoßen am Amur zusammen.',
    'Jesuiten dolmetschen, der gültige Text ist lateinisch. Russland verzichtet auf das Amurgebiet und darf dafür handeln.',
    '1858 und 1860 holt sich Russland das Gebiet vom geschwächten China, samt der Küste mit Wladiwostok.', { w: 'Vertrag von Nertschinsk', zu: { opium2: 'Russland nutzt Chinas Schwäche' } });
  E('tibet1720', 1720, 0, 3, 'pol', 'Qing-Truppen in Lhasa', '清军入藏', 'Qīng jūn rù Zàng', [29.65, 91.12],
    'Tibet kommt unter den Schutz der Qing.',
    'Dsungarische Mongolen haben Lhasa besetzt und bedrohen Kangxis Westgrenze.',
    'Qing-Truppen vertreiben sie und setzen den 7. Dalai Lama ein. Später wachen zwei Gesandte in Lhasa.',
    'Die Verwaltung bleibt tibetisch. Wie weit die Oberhoheit reichte, ist der Kern des heutigen Streits.',
    { w: 'Geschichte Tibets', peking: 'Peking sagt, Tibet gehöre „seit alters her“ zu China, und verweist dabei auch auf die Yuan-Zeit. Viele Historiker sprechen für Yuan und Qing eher von einer Beziehung zum Kaiserhaus als von einer chinesischen Provinz.', zu: { tibet51: 'Der Anspruch wird 1951 durchgesetzt' } });
  E('riten', 1724, 0, 3, 'phi', 'Das Christentum wird verboten', '礼仪之争', 'lǐyí zhī zhēng', [39.9, 116.35],
    'Darf ein Christ seine Ahnen ehren? Rom sagt Nein.',
    'Jesuiten hatten den Ahnenkult als bürgerliche Sitte erlaubt. Andere Orden klagen in Rom.',
    'Der Papst verbietet die Riten, Kangxi reagiert verärgert, sein Sohn Yongzheng untersagt 1724 die Mission.',
    'Ein Jahrhundert des Austauschs endet. Erst 1939 nimmt Rom das Verbot zurück.', { w: 'Ritenstreit', zu: { macartney: 'Die Türen schließen sich' } });
  E('xinjiang1759', 1759, 0, 2, 'pol', 'Das „Neue Grenzland“', '新疆', 'Xīnjiāng', [43.8, 87.6],
    'Qianlong vernichtet die Dsungaren und erobert den fernen Westen.',
    'Das letzte große Steppenreich steht den Qing seit Generationen im Weg.',
    'In den Feldzügen ab 1755 sterben die meisten Dsungaren durch Krieg, Pocken und gezielte Tötung. Danach erobern die Qing die Oasen der muslimischen Uiguren.',
    'Zum ersten Mal seit 2000 Jahren geht von der Steppe keine Gefahr mehr aus. Mit der Mongolei, Tibet und Xinjiang ist das Reich der Qing gut doppelt so groß wie das der Ming. China erhält seine Westgrenze und einen Konflikt bis heute.', { w: 'Dsungarei', bild: 'qianlong', zu: { xinjiang2017: 'Der Konflikt dauert an' } });
  E('bevoelkerung', 1790, 0, 2, 'all', '300 Millionen Menschen', '人口增长', 'rénkǒu zēngzhǎng', [30.6, 114.3],
    'Die Bevölkerung verdoppelt sich in hundert Jahren.',
    'Lange Friedenszeit, niedrige Steuern, Mais und Süßkartoffeln.',
    'Siedler roden Berge und ziehen nach Sichuan und Taiwan. Doch die Zahl der Beamten wächst nicht mit, Böden rutschen ab, Flüsse verschlammen.',
    'Der Wohlstand pro Kopf sinkt. Aus landlosen jungen Männern werden Rebellen.', { ca: 1, w: 'Qianlong', zu: { taiping: 'Zu viele Menschen, zu wenig Land' } });
  E('rotekammer', 1791, 0, 2, 'kun', 'Der Traum der Roten Kammer', '红楼梦', 'Hónglóu mèng', [39.88, 116.37],
    'Chinas bedeutendster Roman erzählt vom Untergang einer reichen Familie.',
    'Cao Xueqin stammt aus einer Familie, die unter Kaiser Yongzheng alles verloren hat.',
    'Baoyu liebt die kränkliche Daiyu und muss eine andere heiraten. Rund 400 Figuren leben in einem Garten, dessen Ende man ahnt. Gedruckt wird das Buch erst nach dem Tod des Autors.',
    'Es gibt eine eigene Wissenschaft nur für dieses Buch. Selbst Mao will es fünfmal gelesen haben.', { w: 'Der Traum der Roten Kammer', bild: 'rotekammer' });
  E('macartney', 1793, 0, 1, 'han', 'Ein Lord verweigert den Kotau', '马戛尔尼使团', 'Mǎjiá’ěrní shǐtuán', [40.99, 117.94],
    'Qianlong lehnt Britanniens Handelswünsche ab: „Wir haben alles.“',
    'Britannien kauft Unmengen Tee, darf aber nur in Kanton handeln und zahlt in Silber.',
    'Lord Macartney bringt Uhren, Teleskope und Kanonen nach Chengde. Den Kotau, den dreifachen Kniefall mit der Stirn am Boden, lehnt er ab; er beugt ein Knie wie vor seinem eigenen König. Der Kaiser schreibt George III., China brauche keine fremden Waren.',
    'Beide halten sich für den Mittelpunkt der Welt. Um das Silber zurückzuholen, verkauft Britannien immer mehr Opium.',
    { w: 'Macartney-Mission', bild: 'macartney', sicht: ['Der Brief des Kaisers galt in Europa lange als Beweis: China sei hochmütig und blind für die Welt gewesen.', 'Der Hof sammelte europäische Uhren und kannte die Technik. Der Brief wehrte vor allem weitreichende Forderungen ab, etwa eine eigene Insel als Stützpunkt. In den Akten sorgt sich Qianlong um die Macht der Briten und lässt die Küste bewachen.'], zu: { opium1: 'Statt Uhren kommt Opium' } });
  E('opium1', 1839, 1842, 1, 'pol', 'Der Erste Opiumkrieg', '鸦片战争', 'Yāpiàn zhànzhēng', [23.1, 113.3],
    'Britannien erzwingt mit Kanonen das Recht auf Handel.',
    'Millionen Süchtige, Silber fließt ab. Kommissar Lin Zexu lässt in Humen über 1000 Tonnen Opium vernichten.',
    'Große Segelschiffe der Royal Navy und Dampfer der Ostindien-Kompanie wie die „Nemesis“ sind der Flotte der Qing weit überlegen. Im Vertrag von Nanjing tritt China Hongkong ab, öffnet fünf Häfen und zahlt.',
    'Der erste „ungleiche Vertrag“. In China beginnt hier das „Jahrhundert der Demütigung“, das jedes Schulbuch kennt.',
    { w: 'Erster Opiumkrieg', bild: 'opiumkrieg', zu: { taiping: 'Der Süden gerät aus den Fugen', opium2: 'Der Westen will mehr', hongkong: 'Hongkong wird britisch' } });
  E('taiping', 1851, 1864, 1, 'pol', 'Der Taiping-Bürgerkrieg', '太平天国运动', 'Tàipíng Tiānguó yùndòng', [32.06, 118.8],
    'Der vielleicht tödlichste Bürgerkrieg der Geschichte.',
    'Hong Xiuquan fällt viermal durch die Beamtenprüfung, liest ein christliches Traktat und glaubt, Jesus sei sein älterer Bruder.',
    'Seine Anhänger teilen Besitz, verbieten Opium und Füßebinden und machen Nanjing zur Hauptstadt. Die Qing siegen nur dank neuer Provinzarmeen, etwa der des Zeng Guofan.',
    'Mindestens 20 Millionen Tote, meist durch Hunger und Seuchen. Macht wandert vom Hof zu den Provinzen.',
    { w: 'Taiping-Aufstand', bild: 'taiping', zu: { selbst: 'Die siegreichen Generäle modernisieren', warlords: 'Privatarmeen werden normal', langermarsch: 'Mao sieht Vorläufer' } });
  E('opium2', 1856, 1860, 1, 'pol', 'Der Sommerpalast brennt', '第二次鸦片战争', 'Dì’èr cì Yāpiàn zhànzhēng', [40.0, 116.3],
    'Briten und Franzosen marschieren in Peking ein.',
    'Der Westen will freien Zugang zu ganz China und Botschaften in Peking.',
    'Nach der Folterung und Tötung von Gefangenen durch die Qing lässt Lord Elgin den Alten Sommerpalast niederbrennen, tagelang, nachdem er geplündert wurde.',
    'Legalisierung des Opiums, Missionare im ganzen Land, Russland nimmt sich das Amurgebiet. Die Ruinen des Yuanmingyuan sind heute ein Ort nationaler Erinnerung.',
    { w: 'Zweiter Opiumkrieg', bild: 'yuanmingyuan', zu: { selbst: 'China muss Waffen lernen', boxer: 'Hass auf die Fremden' } });
  E('selbst', 1861, 0, 3, 'erf', 'Fremde Technik, eigene Werte', '洋务运动', 'Yángwù yùndòng', [31.2, 121.47],
    'China baut Werften, Telegrafen und Kanonen.',
    'Zwei verlorene Kriege zeigen die Übermacht westlicher Technik.',
    'Gouverneure wie Li Hongzhang gründen Arsenale und schicken Schüler nach Amerika. Der Leitsatz: „Chinesisches Lernen als Kern, westliches zum Gebrauch“. Cixi, Mutter des Kindkaisers, hält die Lager im Gleichgewicht.',
    'Fabriken entstehen, der Staat aber bleibt, wie er ist. 1895 zeigt sich, dass das nicht reicht.', { w: 'Selbststärkungsbewegung', bild: 'cixi', zu: { japan95: 'Der Test gegen Japan' } });
  E('japan95', 1894, 1895, 1, 'pol', 'Niederlage gegen Japan', '甲午战争', 'Jiǎwǔ zhànzhēng', [37.5, 122.17],
    'Der einstige Schüler besiegt den Lehrer.',
    'Beide wollen Einfluss in Korea. Japan hat sich seit 1868 radikal modernisiert.',
    'Chinas moderne Nordflotte geht in Weihai unter. Marinegeld war auch in den Neuen Sommerpalast geflossen.',
    'China verliert Taiwan und zahlt ein Vielfaches der Staatseinnahmen. Die europäischen Mächte teilen Einflusszonen auf; das Deutsche Reich nimmt 1897 Qingdao.',
    { w: 'Erster Japanisch-Chinesischer Krieg', bild: 'japan95', zu: { hundert: 'Junge Gelehrte fordern Reformen', viermai: 'Qingdao wird später zum Funken', mandschurei: 'Japans Griff aufs Festland' } });
  E('hundert', 1898, 0, 2, 'pol', 'Hundert Tage Reform', '百日维新', 'bǎi rì wéixīn', [39.917, 116.397],
    'Ein junger Kaiser will alles ändern, seine Tante beendet es.',
    'Nach der Niederlage warnt Kang Youwei: Reform oder Untergang.',
    'Kaiser Guangxu erlässt in 103 Tagen Dutzende Edikte zu Schulen, Heer und Verwaltung. Dann stellt ihn Cixi unter Hausarrest und lässt sechs Reformer hinrichten.',
    'Viele geben die Hoffnung auf Reform von oben auf und werden Revolutionäre. Die Universität Peking überlebt.', { w: 'Hundert-Tage-Reform', zu: { boxer: 'Cixi sucht andere Verbündete', wuchang: 'Reform scheitert, also Revolution' } });
  E('boxer', 1900, 0, 1, 'pol', 'Der Boxeraufstand', '义和团运动', 'Yìhétuán yùndòng', [39.9, 116.4],
    'Kampfkunst gegen Gewehre, dann acht Mächte gegen China.',
    'Dürre in Shandong, Missionare mit Sonderrechten, Eisenbahnen, die Arbeit und Gräber zerstören.',
    'Die „Boxer“ glauben, unverwundbar zu sein, töten Christen und belagern 55 Tage das Gesandtschaftsviertel. Cixi unterstützt sie. Acht Nationen erobern Peking; Wilhelm II. fordert in der „Hunnenrede“, kein Pardon zu geben.',
    'China muss 450 Millionen Silberunzen zahlen. Der Hof verliert jedes Ansehen und beginnt endlich Reformen, zu spät.',
    { w: 'Boxeraufstand', bild: 'boxer', zu: { pruefungsende: 'Panische Reformen', wuchang: 'Die Dynastie hat ausgespielt' } });
  E('pruefungsende', 1905, 0, 2, 'all', 'Die letzte Beamtenprüfung', '废科举', 'fèi kējǔ', [39.9, 116.4],
    'Nach 1300 Jahren zählt Konfuzius nicht mehr für die Karriere.',
    'Der Staat braucht Ingenieure und Offiziere, keine Aufsatzkünstler.',
    'Per Edikt wird das System abgeschafft. Moderne Schulen entstehen, Tausende studieren in Japan.',
    'Die alte Elite verliert ihre Bindung an den Thron. In Tokio planen Studenten den Umsturz.', { w: 'Chinesische Beamtenprüfung', zu: { wuchang: 'Studenten werden Revolutionäre', viermai: 'Eine neue Bildungsschicht' } });
  E('wuchang', 1911, 0, 1, 'pol', 'Eine Bombe beendet das Kaiserreich', '辛亥革命', 'Xīnhài gémìng', [30.55, 114.31],
    'Der Aufstand von Wuchang, versehentlich ausgelöst.',
    'Der Hof verpfändet Eisenbahnen an Ausländer und besetzt das Kabinett mit Prinzen.',
    'In Wuhan explodiert Verschwörern eine Bombe, die Polizei findet Namenslisten. Soldaten schlagen am 10. Oktober los, bevor sie verhaftet werden. Binnen Wochen fällt eine Provinz nach der anderen ab.',
    'Sun Yat-sen liest davon in den USA in der Zeitung. Am 12. Februar 1912 dankt der sechsjährige Puyi ab.',
    { w: 'Xinhai-Revolution', bild: 'xinhai', zu: { republik: 'Aus dem Reich wird eine Republik' } });

  /* ---- Republik ---- */
  E('republik', 1912, 0, 1, 'pol', 'Die Republik China', '中华民国', 'Zhōnghuá Mínguó', [32.06, 118.8],
    'Sun Yat-sen wird Präsident, für sechs Wochen.',
    'Die Revolutionäre haben Ideale, General Yuan Shikai hat die Armee.',
    'Sun tritt ab, damit Yuan den Kaiser zur Abdankung bringt. Yuan verbietet Parteien und ruft sich Ende 1915 selbst zum Kaiser aus. Nach 83 Tagen muss er zurücktreten und stirbt bald.',
    'Suns Ideen (Nation, Demokratie, Volkswohl) überleben. Volksrepublik und Taiwan verehren ihn beide.', { w: 'Republik China (1912–1949)', bild: 'sunyatsen', zu: { warlords: 'Nach Yuans Tod zerfällt das Land' } });
  E('warlords', 1916, 1928, 2, 'pol', 'Die Zeit der Warlords', '军阀时代', 'jūnfá shídài', [39.9, 116.4],
    'Generäle regieren wie Könige.',
    'Armeen gehören seit den Taiping ihren Kommandeuren, nicht dem Staat.',
    'Der „Hundefleischgeneral“, der „Christliche General“ und Dutzende andere bekriegen sich, treiben Steuern Jahrzehnte im Voraus ein und wechseln Bündnisse.',
    'Sun Yat-sen folgert: Ohne eigene Armee keine Republik. Er holt Hilfe aus Moskau.', { w: 'Warlord-Ära', zu: { kpch: 'Moskau unterstützt beide Parteien', shanghai1927: 'Chiang zieht nach Norden' } });
  E('viermai', 1919, 0, 1, 'phi', 'Die Bewegung des 4. Mai', '五四运动', 'Wǔsì yùndòng', [39.9, 116.4],
    'Studenten rufen nach „Herrn Wissenschaft und Herrn Demokratie“, und der Funke springt über.',
    'China hat im Ersten Weltkrieg auf der Seite der Sieger gestanden. In Versailles bekommt trotzdem Japan das deutsche Qingdao.',
    '3000 Studenten ziehen zum Tiananmen, Streiks folgen im ganzen Land. China unterschreibt den Vertrag nicht. Schriftsteller wie Lu Xun rechnen mit der Tradition ab.',
    'Man schreibt nun, wie man spricht. Aus Enttäuschung über den Westen wenden sich manche dem Marxismus zu.',
    { w: 'Bewegung des vierten Mai', bild: 'viermai', zu: { kpch: 'Aus Lesezirkeln wird eine Partei', tiananmen: '1989 berufen sich Studenten darauf', kulturrev: 'Die Tradition als Feind' } });
  E('kpch', 1921, 0, 1, 'pol', 'Dreizehn Männer gründen eine Partei', '中国共产党', 'Zhōngguó Gòngchǎndǎng', [31.22, 121.47],
    'Die Kommunistische Partei beginnt in einem Wohnhaus in Shanghai.',
    'Die Russische Revolution zeigt einen Weg, Moskau schickt Berater und Geld.',
    'Dreizehn Delegierte vertreten gut fünfzig Mitglieder, darunter der Bibliothekshelfer Mao Zedong. Als ein Spitzel auftaucht, tagen sie auf einem Ausflugsboot weiter.',
    'Auf Moskaus Rat verbündet sich die Partei zunächst mit den Nationalisten. Heute hat sie rund 100 Millionen Mitglieder.', { w: 'Kommunistische Partei Chinas', zu: { shanghai1927: 'Das Bündnis endet blutig' } });
  E('shanghai1927', 1927, 0, 2, 'pol', 'Das Massaker von Shanghai', '四一二事件', 'Sì yī èr shìjiàn', [31.24, 121.48],
    'Chiang Kai-shek wendet sich gegen seine Verbündeten.',
    'Auf dem Nordfeldzug gegen die Warlords werden Arbeiterbewegung und Kommunisten zu stark.',
    'Am 12. April töten Truppen und die Unterwelt der „Grünen Bande“ Tausende Gewerkschafter und Kommunisten. Chiang richtet in Nanjing seine Regierung ein.',
    'Die Kommunisten müssen aufs Land. Mao zieht den Schluss: Die Revolution kommt von den Bauern.', { w: 'Shanghai-Massaker', bild: 'chiang', zu: { langermarsch: 'Chiang jagt die Überlebenden', shanghai30: 'Shanghai wird Metropole' } });
  E('shanghai30', 1930, 0, 3, 'all', 'Shanghai, Paris des Ostens', '老上海', 'lǎo Shànghǎi', [31.24, 121.49],
    'Jazz, Kino und Opium neben bitterer Armut.',
    'Ausländische Konzessionen stehen außerhalb chinesischen Rechts und ziehen Kapital und Glücksritter an.',
    'Am Bund wachsen Banken in die Höhe, Frauen im Qipao zieren Plakate. Kinder arbeiten in Spinnereien. Ab 1938 finden rund 18.000 jüdische Flüchtlinge hier Rettung.',
    'Die Stadt gilt den Kommunisten als Sündenpfuhl und bleibt bis 1990 gebremst. Dann überholt sie alle.', { ca: 1, w: 'Shanghai', bild: 'bund' });
  E('mandschurei', 1931, 0, 2, 'pol', 'Japan besetzt die Mandschurei', '九一八事变', 'Jiǔ yī bā shìbiàn', [41.8, 123.43],
    'Ein selbst inszenierter Anschlag dient als Vorwand.',
    'Japans Armee will Kohle, Eisen und Siedlungsraum.',
    'Am 18. September sprengen Offiziere ein Stück der eigenen Bahn bei Shenyang und geben China die Schuld. Der Völkerbund protestiert, Japan tritt aus.',
    'Puyi wird Kaiser des Marionettenstaats Mandschukuo. Chiang will trotzdem erst die Kommunisten besiegen.', { w: 'Mukden-Zwischenfall', bild: 'puyi', zu: { xian1936: 'Generäle wollen gegen Japan kämpfen', krieg37: 'Japan greift weiter aus' } });
  E('langermarsch', 1934, 1935, 1, 'pol', 'Der Lange Marsch', '长征', 'Chángzhēng', [29.6, 102.2],
    'Eine Flucht wird zum Gründungsmythos.',
    'Chiang schnürt mit deutschen Beratern das kommunistische Gebiet in Jiangxi mit Bunkerketten ein.',
    'Rund 86.000 Menschen brechen aus. Über Schneeberge, Sümpfe und die Kettenbrücke von Luding ziehen sie nach eigener Zählung 12.500 Kilometer weit. Etwa 8000 kommen nach einem Jahr in Shaanxi an.',
    'Unterwegs setzt sich Mao an die Spitze. In Yan’an baut er Partei und Armee neu auf.',
    { w: 'Langer Marsch', bild: 'langermarsch', peking: 'Offiziell ist der Marsch ein Heldenepos. Forscher bezweifeln manche Episoden, etwa Länge und Härte des Gefechts an der Luding-Brücke.', zu: { xian1936: 'Die Partei überlebt in Yan’an', buergerkrieg: 'Hier entsteht die siegreiche Armee' } });
  E('xian1936', 1936, 0, 3, 'pol', 'Der Präsident wird entführt', '西安事变', 'Xī’ān shìbiàn', [34.36, 109.21],
    'Eigene Generäle zwingen Chiang zum Bündnis mit den Kommunisten.',
    'Zhang Xueliang hat seine Heimat, die Mandschurei, an Japan verloren und will nicht länger gegen Chinesen kämpfen.',
    'Chiang flieht im Nachthemd aus dem Fenster einer Villa bei den heißen Quellen von Huaqing und wird gefasst. Nach zwei Wochen stimmt er einer Einheitsfront zu.',
    'Die Kommunisten gewinnen Zeit. Zhang bezahlt mit über fünfzig Jahren Hausarrest.', { w: 'Zwischenfall von Xi’an', zu: { krieg37: 'Gemeinsam gegen Japan, zumindest offiziell' } });
  E('krieg37', 1937, 1945, 1, 'pol', 'Krieg gegen Japan', '抗日战争', 'Kàng Rì zhànzhēng', [39.85, 116.21],
    'Für China beginnt der Zweite Weltkrieg 1937.',
    'Japan kontrolliert schon den Nordosten und will den Rest.',
    'Schüsse an der Marco-Polo-Brücke bei Peking lösen den großen Krieg aus. Japan nimmt die Küste, die Regierung weicht nach Chongqing. 1938 lässt Chiang Deiche am Gelben Fluss sprengen, um den Feind aufzuhalten; Hunderttausende Chinesen sterben.',
    'Wohl 15 bis 20 Millionen chinesische Tote, bis zu 100 Millionen auf der Flucht. China wird Siegermacht mit Sitz im UN-Sicherheitsrat.',
    { w: 'Zweiter Japanisch-Chinesischer Krieg', bild: 'krieg37', peking: 'Die Partei stellt sich als Hauptträger des Widerstands dar. Die großen Schlachten führten überwiegend die Truppen der Nationalisten.', zu: { nanjing: 'Der Weg nach Nanjing', buergerkrieg: 'Die Nationalisten sind erschöpft' } });
  E('nanjing', 1937, 0, 1, 'pol', 'Das Massaker von Nanjing', '南京大屠杀', 'Nánjīng dàtúshā', [32.04, 118.74],
    'Sechs Wochen Mord und Vergewaltigung in der Hauptstadt.',
    'Nach der harten Schlacht um Shanghai rückt die japanische Armee ohne Zügel vor.',
    'Ab dem 13. Dezember töten Soldaten Gefangene und Zivilisten und vergewaltigen Zehntausende Frauen. Der Hamburger Kaufmann John Rabe hilft mit einer Schutzzone, rund 200.000 Menschen zu retten.',
    'China nennt 300.000 Tote; Schätzungen reichen meist von über 100.000 bis über 200.000. Leugnung durch japanische Politiker belastet das Verhältnis bis heute.',
    { w: 'Massaker von Nanking' });
  E('buergerkrieg', 1946, 1949, 1, 'pol', 'Der Bürgerkrieg entscheidet sich', '解放战争', 'Jiěfàng zhànzhēng', [34.27, 117.2],
    'In drei Jahren kippt die Übermacht.',
    'Mit Japan ist der gemeinsame Feind weg. Vermittlungsversuche der USA scheitern.',
    'Die Nationalisten haben mehr Soldaten und US-Waffen, aber Hyperinflation und Korruption. Die Kommunisten versprechen Bauern Land. In drei großen Schlachten 1948/49 verliert Chiang über eine Million Mann.',
    'Peking ergibt sich kampflos. Millionen sind tot, das Land ist wieder eins, bis auf Taiwan.', { w: 'Chinesischer Bürgerkrieg', bild: 'buergerkrieg', zu: { gruendung: 'Mao ruft den neuen Staat aus', taiwan49: 'Die Verlierer setzen über' } });
  E('taiwan49', 1949, 0, 1, 'pol', 'Flucht nach Taiwan', '国民政府迁台', 'Guómín zhèngfǔ qiān Tái', [25.04, 121.52],
    'Seitdem gibt es zwei Regierungen, die „China“ im Namen tragen.',
    'Der Bürgerkrieg ist verloren, die Meerenge schützt.',
    'Rund 1,5 bis 2 Millionen Menschen ziehen mit Chiang, dazu Goldreserven und Tausende Kisten mit Palastschätzen. Schon 1947 hatten Nationalisten auf Taiwan einen Aufstand blutig niedergeschlagen.',
    'Bis 1971 sitzt Taipeh für „China“ in der UNO. Nach fast vier Jahrzehnten Kriegsrecht wird die Insel eine Demokratie.',
    { w: 'Geschichte Taiwans', peking: 'Peking sieht Taiwan als Teil Chinas, dessen „Wiedervereinigung“ aussteht. Die Volksrepublik hat die Insel nie regiert.', zu: { taiwanfrage: 'Die offene Frage' } });

  /* ---- Volksrepublik ---- */
  E('gruendung', 1949, 0, 1, 'pol', 'Mao ruft die Volksrepublik aus', '开国大典', 'kāiguó dàdiǎn', [39.907, 116.391],
    '1. Oktober 1949, vom Tor des Himmlischen Friedens.',
    'Sieg im Bürgerkrieg, und die Sehnsucht nach Ordnung nach vier Jahrzehnten Krieg.',
    'Vor Hunderttausenden verkündet Mao die neue Regierung. Der berühmte Satz „Das chinesische Volk ist aufgestanden“ fiel schon Tage zuvor.',
    'Das Ehegesetz von 1950 verbietet Zwangsheirat und Konkubinen. Zugleich beginnen Kampagnen gegen „Konterrevolutionäre“ mit Hunderttausenden Hingerichteten.',
    { w: 'Volksrepublik China', bild: 'gruendung', zu: { landreform: 'Die Bauern bekommen Land', korea50: 'Schon bald wieder Krieg', tibet51: 'Die Armee zieht nach Westen' } });
  E('landreform', 1950, 1952, 2, 'all', 'Land für die Bauern', '土地改革', 'tǔdì gǎigé', [36.6, 109.5],
    'Eine uralte Forderung erfüllt sich, mit Gewalt.',
    'Wenige besitzen viel. Kaiser und Republik haben das Problem nie gelöst.',
    'Rund 300 Millionen Bauern erhalten Boden. In „Klagesitzungen“ rechnen Dörfer mit Grundherren ab; etwa ein bis zwei Millionen werden getötet.',
    'Schon ab 1953 nimmt der Staat das Land schrittweise wieder, für Genossenschaften.', { w: 'Landreform', zu: { sprung: 'Aus Feldern werden Kommunen' } });
  E('korea50', 1950, 1953, 2, 'pol', 'China kämpft in Korea', '抗美援朝', 'Kàng Měi yuán Cháo', [40.12, 124.39],
    '„Freiwillige“ treiben die UN-Truppen zurück.',
    'Am 25. Juni 1950 greift Nordkorea den Süden an, mit Zustimmung Stalins und Maos. Truppen unter UN-Mandat, geführt von den USA, schlagen den Angriff zurück und rücken bis nahe an die chinesische Grenze am Yalu vor.',
    'Im Oktober überqueren Hunderttausende nachts den Fluss. Der Krieg erstarrt am 38. Breitengrad. Unter den Toten ist Maos Sohn Anying.',
    'China gilt wieder als Großmacht, ist aber zwanzig Jahre von den USA isoliert. Die US-Flotte schützt fortan Taiwan.', { w: 'Koreakrieg', peking: 'In China heißt der Krieg „Widerstand gegen Amerika, Hilfe für Korea“. Schulbücher betonen Chinas Sieg über eine Übermacht; dass der Norden den Krieg begann, bleibt meist unerwähnt.', zu: { nixon: 'Erst 1972 redet man wieder' } });
  E('tibet51', 1951, 1959, 2, 'pol', 'Tibet kommt unter Pekings Kontrolle', '西藏', 'Xīzàng', [29.65, 91.12],
    'Einmarsch, Abkommen, Aufstand, Flucht des Dalai Lama.',
    'Seit 1912 war Tibet praktisch unabhängig, aber international nicht anerkannt.',
    '1950 schlägt die Volksbefreiungsarmee die kleine tibetische Truppe, 1951 unterschreiben Gesandte unter Druck ein Abkommen, das Autonomie zusagt. 1959 wird ein Aufstand in Lhasa niedergeschlagen.',
    'Der Dalai Lama lebt seitdem in Indien. In der Kulturrevolution werden die meisten Klöster zerstört.',
    { w: 'Tibetaufstand 1959', bild: 'potala', peking: 'Peking spricht von „friedlicher Befreiung“ und vom Ende der Leibeigenschaft. Exiltibeter sprechen von Besatzung.' });
  E('hundertblumen', 1956, 1957, 3, 'phi', 'Lasst hundert Blumen blühen', '百花运动', 'bǎihuā yùndòng', [39.9, 116.4],
    'Mao bittet um Kritik und bestraft die Kritiker.',
    'Nach Stalins Tod und dem Aufstand in Ungarn will Mao Druck ablassen.',
    'Zögernd, dann heftig kritisieren Professoren und Studenten die Partei. Nach wenigen Wochen kippt die Stimmung.',
    'Mindestens 550.000 „Rechtsabweichler“ verlieren Arbeit oder Freiheit. Danach widerspricht kaum noch jemand, auch nicht beim Großen Sprung.', { w: 'Hundert-Blumen-Bewegung', zu: { sprung: 'Niemand wagt zu warnen' } });
  E('sprung', 1958, 1962, 1, 'pol', 'Der Große Sprung nach vorn', '大跃进', 'Dà yuèjìn', [32.9, 115.8],
    'Die wahrscheinlich größte Hungersnot der Geschichte, von Menschen gemacht.',
    'Mao will Britannien in 15 Jahren überholen und glaubt an die Kraft der Massen.',
    'Bauern leben in Volkskommunen, essen in Kantinen und schmelzen Pfannen zu unbrauchbarem Stahl. Funktionäre melden Fantasieernten, der Staat zieht danach Getreide ein und exportiert es sogar.',
    'Schätzungen reichen von 15 bis 45 Millionen Toten. Mao verliert an Einfluss und will ihn zurück.',
    { w: 'Großer Sprung nach vorn', bild: 'sprung', peking: 'Offiziell heißt die Zeit „Drei schwierige Jahre“; genannt werden vor allem Naturkatastrophen und Fehler. Die Forschung sieht die Politik als Hauptursache.', zu: { bruch: 'Streit mit Moskau', kulturrev: 'Mao holt sich die Macht zurück' } });
  E('bruch', 1960, 1964, 3, 'pol', 'Bruch mit Moskau, eigene Bombe', '中苏交恶', 'Zhōng Sū jiāowù', [40.8, 89.8],
    'Aus Brüdern werden Feinde.',
    'Mao verachtet Chruschtschows Entspannung mit dem Westen.',
    '1960 zieht die Sowjetunion über Nacht ihre Fachleute ab. 1964 zündet China in der Wüste von Lop Nor seine erste Atombombe.',
    '1969 schießen beide Armeen am Grenzfluss Ussuri aufeinander. Das öffnet die Tür nach Washington.', { w: 'Chinesisch-sowjetisches Zerwürfnis', zu: { nixon: 'Der Feind meines Feindes' } });
  E('kulturrev', 1966, 1976, 1, 'pol', 'Die Kulturrevolution', '文化大革命', 'Wénhuà dà gémìng', [39.907, 116.391],
    'Schüler schlagen Lehrer, Kinder verraten Eltern, Tempel brennen.',
    'Mao fürchtet, die Partei werde bürgerlich und er überflüssig.',
    'Rotgardisten mit der Mao-Bibel zerstören die „Vier Alten“: Ideen, Kultur, Sitten, Gewohnheiten. Präsident Liu Shaoqi stirbt in Haft. Als das Chaos zu groß wird, schickt die Armee rund 17 Millionen Jugendliche aufs Land.',
    'Schätzungen reichen von mehreren Hunderttausend bis zu zwei Millionen Toten. Eine Generation verliert ihre Bildung. Xi Jinping lebt als Jugendlicher sieben Jahre in einem Dorf.',
    { w: 'Kulturrevolution', bild: 'kulturrev', peking: 'Die Partei nannte sie 1981 den „schwersten Rückschlag“ seit der Staatsgründung. Öffentliche Aufarbeitung ist heute kaum möglich.', zu: { maotod: 'Erst mit Maos Tod ist Schluss', reform: 'Die Erschöpfung macht Neues möglich' } });
  E('nixon', 1972, 0, 1, 'pol', 'Nixon in Peking', '尼克松访华', 'Níkèsōng fǎng Huá', [39.9, 116.39],
    'Der Kommunistenjäger schüttelt Mao die Hand.',
    'Beide fürchten die Sowjetunion. Angefangen hat es 1971 mit Tischtennisspielern.',
    'Eine Woche Banketts, Mauer und Gespräche. Im Kommuniqué von Shanghai nehmen die USA zur Kenntnis, dass Chinesen beiderseits der Meerenge von einem China sprechen.',
    'China sitzt schon seit 1971 in der UNO. 1979 folgen volle Beziehungen. Ohne diese Reise kein Wirtschaftswunder.',
    { w: 'Ping-Pong-Diplomatie', bild: 'nixon', zu: { reform: 'Der Weltmarkt wird erreichbar', taiwanfrage: 'Eine bewusst unklare Formel' } });
  E('maotod', 1976, 0, 2, 'pol', 'Das Jahr, in dem Mao stirbt', '毛泽东逝世', 'Máo Zédōng shìshì', [39.901, 116.391],
    'Zhou Enlai, ein Erdbeben, Mao: 1976 bebt China.',
    'Mao ist schwer krank, seine Frau Jiang Qing und ihre „Viererbande“ greifen nach der Macht.',
    'Im Juli zerstört ein Beben Tangshan, rund 240.000 Menschen sterben. Viele erinnern sich an das Mandat des Himmels. Mao stirbt am 9. September, die Viererbande wird vier Wochen später verhaftet.',
    'Der Weg für Deng Xiaoping ist frei. Mao liegt bis heute einbalsamiert auf dem Tiananmen-Platz.', { w: 'Mao Zedong', bild: 'mao', zu: { reform: 'Deng kehrt zurück' } });
  E('reform', 1978, 0, 1, 'han', 'Deng öffnet die Tür', '改革开放', 'gǎigé kāifàng', [22.54, 114.06],
    '„Egal ob die Katze schwarz oder weiß ist, Hauptsache, sie fängt Mäuse.“',
    'Das Land ist arm und müde. Deng wurde zweimal gestürzt und ist nun am Zug.',
    'In Xiaogang teilen 18 Bauern heimlich ihr Kollektivland auf, die Ernte schießt hoch, der Staat übernimmt das Modell. Shenzhen, ein kleiner Grenzort bei Hongkong, wird Sonderzone.',
    'Hunderte Millionen entkommen der Armut. Mit dem Markt kommen Ungleichheit, Korruption und die Frage nach Mitsprache.',
    { w: 'Reform- und Öffnungspolitik', bild: 'deng', zu: { einkind: 'Weniger Kinder für mehr Wachstum', tiananmen: 'Markt ja, Mitsprache?', wto: 'Der Eintritt in den Weltmarkt', hongkong: 'Verhandlungen mit London' } });
  E('einkind', 1980, 2015, 2, 'all', 'Die Ein-Kind-Politik', '独生子女政策', 'dúshēng zǐnǚ zhèngcè', [39.9, 116.4],
    'Der Staat entscheidet über die Familie.',
    'Die Führung fürchtet, dass das Wachstum von den Mündern aufgezehrt wird.',
    'Geldstrafen, Sterilisationen, Zwangsabtreibungen; auf dem Land gibt es Ausnahmen. Weil Söhne die Eltern versorgen, werden Mädchen abgetrieben oder zur Adoption gegeben.',
    'Heute fehlen Kinder und Frauen. Seit 2022 schrumpft die Bevölkerung, der Staat wirbt nun für drei Kinder.', { w: 'Ein-Kind-Politik' });
  E('tiananmen', 1989, 0, 1, 'pol', 'Tiananmen, 4. Juni', '六四事件', 'Liùsì shìjiàn', [39.904, 116.391],
    'Panzer beenden den Pekinger Frühling.',
    'Inflation, Korruption und der Tod des Reformers Hu Yaobang treiben Studenten auf den Platz.',
    'Wochenlang demonstrieren bis zu eine Million Menschen für Pressefreiheit und Dialog. In der Nacht zum 4. Juni schießt sich die Armee den Weg ins Zentrum frei, die meisten sterben auf den Zufahrtsstraßen. Schätzungen reichen von einigen Hundert bis über tausend Toten.',
    'Die Partei verspricht fortan Wohlstand statt Mitsprache. Der „Tank Man“ ist weltbekannt, in China wird das Thema zensiert.',
    { w: 'Tian’anmen-Massaker', peking: 'Peking sprach von einem „konterrevolutionären Aufruhr“, später von „politischen Unruhen“. Sprich das Thema auf der Reise nicht öffentlich an; für chinesische Gesprächspartner kann es gefährlich sein.', zu: { hongkong: 'Hongkong bekommt Angst', wto: 'Wachstum als neuer Vertrag', xi: 'Die Lehre: keine Schwäche zeigen' } });
  E('hongkong', 1997, 0, 2, 'pol', 'Hongkong kehrt zurück', '香港回归', 'Xiānggǎng huíguī', [22.28, 114.17],
    'Nach 156 Jahren wird die britische Flagge eingeholt.',
    'Die Pacht über den größten Teil des Gebiets läuft aus.',
    'Peking verspricht „ein Land, zwei Systeme“ für fünfzig Jahre: eigene Gerichte, freie Presse, eigene Währung.',
    'Für China endet ein Kapitel der Demütigung. Wie viel das Versprechen wert ist, zeigt sich ab 2014.', { w: 'Hongkong', zu: { hk2019: 'Der Streit um das Versprechen' } });
  E('wto', 2001, 0, 1, 'han', 'China tritt der WTO bei', '加入世贸', 'jiārù Shìmào', [31.24, 121.5],
    'Aus dem Bauernland wird die Fabrik der Welt.',
    'Fünfzehn Jahre Verhandlungen, Ministerpräsident Zhu Rongji schließt marode Staatsbetriebe.',
    'Zölle sinken, Fabriken im Perlflussdelta liefern alles vom T-Shirt bis zum Telefon. Über 200 Millionen Wanderarbeiter ziehen in die Städte.',
    '2010 überholt China Japan als zweitgrößte Volkswirtschaft. Im Westen verschwinden Industriejobs, der Handel wird zum Konflikt.', { w: 'Wirtschaft der Volksrepublik China', bild: 'pudong', zu: { olympia: 'Ein selbstbewusstes China', seidenstr2: 'Überschüsse suchen Projekte' } });
  E('dreischluchten', 2006, 0, 3, 'erf', 'Der Drei-Schluchten-Damm', '三峡大坝', 'Sānxiá dàbà', [30.82, 111.0],
    'Das größte Kraftwerk der Welt zähmt den Jangtse.',
    'Fluten töteten im 20. Jahrhundert Hunderttausende, die Wirtschaft braucht Strom.',
    'Die Mauer ist 2,3 Kilometer lang. Über 1,2 Millionen Menschen werden umgesiedelt, Städte und Kulturstätten versinken.',
    'Weniger Kohle, mehr Schifffahrt, aber auch Erdrutsche. Der Jangtse-Delfin gilt als ausgestorben: vor allem, weil er in Fischernetzen starb. Wie viel der Damm dazu beitrug, ist umstritten.', { w: 'Drei-Schluchten-Talsperre' });
  E('olympia', 2008, 0, 2, 'all', 'Olympia und Hochgeschwindigkeit', '北京奥运', 'Běijīng Àoyùn', [39.99, 116.39],
    'China zeigt sich der Welt.',
    'Ein Jahrhundert nach der Demütigung will das Land Anerkennung.',
    'Die Eröffnung lässt Papier, Druck und Konfuzius auftreten. Zuvor erschütterten Unruhen in Tibet und das Erdbeben in Sichuan mit fast 90.000 Toten und Vermissten das Land. Im selben Jahr startet der Schnellzug Peking–Tianjin.',
    'Heute hat China das mit Abstand längste Hochgeschwindigkeitsnetz der Welt. Du wirst es auf der Reise nutzen: Xi’an–Chengdu dauert mit den schnellen Zügen drei bis vier Stunden, mitten durchs Qinling-Gebirge.', { w: 'Olympische Sommerspiele 2008' });
  E('xi', 2012, 0, 1, 'pol', 'Xi Jinping übernimmt', '习近平', 'Xí Jìnpíng', [39.915, 116.38],
    'Der mächtigste Parteichef seit Mao.',
    'Korruption und Flügelkämpfe lassen die Führung um ihre Zukunft fürchten.',
    'Xi bestraft über eine Million Funktionäre, darunter Rivalen, stärkt die Partei in Firmen, Medien und Schulen und spricht vom „Chinesischen Traum“. 2018 fällt die Amtszeitbegrenzung für den Präsidenten.',
    'Seit 2022 regiert er in dritter Amtszeit als Parteichef. Kollektive Führung und offene Debatte sind Vergangenheit.', { w: 'Xi Jinping', zu: { seidenstr2: 'Großmacht nach außen', xinjiang2017: 'Kontrolle nach innen', hk2019: 'Weniger Spielraum' } });
  E('seidenstr2', 2013, 0, 2, 'han', 'Die Neue Seidenstraße', '一带一路', 'yī dài yī lù', [34.3, 108.95],
    'Häfen, Bahnen und Kredite von Laos bis Duisburg.',
    'China hat zu viel Stahl, zu viele Dollars und will Einfluss.',
    'Über 140 Staaten schließen Abkommen. China baut Eisenbahnen in Kenia, Häfen in Pakistan und Sri Lanka.',
    'Viele Länder bekommen Infrastruktur, manche Schulden, die sie kaum tragen. Der Name beruft sich auf Zhang Qian und Zheng He.', { w: 'Neue Seidenstraße', peking: 'Peking spricht von gegenseitigem Nutzen, Kritiker von Abhängigkeit. Ob es eine gezielte „Schuldenfalle“ gibt, ist unter Forschern umstritten.' });
  E('xinjiang2017', 2017, 0, 2, 'pol', 'Lager in Xinjiang', '新疆再教育营', 'Xīnjiāng zàijiàoyù yíng', [39.47, 75.99],
    'Massenhafte Internierung von Uiguren.',
    'Nach Unruhen 2009 und Anschlägen setzt Peking auf totale Kontrolle.',
    'Forscher gehen von bis zu einer Million oder mehr Internierten aus. Satellitenbilder, geleakte Akten und Zeugen berichten von Überwachung, Umerziehung und Zwangsarbeit; Geburtenraten brechen ein.',
    'Die UNO sprach 2022 von möglichen Verbrechen gegen die Menschlichkeit, mehrere Parlamente von Völkermord.',
    { w: 'Umerziehungslager in Xinjiang', peking: 'Peking spricht von freiwilligen „Berufsbildungszentren“ gegen Extremismus, die geschlossen worden seien.' });
  E('hk2019', 2019, 2020, 2, 'pol', 'Proteste und Sicherheitsgesetz in Hongkong', '反送中运动', 'Fǎn sòng Zhōng yùndòng', [22.28, 114.16],
    'Bis zu zwei Millionen Menschen auf der Straße.',
    'Ein Gesetz soll Auslieferungen aufs Festland erlauben.',
    'Aus friedlichen Märschen werden Monate voller Tränengas und Straßenschlachten. Das Gesetz wird zurückgezogen. Im Juni 2020 erlässt Peking ein eigenes Sicherheitsgesetz.',
    'Oppositionelle sitzen in Haft oder im Exil, Zeitungen schließen. „Zwei Systeme“ gibt es vor allem noch in der Wirtschaft.', { w: 'Proteste in Hongkong 2019/2020', peking: 'Peking sieht vom Ausland gesteuerte Unruhen und sagt, das Gesetz habe Stabilität zurückgebracht.', zu: { taiwanfrage: 'Taiwan sieht, was „zwei Systeme“ bedeutet' } });
  E('covid', 2020, 2022, 1, 'all', 'Corona und Null-Covid', '新冠疫情', 'xīnguān yìqíng', [30.59, 114.3],
    'Von Wuhan aus verändert ein Virus die Welt.',
    'Ende 2019 häufen sich in Wuhan Lungenentzündungen. Warnende Ärzte wie Li Wenliang werden gemaßregelt.',
    'Elf Millionen Menschen werden abgeriegelt. China hält das Virus fast drei Jahre lang mit Massentests und Lockdowns klein. Ende 2022 protestieren Menschen mit leeren weißen Blättern, kurz darauf fällt die Politik schlagartig.',
    'Eine Infektionswelle mit vermutlich mehr als einer Million Toten folgt. Vertrauen und Wirtschaft leiden bis heute. Der Ursprung des Virus ist nicht abschließend geklärt.',
    { w: 'COVID-19-Pandemie in der Volksrepublik China' });
  E('taiwanfrage', 2022, 0, 2, 'pol', 'Spannung um Taiwan', '台湾问题', 'Táiwān wèntí', [24.5, 119.8],
    'Die gefährlichste offene Frage der chinesischen Geschichte.',
    'Taiwan wird immer eigenständiger, Peking immer stärker.',
    'Nach dem Besuch der US-Politikerin Nancy Pelosi übt China die Blockade der Insel. Seitdem gehören Flugzeuge und Schiffe rund um Taiwan zum Alltag.',
    'Die meisten Menschen auf Taiwan wollen den Zustand lassen, wie er ist. Von dort kommen über 90 Prozent der modernsten Chips; ein Krieg träfe die ganze Welt.',
    { w: 'Taiwan-Konflikt', peking: 'Für Peking eine innere Angelegenheit; Gewalt wird nicht ausgeschlossen.' });
}
