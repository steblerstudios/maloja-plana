// KVG-Leistungskatalog, Franchise/Selbstbehalt, Taxpunktwerte
// Quellen: BAG KVG Art. 25–31, KLV, TARDOC/Tarmed, santésuisse
export const KVG_DATA_VERSION = '2026-06';

// Franchise-Stufen: ordentliche Franchise KVV Art. 103 Abs. 1 (300), wählbare Stufen KVV Art. 93
// (Erwachsene 500–2500, Kinder 100–600); Kostenbeteiligung selbst: KVG Art. 64.
export const FRANCHISE_STUFEN = [300, 500, 1000, 1500, 2000, 2500];
export const FRANCHISE_KINDER = [0, 100, 200, 300, 400, 500, 600];
export const SELBSTBEHALT_RATE = 0.10;
export const SELBSTBEHALT_MAX = 700;
export const SELBSTBEHALT_MAX_KINDER = 350;

// selbstbehaltMax (optional): Kinder haben CHF 350 statt 700 (SELBSTBEHALT_MAX_KINDER).
// franchise 0 (Kinder ohne Franchise) ist gültig — daher kein `|| 300` (würde 0 zu 300
// machen); nur fehlende/ungültige Werte fallen auf 300 zurück.
export function berechneFranchise(franchise, kosten, selbstbehaltMax = SELBSTBEHALT_MAX) {
  const n = Number(franchise);
  const fr = Number.isFinite(n) ? n : 300;
  const k = Number(kosten) || 0;
  const sbMax = Number.isFinite(Number(selbstbehaltMax)) ? Number(selbstbehaltMax) : SELBSTBEHALT_MAX;
  const franchiseVerbraucht = Math.min(k, fr);
  const franchiseOffen = fr - franchiseVerbraucht;
  const kostenUeberFranchise = Math.max(0, k - fr);
  const selbstbehalt = Math.min(kostenUeberFranchise * SELBSTBEHALT_RATE, sbMax);
  const kasseZahlt = Math.max(0, k - franchiseVerbraucht - selbstbehalt);
  const eigenanteil = franchiseVerbraucht + selbstbehalt;
  return {
    franchise: fr,
    kosten: k,
    franchiseVerbraucht,
    franchiseOffen,
    selbstbehalt,
    selbstbehaltMax: sbMax,
    kasseZahlt,
    eigenanteil,
    selbstbehaltAusgeschoepft: selbstbehalt >= sbMax,
  };
}

