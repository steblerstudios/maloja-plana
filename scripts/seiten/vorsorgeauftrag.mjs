// ─── Hintergrundseite: Vorsorgeauftrag und Patientenverfügung ────────────────
//
// Konzept, Entscheide und Prüfprotokoll: docs/entscheide/erklaerseite-vorsorgeauftrag-2026-12.md.
// Entscheide Stebler Studios 07.12.2026: Adresse /vorsorgeauftrag/ (G1), alle sieben Teile
// auf einer Seite, als acht Teile mit den Häufigen Fragen (G2), keine Kantonskarte, bis die Quellen-Logik steht (G3), Prüfdatum
// 30.06.2027 (G4), Paare ohne Trauschein ausdrücklich ansprechen (G5), nach «Krank oder
// verunfallt» einreihen (G6). Bau-Ja 07.12.2026 («ja bitte baue»).
//
// Warum eine Hintergrundseite (wie /krankenkasse/, /todesfall/) und nicht eine Erklärseite in
// scripts/seiten-inhalt.mjs: Erklärseiten müssen in allen fünf Sprachen gleich gebaut sein. Für
// Vorsorge- und Erbrecht wollen wir keine ungelesene Übersetzung. Hintergrundseiten sind nur
// Deutsch, belegen jede Aussage mit einer nummerierten Quelle und haben `pruefenBis`.
//
// Diese Seite nennt KEINE Beträge in Franken und keine Gebühren (kantonal verschieden).
//
// `pruefenBis`: Die erweiterte Widerspruchsregelung zur Organspende gilt laut BAG voraussichtlich
// ab dem ersten Halbjahr 2028, das Register kommt voraussichtlich im zweiten Halbjahr 2027. Vor
// dem Prüfdatum Teil 7 und `stand` gegen die BAG-Seiten lesen; sonst wird der Test rot
// (src/__tests__/vorsorgeauftragSeite.test.js).
//
// Fachfrage aus dem Konzept, am Fedlex-Wortlaut geklärt (ZGB Fassung 1.7.2026, 07.12.2026):
// Art. 360 Abs. 1 verlangt eine «handlungsfähige Person». Handlungsunfähig sind nach Art. 17
// Urteilsunfähige, Minderjährige und Personen unter umfassender Beistandschaft (Art. 398 Abs. 3).
// Eine Vertretungs- oder Mitwirkungsbeistandschaft kann die Handlungsfähigkeit «entsprechend»
// einschränken (Art. 394 Abs. 2: kann; 396 Abs. 2: von Gesetzes wegen); was das für den Vorsorgeauftrag heisst, sagt das
// Gesetz nicht ausdrücklich. Darum verweist die Seite dort an die KESB, statt es zu entscheiden.
// ─────────────────────────────────────────────────────────────────────────────

import { appBeispiel } from '../seiten-ziele.mjs';

