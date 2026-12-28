// ─── Rätoromanische Fassung der öffentlichen Erklärseiten ────────────────────
//
// Übersetzung des deutschen Originals in `scripts/seiten-inhalt.mjs`.
// 🛑 NICHT von einem Menschen gegengelesen — `freigegeben: false`.
// TODO(rm): provisorisch — Gegenlese (Durchgang 28.12.2026: ganze Datei gegen das Deutsche gelesen, rund 55 Stellen
// geändert). Das ersetzt die Gegenlese durch eine Person nicht.
//
// 🛑 DIESE FASSUNG IST DIE UNSICHERSTE DER VIER. Das gehört hierher und nicht
// in eine Fussnote: Rumantsch Grischun ist die Sprache, in der im Studio
// niemand gegenlesen kann, und für die auch kein Prüf-Agent eine belastbare
// Grundlage hat. Sie ist mit derselben Sorgfalt gebaut wie die anderen — aber
// «mit Sorgfalt gebaut» ist nicht dasselbe wie «geprüft». Wenn eine der vier
// Sprachen eine bezahlte Gegenlesung braucht, dann diese.
//
// ─── TERMINOLOGIE ───────────────────────────────────────────────────────────
// Rumantsch Grischun, Wortschatz aus `src/i18n/rm.js` übernommen — dieselbe
// App, dieselben Wörter. Gemessen am 21.09.2026: `entrada` 184×, `chantun`
// 177×, `taglia` 165×, `vischnanca` 60×. Danach richtet sich alles hier.
//   Prämienverbilligung  → reducziun individuala da premi
//   Sozialhilfe          → agid social
//   Ergänzungsleistungen → prestaziuns cumplementaras
//   Einkommen → entrada · Kanton → chantun · Steuer → taglia · Gemeinde → vischnanca
//
// 🛑 Die amtlichen Quellen gibt es NICHT auf Rumantsch — weder Priminfo noch
// das AHV-Merkblatt noch der ESTV-Rechner. Gemessen am 21.09.2026 mit
// Gegenprobe. Die Quellenliste zeigt deshalb auf dieser Seite durchgehend den
// Vermerk «disponibel mo per tudestg». Das ist keine Lücke dieser Seite,
// sondern eine Tatsache über die Schweiz.
//
// 🛑 Struktur und Absatzzahl folgen dem Original eins zu eins — siehe fr.mjs.
// ─────────────────────────────────────────────────────────────────────────────