// Taxpunktwert (TPW) pro Kanton in CHF, für freipraktizierende Ärztinnen und Ärzte.
// Seit 1.1.2026 gilt TARDOC + ambulante Pauschalen; die TARMED-Taxpunktwerte sind per
// 31.12.2025 «ausnahmslos dahingefallen» (RRB ZH 1299/2025, Ziff. A). Der Bundesrat empfahl,
// die kantonalen TPW 2026 auf dem Stand 2025 zu belassen; die Kantone setzen sie meist
// provisorisch fest, oft je Leistungserbringer und Versicherergruppe verschieden.
// Amtlich geprüft, abgerufen 15.09.2026:
//   ZH 0.91 — RRB ZH Nr. 1299/2025 vom 10.12.2025, Dispositiv I.1 (provisorisch ab 1.1.2026,
//             freipraktizierende Ärzte ↔ HSK, tarifsuisse, CSS)
//             https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2025/1299/RRB-2025-1299.pdf
//             ⟨Nachtrag 29.11.2026⟩ Inzwischen genehmigt: RRB ZH Nr. 1051/2026 vom 30.09.2026, Ziff. 7–9
//             (AGZ ↔ CSS, HSK, santéservices, «Ambulante ärztliche Leistungen, Taxpunktwert TARDOC und
//             Ambulante Pauschalen», bisher «*0.91» — der Stern heisst laut Legende «Verrechnung nach TARMED» —,
//             neu «0.91», «ab 1. Januar 2026», ohne Enddatum),
//             https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2026/1051/RRB-2026-1051.pdf
//             (pdftotext, abgerufen 29.11.2026). Wert unverändert; die verlinkte Quelle ist jetzt dieser RRB.
//   BE 0.86 — GSI BE, Verfügung 2025.GSI.2252 vom 22.01.2026: für die BEKAG am 9.12.2025
//             provisorisch 0.86 verfügt; Dispositiv 3.6 (übrige Leistungserbringer) 0.86
//             https://www.gsi.be.ch/content/dam/gsi/dokumente-bilder/de/themen/gesundheit/gesundheitsversorger/verfuegung-prov-tpw-tardoc-2026-de.pdf
//   BS 0.91 — Regierungsrat BS, Bulletin 10.02.2026: bisheriger TARMED-TPW 0.91 als provisorischer Tarif
//             https://www.bs.ch/medienmitteilungen/2026-kurzmitteilungen-aus-der-regierungsrats-sitzung-bulletin-2
//
// K22, abgerufen 16.09.2026 — behördliche Quelle (Festsetzung oder amtliche Publikation):
//   LU 0.85 — RRB des Regierungsrats des Kantons Luzern Nr. 1487/2025 vom 16.12.2025, Ziff. 1:
//             «für die Vergütung der ambulanten ärztlichen Leistungen nach KVG der frei
//             praktizierenden oder in einer ambulanten Einrichtung tätigen Ärztinnen und Ärzte
//             des Kantons Luzern durch die tarifsuisse ag vertretenen Krankenversicherer ein
//             provisorischer Tardoc-Taxpunktwert von Fr. 0.85». Wörtlich wiedergegeben im
//             Urteil des Bundesverwaltungsgerichts C-437/2026 vom 12.03.2026 (auf die
//             Beschwerde der Versicherer wurde nicht eingetreten, der RRB bleibt in Kraft).
//             https://entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_C-437-2026_2026-03-12.pdf
//   SG 0.86 — Kanton St. Gallen, Gesundheitsdepartement, «OKP-Tarife Ambulant ärztliche
//             Leistungen 2019-2028», Stand 1.9.2026, Zeile «Freipraktizierende Ärztinnen und
//             Ärzte», Spalte 2026: CSS 0.86 · HSK 0.86 · santéservices 0.86 (vormals tarifsuisse)
//             https://www.sg.ch/gesundheit-soziales/gesundheit/gesundheitsversorgung--spitaeler/tarife/_jcr_content/Par/sgch_accordion_list/AccordionListPar/sgch_accordion/AccordionPar/sgch_downloadlist/DownloadListPar/sgch_download_288047036.ocFile/Homepage%20OKP-Tariflisten%20ambulant%20aerztliche%20Leistungen%202019-2028%20(1).pdf
//   UR 0.88 — Kanton Uri, Medienmitteilung des Regierungsrats vom 23.12.2025 «Kanton Uri setzt
//             neuen Arbeitstarif für ambulante ärztliche Leistungen fest»: «Ab dem 1. Januar
//             gilt im Kanton Uri für ambulante ärztliche Leistungen ein neuer Arbeitstarif von
//             0.88 Franken pro Taxpunkt» — provisorisch bis zum definitiven Tarif
//             https://www.ur.ch/mmregierungsrat/132029
//             Zugrunde liegt RRB Nr. 2025-768 R-721-13 vom 16.12.2025 (Arbeitstarif Fr. 0.88
//             praxisambulant, im Verhältnis zur Einkaufsgemeinschaft HSK AG), wiedergegeben im
//             Urteil BVGer C-409/2026 vom 12.03.2026 (Nichteintreten)
//             https://entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_C-409-2026_2026-03-12.pdf
//   ZG 0.82 — Gesundheitsdirektion Kanton Zug, «Ambulante Tarife 2026 Kanton Zug», Stand
//             13.1.2026, Ziff. 2 «Freie Praxis», Ärzte-Gesellschaft des Kantons Zug (AGZG):
//             prov. 0.82 für tarifsuisse ag, HSK AG und CSS AG. Die Übersicht nennt sich selbst
//             nicht rechtsverbindlich; massgebend bleiben Verträge und Beschlüsse
//             https://cdn.zg.ch/dam/jcr:faa702d4-e5ed-41ab-a2c2-343c249c3798/Ambulante%20Tarife%202026%20(Stand%2013.%20Januar%202026).pdf
//   AR 0.86 — Beschluss des Regierungsrates Appenzell Ausserrhoden vom 12.01.2026, Ziff. 5
//             (publiziert 16.01.2026, Publ.-Nr. RS-AR20-0000000610): «für alle ambulanten
//             Leistungen, welche in einer Arztpraxis erbracht werden (freiberufliche Ärztinnen
//             und Ärzte) … als vorsorgliche Tarife, gültig ab 1. Januar 2026, festgesetzt:
//             tarifsuisse ag Fr. 0.86 · Einkaufsgemeinschaft HSK AG Fr. 0.86 · CSS Fr. 0.86»
//             https://amtsblattportal.ch/api/v1/publications/261ae13b-1a69-475a-bac6-f40c18f7e696/attachments/36e30134-6bd5-4601-a192-c0a62e3ec610
//   FR 0.91 — Conseil d'État FR, «Ordonnance fixant le tarif provisoire TARDOC et forfaits
//             ambulatoires» vom 13.01.2026, RSF 842.1.24, Art. 2: «La valeur provisoire du point
//             tarifaire TARDOC et forfaits ambulatoires est de Fr. 0.91 pour les médecins selon
//             l'article 35 al. 2 let. a LAMal». Gilt für alle Versicherer; spitalambulant 0.90
//             https://bdlf.fr.ch/app/fr/texts_of_law/842.1.24
//             K89 (19.09.2026): die Adresse ist eine JS-Anwendung (jede Adresse 200). Bestätigt über
//             die Daten-Schnittstelle derselben Anwendung, bdlf.fr.ch/api/fr/texts_of_law/842.1.24
//             → 200, Titel wie oben, Art. 2 «Fr. 0.91»; Gegenprobe …/999.9.99 → 404. Im Browser
//             zeigt die Adresse «RSF 842.1.24 … Ordonnance fixant le tarif provisoire TARDOC»,
//             die erfundene Adresse nur die leere Suchmaske
//   GE 0.94 — Conseil d'État GE, «Communiqué hebdomadaire du Conseil d'État du 24 juin 2026»,
//             S. 7: «Le Conseil d'Etat a adopté un arrêté fixant à 0,94 francs la valeur de point
//             TARDOC provisoire applicable en 2026 … de CSS Assurance-maladie SA. Cette décision
//             concerne … l'association des médecins du canton de Genève.»
//             ⚠️ Belegt ist damit NUR der Wert für die CSS. Für santéservices und HSK wurde für
//             2026 kein Wert gefunden (der Conseil d'État genehmigte am 01.04.2026 zwei
//             Konventionen ohne Zahlenangabe). Der bisherige App-Wert 0.96 war der Genfer
//             TARMED-Wert; TARMED ist per 31.12.2025 dahingefallen, deshalb der belegte
//             TARDOC-Wert statt des abgelaufenen
//             https://www.ge.ch/document/communique-hebdomadaire-du-conseil-etat-du-24-juin-2026
//   GR 0.86 — Gesundheitsamt Graubünden, «TARDOC-Taxpunktwerte 2026», Stand 07.09.2026, Zeile
//             «Bündner Ärzteverein»: 0.86 bei santéservices ag, CSS und HSK. Legende:
//             provisorisch geltend bzw. Genehmigungsverfahren hängig
//             https://www.gr.ch/DE/institutionen/verwaltung/djsg/ga/InstitutionenGesundeitswesens/Spitaeler/Dok%20Spitler/%c3%9cbersicht%20Taxpunktwerte%202017-2026%20%28Stand%2007.09.2026%29.pdf
//   TG 0.86 — Amt für Gesundheit Kanton Thurgau, «Tarifübersicht Tarife ambulant Kanton
//             Thurgau», Stand 19.08.2026, Zeile «Ärztegesellschaft Thurgau», Tarif 2026:
//             HSK 0.86 · CSS 0.86 · santéservices 0.86 (provisorisch festgelegt).
//             Wert unverändert, aber neu belegt
//             https://gesundheit.tg.ch/public/upload/assets/185106/Tarif%C3%BCbersicht%20Ambulante%20Tarife%20OKP%202020%20bis%202026.pdf
//   TI 0.93 — Consiglio di Stato TI, «Decreto esecutivo concernente il valore del punto tariffale
//             provvisionale applicabile dal 1° gennaio 2026 per le prestazioni ambulatoriali dei
//             medici liberi professionisti …» vom 11.02.2026, Art. 1: «è applicabile in via
//             provvisionale un valore del punto tariffale pari a 0.93 franchi per la retribuzione
//             delle prestazioni ambulatoriali dei medici liberi professionisti». Ein Wert für
//             alle Versicherer. Bollettino ufficiale delle leggi Nr. 6 vom 13.02.2026, S. 64–65
//             https://www3.ti.ch/CAN/fu/2026/BU_006.pdf
//             K89 (19.09.2026): gedruckte S. 64–65 = PDF-Seite 20–21 (pdftotext). Sprungmarke aus dem
//             Index der Raccolta delle leggi des Kantons (m3.ti.ch/CAN/RLeggi/public/index.php/
//             raccolta-leggi/entrataVigore/anno/2026, Eintrag «Decreto esecutivo … medici liberi
//             professionisti … 11 febbraio 2026»); eine eigene Einzel-Fundstelle gibt es dort nicht:
//             https://www3.ti.ch/CAN/fu/2026/BU_006.pdf#pagemode=bookmarks&page=20
//   VD 0.94 — Conseil d'État VD, Sitzung vom 20.05.2026: «Le Conseil d'État a approuvé un arrêté
//             fixant de manière provisoire la valeur du point TARDOC entre santéservices SA et la
//             Société vaudoise de médecine dès le 1er janvier 2026 à 0.94 franc.» santéservices
//             SA ist die frühere tarifsuisse ag. Für HSK und CSS wurde für die Waadtländer
//             Praxisärzte kein Wert gefunden (die gleichentags festgesetzten 0.92 betreffen
//             HSK ↔ Vaud Cliniques, also Privatkliniken)
//             https://www.vd.ch/actualites/decisions-du-conseil-detat/seance-du-conseil-detat/seance/1032981
//
// Abgerufen 19.10.2026 (Register rrb.so.ch, Suche «TARDOC»; PDF gelesen mit pdftotext):
//   SO 0.84 — RRB SO Nr. 2026/825 vom 28.04.2026, Ziff. 3.2: «Der kantonale Tarifvertrag zwischen
//             der Gesellschaft der Ärztinnen und Ärzte des Kantons Solothurn und der santéservices
//             ag … (TARDOC) und dem ambulanten ärztlichen Patientenpauschaltarif (Ambulante
//             Pauschalen) mit einem Taxpunktwert von 0.84 Franken, gültig ab 1. Januar 2026, wird
//             genehmigt.» Hebt RRB 2026/531 vom 16.03.2026 auf (Ziff. 1.1: Frankenbeträge
//             «versehentlich in Rappenbeträge aufgelistet»). Genehmigter Vertrag, nicht nur
//             provisorisch (Ziff. 2.5: die provisorischen Tarife werden mit Rechtskraft hinfällig)
//             https://rrb.so.ch/beschlussnummer/2026_825/download/1b4811c78b1542fbbd5d161c3e95fbb0/
//             Die beiden anderen Gruppen, je eigener Beschluss mit GAeSO:
//             CSS 0.84 — RRB SO Nr. 2026/1038 vom 02.06.2026, Ziff. 3.1 («mit einem Taxpunktwert
//               von 0.84 Franken, gültig ab 1. Januar 2026, wird genehmigt»)
//               https://rrb.so.ch/beschlussnummer/2026_1038/download/7d3bb40bb5de4cf3a3ac52a0b960fcf1/
//             HSK 0.85 — RRB SO Nr. 2026/408 vom 03.03.2026, Ziff. 3.1 («mit einem Taxpunktwert von
//               Fr. 0.85, gültig ab 1. Januar 2026, wird genehmigt»)
//               https://rrb.so.ch/beschlussnummer/2026_408/download/9c35a45a13e642b88a56735f9c1814e0
//             Die App führt 0.84: der Wert gilt für zwei der drei Gruppen (santéservices und CSS).
//             Verlinkt ist der santéservices-Beschluss; der Linktext nennt CSS und HSK als eigene
//             Beschlüsse. Gegenprobe erfundene Download-Kennung (…/2026_1038/download/000…/) → 404.
//             Der bisherige App-Wert 0.89 galt 2025 für keine der drei Gruppen: «Bis 2025 betrug der
//             TPW zwischen der GAeSO und der santéservices ag 0.84 Franken» (RRB 825 Ziff. 1.2),
//             ebenso CSS 0.84 (RRB 1038 Ziff. 1) und HSK «Fr. 0.85» (RRB 408 Ziff. 1).
//
// K22, abgerufen 16.09.2026 — Quelle: Tarifpartner, keine behördliche Festsetzung.
// Vereinigung Zentralschweizer Ärztegesellschaften (VZAG) / Ärztegesellschaft des Kantons
// Luzern, «Update Taxpunktwert Kanton Luzern» (die Seite trägt kein Publikationsdatum; sie
// nennt die Beschwerde gegen den Luzerner Beschluss als noch hängig, stammt also aus dem
// ersten Quartal 2026 — abgerufen 16.09.2026), Abschnitt «Zur Übersicht die aktuellen
// Taxpunktwerte ab 1. Januar … in der Region Zentralschweiz»; jeweils «provisorischer
// Arbeitstarif festgelegt durch» die jeweilige Kantonsregierung:
//   OW 0.86 · NW 0.88
//   SZ 0.85 — für tarifsuisse (heute santéservices). Für CSS und HSK gilt in SZ 0.86; die App
//             führt den Wert der grössten Einkaufsgemeinschaft, die für alle übrigen
//             Versicherer verhandelt. Der Wert 0.86 für die CSS ist zusätzlich behördlich
//             belegt: Verfügung Nr. 909/25 des Departements des Innern des Kantons Schwyz
//             vom 23.12.2025, Ziff. 1, wiedergegeben im Urteil BVGer C-718/2026 vom 15.04.2026
//             https://entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_C-718-2026_2026-04-15.pdf
//   (LU 0.85 und UR 0.88 werden dort ebenfalls genannt, deckungsgleich mit RRB LU 1487/2025
//   und der Urner Medienmitteilung. Für LU hält die Seite fest, dass HSK und CSS die 0.85
//   nicht angefochten haben — der RRB selbst regelt nur das Verhältnis zu tarifsuisse.)
//   https://aerzte-zs.ch/luzern/news-events/news/596-update-taxpunktwert-luzern.html
//
// Acht Kantone bleiben UNGEPRÜFT — Stand 2025 (TARMED), keine Quelle 2026 gefunden
// (SO seit 19.10.2026 belegt, siehe oben):
//   AG, BL     — die Kantone publizieren nur stationäre Tarife; die Tarifinformation der
//                kantonalen Ärztegesellschaften liegt im Mitgliederbereich.
//                BL, nachgeprüft 19.10.2026 (Suche baselland.ch «Taxpunktwert», «TARDOC»):
//                amtlich nur der Spital-Arbeitstarif 0.91 — Medienmitteilung RR BL 13.02.2026
//                («Als Arbeitstarif wird der bisher geltende Taxpunktwert von Fr. 0.91
//                festgesetzt», für die Spitäler), Regierungsbulletin 28.01.2025 (Kantonsspital
//                Baselland, TARMED 0.91 ab 1.1.2025). Für die freie Praxis nichts gefunden.
//                Die Zweitquelle RRB SO 2026/825 Ziff. 2.3.1 nennt «Kanton Basel-Landschaft:
//                0.91 Franken … [Stand: 1. Oktober 2025]», ohne Leistungserbringer zu nennen. An
//                der Kantonsquelle für die freie Praxis nicht bestätigt. ⚠️ Widerspruch offen: in
//                derselben Aufzählung decken sich AG 0.89, BE 0.86 (und BS 0.91 in RRB 1038) mit
//                den App-Werten der freien Praxis — die Kennzeichnung «Stand 2025» für BL 0.89 ist
//                damit selbst fraglich. Gehört in die Anfrage an den Kanton (K30)
//   AI, GL, SH — keine Festsetzung oder Publikation 2026 auffindbar. SH nennt auf seiner Seite
//                zur Tariffestsetzung für freipraktizierende Ärzte weiterhin den Stand 2019
//   JU, NE, VS — kein Arrêté und keine Tarifliste 2026 zu den freipraktizierenden Ärztinnen
//                und Ärzten gefunden; die publizierten Listen betreffen stationäre Tarife.
//                JU, nachgeprüft 19.10.2026 (jura.ch, rsju.jura.ch): einzig ein Arrêté zur
//                Convention Clinique Le Noirmont ↔ HSK (TARDOC ab 1.1.2026, ohne Betrag) — eine
//                Klinik, nicht die freie Praxis. Die Zweitquelle RRB SO 2026/825 Ziff. 2.3.1
//                nennt «Kanton Jura: 0.94 Franken [Stand: 1. Oktober 2025]», ohne Leistungserbringer
//                zu nennen; an der Kantonsquelle nicht bestätigt. ⚠️ Gleicher Widerspruch wie bei BL
//                (App 0.88 als «Stand 2025»), dazu nennt BAULISTE-2026-09-30 für JU spitalambulant
//                0.89 — drei verschiedene JU-Zahlen; gehört in die Anfrage an den Kanton (K30)
// Ihre Werte stehen bewusst unverändert. Lieber ein alter, als Stand 2025 gekennzeichneter
// Wert als eine plausible Zahl ohne Beleg.
//
// Prüfvermerk TPW 2027 (29.11.2026, Zweig feat/werte-2027) — KEINE Werte geändert, keine Jahrestabelle.
// Frage: ist je Kanton ein TARDOC-TPW 2027 für die freie Praxis amtlich festgesetzt/genehmigt und publiziert?
// Ausdrücklich für 2027 belegt ist nur EIN Kanton, deshalb (Vorgabe) nur dieser Vermerk:
//   SG 0.86 — Gesundheitsdepartement SG, «OKP-Tarife Ambulant ärztliche Leistungen 2019-2028», Stand
//             3. November 2026, S. 4, Zeile «Freipraktizierende Ärztinnen und Ärzte», Spalte 2027:
//             CSS 0.86 · HSK 0.86 · santéservices 0.86, grün = «Vertrag genehmigt» (Spalte 2028 leer).
//             Dieselbe URL wie in TAXPUNKTWERT_QUELLEN.SG (liefert heute den Stand 3.11.2026); die Seite
//             verlinkt dieselbe Datei auch ohne «(1)» im Namen (byte-gleich, cmp)
// Genehmigt, aber OHNE Enddatum («ab 1. Januar 2026») — gilt 2027 fort, solange nicht gekündigt; das
// ist kein eigener Wert 2027 und wird hier nicht als solcher geführt:
//   ZH 0.91 — RRB ZH Nr. 1051/2026 vom 30.09.2026 (Sammelbeschluss September 2026), Ziff. 7–9: AGZ mit CSS,
//             HSK und santéservices, «Ambulante ärztliche Leistungen, Taxpunktwert TARDOC und Ambulante
//             Pauschalen», bisher 0.91 nach TARMED verrechnet («*» laut Legende), vereinbart 0.91, «ab 1. Januar
//             2026». Damit ist ZH 2026 nicht mehr nur provisorisch (Quelle oben und in TAXPUNKTWERT_QUELLEN nachgeführt)
//             https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2026/1051/RRB-2026-1051.pdf
//   BE 0.86 — RRB BE Nr. 284/2026 vom 25.03.2026 (2026.GSI.66, Sammelbeschluss 1/2026), Ziff. 7 (Aerzte-
//             gesellschaft BE ↔ santéservices) und Ziff. 8 (↔ HSK): «ab 1.1.2026 CHF 0.86». ⚠️ Die Zeile lautet
//             dort «Taxpunktwert für spitalambulante ärztliche Leistungen» — Wortlaut für eine Ärztegesellschaft
//             auffällig, nicht weiter geklärt
//             https://www.rrgr-service.apps.be.ch/api/rr/documents/document/198db26401ce4fdea08620b609553596-332/21/2026.GSI.66-RRB-DF-317927.pdf
//   SO 0.84 — die drei RRB oben: «gültig ab 1. Januar 2026», ohne Enddatum
// Kein Wert 2027 gefunden (geprüfte Stellen, 29.11.2026):
//   GR — Gesundheitsamt, «Übersicht Taxpunktwerte 2017-2026 (Stand 27.10.2026)»: nur Spalte 2026
//        (Bündner Ärzteverein 0.86). Die verlinkte Fassung Stand 07.09.2026 liefert weiter 200
//   TG — «Tarifübersicht Tarife ambulant Kanton Thurgau (Stand: 19. November 2026)», gleiche URL wie oben:
//        letzte Spalte «Tarif 2026»
//   ZG — zg.ch, Suche «Ambulante Tarife»: neuestes Dokument «Ambulante Tarife 2026 (Stand 13. Januar 2026)»
//   TI — Raccolta delle leggi, Entrata in vigore 2026: nach dem Decreto vom 11.02.2026 kein weiterer Decreto
//        zum valore del punto der medici liberi professionisti
//   FR — bdlf.fr.ch/api/fr/texts_of_law/842.1.24: Fassung unverändert (Daten nur 13.01.2026/01.01.2026)
//   BS — RRB vom 10.02.2026 (P260175, Arztpraxen): provisorisch «ab 1. Januar 2026», kein Wert 2027
//   OW, NW, SZ, LU, UR — VZAG-Seite (Quelle oben): kein Eintrag 2027
//   AG, BL, AI, GL, SH, JU, NE, VS, GE, VD, AR — Websuche (de/fr/it, «Taxpunktwert/valeur du point/valore del
//        punto TARDOC 2027») ohne amtlichen Treffer; ag.ch-Tarifseite 404, sh.ch-Tarifseite 500
// Bund: der Bundesrat genehmigte am 11.11.2026 die Tarifstruktur-Revision 2027 (TARDOC/Ambulante Pauschalen,
// u. a. Höchstgrenze 1'577 TP pro Arbeitstag) — Struktur, kein kantonaler TPW. Nicht zu verwechseln.
// Folge für 1.1.2027: ohne Jahrestabelle rechnet die App mit den Werten 2026 weiter, die Anzeige nennt den
// Datenstand (TAXPUNKTWERT_DATA_VERSION). Vorschlag (nicht umgesetzt, offen für Entscheid): eine Tabelle
// TAXPUNKTWERT_JAHRE = { 2026: TAXPUNKTWERT, 2027: { SG: 0.86 } } über werteFuerStichtag (jahrestabelle.js);
// taxpunktwertFuer(canton, stichtag) nimmt ab 1.1.2027 den Wert 2027, sonst den Wert 2026 und meldet
// «Stand 2026» (analog kvg.tpwStandUnbelegt — braucht einen neuen i18n-Satz in allen 5 Sprachen).
export const TAXPUNKTWERT = {
  AG: 0.89, AI: 0.89, AR: 0.86, BE: 0.86, BL: 0.89, BS: 0.91,
  FR: 0.91, GE: 0.94, GL: 0.87, GR: 0.86, JU: 0.88, LU: 0.85,
  NE: 0.92, NW: 0.88, OW: 0.86, SG: 0.86, SH: 0.87, SO: 0.84,
  SZ: 0.85, TG: 0.86, TI: 0.93, UR: 0.88, VD: 0.94, VS: 0.86,
  ZG: 0.82, ZH: 0.91,
};

