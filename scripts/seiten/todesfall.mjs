// ─── Hintergrundseite: Wenn jemand stirbt ────────────────────────────────────
//
// Entscheid Stebler Studios, 06.12.2026 («ja bitte» auf die sechs Empfehlungen im
// Konzept docs/entscheide/erklaerseite-todesfall-2026-12.md): eigene Seite, Adresse
// /todesfall/, dieser Titel, jetzt bauen mit der heutigen Regel und einer Prüffrist,
// keine Kantonskarte, Teil «Was endet, was weiterläuft» bleibt.
//
// Warum eine Hintergrundseite (wie /krankenkasse/, /politsystem/) und nicht eine
// Erklärseite in scripts/seiten-inhalt.mjs: Erklärseiten müssen in allen fünf
// Sprachen gleich gebaut sein (erklaerseitenSprachen.test.js). Für ein Thema mit
// Erbrecht und Fristen wollen wir keine ungelesene Übersetzung, auch nicht mit
// noindex. Hintergrundseiten sind nur Deutsch, belegen jede Aussage mit einer
// nummerierten Quelle und haben `pruefenBis`. Genau das braucht diese Seite.
//
// Diese Seite nennt KEINE Beträge in Franken. Fristen und Altersgrenzen stehen im
// Bundesrecht und gelten überall gleich; sie stehen hier mit Artikel.
//
// `pruefenBis`: Die Reform der Hinterlassenenrenten (Geschäft 24.078) liegt Ende
// 2026 in der Kommission des Ständerats. Nach jeder Session gegen den Stand lesen;
// wird src/__tests__/todesfallSeite.test.js rot, Teil 5 und `stand` nachführen.
//
// Geprüft vor dem Bau (06.12.2026, alle gegen den Fedlex-Volltext, Fassungen im
// Konzept): rechts-pruefer (ZGB), swiss-precision-pruefer (AHVG, ATSG, BVG, BVV 3,
// UVG, ELG, OR, DBG, KVG, ZStV), link-checker (alle Links, Fedlex per SPARQL).
// Weggelassen, weil nicht belegt: Bankpraxis, wer die Bestattung zahlen muss,
// Prämienabrechnung der Krankenkasse, Erbschaftssteuer je Kanton, PartG.
// ─────────────────────────────────────────────────────────────────────────────

import { appBeispiel } from '../seiten-ziele.mjs';

