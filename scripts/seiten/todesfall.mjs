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
// Zwei Prüfdaten, beide in src/__tests__/todesfallSeite.test.js:
//   `pruefenBis`: Die Reform der Hinterlassenenrenten (Geschäft 24.078) liegt Ende
//     2026 in der Kommission des Ständerats; die Debatte im Rat kann in der
//     Frühjahrssession 2027 kommen. Danach Teil 5 (AHV und Unfallversicherung) und
//     `stand` gegen den neuen Stand lesen, dann das Datum verlängern.
//   `merkblattPruefenBis`: Um den 1.1.2027 erscheint meist ein neues Merkblatt 3.03,
//     und der Link zeigt dann still darauf. Ziffern 3, 7, 9 und «Auf einen Blick»
//     nachlesen, `datum` der Quelle nachführen.
//
// Geprüft (alle gegen den Fedlex-Volltext, Fassungen unten bei `gesetze`):
//   06.12.2026 am Konzept, 07.12.2026 am fertigen Text: rechts-pruefer (ZGB, OR),
//   swiss-precision-pruefer (AHVG, ATSG, BVG, BVV 3, UVG, ELG, OR, DBG, KVG, ZStV,
//   Merkblatt 3.03, Parlament 24.078), copy-pruefer (Ton), link-checker (Links).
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
    'Was nach einem Todesfall wirklich eilt, wer erbt, welche zwei Fristen zählen und welche Renten Hinterbliebene erhalten können. In sieben Teilen.',
  stand: 'keine Beträge auf dieser Seite. Gesetze in der im Dezember 2026 geltenden Fassung, ZGB, AHVG, BVG, DBG und ELG auch in der Fassung vom 1. Januar 2027. Die Reform der Witwen- und Witwerrenten ist im Parlament hängig (Stand Dezember 2026).',
  pruefenBis: '2027-03-31',
  merkblattPruefenBis: '2027-01-31',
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
    'Orientierung, keine Rechtsberatung. Bei möglichen Schulden in der Erbschaft fragen Sie vor Ablauf der Fristen die zuständige Stelle.',
  vorbehalt:
    'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechtsberatung</strong>. Sie vereinfacht und lässt Ausnahmen weg. Massgebend sind die Gesetze in ihrer geltenden Fassung, das Reglement der eigenen Pensionskasse und die Auskunft der zuständigen Stelle. Wer im Einzelfall unsicher ist, besonders bei Schulden, einem Testament oder Streit in der Familie, lässt sich beraten, etwa bei einem Notariat, einer Beratungsstelle oder der Behörde, die im Kanton für Erbschaften zuständig ist.',
  vorspann:
    'Wenn ein nahestehender Mensch stirbt, scheint vieles auf einmal zu kommen. Das meiste hat Zeit. Diese Seite zeigt, was in den ersten Tagen geschehen muss, wer erbt, welche zwei Fristen wichtig sind und welche Renten Hinterbliebene erhalten können. Wo «Ehepartnerin oder Ehepartner» steht, gilt dasselbe für eingetragene Partnerschaften, ausser es steht etwas anderes da.',
  abschnitte: [
    {
      id: 'erste-tage',
      titel: '1. Die ersten Tage: was wirklich eilt',
      bild: `<ol class="zeit kern" role="list" aria-label="Was wann ansteht">
        <li><span class="jahr">Zwei Tage</span> <span class="was">den Tod dem Zivilstandsamt melden; im Spital oder Heim macht das die Einrichtung</span></li>
        <li><span class="jahr">Sofort</span> <span class="was">ein gefundenes Testament der Behörde abgeben</span></li>
        <li><span class="jahr">Ein Monat</span> <span class="was">wenn nötig eine amtliche Liste der Schulden verlangen (öffentliches Inventar)</span></li>
        <li><span class="jahr">Drei Monate</span> <span class="was">wenn nötig die Erbschaft ausschlagen, also nicht annehmen</span></li>
      </ol>`,
      kurz: 'Eilig sind nur zwei Dinge: den Tod melden und ein gefundenes Testament abgeben. Alles andere hat mehr Zeit; zwei Fristen stehen in Teil 3. [[q:zstv]] [[q:zgb]]',
      wege: [
        { href: appBeispiel('bestattung'), text: 'Bestattung organisieren (in der App, Beispiel)' },
        { href: appBeispiel('briefe'), text: 'Brief: einen Todesfall mitteilen (in der App, Beispiel)' },
        { href: '#fristen', text: 'Die zwei Fristen' },
      ],
      html: `
        <p>Der Tod muss innert zwei Tagen dem Zivilstandsamt gemeldet werden. Im Spital oder Heim macht das die Einrichtung. Sonst sind die Angehörigen oder die Personen verpflichtet, die beim Tod dabei waren. Sie können jemanden schriftlich damit beauftragen, zum Beispiel das Bestattungsinstitut. Zuständig ist das Zivilstandsamt des Ortes, an dem der Tod eingetreten ist. [[q:zstv]]</p>
        <p>Wer ein Testament findet, muss es sofort der zuständigen Behörde abgeben, auch wenn es ungültig scheint. [[q:zgb]] Welche Behörde das ist, steht in Teil 3.</p>
        <p>Bei der Arbeit stehen Ihnen die «üblichen freien Stunden und Tage» zu. Wie viele das sind, steht oft im Arbeitsvertrag oder im Gesamtarbeitsvertrag; das Gesetz legt keine Zahl fest. [[q:or]]</p>
        <p>Renten, Versicherungen, Bank und Wohnung haben Zeit. Sie müssen in diesen Tagen nicht alles allein tragen.</p>`,
    },
    {
      id: 'wer-erbt',
      titel: '2. Wer erbt, wenn kein Testament da ist',
      bild: `<div class="kern">
        <p class="unter" id="staemme">Wer erbt, in dieser Reihenfolge:</p>
        <ol class="zeit" role="list" aria-labelledby="staemme">
          <li><span class="jahr">Zuerst</span> <span class="was">die Kinder, an ihrer Stelle Enkel und Urenkel</span></li>
          <li><span class="jahr">Sonst</span> <span class="was">die Eltern, an ihrer Stelle Geschwister und deren Kinder</span></li>
          <li><span class="jahr">Sonst</span> <span class="was">die Grosseltern, an ihrer Stelle deren Nachkommen</span></li>
        </ol>
        <p class="unter">Daneben erbt die Ehepartnerin oder der Ehepartner, wenn es sie oder ihn gibt.</p>
      </div>`,
      kurz: 'Ohne Testament erben die Familie und die Ehepartnerin oder der Ehepartner. Wer ohne Trauschein zusammenlebt, erbt nichts. [[q:zgb]]',
      wege: [{ href: '#fristen', text: 'Annehmen oder ausschlagen' }],
      html: `
        <p>Zuerst erben die Nachkommen. Gibt es keine, erben die Eltern. Ist ein Elternteil schon gestorben, treten seine Nachkommen an seine Stelle, also Geschwister, Nichten und Neffen. Gibt es auch diese nicht, erben die Grosseltern; an die Stelle einer verstorbenen Grossmutter oder eines verstorbenen Grossvaters treten deren Nachkommen. Weiter geht das Erbrecht der Verwandten nicht. Gibt es keine Erbinnen und Erben, erbt der Kanton oder die Gemeinde. [[q:zgb]]</p>
        <p>Die Ehepartnerin oder der Ehepartner erbt neben den Nachkommen die Hälfte, neben den Eltern und ihren Nachkommen drei Viertel, sonst alles. [[q:zgb]]</p>
        <p class="merke"><strong>Ohne Trauschein:</strong> Wer unverheiratet zusammenlebt, erbt von Gesetzes wegen nichts. Etwas erhalten kann die Partnerin oder der Partner nur mit einem Testament oder einem Erbvertrag. [[q:zgb]]</p>
        <p>Bei Ehepaaren wird zuerst das Vermögen aus der Ehe geteilt, erst danach wird geerbt. Ohne Ehevertrag steht jeder Seite die Hälfte dessen zu, was die andere während der Ehe erspart hat. Diesen Anteil nennt das Gesetz «Vorschlag»; das Wort kommt in Unterlagen vor. Das gilt nur für Ehepaare. [[q:zgb]]</p>
        <p>Ein Testament kann die Verteilung ändern, aber die Pflichtteile bleiben geschützt. Pflichtteile haben nur die Nachkommen und die Ehepartnerin oder der Ehepartner. Ein Pflichtteil ist die Hälfte dessen, was die Person ohne Testament erben würde. Die Eltern haben seit 2023 keinen Pflichtteil mehr. [[q:zgb]]</p>`,
    },
    {
      id: 'fristen',
      titel: '3. Annehmen oder ausschlagen: die wichtigen Fristen',
      bild: `<ul class="irrtum kern" role="list" aria-label="Häufige Irrtümer">
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Wer nichts unternimmt, hat mit der Erbschaft nichts zu tun.</span><span class="richtig"><span class="sr-only">Richtig: </span>Wer nichts erklärt, nimmt die Erbschaft an, auch mit den Schulden.</span></li>
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Die amtliche Liste der Schulden schützt vor allen Schulden.</span><span class="richtig"><span class="sr-only">Richtig: </span>Für die aufgelisteten Schulden haftet man nach der Annahme weiter, für nicht angemeldete in der Regel nicht.</span></li>
      </ul>`,
      kurz: 'Sie haben Zeit zu entscheiden, ob Sie die Erbschaft annehmen. Wer annimmt, übernimmt auch die Schulden. Ausschlagen ist innert drei Monaten möglich. [[q:zgb]]',
      wege: [
        { href: appBeispiel('todesfall'), text: 'Frist in den Kalender eintragen (in der App, Beispiel)' },
        { href: appBeispiel('schulden'), text: 'Schulden ordnen (in der App, Beispiel)' },
      ],
      html: `
        <p>Mit dem Tod geht die Erbschaft von selbst auf die Erbinnen und Erben über, mit dem Vermögen und mit den Schulden. Die Schulden werden zu ihren eigenen Schulden. Jede Erbin und jeder Erbe haftet für den ganzen Betrag, auch mit dem eigenen Geld. [[q:zgb]]</p>
        <h3>Ausschlagen</h3>
        <p>Wer die Erbschaft nicht will, kann sie innert drei Monaten ausschlagen. Die Frist beginnt so:</p>
        <ul>
          <li>Wer ohne Testament erbt: wenn sie oder er vom Tod erfährt, ausser sie oder er erfährt nachweisbar erst später, selbst zu erben.</li>
          <li>Wer durch ein Testament erbt: mit der amtlichen Mitteilung.</li>
          <li>Hat die Behörde zur Sicherung ein Verzeichnis der Erbschaft aufgenommen: erst wenn sie mitteilt, dass es fertig ist.</li>
        </ul>
        <p>Die Erklärung geht mündlich oder schriftlich an die zuständige Behörde, ohne Bedingung und ohne Vorbehalt. [[q:zgb]]</p>
        <p>War beim Tod amtlich festgestellt oder offensichtlich, dass die verstorbene Person ihre Schulden nicht zahlen konnte, wird vermutet, dass die Erben ausschlagen. Sicherer ist trotzdem eine ausdrückliche Erklärung. [[q:zgb]]</p>
        <p class="merke"><strong>Bevor die Frist abläuft:</strong> Nehmen Sie nichts aus der Erbschaft für sich. Wer mehr tut, als die Erbschaft zu verwalten, sich in sie einmischt, Sachen daraus für sich nimmt oder verheimlicht, kann nicht mehr ausschlagen. Zum Beispiel: Geld vom Konto der verstorbenen Person für sich verwenden. [[q:zgb]]</p>
        <h3>Wenn unklar ist, ob Schulden da sind</h3>
        <p>Innert eines Monats kann man das öffentliche Inventar verlangen, eine amtliche Liste von Vermögen und Schulden. Es gilt dann für alle Erbinnen und Erben. Ist die Liste fertig, bleibt ein Monat, um zu entscheiden:</p>
        <ul>
          <li>ausschlagen,</li>
          <li>vorbehaltlos annehmen,</li>
          <li>unter öffentlichem Inventar annehmen: Dann haften Sie für die aufgelisteten Schulden, auch mit eigenem Geld, für nicht angemeldete in der Regel nicht,</li>
          <li>oder die amtliche Liquidation verlangen: Dann regelt die Behörde die Erbschaft und zahlt die Schulden daraus, soweit das Geld reicht; die Erbinnen und Erben haften nicht. Das geht nicht, solange jemand von ihnen annimmt.</li>
        </ul>
        <p>Wer nichts erklärt, hat unter öffentlichem Inventar angenommen. [[q:zgb]]</p>
        <p>Aus wichtigen Gründen kann die Behörde die Frist zum Ausschlagen verlängern oder eine neue ansetzen. [[q:zgb]] Welche Behörde zuständig ist, ist je nach Kanton verschieden: ein Erbschaftsamt, ein Gericht, ein Notariat oder die Gemeinde. Bei möglichen Schulden in der Erbschaft fragen Sie dort, bevor eine Frist abläuft.</p>`,
    },
    {
      id: 'testament',
      titel: '4. Testament, Erbbescheinigung und Erbengemeinschaft',
      bild: `<ol class="zeit kern" role="list" aria-label="Vom Testament zur Teilung">
        <li><span class="jahr">Abgeben</span> <span class="was">das Testament bei der Behörde</span></li>
        <li><span class="jahr">Eröffnen</span> <span class="was">die Behörde tut das innert eines Monats</span></li>
        <li><span class="jahr">Ausweisen</span> <span class="was">mit der Erbbescheinigung</span></li>
        <li><span class="jahr">Teilen</span> <span class="was">gemeinsam, oder auf Verlangen einer Erbin, eines Erben</span></li>
      </ol>`,
      kurz: 'Bis zur Teilung gehört die Erbschaft allen Erbinnen und Erben zusammen, und sie entscheiden gemeinsam. [[q:zgb]]',
      wege: [{ href: '#fragen', text: 'Häufige Fragen' }],
      html: `
        <p>Die Behörde eröffnet ein Testament innert eines Monats, nachdem es abgegeben wurde. [[q:zgb]]</p>
        <p>Mit der Erbbescheinigung weisen sich Erbinnen und Erben aus. Das Gesetz regelt sie für alle, die durch ein Testament erben. Für alle anderen sagt dieser Artikel nichts; fragen Sie bei der Gemeinde oder einem Notariat nach. [[q:zgb]]</p>
        <p>Bis zur Teilung gehört die Erbschaft allen Erbinnen und Erben zusammen. Sie entscheiden gemeinsam darüber. Jede Erbin und jeder Erbe kann jederzeit verlangen, dass geteilt wird, ausser ein Vertrag oder das Gesetz sieht etwas anderes vor. [[q:zgb]]</p>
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
        { href: appBeispiel('vorsorge'), text: 'Vorsorge ansehen (in der App, Beispiel)' },
        { href: appBeispiel('situationen'), text: 'Situation Halbwaise (in der App, Beispiel)' },
        { href: '/ergaenzungsleistungen/', text: 'Ergänzungsleistungen' },
      ],
      html: `
        <h3>AHV</h3>
        <p><strong>Witwen und Witwer:</strong> Eine Rente gibt es, wenn bei der Verwitwung Kinder da sind, gleich welchen Alters. Eine Witwe erhält sie auch ohne Kinder, wenn sie dann mindestens 45 Jahre alt und mindestens fünf Jahre verheiratet war. [[q:ahvg]] [[q:merkblatt]] Eine eingetragene Partnerin oder ein eingetragener Partner wird wie ein Witwer behandelt. [[q:atsg]]</p>
        <p><strong>Waisen:</strong> Kinder erhalten eine Waisenrente bis 18, in Ausbildung bis zu deren Abschluss, längstens bis 25. Sind beide Eltern gestorben, gibt es zwei Waisenrenten. [[q:ahvg]]</p>
        <p><strong>Voraussetzung:</strong> Der verstorbenen Person muss mindestens ein volles Jahr angerechnet werden können, mit Beiträgen aus Einkommen oder mit Gutschriften für Erziehung oder Betreuung. [[q:ahvg]] [[q:merkblatt]]</p>
        <p><strong>Ende und Anmeldung:</strong> Mit einer neuen Heirat endet die Witwen- oder Witwerrente; die Waisenrenten laufen weiter. Angemeldet wird bei der Ausgleichskasse, also der Stelle für die AHV, bei der die verstorbene Person zuletzt Beiträge bezahlt hat. [[q:merkblatt]]</p>
        <p class="merke"><strong>Eine Reform ist im Parlament hängig.</strong> Bundesrat und Nationalrat wollen die Witwen- und Witwerrenten neu regeln, der Ständerat hat noch nicht entschieden. Die Vorschläge können auch Renten betreffen, die schon laufen. Bis dahin endet die Rente eines Witwers mit Kindern nicht mehr, wenn das jüngste Kind 18 wird. Das ist eine Übergangsregelung seit einem Urteil des Europäischen Gerichtshofs für Menschenrechte. Diese Seite nennt die heutige Regel. [[q:bsvReform]] [[q:merkblatt]] [[q:parlament]]</p>
        <h3>Pensionskasse</h3>
        <p>Leistungen gibt es, wenn die verstorbene Person beim Tod in einer Pensionskasse versichert war, oder schon versichert war, als die Arbeitsunfähigkeit begann, die zum Tod geführt hat, oder wenn sie von der Pensionskasse eine Alters- oder Invalidenrente bezog. Die Leistungen beginnen frühestens, wenn kein voller Lohn mehr weiterbezahlt wird (siehe Teil 6). [[q:bvg]]</p>
        <p>Die Ehepartnerin oder der Ehepartner erhält eine Rente, wenn sie oder er für den Unterhalt mindestens eines Kindes aufkommen muss, oder älter als 45 Jahre ist und die Ehe mindestens fünf Jahre gedauert hat. Sonst gibt es einmal eine Abfindung in Höhe von drei Jahresrenten. Kinder erhalten eine Waisenrente. [[q:bvg]]</p>
        <p>Lebenspartnerinnen und Lebenspartner ohne Trauschein erhalten nur etwas, wenn das Reglement der Pensionskasse es vorsieht. Auch dann nur, wenn das Paar in den letzten fünf Jahren ununterbrochen zusammengelebt hat, die Person für gemeinsame Kinder aufkommen muss oder von der verstorbenen Person in erheblichem Mass unterstützt wurde. [[q:bvg]] Fragen Sie bei der Pensionskasse nach, was bei Ihnen gilt.</p>
        <h3>Unfallversicherung</h3>
        <p>War die verstorbene Person obligatorisch gegen Unfall versichert und starb sie an den Folgen eines Unfalls, können die Ehepartnerin oder der Ehepartner und die Kinder Renten der Unfallversicherung erhalten. Ob es für die Ehepartnerin oder den Ehepartner eine Rente, nur eine einmalige Abfindung oder nichts gibt, hängt von den Kindern, dem Alter und einer Invalidität ab; für Witwer gelten engere Voraussetzungen als für Witwen. Eine eingetragene Partnerin oder ein eingetragener Partner wird auch hier wie ein Witwer behandelt. [[q:atsg]] Die Renten werden mit denen der AHV und IV abgestimmt. [[q:uvg]] Auch diese Regel ist Teil der hängigen Reform. [[q:bsvReform]]</p>
        <h3>Säule 3a</h3>
        <p>Das Guthaben der Säule 3a geht in einer festen Reihenfolge an die Begünstigten. Unter denselben drei Bedingungen wie bei der Pensionskasse können auch Lebenspartnerinnen und Lebenspartner dazugehören. Innerhalb dieser Reihenfolge kann die versicherte Person einiges selbst festlegen. [[q:bvv3]]</p>
        <h3>Wenn das Geld nicht reicht</h3>
        <p>Wer in der Schweiz wohnt und eine Witwen-, Witwer- oder Waisenrente bezieht, kann Ergänzungsleistungen erhalten. [[q:elg]] Das ist ein gesetzlicher Anspruch, kein Entgegenkommen. Mehr dazu auf der Seite <a href="/ergaenzungsleistungen/">Ergänzungsleistungen</a>.</p>`,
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
      kurz: 'Der Lohn läuft noch ein bis zwei Monate weiter, wenn eine Ehepartnerin, ein Ehepartner oder minderjährige Kinder da sind. Die Miete können die Erbinnen und Erben vorzeitig kündigen. [[q:or]]',
      wege: [{ href: '/steuern/', text: 'Steuern erklärt' }],
      html: `
        <h3>Lohn</h3>
        <p>Das Arbeitsverhältnis endet mit dem Tod der angestellten Person. Der Betrieb zahlt den Lohn noch einen Monat weiter, nach fünf Dienstjahren zwei Monate, gerechnet ab dem Todestag. Voraussetzung ist, dass die verstorbene Person eine Ehepartnerin, einen Ehepartner oder minderjährige Kinder hinterlässt. Gibt es niemanden davon, gilt das für Personen, gegenüber denen die verstorbene Person eine Unterstützungspflicht erfüllt hat. [[q:or]]</p>
        <h3>Miete</h3>
        <p>Die Erbinnen und Erben können den Mietvertrag vorzeitig kündigen, mit der Frist, die das Gesetz vorsieht. Für Wohnungen sind das drei Monate auf einen am Ort üblichen Termin. [[q:or]] Haben Ehepaare die Wohnung gemeinsam gemietet, kann anderes gelten; fragen Sie dann nach.</p>
        <h3>Steuern</h3>
        <p>Die Steuerpflicht endet mit dem Tod. Die Erbinnen und Erben treten in die Rechte und Pflichten der verstorbenen Person ein. Für ihre noch offenen Steuern haftet jede Erbin und jeder Erbe für den ganzen Betrag, aber nur bis zur Höhe des eigenen Erbteils, einschliesslich dessen, was sie oder er schon zu Lebzeiten erhalten hat. So regelt es das Gesetz über die direkte Bundessteuer. [[q:dbg]] Ob zusätzlich eine Erbschaftssteuer anfällt, regelt jeder Kanton selbst. Fragen Sie beim kantonalen Steueramt nach.</p>
        <h3>Krankenkasse</h3>
        <p>Die obligatorische Krankenversicherung endet mit dem Tod, weil die Pflicht zur Versicherung endet. [[q:kvg]] Melden Sie den Todesfall der Krankenkasse.</p>`,
    },
    {
      id: 'fragen',
      titel: '7. Häufige Fragen',
      // a11y-Prüfung 07.12.2026: Die Fragen stehen sichtbar im Bild-Teil, nicht im zugeklappten «Ausführlich
      // lesen» — sonst findet sie niemand über die Überschriften oder die Suche im Browser.
      bild: `<div class="fragen">
        <p>Fünf Fragen, die oft gestellt werden, mit kurzen Antworten.</p>
        <h3>Muss ich die Schulden der verstorbenen Person bezahlen?</h3>
        <p>Ja, wenn Sie die Erbschaft vorbehaltlos annehmen. Sie können sie auch ausschlagen, unter öffentlichem Inventar annehmen (dann haften Sie für die aufgelisteten Schulden weiter, auch mit eigenem Geld) oder die amtliche Liquidation verlangen (das geht nicht, solange eine Miterbin oder ein Miterbe annimmt). [[q:zgb]]</p>
        <p>Wer ausschlägt, haftet in der Regel nicht. Eine Ausnahme: War die verstorbene Person zahlungsunfähig, haftet man ihren Gläubigern für das, was man in den letzten fünf Jahren vor dem Tod von ihr erhalten hat und bei einer Teilung ausgleichen müsste, zum Beispiel eine Abtretung von Vermögen oder einen Erlass von Schulden. Wer dabei gutgläubig war, haftet nur, soweit er oder sie noch bereichert ist. [[q:zgb]]</p>
        <h3>Erbt meine Partnerin, mein Partner ohne Trauschein?</h3>
        <p>Nein, nur mit einem Testament oder einem Erbvertrag. [[q:zgb]] Eine Witwen- oder Witwerrente der AHV gibt es ohne Ehe oder eingetragene Partnerschaft nicht. [[q:ahvg]] Pensionskasse und Säule 3a können etwas vorsehen, nur unter den Bedingungen in Teil 5. [[q:bvg]] [[q:bvv3]]</p>
        <h3>Wer zahlt die Bestattung, und darf ich dafür Geld der verstorbenen Person nehmen?</h3>
        <p>Wer zahlen muss, regelt das Gesetz nicht ausdrücklich. Wer die Erbschaft nur verwaltet, verliert das Recht zum Ausschlagen nicht, und bei der Berechnung der Pflichtteile zieht das Gesetz die Kosten des Begräbnisses von der Erbschaft ab. Ob eine Zahlung im Einzelfall noch Verwaltung ist, kann von ihrer Höhe abhängen. [[q:zgb]] Könnte die Erbschaft überschuldet sein, fragen Sie vor dem Zahlen die zuständige Behörde. Was die Gemeinde übernimmt, ist je nach Kanton und Gemeinde verschieden; fragen Sie dort nach.</p>
        <h3>Wie viel Zeit habe ich?</h3>
        <p>Die amtliche Liste der Schulden (öffentliches Inventar) muss innert eines Monats verlangt werden, ausschlagen kann man innert drei Monaten. [[q:zgb]] Vieles andere hat Zeit.</p>
        <h3>Wo melde ich die Hinterlassenenrente an?</h3>
        <p>Bei der Ausgleichskasse, bei der die verstorbene Person zuletzt AHV-Beiträge bezahlt hat. Hat sie keine bezahlt, bei der kantonalen Ausgleichskasse oder ihrer Zweigstelle. Dafür gibt es ein Anmeldeformular. [[q:merkblatt]]</p>
      </div>`,
      kurz: 'Ausführlicher, mit allen Ausnahmen, stehen die Antworten in den Teilen 2 bis 5.',
      wege: [{ href: '#erste-tage', text: 'Zurück zu den ersten Tagen' }],
      html: `
        <p>Die Quellen zu jeder Antwort stehen unten unter «Quellen»; die hochgestellten Nummern führen dorthin.</p>`,
    },
  ],
  // Externe Quellen als nummerierte Belege ([[q:schluessel]] im Text). Fedlex rendert
  // im Browser: Der Link zeigt auf den Erlass, die Artikel stehen in `belegt`.
  // Links am 06.12.2026 geprüft (link-checker: Fedlex-ELI per SPARQL zur SR-Nummer
  // aufgelöst; Merkblatt 3.03 .d/.f/.i/.e je 200 PDF, Gegenprobe /p/99.99.d 404; BSV
  // 200). ATSG-Link wie in der App (de.js, [[ATSG Art. 13a|…]]). Die Parlamentsseite
  // baut sich im Browser auf (200 auch für Unsinn); belegt ist der Stand über die
  // Parlaments-Schnittstelle ws.parlament.ch, gelesen am 07.12.2026.
  quellen: [
    { key: 'zstv', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 211.112.2', titel: 'Zivilstandsverordnung (ZStV)', url: 'https://www.fedlex.admin.ch/eli/cc/2004/362/de', belegt: 'Art. 20a Abs. 1 (Ort der Beurkundung), 34a (wer den Tod meldet, Vollmacht), 35 Abs. 1 (innert zwei Tagen)', amtlich: true },
    { key: 'zgb', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 210', titel: 'Schweizerisches Zivilgesetzbuch (ZGB)', url: 'https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de', belegt: 'Art. 181 und 215 (Güterstand ohne Ehevertrag, Vorschlag), 457 bis 460 und 466 (gesetzliche Erben), 462 (Ehegatte, eingetragene Partnerschaft), 470, 471 und 522 (Pflichtteile, Herabsetzung), 474 Abs. 2 (Begräbniskosten bei der Berechnung), 556 Abs. 1 und 557 Abs. 1 (Testament abgeben, eröffnen), 559 (Erbbescheinigung für eingesetzte Erben), 560 und 603 Abs. 1 (Übergang, Haftung), 566 bis 568, 570, 571 Abs. 2, 576 (Ausschlagung, Fristen), 579 und 626 Abs. 2 (Haftung trotz Ausschlagung), 580, 587 bis 590 (öffentliches Inventar), 593 und 595 Abs. 1 (amtliche Liquidation), 602 und 604 Abs. 1 (Erbengemeinschaft, Teilung)', amtlich: true },
    { key: 'or', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 220', titel: 'Obligationenrecht (OR)', url: 'https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de', belegt: 'Art. 266c (Kündigungsfrist Wohnung), 266i (Tod der Mieterin, des Mieters), 329 Abs. 3 (freie Tage), 338 (Tod der Arbeitnehmerin, des Arbeitnehmers)', amtlich: true },
    { key: 'ahvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.10', titel: 'Bundesgesetz über die Alters- und Hinterlassenenversicherung (AHVG)', url: 'https://www.fedlex.admin.ch/eli/cc/63/837_843_843/de', belegt: 'Art. 23 und 24 Abs. 1 (Witwen- und Witwerrente), 25 Abs. 1, 4 und 5 (Waisenrente), 29 Abs. 1 (ein volles Beitragsjahr, auch mit Erziehungs- oder Betreuungsgutschriften)', amtlich: true },
    { key: 'merkblatt', herausgeber: 'Informationsstelle AHV/IV', titel: 'Merkblatt 3.03 «Hinterlassenenrenten der AHV»', datum: 'Stand 1.1.2026', url: 'https://www.ahv-iv.ch/p/3.03.d', belegt: '«Auf einen Blick» (ein volles Beitragsjahr), Ziffern 1 und 3 (Kinder gleich welchen Alters, Übergangsregelung für Witwer mit Kindern), 7 (Ende bei neuer Heirat), 9 (Anmeldung bei der Ausgleichskasse der letzten Beiträge)', amtlich: true },
    { key: 'atsg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 830.1', titel: 'Bundesgesetz über den Allgemeinen Teil des Sozialversicherungsrechts (ATSG)', url: 'https://www.fedlex.admin.ch/eli/cc/2002/510/de', belegt: 'Art. 13a Abs. 2 (eingetragene Partnerschaft wie Witwer, in AHV und Unfallversicherung)', amtlich: true },
    { key: 'bsvReform', herausgeber: 'Bundesamt für Sozialversicherungen', titel: 'Anpassung der Witwen- und Witwerrenten', datum: 'gelesen 07.12.2026', url: 'https://www.bsv.admin.ch/de/anpassung-witwen-witwerrenten', belegt: 'Übergangsregelung für Witwer mit Kindern seit dem Urteil des Europäischen Gerichtshofs für Menschenrechte vom 11.10.2022, Botschaft vom 23.10.2024, Inhalt der Vorschläge (auch laufende Renten und Unfallversicherung)', amtlich: true },
    { key: 'parlament', herausgeber: 'Schweizer Parlament', titel: 'Geschäft 24.078 «Anpassung der Hinterlassenenrenten»', datum: 'gelesen 07.12.2026', url: 'https://www.parlament.ch/de/ratsbetrieb/suche-curia-vista/geschaeft?AffairId=20240078', belegt: 'Zustimmung des Nationalrats am 24.09.2025; Ende 2026 in der Kommission des Ständerats, noch kein Entscheid des Ständerats', amtlich: true },
    { key: 'bvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.40', titel: 'Bundesgesetz über die berufliche Alters-, Hinterlassenen- und Invalidenvorsorge (BVG)', url: 'https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de', belegt: 'Art. 18 (Voraussetzung), 19 und 19a (Ehegatte, eingetragene Partnerschaft), 20 (Waisen), 20a (weitere Begünstigte), 22 Abs. 1 (Beginn)', amtlich: true },
    { key: 'uvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 832.20', titel: 'Bundesgesetz über die Unfallversicherung (UVG)', url: 'https://www.fedlex.admin.ch/eli/cc/1982/1676_1676_1676/de', belegt: 'Art. 28 bis 31 (Hinterlassenenrenten, Abfindung und Witwer Art. 29, Abstimmung mit AHV und IV Art. 31 Abs. 4)', amtlich: true },
    { key: 'bvv3', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.461.3', titel: 'Verordnung über die steuerliche Abzugsberechtigung für Beiträge an anerkannte Vorsorgeformen (BVV 3)', url: 'https://www.fedlex.admin.ch/eli/cc/1985/1778_1778_1778/de', belegt: 'Art. 2 (Begünstigte und ihre Reihenfolge, Lebenspartner Abs. 1 Bst. b Ziff. 2)', amtlich: true },
    { key: 'elg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.30', titel: 'Bundesgesetz über Ergänzungsleistungen zur AHV und IV (ELG)', url: 'https://www.fedlex.admin.ch/eli/cc/2007/804/de', belegt: 'Art. 4 Abs. 1 (Wohnsitz in der Schweiz, Ergänzungsleistungen zu Hinterlassenenrenten)', amtlich: true },
    { key: 'dbg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 642.11', titel: 'Bundesgesetz über die direkte Bundessteuer (DBG)', url: 'https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de', belegt: 'Art. 8 Abs. 2 (Ende der Steuerpflicht), 12 Abs. 1 (Erben: solidarisch bis zur Höhe der Erbteile, mit Vorempfängen)', amtlich: true },
    { key: 'kvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 832.10', titel: 'Bundesgesetz über die Krankenversicherung (KVG)', url: 'https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de', belegt: 'Art. 5 Abs. 3 (Ende der Versicherung)', amtlich: true },
  ],
  quellenHinweis:
    'Maloja Plana steht mit diesen Stellen in keiner Verbindung; die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung. Alle Quellen sind Gesetze des Bundes oder Seiten von Bundesstellen und des Parlaments.',
  // Am Volltext geprüft am 06. und 07.12.2026 (Fedlex-Filestore und SPARQL): ZGB 1.7.2026 und 1.1.2027,
  // AHVG und DBG und ELG 1.1.2026 und 1.1.2027, BVG 1.1.2025 und 1.1.2027, OR 1.10.2026,
  // UVG 1.1.2026, KVG 1.7.2026, ZStV und BVV 3 1.1.2025, ATSG 1.1.2024 (neuere Fassungen nicht gefunden).
  gesetze: 'ZGB Art. 181, 215, 457 bis 460, 462, 466, 470, 471, 474, 522, 556, 557, 559, 560, 566 bis 568, 570, 571, 576, 579, 580, 587 bis 590, 593, 595, 602 bis 604, 626; ZStV Art. 20a, 34a, 35; OR Art. 266c, 266i, 329, 338; AHVG Art. 23 bis 25, 29; ATSG Art. 13a; BVG Art. 18 bis 20a, 22; BVV 3 Art. 2; UVG Art. 28 bis 31; ELG Art. 4; DBG Art. 8, 12; KVG Art. 5.',
  eigeneRechnungen: [
    'Keine. Diese Seite rechnet nichts und nennt keine Beträge. Wie hoch eine Rente ist, rechnet die Ausgleichskasse oder die Pensionskasse aus.',
  ],
};