// K27 (Bauliste §10, E29): der Taxpunktwert-Block bekommt einen eigenen Datenstand statt
// nur der einen KVG_DATA_VERSION für den ganzen Datensatz — sonst datiert eine Zahl den
// ganzen Katalog mit. Stand = letzte Prüfrunde der Taxpunktwerte oben (K22, 16.09.2026).
// Deploy-Gate 0.1.37 (19.09.2026): alle Quellen nachgeprüft, Werte unverändert.
// 19.10.2026: SO belegt (0.89 → 0.84, RRB SO 2026/825), BL und JU nachgeprüft, unverändert.
export const TAXPUNKTWERT_DATA_VERSION = '2026-10-19';

// K26/K30 (Bauliste §9/§10, E28): die Kantone ohne belegten Wert 2026 — Stand 2025
// (TARMED), siehe Kommentar oben "Acht Kantone bleiben UNGEPRÜFT" (bis 19.10.2026 neun, mit SO). Für die Fussnote
// kvg.tpwNote, damit sie die Kantone nennt statt nur allgemein zu warnen. Seit R4 (16.09.2026)
// füllt die App den Platzhalter {kantone} in kvg.tpwNote aus dieser Liste und zeigt je
// gewähltem Kanton «Stand 2025, provisorisch» (kvg.tpwStandUnbelegt).
export const TAXPUNKTWERT_UNBELEGT_2026 = ['AG', 'BL', 'AI', 'GL', 'SH', 'JU', 'NE', 'VS'];