export const VORSORGEAUFTRAG = {
  pfad: 'vorsorgeauftrag',
  titel: 'Vorsorgen für den Ernstfall: Vorsorgeauftrag und Patientenverfügung',
  kicker: 'Vorsorgeauftrag und Patientenverfügung',
  brotkrume: 'Vorsorgeauftrag und Patientenverfügung',
  beschreibung:
    'Wer für Sie entscheidet, wenn Sie es selbst nicht mehr können, und wie Sie das heute festlegen. Dazu kurz: Testament, Bestattungswünsche und Organspende. In acht Teilen.',
  stand: 'keine Beträge auf dieser Seite. Gesetze in der im Dezember 2026 geltenden Fassung. Organspende: Stand der BAG-Seiten vom 7. Dezember 2026; die neue Regelung ist beschlossen, aber noch nicht in Kraft.',
  pruefenBis: '2027-06-30',
  schichten: true,
  zahlen: () => ({}),
  bloecke: {},
  bilderQuelle: 'scripts/seiten/vorsorgeauftrag.mjs (keine Zahlen, keine Bilder)',
  inhaltsverzeichnis: true,
  inhaltTitel: 'Acht Teile',
  // Bereichsfarbe Notfall (Vogelbeere, «notfall» in src/data/lebensbereiche.js), wie die App-Seiten
  // Vorsorgeauftrag und Patientenverfügung im Lebensbereich Notfall → Kapitel Gesundheit. Die Variablen
  // heissen im gemeinsamen Stil --heidel*; hier werden nur ihre Werte ersetzt.
  stilZusatz: `
    :root{ --heidel:#B0524C; --heidel-text:#94433E; --heidel-hauch:#F4E6E4 }
    @media (prefers-color-scheme: dark){ :root{ --heidel:#C77069; --heidel-text:#DE9A94; --heidel-hauch:#352A29 } }`,
  hinweis:
    'Orientierung, keine Rechtsberatung. Wer im Einzelfall unsicher ist, fragt die Erwachsenenschutzbehörde (KESB) des Wohnorts, ein Notariat oder eine Fachstelle.',
  vorbehalt:
    'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechtsberatung</strong>. Sie vereinfacht und lässt Ausnahmen weg. Massgebend sind die Gesetze in ihrer geltenden Fassung und die Auskunft der zuständigen Stelle. Beratung bieten Notariate, die Anwaltschaft, die Erwachsenenschutzbehörde (KESB) Ihres Wohnorts und Fachstellen. Die Abläufe bei der KESB unterscheiden sich je nach Kanton.',
  vorspann:
    'Ein Unfall, eine Krankheit oder das Alter können dazu führen, dass man nicht mehr selbst entscheiden kann. Wer das heute ordnet, bestimmt selbst, wer dann handelt und was medizinisch gelten soll, und entlastet die Menschen, die einem nahestehen. Diese Seite erklärt die zwei Dokumente, die das Gesetz dafür vorsieht, und was ohne sie gilt. Wo «Ehepartnerin oder Ehepartner» steht, gilt dasselbe für eingetragene Partnerschaften.',
  abschnitte: [
    {
      id: 'ohne-regelung',
      titel: '1. Wer entscheidet, wenn nichts geregelt ist?',
      bild: `<ul class="irrtum kern" role="list">
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Meine Kinder dürfen automatisch für mich handeln.</span><span class="richtig"><span class="sr-only">Richtig: </span>Im Alltag und beim Geld nicht. Bei medizinischen Fragen nur, wenn niemand vor ihnen berechtigt ist und sie regelmässig persönlich beistehen.</span></li>
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Wir leben seit Jahren zusammen, also darf ich für meinen Partner handeln.</span><span class="richtig"><span class="sr-only">Richtig: </span>Beim Geld nicht von Gesetzes wegen. Bei medizinischen Fragen ja, wenn Sie zusammenleben und regelmässig beistehen, aber erst nach anderen.</span></li>
      </ul>`,
      kurz: 'Ohne eigene Vorsorge darf im Alltag von Gesetzes wegen nur die Ehepartnerin oder der Ehepartner vertreten, und nur, wenn beide zusammenleben oder sie oder er regelmässig und persönlich beisteht. Bei medizinischen Fragen gibt es eine feste Reihenfolge naher Personen. [[q:zgb]]',
      wege: [
        { href: appBeispiel('vorsorgeauftrag'), text: 'Vorsorge Schritt für Schritt ordnen (App)' },
        { href: '#vorsorgeauftrag', text: 'Der Vorsorgeauftrag' },
      ],
      html: `
        <h3>Im Alltag und beim Geld</h3>
        <p>Wird jemand urteilsunfähig, kann also die eigenen Angelegenheiten nicht mehr selbst verstehen und entscheiden, darf die Ehepartnerin oder der Ehepartner von Gesetzes wegen vertreten, wenn beide einen gemeinsamen Haushalt führen oder sie oder er regelmässig und persönlich beisteht. Das gilt nur, wenn kein Vorsorgeauftrag und keine passende Beistandschaft besteht. Erlaubt ist, was für den Lebensunterhalt üblicherweise nötig ist, die ordentliche Verwaltung von Einkommen und Vermögen und, wenn nötig, das Öffnen und Erledigen der Post. Für grössere Geschäfte, die darüber hinausgehen, braucht es die Zustimmung der Erwachsenenschutzbehörde (KESB), der Behörde, die Erwachsene schützt, die ihre Angelegenheiten nicht mehr selbst regeln können. [[q:zgb]]</p>
        <h3>Bei medizinischen Fragen</h3>
        <p>Sagt eine Patientenverfügung zu einer Behandlung nichts, entscheiden der Reihe nach: [[q:zgb]]</p>
        <ol>
          <li>die Person, die in der Patientenverfügung oder im Vorsorgeauftrag genannt ist;</li>
          <li>eine Beiständin oder ein Beistand, die oder der dafür eingesetzt ist;</li>
          <li>die Ehepartnerin oder der Ehepartner, wenn sie zusammenleben oder sie oder er regelmässig und persönlich beisteht;</li>
          <li>wer mit der Person zusammenlebt <strong>und</strong> ihr regelmässig und persönlich beisteht;</li>
          <li>dann die Nachkommen (Kinder, Enkel), dann die Eltern, dann die Geschwister, jeweils nur, wenn sie regelmässig und persönlich beistehen.</li>
        </ol>
        <p>Wer vertritt, entscheidet nach dem mutmasslichen Willen, also danach, was die Person vermutlich gewollt hätte, und nach ihren Interessen, wenn diese keine Weisungen hinterlassen hat. [[q:zgb]]</p>
        <p class="merke"><strong>Ohne Trauschein:</strong> Wer unverheiratet zusammenlebt, darf beim Geld nicht von Gesetzes wegen für den anderen handeln. Mit einem Vorsorgeauftrag lässt sich das selbst regeln. Bei medizinischen Fragen darf die Person, mit der jemand unverheiratet zusammenlebt, mitentscheiden, wenn sie regelmässig persönlich beisteht, aber erst nach den Personen aus den Punkten 1 bis 3. [[q:zgb]]</p>
        <p>Reicht das alles nicht, ordnet die KESB wenn nötig eine Beistandschaft an. Sie tut das nur so weit, wie es nötig ist; eigene Vorsorge geht vor. [[q:zgb]]</p>`,
    },
    {
      id: 'vorsorgeauftrag',
      titel: '2. Der Vorsorgeauftrag: wer für Sie handelt',
      bild: `<div class="kern">
        <p class="unter" id="bereiche">Wofür eine beauftragte Person sorgen kann:</p>
        <ul class="chips" role="list" aria-labelledby="bereiche">
          <li>für die Person, etwa Wohnen und Betreuung</li><li>für das Vermögen, etwa Rechnungen und Konten</li><li>Vertreten gegenüber Behörden und Banken</li>
        </ul>
      </div>`,
      kurz: 'Mit einem Vorsorgeauftrag bestimmen Sie selbst, wer für Sie handelt, wenn Sie nicht mehr selbst entscheiden können. Er muss ganz von Hand geschrieben oder öffentlich beurkundet sein, also bei einem Notariat aufgesetzt. [[q:zgb]]',
      wege: [
        { href: appBeispiel('vorsorgeauftrag'), text: 'Vorlage zum Abschreiben erstellen (App)' },
        { href: '#ernstfall', text: 'Wenn es so weit ist' },
      ],
      html: `
        <p>Mit einem Vorsorgeauftrag bestimmen Sie eine Person oder eine Organisation, die für Sie handelt, falls Sie urteilsunfähig werden: bei der persönlichen Betreuung, beim Vermögen oder gegenüber Behörden, Banken und anderen. Sie umschreiben die Aufgaben, können Weisungen geben und eine Ersatzperson bestimmen, falls die erste nicht kann oder will. [[q:zgb]]</p>
        <h3>Wer ihn errichten kann</h3>
        <p>Errichten kann ihn, wer handlungsfähig ist, also volljährig und urteilsfähig. Wer unter einer umfassenden Beistandschaft steht, also von der KESB in allen Angelegenheiten vertreten wird, ist nicht handlungsfähig. Eine andere Beistandschaft kann die Handlungsfähigkeit teilweise einschränken; was das für einen Vorsorgeauftrag bedeutet, sagt das Gesetz nicht ausdrücklich. Ob und wie Ihre eingeschränkt ist, steht im Entscheid der KESB; fragen Sie in diesem Fall dort nach. [[q:zgb]]</p>
        <h3>Die Form</h3>
        <p>Der Vorsorgeauftrag muss entweder von Anfang bis Ende von Hand geschrieben, datiert und unterschrieben sein, oder öffentlich beurkundet, das heisst bei einem Notariat oder einer anderen Urkundsperson aufgesetzt und bestätigt. [[q:zgb]]</p>
        <p class="merke"><strong>Gut zu wissen:</strong> Ein am Computer geschriebener und nur unterschriebener Vorsorgeauftrag erfüllt die Form nicht.</p>
        <p>Sie können ihn jederzeit widerrufen, in einer dieser beiden Formen oder indem Sie die Urkunde vernichten. Ein neuer Vorsorgeauftrag ersetzt den alten, ausser er ergänzt ihn zweifellos nur. [[q:zgb]]</p>
        <h3>Für die beauftragte Person</h3>
        <p>Die beauftragte Person muss den Auftrag annehmen; sie kann ihn auch ablehnen. Reden Sie darum vorher mit ihr. [[q:zgb]] Steht im Auftrag nichts zur Entschädigung, legt die KESB eine angemessene Entschädigung fest, wenn der Umfang der Aufgaben das rechtfertigt oder solche Leistungen üblicherweise bezahlt werden. Entschädigung und nötige Spesen trägt die Person, die den Auftrag gegeben hat. Die beauftragte Person kann jederzeit mit zwei Monaten Frist schriftlich bei der KESB kündigen, aus wichtigen Gründen auch sofort. [[q:zgb]]</p>`,
    },
    {
      id: 'ernstfall',
      titel: '3. Wenn es so weit ist: die KESB prüft',
      bild: `<ol class="zeit kern" role="list" aria-label="Wie ein Vorsorgeauftrag wirksam wird">
        <li><span class="jahr">Urteilsunfähig</span><span class="was">die KESB erfährt davon</span></li>
        <li><span class="jahr">Nachfragen</span><span class="was">nötigenfalls beim Zivilstandsamt, ob es einen Auftrag gibt</span></li>
        <li><span class="jahr">Prüfen</span><span class="was">ob er gültig ist, ob er wirken soll und ob die Person geeignet ist</span></li>
        <li><span class="jahr">Urkunde</span><span class="was">für die beauftragte Person, wenn sie annimmt</span></li>
      </ol>`,
      kurz: 'Ein Vorsorgeauftrag wirkt nicht von selbst. Die KESB prüft ihn und gibt der beauftragten Person eine Urkunde, die zeigt, wofür sie handeln darf. [[q:zgb]]',
      wege: [
        { href: appBeispiel('notfallpass'), text: 'Notfallpass ansehen (App)' },
        { href: '#patientenverfuegung', text: 'Die Patientenverfügung' },
      ],
      html: `
        <p>Damit der Auftrag gefunden wird, können Sie beim Zivilstandsamt eintragen lassen, dass es ihn gibt und wo er liegt. Sagen Sie auch der beauftragten Person, dass es ihn gibt und wo er liegt. [[q:zgb]]</p>
        <p>Erfährt die KESB, dass jemand urteilsunfähig geworden ist, und weiss sie nicht, ob ein Vorsorgeauftrag vorliegt, fragt sie beim Zivilstandsamt nach. Liegt einer vor, prüft sie, ob er gültig errichtet ist, ob die Voraussetzungen eingetreten sind, unter denen er wirken soll, ob die beauftragte Person geeignet ist und ob weitere Massnahmen nötig sind. Nimmt die Person den Auftrag an, erhält sie eine Urkunde, die zeigt, wofür sie handeln darf. [[q:zgb]]</p>
        <p>Sind die Interessen der Person gefährdet oder nicht mehr gewahrt, trifft die KESB die nötigen Massnahmen, von sich aus oder auf Antrag einer nahestehenden Person. Sie kann der beauftragten Person zum Beispiel Weisungen geben, regelmässig Rechenschaft über die Finanzen verlangen oder ihr Befugnisse entziehen. [[q:zgb]]</p>
        <p>Wird die Person wieder urteilsfähig, verliert der Vorsorgeauftrag von Gesetzes wegen seine Wirkung. Wären ihre Interessen dadurch gefährdet, muss die beauftragte Person die Aufgaben so lange weiterführen, bis die Person das wieder selbst kann. [[q:zgb]]</p>
        <p>Wie die KESB vorgeht und was ihre Prüfung kostet, ist je nach Kanton verschieden. Fragen Sie dort nach. Die Gebühr für den Eintrag beim Zivilstandsamt ist dagegen schweizweit gleich. [[q:zstgv]]</p>`,
    },
    {
      id: 'patientenverfuegung',
      titel: '4. Die Patientenverfügung: was medizinisch gelten soll',
      bild: `<div class="kern">
        <p class="unter" id="formen">Der wichtigste Unterschied in der Form:</p>
        <ul class="chips" role="list" aria-labelledby="formen">
          <li>Vorsorgeauftrag: ganz von Hand oder öffentlich beurkundet</li><li>Patientenverfügung: schriftlich, datiert, unterschrieben; ein vorgedrucktes Formular ist erlaubt</li>
        </ul>
      </div>`,
      kurz: 'In einer Patientenverfügung legen Sie fest, welchen medizinischen Massnahmen Sie zustimmen oder nicht, für den Fall, dass Sie es selbst nicht mehr sagen können. [[q:zgb]]',
      wege: [
        { href: appBeispiel('patientenverfuegung'), text: 'Patientenverfügung in Fragen erstellen (App)' },
        { href: '#fragen', text: 'Häufige Fragen' },
      ],
      html: `
        <p>Wer urteilsfähig ist, kann in einer Patientenverfügung festlegen, welchen medizinischen Massnahmen sie oder er im Fall der Urteilsunfähigkeit zustimmt und welchen nicht. Sie können auch eine Person (keine Organisation) nennen, die dann mit der Ärztin oder dem Arzt bespricht und in Ihrem Namen entscheidet. Dieser Person können Sie Weisungen geben, und Sie können eine Ersatzperson bestimmen. [[q:zgb]]</p>
        <h3>Die Form</h3>
        <p>Die Patientenverfügung muss schriftlich sein, mit Datum und Unterschrift. Von Hand schreiben müssen Sie sie nicht; ein vorgedrucktes Formular ist erlaubt, wenn Sie es datieren und unterschreiben. Widerrufen können Sie sie in derselben Form, also schriftlich, datiert und unterschrieben, oder indem Sie sie vernichten. [[q:zgb]]</p>
        <h3>Gilt sie?</h3>
        <p>Die Ärztin oder der Arzt folgt der Patientenverfügung, ausser sie verstösst gegen das Gesetz oder es gibt begründete Zweifel, dass sie auf freiem Willen beruht oder noch Ihrem mutmasslichen Willen entspricht. [[q:zgb]]</p>
        <p>Eine nahestehende Person kann sich schriftlich an die KESB wenden, wenn der Patientenverfügung nicht entsprochen wird, die Interessen der Person gefährdet sind oder nicht mehr gewahrt werden oder die Patientenverfügung nicht auf freiem Willen beruht. [[q:zgb]]</p>
        <p>Wird eine urteilsunfähige Person wegen einer psychischen Störung in einer psychiatrischen Klinik behandelt, gelten besondere Regeln (die der fürsorgerischen Unterbringung). Die Patientenverfügung ist dort zu berücksichtigen; unter bestimmten Voraussetzungen kann die Chefärztin oder der Chefarzt aber eine Behandlung ohne Zustimmung anordnen. [[q:zgb]]</p>
        <h3>Damit sie gefunden wird</h3>
        <p>Ist jemand urteilsunfähig und unklar, ob es eine Patientenverfügung gibt, schaut die Ärztin oder der Arzt auf der Versichertenkarte der Krankenkasse nach, ausser in dringlichen Fällen; dann handelt sie oder er nach Ihrem mutmasslichen Willen und Ihren Interessen. Sie können dort vermerken lassen, dass es eine Patientenverfügung gibt und wo sie liegt. Das ist freiwillig, und wer solche Vermerke eintragen kann, ist dazu nicht verpflichtet. [[q:zgb]] [[q:vvk]] Weil die Karte im Notfall nicht immer angeschaut wird, hilft ein Hinweis bei den Menschen, die Ihnen nahestehen.</p>`,
    },
    {
      id: 'testament',
      titel: '5. Das Testament: was nach dem Tod gilt',
      bild: `<ul class="irrtum kern" role="list">
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Ohne Testament erbt der Staat.</span><span class="richtig"><span class="sr-only">Richtig: </span>Ohne Testament erbt die Familie. Kanton oder Gemeinde erben nur, wenn es keine Erbinnen und Erben gibt.</span></li>
      </ul>`,
      kurz: 'Vorsorgeauftrag und Patientenverfügung gelten zu Lebzeiten. Was nach dem Tod gilt, regelt das Testament. [[q:zgb]]',
      wege: [
        { href: appBeispiel('vorsorgeauftrag'), text: 'Was zum Testament wichtig ist (App)' },
        { href: appBeispiel('todesfall'), text: 'Todesfall im Umfeld (App)' },
      ],
      html: `
        <p>Ohne Testament gilt die gesetzliche Erbfolge. Es erben zuerst die Nachkommen. Gibt es keine, erben die Eltern und deren Nachkommen. Die Ehepartnerin oder der Ehepartner erbt neben ihnen und erhält alles, wenn es weder Nachkommen noch Eltern oder deren Nachkommen gibt. Erst wenn es auch keine Ehepartnerin und keinen Ehepartner gibt, erben die Grosseltern und deren Nachkommen. Gibt es niemanden davon und kein Testament, erbt der Kanton oder die Gemeinde. [[q:zgb]]</p>
        <h3>Wer ein Testament machen kann, und wie</h3>
        <p>Ein Testament machen kann, wer 18 Jahre alt und urteilsfähig ist. [[q:zgb]] Es gibt drei Formen:</p>
        <ul>
          <li><strong>Von Hand:</strong> von Anfang bis Ende selbst geschrieben, mit Jahr, Monat und Tag, und unterschrieben. Es kann bei einer Amtsstelle aufbewahrt werden.</li>
          <li><strong>Öffentlich beurkundet:</strong> bei einer Urkundsperson, mit zwei Zeuginnen oder Zeugen.</li>
          <li><strong>Mündlich:</strong> nur, wenn ausserordentliche Umstände wie nahe Todesgefahr eine andere Form verhindern, vor zwei Zeuginnen oder Zeugen, die es sofort aufschreiben und bei einem Gericht abgeben müssen. Es verliert seine Gültigkeit 14 Tage, nachdem eine andere Form wieder möglich ist. [[q:zgb]]</li>
        </ul>
        <h3>Pflichtteile</h3>
        <p>Ein Testament kann die Verteilung ändern, aber nicht ganz. Die Nachkommen und die Ehepartnerin oder der Ehepartner haben einen Pflichtteil: die Hälfte dessen, was sie ohne Testament erben würden. Die Eltern haben seit 2023 keinen Pflichtteil mehr. [[q:zgb]]</p>
        <p class="merke"><strong>Ohne Trauschein:</strong> Wer weder verheiratet noch eingetragen ist, erbt von Gesetzes wegen nichts vom anderen. Aus dem Nachlass etwas hinterlassen geht nur mit einem Testament oder einem Erbvertrag; ein Erbvertrag muss öffentlich beurkundet werden. Dabei bleiben Pflichtteile geschützt; frei verteilen lässt sich nur der übrige Teil. [[q:zgb]] Ob dann Erbschaftssteuern anfallen, erfahren Sie bei der Steuerverwaltung Ihres Kantons. Leistungen der Pensionskasse folgen eigenen Regeln: Die Pensionskasse kann in ihrem Reglement eine Partnerin oder einen Partner begünstigen, etwa nach fünf Jahren ununterbrochener Lebensgemeinschaft. Fragen Sie dort nach. [[q:bvg]]</p>
        <p>Maloja Plana erstellt kein Testament: Pflichtteile, Güterrecht und Form hängen von der eigenen Familienlage ab. Beratung bieten Notariate und die Anwaltschaft.</p>`,
    },
    {
      id: 'bestattung',
      titel: '6. Bestattungswünsche festhalten',
      bild: `<div class="kern">
        <p class="unter" id="wuensche">Was man festhalten kann:</p>
        <ul class="chips" role="list" aria-labelledby="wuensche">
          <li>Erd- oder Feuerbestattung</li><li>Ort</li><li>Feier oder still</li><li>Wer informiert werden soll</li>
        </ul>
      </div>`,
      kurz: 'Bestattungswünsche halten Sie am besten schriftlich fest und sagen den Angehörigen, wo sie liegen. Was möglich ist, erfahren Sie bei Ihrer Wohngemeinde.',
      wege: [
        { href: appBeispiel('bestattung'), text: 'Bestattungswünsche in Fragen festhalten (App)' },
      ],
      html: `
        <p>Was bei Bestattung und Friedhof möglich ist, erfahren Sie bei Ihrer Wohngemeinde.</p>
        <p>Ein Testament ist nach dem Tod der zuständigen Behörde abzugeben, und diese eröffnet es innert eines Monats. [[q:zgb]] Das kann erst nach der Bestattung sein. Darum ist es sinnvoll, Bestattungswünsche nicht nur ins Testament zu schreiben, sondern zusätzlich separat festzuhalten und den Angehörigen zu sagen, wo sie liegen.</p>`,
    },
    {
      id: 'organspende',
      titel: '7. Organspende: heute und voraussichtlich ab 2028',
      bild: `<ol class="zeit kern" role="list" aria-label="Organspende: was gilt und was kommt">
        <li><span class="jahr">15. Mai 2022</span><span class="was">Das Volk stimmt der erweiterten Widerspruchsregelung zu</span></li>
        <li><span class="jahr">Heute</span><span class="was">weiterhin die erweiterte Zustimmungsregelung</span></li>
        <li><span class="jahr">2. Halbjahr 2027</span><span class="was">laut BAG voraussichtlich das neue Register</span></li>
        <li><span class="jahr">1. Halbjahr 2028</span><span class="was">laut BAG voraussichtlich die Widerspruchsregelung</span></li>
      </ol>`,
      kurz: 'Heute zählt, was Sie festgehalten haben; sonst werden die Angehörigen gefragt. Das soll sich laut BAG voraussichtlich 2028 ändern. [[q:txg]] [[q:bagRegelung]]',
      wege: [
        { href: appBeispiel('organ'), text: 'Entscheid zur Organspende festhalten (App)' },
      ],
      html: `
        <h3>Was heute gilt</h3>
        <p>Heute gilt die erweiterte Zustimmungsregelung: Organe dürfen nach dem Tod nur entnommen werden, wenn die Person zugestimmt hat oder, wenn keine Erklärung bekannt ist, die nächsten Angehörigen zustimmen. Die Angehörigen werden zuerst gefragt, ob sie eine Erklärung kennen; sonst entscheiden sie und beachten dabei den mutmasslichen Willen der Person. Der Wille der Person geht dem der Angehörigen vor. Sind keine Angehörigen erreichbar, ist die Entnahme nicht erlaubt. Einen eigenen Entscheid festhalten kann, wer 16 Jahre alt ist. [[q:txg]]</p>
        <h3>Was sich ändern soll</h3>
        <p>Am 15. Mai 2022 hat das Volk der erweiterten Widerspruchsregelung zugestimmt. Sie heisst: Wer nicht spenden möchte, muss das festhalten. Das Register dafür steht laut BAG voraussichtlich im zweiten Halbjahr 2027 zur Verfügung, die neue Regelung gilt voraussichtlich ab dem ersten Halbjahr 2028. [[q:bagRegister]] [[q:bagRegelung]] Auch dann werden die Angehörigen gefragt, wenn kein Wille der Person gefunden wird. [[q:bagRegister]]</p>
        <h3>Bis dahin</h3>
        <p>Halten Sie Ihren Willen schriftlich fest, etwa auf einer Organspende-Karte oder in der Patientenverfügung, und sagen Sie es Ihren Angehörigen. Schriftliche Erklärungen bleiben auch nach der Einführung des Registers gültig. [[q:bagRegister]] Eine Organspende-Karte gibt es zum Beispiel bei Swisstransplant. [[q:swisstransplant]]</p>`,
    },
    {
      id: 'fragen',
      titel: '8. Häufige Fragen',
      bild: '',
      kurz: 'Fünf Fragen, die oft gestellt werden, mit kurzen Antworten.',
      wege: [{ href: '#ohne-regelung', text: 'Zurück zum Anfang' }],
      html: `
        <h3>Brauche ich eine Notarin oder einen Notar?</h3>
        <p>Für den Vorsorgeauftrag nicht, wenn Sie ihn ganz von Hand schreiben; die öffentliche Beurkundung ist die andere Form. Für die Patientenverfügung nicht. [[q:zgb]]</p>
        <h3>Kann ich den Vorsorgeauftrag am Computer schreiben?</h3>
        <p>Nein. Nur ganz von Hand oder öffentlich beurkundet. Die Patientenverfügung schon, mit Datum und Unterschrift. [[q:zgb]]</p>
        <h3>Muss ich die Patientenverfügung erneuern?</h3>
        <p>Das Gesetz kennt kein Ablaufdatum. Bei einer älteren Patientenverfügung können aber Zweifel entstehen, ob sie noch Ihrem Willen entspricht. [[q:zgb]] Darum ist es sinnvoll, sie ab und zu durchzulesen und mit neuem Datum zu unterschreiben, wenn sie noch stimmt.</p>
        <h3>Kann dieselbe Person in beiden Dokumenten stehen?</h3>
        <p>Ja, das vermeidet Unklarheiten. Stehen verschiedene Personen darin, sagt das Gesetz nicht ausdrücklich, wer Vorrang hat. Sind sich die Berechtigten uneinig, bestimmt die KESB, wer vertritt, oder setzt eine Beiständin oder einen Beistand ein. [[q:zgb]]</p>
        <h3>Was kostet das?</h3>
        <p>Die Gebühr für den Eintrag beim Zivilstandsamt ist schweizweit gleich. [[q:zstgv]] Die Gebühren für eine öffentliche Beurkundung und für die Prüfung durch die KESB legen die Kantone fest. Fragen Sie dort nach.</p>`,
    },
  ],
  // Externe Quellen als nummerierte Belege ([[q:schluessel]] im Text). Fedlex rendert im Browser:
  // Der Link zeigt auf den Erlass, die Artikel stehen in `belegt`. Links am 06.12.2026 geprüft
  // (link-checker: Fedlex-ELI per SPARQL zur SR-Nummer aufgelöst, BAG und Swisstransplant 200).
  quellen: [
    { key: 'zgb', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 210', titel: 'Schweizerisches Zivilgesetzbuch (ZGB)', url: 'https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de', belegt: 'Art. 13 und 17 (Handlungsfähigkeit), 360 bis 363 (Vorsorgeauftrag: Inhalt, Form, Eintrag beim Zivilstandsamt, Widerruf, Prüfung durch die KESB, Annahme), 366 bis 369 (Entschädigung, Kündigung, Einschreiten der KESB, Wiedererlangen der Urteilsfähigkeit), 370 bis 373 (Patientenverfügung), 374 (Vertretung durch Ehegatten und eingetragene Partner), 377 bis 379 (Vertretung bei medizinischen Massnahmen, dringliche Fälle), 380, 433 Abs. 3 und 434 (psychiatrische Klinik), 381 Abs. 2 (KESB bei Uneinigkeit), 389 und 390 (Beistandschaft), 393 Abs. 2, 394 Abs. 2, 396 Abs. 2 und 398 Abs. 3 (Einschränkung der Handlungsfähigkeit), 457 bis 460, 462 und 466 (gesetzliche Erben), 467 (Testierfähigkeit), 470 und 471 (Pflichtteil), 499, 505 bis 508 (Testamentsformen), 512 Abs. 1 (Form des Erbvertrags), 556 Abs. 1 und 557 Abs. 1 (Testament abgeben, eröffnen)', amtlich: true },
    { key: 'vvk', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 832.105', titel: 'Verordnung über die Versichertenkarte für die obligatorische Krankenpflegeversicherung (VVK)', url: 'https://www.fedlex.admin.ch/eli/cc/2007/101/de', belegt: 'Art. 6 Abs. 1 Bst. i (Hinweis auf eine Patientenverfügung, mit Einverständnis), Abs. 3 (keine Pflicht, Einträge vorzunehmen)', amtlich: true },
    { key: 'zstgv', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 172.042.110', titel: 'Verordnung über die Gebühren im Zivilstandswesen (ZStGV)', url: 'https://www.fedlex.admin.ch/eli/cc/1999/490/de', belegt: 'Art. 1 Abs. 2 (keine weiteren Gebühren) und Anhang 1 Ziff. 23 (Eintrag, Änderung und Löschung eines Vorsorgeauftrags, Bundestarif)', amtlich: true },
    { key: 'bvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.40', titel: 'Bundesgesetz über die berufliche Alters-, Hinterlassenen- und Invalidenvorsorge (BVG)', url: 'https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de', belegt: 'Art. 20a Abs. 1 Bst. a (Reglement kann Lebenspartner begünstigen: ununterbrochene Lebensgemeinschaft in den letzten fünf Jahren oder gemeinsame Kinder)', amtlich: true },
    { key: 'txg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 810.21', titel: 'Bundesgesetz über die Transplantation von Organen, Geweben und Zellen (Transplantationsgesetz, TxG)', url: 'https://www.fedlex.admin.ch/eli/cc/2007/279/de', belegt: 'Art. 8 Abs. 1 bis 5 (Zustimmung, Angehörige, mutmasslicher Wille, keine Angehörigen erreichbar, Vorrang des eigenen Willens) und Abs. 7 (ab 16 Jahren), geltende Fassung; die beschlossene Widerspruchsregelung ist noch nicht in Kraft', amtlich: true },
    { key: 'bagRegelung', herausgeber: 'Bundesamt für Gesundheit', titel: 'Organspende: Zustimmungsregelung oder Widerspruchsregelung', datum: 'gelesen 07.12.2026', url: 'https://www.bag.admin.ch/de/organspende-zustimmungsregelung-oder-widerspruchsregelung', belegt: 'bis zum Wechsel gilt weiterhin die erweiterte Zustimmungsregelung; neue Regelung voraussichtlich im ersten Halbjahr 2028', amtlich: true },
    { key: 'bagRegister', herausgeber: 'Bundesamt für Gesundheit', titel: 'Organ- und Gewebespenderegister', datum: 'gelesen 07.12.2026', url: 'https://www.bag.admin.ch/de/organ-und-gewebespenderegister', belegt: 'Volksabstimmung vom 15. Mai 2022; Register voraussichtlich im zweiten Halbjahr 2027; Widerspruchsregelung voraussichtlich ab dem ersten Halbjahr 2028; schriftliche Erklärungen bleiben gültig', amtlich: true },
    { key: 'swisstransplant', herausgeber: 'Swisstransplant (Stiftung)', titel: 'Organspende-Karte bestellen', url: 'https://www.swisstransplant.org/de/organ-gewebespende/organspender-werden/organspende-karte-bestellen', belegt: 'wo es eine Organspende-Karte gibt', amtlich: false },
  ],
  quellenHinweis:
    'Maloja Plana steht mit diesen Stellen in keiner Verbindung; die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung. Alle Quellen sind Gesetze und Verordnungen des Bundes oder Seiten des Bundesamts für Gesundheit, ausser Swisstransplant: eine Stiftung, keine Behörde, hier nur als Bezugsort für die Organspende-Karte.',
  // Am Volltext geprüft am 06. und 07.12.2026 (Fedlex-Filestore und SPARQL): ZGB 1.7.2026 (an den
  // zitierten Artikeln gleich wie 1.1.2027), TxG 1.2.2021, VVK 1.1.2023, ZStGV Stand 11.11.2024, BVG (Fachprüfung 07.12.2026).
  gesetze: 'ZGB Art. 13, 17, 360 bis 363, 366 bis 374, 377 bis 381, 389, 390, 393, 394, 396, 398, 433, 434, 457 bis 460, 462, 466, 467, 470, 471, 499, 505 bis 508, 512, 556, 557; TxG Art. 8; VVK Art. 6; ZStGV Art. 1 und Anhang 1 Ziff. 23; BVG Art. 20a.',
  eigeneRechnungen: [],
};