export const TODESFALL = {
  pfad: 'todesfall',
  titel: 'Wenn jemand stirbt: was jetzt zu regeln ist',
  kicker: 'Todesfall',
  brotkrume: 'Todesfall',
  beschreibung:
    'Was in den ersten Tagen nach einem Todesfall wirklich eilt, wer erbt, welche Fristen zählen und welche Renten Hinterbliebene erhalten können. Ruhig erklärt.',
  stand: 'keine Beträge auf dieser Seite. Gesetze in der Fassung vom 1. Januar 2027, gelesen im Dezember 2026. Die Reform der Witwen- und Witwerrenten ist im Parlament hängig (Stand Dezember 2026).',
  pruefenBis: '2027-06-30',
  schichten: true,
  zahlen: () => ({}),
  bloecke: {},
  bilderQuelle: 'scripts/seiten/todesfall.mjs (keine Zahlen, keine Bilder)',
  inhaltsverzeichnis: true,
  inhaltTitel: 'Sieben Teile',
  // Bereichsfarbe Basis (Apfel, «person» in src/data/lebensbereiche.js), wie die
  // App-Seite Todesfall im Lebensbereich Familie → Kapitel Basis. Die Variablen
  // heissen im gemeinsamen Stil --heidel*; hier werden nur ihre Werte ersetzt.
  stilZusatz: `
    :root{ --heidel:#5A7868; --heidel-text:#4E6A5B; --heidel-hauch:#E6EDE9 }
    @media (prefers-color-scheme: dark){ :root{ --heidel:#7E9F8C; --heidel-text:#9DBBA9; --heidel-hauch:#2B302D } }`,
  hinweis:
    'Orientierung, keine Rechtsberatung. Bei Schulden im Nachlass fragen Sie vor Ablauf der Fristen die zuständige Stelle.',
  vorbehalt:
    'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechtsberatung</strong>. Sie vereinfacht und lässt Ausnahmen weg. Massgebend sind die Gesetze in ihrer geltenden Fassung, das Reglement der eigenen Pensionskasse und die Auskunft der zuständigen Stelle. Wer im Einzelfall unsicher ist, besonders bei Schulden, einem Testament oder Streit unter Erben, lässt sich beraten, etwa bei einem Notariat, einer Beratungsstelle oder der Behörde, die im Kanton für Erbschaften zuständig ist.',
  vorspann:
    'Wenn ein nahestehender Mensch stirbt, scheint vieles auf einmal zu kommen. Das meiste hat Zeit. Diese Seite zeigt, was in den ersten Tagen geschehen muss, wer erbt, welche Fristen wichtig sind und welche Renten Hinterbliebene erhalten können.',
  abschnitte: [
    {
      id: 'erste-tage',
      titel: '1. Die ersten Tage: was wirklich eilt',
      bild: `<ol class="zeit kern" role="list" aria-label="Was wann ansteht">
        <li><span class="jahr">Zwei Tage</span><span class="was">den Tod dem Zivilstandsamt melden; im Spital oder Heim macht das die Einrichtung</span></li>
        <li><span class="jahr">Sofort</span><span class="was">ein gefundenes Testament der Behörde abgeben</span></li>
        <li><span class="jahr">Ein Monat</span><span class="was">wenn nötig das öffentliche Inventar verlangen</span></li>
        <li><span class="jahr">Drei Monate</span><span class="was">wenn nötig die Erbschaft ausschlagen</span></li>
      </ol>`,
      kurz: 'Eilig sind nur zwei Dinge: den Tod melden und ein gefundenes Testament abgeben. Alles andere hat Zeit. [[q:zstv]] [[q:zgb]]',
      wege: [
        { href: appBeispiel('bestattung'), text: 'Bestattung organisieren (App)' },
        { href: appBeispiel('briefe'), text: 'Brief: einen Todesfall mitteilen (App)' },
      ],
      html: `
        <p>Der Tod muss innert zwei Tagen dem Zivilstandsamt gemeldet werden. Im Spital oder Heim macht das die Einrichtung. Sonst sind die Angehörigen oder die Personen verpflichtet, die beim Tod dabei waren. Sie können jemanden schriftlich damit beauftragen, zum Beispiel das Bestattungsinstitut. Zuständig ist das Zivilstandsamt des Ortes, an dem der Tod eingetreten ist. [[q:zstv]]</p>
        <p>Wer ein Testament findet, muss es sofort der zuständigen Behörde abgeben, auch wenn es ungültig scheint. [[q:zgb]]</p>
        <p>Bei der Arbeit stehen Ihnen die «üblichen freien Stunden und Tage» zu. Wie viele das sind, steht oft im Arbeitsvertrag oder im Gesamtarbeitsvertrag; das Gesetz legt keine Zahl fest. [[q:or]]</p>
        <p>Renten, Versicherungen, Bank und Wohnung haben Zeit. Sie müssen in diesen Tagen nicht alles allein tragen.</p>`,
    },
    {
      id: 'wer-erbt',
      titel: '2. Wer erbt, wenn kein Testament da ist',
      bild: `<div class="kern">
        <p class="unter" id="staemme">Wer erbt, in dieser Reihenfolge:</p>
        <ol class="zeit" role="list" aria-labelledby="staemme">
          <li><span class="jahr">Zuerst</span><span class="was">die Kinder, Enkel und Urenkel</span></li>
          <li><span class="jahr">Sonst</span><span class="was">die Eltern, Geschwister und deren Kinder</span></li>
          <li><span class="jahr">Sonst</span><span class="was">die Grosseltern und ihre Nachkommen</span></li>
        </ol>
        <p class="unter">Daneben erbt, wenn es sie gibt, die Ehepartnerin, der Ehepartner oder die eingetragene Partnerin, der eingetragene Partner.</p>
      </div>`,
      kurz: 'Ohne Testament erben die Familie und die Ehepartnerin oder der Ehepartner. Wer ohne Trauschein zusammenlebt, erbt nichts. [[q:zgb]]',
      wege: [{ href: '#fristen', text: 'Annehmen oder ausschlagen' }],
      html: `
        <p>Zuerst erben die Nachkommen. Gibt es keine, erben die Eltern und ihre Nachkommen, also auch Geschwister, Nichten und Neffen. Gibt es auch diese nicht, erben die Grosseltern und ihre Nachkommen. Weiter geht das Erbrecht der Verwandten nicht. Gibt es keine Erben, erbt der Kanton oder die Gemeinde. [[q:zgb]]</p>
        <p>Eine Ehefrau, ein Ehemann, eine eingetragene Partnerin oder ein eingetragener Partner erbt neben den Nachkommen die Hälfte, neben den Eltern und ihren Nachkommen drei Viertel, sonst alles. [[q:zgb]]</p>
        <p class="merke"><strong>Ohne Trauschein:</strong> Wer unverheiratet zusammenlebt, erbt von Gesetzes wegen nichts. Etwas erhalten kann die Partnerin oder der Partner nur mit einem Testament oder einem Erbvertrag. [[q:zgb]]</p>
        <p>Bei Ehepaaren wird zuerst das Vermögen aus der Ehe geteilt, erst danach wird geerbt. Ohne Ehevertrag steht jedem Ehegatten die Hälfte dessen zu, was der andere während der Ehe erspart hat. Das Gesetz nennt das den Vorschlag. [[q:zgb]]</p>
        <p>Ein Testament kann die Verteilung ändern, aber nicht unter die Pflichtteile. Pflichtteile haben nur die Nachkommen und die Ehepartnerin, der Ehepartner oder die eingetragene Partnerin, der eingetragene Partner. Ein Pflichtteil ist die Hälfte des gesetzlichen Erbteils. Die Eltern haben seit einer Änderung des Gesetzes keinen Pflichtteil mehr. [[q:zgb]]</p>`,
    },
    {
      id: 'fristen',
      titel: '3. Annehmen oder ausschlagen: die wichtigen Fristen',
      bild: `<ul class="irrtum kern" role="list">
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Wer erbt, muss nichts tun.</span><span class="richtig"><span class="sr-only">Richtig: </span>Stimmt. Dann erbt man aber auch die Schulden.</span></li>
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Ein öffentliches Inventar schützt vor den Schulden.</span><span class="richtig"><span class="sr-only">Richtig: </span>Es schafft Übersicht. Wer danach annimmt, haftet für die aufgelisteten Schulden weiter.</span></li>
      </ul>`,
      kurz: 'Wer erbt, erbt auch die Schulden. Ausschlagen ist innert drei Monaten möglich; vorher nichts aus der Erbschaft für sich nehmen. [[q:zgb]]',
      wege: [
        { href: appBeispiel('todesfall'), text: 'Frist in den Kalender eintragen (App)' },
        { href: appBeispiel('schulden'), text: 'Schulden ordnen (App)' },
      ],
      html: `
        <p>Mit dem Tod geht die Erbschaft von selbst auf die Erben über, mit dem Vermögen und mit den Schulden. Die Schulden werden zu Schulden der Erben. Jede Erbin und jeder Erbe haftet für den ganzen Betrag, auch mit dem eigenen Geld. [[q:zgb]]</p>
        <h3>Ausschlagen</h3>
        <p>Wer die Erbschaft nicht will, kann sie innert drei Monaten ausschlagen. Für die gesetzlichen Erben beginnt die Frist, wenn sie vom Tod erfahren. Für Erben aus einem Testament beginnt sie mit der amtlichen Mitteilung. Wurde ein Sicherungsinventar aufgenommen, beginnt sie erst, wenn den Erben mitgeteilt wird, dass es abgeschlossen ist. Die Erklärung geht mündlich oder schriftlich an die zuständige Behörde, ohne Bedingung und ohne Vorbehalt. [[q:zgb]]</p>
        <p>War beim Tod amtlich festgestellt oder offensichtlich, dass die verstorbene Person ihre Schulden nicht zahlen konnte, wird vermutet, dass die Erben ausschlagen. Sicherer ist trotzdem eine ausdrückliche Erklärung. [[q:zgb]]</p>
        <p class="merke"><strong>Vorsicht vor Ablauf der Frist:</strong> Wer sich in die Erbschaft einmischt, mehr tut, als sie zu verwalten, oder Sachen daraus für sich nimmt oder versteckt, kann nicht mehr ausschlagen. Zum Beispiel: Geld vom Konto der verstorbenen Person für sich verwenden. [[q:zgb]]</p>
        <h3>Wenn unklar ist, ob Schulden da sind</h3>
        <p>Innert eines Monats kann man das öffentliche Inventar verlangen, eine amtliche Liste von Vermögen und Schulden. Es gilt dann für alle Erben. Ist die Liste fertig, bleibt ein Monat, um zu entscheiden: ausschlagen, unter öffentlichem Inventar annehmen oder die amtliche Liquidation verlangen. Wer nichts erklärt, hat unter Inventar angenommen. Auch dann haftet man für die aufgelisteten Schulden mit dem eigenen Geld. [[q:zgb]]</p>
        <p>Aus wichtigen Gründen kann die Behörde die Fristen verlängern. [[q:zgb]] Welche Behörde zuständig ist, ist je nach Kanton verschieden: ein Erbschaftsamt, ein Gericht, ein Notariat oder die Gemeinde. Bei möglichen Schulden im Nachlass fragen Sie dort, bevor eine Frist abläuft.</p>`,
    },
    {
      id: 'testament',
      titel: '4. Testament, Erbbescheinigung und Erbengemeinschaft',
      bild: `<ol class="zeit kern" role="list" aria-label="Vom Testament zur Teilung">
        <li><span class="jahr">Abgeben</span><span class="was">das Testament bei der Behörde</span></li>
        <li><span class="jahr">Eröffnen</span><span class="was">die Behörde tut das innert eines Monats</span></li>
        <li><span class="jahr">Ausweisen</span><span class="was">mit der Erbbescheinigung</span></li>
        <li><span class="jahr">Teilen</span><span class="was">gemeinsam, oder auf Verlangen einer Erbin, eines Erben</span></li>
      </ol>`,
      kurz: 'Bis zur Teilung gehört der Nachlass allen Erben zusammen, und sie entscheiden gemeinsam. [[q:zgb]]',
      wege: [{ href: '#fragen', text: 'Häufige Fragen' }],
      html: `
        <p>Die Behörde eröffnet ein Testament innert eines Monats, nachdem es abgegeben wurde. [[q:zgb]]</p>
        <p>Mit der Erbbescheinigung weisen sich die Erben aus. Das Gesetz regelt sie für Erben aus einem Testament; wie gesetzliche Erben eine erhalten, regelt der Kanton. Fragen Sie bei der Gemeinde oder einem Notariat nach. [[q:zgb]]</p>
        <p>Bis zur Teilung gehört der Nachlass allen Erben zusammen. Sie entscheiden gemeinsam darüber. Jede Erbin und jeder Erbe kann jederzeit verlangen, dass geteilt wird, ausser ein Vertrag oder das Gesetz sieht etwas anderes vor. [[q:zgb]]</p>
        <p>Ein Testament für sich selbst schreiben ist ein anderes Thema. Es gehört zur eigenen Vorsorge, nicht zu dieser Seite.</p>`,
    },
    {
      id: 'renten',
      titel: '5. Renten für Hinterbliebene',
      bild: `<div class="kern">
        <p class="unter" id="saeulen">Wer etwas zahlen kann:</p>
        <ul class="chips" role="list" aria-labelledby="saeulen">
          <li>AHV</li><li>Pensionskasse</li><li>Säule 3a</li><li>Unfallversicherung, bei einem Unfall</li><li>Ergänzungsleistungen, wenn das Geld nicht reicht</li>
        </ul>
      </div>`,
      kurz: 'Hinterbliebene können Renten der AHV und der Pensionskasse erhalten. Kinder erhalten eine Waisenrente. Anmelden müssen Sie sich selbst. [[q:ahvg]] [[q:bvg]]',
      wege: [
        { href: appBeispiel('vorsorge'), text: 'Vorsorge ansehen (App)' },
        { href: appBeispiel('situationen'), text: 'Situation Halbwaise (App)' },
        { href: '/ergaenzungsleistungen/', text: 'Ergänzungsleistungen' },
      ],
      html: `
        <h3>AHV</h3>
        <p>Eine Witwen- oder Witwerrente gibt es, wenn bei der Verwitwung Kinder da sind. Eine Witwe erhält sie auch ohne Kinder, wenn sie dann mindestens 45 Jahre alt und mindestens fünf Jahre verheiratet war. [[q:ahvg]] Eine eingetragene Partnerin oder ein eingetragener Partner wird wie ein Witwer behandelt. [[q:atsg]] Kinder erhalten eine Waisenrente bis 18, in Ausbildung bis 25. Sind beide Eltern gestorben, gibt es zwei Waisenrenten. Jede ordentliche Rente setzt voraus, dass die verstorbene Person mindestens ein volles Jahr Beiträge hat. [[q:ahvg]] Mit einer neuen Heirat endet die Witwen- oder Witwerrente; die Waisenrenten laufen weiter. Angemeldet wird bei der Ausgleichskasse, bei der die verstorbene Person zuletzt Beiträge bezahlt hat. [[q:merkblatt]]</p>
        <p class="merke"><strong>Eine Reform ist im Parlament hängig.</strong> Der Bundesrat will die Witwen- und Witwerrenten neu regeln. Bis dahin gilt für Witwer mit Kindern eine Übergangsregelung. Diese Seite nennt die heutige Regel; ob und wann sich etwas ändert, ist noch nicht entschieden. [[q:bsvReform]]</p>
        <h3>Pensionskasse</h3>
        <p>Leistungen gibt es, wenn die verstorbene Person beim Tod in einer Pensionskasse versichert war oder von ihr eine Rente bezog. Der überlebende Ehegatte erhält eine Rente, wenn er für den Unterhalt mindestens eines Kindes aufkommen muss, oder wenn er älter als 45 Jahre ist und die Ehe mindestens fünf Jahre gedauert hat. Sonst erhält er einmal eine Abfindung in der Höhe von drei Jahresrenten. Für eingetragene Partnerschaften gilt das gleich. Kinder erhalten eine Waisenrente. [[q:bvg]]</p>
        <p>Lebenspartnerinnen und Lebenspartner ohne Trauschein erhalten nur etwas, wenn das Reglement der Pensionskasse es vorsieht. Auch dann nur, wenn das Paar in den letzten fünf Jahren ununterbrochen zusammengelebt hat oder die Person für gemeinsame Kinder aufkommen muss. Die Leistungen beginnen frühestens, wenn kein voller Lohn mehr weiterbezahlt wird. [[q:bvg]] Fragen Sie bei der Pensionskasse nach, was bei Ihnen gilt.</p>
        <h3>Unfallversicherung</h3>
        <p>War die verstorbene Person obligatorisch gegen Unfall versichert und starb sie an den Folgen eines Unfalls, haben Ehegatte und Kinder Anspruch auf Renten der Unfallversicherung. Diese werden mit den Renten der AHV und IV abgestimmt. Für Witwer gelten engere Voraussetzungen als für Witwen. [[q:uvg]]</p>
        <h3>Säule 3a</h3>
        <p>Das Guthaben der Säule 3a geht in einer festen Reihenfolge an die Begünstigten. Unter den Bedingungen von oben können auch Lebenspartnerinnen und Lebenspartner dazugehören. Innerhalb dieser Reihenfolge kann die versicherte Person einiges selbst festlegen. [[q:bvv3]]</p>
        <h3>Wenn das Geld nicht reicht</h3>
        <p>Wer eine Witwen-, Witwer- oder Waisenrente bezieht, kann Ergänzungsleistungen erhalten. [[q:elg]] Das ist ein gesetzlicher Anspruch, kein Entgegenkommen. Mehr dazu auf der Seite <a href="/ergaenzungsleistungen/">Ergänzungsleistungen</a>.</p>`,
    },
    {
      id: 'was-endet',
      titel: '6. Was endet, was weiterläuft',
      bild: `<div class="kern">
        <p class="unter" id="endet">Daran denken, ohne Eile:</p>
        <ul class="chips" role="list" aria-labelledby="endet">
          <li>Lohn</li><li>Miete</li><li>Steuern</li><li>Krankenkasse</li>
        </ul>
      </div>`,
      kurz: 'Der Lohn läuft noch ein bis zwei Monate weiter, wenn Ehegatte oder minderjährige Kinder da sind. Die Miete können die Erben vorzeitig kündigen. [[q:or]]',
      wege: [{ href: '/steuern/', text: 'Steuern' }],
      html: `
        <h3>Lohn</h3>
        <p>Das Arbeitsverhältnis endet mit dem Tod der angestellten Person. Die Arbeitgeberin zahlt den Lohn noch einen Monat weiter, nach fünf Dienstjahren zwei Monate, gerechnet ab dem Todestag. Voraussetzung ist, dass die verstorbene Person einen Ehegatten, eine eingetragene Partnerin, einen eingetragenen Partner oder minderjährige Kinder hinterlässt. Gibt es niemanden davon, gilt das für Personen, die sie unterstützen musste und unterstützt hat. [[q:or]]</p>
        <h3>Miete</h3>
        <p>Die Erben können den Mietvertrag mit der gesetzlichen Frist auf den nächsten gesetzlichen Termin kündigen. Für Wohnungen sind das drei Monate. [[q:or]] Haben Ehegatten die Wohnung gemeinsam gemietet, kann anderes gelten; fragen Sie dann nach.</p>
        <h3>Steuern</h3>
        <p>Die Steuerpflicht endet mit dem Tod. Die Erben treten in die Rechte und Pflichten der verstorbenen Person ein. Für ihre noch offenen Steuern haftet jede Erbin und jeder Erbe für den ganzen Betrag, aber nur bis zur Höhe des eigenen Erbteils, einschliesslich dessen, was sie oder er schon zu Lebzeiten erhalten hat. So regelt es das Gesetz über die direkte Bundessteuer. [[q:dbg]] Ob zusätzlich eine Erbschaftssteuer anfällt, regelt jeder Kanton selbst. Fragen Sie beim kantonalen Steueramt nach.</p>
        <h3>Krankenkasse</h3>
        <p>Die obligatorische Krankenversicherung endet mit dem Tod, weil die Pflicht zur Versicherung endet. [[q:kvg]] Melden Sie den Todesfall der Krankenkasse.</p>`,
    },
    {
      id: 'fragen',
      titel: '7. Häufige Fragen',
      bild: '',
      kurz: 'Sechs Fragen, die oft gestellt werden, mit kurzen Antworten.',
      wege: [{ href: '#erste-tage', text: 'Zurück zu den ersten Tagen' }],
      html: `
        <h3>Muss ich die Schulden der verstorbenen Person bezahlen?</h3>
        <p>Ja, wenn Sie die Erbschaft annehmen. Sie können sie ausschlagen, unter öffentlichem Inventar annehmen oder die amtliche Liquidation verlangen; die Liquidation geht nicht, solange eine Miterbin oder ein Miterbe annimmt. Wer ausschlägt, haftet nur in Ausnahmen, etwa für grössere Zuwendungen aus den letzten fünf Jahren vor dem Tod. [[q:zgb]]</p>
        <h3>Erbt meine Partnerin, mein Partner ohne Trauschein?</h3>
        <p>Nein, nur mit einem Testament oder einem Erbvertrag. [[q:zgb]] Eine Witwen- oder Witwerrente der AHV gibt es ohne Ehe oder eingetragene Partnerschaft nicht. [[q:ahvg]] Pensionskasse und Säule 3a können etwas vorsehen, nur unter den Bedingungen in Teil 5. [[q:bvg]] [[q:bvv3]]</p>
        <h3>Darf ich mit dem Geld der verstorbenen Person die Bestattung bezahlen?</h3>
        <p>Das Gesetz sagt das nicht ausdrücklich. Es erlaubt, die Erbschaft zu verwalten, und es zählt die Kosten des Begräbnisses zu dem, was die Erbschaft belastet. Ob eine Zahlung im Einzelfall noch Verwaltung ist, kann von ihrer Höhe abhängen. [[q:zgb]] Könnte die Erbschaft überschuldet sein, fragen Sie vor dem Zahlen die zuständige Behörde.</p>
        <h3>Wie viel Zeit habe ich?</h3>
        <p>Ein öffentliches Inventar muss innert eines Monats verlangt werden, ausschlagen kann man innert drei Monaten. [[q:zgb]] Vieles andere hat Zeit. Fragen Sie im Zweifel bei der Stelle nach.</p>
        <h3>Wer zahlt die Bestattung?</h3>
        <p>Meist wird sie aus der Erbschaft bezahlt; das Gesetz rechnet die Kosten des Begräbnisses der Erbschaft zu. [[q:zgb]] Was die Gemeinde übernimmt, ist je nach Kanton und Gemeinde verschieden. Fragen Sie dort nach.</p>
        <h3>Wo melde ich die Hinterlassenenrente an?</h3>
        <p>Bei der Ausgleichskasse, bei der die verstorbene Person zuletzt AHV-Beiträge bezahlt hat. Hat sie keine bezahlt, bei der kantonalen Ausgleichskasse oder ihrer Zweigstelle. Dafür gibt es ein Anmeldeformular. [[q:merkblatt]]</p>`,
    },
  ],
  // Externe Quellen als nummerierte Belege ([[q:schluessel]] im Text). Fedlex rendert
  // im Browser: Der Link zeigt auf den Erlass, die Artikel stehen in `belegt`.
  // Links am 06.12.2026 geprüft (link-checker: Fedlex-ELI per SPARQL zur SR-Nummer
  // aufgelöst; Merkblatt 3.03 .d/.f/.i/.e je 200 PDF, Gegenprobe /p/99.99.d 404; BSV
  // 200). ATSG-Link wie in der App (de.js, [[ATSG Art. 13a|…]]).
  quellen: [
    { key: 'zstv', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 211.112.2', titel: 'Zivilstandsverordnung (ZStV)', url: 'https://www.fedlex.admin.ch/eli/cc/2004/362/de', belegt: 'Art. 20a Abs. 1 (Ort der Beurkundung), 34a (wer den Tod meldet, Vollmacht), 35 Abs. 1 (innert zwei Tagen)', amtlich: true },
    { key: 'zgb', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 210', titel: 'Schweizerisches Zivilgesetzbuch (ZGB)', url: 'https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de', belegt: 'Art. 215 (Vorschlag), 457 bis 460 und 466 (gesetzliche Erben), 462 (Ehegatte, eingetragene Partnerschaft), 470 und 471 (Pflichtteile), 474 Abs. 2 (Begräbniskosten), 556 Abs. 1 und 557 Abs. 1 (Testament abgeben, eröffnen), 559 (Erbbescheinigung), 560 und 603 Abs. 1 (Übergang, Haftung), 566 bis 568, 570, 571 Abs. 2, 576 (Ausschlagung, Fristen), 579 (Haftung trotz Ausschlagung), 580, 587 bis 589 (öffentliches Inventar), 593 (amtliche Liquidation), 602 und 604 Abs. 1 (Erbengemeinschaft, Teilung)', amtlich: true },
    { key: 'or', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 220', titel: 'Obligationenrecht (OR)', url: 'https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de', belegt: 'Art. 266c (Kündigungsfrist Wohnung), 266i (Tod der Mieterin, des Mieters), 329 Abs. 3 (freie Tage), 338 (Tod der Arbeitnehmerin, des Arbeitnehmers)', amtlich: true },
    { key: 'ahvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.10', titel: 'Bundesgesetz über die Alters- und Hinterlassenenversicherung (AHVG)', url: 'https://www.fedlex.admin.ch/eli/cc/63/837_843_843/de', belegt: 'Art. 23 und 24 Abs. 1 (Witwen- und Witwerrente), 25 (Waisenrente), 29 Abs. 1 (ein volles Beitragsjahr)', amtlich: true },
    { key: 'atsg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 830.1', titel: 'Bundesgesetz über den Allgemeinen Teil des Sozialversicherungsrechts (ATSG)', url: 'https://www.fedlex.admin.ch/eli/cc/2002/510/de', belegt: 'Art. 13a Abs. 2 (eingetragene Partnerschaft wie Witwer)', amtlich: true },
    { key: 'merkblatt', herausgeber: 'Informationsstelle AHV/IV', titel: 'Merkblatt 3.03 «Hinterlassenenrenten der AHV»', datum: 'Stand 1.1.2026', url: 'https://www.ahv-iv.ch/p/3.03.d', belegt: 'ein volles Beitragsjahr, Übergangsregelung für Witwer mit Kindern, Ende der Witwen- und Witwerrente bei neuer Heirat, Anmeldung bei der Ausgleichskasse der letzten Beiträge (Ziffern 3, 7, 9)', amtlich: true },
    { key: 'bsvReform', herausgeber: 'Bundesamt für Sozialversicherungen', titel: 'Anpassung der Witwen- und Witwerrenten', datum: 'gelesen 07.12.2026', url: 'https://www.bsv.admin.ch/de/anpassung-witwen-witwerrenten', belegt: 'Übergangsregelung für Witwer mit Kindern seit dem Urteil des Europäischen Gerichtshofs für Menschenrechte, Botschaft vom Oktober 2024, Beratung im Parlament (Geschäft 24.078; Ende 2026 in der Kommission des Ständerats)', amtlich: true },
    { key: 'bvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.40', titel: 'Bundesgesetz über die berufliche Alters-, Hinterlassenen- und Invalidenvorsorge (BVG)', url: 'https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de', belegt: 'Art. 18 (Voraussetzung), 19 und 19a (Ehegatte, eingetragene Partnerschaft), 20 (Waisen), 20a (weitere Begünstigte), 22 Abs. 1 (Beginn)', amtlich: true },
    { key: 'uvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 832.20', titel: 'Bundesgesetz über die Unfallversicherung (UVG)', url: 'https://www.fedlex.admin.ch/eli/cc/1982/1676_1676_1676/de', belegt: 'Art. 28 bis 31 (Hinterlassenenrenten, Witwer Art. 29 Abs. 3, Abstimmung mit AHV und IV Art. 31 Abs. 4)', amtlich: true },
    { key: 'bvv3', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.461.3', titel: 'Verordnung über die steuerliche Abzugsberechtigung für Beiträge an anerkannte Vorsorgeformen (BVV 3)', url: 'https://www.fedlex.admin.ch/eli/cc/1985/1778_1778_1778/de', belegt: 'Art. 2 (Begünstigte und ihre Reihenfolge)', amtlich: true },
    { key: 'elg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.30', titel: 'Bundesgesetz über Ergänzungsleistungen zur AHV und IV (ELG)', url: 'https://www.fedlex.admin.ch/eli/cc/2007/804/de', belegt: 'Art. 4 Abs. 1 (Ergänzungsleistungen zu Hinterlassenenrenten)', amtlich: true },
    { key: 'dbg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 642.11', titel: 'Bundesgesetz über die direkte Bundessteuer (DBG)', url: 'https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de', belegt: 'Art. 8 Abs. 2 (Ende der Steuerpflicht), 12 Abs. 1 (Erben: solidarisch bis zur Höhe der Erbteile, mit Vorempfängen)', amtlich: true },
    { key: 'kvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 832.10', titel: 'Bundesgesetz über die Krankenversicherung (KVG)', url: 'https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de', belegt: 'Art. 5 Abs. 3 (Ende der Versicherung)', amtlich: true },
  ],
  quellenHinweis:
    'Maloja Plana steht mit diesen Stellen in keiner Verbindung; die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung. Alle Quellen sind Gesetze des Bundes oder Seiten von Bundesstellen.',
  // Am Volltext geprüft am 06.12.2026 (Fedlex-Filestore und SPARQL): ZGB 1.7.2026 und 1.1.2027,
  // AHVG und DBG und ELG 1.1.2026 und 1.1.2027, BVG 1.1.2025 und 1.1.2027, OR 1.10.2026,
  // UVG 1.1.2026, KVG 1.7.2026, ZStV und BVV 3 1.1.2025, ATSG 1.1.2024.
  gesetze: 'ZGB Art. 215, 457 bis 460, 462, 466, 470, 471, 474, 556, 557, 559, 560, 566 bis 568, 570, 571, 576, 579, 580, 587 bis 589, 593, 602 bis 604; ZStV Art. 20a, 34a, 35; OR Art. 266c, 266i, 329, 338; AHVG Art. 23 bis 25, 29; ATSG Art. 13a; BVG Art. 18 bis 20a, 22; BVV 3 Art. 2; UVG Art. 28 bis 31; ELG Art. 4; DBG Art. 8, 12; KVG Art. 5.',
  eigeneRechnungen: [
    'Keine. Diese Seite rechnet nichts und nennt keine Beträge. Wie hoch eine Rente ist, rechnet die Ausgleichskasse oder die Pensionskasse aus.',
  ],
};