// E41 (Entscheid 17.09.2026): die Quelle je Kanton als Daten, damit die App sie verlinken kann.
// Nur die URLs aus dem Kommentar oben — je Kanton die Quelle, die den geführten Wert trägt:
//   art 'behoerde'     = Festsetzung oder amtliche Publikation (bei LU und UR der wiedergegebene
//                        RRB im BVGer-Urteil)
//   art 'tarifpartner' = Übersicht der Ärztegesellschaften (OW, NW; SZ 0.85 für santéservices —
//                        das BVGer-Urteil C-718/2026 belegt dort nur den CSS-Wert 0.86)
// Die Kantone aus TAXPUNKTWERT_UNBELEGT_2026 haben bewusst keinen Eintrag.
//
// K88 (19.09.2026): wo der verlinkte Beleg nur für eine Versicherergruppe gilt, nennt der Linktext
// sie (Muster K92: zusatz → kvg.tpwQuelle<zusatz>). Nachgeprüft 19.09.2026, je Gegenprobe 404:
//   GE → CSS (Communiqué: «… de CSS Assurance-maladie SA») · VD → santéservices (Séance:
//   «entre santéservices SA et la Société vaudoise de médecine») · LU → santéservices, im RRB noch
//   «tarifsuisse ag» (BVGer C-437/2026) · UR → HSK (BVGer C-409/2026: «für die Versicherten der
//   Einkaufsgemeinschaft HSK AG»). Entscheid Stebler Studios 19.09.2026: der UR-Link zeigt auf dieses
//   Urteil (Entscheid-Datenbank entscheidsuche.ch, wie bei LU; Gegenprobe 404), nicht mehr auf die
//   Medienmitteilung — die nennt keine Gruppe. Eine stabile Einzel-Adresse auf bvger.ch gibt es nicht.
// gruppe = die Versicherergruppe aus dem Beleg (Name, sprachneutral), für die Zeile direkt beim
//   berechneten Ergebnis (kvg.tpwErgebnisGruppe; SZ mit eigenem Satz kvg.tpwErgebnisGruppeSZ, weil dort
//   der Wert für CSS und HSK ebenfalls belegt ist). Muss im Linktext kvg.tpwQuelle<zusatz> stehen (Test).
// stand = Stand-Datum, das die Übersicht selbst trägt (GR «Stand: 07.09.2026», ZG «Stand 13. Januar
// 2026»); seiten = gedruckte Seiten im «Bollettino ufficiale delle leggi» (amtliche Gesetzessammlung
// des Kantons, nicht das Amtsblatt «Foglio ufficiale»; TI, K89 — Nr. 6 vom 13.02.2026, S. 64–65).
// K102: Seit 1.7.2026 treten die Gesellschaften unter der MARKE santéservices auf —
// https://www.santeservices.ch/santeservices/ (abgerufen 19.09.2026): «… santéservices (vormals
// tarifsuisse ag) unter der Marke santéservices». Die Firma «santéservices SA» steht schon im
// Waadtländer Beschluss vom 20.05.2026 (Séance 1032981: «entre santéservices SA et la Société
// vaudoise de médecine»).
const VZAG_LU = 'https://aerzte-zs.ch/luzern/news-events/news/596-update-taxpunktwert-luzern.html';
export const TAXPUNKTWERT_QUELLEN = {
  AR: { art: 'behoerde', url: 'https://amtsblattportal.ch/api/v1/publications/261ae13b-1a69-475a-bac6-f40c18f7e696/attachments/36e30134-6bd5-4601-a192-c0a62e3ec610' },
  BE: { art: 'behoerde', url: 'https://www.gsi.be.ch/content/dam/gsi/dokumente-bilder/de/themen/gesundheit/gesundheitsversorger/verfuegung-prov-tpw-tardoc-2026-de.pdf' },
  BS: { art: 'behoerde', url: 'https://www.bs.ch/medienmitteilungen/2026-kurzmitteilungen-aus-der-regierungsrats-sitzung-bulletin-2' },
  FR: { art: 'behoerde', url: 'https://bdlf.fr.ch/app/fr/texts_of_law/842.1.24' },
  GE: { art: 'behoerde', url: 'https://www.ge.ch/document/communique-hebdomadaire-du-conseil-etat-du-24-juin-2026', zusatz: 'GE', gruppe: 'CSS' },
  GR: { art: 'behoerde', url: 'https://www.gr.ch/DE/institutionen/verwaltung/djsg/ga/InstitutionenGesundeitswesens/Spitaeler/Dok%20Spitler/%c3%9cbersicht%20Taxpunktwerte%202017-2026%20%28Stand%2007.09.2026%29.pdf', stand: '07.09.2026' },
  LU: { art: 'behoerde', url: 'https://entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_C-437-2026_2026-03-12.pdf', zusatz: 'LU', gruppe: 'santéservices' },
  NW: { art: 'tarifpartner', url: VZAG_LU },
  OW: { art: 'tarifpartner', url: VZAG_LU },
  SG: { art: 'behoerde', url: 'https://www.sg.ch/gesundheit-soziales/gesundheit/gesundheitsversorgung--spitaeler/tarife/_jcr_content/Par/sgch_accordion_list/AccordionListPar/sgch_accordion/AccordionPar/sgch_downloadlist/DownloadListPar/sgch_download_288047036.ocFile/Homepage%20OKP-Tariflisten%20ambulant%20aerztliche%20Leistungen%202019-2028%20(1).pdf' },
  // 19.10.2026: in SO gilt 0.84 für santéservices (verlinkt) und CSS, 0.85 für HSK — Zusatz im Linktext.
  SO: { art: 'behoerde', url: 'https://rrb.so.ch/beschlussnummer/2026_825/download/1b4811c78b1542fbbd5d161c3e95fbb0/', zusatz: 'SO', gruppe: 'santéservices' },
  // K92: in SZ gilt 0.85 nur für santéservices (vormals tarifsuisse), für CSS und HSK 0.86 — Zusatz im Linktext.
  SZ: { art: 'tarifpartner', url: VZAG_LU, zusatz: 'SZ', gruppe: 'santéservices' },
  TG: { art: 'behoerde', url: 'https://gesundheit.tg.ch/public/upload/assets/185106/Tarif%C3%BCbersicht%20Ambulante%20Tarife%20OKP%202020%20bis%202026.pdf' },
  TI: { art: 'behoerde', url: 'https://www3.ti.ch/CAN/fu/2026/BU_006.pdf#pagemode=bookmarks&page=20', seiten: '64–65' },
  UR: { art: 'behoerde', url: 'https://entscheidsuche.ch/docs/CH_BVGer/CH_BVGE_001_C-409-2026_2026-03-12.pdf', zusatz: 'UR', gruppe: 'HSK' },
  VD: { art: 'behoerde', url: 'https://www.vd.ch/actualites/decisions-du-conseil-detat/seance-du-conseil-detat/seance/1032981', zusatz: 'VD', gruppe: 'santéservices' },
  ZG: { art: 'behoerde', url: 'https://cdn.zg.ch/dam/jcr:faa702d4-e5ed-41ab-a2c2-343c249c3798/Ambulante%20Tarife%202026%20(Stand%2013.%20Januar%202026).pdf', stand: '13.01.2026' },
  ZH: { art: 'behoerde', url: 'https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2026/1051/RRB-2026-1051.pdf' },
};