export const SEITEN = [
  // ─── Pillar ───────────────────────────────────────────────────────────────
  {
    pfad: 'was-steht-mir-zu',
    titel: 'A tge hai jau dretg? Ina survista per la Svizra',
    beschreibung:
      'En Svizra è il sustegn repartì sin la Confederaziun, ils chantuns e las vischnancas — bler resta nunduvrà, perquai ch’ins n’al enconuscha betg. Ina survista, tema per tema.',
    brotkrume: 'A tge hai jau dretg?',
    vorspann:
      'En Svizra na vegn il sustegn betg d’ina sula cascha, mabain da bleras pitschnas — repartidas sin la Confederaziun, ils chantuns e las vischnancas. Tgi che ha dretg a tge dependa perquai ferm dal lieu da domicil. Sch’ina prestaziun na vegn betg retratga, n’è quai betg adina perquai ch’il dretg manca — mintgatant na san ins simplamain betg ch’ella exista.',
    abschnitte: [
      {
        titel: 'Trais nivels che na s’accordan betg',
        absaetze: [
          'La <strong>Confederaziun</strong> fixescha tar bleras prestaziuns mo il rom: ella prescriva che i stoppia dar insatge e lascha per gronda part la concepziun als chantuns. Quai vala per exempel per la reducziun da premi.',
          'Ils <strong>chantuns</strong> emplenischan quest rom — cun agens limits, agens formulars, agens termins. Duas chasadas cun las medemas cifras pon vegnir tractadas differentamain en dus chantuns. Il federalissem lubescha questas differenzas a posta.',
          'Las <strong>vischnancas</strong> exequeschan en pliras secziuns quai ch’il chantun decida — en l’agid social èn ellas savens il post cun il qual ins ha propi da far.',
          'En pratica vul quai dir: ina resposta generala a la dumonda «hai jau dretg a quai?» n’exista betg. I dat mo la resposta per Voss lieu da domicil, Vossa situaziun e Voss onn.',
        ],
      },
      {
        titel: 'Ils temas en detagl',
        absaetze: [
          'Trais secturs pertutgan la gronda part da las persunas. Tar tut trais po ei valair la paina da guardar, era sche Vus pensais che quai na As pertutgia betg:',
        ],
        verweise: ['praemienverbilligung', 'sozialhilfe', 'steuern'],
      },
      {
        titel: 'Pertge che uschè bler resta si',
        absaetze: [
          'In dretg dal qual nagin na sa, na vegn betg fatg valair. Vi da quai vegnan impediments che n’han nagut da far cun il dretg sez: formulars en ina lingua ch’ins sto emprim emprender. Termins che na stattan nagliur ensemen. La tema da far insatge fallà. E la supposiziun derasada ch’il sustegn saja insatge per auters.',
          'Nagut da quai na mida las premissas d’ina prestaziun. Ma mintgin da quests impediments po manar a quai ch’ina dumonda na vegn gnanc inoltrada.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Co chat jau or a tge che jau pudess avair dretg?',
        antwort:
          'La via la pli fidada maina tras il post che decida propi — pia tras l’agen chantun respectivamain l’agna vischnanca. Calculaturs e survistas sco quels colliads qua dattan in emprim orientament, sche ina dumonda vala la paina. Decisiva è adina mo la disposiziun dal post cumpetent.',
      },
      {
        frage: 'Pertge è quai different tenor chantun?',
        antwort:
          'Perquai che la Confederaziun fixescha a posta mo il rom tar bleras prestaziuns e ch’ils chantuns l’emplenischan. Els fixeschan agens limits d’entrada, agnas proceduras ed agens termins. Ina midada sur il cunfin chantunal po perquai midar il dretg, era sche nagut auter n’è midà.',
      },
      {
        frage: 'Stoss jau inoltrar dapertut sez ina dumonda?',
        antwort:
          'Quai varieschia tenor prestaziun e chantun. Tar tschertas prestaziuns s’annunzian ils posts da sasez, tar autras na capita nagut senza dumonda. En cas da dubi dumandai tar il post — ina dumonda betg inoltrada na vegn mai approvada. Senza pass svizzer vala ina excepziun per l’agid social: il retratg po avair consequenzas per la permissiun da dimora; laschai As cussegliar avant la dumonda (dapli sin la pagina Agid social).',
      },
      {
        frage: 'Tge custa Maloja Plana?',
        antwort:
          'Nagut. Maloja Plana è gratuit e da funtauna averta. I na dat nagin conto, nagina reclama e nagin tracking; tut las indicaziuns restan sin l’agen apparat.',
      },
    ],
    quellen: ['bwoKantone', 'bsvEL', 'ahvMerkblatt'],
  },

  // ─── Reducziun da premi ───────────────────────────────────────────────────
  {
    pfad: 'praemienverbilligung',
    titel: 'Reducziun da premi: tgi che la po survegnir',
    beschreibung:
      'La reducziun individuala da premi è ina contribuziun al premi da la cassa da malsauns. La Confederaziun fixescha il rom, ils chantuns decidan — tge che quai munta per Vus.',
    brotkrume: 'Reducziun da premi',
    vorspann:
      'La reducziun individuala da premi è ina contribuziun da la maun publica al premi da l’assicuranza da malsauns. Ella è prevista en la Lescha davart l’assicuranza da malsauns (LAMal), ma la Confederaziun n’exequescha betg: quai fan ils chantuns, mintgin tenor agnas reglas, en il rom dal dretg federal.',
    abschnitte: [
      {
        titel: 'Tge che la Confederaziun prescriva e tge ch’il chantun decida',
        absaetze: [
          'La Confederaziun prescriva <em>che</em> i stoppia dar ina reducziun da premi, fixescha per quai pretensiuns minimalas e sa participescha al finanziament. En il rom da questas pretensiuns decida il chantun tgi che la survegn e quant bler.',
          // TODO(rm): provisorisch — Gegenlese (Gruppe D, 11.11.2026)
          'Trais prescripziuns valan dapertut. Per entradas bassas e mesaunas reduceschan ils chantuns las premias dals uffants per almain 80 pertschient e quellas dals giuvens creschids en furmaziun per almain 50 pertschient (art. 65 al. 1bis LAMal). Mintga chantun fixescha tge part da l’entrada disponibla che la premia dastga far il pli (art. 65 al. 1ter LAMal). Ed uschespert ch’il dretg è constatà, sto il pajament succeder uschia che Vus na stuais betg pajar ordavant la premia (art. 65 al. 3 LAMal).',
          'Concretamain differeschan da chantun a chantun: ils limits d’entrada e da facultad, la moda co che l’entrada decisiva vegn insumma calculada, sche ins sto inoltrar ina dumonda u sche ins vegn contactà, ed ils termins.',
          'Dapertut medem è percunter <strong>nua ch’ils daners van</strong>: il chantun paja la contribuziun directamain a la cassa da malsauns, betg a la persuna assicurada. Quai stat en la LAMal e n’è betg spazi da moviment chantunal.',
          'Perquai gida la frasa «tar nus survegn ins quai a partir d’ina entrada da X» darar vinavant. Ella vala il pli per in chantun, e là er mo per in onn.',
        ],
      },
      {
        titel: 'Tge cifras che quintan',
        absaetze: [
          'Ils chantuns sa basan per regla sin las datas fiscalas — e savens betg sin quellas da l’onn current, mabain sin ina taxaziun pli veglia ch’è gia entrada en vigur. Quai ha ina consequenza che surprenda: tgi che gudogna quest onn considerablamain damain, na vesa quai betg da sasez en blers chantuns — auters quintan quai mo suenter cun il decount definitiv posteriur.',
          'La LAMal pretenda dentant ch’ils chantuns resguardian, tar la verificaziun dal dretg, las relaziuns d’entrada e da famiglia las pli actualas, en spezial sin dumonda (art. 65 al. 3 LAMal). Voss chantun regla ils detagls, per exempel las cundiziuns, ils mussaments, ils termins e l’entrada en vigur. Da quai na resulta betg automaticamain in dretg a la reducziun. Il post cumpetent dat infurmaziun — per il pli la cassa da cumpensaziun chantunala u l’institut chantunal d’assicuranzas socialas, en singuls chantuns dentant l’administraziun da taglia u la vischnanca da domicil.',
        ],
      },
      {
        titel: 'Dus sbagls frequents',
        absaetze: [
          'Blers supponan ch’ins na survegnia per princip nagut cun ina entrada da lavur. Quai n’è betg il cas: la reducziun da premi n’è betg ina prestaziun mo per persunas senza lavur. Famiglias cun uffants, persunas en furmaziun e chasadas cun entrada media tumban en blers chantuns sutvart.',
          'Il segund sbagl frequent è che ina dumonda refusada ina giada valia per adina. Ella vala per ses onn. Sche l’entrada, la chasada u il chantun da domicil midan, è quai ina nova dumonda.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Hai jau dretg a la reducziun da premi?',
        antwort:
          'Quai dependa dal chantun da domicil, da l’entrada e da la facultad decisivas e da la grondezza da la chasada — tut trais vegnan ponderads differentamain tenor chantun. In limit che vala dapertut n’exista betg. Decisiv decida il post cumpetent: per il pli la cassa da cumpensaziun chantunala u l’institut chantunal d’assicuranzas socialas, en singuls chantuns l’administraziun da taglia u la vischnanca da domicil. Ina excepziun vala en il sectur d’asil: cun permiss N u S è il dretg suspendì, uschè ditg ch’i vegn retratg agid social dal tut u per part (art. 82a al. 7 LAsil). Il medem vala cun permiss F, auter che sche l’entrada en Svizra è stada avant dapli che set onns (art. 86 al. 2 LEI, art. 5b OAsil 2). Per fugitivs admess provisoricamain pon valair autras reglas; quai sclerescha il post chantunal.',
      },
      {
        frage: 'Stoss jau inoltrar ina dumonda?',
        antwort:
          'En tscherts chantuns vegnan las persunas autorisadas contactadas d’uffizi, en auters sto la dumonda vegnir inoltrada sezza. Perquai che quai è reglà sin nivel chantunal e po midar, vala ei la paina da dumandar tar l’agen post chantunal — era sche ins ha gia survegnì insatge en in onn precedent.',
      },
      {
        frage: 'Tge entrada vegn quintada?',
        antwort:
          'Per regla ina entrada derivada da la taxaziun fiscala, savens d’in onn pli vegl, e savens cun supplements e deducziuns chantunalas. L’entrada bruta dal mais current n’è quasi mai la cifra decisiva.',
      },
      {
        frage: 'E sche mia entrada è sa sbassada fermamain?',
        antwort:
          'Lura po ei valair la paina da dumandar. La LAMal pretenda ch’ils chantuns resguardian, tar la verificaziun dal dretg, las relaziuns d’entrada e da famiglia las pli actualas, en spezial sin dumonda (art. 65 al. 3 LAMal). Voss chantun regla ils detagls, per exempel las cundiziuns, ils mussaments, ils termins e l’entrada en vigur. Da quai na resulta betg automaticamain in dretg a la reducziun. Dumandai tar il post cumpetent, era sche la taxaziun determinanta mussa anc ina entrada pli auta.',
      },
    ],
    quellen: ['priminfo', 'fedlexKvgArt65'],
  },

  // ─── Agid social ──────────────────────────────────────────────────────────
  {
    pfad: 'sozialhilfe',
    titel: 'L’agid social en Svizra — in orientament',
    beschreibung:
      'Tgi che decida davart l’agid social, da tge ch’el sa cumpona e pertge che las directivas da la SKOS n’èn betg automaticamain lescha. In inquadrament senza cifras.',
    brotkrume: 'Agid social',
    vorspann:
      'L’agid social è il grad il pli bass da la rait svizra — el intervegn là nua che tut auter na basta betg u na basta betg pli. Cumpetents n’èn betg la Confederaziun, mabain ils chantuns e, en blers da quels, las vischnancas.',
    abschnitte: [
      {
        titel: 'Subsidiar vul dir: emprim tut auter',
        absaetze: [
          'L’agid social è <strong>subsidiar</strong>. Avant ch’el vegn en dumonda, vegnan examinads auters dretgs: salari, indemnisaziun da dischoccupaziun, rentas, prestaziuns cumplementaras, reducziun da premi, contribuziuns da mantegniment, stipendis. Era l’agna facultad vegn resguardada, cun quai ch’ils chantuns enconuschan ina franchisa da la quala l’import differeschia.',
          'Quai è il motiv pertge ch’ina annunzia cumenza savens cun bleras dumondas davart prestaziuns dal tut autras. I na va betg per malfidanza, mabain per l’urden prescrit da la lescha.',
          // TODO(rm): provisorisch — Gegenlese (Gruppe D, 11.11.2026)
          'Senza pass svizzer po il retratg d’agid social avair consequenzas per la dimora. Cun ina permissiun da dimora u da curta durada (B, L) po el esser in motiv da revocar la permissiun; cun ina permissiun da domicil (C), sch’il retratg è durabel ed en gronda dimensiun (art. 62 al. 1 lit. e ed art. 63 al. 1 lit. c LEI). Cun permiss F po el engrevgiar ina dumonda posteriura per reuniun da famiglia u per ina permissiun da dimora (art. 85c al. 1 lit. c ed art. 84 al. 5 LEI). Per burgais da stadis da la UE/AELS valan per part autras reglas. Laschai As cussegliar ordavant tar in post da cussegliaziun u tar il servetsch social. Independentamain dal status da dimora avais Vus en ina situaziun da basegn dretg sin il minimum per viver (art. 12 CF, pli giu).',
        ],
      },
      {
        titel: 'Las directivas da la SKOS èn recumandaziuns, betg lescha',
        absaetze: [
          'Quest punct vegn savens confundì. Las directivas da la Conferenza svizra da l’agid social (SKOS) èn <strong>recumandaziuns</strong>. Ellas daventan liantas pir uschenavant ch’in chantun las surpiglia en ses agen dretg — ed ils chantuns fan quai en dimensiun differenta.',
          'En pratica vul quai dir: in calculatur da la SKOS dat in bun emprim orientament, ma el n’è betg ina promissa. Tge che vala en Voss cas stat en la lescha chantunala davart l’agid social ed en la disposiziun dal post cumpetent.',
        ],
      },
      {
        titel: 'Da tge ch’il sustegn sa cumpona tipicamain',
        absaetze: [
          'En la gronda part dals chantuns èn quai trais elements: in <strong>basegn da basa</strong> per il mantegniment, ils <strong>custs d’abitar</strong> en il rom usità dal lieu, ed il <strong>provediment medicinal da basa</strong>. Vi da quai pon vegnir prestaziuns tenor la situaziun.',
          'Ils imports na numnain nus qua a posta betg: els differeschan tenor chantun e grondezza da la chasada e vegnan adattads regularmain. Ina cifra sin ina pagina sco questa fiss faussa suenter pauc temp.',
        ],
      },
      {
        titel: 'Dretg d’agid en situaziuns da basegn', // Randtitel BV Art. 12 (Fedlex, Fassung 3.3.2024); vorher absolut, vgl. BGE 130 I 71 E. 4.3 und 6
        absaetze: [
          'Independentamain da tut quai survart stat en la <strong>Constituziun federala, artitgel 12</strong>, il dretg da survegnir agid en situaziuns da basegn: tgi che vegn en basegn e n’è betg abel da procurar per sasez, ha il dretg da vegnir agidà ed assistì e da survegnir ils meds ch’èn indispensabels per ina existenza degna da l’uman.',
          'Quest dretg tutga a mintga persuna en Svizra. El n’è betg il medem sco l’agid social e cuvra damain — ma el è il limit il pli bass sut il qual ins na dastga betg ir.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Co vegn l’agid social calculà?',
        antwort:
          'Quai sa mesira tenor il lieu da domicil, la grondezza da la chasada, l’entrada, la facultad ed ils custs effectivs d’abitar e da sanadad — e quai sa drizza tenor il dretg chantunal. Ina cifra che vala dapertut n’exista betg. In orientament provisoric dattan ils calculaturs d’agid social; decisiva è la disposiziun dal post cumpetent.',
      },
      {
        frage: 'Èn las directivas da la SKOS lescha?',
        antwort:
          'Na. Quai èn recumandaziuns da la Conferenza svizra da l’agid social. Ellas èn liantas mo uschenavant ch’in chantun las ha surpiglià en ses agen dretg. Perquai po la medema situaziun vegnir giuditgada differentamain tenor chantun.',
      },
      {
        frage: 'Stoss jau emprim consumar mia facultad?',
        antwort:
          'La facultad vegn quintada, ma betg cumplainamain: ils chantuns enconuschan ina franchisa che na vegn betg tutgada. Quant auta ch’ella è differeschia tenor chantun e chasada. Il post cumpetent quinta quai en il cas singul.',
      },
      {
        frage: 'Tge è la differenza a las prestaziuns cumplementaras?',
        antwort:
          'Las prestaziuns cumplementaras tutgan al emprim pitgel e vegnan per regla en dumonda, sche ina prestaziun da l’AVS u da l’AI na cuvra betg il basegn existenzial, pia il pli necessari per viver. Ellas èn regladas dal dretg federal e n’èn betg agid social. In dretg a las prestaziuns cumplementaras va avant a l’agid social.',
      },
      // TODO(rm): provisorisch — Gegenlese (Gruppe D, 11.11.2026)
      {
        frage: 'Ha l’agid social consequenzas per mia permissiun da dimora?',
        antwort:
          'Senza pass svizzer po el avair. Cun permiss B u L po il retratg esser in motiv da revocar la permissiun, cun permiss C sch’el è durabel ed en gronda dimensiun (art. 62 al. 1 lit. e ed art. 63 al. 1 lit. c LEI). Cun permiss F po el engrevgiar ina dumonda posteriura per reuniun da famiglia u per ina permissiun da dimora (art. 85c al. 1 lit. c ed art. 84 al. 5 LEI). Cun permiss N u S e cun permiss F durant ils emprims set onns suenter l’entrada è ultra da quai la reducziun da premi suspendida, uschè ditg ch’i vegn retratg agid social (art. 82a al. 7 LAsil, art. 5b OAsil 2). Laschai As cussegliar ordavant tar in post da cussegliaziun u tar il servetsch social.',
      },
      {
        frage: 'Stoss jau restituir l’agid social?',
        antwort:
          'Sche e cura, regla il chantun — per exempel sch’i vegn pli tard ina ierta u ina facultad pli gronda. Ultra da quai pon parents en lingia directa, per exempel geniturs, uffants, tats e biadis, vegnir obligads da sustegnair, sch’els vivan en bunas relaziuns (art. 328 al. 1 CCS). Tge che vala en Voss cas, di il post cumpetent.',
      },
    ],
    quellen: ['skosRechner', 'bsvEL', 'bwoKantone'],
  },

  // ─── Taglias ──────────────────────────────────────────────────────────────
  {
    pfad: 'steuern',
    titel: 'Taglias en Svizra: Confederaziun, chantun, vischnanca',
    beschreibung:
      'Pertge che la medema summa da salari vegn taxada fitg differentamain tenor il lieu da domicil — ils trais nivels, il pe da taglia e tge che quai munta en pratica.',
    brotkrume: 'Taglias',
    vorspann:
      'Tgi che paja taglia sin l’entrada en Svizra, la paja per regla a trais posts a medem temp: a la Confederaziun, al chantun ed a la vischnanca. Mo la emprima è dapertut la medema. Las autras duas èn il motiv pertge ch’il medem salari maina a dus lieus da domicil a quints considerablamain differents.',
    abschnitte: [
      {
        titel: 'La taglia federala directa è dapertut la medema',
        absaetze: [
          'La taglia federala directa sa drizza tenor la Lescha federala davart la taglia federala directa (LTFD) ed enconuscha per tut la Svizra la medema tarifa. Ella differenziescha tenor il stadi civil e la chasada, ma betg tenor il lieu da domicil.',
          'Encassada vegn ella tuttina dal chantun — la decleraziun da taglia è la medema.',
          // TODO(rm): provisorisch — Gegenlese (Gruppe D, 11.11.2026)
          'Auter tar la <strong>taglia a la funtauna</strong>: sche Vus lavurais en Svizra senza permissiun da domicil, per exempel cun permiss B, deducescha il patrun la taglia directamain da la paja (art. 83 LTFD). Sche la paja brutta è sut ina limita legala, na datti per regla nagina decleraziun da taglia. Ulteriuras deducziuns, per exempel per la pitga 3a, datti lura mo tras ina taxaziun ordinaria posteriura; ella sto vegnir dumandada fin ils 31 da mars da l’onn suandant, tar ina partenza fin a la desannunzia (art. 89a al. 3 LTFD). Sur quella vegn taxà ordinariamain d’uffizi (art. 89 LTFD, art. 9 OTF).',
        ],
      },
      {
        titel: 'Chantun e vischnanca: tarifa per pe da taglia',
        absaetze: [
          'Sin nivel chantunal e communal vegnan duas grondezzas ensemen. La <strong>tarifa</strong> fixescha quant taglia ch’ina tscherta entrada taxabla chaschuna — quai dat la uschenumnada taglia simpla. Il <strong>pe da taglia</strong> è in factur vi da quella, per il pli inditgà en pertschient, ch’il chantun e la vischnanca fixeschan mintgin per sasez e pon adattar mintg’onn.',
          'Sin il quint stattan tenor chantun e confessiun anc ulteriurs posts, per exempel la taglia da baselgia u ina taglia persunala. Els èn per il pli pitschens, ma els declereschan pertge che la summa na correspunda betg exactamain a quai ch’in pur calculatur d’entrada dat ora.',
          'Duas vischnancas en il medem chantun han perquai la medema tarifa, ma mintgina ses agen pe da taglia — che po differenziar. Dus chantuns han omadus different. Quai è la vaira leva davos las enconuschentas cumparegliaziuns chantunalas. En singuls chantuns dat i dasperas particularitads, per exempel vischnancas senza agna taglia communala.',
        ],
      },
      {
        titel: 'Tge che vegn deducì da l’entrada',
        absaetze: [
          'Taxà na vegn betg il salari, mabain l’<strong>entrada taxabla</strong> — pia quai che resta suenter las deducziuns admessas. Vi da quai tutgan tenor la situaziun expensas professiunalas, contribuziuns al pitgel 3a, custs da malsogna sur ina limita, deducziuns per uffants e per lur tgira ed ulteriuras.',
          'Tge deducziuns ch’èn admessas ed en tge dimensiun differeschia tranter la Confederaziun ed il chantun e tranter ils chantuns. Tge deducziuns ch’èn pussaivlas e tge mussaments ch’i dovra, stat en la directiva da Voss chantun.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Pertge paj jau autramain ch’insatgi en il chantun vischin?',
        antwort:
          'Perquai ch’il chantun fixescha la tarifa e ch’il chantun e la vischnanca decidan mintgin ses agen pe da taglia. Mo la taglia federala directa è dapertut la medema. Il medem salari po uschia menar a quints considerablamain differents tenor il lieu da domicil.',
      },
      {
        frage: 'Tge è il pe da taglia?',
        antwort:
          'In factur vi da la taglia simpla, per il pli inditgà en pertschient, ch’il chantun e la vischnanca decidan mintgin per sasez. La tarifa di quant auta che la taglia simpla è; il pe da taglia di cun tge factur ch’ella vegn encassada. Omadus ensemen dattan la taglia chantunala e communala.',
      },
      {
        frage: 'Tge deducziuns poss jau far?',
        antwort:
          'Quai dependa da la situaziun e dal chantun — frequentas èn expensas professiunalas, contribuziuns al pitgel 3a, custs da malsogna e d’accident sur ina limita sco era deducziuns per uffants e per lur tgira. L’import e las premissas differeschan tranter la Confederaziun ed il chantun; decisiva è la directiva da l’agen chantun.',
      },
      {
        frage: 'Nua poss jau quintar liantamain?',
        antwort:
          'Decisiva è a la fin la taxaziun da l’administraziun chantunala da taglia. Per in quint anticipà fidabel metta l’Administraziun federala da taglias a disposiziun in calculatur che resguarda la Confederaziun, il chantun e la vischnanca.',
      },
    ],
    quellen: ['estvRechner'],
  },

  // ─── Prestaziuns cumplementaras (14.11.2026) ──────────────────────────────
  // 🛑 Wie alles hier: mit Sorgfalt gebaut, nicht geprüft. Abkürzungen wie bisher
  // nach dem Französischen (LAMal, LEI): LPC = ELG · OPC = ELV · LEI = AIG.
  {
    pfad: 'ergaenzungsleistungen',
    titel: 'Las prestaziuns cumplementaras a l’AVS ed a l’AI',
    beschreibung:
      'Cura che prestaziuns cumplementaras (PC) entran en dumonda, co ch’ellas vegnan calculadas e pertge ch’ellas n’èn betg agid social. In’orientaziun senza cifras.',
    brotkrume: 'Prestaziuns cumplementaras',
    vorspann:
      'Las prestaziuns cumplementaras, curt PC, gidan là, nua ch’ina renta da l’AVS u da l’AI e las ulteriuras entradas na tanschan betg per il minimum per viver. Ellas èn regladas en la lescha federala davart las prestaziuns cumplementaras (LPC) ed èn in dretg legal, betg ina favur. Ellas vegnan pajadas dals chantuns.',
    abschnitte: [
      {
        titel: 'Senza prestaziun da l’AVS u da l’AI na datti nagina PC',
        absaetze: [
          'Las PC premettan ina prestaziun da l’AVS u da l’AI: ina renta da vegliadetgna u da survivents da l’AVS, era ina renta anticipada, ina renta da l’AI, ina indemnisaziun d’impotenza da l’AI u in pajament per di da l’AI che vegn pajà senza interrupziun dapi almain sis mais. Ultra da quai èn necessaris il domicil e la dimora usitada en Svizra (art. 4 LPC).',
          'Per persunas estras vala ultra da quai ina durada minimala da dimora: per regla diesch onns senza interrupziun en Svizra, tschintg onns per fugitivs e persunas senza naziunalitad (art. 5 LPC). Per persunas burgaisas d’in stadi da l’UE u da l’AECL na vala ella betg.',
          'Tgi che n’ha nagina renta mo perquai ch’i mancan onns da contribuziun, po survegnir tuttina PC sut tschertas premissas (art. 4 LPC). Tgi che croda en basegn senza nagina prestaziun da l’AVS u da l’AI, sa drizza a l’agid social da la vischnanca da domicil.',
        ],
      },
      {
        titel: 'La largia tranter expensas ed entradas',
        absaetze: [
          'La PC annuala correspunda a la part da las <strong>expensas renconuschidas</strong> che surpassa las <strong>entradas imputablas</strong> (art. 9 LPC). Tar las expensas tutgan per exempel in import per il basegn general da viver, il tschains fin ad in maximum ed in import per la premia da la cassa da malsauns (art. 10 LPC). Tar las entradas tutgan rentas, ina part da l’entrada da gudogn ed ina part da la facultad (art. 11 LPC).',
          'Dretg ha mo tgi che posseda ina facultad sut ina limita legala; ina immobiglia abitada da la proprietaria u dal proprietari na vegn betg quintada per questa limita (art. 9a LPC). Facultad, a la quala insatgi ha renunzià senza cuntraprestaziun, per exempel tras ina donaziun, vegn quintada (art. 11a LPC).',
          'La Confederaziun fixescha ils imports per il basegn da viver ed ils maximums dal tschains, graduads tenor trais regiuns (art. 10 LPC). Nus na ls numnain betg intenziunadamain qua: els vegnan adattads regularmain, ed ina cifra sin ina pagina sco questa fiss baud fallada. Per persunas che vivan en ina chasa da tgira suonda il calcul agens reglas; ils chantuns pon limitar ils custs renconuschids da la chasa da tgira.',
        ],
      },
      {
        titel: 'Ils custs da malsogna e d’invaliditad vegnan anc tiers',
        absaetze: [
          'Ultra da la PC annuala bonifitgescha il chantun custs da malsogna e d’invaliditad cumprovads, per exempel per il dentist, per agid, tgira e assistenza a chasa, per il transport al lieu da tractament, per meds auxiliars sco er la franchisa e la part da custs da la cassa da malsauns (art. 14 LPC). Tge custs precisamain e fin a tge import, decida il chantun.',
          'Era tgi che na survegn nagina PC annuala, perquai che sias entradas èn in pau memia autas, po survegnir bonifitgads tals custs, uschenavant ch’els surpassan il surpli d’entradas.',
          'Tegnai quints e mussaments: bonifitgà vegn mo quai ch’è cumprovà, e mo sche Vus faschais valair quai entaifer in termin legal suenter la facturaziun (art. 15 LPC).',
        ],
      },
      {
        titel: 'S’annunziar: tar il chantun da domicil, e baud',
        absaetze: [
          'Cumpetent è il chantun, en il qual Vus avais Voss domicil. El decida tge post che retschaiva l’annunzia; per il solit è quai la cassa chantunala da cumpensaziun u l’institut d’assicuranzas socialas, savens tras l’agentura AVS da la vischnanca da domicil (art. 21 LPC).',
          'Il dretg cumenza per regla cun il mais, en il qual l’annunzia vegn inoltrada (art. 12 LPC). Pli baud po el cumenzar mo en tscherts cas, per exempel sche l’annunzia vegn fatga entaifer sis mais suenter ina disposiziun da renta u suenter l’entrada en ina chasa da tgira u en l’ospital (art. 12 al. 2 LPC, art. 22 OPC). Tgi che spetga, po perquai perder mais.',
          'Sche Vus n’essas betg segir, sch’ina annunzia vala la paina, dumandai tar il post da PC. El examinescha il dretg e motivescha sia decisiun en ina disposiziun.',
        ],
      },
      {
        titel: 'Las PC n’èn betg agid social',
        absaetze: [
          'Las PC vegnan savens confundidas cun l’agid social. Ellas èn insatge auter: in dretg tenor il dretg federal, calculà tenor reglas che valan en tut la Svizra. In dretg sin PC ha la precedenza envers l’agid social.',
          'Durant Vossa vita na stuais Vus betg restituir PC retratgas legalmain. Suenter la mort vegnan ellas restituidas da l’ierta, ma mo da la part che surpassa in import liber legal; tar pèrs maridads pir da l’ierta da la persuna che mora sco segunda (art. 16a LPC).',
          'Senza pass svizzer e senza la naziunalitad d’in stadi da l’UE u da l’AECL na vegn la reuniun da la famiglia per regla betg permessa, sche Vus retschavais PC annualas u las retschavessas pervia da la reuniun (art. 43 al. 1 lit. e ed art. 44 al. 1 lit. e LEI). Laschai As cussegliar ordavant en quest cas.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Hai jau dretg sin prestaziuns cumplementaras?',
        antwort:
          'Quai dependa da quai, sche Vus retschavais ina prestaziun da l’AVS u da l’AI, nua che Vus abitais e co che Vossas entradas, expensas e Vossa facultad vesan ora. Ina limita valaivla per tuts na datti betg, perquai ch’il tschains, la premia e la chasada quintan era. In’emprima orientaziun dat il calculatur da PC da l’AVS/AI; lianta è la disposiziun dal post da PC da Voss chantun.',
      },
      {
        frage: 'Datti PC era avant la vegliadetgna da renta?',
        antwort:
          'Gea. Tgi che retschaiva ina renta da l’AI, ina renta da vaiva, da vaiv u d’orfen po survegnir PC era avant la vegliadetgna da renta. Era tgi che anticipescha la renta da l’AVS ademplescha la premissa d’ina renta (art. 4 LPC); la renta reducida quinta lura sco entrada (art. 11 LPC). Tgi che vegn exclus da l’assicuranza cunter la dischoccupaziun a partir da sessanta onns, po survegnir sut tschertas premissas prestaziuns transitoricas; era quellas s’annunzia ins tar il post da PC.',
      },
      {
        frage: 'Quinta mia chasa u mi appartament?',
        antwort:
          'Per la limita da facultad na quinta ina immobiglia abitada da la proprietaria u dal proprietari betg (art. 9a LPC). En il calcul sez vegn sia valur resguardada, ma cun in import liber (art. 11 LPC). Tge che resulta en Voss cas, calcula il post da PC.',
      },
      {
        frage: 'Tge vala, sche jau stoss ir en ina chasa da tgira?',
        antwort:
          'Lura vegn la PC calculada tenor agens reglas: empè dal basegn da viver e dal tschains quintan la taxa dal di da la chasa da tgira, per la quala il chantun po fixar in maximum, ed in import per expensas persunalas che fixescha il chantun (art. 10 al. 2 LPC). As annunziai entaifer sis mais suenter l’entrada; lura po il dretg cumenzar gia a partir dal mais da l’entrada, sche las autras premissas èn ademplidas (art. 12 al. 2 LPC).',
      },
      {
        frage: 'Stoss jau annunziar midadas?',
        antwort:
          'Gea. Mintga midada da la situaziun persunala e mintga midada pli gronda da la situaziun economica sto vegnir annunziada immediatamain al post da PC, per exempel ina midada d’abitaziun, in nov tschains, in’ierta u l’entrada en ina chasa da tgira (art. 24 OPC). Prestaziuns retratgas nungiustifitgadamain ston vegnir restituidas.',
      },
      {
        frage: 'Tge porta ina PC anc?',
        antwort:
          'Tgi che retschaiva PC annualas a l’AVS u a l’AI è liberà da la taxa da radio e televisiun; la liberaziun dumonda ins tar il post d’incassament cun la conferma dal post da PC. L’import per la premia da la cassa da malsauns che quinta en il calcul va directamain a la cassa da malsauns. En cas da dubi dumandai tar il post da PC.',
      },
    ],
    quellen: ['ahvMerkblattEL', 'bsvEL'],
  },

  // ─── Dischoccupaziun (16.11.2026) ─────────────────────────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. Abkürzungen nach dem Französischen: LACI = AVIG ·
  // OACI = AVIV · LPtra = ÜLG · LAA = UVG · LAVS = AHVG · LSE = AVG · LPP = BVG · LIFD = DBG.
  // RAV bleibt als Abkürzung stehen, im Vorspann ausgeschrieben — die amtliche rm-Bezeichnung ist nicht belegt.
  {
    pfad: 'arbeitslosigkeit',
    titel: 'Dischoccupà: tge che l’assicuranza paja',
    beschreibung:
      'Tgi che ha dretg sin indemnisaziun da dischoccupaziun, pertge che l’annunzia tar il RAV quinta baud e tge che vegn suenter l’exclusiun. Senza cifras.',
    brotkrume: 'Dischoccupaziun',
    vorspann:
      'L’assicuranza cunter la dischoccupaziun (AD) è obligatorica per emploiadas ed emploiads: tgi che lavura paja contribuziuns sin la paja, e tgi che perda la plazza survegn sut tschertas premissas in pajament per di che remplazza ina part da la paja. Ella è reglada en la lescha davart l’assicuranza cunter la dischoccupaziun (LACI) e vala en tut la Svizra en il medem moda. Ils chantuns mainan ils centers regiunals d’intermediaziun da lavur (RAV).',
    abschnitte: [
      {
        titel: 'Tgi che ha dretg sin pajaments per di',
        absaetze: [
          'Dretg sin indemnisaziun da dischoccupaziun ha tranter auter tgi ch’è dischoccupà dal tuttafatg u per part, ha ina perdita da lavur imputabla, abita en Svizra, n’ha anc betg cuntanschì la vegliadetgna da referenza e na retschaiva nagina renta da vegliadetgna da l’AVS, ha avunda temp da contribuziun u è liberà da quel, è abel d’intermediar e satisfa a las prescripziuns da controlla (art. 8 LACI). Tgi che anticipescha la renta da l’AVS perda perquai il dretg.',
          'Temp da contribuziun vul dir: en in tschert temp avant la dischoccupaziun avais Vus lavurà avunda ditg sco emploiada u emploià e pajà contribuziuns (art. 13 LACI). Tgi che n’era betg emploià en quest temp pervia da scolaziun, malsogna, accident u maternitad, u tgi che sto tschertgar ina plazza suenter ina separaziun, in divorzi u la mort dal consort u da la consorta, era en partenadi registrà, po esser liberà dal temp da contribuziun (art. 14 LACI).',
          'Persunas cun activitad da gudogn independenta n’èn betg assicuradas cunter la dischoccupaziun per lur activitad independenta; activitad independenta na quinta betg sco temp da contribuziun. Senza pass svizzer fa part da l’abilitad d’intermediar che Vus dastgais lavurar en Svizra (art. 15 LACI). Laschai As cussegliar tar dumondas davart la permissiun.',
        ],
      },
      {
        titel: 'S’annunziar tar il RAV, e baud',
        absaetze: [
          'Pajaments per di datti il pli baud a partir dal di da l’annunzia, betg retroactivamain. As annunziai perquai il pli tard l’emprim di, per il qual Vus pretendais pajaments per di, tar il RAV cumpetent, online sur arbeit.swiss u persunalmain (art. 10 e 17 LACI).',
          'Gia durant il termin da disditga stuais Vus tschertgar ina nova plazza e documentar Voss sforzs. Sch’els mancan u na tanschan betg, datti dis da suspensiun, quai vul dir dis senza pajament per di (art. 17 e 30 LACI).',
          'Suenter l’annunzia cumenza il pajament per di per regla pir suenter in pèr dis da spetga; quants dependa da l’entrada da fin qua e d’obligaziuns da mantegniment envers uffants. Per persunas liberadas dal temp da contribuziun po valair in temp da spetga spezial (art. 18 LACI).',
        ],
      },
      {
        titel: 'Il pajament per di remplazza ina part da la paja',
        absaetze: [
          'Il pajament per di sa drizza tenor il <strong>gudogn assicurà</strong>, quai vul dir la paja da fin qua fin ad in maximum legal (art. 23 LACI). Pajada vegn ina part da quel; la part è pli auta, sche Vus avais obligaziuns da mantegniment envers uffants, avevas ina paja bassa u retschavais ina renta da l’AI a partir d’in tschert grad d’invaliditad (art. 22 LACI).',
          'Quants pajaments per di ch’i dat il pli, dependa dal temp da contribuziun e da la vegliadetgna; els vegnan pajads entaifer in termin da basa (art. 9 e 27 LACI). Nus na numnain qua intenziunadamain ni las quotas ni ils dumbers maximals. Vossa cassa da dischoccupaziun als calcula en moda lianta.',
          'Sco da la paja vegnan deducidas era dal pajament per di contribuziuns, per exempel per l’AVS (art. 22a LACI). El è entrada da substituziun e vegn taxà sco la paja (art. 23 lit. a LIFD).',
        ],
      },
      {
        titel: 'Gudogn intermediar e lavur supportabla',
        absaetze: [
          'Sche Vus gudagnais insatge durant la dischoccupaziun, vala quai sco gudogn intermediar. Sch’el è pli bass che Voss gudogn assicurà, cumpensescha la cassa da dischoccupaziun ina part da la differenza; ensemen survegnis Vus uschia per il solit dapli ch’il pajament per di sulet. Sco paja quinta almain quai ch’è usità al lieu per questa lavur (art. 24 LACI).',
          'Per princip stuais Vus acceptar mintga lavur supportabla. Betg supportabla è ina plazza per exempel, sch’ella na correspunda betg a las cundiziuns usitadas dal lieu e da la professiun, n’è betg adequata a Vossa vegliadetgna, a Vossas relaziuns persunalas u a Vossa sanadad, u pretenda in viadi da lavur fitg lung (art. 16 LACI).',
          'Tgi che refusa ina plazza supportabla u disdi sez la plazza senza motiv impurtant, vegn suspendì: tenor la culpa na datti durant in tschert temp nagin pajament per di (art. 30 LACI). Laschai As cussegliar avant che disdir sez.',
        ],
      },
      {
        titel: 'Cura ch’ils pajaments per di èn consumads',
        absaetze: [
          'Exclus è tgi ch’ha retratg tut ils pajaments per di u il termin da basa dal qual è scadì, senza ch’in nov possia vegnir avert. L’intermediaziun publica da lavur resta averta e gratuita (art. 26 e 27 LSE). Tgi che rimna puspè avunda temp da contribuziun po acquistar in nov dretg (art. 9 e 13 LACI).',
          'Suenter pon l’agid social e la reducziun individuala da premi entrar en dumonda. Tgi che vegn exclus a partir da sessanta onns po survegnir sut ulteriuras premissas prestaziuns transitoricas; quellas s’annunzia ins tar il post da PC dal chantun da domicil (art. 3, 5 e 19 LPtra).',
          'Cun l’ultim pajament per di finescha, suenter ina curta cuvrida supplementara, era l’assicuranza cunter accidents tras l’assicuranza cunter la dischoccupaziun. Communitgai a temp a la cassa da malsauns ch’ella stoppia puspè cuvrir accidents; ella paja lura sco tar malsogna, cun franchisa e part da custs (art. 3 al. 2 LAA, art. 8 e 10 LAMal). Scleriai tar la cassa da cumpensaziun AVS, sche Vus stuais pajar contribuziuns sco persuna senza activitad da gudogn, per evitar ina largia da contribuziun (art. 10 LAVS).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Survegn jau pajaments per di, sche jau hai disdì sez?',
        antwort:
          'Gea, ma per il solit pir suenter ina suspensiun: tgi che disdi senza garanzia d’ina nova plazza na survegn durant in tschert temp nagin pajament per di. Quai vala per regla sco culpa greva, il stgalim il pli aut, cun 31 fin 60 dis da suspensiun. Excepziun fa tgi che na pudeva betg raschunaivlamain restar en la plazza (art. 30 LACI, art. 44 e 45 OACI). Laschai As cussegliar ordavant.',
      },
      {
        frage: 'Poss jau m’annunziar gia avant la fin da la plazza?',
        antwort:
          'Gea, e quai è raschunaivel. Il pli tard stuais Vus s’annunziar l’emprim di, per il qual Vus pretendais pajaments per di (art. 17 LACI). Sforzs da tschertgar lavur vegnan pretendids gia per il temp dal termin da disditga.',
      },
      {
        frage: 'Sun jau assicurà cunter accidents durant la dischoccupaziun?',
        antwort:
          'Gea, uschè ditg che Vus retschavais pajaments per di, essas Vus assicurà cunter accidents tras l’assicuranza cunter la dischoccupaziun (art. 1a LAA). Suenter finescha questa cuvrida suenter ina curta cuvrida supplementara. Communitgai a la cassa da malsauns ch’ella stoppia puspè cuvrir accidents; ella paja lura sco tar malsogna, cun franchisa e part da custs.',
      },
      {
        frage: 'Tge capita cun mia cassa da pensiun?',
        antwort:
          'Cun la sortida stuais Vus communitgar a la cassa da pensiun, sin tge conto da libra circulaziun che l’avair duai ir, fin che Vus avais ina nova plazza (art. 4 LFLP). Uschè ditg che Vus retschavais pajaments per di, restais Vus per regla assicurà en la prevenziun professiunala per ils ristgs mort ed invaliditad (art. 2 al. 3 LPP); per la vegliadetgna na spargnais Vus per regla betg durant quest temp. Tgi che perda la plazza suenter il tschuncantottavel anniversari po sut tschertas premissas restar en sia cassa da pensiun (art. 47a LPP).',
      },
      {
        frage: 'Dastg jau ir en vacanzas durant la dischoccupaziun?',
        antwort:
          'Gea, en mesira limitada: Vus avais dretg sin dis senza controlla, che Vus stuais annunziar ordavant al RAV (art. 27 OACI). Quants che Vus avais, di Voss RAV.',
      },
    ],
    quellen: ['arbeitSwiss', 'fedlexAvig', 'fedlexAviv'],
  },

  // ─── Stipendis (10.12.2026) ───────────────────────────────────────────────
  // TODO(rm): provisorisch, von Claude übersetzt, ungeprüft — Gegenlese durch Muttersprachlerin (Januar 2027).
  // Stipendium = stipendi · Darlehen = emprest · Konkordat = concordat · Ausbildungszulage = supplement da
  // scolaziun. Senza imports en francs: quels stattan mo en l’original tudestg (`zahlen`).
  {
    pfad: 'stipendien',
    titel: 'Stipendis: daners per la scolaziun',
    karteTitel: 'En l’app mussan duas dumondas, sch’ina dumonda po valair la paina.',
    beschreibung:
      'Tgi che po survegnir in stipendi, tge chantun ch’è cumpetent e tge che distingua stipendi ed emprest. Cun las reglas minimalas communablas dals chantuns.',
    brotkrume: 'Stipendis',
    vorspann:
      'Sche ils daners da la famiglia na tanschan betg per ina scolaziun, gidan ils chantuns cun contribuziuns da scolaziun: cun <strong>stipendis</strong> che na ston betg vegnir restituids e cun <strong>emprests</strong> che ston vegnir restituids. Mintga chantun ha sia atgna lescha. Ventgadus chantuns èn sa cunvegnids en in concordat da la Conferenza dals directurs chantunals da l’educaziun publica (EDK) davart reglas minimalas communablas; <strong>Appenzell Dadens, Sutsilvania, Soloturn e Sviz</strong> na fan betg part. Las reglas da questa pagina valan perquai per ils chantuns dal concordat; tenor la EDK applitgan er ils auters bleras da quellas.',
    abschnitte: [
      {
        titel: 'Tgi che po survegnir in stipendi',
        absaetze: [
          'Stipendis vegnan concedids, sche ils meds da la persuna en scolaziun, da ses geniturs e d’autras persunas ch’èn obligadas da lescha da contribuir na tanschan betg (art. 3 dal concordat). Ina dumonda pon far Svizras e Svizzers cun domicil en Svizra, persunas estras cun permissiun da domicil (C), fugitivs e persunas senza naziunalitad renconuschids cun domicil en Svizra sco er burgais da la UE e da l’AELS, uschenavant ch’els èn parificads tenor las cunvegnas cun la UE e l’AELS. Er Svizras e Svizzers, dals quals ils geniturs vivan a l’exteriur, pon sut tschertas cundiziuns far ina dumonda per ina scolaziun en Svizra. Cun ina permissiun da dimora (B) pudais Vus far ina dumonda pir, sche Vus avais dapi tschintg onns il dretg da star en Svizra (art. 5 al. 1 dal concordat).',
          'Tgi ch’è en Svizra mo per la scolaziun na survegn nagin stipendi chantunal (art. 5 al. 2 dal concordat).',
        ],
      },
      {
        titel: 'Tge chantun ch’è cumpetent',
        absaetze: [
          'La dumonda va al chantun dal <strong>domicil decisiv per ils stipendis</strong> (art. 5 al. 3 dal concordat). Per regla è quai il chantun nua che ils geniturs abitan, betg il chantun nua che Vus studegiais (art. 6 al. 1 lit. a dal concordat).',
          'Sche Vus avais, suenter ina emprima scolaziun che qualifitgescha per ina professiun, abità almain dus onns en in chantun ed avais vivì da Vossa atgna lavur, è quest chantun cumpetent (art. 6 al. 1 lit. d dal concordat). Quatter onns d’independenza finanziala tras atgna lavur valan sco ina emprima scolaziun terminada; sco lavur quintan er l’agen manaschi da chasada cun uffants u persunas che basegnan tgira, il servetsch militar e civil sco er la dischoccupaziun (art. 7 dal concordat).',
          'Sche ils geniturs da Svizras e Svizzers abitan a l’exteriur, è il chantun d’origin cumpetent; per fugitivs e persunas senza naziunalitad renconuschids, dals quals ils geniturs abitan a l’exteriur, vala lur agen domicil (art. 6 al. 1 lit. b e c dal concordat). Sche ils geniturs abitan en chantuns differents, decida per regla tgi che ha la tgira parentala u tar tgi che Vus vivais principalmain (art. 6 al. 2 dal concordat). La EDK enumerescha ils posts da stipendis da tut ils chantuns.',
        ],
      },
      {
        titel: 'Tge scolaziuns che quintan',
        absaetze: [
          'Sco regla minimala sustegnan ils chantuns dal concordat l’emprima scolaziun renconuschida dal stgalim secundar II, quai vul dir giarsunadi, gimnasi u scola media spezialisada, e dal stgalim terziar, quai vul dir scola auta u furmaziun professiunala superiura, ultra da quai passarellas e purschidas da punt (art. 8 al. 1, art. 9 ed art. 10 al. 1 dal concordat). Sin il stgalim terziar cuntinuescha il dretg almain fin al bachelor u ad in master che sa basa sin quel; er in studi suenter in diplom da la furmaziun professiunala superiura quinta (art. 8 al. 2 e 3 dal concordat).',
          'Per ina segunda scolaziun u ina furmaziun supplementara <strong>pon</strong> ils chantuns dar stipendis, ma na ston betg (art. 10 al. 2 dal concordat). In chantun po er sustegnair autras scolaziuns (art. 9 al. 3 dal concordat).',
          'Stipendis n’èn betg ina recumpensa per bunas notas: premissa è che Vus ademplias las disposiziuns d’admissiun e da promoziun da Vossa scolaziun (art. 11 dal concordat). La direcziun ed il lieu da studi tschernis Vus liberamain; sche la scolaziun tschernida n’è betg la pli bunmartgada, po il chantun reducir la contribuziun en moda adequata (art. 14 al. 1 e 3 dal concordat).',
        ],
      },
      {
        titel: 'Stipendi u emprest, quant, quant ditg',
        absaetze: [
          'In <strong>stipendi</strong> na stuais Vus betg restituir, in <strong>emprest</strong> gea (art. 12 al. 1 dal concordat). Per in studi po ina part da la contribuziun vegnir pajada sco emprest; il stipendi duai dentant far almain dus terzs (art. 15 al. 4 dal concordat).',
          'Il chantun quinta l’import cun in budget: custs per la scolaziun e per viver, deducì quai che Vus e Voss geniturs pudais contribuir en moda raschunaivla; ina paja da giarsun po vegnir messa en quint (art. 17, art. 18 al. 1 dal concordat). Il concordat fixescha in import maximal il pli bass permess che mintga chantun dal concordat sto pudair conceder, cun in supplement per mintga uffant che la persuna en scolaziun sto mantegnair (art. 15 al. 1 e 2 dal concordat). Quai èn reglas minimalas per la lescha chantunala, betg imports che insatgi survegn automaticamain.',
          'Stipendis dat quai durant l’entira durada da la scolaziun, per scolaziuns da plirs onns fin dus semesters sur la durada previsa. Tgi che mida ina giada la scolaziun na perda betg il dretg (art. 13 dal concordat). Sche Vus stuais studegiar a temp parzial per motivs socials, famigliars u da sanadad, sa prolunghescha il temp (art. 16 al. 2 dal concordat).',
        ],
      },
      {
        titel: 'Durant il giarsunadi: paja, supplement, stipendi, premi',
        absaetze: [
          'Durant il giarsunadi survegnan ils geniturs empè dal supplement per uffants in <strong>supplement da scolaziun</strong>, fin a la fin da la scolaziun, il pli tard fin a la fin dal mais che Vus cumplenis ventgatschintg onns (art. 3 al. 1 lit. b FamZG). La Confederaziun fixescha l’import minimal (art. 5 al. 2 FamZG), ils chantuns pon prevair dapli (art. 3 al. 2 FamZG); l’atlas dals chantuns mussa l’import da Voss chantun. Sche Vus gudagnais en media per mais dapli che la renta da vegliadetgna mensila cumpleta maximala da l’AVS, na vala Vossa situaziun betg pli sco scolaziun ed il supplement croda davent (art. 49bis al. 3 AHVV, art. 1 FamZV).',
          'Sch’ils daners na tanschan tuttina betg, pudais Vus dumandar in stipendi; la paja da giarsun po vegnir messa en quint en il budget (art. 18 al. 1 lit. a dal concordat).',
          'Tar entradas bassas e mesaunas reducescha il chantun il premi da la cassa da malsauns: per uffants almain per quatter tschintgavels, per giuvens creschids en scolaziun almain per la mesadad (art. 65 al. 1bis LAMal).',
        ],
      },
      {
        titel: 'Sch’il chantun refusa',
        absaetze: [
          'Legiai l’emprim pertge ch’il chantun ha refusà e fin cura che Vus pudais As defender. Quai regla il chantun, ed il termin po esser curt. Guardai a la fin da la decisiun; sche là na stat nagut, dumandai immediat il post da stipendis.',
          'Fundaziuns e fonds privats pon cumplettar; blers posts da stipendis enconuschan talas adressas. En l’app stat ina glista da registers, gratuits e cun custs separads.',
          'L’agid social cumplettescha auters dretgs sco ils stipendis. Sche ils daners na tanschan ussa betg per viver, na spetgai betg la decisiun davart il stipendi e contactai immediat il servetsch social da Vossa vischnanca. La pagina davart l’agid social declera co ch’el è construì.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Stoss jau restituir in stipendi?',
        antwort:
          'In stipendi na, in emprest gea (art. 12 al. 1 dal concordat). Sche Voss chantun enconuscha excepziuns, stat quai en sia lescha; il post da stipendis dat infurmaziun.',
      },
      {
        frage: 'Jau hai dapli che trenta onns. È quai memia tard?',
        antwort:
          'Betg necessariamain. En ils chantuns dal concordat na dastga il limit d’etad per stipendis betg esser sut 35 onns al cumenzament da la scolaziun; per emprests fixeschan ils chantuns quel liberamain (art. 12 al. 2 e 3 dal concordat). En Appenzell Dadens, Sutsilvania, Soloturn e Sviz na vala questa regla minimala betg; dumandai là il post da stipendis.',
      },
      {
        frage: 'Quinta l’entrada da mes geniturs er, sche jau n’abit betg pli tar els?',
        antwort:
          'Per regla gea. Il chantun po renunziar parzialmain a quai, sche Vus avais ventgatschintg onns, avais terminà ina emprima scolaziun ed avais vivì avant la nova scolaziun dus onns da Vossa atgna lavur (art. 19 dal concordat).',
      },
      {
        frage: 'Dastg jau lavurar sper il studi?',
        antwort:
          'Gea. Ina tscherta entrada è pussaivla senza reducziun. Pervia d’in gudogn supplementar po vegnir reducì, sche stipendi ed autras entradas surpassan ils custs renconuschids; ina pitschna contribuziun atgna dastga il chantun en mintga cas metter en quint (art. 18 al. 1 lit. a ed al. 3 dal concordat).',
      },
      {
        frage: 'Jau hai midà la scolaziun. E uss?',
        antwort:
          'Ina midada unica na fa betg perder il dretg. Quant ditg che Vus survegnis anc stipendis, sa drizza tenor la nova scolaziun; il chantun po deducir il temp da l’emprima (art. 13 al. 2 dal concordat).',
      },
      {
        frage: 'Datti stipendis per ina scolaziun a l’exteriur?',
        antwort:
          'Quai è pussaivel. Premissa è che Vus ademplias per princip er las cundiziuns d’admissiun per ina scolaziun equivalenta en Svizra (art. 14 al. 2 dal concordat).',
      },
    ],
    quellen: ['edkKonkordat', 'edkStipendien', 'edkKurzinfo', 'fedlexFamzg', 'fedlexFamzv', 'fedlexAhvvArt49bis', 'fedlexKvgArt65'],
  },
  // ─── AVS e pensiun (16.11.2026) ───────────────────────────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. Abkürzungen nach dem Französischen: LAVS = AHVG ·
  // RAVS = AHVV · Cst. = BV · LPP = BVG · OPP 3 = BVV 3 · LACI = AVIG · LPtra = ÜLG.
  {
    pfad: 'ahv-pensionierung',
    titel: 'AVS e pensiun — in’orientaziun',
    beschreibung:
      'Co che las trais pitgas funcziunan ensemen, tge che determinescha la renta da l’AVS, pertge ch’ins sto la dumandar e tge ch’anticipaziun e spustament muntan. Senza cifras.',
    brotkrume: 'AVS e pensiun',
    vorspann:
      'L’assicuranza per la vegliadetgna e per survivents (AVS) è l’emprima pitga da la prevenziun per la vegliadetgna en Svizra ed obligatorica per tut las persunas che vivan u lavuran qua. Quant auta che la renta vegn ina giada, sa decida durant blers onns: tenor ils onns da contribuziun, las entradas e las bonificaziuns per uffants e per tgira. Ed ella na vegn betg da sasezza: ins la sto dumandar.',
    abschnitte: [
      {
        titel: 'Trais pitgas cun incumbensas differentas',
        absaetze: [
          'La prevenziun per la vegliadetgna sa basa sin trais pitgas (art. 111 Cst.). L’<strong>AVS</strong> è l’emprima: sias rentas duain cuvrir adequatamain il basegn per viver (art. 112 Cst.). Sch’ellas na tanschan betg, vegnan tiers prestaziuns cumplementaras (art. 112a Cst.).',
          'La <strong>cassa da pensiun</strong>, la prevenziun professiunala, è obligatorica per emploiadas ed emploiads a partir d’ina paja minimala. Ensemen cun l’AVS duai ella pussibilitar da mantegnair en moda adequata il standard da viver usità (art. 113 Cst.).',
          'La <strong>terza pitga</strong> è facultativa. Pajaments en la pitga 3a pon vegnir deducids da l’entrada taxabla; pajar en po dentant mo tgi che ha in’entrada da gudogn (art. 7 OPP 3).',
        ],
      },
      {
        titel: 'Tge che determinescha la renta, e pertge che largias quintan',
        absaetze: [
          'L’autezza da la renta da l’AVS dependa dals <strong>onns da contribuziun</strong> imputabels, da las <strong>entradas da gudogn</strong> e da las <strong>bonificaziuns per l’educaziun e per la tgira</strong> (art. 29bis LAVS). Ina renta cumpletta survegn tgi che ha adina ademplì l’obligaziun da contribuziun da l’onn suenter il ventavel anniversari fin a l’onn avant la vegliadetgna da referenza. Sch’i manca in onn da contribuziun, vegn la renta per regla reducida, e quai per tut la vita (art. 29ter e 38 LAVS).',
          'Era persunas senza activitad da gudogn ston pajar contribuziuns, per exempel durant il studi, suenter l’exclusiun da l’assicuranza cunter la dischoccupaziun u tar ina pensiun anticipada (art. 10 LAVS). Per persunas maridadas senza entrada da gudogn valan las contribuziuns sco pajadas, sche la consorta u il consort paja almain la dubla contribuziun minimala (art. 3 al. 3 LAVS). Contribuziuns che mancan pon vegnir pajadas suenter mo per in temp limità enavos (art. 16 LAVS).',
          'Sche Vus avais largias, mussa in extract da Voss conto individual (CI) che Vus pudais dumandar tar Vossa cassa da cumpensaziun (art. 141 RAVS). Largias pli veglias na sa laschan betg pli serrar (art. 16 LAVS).',
        ],
      },
      {
        titel: 'La renta na vegn betg da sasezza',
        absaetze: [
          'La renta da l’AVS stuais Vus dumandar sez, il meglier in pèr mais avant la vegliadetgna da referenza. Cumpetenta è la cassa da cumpensaziun che ha retschavì Vossas ultimas contribuziuns; sche Vus n’avais pajà naginas contribuziuns, la cassa chantunala da cumpensaziun da Voss chantun da domicil (fegl d’infurmaziun 3.01).',
          'Il dretg cumenza l’emprim di dal mais suenter avair cuntanschì la vegliadetgna da referenza e scada cun la mort (art. 21 al. 2 LAVS). La vegliadetgna da referenza è la medema per dunnas ed umens; per dunnas da la generaziun da transiziun valan reglas transitoricas.',
          'Tgi che retschaiva il december ina renta da vegliadetgna, survegn ultra da quai ina tredeschavla renta da vegliadetgna en l’autezza d’in dudeschavel da la renta da vegliadetgna annuala. Rentas da survivents, d’invaliditad e d’uffants vegnan pajadas vinavant mo dudesch giadas (fegl d’infurmaziun 3.01).',
        ],
      },
      {
        titel: 'Retrair pli baud u pli tard',
        absaetze: [
          'La renta po vegnir <strong>anticipada</strong> dal tut u per part, il pli baud a partir dal sessantatravel anniversari, pli baud per dunnas da la generaziun da transiziun. La part anticipada vegn reducida per tut la vita, era suenter la vegliadetgna da referenza (art. 40 e 40a LAVS). Durant l’anticipaziun na datti naginas rentas d’uffants. L’anticipaziun stuais Vus dumandar il pli tard il mais avant il cumenzament giavischà; retroactivamain na va quai betg (fegl d’infurmaziun 3.04).',
          'Vus pudais era <strong>spustar</strong> la renta dal tut u per part, per almain in e maximalmain tschintg onns; ella vegn lura augmentada per tut la vita (art. 39 LAVS). Il spustament declerais Vus il pli tard in onn suenter avair cuntanschì la vegliadetgna da referenza, uschiglio vegn la renta pajada senza augment (art. 55quater RAVS).',
          'Ina anticipaziun po avair consequenzas ch’ins na vesa betg dalunga: tgi ch’è dischoccupà perda cun l’anticipaziun il dretg sin pajaments per di, e tgi che retschaiva prestaziuns transitoricas era (art. 8 LACI, art. 5 al. 3 LPtra). Laschai As cussegliar ordavant da Vossa cassa da cumpensaziun.',
        ],
      },
      {
        titel: 'Tge che Vus tutga en la vegliadetgna anc',
        absaetze: [
          'Sche rentas e facultad na tanschan betg per il minimum per viver, entran <strong>prestaziuns cumplementaras</strong> en dumonda. Ellas èn in dretg legal e betg agid social.',
          'Tgi che retschaiva l’entira renta da vegliadetgna u prestaziuns cumplementaras, abita en Svizra e dependa en la vita da mintgadi permanentamain da l’agid d’auters, per exempel per sa trair en, per la tgira dal corp u per mangiar, po survegnir ina <strong>indemnisaziun d’impotenza</strong> da l’AVS, sche l’impotenza dura senza interrupziun dapi almain sis mais e sch’i na exista nagin dretg sin ina indemnisaziun d’impotenza da l’assicuranza cunter accidents u da l’assicuranza militara. Ella na dependa betg da l’entrada e da la facultad (art. 43bis LAVS, fegl d’infurmaziun 3.01).',
          'Tar la <strong>cassa da pensiun</strong> decidais Vus tranter renta e chapital. In quart pudais Vus pretender legalmain sco chapital, dapli mo sch’il reglament prevesa quai; per persunas maridadas dovri il consentiment en scrit (art. 37 e 37a LPP). Fin cura che Vus stuais tscherner, stat en il reglament; sch’il chapital è pajà ora, na sa lascha quai betg pli far nunfatg. Dumandai baud tar Vossa cassa da pensiun; davart las taglias dat l’administraziun da taglia da Voss chantun infurmaziun.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Quant auta vegn mia renta da l’AVS?',
        antwort:
          'Quai dependa da Voss onns da contribuziun, da Vossas entradas e da Vossas bonificaziuns. Per regla sa lascha la renta calcular en moda lianta pir cun cuntanscher la vegliadetgna da referenza (fegl d’infurmaziun 3.01). In quint ordavant pudais Vus dumandar tar Vossa cassa da cumpensaziun.',
      },
      {
        frage: 'Tge vala per pèrs maridads?',
        antwort:
          'Las entradas dals onns da lètg vegnan partidas ed imputadas mintgamai per la mesadad ad omadus, tranter auter uschespert ch’omadus han dretg sin ina renta e tar in divorzi. Las duas rentas d’in pèr maridà èn ensemen limitadas ensi; questa limitaziun croda tranter auter davent, sch’ina dretgira ha annullà la chasada cuminaivla (fegl d’infurmaziun 3.01).',
      },
      {
        frage: 'Jau hai era lavurà a l’exteriur. E uss?',
        antwort:
          'Temps a l’exteriur mancan per regla en l’AVS svizra, els pon dentant manar ad ina renta en l’auter stadi. Cun temps d’assicuranza en in stadi da l’UE u da l’AECL inizia ina suletta dumonda en il pajais da domicil la procedura en tut ils stadis participads (fegl d’infurmaziun 3.01).',
      },
      {
        frage: 'Survegn jau sco partenaria u partenari betg maridà ina renta da survivents?',
        antwort:
          'Ina renta da vaiva u da vaiv da l’AVS datti mo suenter in lètg u in partenadi registrà e mo sut ulteriuras premissas. Per pèrs senza lètg u partenadi registrà na prevesa l’AVS nagina renta da survivents. Uffants pon survegnir ina renta d’orfen (art. 23 e 25 LAVS). Tar la cassa da pensiun po il reglament prevair ina prestaziun per partenarias e partenaris.',
      },
      {
        frage: 'Stoss jau anc pajar contribuziuns da l’AVS suenter la pensiun?',
        antwort:
          'Tgi che lavura vinavant suenter la vegliadetgna da referenza paja vinavant contribuziuns. Sut tschertas premissas po la renta lura vegnir calculada da nov. Tgi che anticipescha la renta e na lavura betg pli, resta obligà da pajar contribuziuns fin a la vegliadetgna da referenza sco persuna senza activitad da gudogn (art. 10 LAVS).',
      },
    ],
    quellen: ['ahvMerkblatt', 'ahvMerkblattFlex'],
  },

  // ─── Prevenziun: las trais pitgas (07.12.2026) ────────────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. Abkürzungen nach dem Französischen: Cst. = BV ·
  // LPP = BVG · LFLP = FZG · OLP = FZV · OPP 2 = BVV 2 · OPP 3 = BVV 3 · OEPL = WEFV ·
  // LIFD = DBG · LHID = StHG · CCS = ZGB (wie oben in dieser Datei).
  {
    pfad: 'drei-saeulen',
    titel: 'Prevenziun: las trais pitgas',
    beschreibung:
      'Co che l’AVS, la cassa da pensiun e la pitga 3a funcziunan ensemen, tge che capita cun il daner tar ina midada da plazza e tge che Vus stuais far sez. Senza imports.',
    brotkrume: 'Las trais pitgas',
    vorspann:
      'Ultra da l’AVS, l’emprima pitga, datti duas ulteriuras: la cassa da pensiun sco segunda pitga e la pitga 3a facultativa sco terza. En omaduas s’accumulescha durant ils onns daner, sin il qual Vus avais in dretg. El po dentant restar giu u vegnir emblidà, per exempel suenter ina midada da plazza. Questa pagina mussa co che las trais pitgas funcziunan ensemen e nua che Vus stuais agir sez.',
    abschnitte: [
      {
        titel: 'Trais pitgas, trais incumbensas',
        absaetze: [
          'La prevenziun per la vegliadetgna, per survivents e per invaliditad sa basa sin trais pitgas (art. 111 al. 1 Cst.). L’<strong>AVS</strong> duai cuvrir adequatamain il basegn per viver, pia il pli necessari (art. 112 al. 2 lit. b Cst.). La <strong>cassa da pensiun</strong> duai pussibilitar ensemen cun l’AVS da mantegnair en moda adequata il standard da viver usità (art. 113 al. 2 lit. a Cst.). La <strong>terza pitga</strong> è facultativa; la Confederaziun ed ils chantuns promovan quest agen spargnar tras las taglias (art. 111 al. 4 Cst.). Favurisada fiscalmain è la pitga 3a.',
          'Co che la renta da l’AVS resulta, pertge che largias da contribuziun quintan e co che Vus annunziais la renta, stat sin la pagina AVS e pensiun. Là stat era tge che la <strong>vegliadetgna da referenza</strong> è: la vegliadetgna a partir da la quala la renta da l’AVS cumenza senza reducziun. Questa pagina va vinavant a la cassa da pensiun ed a la pitga 3a.',
        ],
      },
      {
        titel: 'Tgi ch’è en la cassa da pensiun, e tge ch’il certificat da prevenziun di',
        absaetze: [
          'En la cassa da pensiun èn emploiadas ed emploiads assicurads obligatoricamain, sche lur paja tar ina patruna u in patrun è sur la <strong>limita d’entrada</strong> (art. 2 al. 1 LPP). Assicurads èn mort ed invaliditad a partir dal 1. da schaner suenter il deschsettavel anniversari, la vegliadetgna a partir dal 1. da schaner suenter il ventgaquatteravel anniversari (art. 7 al. 1 LPP). Exceptadas èn tranter auter plazzas curtas e limitadas ed ina activitad accessorica sper ina activitad principala assicurada (art. 1j OPP 2).',
          'Assicurada n’è betg l’entira paja, mabain la <strong>paja coordinada</strong>: la part da la paja che la lescha pretenda d’assicurar almain (art. 8 LPP). Bleras cassas da pensiun assicureschan dapli; tge che vala per Vus, stat en il reglament da Vossa cassa.',
          'Tgi che gudogna en pliras plazzas mintgamai sut la limita, po sa laschar assicurar sut tschertas circumstanzas facultativamain (art. 46 LPP). Persunas independentas n’èn betg assicuradas obligatoricamain, pon dentant sa laschar assicurar facultativamain (art. 4 e 44 LPP).',
          'La cassa sto infurmar Vus mintga onn, tranter auter davart Voss dretgs sin prestaziuns, la paja coordinada, la quota da contribuziun e l’avair da vegliadetgna (art. 86b al. 1 lit. a LPP). Quest fegl sa numna per il solit <strong>certificat da prevenziun</strong>. Là vesais Vus per exempel, quant grond che Voss avair da vegliadetgna è e savens era, sch’ina cumpra è pussaivla.',
        ],
      },
      {
        titel: 'Midada u perdita da la plazza: tge che capita cun il daner',
        absaetze: [
          'Sche Vus bandunais ina cassa da pensiun, survegnis Vus ina <strong>prestaziun da sortida</strong>, pia Voss avair spargnà (art. 2 al. 1 LFLP). Sche Vus entrais en ina nova cassa da pensiun, vegn ella transferida là (art. 3 al. 1 LFLP).',
          'Sch’i na dat nagina nova cassa, stuais Vus communitgar a la veglia, nua ch’il daner duai ir (art. 4 al. 1 LFLP): sin in <strong>conto da libra circulaziun</strong>, in conto da spargn mo per quest daner, u en ina polissa da libra circulaziun (art. 10 al. 1 OLP). Senza Vossa communicaziun transferescha la cassa il daner il pli baud sis mais ed il pli tard dus onns suenter la sortida a l’<strong>instituziun da substituziun</strong>, la Stiftung Auffangeinrichtung BVG (art. 4 al. 2 LFLP). Sche Vus entrais pli tard puspè en ina cassa da pensiun, stuais Vus annunziar quai, per che Voss daners da libra circulaziun vegnian transferids là (art. 4 al. 2bis LFLP).',
          'Tgi ch’è dischoccupà e retschaiva pajaments per di, è assicurà tras l’instituziun da substituziun cunter mort ed invaliditad, sche la paja per di assicurada è sur ina limita legala (art. 2 al. 3 ed art. 60 al. 2 lit. e LPP; ordinaziun davart la prevenziun professiunala obligatorica da persunas dischoccupadas, art. 1 al. 1). Per la vegliadetgna na vegn nagut accredità durant quest temp; l’avair existent resta cun tschains sin il conto da libra circulaziun. La prevenziun per la vegliadetgna sa lascha cuntinuar facultativamain (art. 47 al. 1 LPP).',
          'Tgi che banduna la cassa da pensiun suenter il tschuncantottavel anniversari, perquai che la patruna u il patrun ha disdì, po pretender da restar assicurà tar la cassa da fin uss. Il reglament po permetter quai gia a partir dal tschuncantatschintgavel anniversari (art. 47a al. 1 e 7 LPP).',
          'Sche Vus avais pers la survista sur vegls contos, gida il <strong>Post central 2. pitga</strong>. El rimna las annunzias da las cassas da pensiun e da las instituziuns da libra circulaziun e dat a Vus infurmaziuns sin dumonda (art. 24a e 24d al. 4 LFLP).',
        ],
      },
      {
        titel: 'Cumpra en la cassa da pensiun e proprietad d’abitar',
        absaetze: [
          'Sch’i As manca insatge per las prestaziuns cumplettas tenor reglament, pudais Vus far ina <strong>cumpra</strong> en la cassa da pensiun (art. 9 al. 2 LFLP, art. 79b al. 1 LPP). Cumpras pudais Vus deducir da l’entrada taxabla (art. 33 al. 1 lit. d LIFD, art. 9 al. 2 lit. d LHID). Tge che Vus avais cumprà, na dastgais Vus betg retrair sco chapital durant ils trais onns suandants (art. 79b al. 3 LPP).',
          'Per <strong>proprietad d’abitar per l’agen diever</strong> pudais Vus retrair ordavant u impegnar daner da la cassa da pensiun (art. 30b e 30c LPP). Retrair ordavant va fin trais onns avant il dretg sin prestaziuns da vegliadetgna (art. 30c al. 1 LPP) e maximalmain mintga tschintg onns (art. 5 al. 3 OEPL). Per persunas maridadas u en partenadi registrà dovri il consentiment en scrit da l’autra persuna (art. 30c al. 5 LPP).',
          'Ina retratga ordavant fa pli pitschnas las prestaziuns futuras e vegn taxada; la cassa sto far attent Vus a quai (art. 11 OEPL). Ella porscha u intermediescha in’assicuranza supplementara per invaliditad e mort (art. 30c al. 4 LPP); ils custs pajais Vus (art. 17 OEPL).',
          'Sche Vus avais retratg ordavant daner per proprietad d’abitar, pudais Vus far danovamain cumpras facultativas pir, cur che Vus avais restituì la retratga (art. 79b al. 3 LPP). Excepziuns: sch’ina restituziun n’è betg pli admessa ed il reglament permetta la cumpra (art. 60d OPP 2), e sche Vus cumprais puspè quai ch’è vegnì transferì tar in divorzi (art. 79b al. 4 LPP).',
        ],
      },
      {
        titel: 'La pitga 3a: tgi che dastga pajar en, e cura che Vus pudais retrair il daner',
        absaetze: [
          'En la pitga 3a pon pajar en emploiadas ed emploiads sco era persunas independentas cun entrada da gudogn (art. 7 al. 1 OPP 3). Tgi che ha ina cassa da pensiun, dastga pajar en mintga onn fin ad in import maximal fix. Tgi che n’ha nagina, dastga per regla pajar en dapli, maximalmain dentant ina part da l’entrada da gudogn; tar ina pitschna entrada po quai esser damain (art. 7 al. 1 lit. a e b OPP 3). Ils imports maximals vegnan adattads da temp en temp; ils actuals indetga l’Uffizi federal per las assicuranzas socialas. Pajaments pudais Vus deducir da l’entrada taxabla (art. 33 al. 1 lit. e LIFD, art. 9 al. 2 lit. e LHID).',
          'Tgi che lavura vinavant suenter la vegliadetgna da referenza, po anc pajar en maximalmain tschintg onns (art. 7 al. 3 OPP 3).',
          'Sche Vus n’avais betg pajà en l’entir import en in onn, pudais Vus recuperar quai sut tschertas cundiziuns. I va enavos fin diesch onns, ma mo per onns, en ils quals Vus avevas entradas da gudogn e avessas dastgà pajar en. Vus stuais pajar en l’onn current l’entir import e far ina dumonda en scrit. Sche Vus avais gia retratg la prestaziun da vegliadetgna da la pitga 3a, na va quai betg pli (art. 7a e 7b OPP 3). Recuperar sa laschan mo largias a partir da l’onn duamillaventgatschintg (disposiziun transitorica da l’OPP 3 tar questa midada).',
          'Pajà ora vegn il daner il pli baud tschintg onns avant la vegliadetgna da referenza. El scada cun la vegliadetgna da referenza, u fin tschintg onns pli tard, sche Vus exercitais vinavant in’activitad da gudogn (art. 3 al. 1 OPP 3).',
          'Pli baud va quai mo per in da quests motivs. Emprim: Vus retschavais ina renta d’invaliditad entira da l’AI e n’avais betg assicurà il ristg d’invaliditad. Segund: Vus bandunais la Svizra definitivamain. Terz: Vus cumenzais in’activitad independenta e l’assicuranza obligatorica na vala betg pli per Vus. Quart: Voss avair è fitg pitschen. Tschintgavel: Vus midais ad in’autra activitad independenta. Sisavel: Vus duvrais il daner per proprietad d’abitar per l’agen diever, era per restituir ina ipoteca; quai va maximalmain mintga tschintg onns (art. 3 al. 2 fin 4 OPP 3). Per persunas maridadas dovri per ina retratga anticipada il consentiment en scrit (art. 3 al. 6 OPP 3). Per ina cumpra en la cassa da pensiun pudais Vus transferir il daner là (art. 3a al. 1 lit. a OPP 3).',
        ],
      },
      {
        titel: 'Renta u chapital, pli baud u pli tard, e tge che la taglia fa da quai',
        absaetze: [
          'Rentas da la cassa da pensiun e da la pitga 3a èn entradas. Ellas vegnan taxadas ensemen cun las ulteriuras entradas (art. 22 al. 1 LIFD, art. 7 al. 1 LHID).',
          'Chapital vegn taxà separadamain da las ulteriuras entradas, per l’onn dal pajament; tar la Confederaziun tar in tschintgavel da la tariffa ordinaria (art. 38 LIFD). Era ils chantuns taxeschan el separadamain (art. 11 al. 3 LHID); quant aut, fixescha mintga chantun sez (art. 1 al. 3 LHID).',
          'Tar la cassa da pensiun pudais Vus pretender in quart da l’avair da vegliadetgna sco chapital; dapli mo sch’il reglament prevesa quai (art. 37 al. 2 ed al. 4 lit. a LPP). Il reglament po fixar in termin, fin cura che Vus stuais annunziar la retratga da chapital (art. 37 al. 4 lit. b LPP). Per persunas maridadas u en partenadi registrà dovri il consentiment en scrit da l’autra persuna (art. 37a al. 1 LPP). Chapital sa lascha retrair en maximalmain trais pass (art. 13a al. 2 LPP).',
          'La prestaziun da vegliadetgna da la cassa da pensiun pudais Vus tenor lescha retrair ordavant a partir dal sessantatravel anniversari e spustar fin al settantavel (art. 13 al. 2 LPP); il reglament po prevair ina retratga per regla a partir dal tschuncantottavel anniversari (art. 1i OPP 2). Daner sin in conto da libra circulaziun vegn pajà ora il pli baud tschintg onns avant la vegliadetgna da referenza (art. 16 al. 1 OLP). Sch’il chapital è pajà ora, na sa lascha quai betg pli far nunfatg. Dumandai baud tar Vossa cassa da pensiun, fin cura che Vus stuais decider; davart las taglias dat l’administraziun da taglia da Voss chantun infurmaziun.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Co chat jau daner emblidà d’ina pli veglia cassa da pensiun?',
        antwort:
          'Dumandai tar il Post central 2. pitga. El fa part dal Fond da garanzia LPP e As di, tar tge cassas da pensiun u instituziuns da libra circulaziun ch’èn annunziads avairs sin Voss num (art. 24d al. 4 LFLP). Il dretg faschais Vus valair silsuenter tar questa instituziun; il Post central sez n’administrescha nagin daner. La colliaziun stat sutvart tar las funtaunas.',
      },
      {
        frage: 'Jau exercitesch in’activitad independenta. Hai jau ina cassa da pensiun?',
        antwort:
          'Na, betg obligatoricamain. Vus pudais dentant As laschar assicurar facultativamain: tar l’instituziun da prevenziun da Voss mastergn u da Voss persunal, e sche quai na va betg, tar l’instituziun da substituziun (art. 4 al. 1 e 44 LPP). Sche Vus n’avais nagina cassa da pensiun, vala per la pitga 3a ina atgna limita: ina part da Vossa entrada da gudogn, fin ad in import maximal pli aut. Tar ina pitschna entrada po quai esser damain che per emploiadas ed emploiads cun cassa da pensiun (art. 7 al. 1 lit. b OPP 3).',
      },
      {
        frage: 'Tge capita tar in divorzi cun la cassa da pensiun?',
        antwort:
          'Quai che omadus han spargnà en la prevenziun professiunala durant il lètg fin a l’introducziun da la procedura da divorzi, vegn per princip partì a mesas, era avairs sin contos da libra circulaziun e retratgas anticipadas per proprietad d’abitar (art. 122 e 123 al. 1 CCS). I dat excepziuns, e sut tschertas cundiziuns dastgan ils conjugals u la dretgira divergiar da quai (art. 123 al. 2 e 124b CCS). Sche insatgi retschaiva gia ina renta da vegliadetgna u d’invaliditad, valan autras reglas (art. 124 e 124a CCS). La pitga 3a na vegn betg partida uschia; ella vegn resguardada tenor il regim dals bains tar la partiziun da la facultad, e la dretgira po transferir avairs (art. 4 al. 3 OPP 3).',
      },
      {
        frage: 'Jau ma transfer a l’exteriur. Poss jau prender cun mai il daner?',
        antwort:
          'Tgi che banduna la Svizra definitivamain, po sa laschar pajar ora la prestaziun da sortida en daner bar; per persunas maridadas dovri il consentiment en scrit (art. 5 al. 1 lit. a ed al. 2 LFLP). Sche Vus As transferis en in stadi da l’UE u da l’AECL e l’assicuranza obligatorica vala là vinavant per Vus, na pudais Vus betg retrair en daner bar la part minimala legala da Voss avair da vegliadetgna; ella resta sin in conto da libra circulaziun en Svizra. Per il Liechtenstein basta gia il domicil là (art. 25f LFLP). La pitga 3a pudais Vus retrair tar ina partenza definitiva, per persunas maridadas cun consentiment en scrit (art. 3 al. 2 lit. d ed al. 6 OPP 3).',
      },
      {
        frage: 'Tge capita cun il daner, sche jau mor?',
        antwort:
          'La cassa da pensiun paja prestaziuns a survivents, per exempel a la consorta u al consort ed ad uffants (art. 18 fin 22 LPP). Partenarias e partenaris da vita survegnan mo insatge, sch’il reglament prevesa quai (art. 20a LPP). Per la pitga 3a fixescha la lescha, tgi che survegn il daner en tge urden. Vus pudais adattar quai entaifer tschertas limitas (art. 2 OPP 3).',
      },
    ],
    quellen: ['bsvBvg', 'bsvSaeule3a', 'zentralstelle2Saeule', 'auffangeinrichtung'],
  },

  // ─── Malsaun u accidentà (06.12.2026) ─────────────────────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. Abkürzungen nach dem Französischen: LAA = UVG ·
  // OLAA = UVV · LAMal = KVG · OAMal = KVV · LAI = IVG · LPGA = ATSG · LAM = MVG · LCA = VVG ·
  // CO = OR · LPP = BVG. Suva bleibt stehen. Wie bei der Dischoccupaziun ohne die festen Sätze
  // (keine Prozentzahlen, keine Frankenbeträge) — das deutsche Original nennt sie.
  {
    pfad: 'krank-oder-verunfallt',
    titel: 'Malsaun u accidentà: tgi che paja tge',
    beschreibung:
      'Cura che l’assicuranza cunter accidents paja e cura la cassa da malsauns, co ch’i va vinavant cun la paja e tge che l’AI fa, sch’i dura pli ditg.',
    brotkrume: 'Malsaun u accidentà',
    vorspann:
      'Sch’insatge è in accident u ina malsogna, para d’esser ina formalitad. En Svizra decida quai tge assicuranza che paja, sche Vus stuais purtar sez ina part e co ch’i va vinavant cun la paja. L’assicuranza cunter accidents è reglada en la lescha davart l’assicuranza cunter accidents (LAA), la cassa da malsauns en la lescha davart l’assicuranza da malsauns (LAMal), l’assicuranza d’invaliditad (AI) en la lescha davart l’assicuranza d’invaliditad (LAI). Noziuns cuminaivlas stattan en la part generala dal dretg da las assicuranzas socialas (LPGA). Questas leschas federalas valan en tut la Svizra en il medem moda.',
    abschnitte: [
      {
        titel: 'Accident u malsogna: la differenza quinta',
        absaetze: [
          'En cas d’accident paja per regla l’assicuranza cunter accidents, en cas da malsogna la cassa da malsauns. Perquai vala la paina da savair tge che vala sco accident.',
          'In <strong>accident</strong> è l’effect nuschaivel, subit e betg intenziunà d’in factur extern nunusità sin il corp, che donnegia la sanadad u maina a la mort (art. 4 LPGA). Sch’insatge era «nunusità», è savens precis la dumonda davart la quala ins disputa.',
          'Ina <strong>malsogna</strong> è mintga donn a la sanadad corporala, mentala u psichica che n’è betg la consequenza d’in accident e che pretenda ina examinaziun u in tractament u chaschuna ina inabilitad da lavurar (art. 3 al. 1 LPGA). Ina excepziun è la <strong>malsogna professiunala</strong>: tgi che vegn malsaun pervia da la lavur, per exempel pervia da substanzas cun las qualas el u ella lavura, è savens protegì tras l’assicuranza cunter accidents sco en cas d’accident. La cumprova è severa: sche las substanzas u las lavurs stattan sin la glista dal Cussegl federal, sto la malsogna esser chaschunada principalmain da quellas; tar autras malsognas sto la lavur l’avair chaschunà en moda cleramain predominanta (art. 9 al. 1, 2 e 3 LAA).',
          'Tranteren datti ina glista che surprenda blers: rumpaduras d’ossa, dislocaziuns da giugadiras, sfendaduras dal menisc, sfendaduras da musculs, stiraduras da musculs, sfendaduras da tendinas, blessuras da ligaments e blessuras dal timpan paja l’assicuranza cunter accidents era senza accident en il senn stretg, uschenavant ch’ellas na derivan betg principalmain d’usira u d’ina malsogna (art. 6 al. 2 LAA).',
          'La cassa da malsauns paja en cas da malsogna, da maternitad e d’accident, uschenavant che nagina assicuranza cunter accidents na surpiglia ils custs (art. 1a al. 2 LAMal).',
        ],
      },
      {
        titel: 'En cas d’accident: tgi ch’è assicurà',
        absaetze: [
          'Tgi ch’è emploià, è assicurà cunter accidents tras la plazza. Tgi che n’è betg u mo pauc emploià, tras la cassa da malsauns.',
          'Emploiadas ed emploiads èn assicurads obligatoricamain cunter accidents (art. 1a al. 1 lit. a LAA). Sche Vus lavurais tar la medema patruna u il medem patrun almain 8 uras per emna, vala quai era en il temp liber (art. 13 al. 1 OLAA). Sutvart n’èn accidents en il temp liber betg assicurads tras la plazza, il viadi a la lavur quinta lura dentant sco accident professiunal (art. 7 al. 2 ed art. 8 al. 2 LAA, art. 13 al. 2 OLAA).',
          'Tgi che retschaiva indemnisaziun da dischoccupaziun u ademplescha las premissas per quai, è assicurà cunter accidents, per regla tar la Suva (art. 1a al. 1 lit. b ed art. 66 al. 3bis LAA). Tgi che presta servetsch militar, servetsch da protecziun civila u servetsch civil, è assicurà tras l’assicuranza militara, cunter malsogna ed accident (art. 1a al. 1 lit. a ed n LAM); l’assicuranza cunter accidents tras la plazza è suspendida durant quest temp (art. 3 al. 4 LAA).',
          'Tgi che n’è betg emploià, per exempel sco uffant, en scola, durant il studi senza plazza, sco persuna independenta u suenter la pensiunaziun, è assicurà cunter accidents tras la cassa da malsauns (art. 1a al. 2 lit. b LAMal). Lura purtais Vus sco en cas da malsogna ina part dals custs sez (art. 64 al. 1 e 2 LAMal); per uffants è questa part pli pitschna (art. 64 al. 4 LAMal). Persunas independentas pon s’assicurar voluntarmain tenor la LAA (art. 4 al. 1 LAA).',
          'Sch’in accident sto vegnir tractà medicinalmain u chaschuna ina inabilitad da lavurar, annunziai el immediatamain a la patruna u al patrun u directamain a l’assicuranza; la patruna u il patrun annunzia l’accident vinavant (art. 45 al. 1 e 2 LAA). Persunas dischoccupadas annunzian l’accident a la cassa da dischoccupaziun u a l’assicuranza (art. 45 al. 2bis LAA). Tar in accident renconuschì tenor la LAA na datti nagina franchisa e nagina part da custs sco tar la cassa da malsauns: Vus avais dretg sin il tractament adequat da las consequenzas da l’accident, en l’ospital en la partiziun generala (art. 10 al. 1 LAA). Ina stanza singula n’è pia betg cuverta da l’assicuranza obligatorica cunter accidents; ina assicuranza supplementara la po cuvrir.',
          'Sch’ina blessura returna pli tard u mussa consequenzas tardivas, paja l’assicuranza cunter accidents era lura, sch’il connex cun l’accident è cumprovà; per persunas che retschavan gia ina renta d’invaliditad valan reglas pli stretgas (art. 11 OLAA). Noss cussegl: Conservai l’annunzia d’accident ed ils rapports medicinals era suenter la guariziun.',
        ],
      },
      {
        titel: 'En cas da malsogna: tge che la cassa da malsauns paja',
        absaetze: [
          'L’assicuranza da basa paja quai ch’è efficazi, adequat ed economic, e las prestaziuns èn las medemas tar tut las cassas. Ina part purtais Vus sez; co che quai funcziuna cun franchisa e part da custs, stat sin la pagina davart la cassa da malsauns.',
          'L’assicuranza da basa surpiglia las prestaziuns che servan a la diagnosa u al tractament d’ina malsogna e da sias consequenzas (art. 25 al. 1 LAMal), sch’ellas èn efficazias, adequatas ed economicas (art. 32 al. 1 LAMal). Autras prestaziuns na dastga ella betg surpigliar (art. 34 al. 1 LAMal). Tge prestaziuns ch’i èn precisamain, stat en l’ordinaziun da la Confederaziun davart las prestaziuns da l’assicuranza da malsauns.',
          'Tractaments dentals paja l’assicuranza da basa mo en cas stretgs, per exempel tar ina malsogna greva e betg evitabla dal sistem da masticar, pervia d’ina malsogna generala greva u suenter in accident, per il qual nagina assicuranza cunter accidents na paja (art. 31 LAMal).',
          'Tge che va sur quai ora, per exempel ina stanza singula en l’ospital, cuvra il pli ina assicuranza supplementara facultativa. Là stuais Vus respunder avant la conclusiun las dumondas davart Vossa sanadad onestamain e cumplettamain, e l’assicuranza decida silsuenter, sche e cun tge cundiziuns ch’ella As accepta (art. 4 al. 1 e 2 LCA).',
          'Senza autra cunvegna stuais Vus pajar sez il quint dal medi e retschavais ils daners enavos da la cassa. Sche la cassa e la pratica han fixà che la cassa pajia directamain, survegnis Vus senza dumandar ina copia dal quint che Vus pudais controllar (art. 42 al. 1, 2 e 3 LAMal). Tar ina dimora en l’ospital paja la cassa sia part adina directamain (art. 42 al. 2 LAMal). Perquai paran ils quints differents.',
        ],
      },
      {
        titel: 'Sche Vus na pudais betg lavurar: la paja',
        absaetze: [
          'Durant in tschert temp paja la patruna u il patrun la paja vinavant, suenter in pajament per di, sch’i dat in.',
          '<strong>En cas da malsogna:</strong> Sche la relaziun da lavur ha durà dapli che trais mais u è vegnida fatga per dapli che trais mais, paja la patruna u il patrun la paja vinavant per in temp limità: l’emprim onn da servetsch trais emnas, suenter in temp adequatamain pli lung (art. 324a al. 1 e 2 CO). Quant ditg che quai è, na di betg la lescha; quai dependa da la pratica da las dretgiras, dal contract da lavur u d’in contract collectiv da lavur. Tras ina cunvegna en scrit u in contract collectiv da lavur po valair empè ina assicuranza da pajaments per di en cas da malsogna, sch’ella è almain equivalenta (art. 324a al. 4 CO). La lescha na prescriva betg ina tala assicuranza (art. 1a al. 1 ed art. 67 al. 1 LAMal). Sche Vus avais ina, stat en il contract da lavur u en il contract collectiv da lavur.',
          '<strong>En cas d’accident:</strong> L’assicuranza cunter accidents paja in pajament per di a partir dal terz di suenter il di da l’accident (art. 16 al. 2 LAA): tar inabilitad da lavurar totala ina quota dal gudogn assicurà fixada en la lescha, tar inabilitad parziala correspundentamain main (art. 17 al. 1 LAA). Decisiva è l’ultima paja avant l’accident, fin ad in limit maximal legal (art. 15 al. 2 e 3 LAA). Persunas dischoccupadas survegnan tant sco da la cassa da dischoccupaziun (art. 17 al. 2 LAA). Per il temp d’aspectanza fin al pajament per di paja la patruna u il patrun almain quatter tschintgavels da la paja (art. 324b al. 3 CO). Sch’il pajament per di è pli bass che quatter tschintgavels da la paja, per exempel pervia dal limit maximal, paja la patruna u il patrun la differenza per il temp limità sco en cas da malsogna (art. 324b al. 1 e 2 CO).',
          'Sche Voss uffant, Vossa partenaria, Voss partenari u in auter commember da la famiglia è malsaun, dastgais Vus restar davent da la lavur per la tgira necessaria cun l’entira paja: fin a trais dis per cas ed il pli diesch dis per onn (art. 329h CO).',
          'Sche Vus na pudais betg lavurar dal tut u per part pervia da malsogna u accident senza atgna culpa, na dastga la patruna u il patrun betg disdir durant in tschert temp suenter il temp d’emprova: l’emprim onn da servetsch 30 dis, dal segund fin al tschintgavel onn 90 dis, a partir dal sisavel onn 180 dis. Ina disditga durant quest temp na vala betg; sch’ella è vegnida avant, stat il termin da disditga airi e cuntinuescha suenter (art. 336c al. 1 lit. b ed al. 2 CO). Laschai As cussegliar en quest cas.',
          'Sco inabel da lavurar vala tgi che na po betg pli prestar dal tut u per part lavur supportabla en la professiun da fin qua. Sch’i dura ditg, quinta era quai che fiss supportabel en in’autra professiun (art. 6 LPGA). A partir da cura che Vus duvrais in attest medicinal, reglan il contract da lavur, il reglament dal persunal u il contract collectiv da lavur.',
        ],
      },
      {
        titel: 'Sch’i dura pli ditg: l’AI',
        absaetze: [
          'Inoltrai baud ina dumonda tar l’AI. Ella emprova emprim da As tegnair en la vita da lavur ed examinescha pir suenter ina renta.',
          'Tgi ch’è inabel da lavurar u ristga da daventar quai per pli ditg, po s’annunziar tar l’AI u vegnir annunzià (art. 3abis al. 2 LAI), era da confamigliars en la medema chasada, da la patruna u dal patrun, da la medica u dal medi, da l’assicuranza da pajaments per di en cas da malsogna u da l’assicuranza cunter accidents (art. 3b al. 2 LAI). Tgi che As annunzia, sto As infurmar ordavant (art. 3b al. 3 LAI). <strong>Questa annunzia na remplazza betg la dumonda:</strong> Prestaziuns da l’AI, era ina renta, datti pir, sche Vus inoltrais cun il formular ina dumonda tar il post da l’AI, ed ina renta cumenza il pli baud sis mais suenter questa dumonda (art. 29 al. 1 LPGA; art. 29 al. 1 LAI). Sch’il post da l’AI As envida d’inoltrar ina dumonda e Vus na faschais betg quai immediatamain, pon prestaziuns ultra da quai vegnir reducidas u refusadas (art. 3c al. 6 ed art. 7b al. 2 lit. a LAI).',
          'Emprim vegnan mesiras, per che Vus pudais restabilir, mantegnair u meglierar Vossa capacitad da gudogn (art. 8 al. 1 LAI). Ina renta datti pir, sche quai na tanscha betg, sche Vus essas stà durant in onn senza interrupziun essenziala en media inabel da lavurar en ina mesira minimala fixada en la lescha e suenter essas invalid en ina mesira minimala fixada en la lescha (art. 28 al. 1 LAI), ed il pli baud sis mais suenter la dumonda, betg suenter l’annunzia (art. 29 al. 1 LAI).',
          'L’autezza da la renta suonda il grad d’invaliditad: a partir d’in tschert grad datti ina renta entira, sutvart ina part (art. 28 al. 1 lit. c ed art. 28b al. 2, 3 e 4 LAI).',
          'Avant che l’AI decida, trametta ella in preavis. Sche Vus n’essas betg d’accord, preschentai Voss objecziuns entaifer 30 dis (art. 57a al. 3 LAI). Cunter la decisiun na datti nagina opposiziun: Vus faschais entaifer 30 dis directamain recurs tar la dretgira chantunala d’assicuranzas (art. 69 al. 1 lit. a LAI; art. 60 al. 1 LPGA). La procedura davant dretgira custa ina taxa; tgi ch’ha pauc daners, po dumandar ina represchentanza gratuita (art. 69 al. 1bis LAI; art. 61 LPGA).',
          'Dasperas pon ulteriuras prestaziuns currer parallel. Suenter in accident po l’assicuranza cunter accidents pajar ina agna renta d’invaliditad, a partir d’in tschert grad d’invaliditad, sche l’accident è capità avant la vegliadetgna da referenza (art. 18 al. 1 LAA). Sche Vus eras assicurà en ina cassa da pensiun, paja quella prestaziuns d’invaliditad, sche Vus essas invalid en il senn da l’AI en ina mesira minimala fixada en la lescha e sche Vus eras assicurà là al cumenzament da l’inabilitad da lavurar (art. 23 lit. a LPP). Sche l’entrada na tanscha betg, entran en dumonda prestaziuns cumplementaras a l’AI, reducziun da premi ed agid social. Quai èn dretgs, betg ina favur.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Jau hai stortà il schanugl cun far jogging, senza dar giu. Paja l’assicuranza cunter accidents?',
        antwort:
          'Forsa gea. Sfendaduras dal menisc, da ligaments e da tendinas stattan sin la glista da l’art. 6 al. 2 LAA, che l’assicuranza cunter accidents surpiglia era senza dar giu, uschenavant che la blessura na deriva betg principalmain d’usira u d’ina malsogna. Annunziai quai sco in accident; decider vegn l’assicuranza.',
      },
      {
        frage: 'La cassa da malsauns e l’assicuranza cunter accidents sa stumplan il quint. Tgi che paja en il fratemp?',
        antwort:
          'Sch’igl è dispità, sche l’assicuranza da malsauns, cunter accidents, militara u d’invaliditad paja, pudais Vus pretender che la cassa da malsauns pajia provisoricamain il tractament, ed in pajament per di, sche Vus avais tar la cassa ina assicuranza da pajaments per di tenor la LAMal (art. 70 al. 1 ed al. 2 lit. a LPGA). As annunziai per quai tar tut las assicuranzas che vegnan en dumonda (art. 70 al. 3 LPGA).',
      },
      {
        frage: 'Jau lavur main che 8 uras per emna. Sun jau assicurà en il temp liber?',
        antwort:
          'Betg tras la plazza (art. 13 al. 1 OLAA), mabain tras la cassa da malsauns (art. 1a al. 2 lit. b LAMal). La cuvrida d’accidents tar la cassa po suspender mo tgi che cumprova d’esser assicurà cumplainamain tenor la LAA (art. 8 al. 1 LAMal). Laschai ella perquai inclusa.',
      },
      {
        frage: 'Tge capita cun l’assicuranza cunter accidents, sche jau perd mia plazza?',
        antwort:
          'Ella na finescha betg l’ultim di da lavur, mabain cun il trentaunavel di suenter il di, al qual il dretg sin almain la mesadad da la paja finescha (art. 3 al. 2 LAA). Cun ina cunvegna speziala sa lascha ella prolungar per fin a sis mais (art. 3 al. 3 LAA). Sche Vus retschavais suenter indemnisaziun da dischoccupaziun, essas Vus assicurà tar la Suva. Uschiglio cuvra la cassa da malsauns puspè automaticamain accidents (art. 8 al. 2 LAMal). Communitgar stuais Vus quai tuttina; tgi che na fa betg quai, da quel po ella pretender suenter la part da la premia inclusiv tschains da retard (art. 10 al. 1 e 2 LAMal).',
      },
      {
        frage: 'Tge paja l’assicuranza da basa, sche jau vegn malsaun a l’exteriur?',
        antwort:
          'Sch’in tractament daventa necessari durant ina dimora temporara a l’exteriur ed il return n’è betg adequat, surpiglia l’assicuranza da basa il tractament, ma il pli fin al dubel da quai ch’ella pajass en Svizra (art. 34 al. 2 LAMal; art. 36 al. 2 e 4 OAMal). Per ils stadis da l’UE e da l’EFTA valan ultra da quai reglas spezialas tranter ils stadis (art. 36 al. 5 OAMal). Franchisa e part da custs valan era a l’exteriur. Precis en pajais cun pretschs medicinals auts po quai esser memia pauc; il rest po cuvrir ina assicuranza da viadi. Tgi che viagia a l’exteriur per sa laschar tractar, n’ha nagin cas d’urgenza.',
      },
      {
        frage: 'Insatgi auter ha chaschunà l’accident. Stoss jau disputar sez cun la cuntrapart?',
        antwort:
          'Per quai che Vossa assicuranza paja, na. Ella paja tuttina e pretenda suenter sezza ils daners enavos da la persuna responsabla u da sia assicuranza; fin a l’autezza da sias prestaziuns passan Voss dretgs sin ella (art. 72 al. 1 LPGA). Quai che va sur quai ora, per exempel Vossa agna participaziun als custs, in donn material u ina satisfacziun, stuais Vus far valair sez; laschai As cussegliar per quai.',
      },
      {
        frage: 'Jau hai gì en il temp liber in accident pervia da levsenn. Paja l’assicuranza cunter accidents tuttina?',
        antwort:
          'Il tractament paja ella. Sche Vus avais chaschunà in accident en il temp liber cun negligientscha greva, reducescha ella ils pajaments per di dals emprims dus onns; tgi che procura per confamigliars, perda il pli la mesadad (art. 37 al. 2 LAA). En cas d’in ristg extraordinari, quai vul dir sche Vus As exponis senza mesiras da precauziun raschunaivlas ad in privel particularmain grond, reducescha ella las prestaziuns en daners sco pajament per di e renta per la mesadad e las refusa en cas particularmain gravs (art. 39 LAA; art. 50 OLAA). Salvaments da persunas èn exceptads da quai. En cas da dubi dumandai l’assicuranza.',
      },
      {
        frage: 'Tgi ma gida tar la procedura da l’AI?',
        antwort:
          'Il post da l’AI da Voss chantun da domicil dat infurmaziuns. Era posts da cussegliaziun per persunas cun impediment, per exempel Pro Infirmis, cusseglian; dumandai là tge ch’i custa e sch’els gidan a scriver objecziuns.',
      },
    ],
    quellen: ['ahvMerkblattUvg', 'ahvMerkblattIvRente', 'bsvIV'],
  },

  // ─── Debits, monituri e scussiun (06.12.2026) ─────────────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. Abkürzungen nach dem Französischen: LP = SchKG · CO = OR ·
  // LAMal = KVG · LIFD = DBG · CP = StGB · CPC = ZPO. Fachwörter aus src/i18n/rm.js (Blöcke mahnung,
  // betreibung, selbstMahnen): admoniziun · scussiun · cumond da pajament · opposiziun · uffizi da scussiun ·
  // attestat da deficit · pegnerament · minimum existenzial · surannaziun · vacanzas da scussiun.
  // Wo rm.js keinen Begriff hat, steht der deutsche in Klammern dahinter.
  {
    pfad: 'schulden',
    titel: 'Debits, admoniziun, scussiun: tge che munta mintga stgalim',
    beschreibung:
      'Tge ch’in’admoniziun munta, tge ch’in cumond da pajament è, tge termin che quinta, tge che resta tar in pegnerament e nua ch’i dat agid. In’orientaziun senza imports.',
    brotkrume: 'Debits e scussiun',
    vorspann:
      'En Svizra na maina in quint avert betg dad oz a damaun ad ina scussiun. I dat stgalims: per il solit l’emprim il quint ed in’admoniziun, pir suenter forsa ina scussiun tar l’uffizi da scussiun. Sin mintga stgalim datti vias, e las bleras restan avertas, sch’ins reagescha. Quai è reglà en il dretg d’obligaziuns (CO) ed en la lescha federala davart la scussiun e davart il concurs (LP); omaduas valan en tut la Svizra.',
    quellenHinweis:
      'Maloja Plana n’ha nagina colliaziun cun quests posts. La colliaziun na munta nagina collavuraziun e nagina approvaziun. Betg tut èn autoritads: K-Tipp e SRF èn medias, Schuldenberatung Schweiz è ina associaziun da posts spezialisads. Lur valitaziuns n’èn naginas infurmaziuns uffizialas.',
    abschnitte: [
      {
        titel: 'L’admoniziun: ina regurdientscha, anc nagina scussiun',
        absaetze: [
          'In’admoniziun è ina regurdientscha e metta en retard, ma ella n’è anc nagina scussiun. Ina scussiun cumenza pir cun il cumond da pajament da l’uffizi da scussiun (art. 38 al. 2 LP).',
          'Sch’in quint è scadì, As metta l’admoniziun en retard; sch’i era cunvegnì in di da pajament fix, essas Vus gia en retard suenter quel di (art. 102 CO). A partir da lura dastga la partida che scuda pretender tschains da retard (art. 104 CO). Il termin da pajament sin l’admoniziun fixescha la partida che scuda, betg la lescha. Tgi che s’annunzia entaifer quest termin, tegna avertas las bleras vias.',
          'Controllai l’import, il numer dal quint e la prestaziun. Sche Vus avais gia pajà, tramettai la cumprova; sch’insatge è fallà, contestai la pretensiun en scrit. In’admoniziun n’è dal reminent betg prescritta avant ina scussiun: la dumonda da scussiun basegna mo las indicaziuns legalas (art. 67 LP). La cassa da malsauns sto dentant l’emprim admonir (art. 64a al. 1 e 2 LAMal).',
        ],
      },
      {
        titel: 'Tge che dastga vegnir tiers e tge betg',
        absaetze: [
          'Permess è il tschains da retard, ma nagin tschains da retard sin tschains da retard (art. 104 e 105 al. 3 CO). Ina taxa d’admoniziun na prevesa il dretg d’obligaziuns betg; debitada è ella per regla mo, sch’ella è vegnida cunvegnida ordavant.',
          'Tenor K-Tipp e SRF Kassensturz èn taxas d’admoniziun e d’incasso per regla mo debitadas, sch’ellas èn vegnidas cunvegnidas ordavant. In ulteriur donn stuess la partida che scuda cumprovar (art. 106 CO); en cas da dispita decida ina dretgira. Sch’i s’annunzia in biro d’incasso, vala la paina da dumandar il plainpudair u la cessiun. Ils custs da sia represchentanza davant l’uffizi da scussiun na dastgan betg vegnir adossads a Vus (art. 27 al. 2 LP).',
          'Pretensiuns privatas surannan per il solit suenter diesch onns, fits sco era quints d’artisans e da medis suenter tschintg (art. 127 e 128 CO). La surannaziun stuais Vus far valair sez (art. 142 CO). In pajament parzial, ina renconuschientscha u ina scussiun la laschan cumenzar da nov (art. 135 CO); suenter ina renconuschientscha da debit en scrit importa il nov termin adina diesch onns (art. 137 al. 2 CO). Taglias e restanzas tar la cassa da malsauns suondan atgnas reglas.',
        ],
      },
      {
        titel: 'Fit, cassa da malsauns, taglias, multas: qua valan reglas fixas',
        absaetze: [
          'Tar il fit, la cassa da malsauns, las taglias e las multas fixescha la lescha atgns termins ed atgnas consequenzas. Quests quints vala perquai la paina da guardar l’emprim.',
          'Fit: sch’il fit è en retard, po la locatura fixar en scrit in termin da pajament e smanatschar la disditga; tar abitaziuns e localitads da fatschenta importa il termin almain trenta dis (art. 257d CO). Cassa da malsauns: suenter l’admoniziun e la dumonda da pajament cun termin supplementar sto la cassa far ina scussiun. Uschè ditg che restanzas èn avertas, na pudais Vus per regla betg midar la cassa (art. 64a LAMal).',
          'Taglias: tar la taglia federala directa po l’autoritad d’incassament (Bezugsbehörde) conceder dapli temp u ratas en cas d’ina grevezza considerabla. Ina dumonda da remissiun (Erlassgesuch) vegn tractada mo, sch’ella vegn inoltrada avant la consegna d’in cumond da pajament (art. 166 e 167 LIFD). Per las taglias chantunalas e communalas vala il dretg chantunal. Multas: l’autoritad po ordinar ratas e conceder sin dumonda dapli temp; sin dumonda è era lavur d’utilitad publica pussaivla. Sch’ina multa na vegn betg pajada per atgna culpa, la remplazza ina paina da detenziun substitutiva (art. 35, 79a e 106 CP). Per multas disciplinaras valan atgnas reglas.',
        ],
      },
      {
        titel: 'Il cumond da pajament: diesch dis per l’opposiziun',
        absaetze: [
          'In cumond da pajament n’è anc nagina sentenzia e nagina inscripziun en il register penal. Senza opposiziun entaifer diesch dis po la partida che scuda dentant il pli baud ventg dis suenter la consegna pretender la cuntinuaziun, per il solit il pegnerament (art. 74 e 88 LP). Sche Vus essas malsegir, dumandai entaifer ils diesch dis ina cussegliaziun da debits.',
          'L’opposiziun fais Vus tar l’uffizi da scussiun, a bucca u en scrit, entaifer diesch dis a partir da la consegna (art. 74 al. 1 LP). Ella na basegna nagina motivaziun (art. 75 al. 1). Ella va era immediatamain tar la persuna che surdat il cumond da pajament. Sche Vus contestais mo ina part, numnai l’import contestà (art. 74 al. 2). Las vacanzas da scussiun na ferman betg il termin; sche sia fin croda en ellas, sa prolungescha el fin il terz di suenter, senza quintar ils sondas, las dumengias ed ils dis da festa (art. 56 e 63). Per debits da cambi (Wechselschulden) valan atgnas reglas pli curtas. Pli baud n’è mai fallà.',
          'Suenter in’opposiziun sto la partida che scuda sa drizzar ad ina dretgira u, tar autoritads e tar la cassa da malsauns, far ina decisiun per cuntinuar (art. 79 fin 82). Sche la pretensiun è la finala gista, purtais Vus ils custs da scussiun ed ultra da quai eventualmain custs da process (art. 68, art. 106 CPC).',
        ],
      },
      {
        titel: 'En il register: tgi che vesa la scussiun e quant ditg',
        absaetze: [
          'Ina scussiun stat en il register da scussiun, betg en il register penal. Consultar al po mo tgi che renda credibel in interess, per exempel avant la conclusiun d’in contract da locaziun (art. 8a al. 1 e 2 LP).',
          'Terzas persunas vesan ina scussiun fin tschintg onns suenter la fin da la procedura (art. 8a al. 4). Ella na vegn betg mussada, sch’ella è nulla u è vegnida annullada, sche Vus avais gudagnà ina plant da restituziun (Rückforderungsklage) u sche la partida che scuda l’ha retratga (art. 8a al. 3 lit. a fin c). Tgi che paja po dumandar ch’ella vegnia retratga; sch’ella la retira, decida la partida che scuda.',
          'Sche Vus avais fatg opposiziun, pudais Vus pretender il pli baud trais mais suenter la consegna che terzas persunas na vesian betg pli la scussiun. L’uffizi fixescha lura a la partida che scuda ventg dis per cumprovar ch’ella haja introducì ina procedura per eliminar l’opposiziun; sch’ella porta la cumprova, resta la scussiun visibla, ed ella daventa puspè visibla, sche la cumprova vegn pli tard u sche la scussiun va vinavant (art. 8a al. 3 lit. d). Il parlament ha decidì in’infurmaziun da scussiun per tut la Svizra; ella n’è anc betg en vigur.',
        ],
      },
      {
        titel: 'Pegnerament e minimum existenzial: tge che As resta',
        absaetze: [
          'Tar in pegnerament dal salari resta quai che Vus e Vossa famiglia duvrais absolutamain: il minimum existenzial tenor il dretg da scussiun (art. 93 al. 1 LP). Spargns pon dentant vegnir pegnerads.',
          'Betg pegnerabels èn tranter auter objects indispensabels per il diever persunal, sustegns da l’agid social, rentas da l’AVS e da l’AI sco era prestaziuns cumplementaras (art. 92 LP). Il minimum existenzial fixescha l’uffizi da scussiun; el n’è betg la medema cifra sco il basegn fundamental da l’agid social.',
          'Il salari vegn pegnerà il pli ditg in onn (art. 93 al. 2). Sin Vossa dumonda lascha l’uffizi durant il pegnerament ultra da quai transferir dal salari l’import per las premias currentas e las participaziuns als custs da l’assicuranza da basa e paja directamain la cassa da malsauns, uschenavant ch’ellas fan part dal minimum existenzial (art. 93 al. 4).',
        ],
      },
      {
        titel: 'L’attestat da deficit, e co ch’i va vinavant',
        absaetze: [
          'Sche quai ch’è pegnerà na tanscha betg, survegn la partida che scuda in attestat da deficit. La pretensiun che resulta da quel surannescha ventg onns suenter l’emissiun, tschains n’èn betg debitads sin quella (art. 149 al. 4 e 149a al. 1 LP). Er in concurs privat na stizza betg ils debits (art. 265 al. 2). Laschai As cussegliar d’ina cussegliaziun da debits avant mintga pass.',
          'Sch’i n’era insumma nagut pegnerabel, vala il document da pegnerament (Pfändungsurkunde) sez sco attestat da deficit; sch’i na tanscheva mo betg, vala el sco attestat provisoric (art. 115). Sche la pretensiun vegn pajada tar l’uffizi da scussiun che ha emess l’attestat da deficit, vegn l’inscripziun stizzada (art. 149a al. 2 e 3).',
          'Ultra da la cussegliaziun datti duas vias cun la dretgira: la reglaziun privata dals debits en enclegientscha (einvernehmliche private Schuldenbereinigung) tar la dretgira da concordat (Nachlassgericht) (art. 333) e la decleraziun d’insolvenza, il concurs privat (Privatkonkurs). La dretgira al avra mo, sch’i na dat nagina perspectiva d’ina reglaziun dals debits, e la dretgira po pretender in’anticipaziun dals custs (Kostenvorschuss) (art. 191, 194 al. 1 e 169). In concurs privat na stizza betg ils debits: sin basa dals attestats da deficit po puspè vegnir fatga ina scussiun, uschespert che nova facultad è avant maun (art. 265 al. 2). Il parlament ha decidì ina procedura da sanaziun (Sanierungsverfahren) per persunas privatas; ella n’è anc betg en vigur.',
        ],
      },
      {
        titel: 'Sch’insatgi As stat debit daners',
        absaetze: [
          'Sch’insatgi As stat debit daners, metta in’admoniziun la persuna en retard, premess che la pretensiun saja scadida (art. 102 al. 1 CO). Cumenzai en moda amiaivla, fixai in termin cler e tramettai l’admoniziun uschia che Vus pudais cumprovar la spediziun.',
          'Ina scussiun pretendais Vus cun la dumonda da scussiun tar l’uffizi da scussiun al domicil da la persuna che ha il debit, en scrit u a bucca (art. 46 al. 1 e 67 LP). Ils custs pajais Vus ordavant; sche la pretensiun è gista, als porta la finala la persuna che ha il debit (art. 68 al. 1). L’uffizi cumpetent chattais Vus sur il Betreibungsschalter da l’Uffizi federal da giustia.',
          'Sche l’autra vart fa opposiziun, dovri per la cuntinuaziun l’eliminaziun da l’opposiziun tras la dretgira (Rechtsöffnung) u ina plant (art. 79 fin 82). Ina scussiun chargia era l’autra persuna; savens vala la paina d’in discurs ordavant.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Stat ina scussiun en il register penal?',
        antwort:
          'Na. Ella stat en il register da scussiun. Terzas persunas la vesan mo, sch’ellas rendan credibel in interess, ed il pli ditg fin tschintg onns suenter la fin da la procedura; dretgiras ed autoritads administrativas pon er suenter anc pretender extracts (art. 8a LP).',
      },
      {
        frage: 'Stoss jau pajar taxas d’admoniziun?',
        antwort:
          'Il dretg d’obligaziuns na prevesa nagina taxa d’admoniziun. Tenor K-Tipp e SRF Kassensturz èn taxas per regla mo debitadas, sch’ellas èn vegnidas cunvegnidas ordavant. In ulteriur donn stuess la partida che scuda cumprovar (art. 106 CO). En cas da dispita decida ina dretgira.',
      },
      {
        frage: 'Jau hai mancà ils diesch dis. Tge è anc pussaivel?',
        antwort:
          'La partida che scuda po ussa pretender la cuntinuaziun; perquai vala la paina da dumandar svelt. In restabiliment dal termin (Wiederherstellung) datti mo tar in impediment senza atgna culpa, cun ina dumonda motivada a l’autoritad da surveglianza u a la dretgira, entaifer il medem termin a partir da la fin da l’impediment (art. 33 al. 4 LP). I restan autras vias: l’annullaziun u la suspensiun tras la dretgira, sche Vus cumprovais cun documents ch’il debit, inclusiv tschains e custs, è pajà u ch’i è vegnida concedida ina prolungaziun dal termin da pajament (Stundung) (art. 85), la plant da constataziun (Feststellungsklage) (art. 85a) e la restituziun d’in import pajà ch’ins na deva betg (Nichtschuld) entaifer in onn (art. 86). Dumandai svelt tar ina cussegliaziun da debits.',
      },
      {
        frage: 'Po l’entir salari vegnir pegnerà?',
        antwort:
          'Na. Pegnerà vegn mo quai che stat sur il minimum existenzial che l’uffizi da scussiun fixescha, e mintga pegnerament dal salari dura il pli ditg in onn (art. 93 al. 1 e 2 LP). Ina nova scussiun po purtar in nov pegnerament.',
      },
      {
        frage: 'Po insatgi far ina scussiun cunter mai, er sche jau na stun debit nagut?',
        antwort:
          'Gea, quai è pussaivel: pretender ina scussiun po mintga persuna. La persuna che scuda sto inditgar a l’uffizi da scussiun il document da la pretensiun u il motiv da la pretensiun (art. 67 al. 1 cifra 4 LP). Sche la pretensiun exista, decida pir ina dretgira u, tar autoritads e tar la cassa da malsauns, ina decisiun, sche Vus faschais opposiziun (art. 79 fin 84). Perquai è l’opposiziun entaifer diesch dis impurtanta. Suenter pudais Vus sut tschertas circumstanzas pretender che terzas persunas na vesian betg pli la scussiun (art. 8a al. 3 lit. d). Cunter decisiuns da l’uffizi da scussiun datti il recurs a l’autoritad da surveglianza entaifer diesch dis (art. 17 al. 2). Ina scussiun nulla constatescha l’autoritad da surveglianza er senza recurs (art. 22 al. 1).',
      },
      {
        frage: 'Nua chat jau ina cussegliaziun da debits, e quant custa ella?',
        antwort:
          'Posts spezialisads en Vossa regiun numna Schuldenberatung Schweiz, l’associaziun dals posts spezialisads. Quant ch’ina cussegliaziun custa, di il post. Il parlament ha decidì che ils chantuns duain procurar en l’avegnir che persunas insolventas possian sa laschar cussegliar gratuitamain, sch’i sa tracta d’ina procedura da sanaziun u da reglaziun dals debits; questa regla en il nov art. 25 LP n’è anc betg en vigur.',
      },
    ],
    quellen: ['fedlexSchkg', 'fedlexOr', 'betreibungsschalter', 'schuldenFachstellen', 'ktippMahngebuehren', 'srfInkasso'],
  },

  // ─── Uffants e daners (07.12.2026) ────────────────────────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. Abkürzungen nach dem Französischen: CO = OR · CCS = ZGB ·
  // LAPG = EOG · OAPG = EOV · LAFam = FamZG · LPGA = ATSG · LAMal = KVG · LIFD = DBG · OAdo = AdoV.
  // Die Mindestbeträge FamZG Art. 5 stehen nur im deutschen Original (benannte Ausnahme dort);
  // hier sinngemäss ohne Beträge. Kantonsatlas bleibt als Eigenname (Seite nur auf Deutsch).
  {
    pfad: 'familie',
    titel: 'Uffants e daners: tge che famiglias tutga',
    beschreibung:
      'Tge allocaziuns ed indemnisaziuns ch’i dat per in uffant, tgi che las dumonda e tge che vala, sch’il mantegniment na vegn betg pajà.',
    brotkrume: 'Uffants e daners',
    vorspann:
      'In uffant porta cun sai dretgs che na vegnan betg da sasezza. Tschertas chaussas regla la Confederaziun per tuts medem, per exempel la cumpensaziun da gudogn suenter la naschientscha. Autras fixeschan ils chantuns, per exempel quant autas che las allocaziuns per famiglia èn e sch’els anticipeschan las contribuziuns da mantegniment. Questa pagina ordinescha tge ch’i dat e tgi che sto l’iniziar.',
    abschnitte: [
      {
        titel: 'Suenter la naschientscha: congedi e cumpensaziun da gudogn',
        absaetze: [
          'Suenter la naschientscha han mammas dretg sin 14 emnas congedi da maternitad (art. 329f CO) e retschaivan durant 98 dis in pajament per di da la cumpensaziun da gudogn (EO). El munta 80 pertschient da l’entrada media avant la naschientscha, fin ad in import maximal (art. 16c, 16e e 16f LAPG). Premissa è che la mamma era assicurada obligatoricamain en l’AVS durant ils nov mais avant la naschientscha, da quels almain tschintg mais cun activitad da gudogn, e ch’ella è a la naschientscha emploiada u independenta u lavura cunter paja en daners bluts en l’interpresa da la consorta u dal consort (art. 16b LAPG). Era ina mamma ch’è dischoccupada a la naschientscha po avair dretg (art. 29 OAPG).',
          'L’auter genitur ha dretg sin duas emnas congedi ed il pli 14 pajaments per di, da retrair entaifer sis mais suenter la naschientscha (art. 329g CO; art. 16i, 16j e 16k LAPG). Quai vala per il bab, era sch’el renconuscha l’uffant pir entaifer sis mais suenter la naschientscha, e per la consorta da la mamma, sch’ella è a la naschientscha genitur tenor la lescha; quai è ella, sche l’uffant è vegnì concepì cun ina donaziun da sperma tenor la lescha davart la medischina da reproducziun (art. 255a CCS).',
          'Durant la gravidanza e durant las 16 emnas suenter la naschientscha na dastga il patrun betg disdir, ma pir suenter la fin dal temp d’emprova (art. 336c CO). La dumonda per la cumpensaziun da gudogn faschais Vus tar la cassa da cumpensaziun, per regla sur il patrun.',
        ],
      },
      {
        titel: 'Allocaziuns per famiglia: per uffant, sur il patrun',
        absaetze: [
          'Per mintga uffant datti in’allocaziun per uffants, dal mais da la naschientscha fin a la fin dal mais, en il qual l’uffant cumplenescha 16 onns. Suenter suonda l’allocaziun da furmaziun, uschè ditg che l’uffant è en furmaziun, il pli ditg fin a la fin dal mais, en il qual el cumplenescha 25 onns (art. 3 LAFam). La Confederaziun prescriva in import minimal per l’allocaziun per uffants e per l’allocaziun da furmaziun; ils chantuns dastgan pajar dapli e prevair ultra da quai allocaziuns da naschientscha e d’adopziun (art. 3 e 5 LAFam). Tge che Voss chantun paja, mussa il Kantonsatlas.',
          'Dretg han emploiadas ed emploiads sco er persunas independentas; tar emploiadas ed emploiads paja per regla il patrun l’allocaziun cun la paja (art. 13 e 15 LAFam). Tgi che gudogna mo pauc, per exempel cun in pitschen pensum parzial, vala qua sco persuna senza activitad da gudogn (art. 13 al. 3 e art. 19 LAFam). Era persunas senza activitad da gudogn han dretg, sche lur entrada taxabla na surpassa betg ina limita e sch’ellas na retschaivan naginas prestaziuns cumplementaras (art. 19 LAFam).',
          'Per il medem uffant datti mo in’allocaziun da la medema sort. Sch’omadus geniturs han dretg, fixescha la lescha tgi che la survegn, l’emprim la persuna cun activitad da gudogn (art. 6 e 7 LAFam). Allocaziuns tralaschadas sa laschan pretender suenter fin tschintg onns enavos (art. 24 LPGA).',
        ],
      },
      {
        titel: 'Assicurar l’uffant, deducir la tgira',
        absaetze: [
          'Annunziai l’uffant entaifer trais mais suenter la naschientscha tar ina cassa da malsauns; lura vala la cuvrida a partir da la naschientscha. Tgi che annunzia pli tard, è assicurà pir a partir da l’annunzia, e tar in retard senza motiv perstgisabel debiteschan ils geniturs in supplement da premia (art. 3 e 5 LAMal).',
          'Per uffants reduceschan ils chantuns las premias tar entradas bassas e mesaunas en moda spezialmain ferma; dapli sin la pagina Reducziun individuala da premi.',
          'Tar las taglias datti ina deducziun per mintga uffant (art. 35 LIFD). Ultra da quai sa laschan deducir ils custs, sche terzas persunas tgiran in uffant sut 14 onns, per exempel ina canorta u ina famiglia da di, e sche la tgira è necessaria pervia da lavur, furmaziun u incapacitad da gudogn; l’uffant sto viver en la medema chasada (art. 33 al. 3 LIFD). Ils chantuns han atgnas deducziuns; quant auta che la deducziun per la tgira è, mussa il Kantonsatlas.',
        ],
      },
      {
        titel: 'Adoptar in uffant',
        absaetze: [
          'Tgi che prenda si in uffant sut quatter onns per l’adopziun ed ha in’activitad da gudogn, ha dretg sin duas emnas congedi d’adopziun ed il pli 14 pajaments per di da la EO, a 80 pertschient da l’entrada sco suenter ina naschientscha. Las cundiziuns davart l’assicuranza e l’activitad da gudogn èn las medemas; retratg vegn entaifer in onn a partir da la recepziun. Sch’in pèr adoptescha communablamain, datti il dretg mo ina giada; omadus al pon divider, ma betg retrair al medem temp (art. 329j CO; art. 16t, 16u, 16v e 16w LAPG). Per l’adopziun da l’uffant da la partenaria u dal partenari na datti nagina indemnisaziun (art. 16t al. 5 LAPG).',
          'Adoptar communablamain pon pèrs maridads che mainan dapi almain trais onns ina chasada cuminaivla e che han omadus almain 28 onns; adoptar sulet po tgi ch’ha almain 28 onns (art. 264a e 264b CCS). Pèrs betg maridads pon adoptar mo l’uffant da la partenaria u dal partenari (art. 264c CCS).',
          'Avant ch’in uffant vegn prendì si per l’adopziun, dovri ina permissiun da l’autoritad chantunala, ed avant l’adopziun stuais Vus avair procurà almain in onn per l’uffant (art. 4 OAdo; art. 264 CCS). Emprim post da contact è l’autoritad centrala per l’adopziun da Voss chantun.',
        ],
      },
      {
        titel: 'Mantegniment, sch’ils geniturs vivan separads',
        absaetze: [
          'Omadus geniturs procuran tenor lur forzas per il mantegniment da l’uffant, cun daners, ma era cun tgira ed assistenza (art. 276 CCS). Quant ch’in genitur paja, sa drizza tenor ils basegns da l’uffant e tenor quai ch’ils geniturs pon prestar (art. 285 CCS). Il mantegniment tutga a l’uffant (art. 289 CCS).',
          'Liant daventa el cun in contract da mantegniment che l’autoritad per la protecziun d’uffants approvescha, u tras la dretgira, per exempel en la protecziun da la lètg (art. 176 e 287 CCS).',
          'Sch’il mantegniment na vegn betg pajà, gida in post spezialisà dal chantun sin dumonda e gratuitamain d’al incassar (art. 290 CCS). Sche e quant ch’il chantun anticipescha, regla mintga chantun sez (art. 293 CCS); quant aut che l’anticipaziun è il pli, mussa il Kantonsatlas. Tar las taglias paja taglia sin las contribuziuns da mantegniment il genitur che las retschaiva per in uffant minorenn sut sia autoritad parentala; tgi che las paja, las deducescha (art. 23 lit. f e art. 33 al. 1 lit. c LIFD).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Nus n’essan betg maridads. Survegn il bab tuttina las duas emnas?',
        antwort:
          'Gea, sch’el renconuscha l’uffant a la naschientscha u entaifer sis mais suenter ed ademplescha las ulteriuras cundiziuns (art. 16i LAPG; art. 260 CCS). Ils sis mais per retrair curran dentant a partir da la naschientscha, betg a partir da la renconuschientscha: tgi che renconuscha tard, ha main temp (art. 16j LAPG).',
      },
      {
        frage: 'Tgi survegn l’allocaziun per uffants, sch’omadus geniturs lavuran?',
        antwort:
          'Mo ina persuna; la successiun stat en la lescha (art. 6 e 7 LAFam). Sch’ils geniturs lavuran en differents chantuns e sch’il chantun da la segunda persuna prescriva in import minimal pli aut, survegn ella la differenza (art. 7 al. 2 LAFam).',
      },
      {
        frage: 'Finescha l’indemnisaziun da maternitad, sche jau cumenz pli baud puspè a lavurar?',
        antwort:
          'Gea. Sche la mamma reprenda l’activitad da gudogn avant la fin dals 98 dis, finescha il dretg (art. 16d LAPG).',
      },
      {
        frage: 'Tge vala, sch’il nov naschì resta ditg en l’ospital?',
        antwort:
          'Sche l’uffant resta directamain suenter la naschientscha almain duas emnas senza interrupziun en l’ospital, sa prolunghescha l’indemnisaziun per la durada da la dimora en l’ospital, il pli per 56 dis. La mamma sto cumprovar ch’ella aveva gia decidì a la naschientscha da puspè lavurar suenter (art. 16c al. 3 LAPG).',
      },
      {
        frage: 'Survegnin nus allocaziuns per famiglia, sche nagin da nus lavura?',
        antwort:
          'Sut tschertas circumstanzas gea: sche l’entrada taxabla na surpassa betg ina limita e sche Vus na retschavais naginas prestaziuns cumplementaras. Cumpetenta è la cassa da cumpensaziun dal chantun da domicil (art. 19 LAFam).',
      },
    ],
    quellen: ['merkblattMutterschaft', 'merkblattAndererElternteil', 'merkblattAdoption', 'merkblattFamilienzulagen'],
  },

  // ─── Fittanza (27.12.2026) ────────────────────────────────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. Wortschatz aus `src/i18n/rm.js`: fittanza · tschains da
  // fittanza · disditga · locatura · custs accessorics · autoritad da conciliaziun · contribuziuns a la fittanza.
  // OR, VMWG, ZPO und BGE bleiben als deutsche Abkürzungen stehen (kein Vorbild in dieser Datei, so findet
  // man sie auf Fedlex); ELG = LPC wie auf der PC-Seite. Der deutsche Fachbegriff steht bei der ersten
  // Nennung in Klammern, wo die rm-Bezeichnung nicht belegt ist.
  // TODO(rm): provisorisch — Gegenlese (Fittanza, 27.12.2026)
  {
    pfad: 'mieten',
    titel: 'Fittanza: disditga, augment dal tschains e contribuziuns a la fittanza',
    beschreibung:
      'Tge che vala tar ina disditga u tar in augment dal tschains da fittanza, pertge ch’il termin da 30 dis quinta e nua ch’i dat agid per la fittanza. In inquadrament senza imports.',
    brotkrume: 'Fittanza',
    vorspann:
      'Il dretg da fittanza stat en il Dretg d’obligaziuns (art. 253–273c OR). El è dretg federal e vala en tut la Svizra; ils formulars e singuls andaments fixescha il chantun. El protegia locatarias e locataris da tschains da fittanza abusivs e da disditgas abusivas. Tgi che vul laschar examinar ina disditga u in augment, sa drizza a l’autoritad da conciliaziun (Schlichtungsbehörde), e quai per regla entaifer 30 dis. Las contribuziuns a la fittanza percunter èn chaussa dals chantuns e da las vischnancas ed existan mo en singuls lieus.',
    kurzhinweis:
      'Orientaziun, betg cussegliaziun giuridica u finanziala — decisiv è il post cumpetent. Questa pagina na numna nagins imports. Ils termins en il dretg da fittanza èn rigurus: en cas da dubi dumandai l’autoritad da conciliaziun avant la scadenza dal termin.',
    vorbehalt:
      'Questa pagina è in <strong>agid d’orientaziun sin basa d’infurmaziuns publicas — betg ina cussegliaziun giuridica u finanziala</strong>; Maloja Plana n’examinescha nagin cas singul. Ella na numna intenziunadamain nagins imports e nagin tschains da referenza: quels midan regularmain. Termins numna ella là, nua che la lescha als fixescha. Quests termins èn rigurus, in termin manchentà na sa lascha per regla betg recuperar. En cas da dubi dumandai l’autoritad da conciliaziun avant la scadenza dal termin; ella cusseglia en chaussas da fittanza. Decisivs èn la lescha, l’autoritad da conciliaziun e la dretgira, tar las contribuziuns a la fittanza l’infurmaziun dal post cumpetent dal chantun u da la vischnanca.',
    schichten: true,
    abschnitte: [
      {
        id: 'frist',
        bild: `<ol class="zeit kern" role="list" aria-label="La via suenter ina brev da la locatura">
          <li><span class="jahr">Brev</span><span class="was">La disditga u l’augment arriva, savens sco brev recumandada</span></li>
          <li><span class="jahr">30 dis</span><span class="was">Temp per contestar tar l’autoritad da conciliaziun</span></li>
          <li><span class="jahr">Tractativa</span><span class="was">Cunvegna, proposta da l’autoritad u via a la dretgira</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: [{ ansicht: 'wohnunggekuendigt', text: 'Calcular il termin: abitaziun disditga' }, { ansicht: 'mietesteigt', text: 'Calcular il termin: il tschains s’augmenta' }],
        titel: 'In termin quinta: per regla 30 dis a partir da la retschavida',
        absaetze: [
          'Tgi che vul contestar ina disditga u in augment dal tschains da fittanza, inoltrescha la dumonda per regla entaifer 30 dis suenter la retschavida tar l’autoritad da conciliaziun. Vus na stuais per quai anc betg savair, sche Vus avais raschun: observar il termin basta per l’entschatta. In termin manchentà na sa lascha per regla betg recuperar.',
          'Tar ina disditga vala il termin per la contestaziun e per la dumonda da prolungaziun (Erstreckung), pia da dapli temp per bandunar l’abitaziun (art. 273 al. 1 ed al. 2 lit. a OR). Tar in contract limità pretenda ins la prolungaziun il pli tard 60 dis avant la scadenza da la durada dal contract (art. 273 al. 2 lit. b OR).',
          'Tar in augment valan ils 30 dis per la contestaziun, medemamain sche la locatura introducescha novs custs accessorics u reducescha u stritga prestaziuns d’enfin ussa (art. 270b OR).',
          'Cura ch’ina brev vala sco retschavida, n’è betg adina il medem di. Ina disditga per brev recumandada vala tenor il Tribunal federal per regla sco retschavida il di suenter l’avis da retratga (Abholungseinladung), era durant las vacanzas (BGE 143 III 15). Tar in augment po il termin tar ina brev recumandada finir intgins dis pli tard (BGE 137 III 208, 140 III 244). Prudent èsi da quintar a partir dal di, il qual la brev u l’avis da retratga era en la chascha da brevs.',
        ],
      },
      {
        id: 'form',
        bild: `<div class="kern">
          <p class="unter" id="form-chips">Tge che la locatura sto observar:</p>
          <ul class="chips" role="list" aria-labelledby="form-chips">
            <li>en scrit</li><li>formular dal chantun, auter che tar la fittanza graduada</li><li>tar l’abitaziun da la famiglia: ad omadus separadamain</li><li>tar l’augment: cun motivaziun</li>
          </ul>
        </div>`,
        kurzAbsatz: 2,
        titel: 'La furma è rigurusa — il termin vala tuttina',
        absaetze: [
          'Ina disditga tras la locatura sto vegnir en scrit e cun in formular approvà dal chantun. Sche l’abitaziun è l’abitaziun da la famiglia, sto ella vegnir consegnada separadamain ad omadus conjugals u ad omadus partenaris registrads. Sche in da quests elements manca, è la disditga nulla (art. 266l, 266n, 266o OR).',
          'In augment sto vegnir sin il formular e cun motivaziun. Nulla è el, sch’il formular u la motivaziun manca u sche la locatura smanatscha en il medem mument cun la disditga u dat la disditga (art. 269d al. 2 OR). El sto vegnir communitgà almain diesch dis avant il cumenzament dal termin da disditga (art. 269d al. 1 OR); sch’el arriva memia tard, vala el pir per il proxim termin (BGE 107 II 189). Tar ina fittanza graduada (Staffelmiete) basta la furma en scrit (art. 269d al. 5 OR).',
          'Sche ina disditga u in augment è nulla, sclerescha l’autoritad da conciliaziun. Ils 30 dis valan tuttina: tgi che sa fida d’in sbagl da furma e n’interprenda nagut, ristga da manchentar il termin.',
          'Tgi che tegna in augment per fallà, po al contestar. Simplamain pajar damain po manar ad in retard, e tgi ch’è en retard cun tschains da fittanza u custs accessorics, po vegnir admonì e survegnir la disditga (art. 257d OR).',
        ],
      },
      {
        id: 'kuendigung',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Errur: </span>Ina disditga senza motivaziun na vala betg.</span><span class="richtig"><span class="sr-only">Correct: </span>Motivar sto la locatura sin dumonda. Contestabla è ina disditga che cuntrafa a la buna fai.</span></li>
          <li><span class="falsch"><span class="sr-only">Errur: </span>Suenter ina disditga ston ins bandunar immediat l’abitaziun.</span><span class="richtig"><span class="sr-only">Correct: </span>I vala il termin da la disditga, ed ina prolungaziun po dar dapli temp.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        app: { ansicht: 'wohnunggekuendigt', text: 'A l’andament «Abitaziun disditga»' },
        titel: 'Cura ch’ina disditga è contestabla — e dapli temp per bandunar l’abitaziun',
        absaetze: [
          'Ina disditga è contestabla, sch’ella cuntrafa a la buna fai (Treu und Glauben); sin dumonda sto ella vegnir motivada (art. 271 OR). La lescha numna exempels, per exempel ina disditga, perquai che Vus faschais valair tenor la buna fai pretensiuns che resultan da la relaziun da fittanza, u durant ina procedura da conciliaziun u ina procedura giudiziala davart la relaziun da fittanza (art. 271a OR).',
          'Fin trais onns suenter ina tala procedura è ina disditga medemamain contestabla, sche la vart da la locatura ha perdì per ina part considerabla, ha retratg u limità considerablamain sia pretensiun, ha renunzià a la dretgira u è sa cunvegnida cun Vus. Questas bloccadas na valan tranter auter betg en cas d’agen basegn urgent u da retard da pajament (art. 271a al. 3 OR).',
          'Sche la disditga munta per Vus u per Vossa famiglia ina direzza che na sa lascha betg giustifitgar tras ils interess da la locatura, pudais Vus pretender ina prolungaziun, pia dapli temp fin a la partenza or da l’abitaziun (art. 272, 272b OR). Exclusa è ella tranter auter suenter ina disditga pervia da retard da pajament, da violaziun greva da las obligaziuns u da concurs da la locataria u dal locatari (art. 272a OR).',
        ],
      },
      {
        id: 'erhoehung',
        bild: `<ol class="zeit kern" role="list" aria-label="Tschains da referenza e fittanza">
          <li><span class="jahr">Il tschains crescha</span><span class="was">in augment po esser motivà, cun limita superiura</span></li>
          <li><span class="jahr">Il tschains sa sbassa</span><span class="was">Vus pudais pretender ina reducziun, en scrit</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: { ansicht: 'mietesteigt', text: 'A l’andament «Il tschains s’augmenta»' },
        titel: 'Cura ch’in augment da la fittanza è abusiv — e cura ch’ins po pretender ina reducziun',
        absaetze: [
          'Abusiv è in tschains da fittanza che porta a la locatura in retgav exagerà u che sa basa sin in pretsch da cumpra evidentamain exagerà (art. 269 OR). Betg abusiv è el per regla, sch’el sa chatta per exempel en il rom da las fittanzas usitadas en il lieu u en il quartier, è motivà tras custs creschids u prestaziuns supplementaras u cumpensescha mo la chareschia (art. 269a OR).',
          'Dus motivs frequents han limitas superiuras: la midada dal tschains da referenza (Referenzzinssatz) e la chareschia (art. 13, 16 VMWG). Il tschains da referenza actual communitgescha la Confederaziun mintga quartal (art. 12a VMWG); el stat tar l’Uffizi federal d’abitaziuns. Nus na al numnain betg qua, perquai ch’el sa mida.',
          'Sch’ils custs sa sbassan considerablamain, per exempel perquai ch’il tschains da referenza sa sbassa, pudais Vus pretender ina reducziun per il proxim termin da disditga. La dumonda va l’emprim en scrit a la locatura; ella ha 30 dis per ina resposta. Sch’ella refusa, sch’ella reducescha mo per part u sch’ella na respunda betg, pudais Vus As drizzar entaifer 30 dis a l’autoritad da conciliaziun (art. 270a OR).',
          'Tar ina fittanza graduada stat en il contract, per tge import che la fittanza crescha e cura; contestar sa lascha lura mo il tschains da fittanza tar l’entrada en l’abitaziun. Tar ina fittanza indexada (Indexmiete) suonda la fittanza l’index naziunal dals pretschs da consum (art. 269b, 269c, 270c, 270d OR). Era il tschains da fittanza tar l’entrada en l’abitaziun pon ins contestar entaifer 30 dis suenter la surpigliada, ma mo en dus cas: en cas d’ina situaziun d’urgenza persunala u famigliara u da mancanza d’abitaziuns en il lieu, u sch’el è creschì considerablamain en cumparegliaziun cun la fittanza precedenta (art. 270 al. 1 OR).',
          'Custs accessorics debitais Vus mo, sch’els èn fixads spezialmain en il contract; quintadas vegnan las expensas effectivas, e Vus dastgais prender invista dals mussaments (art. 257a, 257b OR). Tar pajaments a quint datti almain ina giada l’onn in rendaquint (art. 4 VMWG). Tgi che contesta in rendaquint, fa quai il meglier en scrit e paja ils imports betg contestads.',
          'Betg per mintga abitaziun valan las reglas davart l’autezza da la fittanza: exceptadas èn abitaziuns e chasas d’ina famiglia luxuriusas cun sis u dapli stanzas d’abitar, la cuschina betg quintada, sco er abitaziuns ch’èn promovidas da la maun publica e da las qualas ina autoritad controllescha ils tschains da fittanza (art. 253b OR, art. 2 VMWG). La protecziun cunter la disditga e la prolungaziun valan era là.',
        ],
      },
      {
        id: 'schlichtung',
        bild: `<ol class="zeit kern" role="list" aria-label="La procedura tar l’autoritad da conciliaziun">
          <li><span class="jahr">Dumonda</span><span class="was">suttascritta sin palpiri u a bucca, betg per e-mail ordinari</span></li>
          <li><span class="jahr">Tractativa</span><span class="was">cumparair persunalmain</span></li>
          <li><span class="jahr">Suenter</span><span class="was">Cunvegna, proposta da l’autoritad (20 dis) u permissiun da purtar plant (30 dis)</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'L’autoritad da conciliaziun: senza custs da dretgira, cun termins suenter',
        absaetze: [
          'Cumpetenta è l’autoritad da conciliaziun al lieu da l’abitaziun (art. 33 ZPO); ella stat sin il formular. Ella è cumponida da represchentanzas d’omaduas varts ed è en chaussas da fittanza era post da cussegliaziun giuridica (art. 200, 201 ZPO). En la procedura da conciliaziun na vegnan incassads nagins custs da dretgira tar fittanzas d’abitaziuns; in’atgna advocata u in agen advocat pajais Vus dentant sez (art. 113 ZPO).',
          'Inoltrai la dumonda suttascritta sin palpiri, electronicamain mo cun ina signatura electronica qualifitgada, u la dai a bucca a protocol; in e-mail ordinari na basta betg (art. 130, 202 ZPO). Cumparai a la tractativa: tgi che ha fatg la dumonda e na vegn betg, da quel vala la dumonda sco retratga (art. 206 ZPO).',
          'L’autoritad po far ina proposta da decisiun (Entscheidvorschlag). Ella vala, sche nagin na la refusa entaifer 20 dis. Tgi che la refusa, survegn la permissiun da purtar plant (Klagebewilligung) e sto ir entaifer 30 dis a la dretgira, uschiglio vala la proposta tuttina, era tar in augment (art. 210, 211 ZPO).',
          'Sch’i na vegn betg ad ina cunvegna e sche l’autoritad na fa nagina proposta, survegn tar in augment la locatura la permissiun da purtar plant, uschiglio la partida che ha fatg la dumonda. Tgi che la survegn e vul tegnair vi da la chaussa, porta plant entaifer 30 dis tar la dretgira (art. 209 ZPO). Davant dretgira pon resultar custs; dumandai ordavant (art. 95, 106, 114 ZPO).',
          'Durant la procedura vala il contract da fittanza d’enfin ussa vinavant senza midadas (art. 270e OR).',
        ],
      },
      {
        id: 'mietbeitraege',
        bild: `<div class="kern">
          <p class="unter" id="beitraege-chips">En Maloja èn registrads programs chantunals en:</p>
          <ul class="chips" role="list" aria-labelledby="beitraege-chips">
            <li>Basilea-Citad</li><li>Basilea-Champagna, mo cun uffants</li><li>Genevra, per tschertas abitaziuns</li><li>Zug, per abitaziuns promovidas</li>
          </ul>
          <p class="unter">Autrò dumandar tar la vischnanca u tar il chantun: vischnancas pon avair agens programs.</p>
        </div>`,
        kurzAbsatz: 0,
        app: { ansicht: 'mietzins', text: 'Verifitgar las contribuziuns a la fittanza per Voss chantun' },
        wege: ['sozialhilfe', 'ergaenzungsleistungen'],
        titel: 'Sche la fittanza daventa memia greva: contribuziuns a la fittanza',
        absaetze: [
          'Las contribuziuns a la fittanza reglan ils chantuns e las vischnancas sezs. Auter che tar la reducziun da premi na las prescriva il dretg federal betg a tut ils chantuns; ellas existan mo en singuls chantuns e singulas vischnancas.',
          'En Maloja Plana èn registrads quatter programs chantunals: Basilea-Citad, Basilea-Champagna (mo per chasadas cun uffants), Genevra (mo per tschertas abitaziuns renconuschidas dal chantun) e Zug (mo per abitaziuns ch’èn promovidas tenor la lescha chantunala davart la promoziun da la construcziun d’abitaziuns). Sche Voss chantun manca en questa glista, na vul quai betg dir ch’i na dettia nagut: dumandai tar la vischnanca u tar il chantun. Sche Vus survegnis insatge, decida adina il post cumpetent.',
          'Sch’ils daners na tanschan tuttina betg, cusseglia il servetsch social da la vischnanca. A tgi che retschaiva ina renta da l’AVS u da l’AI e viva a chasa, quintan las prestaziuns cumplementaras la fittanza cun ils custs accessorics fin ad in import maximal (art. 10 LPC).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Dastg jau pajar damain, sche jau tegn l’augment per fallà?',
        antwort:
          'Senza contestaziun vala l’augment a partir dal termin, e tgi che paja damain, vegn en retard (art. 257d OR). Tgi che contesta entaifer 30 dis, paja durant la procedura vinavant la fittanza d’enfin ussa (art. 270e OR). Metter d’ina vart la differenza è prudent, per il cas che l’augment vegn confermà.',
      },
      {
        frage: 'Stoss jau bandunar immediat l’abitaziun suenter ina disditga?',
        antwort:
          'Per regla betg: la relaziun da fittanza finescha sin il termin, per il qual la disditga è vegnida dada; ina disditga cun in termin memia curt vala per il proxim termin (art. 266a al. 2 OR). Cun ina prolungaziun po quai durar pli ditg (art. 272 OR). Suenter ina disditga pervia da retard da pajament è il termin curt, ed ina prolungaziun è exclusa (art. 257d al. 2, 272a OR).',
      },
      {
        frage: 'Tge custa la procedura tar l’autoritad da conciliaziun?',
        antwort:
          'Tar fittanzas d’abitaziuns na vegnan incassads nagins custs da dretgira en la procedura da conciliaziun. In’atgna advocata u in agen advocat pajais Vus sez (art. 113 ZPO). Davant dretgira pon resultar custs.',
      },
      {
        frage: 'Nus essan dus en il contract da fittanza. Tge vala?',
        antwort:
          'In augment contestais Vus cuminaivlamain, e tuts suttascrivan; sche mo ina persuna contesta, po l’augment tuttina daventar valaivel (BGE 136 III 431). Ina disditga dastga ina persuna era contestar suletta, sch’ella includa las autras conlocatarias ed ils auters conlocataris en la procedura (BGE 140 III 598).',
      },
      {
        frage: 'Jau vi dar sez la disditga. Tge vala?',
        antwort:
          'Tar abitaziuns vala en scrit in termin da trais mais per in termin usità en il lieu, uschenavant ch’il contract na prevesa betg in termin pli lung u in auter termin; tar l’abitaziun da la famiglia dovri il consentiment explicit da la conjugala u dal conjugal u da la partenaria registrada u dal partenari registrà (art. 266a, 266c, 266l, 266m OR). La consegna da l’abitaziun e la cauziun tutgan tar la midada da chasa.',
      },
      {
        frage: 'Vala quai era per mia chasa d’ina famiglia?',
        antwort:
          'L’excepziun per abitaziuns luxuriusas e grondas chasas d’ina famiglia pertutga mo l’autezza da la fittanza (art. 253b OR, art. 2 VMWG). La protecziun cunter la disditga e la prolungaziun valan era là. En cas da dubi observai ils 30 dis e dumandai tar l’autoritad da conciliaziun.',
      },
      {
        frage: 'Tgi ma gida?',
        antwort:
          'L’autoritad da conciliaziun cusseglia en chaussas da fittanza (art. 201 ZPO). L’Associaziun da locatarias e locataris (Mieterinnen- und Mieterverband) è ina associaziun d’interess da las locatarias e dals locataris; ella cusseglia, per part mo commembers. En cas da quitads da daners cusseglia il servetsch social da la vischnanca.',
      },
    ],
    quellen: ['fedlexOrMiete', 'fedlexVmwg', 'fedlexZpo', 'bwoReferenzzins', 'bwoSchlichtung', 'bwoKantone'],
    hintergrund: ['kantonsatlas', 'kantone-im-vergleich'],
  },
];

export const SONDERSEITEN = [
  {
    pfad: 'rechtliches',
    titel: 'Impressum, protecziun da datas e exclusiun da responsabladad',
    beschreibung:
      'Tgi che stat davos Maloja Plana, tge datas che resultan cun la consultaziun da questas paginas e per tge ch’ils calculaturs expressivamain na respundan betg.',
    brotkrume: 'Chaussas giuridicas',
    vorspann:
      // TODO(rm): provisorisch — Gegenlese (Satz «verbindliche Fassung» neu, 28.09.2026)
      'Questa pagina vala per malojaplana.ch e per las paginas explicativas publicas. Per l’applicaziun sezza vala ultra da quai la decleraziun detagliada davart la protecziun da datas, che stat en l’applicaziun sut «Protecziun da datas e chaussas giuridicas» — era ella senza code d’access. Liantas èn las versiuns publitgadas: questa pagina per malojaplana.ch e las paginas explicativas, il text en l’applicaziun per l’applicaziun. Las versiuns da lavur en il code da funtauna public (docs/legal) èn sbozs e cumprova da l’origin, betg la versiun lianta.',
    abschnitte: [
      {
        titel: 'Purschidra',
        absaetze: [
          'Sophie Stebler / Stebler Studios<br>Basilea, Svizra<br>E-mail: <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a>',
          'Maloja Plana — classeur da vita svizzer. In project da funtauna averta sut AGPL-3.0. L’utilisaziun da l’applicaziun è gratuita; per white-label ed autras utilisaziuns commerzialas datti sin dumonda ina licenza separada.',
          'Tar l’adressa da contact: l’<a href="https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/de#art_3" rel="noopener">art. 3 al. 1 lit. s cifra 1 LCSL</a> pretenda indicaziuns davart l’identitad e davart l’adressa da contact «cumpraisa quella da la posta electronica». Num, lieu ed e-mail èn inditgads; sch’ina adressa postala è supplementarmain obligatorica, vegn sclerì. Via e-mail essan nus cuntanschibels per mintga fatschenda, era per giuridicas.',
        ],
      },
      {
        titel: 'Exclusiun da responsabladad',
        absaetze: [
          'Maloja Plana è in <strong>utensil d’orientaziun</strong>. Ils calculaturs e las survistas sa basan sin fundaments giuridics accessibels publicamain e servan exclusivamain a l’infurmaziun persunala.',
          '<strong>Maloja Plana na remplazza nagina cussegliaziun giuridica, fiscala, d’assicuranza u finanziala.</strong>',
          'La purschidra na surpiglia nagina garanzia per la correctadad, la cumplettadad u l’actualitad dals quints, per l’idoneitad dals resultats per decisiuns individualas, ni per donns che resultan da lur utilisaziun. La responsabladad per donns chaschunads intenziunadamain u per negligientscha greva resta resalvada. Decisivas èn exclusivamain las leschas en vigur e las autoritads cumpetentas.',
        ],
      },
      {
        titel: 'Protecziun da datas sin questas paginas',
        absaetze: [
          // TODO(rm): provisorisch deutsch (13.11.2026) — rm-Fassung nannte «nagins scripts», stimmt nicht für Startseite und /krankenkasse/bewegt/; Übersetzung offen
          '<span lang="de">Die Erklärseiten sind statisches HTML. Sie laden <strong>keine Cookies und keine Ressourcen von Dritten</strong>; die Schriften liegen auf demselben Server. Die Startseite lädt zusätzlich eigene kleine Skripte vom selben Server: eines leitet alte App-Adressen nach /app/ weiter, eines bewegt die Bilder der Reise. Wer die App früher unter der Hauptadresse benutzt hat, erhält beim nächsten Besuch einer dieser Seiten einmal ein drittes: Es leert den alten Zwischenspeicher der App im Browser, meldet sich danach selbst ab und lädt die Seite einmal neu; Ihre Angaben auf dem Gerät fasst es nicht an. Auch die bewegten Seiten zur Krankenkasse (unter /krankenkasse/bewegt/) laden Skripte vom selben Server; sie zeichnen die bewegten Figuren. Diese Skripte setzen keine Cookies und senden keine Daten. Es gibt kein Tracking, keine Analyse und keine Werbung.</span>',
          'Cun la consultaziun resultan tuttina datas tecnicas tar l’hoster — <strong>Infomaniak Network SA</strong>, Rue Eugène-Marziano 25, 1227 Les Acacias / Genevra, cun center da calcul en Svizra: adressa IP en ils protocols dal server, tip da navigatur, sistem operativ e mument da l’access. Quai è tecnicamain necessari per la furniziun e per la segirezza da la gestiun. Infomaniak agescha en quest connex sco incumbensada da l’elavuraziun (art. 9 nLPD). Tenor l’indicaziun dal purschider vegnan ils protocols d’access e d’errur conservads almain 7 dis (Infomaniak Support-FAQ 1926, consultada ils 23 da settember 2026).',
          'Ulteriurs destinaturs n’existan betg: nagins servetschs d’analisa, nagina integraziun da medias socialas, nagina transmissiun e nagina vendita da datas.',
        ],
      },
      {
        titel: 'Contact per e-mail',
        absaetze: [
          'Sche Vus scrivais a <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a>, elavurain nus Vossa adressa, il cuntegn dal messadi ed eventualas agiuntas per pudair respunder. La chascha da posta sa chatta tar Infomaniak en Svizra. La correspondenza resta uschè ditg sco la dumonda e las dumondas consuetas da suandar quai pretendan, lura vegn ella stizzada. Ella na vegn betg transmessa a terzas persunas, nun ch’il dretg pretenda quai.',
          '<strong>Glista da spetga:</strong> Sche Vus ans scrivais per vegnir sin la glista da spetga, conservain nus Voss messadi e Vossa adressa dad e-mail mo per quest intent. Nus As scrivain il pli duas giadas: cura che la beta finescha e, sche quai capita, cura che Maloja Plana cumpara en l’App Store. Silsuenter stizzain nus il messadi e l’adressa, il pli tard ils 31 da december 2027, er sch’i na dat fin lura nagina versiun per l’App Store. Sin giavisch als stizzain nus immediatamain; ina resposta cun «abmelden» basta. Nus na duvrain l’adressa per nagut auter, er betg per in newsletter.',
        ],
      },
      {
        titel: 'Datas en l’applicaziun',
        absaetze: [
          'Quai che Vus registrai en Maloja Plana resta <strong>sin Voss apparat</strong> (localStorage, IndexedDB e, per datotecas partidas, il cache dal navigatur). I na dat nagin conto, nagina annunzia e nagina transmissiun a la purschidra u a terzas persunas. Tgi che vul stizzar las datas, las stizza sin l’apparat — i n’exista nagina segunda copia autrunda.',
          'Er las indicaziuns particularamain sensitivas (sanadad, agid social, convicziuns) vegnan memorisadas da l’applicaziun mo localmain. Las copias da segirezza automaticas en il navigatur n’èn betg criptadas.',
          'Perquai che nagut na vegn transmess, na po la purschidra era betg dar infurmaziuns davart Vossas endataziuns: ella n’las ha mai vis. La versiun detagliada cun tut ils dretgs tenor la LPD stat en l’applicaziun sut «Protecziun da datas e chaussas giuridicas».',
        ],
      },
      {
        titel: 'Proprietad intellectuala',
        absaetze: [
          'Il code stat sut <a href="https://www.gnu.org/licenses/agpl-3.0.html" rel="noopener">AGPL-3.0</a>, consultabel sin <a href="https://github.com/steblerstudios/maloja-plana" rel="noopener">GitHub</a>. «Maloja Plana» è ina denominaziun da project da Sophie Stebler. Per l’utilisaziun commerziala datti in dubel sistem da licenza — dumondas a l’adressa numnada survart.',
        ],
      },
      {
        titel: 'Dretg applitgabel',
        absaetze: [
          'I vala il dretg svizzer. Il for giuridic è Basilea-Citad, Svizra.',
        ],
      },
    ],
    faq: [],
    quellen: [],
  },
];