// K103: kein stiller Rückfall mehr (bis 19.09.2026 rechnete die App ohne oder mit unbekanntem
// Kanton mit 0.89). Ohne bekannten Kanton gibt es keine Zahl — die Anzeige nennt den Grund.
export function taxpunktwertFuer(canton) {
  return typeof canton === 'string' && Object.prototype.hasOwnProperty.call(TAXPUNKTWERT, canton)
    ? TAXPUNKTWERT[canton]
    : null;
}

export function berechneArztrechnung(taxpunkte, canton) {
  const tpw = taxpunktwertFuer(canton);
  if (tpw === null) return null;
  return {
    taxpunkte,
    taxpunktwert: tpw,
    betrag: Math.round(taxpunkte * tpw * 100) / 100,
    canton,
  };
}

// KVG-Leistungskatalog: was zahlt die Grundversicherung?
// Kategorien: covered (ja), limited (mit Bedingungen), excluded (nein)
// interval: Häufigkeit falls limitiert
export const KVG_KATALOG = [
  // ─── Arztbesuche ─────────────────────────────────────
  { key: 'hausarzt',       cat: 'arzt',    status: 'covered',  intervalKey: null },
  { key: 'spezialist',     cat: 'arzt',    status: 'covered',  intervalKey: null },
  { key: 'notfall',        cat: 'arzt',    status: 'covered',  intervalKey: null },
  { key: 'zweitmeinung',   cat: 'arzt',    status: 'covered',  intervalKey: null },

  // ─── Vorsorge & Screening ───────────────────────────
  { key: 'gynaeko',        cat: 'vorsorge', status: 'limited',  intervalKey: 'gynaeko3j' },
  { key: 'mammografie',    cat: 'vorsorge', status: 'limited',  intervalKey: 'mammografie2j' },
  { key: 'darmkrebs',      cat: 'vorsorge', status: 'limited',  intervalKey: 'darmkrebs10j' },
  { key: 'impfungen',      cat: 'vorsorge', status: 'covered',  intervalKey: 'impfBag' },
  { key: 'checkup',        cat: 'vorsorge', status: 'excluded', intervalKey: null },
  { key: 'augenarzt',      cat: 'vorsorge', status: 'excluded', intervalKey: null },

  // ─── Labor & Tests ──────────────────────────────────
  { key: 'bluttest',       cat: 'labor',   status: 'covered',  intervalKey: 'mitVerordnung' },
  { key: 'std',            cat: 'labor',   status: 'excluded', intervalKey: null },
  { key: 'schwangerschaft',cat: 'labor',   status: 'covered',  intervalKey: 'schwangerschaftFrei' },
  { key: 'genetik',        cat: 'labor',   status: 'limited',  intervalKey: 'mitVerordnung' },

  // ─── Medikamente ────────────────────────────────────
  { key: 'slMedi',         cat: 'medi',    status: 'covered',  intervalKey: null },
  { key: 'nichtSlMedi',    cat: 'medi',    status: 'excluded', intervalKey: null },
  { key: 'generika',       cat: 'medi',    status: 'covered',  intervalKey: 'generikaBonus' },

  // ─── Spital ─────────────────────────────────────────
  { key: 'spitalAllg',     cat: 'spital',  status: 'covered',  intervalKey: null },
  { key: 'spitalHalbpriv', cat: 'spital',  status: 'excluded', intervalKey: null },
  { key: 'ambulant',       cat: 'spital',  status: 'covered',  intervalKey: null },
  { key: 'reha',           cat: 'spital',  status: 'limited',  intervalKey: 'mitVerordnung' },

  // ─── Zähne ──────────────────────────────────────────
  { key: 'zahnarzt',       cat: 'dental',  status: 'excluded', intervalKey: null },
  { key: 'zahnUnfall',     cat: 'dental',  status: 'covered',  intervalKey: null },
  { key: 'kieferChirurgie',cat: 'dental',  status: 'limited',  intervalKey: 'mitVerordnung' },

  // ─── Therapien ──────────────────────────────────────
  { key: 'physio',         cat: 'therapie',status: 'covered',  intervalKey: 'physio9' },
  { key: 'ergo',           cat: 'therapie',status: 'covered',  intervalKey: 'mitVerordnung' },
  { key: 'psycho',         cat: 'therapie',status: 'covered',  intervalKey: 'psychoModell' },
  { key: 'chiropraktik',   cat: 'therapie',status: 'covered',  intervalKey: null },
  { key: 'akupunktur',     cat: 'therapie',status: 'limited',  intervalKey: 'mitVerordnung' },
  { key: 'homoeoDurch',    cat: 'therapie',status: 'limited',  intervalKey: 'aerztlich' },

  // ─── Hilfsmittel & Diverses ─────────────────────────
  { key: 'brille',         cat: 'divers',  status: 'limited',  intervalKey: 'brilleKinder' },
  { key: 'hoergeraet',     cat: 'divers',  status: 'limited',  intervalKey: 'mitVerordnung' },
  { key: 'transport',      cat: 'divers',  status: 'limited',  intervalKey: 'transport50' },
  { key: 'ausland',        cat: 'divers',  status: 'limited',  intervalKey: 'auslandNotfall' },
  { key: 'mutterschaft',   cat: 'divers',  status: 'covered',  intervalKey: 'mutterschaftFrei' },
  { key: 'spitex',         cat: 'divers',  status: 'covered',  intervalKey: null },
];

export const KVG_CATEGORIES = ['arzt', 'vorsorge', 'labor', 'medi', 'spital', 'dental', 'therapie', 'divers'];

// Belegbare internationale Vorsorge-Empfehlungen als ruhige Orientierung neben der
// KVG-Deckung (Faden 3-II). KEINE Angst-Differenz: bei diesen Screenings deckt die
// Grundversicherung den empfohlenen Rhythmus — beim Zervix-Screening empfiehlt die WHO
// sogar längere Intervalle als die Schweizer Praxis (entkräftet den „Pap-Mythos").
// Konsistente Referenz-Anker: KVG (Deckung, oben) + WHO + EU — aber EHRLICH pro Screening,
// nur Anker zeigen, die belegbar existieren. Darmkrebs: die WHO hat KEIN eigenes Screening-
// Intervall (who:false) → nicht erfinden, nur EU. Texte liegen in i18n
// (kvg.<key>Who / <key>Eu / <key>Synthese / <key>Quelle).
// Quellen: WHO-Leitlinie 2021 (Zervix), WHO/ECIBC (Mammografie), Europäischer Kodex gegen Krebs 5. Aufl.
export const VORSORGE_EMPFEHLUNGEN = {
  gynaeko:     { who: true,  eu: true },
  mammografie: { who: true,  eu: true },
  darmkrebs:   { who: false, eu: true },
};

// Belegbare „Was genau gedeckt ist"-Details für Einträge, deren Note zu knapp ist
// (Faden 3-II). Wert = Anzahl Detail-Zeilen in i18n (kvg.<key>Detail1..N + <key>DetailQuelle).
// Gleiche einklappbare Mechanik wie die WHO/EU-Empfehlung, ruhige Grunddichte.
// Quellen: KVG/KLV Art. 13–14 (Schwangerschaft), Schweizerischer Impfplan (Impfungen).
export const KVG_DETAILS = {
  schwangerschaft: 3,
  impfungen: 3,
  transport: 3,
  ausland: 3,
};

// Kantone OHNE organisiertes Brustkrebs-Früherkennungsprogramm (Faden 3-II/3).
// „Organisiert" = der Kanton lädt Frauen 50–74 per Brief ein; im Programm übernimmt die
// Grundversicherung die Kosten OHNE Franchise, es bleibt nur der Selbstbehalt von 10 %
// (KVG Art. 64 Abs. 6). Wo es fehlt, organisiert man die Vorsorge selbst (opportunistisch,
// nach ärztlicher Überweisung) — dann wird die Franchise erhoben.
// Stand 07.2026 nach Swiss Cancer Screening (nationale Dachorganisation): 18 Kantone MIT
// Programm (inkl. LU), 8 OHNE (Liste unten). Ändert sich laufend → Live-Link im UI-Text.
// Quelle: swisscancerscreening.ch (Angebote nach Kanton).
// Nachgeprüft 29.11.2026 (curl, Seite «Letzte Änderung: 17.11.2026»): unter «Früherkennungsprogramme Brustkrebs»
// stehen AG, AR, AI, Beider Basel, BEJUNE (Berner Jura, JU, NE), Bern ohne Berner Jura, FR, GE, GR, LU, SO, SG,
// TG, TI, VD, VS — also weiterhin 18 Kantone mit Programm, dieselben 8 ohne. Ob 2027 ein Kanton startet, sagt
// die Seite nicht; darum bleibt die Prüffrist am Jahr des Stands.
export const MAMMO_KANTONE_OHNE_PROGRAMM = ['ZH', 'ZG', 'SZ', 'UR', 'OW', 'NW', 'GL', 'SH'];
export const MAMMO_GEO_STAND = '11.2026';
export const MAMMO_GEO_URL = 'https://www.swisscancerscreening.ch/de/angebote-in-ihrem-kanton';

// Empfohlenes Intervall in Monaten für den opt-in persönlichen Abgleich (Faden 3-II/2).
// = KVG-gedeckter / CH-klinischer Rhythmus (konkret + belegbar). Der „liegt länger
// zurück"-Hinweis ist nie aggressiver als dieser Wert (dignity-first; der WHO/EU-Kontext
// — z. T. längere Intervalle — steht weiter oben im Empfehlungsblock).
export const VORSORGE_INTERVAL_MONATE = {
  gynaeko: 36,
  mammografie: 24,
  darmkrebs: 120,
};
