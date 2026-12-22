// ─── Hintergrundseite: Umziehen in der Schweiz ───────────────────────────────
//
// Entscheide Stebler Studios: 07.12.2026 zwei Seiten «Mieten» und «Umziehen»
// (in der Sitzung «Mieten»), 07./08.12.2026 die Fragen 2 bis 8 und am 08.12.2026
// «Bauen». Konzept mit Herleitung, Quellenprüfung und Entscheid-Tabelle:
// docs/entscheide/erklaerseite-umziehen-2026-12.md
//
// Warum eine Hintergrundseite (wie /todesfall/, /krankenkasse/) und nicht eine
// Erklärseite in scripts/seiten-inhalt.mjs: Entscheid «zuerst nur Deutsch». Erklär-
// seiten müssen in allen fünf Sprachen gleich gebaut sein; Hintergrundseiten sind
// nur Deutsch, belegen jede Aussage mit einer nummerierten Quelle und haben `pruefenBis`.
//
// Spiegelt die App-Seiten `umzug` (Ablauf) und `zusammenziehen`. Abgrenzung zu
// /mieten/: Kündigung durch die Vermieterschaft, Mieterhöhung, Anfangsmietzins und
// Mietbeiträge stehen dort; hier nur, wer selbst kündigt und auszieht.
//
// Diese Seite nennt KEINE Beträge in Franken und keine Kantonszahlen. Die Zahlen je
// Kanton stehen auf /kantone-im-vergleich/ und im Kantonsatlas; hier stehen die Regeln.
//
// Bewusst weggelassen, weil nicht belegt (Konzept, Abschnitt c): ab wann nach dem
// Umzug die neue Prämie gilt; eine Pflicht, den Umzug der Krankenkasse zu melden;
// welche Gemeinden bei eUmzugCH mitmachen; Meldepflicht im Zivildienst; ob Steueramt
// und Ausgleichskasse automatisch informiert werden; Bussen; Preise der Post; dass
// Mietende ohne Trauschein nur gemeinsam kündigen können (Rechtsprechung, kein Artikel).
//
// `pruefenBis`: Individualbesteuerung (angenommen 8.3.2026, Inkraftsetzung spätestens
// 1.1.2032, docs/sources/individualbesteuerung-status.md) ändert Teil 8 «Steuern».
// Bis dahin jährlich: Fassungen der Gesetze unten und die Seiten von ch.ch und Post.
// ─────────────────────────────────────────────────────────────────────────────

import { appBeispiel } from '../seiten-ziele.mjs';

export const UMZIEHEN = {
  pfad: 'umziehen',
  titel: 'Umziehen in der Schweiz: was dazugehört',
  kicker: 'Umziehen',
  brotkrume: 'Umziehen',
  beschreibung:
    'Wann Sie sich bei der Gemeinde melden, wer die neue Adresse sonst noch braucht, wie Sie aus der alten Wohnung kommen und was sich im neuen Kanton ändert. Mit Bewilligung und ohne Trauschein. In neun Teilen.',
  stand: 'keine Beträge auf dieser Seite. Gesetze in der im Dezember 2026 geltenden Fassung; Seiten von ch.ch und der Post gelesen am 6. Dezember 2026.',
  pruefenBis: '2027-12-31',
  schichten: true,
  zahlen: () => ({}),
  bloecke: {},
  bilderQuelle: 'scripts/seiten/umziehen.mjs (keine Zahlen, keine Bilder)',
  inhaltsverzeichnis: true,
  inhaltTitel: 'Neun Teile',
  // Bereichsfarbe Wohnen (Birne, src/data/lebensbereiche.js: #7E9A4E, dunkel #9DBA6A).
  // Die Textfarbe ist dunkler als die Birne, damit sie auf Weiss 4.5:1 erreicht.
  stilZusatz: `
    :root{ --heidel:#6C8343; --heidel-text:#5A6E36; --heidel-hauch:#EDF1E4 }
    @media (prefers-color-scheme: dark){ :root{ --heidel:#9DBA6A; --heidel-text:#B4CD8A; --heidel-hauch:#2C3025 } }`,
  hinweis:
    'Orientierung, keine Rechtsberatung. Wie die Anmeldung genau läuft, sagt Ihre Gemeinde.',
  vorbehalt:
    'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechtsberatung</strong>. Sie vereinfacht und lässt Ausnahmen weg. Massgebend sind die Gesetze in ihrer geltenden Fassung, Ihr Mietvertrag und die Auskunft der zuständigen Stelle: Gemeinde, Migrationsamt, Steueramt, Krankenkasse oder Strassenverkehrsamt.',
  vorspann:
    'Ein Umzug ist mehr als Kisten tragen. Die Gemeinde muss wissen, wo Sie wohnen, weil vieles daran hängt: welcher Kanton Ihre Steuern erhebt, welche Prämie Sie zahlen, wo Sie abstimmen. Diese Seite zeigt, was wann zu tun ist und warum, und was sich ändert, wenn Sie in einen anderen Kanton ziehen oder mit jemandem zusammenziehen.',
  abschnitte: [
    {
      id: 'gemeinde',
      titel: '1. Warum muss ich mich bei der Gemeinde melden?',
      bild: `<ol class="zeit kern" role="list" aria-label="Was wann ansteht">
        <li><span class="jahr">Vorher</span><span class="was">die alte Wohnung fristgerecht kündigen (Teil 4)</span></li>
        <li><span class="jahr">Umzugstag</span><span class="was">Wohnung abgeben (Teil 5)</span></li>
        <li><span class="jahr">14 Tage</span><span class="was">in der Regel: bei der neuen Gemeinde anmelden, bei der alten abmelden</span></li>
        <li><span class="jahr">Danach</span><span class="was">die neue Adresse überall nachführen (Teil 3)</span></li>
      </ol>`,
      kurz: 'Melden Sie sich in der Regel innert 14 Tagen nach dem Umzug bei der neuen Gemeinde an und bei der alten ab. [[q:chch]] [[q:rhg]]',
      wege: [
        { href: appBeispiel('umzug'), text: 'Umzug Schritt für Schritt (App)' },
        { href: '#online', text: 'Online melden' },
      ],
      html: `
        <p>Jede Gemeinde führt ein Einwohnerregister. Daraus erfahren andere Stellen, wo Sie wohnen, zum Beispiel das Stimmregister. Damit das Register stimmt, verlangt der Bund von den Kantonen, dass sich alle innert 14 Tagen nach dem Umzug melden. [[q:rhg]] Wie die Meldung genau läuft, regeln Kanton und Gemeinde.</p>
        <p>In der Regel melden Sie sich innert 14 Tagen bei der neuen Gemeinde an und bei der alten ab. Ziehen Sie innerhalb derselben Gemeinde um, teilen Sie der Einwohnerkontrolle die neue Adresse mit. [[q:chch]]</p>
        <p>Was Sie mitbringen müssen, sagt die Gemeinde; meist sind es ein Ausweis und der Mietvertrag. [[q:chch]]</p>
        <p class="merke"><strong>Zu spät?</strong> Melden Sie sich so bald wie möglich an. Die Gemeinde sagt Ihnen, was nun gilt.</p>`,
    },
    {
      id: 'online',
      titel: '2. Geht das auch online?',
      bild: '',
      kurz: 'Viele Gemeinden nehmen den Umzug online über eUmzugCH an. Ob Ihre dabei ist, zeigt die Seite nach Eingabe der Adresse. [[q:eumzug]] [[q:chch]]',
      wege: [{ href: '#gemeinde', text: 'Die Meldung bei der Gemeinde' }],
      html: `
        <p>Mit eUmzugCH melden Sie den Wohnortwechsel online, ohne auf die Gemeinde zu gehen. Das Angebot ist für Erwachsene gedacht, die selbst Verträge abschliessen dürfen, und nicht für Wochenaufenthalterinnen und Wochenaufenthalter. [[q:chch]] [[q:eumzug]]</p>
        <p>Nicht alle Gemeinden machen mit. Ob Ihre alte und Ihre neue Gemeinde dabei sind, sehen Sie auf eumzug.swiss, sobald Sie die Adresse eingeben. [[q:eumzug]] Sonst melden Sie sich am Schalter.</p>
        <p>Online ändert nichts an der Frist: Auch dann gilt in der Regel 14 Tage nach dem Umzug. [[q:chch]]</p>`,
    },
    {
      id: 'adresse',
      titel: '3. Wer muss die neue Adresse noch wissen?',
      bild: `<ul class="irrtum kern" role="list">
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Die Gemeinde meldet die neue Adresse allen weiter.</span><span class="richtig"><span class="sr-only">Richtig: </span>Vielen Stellen müssen Sie die Adresse selbst melden, einigen sogar mit Frist.</span></li>
      </ul>`,
      kurz: 'Post, Krankenkasse, Arbeitgeber, Bank und Versicherungen melden Sie selbst. Führerausweis, Fahrzeug und Militär haben je 14 Tage, der Hund zehn. [[q:vzv]] [[q:mdv]] [[q:tsv]]',
      wege: [
        { href: appBeispiel('umzug'), text: 'Merkliste «Adresse überall nachführen» (App)' },
        { href: appBeispiel('briefe'), text: 'Brief: Adressänderung (App)' },
      ],
      html: `
        <p>Selbst melden müssen Sie die neue Adresse der Post, der Krankenkasse, dem Arbeitgeber, der Bank und Ihren Versicherungen, zum Beispiel Hausrat, Haftpflicht und Auto. Bei der Post können Sie den Umzug melden und Ihre Briefe auf Wunsch eine Zeit lang an die neue Adresse nachsenden lassen. [[q:post]]</p>
        <h3>Wo eine Frist gilt</h3>
        <ul>
          <li><strong>Führerausweis:</strong> Die neue Adresse teilen Sie innert 14 Tagen der zuständigen Behörde am neuen Wohnsitz mit. [[q:vzv]]</li>
          <li><strong>Fahrzeug:</strong> Ändert sich etwas, das im Fahrzeugausweis steht, zum Beispiel Ihre Adresse, melden Sie es innert 14 Tagen. Steht das Fahrzeug neu in einem anderen Kanton, braucht es dort einen neuen Fahrzeugausweis. Massgebend ist, wo das Fahrzeug steht. [[q:vzv]]</li>
          <li><strong>Militärdienst:</strong> Wer militärdienstpflichtig ist, auch wer noch zur Rekrutierung muss, meldet die neue Adresse innert 14 Tagen dem Kreiskommando des Wohnsitzkantons. [[q:mg]] [[q:mdv]]</li>
          <li><strong>Hund:</strong> Die neue Adresse melden Sie innert zehn Tagen der zuständigen Stelle am neuen Wohnsitz. Sie trägt sie in die Hundedatenbank ein. [[q:tsv]]</li>
        </ul>
        <p>Ob das Steueramt und die Ausgleichskasse die neue Adresse von der Gemeinde erhalten, können wir hier nicht sagen. Fragen Sie im Zweifel nach.</p>`,
    },
    {
      id: 'kuendigen',
      titel: '4. Wie komme ich aus der alten Wohnung heraus?',
      bild: `<ol class="zeit kern" role="list" aria-label="Kündigung der Wohnung">
        <li><span class="jahr">Schriftlich</span><span class="was">kündigen, mit Unterschrift</span></li>
        <li><span class="jahr">Drei Monate</span><span class="was">Frist bis zu einem am Ort üblichen Termin, wenn im Vertrag nichts Längeres steht</span></li>
        <li><span class="jahr">Früher</span><span class="was">mit einer passenden Nachmieterin oder einem passenden Nachmieter, oder im Einvernehmen mit der Vermieterschaft</span></li>
      </ol>`,
      kurz: 'Eine Wohnung kündigen Sie schriftlich, mit drei Monaten Frist auf einen am Ort üblichen Termin. Früher geht es mit einer passenden Nachmieterin oder einem passenden Nachmieter. [[q:or]]',
      wege: [
        { href: appBeispiel('briefe'), text: 'Brief: Wohnung kündigen (App)' },
        { href: appBeispiel('umzug'), text: 'Schritt «Alte Wohnung kündigen» (App)' },
      ],
      html: `
        <p>Hier geht es um den Fall, dass Sie selbst kündigen. Kündigt die Vermieterschaft Ihnen, gelten eigene Regeln; sie stehen auf der Seite «Mieten».</p>
        <p>Eine Wohnung können Sie mit einer Frist von drei Monaten auf einen Termin kündigen, der am Ort üblich ist. [[q:or]] Der Vertrag kann eine längere Frist oder andere Termine vorsehen; schauen Sie im Mietvertrag nach. [[q:or]] Die Kündigung muss schriftlich sein. Das amtliche Formular braucht nur die Vermieterschaft, nicht Sie. [[q:or]]</p>
        <p><strong>Familienwohnung:</strong> Sind Sie verheiratet oder leben Sie in eingetragener Partnerschaft, braucht die Kündigung der gemeinsamen Wohnung die ausdrückliche Zustimmung der Ehepartnerin oder des Ehepartners, der Partnerin oder des Partners. Sonst ist sie ungültig. [[q:or]]</p>
        <p><strong>Früher ausziehen:</strong> Wollen Sie vor Ablauf der Frist ausziehen, schlagen Sie eine Person vor, die zahlungsfähig ist, für die Vermieterschaft zumutbar ist und den Vertrag zu den gleichen Bedingungen übernehmen will. Nur dann werden Sie von Ihren Pflichten aus dem Mietvertrag befreit. Ob eine Person zumutbar ist, kann umstritten sein. Sonst zahlen Sie die Miete, bis der Vertrag nach Gesetz oder Vertrag enden kann. [[q:or]] Sie können sich auch mit der Vermieterschaft auf ein früheres Ende einigen.</p>`,
    },
    {
      id: 'abgabe',
      titel: '5. Was passiert bei der Wohnungsabgabe und mit der Kaution?',
      bild: '',
      kurz: 'Bei der Abgabe prüft die Vermieterschaft die Wohnung und muss Mängel sofort melden. Die Kaution beträgt höchstens drei Monatsmieten und liegt, wenn sie in Geld geleistet ist, auf einem Konto auf Ihren Namen. [[q:or]]',
      wege: [{ href: '#kuendigen', text: 'Kündigen' }],
      html: `
        <p>Sie geben die Wohnung in dem Zustand zurück, der sich aus dem vertragsgemässen Gebrauch ergibt. Was sich durch normales Wohnen abnutzt, müssen Sie nicht ersetzen. [[q:or]]</p>
        <p>Bei der Rückgabe prüft die Vermieterschaft den Zustand der Wohnung und meldet Ihnen Mängel, für die Sie haften, sofort. Tut sie das nicht, verliert sie ihre Ansprüche, ausser bei Mängeln, die man bei einer üblichen Prüfung nicht erkennen konnte; solche muss sie sofort melden, sobald sie sie entdeckt. [[q:or]] Ein gemeinsames Protokoll bei der Abgabe hilft beiden Seiten.</p>
        <h3>Die Kaution</h3>
        <p>Eine Kaution darf höchstens drei Monatsmieten betragen. Ist sie in Geld oder Wertpapieren geleistet, muss die Vermieterschaft sie bei einer Bank auf einem Sparkonto oder in einem Depot auf Ihren Namen hinterlegen. [[q:or]] Die Bank gibt sie nur heraus, wenn Sie und die Vermieterschaft zustimmen, oder gestützt auf einen rechtskräftigen Zahlungsbefehl oder ein rechtskräftiges Urteil. Hat die Vermieterschaft innert eines Jahres nach Mietende keinen Anspruch rechtlich geltend gemacht, können Sie die Kaution von der Bank zurückverlangen. [[q:or]]</p>
        <h3>Die neue Wohnung</h3>
        <p>Finden Sie die Miete der neuen Wohnung zu hoch, können Sie sie unter bestimmten Voraussetzungen innert 30 Tagen nach dem Einzug bei der Schlichtungsbehörde prüfen lassen. [[q:or]] Mehr dazu auf der Seite «Mieten».</p>`,
    },
    {
      id: 'kanton',
      titel: '6. Was ändert sich, wenn ich den Kanton wechsle?',
      bild: `<ul class="irrtum kern" role="list">
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Wer im Herbst umzieht, zahlt in zwei Kantonen Steuern, je für einen Teil des Jahres.</span><span class="richtig"><span class="sr-only">Richtig: </span>In der Regel zählt der Kanton, in dem Sie am Ende des Jahres wohnen, für das ganze Jahr.</span></li>
      </ul>`,
      kurz: 'Ziehen Sie innerhalb der Schweiz um, zahlen Sie die Steuern in der Regel für das ganze Jahr im Kanton, in dem Sie am Ende des Jahres wohnen. Die Prämie der Krankenkasse richtet sich nach dem neuen Wohnort. [[q:sthg]] [[q:dbg]] [[q:kvg]]',
      wege: [
        { href: '/kantone-im-vergleich/', text: 'Kantone im Vergleich' },
        { href: appBeispiel('praemien'), text: 'Prämie prüfen (App)' },
        { href: appBeispiel('tax'), text: 'Steuern ansehen (App)' },
      ],
      html: `
        <h3>Steuern</h3>
        <p>Ziehen Sie innerhalb der Schweiz um, sind Sie für das ganze Jahr in dem Kanton steuerpflichtig, in dem Sie am Ende des Jahres wohnen. [[q:sthg]] [[q:dbg]] Eine Ausnahme ist Geld, das Sie auf einmal aus der Vorsorge beziehen, etwa aus der Pensionskasse. Es wird dort besteuert, wo Sie wohnen, wenn die Leistung fällig wird. [[q:sthg]] [[q:dbg]] Besitzen Sie im alten Kanton ein Haus oder eine Wohnung, bleiben Sie dort für dieses Grundstück steuerpflichtig, also für den Ertrag und das Vermögen daraus. [[q:sthg]]</p>
        <p class="merke"><strong>Mit Quellensteuer gilt etwas anderes:</strong> Wird die Steuer direkt vom Lohn abgezogen, zählt der Wohnkanton im Zeitpunkt jeder Lohnzahlung. [[q:dbg]] [[q:sthg]] Fragen Sie das Steueramt.</p>
        <h3>Krankenkasse</h3>
        <p>Für die Prämie ist der Wohnort massgebend. [[q:kvg]] Kantone können in Prämienregionen geteilt sein; welche Gemeinde zu welcher Region gehört, legt der Bund fest. [[q:regionen]] Melden Sie der Krankenkasse die neue Adresse; sie sagt Ihnen die neue Prämie. Vergleichen können Sie mit dem Prämienrechner des Bundes. [[q:priminfo]]</p>
        <p>Ist Ihre Krankenkasse am neuen Wohnort nicht tätig, müssen Sie zu einer anderen Kasse wechseln. Die alte Versicherung endet erst, wenn die neue Kasse ihr bestätigt hat, dass Sie ohne Unterbruch versichert sind. [[q:kvg]] Sonst gelten für einen Wechsel die üblichen Termine: auf Ende Juni oder Ende Dezember mit drei Monaten Kündigungsfrist, oder, wenn Ihnen die Kasse eine neue Prämie mitteilt, mit einem Monat Frist. [[q:kvg]] Schliessen Sie die neue Versicherung so ab, dass sie ab dem Umzugstag gilt.</p>
        <h3>Wie gross die Unterschiede sind</h3>
        <p>Diese Seite nennt keine Zahlen je Kanton. Prämie, Steuern und Miete der 26 Kantone stehen nebeneinander auf der Seite <a href="/kantone-im-vergleich/">Kantone im Vergleich</a> und als Karten im <a href="/kantonsatlas/#karte-steuer">Kantonsatlas</a>: <a href="/kantonsatlas/#karte-steuer">Steuern</a>, <a href="/kantonsatlas/#karte-praemie">Prämie</a>, <a href="/kantonsatlas/#karte-miete">Miete</a>, <a href="/kantonsatlas/#karte-leer">leere Wohnungen</a>.</p>`,
    },
    {
      id: 'bewilligung',
      titel: '7. Ich habe eine Bewilligung L, B oder C — darf ich einfach umziehen?',
      bild: '',
      kurz: 'Mit L oder B beantragen Sie vor einem Wechsel in einen anderen Kanton die Bewilligung des neuen Kantons. Melden müssen Sie sich innert 14 Tagen am neuen Ort. [[q:aig]] [[q:vzae]]',
      wege: [{ href: appBeispiel('bewilligung'), text: 'Aufenthalt und Fristen (App)' }],
      html: `
        <p>Wechseln Sie die Gemeinde oder den Kanton, melden Sie sich spätestens nach 14 Tagen am neuen Ort an und in derselben Frist am alten Ort ab. [[q:vzae]]</p>
        <p>Ziehen Sie mit einer Kurzaufenthaltsbewilligung (L) oder einer Aufenthaltsbewilligung (B) in einen anderen Kanton, beantragen Sie <strong>vorher</strong> die Bewilligung des neuen Kantons. [[q:aig]] Mit B haben Sie Anspruch darauf, wenn Sie nicht arbeitslos sind und kein Grund für einen Widerruf der Bewilligung vorliegt. Mit einer Niederlassungsbewilligung (C) haben Sie Anspruch auf den Kantonswechsel, wenn kein Grund für einen Widerruf vorliegt. [[q:aig]] Ob die Voraussetzungen erfüllt sind, entscheidet das Migrationsamt. Für einen nur vorübergehenden Aufenthalt in einem anderen Kanton braucht es keine Bewilligung. [[q:aig]]</p>
        <p>Für Staatsangehörige der EU und der EFTA gilt dieses Gesetz nur, soweit das Abkommen über die Personenfreizügigkeit nichts anderes bestimmt. [[q:aig]] Fragen Sie vor dem Umzug beim Migrationsamt des neuen Kantons nach, wie es bei Ihnen läuft.</p>`,
    },
    {
      id: 'zusammenziehen',
      titel: '8. Wir ziehen zusammen, ohne zu heiraten — was gilt?',
      bild: `<ul class="irrtum kern" role="list">
        <li><span class="falsch"><span class="sr-only">Irrtum: </span>Wer lange zusammenlebt, ist rechtlich wie verheiratet.</span><span class="richtig"><span class="sr-only">Richtig: </span>Ohne Trauschein gilt vieles nicht von selbst: kein Erbe, keine Witwen- oder Witwerrente. Vieles lässt sich aber selbst regeln.</span></li>
      </ul>`,
      kurz: 'Ohne Trauschein gelten viele Regeln der Ehe nicht. Wer gemeinsam mietet, haftet oft für die ganze Miete. Erben können Sie einander nur mit Testament oder Erbvertrag. Vieles lässt sich selbst regeln. [[q:or]] [[q:zgb]]',
      wege: [
        { href: appBeispiel('zusammenziehen'), text: 'Zusammenziehen ohne Trauschein (App)' },
        { href: appBeispiel('vorsorgeauftrag'), text: 'Vorsorgeauftrag und Patientenverfügung (App)' },
      ],
      html: `
        <h3>Die Wohnung</h3>
        <p>Unterschreiben Sie beide den Mietvertrag, sind Sie beide Mieterin oder Mieter. Oft steht im Vertrag, dass Sie solidarisch haften. Dann kann die Vermieterschaft die ganze Miete von jeder Person verlangen, bis alles bezahlt ist. [[q:or]] Schauen Sie im Vertrag nach. Der besondere Schutz der Familienwohnung aus Teil 4 gilt nur für Ehe und eingetragene Partnerschaft. [[q:or]]</p>
        <h3>Was wem gehört</h3>
        <p>Ein Güterrecht wie in der Ehe gibt es für Sie nicht. Wer was bezahlt, wem Möbel und Anschaffungen gehören und was bei einer Trennung gilt, können Sie in einem Vertrag frei festhalten, soweit das Gesetz nichts anderes vorschreibt. [[q:or]] Eine einfache Liste, wer was mitgebracht hat, hilft später oft.</p>
        <h3>Erben und Vorsorge</h3>
        <p>Ihre Partnerin oder Ihr Partner ohne Trauschein erbt von Gesetzes wegen nichts. Soll sie oder er etwas erhalten, braucht es ein Testament oder einen Erbvertrag, im Rahmen der Pflichtteile. [[q:zgb]] Eine Witwen- oder Witwerrente der AHV gibt es nur nach einer Ehe oder eingetragenen Partnerschaft. [[q:ahvg]] [[q:atsg]]</p>
        <p>Die Pensionskasse kann in ihrem Reglement eine Leistung an die Partnerin oder den Partner vorsehen, zum Beispiel nach mindestens fünf Jahren ununterbrochenem Zusammenleben bis zum Tod. Ob sie das tut, steht im Reglement. Keinen Anspruch hat, wer schon eine Witwen- oder Witwerrente bezieht. [[q:bvg]]</p>
        <h3>Im Ernstfall</h3>
        <p>Können Sie selbst nicht mehr entscheiden, darf Sie bei medizinischen Entscheiden die Person vertreten, die mit Ihnen im gemeinsamen Haushalt lebt und Ihnen regelmässig und persönlich beisteht. Vor ihr kommen aber andere, etwa eine Person aus Ihrer Patientenverfügung. [[q:zgb]]</p>
        <p>Für Geld und Post gibt es ohne Trauschein kein Vertretungsrecht von Gesetzes wegen, anders als in der Ehe. Vorsorgen lässt sich mit einem Vorsorgeauftrag. [[q:zgb]]</p>
        <h3>Steuern</h3>
        <p>Jede Person füllt ihre eigene Steuererklärung aus. [[q:dbg]] Zusammengerechnet werden die Einkommen nur bei Ehe und eingetragener Partnerschaft. [[q:dbg]]</p>
        <h3>Kinder</h3>
        <p>Sind die Eltern nicht verheiratet, entsteht das Kindesverhältnis zum Vater durch Anerkennung oder durch Urteil. [[q:zgb]] Für die gemeinsame elterliche Sorge geben die Eltern in der Regel eine gemeinsame Erklärung ab. [[q:zgb]]</p>`,
    },
    {
      id: 'fragen',
      titel: '9. Häufige Fragen',
      bild: '',
      kurz: 'Sechs Fragen, die oft gestellt werden, mit kurzen Antworten.',
      wege: [{ href: '#gemeinde', text: 'Zurück zum Anfang' }],
      html: `
        <h3>Muss ich mich auch melden, wenn ich in derselben Gemeinde umziehe?</h3>
        <p>Ja. Teilen Sie der Einwohnerkontrolle die neue Adresse mit. [[q:chch]]</p>
        <h3>Ich habe die 14 Tage verpasst. Was jetzt?</h3>
        <p>Melden Sie sich so bald wie möglich an. Die Gemeinde sagt Ihnen, was nun gilt.</p>
        <h3>Ich ziehe im Dezember um. Wo zahle ich Steuern?</h3>
        <p>In der Regel für das ganze Jahr in dem Kanton, in dem Sie am Ende des Jahres wohnen. Ausnahmen gibt es bei Quellensteuer, bei Geld aus der Vorsorge und bei einem Haus im alten Kanton (Teil 6). [[q:sthg]] [[q:dbg]]</p>
        <h3>Muss ich bei einem Umzug die Krankenkasse wechseln?</h3>
        <p>Nur wenn Ihre Kasse am neuen Wohnort nicht tätig ist. Sonst gelten die üblichen Termine für einen Wechsel (Teil 6). [[q:kvg]]</p>
        <h3>Kann ich früher aus dem Mietvertrag?</h3>
        <p>Meist ja, wenn Sie eine passende Nachmieterin oder einen passenden Nachmieter vorschlagen. Ob die Person passt, kann umstritten sein (Teil 4). [[q:or]]</p>
        <h3>Erbt meine Partnerin, mein Partner ohne Trauschein?</h3>
        <p>Nein, nur mit einem Testament oder einem Erbvertrag (Teil 8). [[q:zgb]]</p>`,
    },
  ],
  // Externe Quellen als nummerierte Belege ([[q:schluessel]] im Text). Fedlex rendert im
  // Browser: der Link zeigt auf den Erlass, die Artikel stehen in `belegt`. Gelesen am
  // 06.12.2026 im Wortlaut (Fedlex-Filestore, neueste geltende Fassung über SPARQL);
  // link-checker 06.12.2026: alle erreichbar, eli-Adressen per Erlassdatum dem Gesetz zugeordnet.
  quellen: [
    { key: 'rhg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 431.02', titel: 'Registerharmonisierungsgesetz (RHG)', url: 'https://www.fedlex.admin.ch/eli/cc/2006/619/de', belegt: 'Art. 11 Bst. a (die Kantone sorgen dafür, dass man sich innert 14 Tagen nach dem Umzug meldet)', amtlich: true },
    { key: 'chch', herausgeber: 'ch.ch, Portal von Bund, Kantonen und Gemeinden', titel: 'Ab- und Anmelden bei der Wohngemeinde', datum: 'gelesen 06.12.2026', url: 'https://www.ch.ch/de/wohnen/umzug/ab-und-anmelden-bei-der-wohngemeinde/', belegt: '«in der Regel» innert 14 Tagen anmelden, bei der alten Gemeinde abmelden; Umzug in derselben Gemeinde; eUmzugCH für handlungsfähige Erwachsene, nicht für Wochenaufenthalt', amtlich: true },
    { key: 'eumzug', herausgeber: 'eUmzugCH (verlinkt von ch.ch)', titel: 'Wohnortwechsel online melden', datum: 'gelesen 06.12.2026', url: 'https://www.eumzug.swiss', belegt: 'Online-Meldung; ob eine Gemeinde mitmacht, zeigt die Seite nach Eingabe der Adresse', amtlich: false },
    { key: 'post', herausgeber: 'Die Schweizerische Post', titel: 'Umzug melden und Post nachsenden lassen', datum: 'gelesen 06.12.2026', url: 'https://www.post.ch/de/empfangen/umzug', belegt: 'Umzug melden, Nachsendung auf Wunsch', amtlich: false },
    { key: 'vzv', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 741.51', titel: 'Verkehrszulassungsverordnung (VZV)', url: 'https://www.fedlex.admin.ch/eli/cc/1976/2423_2423_2423/de', belegt: 'Art. 26 Abs. 2 (Führerausweis: neue Adresse innert 14 Tagen), 74 Abs. 1 Bst. b und Abs. 5 (Fahrzeugausweis, Meldung innert 14 Tagen), 77 (Standort)', amtlich: true },
    { key: 'mg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 510.10', titel: 'Militärgesetz (MG)', url: 'https://www.fedlex.admin.ch/eli/cc/1995/4093_4093_4093/de', belegt: 'Art. 27 Abs. 1 Bst. b (Meldepflicht der Militärdienstpflichtigen, auch der Stellungspflichtigen)', amtlich: true },
    { key: 'mdv', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 512.21', titel: 'Verordnung über die Militärdienstpflicht (MDV)', url: 'https://www.fedlex.admin.ch/eli/cc/2017/810/de', belegt: 'Art. 41 Abs. 1 (innert 14 Tagen, Kreiskommando des Wohnsitzkantons)', amtlich: true },
    { key: 'tsv', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 916.401', titel: 'Tierseuchenverordnung (TSV)', url: 'https://www.fedlex.admin.ch/eli/cc/1995/3716_3716_3716/de', belegt: 'Art. 17d Abs. 3 (Hund: Adressänderung innert zehn Tagen an die Stelle des neuen Wohnsitzes), 17e (Eintrag in die Datenbank)', amtlich: true },
    { key: 'or', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 220', titel: 'Obligationenrecht (OR)', url: 'https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de', belegt: 'Art. 19 (Vertragsfreiheit), 143 und 144 (Solidarität durch Erklärung, Wirkung), 257e (Kaution), 264 (vorzeitige Rückgabe), 266a Abs. 1, 266c (Frist Wohnung), 266l (Schriftform, Formular), 266m und 266o (Familienwohnung), 267 Abs. 1, 267a (Rückgabe, Prüfung, Mängel), 270 Abs. 1 (Anfangsmietzins), 544 Abs. 3 (einfache Gesellschaft)', amtlich: true },
    { key: 'sthg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 642.14', titel: 'Steuerharmonisierungsgesetz (StHG)', url: 'https://www.fedlex.admin.ch/eli/cc/1991/1256_1256_1256/de', belegt: 'Art. 4b Abs. 1 (Kanton am Ende der Steuerperiode; Kapitalleistungen), Abs. 2 (Liegenschaft), 38 Abs. 1 Bst. a (Quellensteuer)', amtlich: true },
    { key: 'dbg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 642.11', titel: 'Bundesgesetz über die direkte Bundessteuer (DBG)', url: 'https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de', belegt: 'Art. 9 Abs. 1 und 1bis (zusammengerechnet nur bei Ehe und eingetragener Partnerschaft), 40 Abs. 1 (Steuerperiode), 124 Abs. 2 (eigene Erklärung), 105 Abs. 1 und 4 (Kanton am Ende der Steuerperiode; Kapitalleistungen), 107 Abs. 1 Bst. a (Quellensteuer), 124 (eigene Steuererklärung)', amtlich: true },
    { key: 'kvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 832.10', titel: 'Bundesgesetz über die Krankenversicherung (KVG)', url: 'https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de', belegt: 'Art. 7 Abs. 1 bis 3 und 5 (Wechsel; Ende bei Umzug aus dem Tätigkeitsgebiet; Ende erst mit Bestätigung der neuen Kasse), 61 Abs. 2 und 2bis (Wohnort massgebend, Prämienregionen)', amtlich: true },
    { key: 'regionen', herausgeber: 'Bundesamt für Gesundheit', titel: 'Prämienregionen', url: 'https://www.bag.admin.ch/de/krankenversicherung-praemienregionen', belegt: 'Prämienregion je Gemeinde', amtlich: true },
    { key: 'priminfo', herausgeber: 'Bundesamt für Gesundheit', titel: 'Prämienrechner (Priminfo)', url: 'https://www.priminfo.admin.ch/de/praemien', belegt: 'die eigene Prämie am neuen Ort vergleichen', amtlich: true },
    { key: 'aig', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 142.20', titel: 'Ausländer- und Integrationsgesetz (AIG)', url: 'https://www.fedlex.admin.ch/eli/cc/2007/758/de', belegt: 'Art. 2 Abs. 2 und 3 (EU/EFTA: Vorrang der Freizügigkeitsabkommen), 37 Abs. 1 bis 4 (Kantonswechsel mit L, B, C; vorübergehender Aufenthalt)', amtlich: true },
    { key: 'vzae', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 142.201', titel: 'Verordnung über Zulassung, Aufenthalt und Erwerbstätigkeit (VZAE)', url: 'https://www.fedlex.admin.ch/eli/cc/2007/759/de', belegt: 'Art. 15 Abs. 1 (innert 14 Tagen am neuen Ort an- und am alten abmelden)', amtlich: true },
    { key: 'zgb', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 210', titel: 'Schweizerisches Zivilgesetzbuch (ZGB)', url: 'https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de', belegt: 'Art. 260 und 261 (Anerkennung, Vaterschaftsklage), 298a (gemeinsame Erklärung), 360 (Vorsorgeauftrag), 374 (Vertretungsrecht nur Ehe und eingetragene Partnerschaft), 378 Abs. 1 Ziff. 4 (Vertretung bei medizinischen Massnahmen, Urteilsunfähigkeit), 457 bis 466 (gesetzliche Erben), 481, 505, 512 (Testament, Erbvertrag)', amtlich: true },
    { key: 'ahvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.10', titel: 'Bundesgesetz über die Alters- und Hinterlassenenversicherung (AHVG)', url: 'https://www.fedlex.admin.ch/eli/cc/63/837_843_843/de', belegt: 'Art. 23 und 24 (Witwen- und Witwerrente nur nach Ehe; für die eingetragene Partnerschaft gilt sie gemäss ATSG Art. 13a Abs. 2 wie für Witwer)', amtlich: true },
    { key: 'atsg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 830.1', titel: 'Bundesgesetz über den Allgemeinen Teil des Sozialversicherungsrechts (ATSG)', url: 'https://www.fedlex.admin.ch/eli/cc/2002/510/de', belegt: 'Art. 13a Abs. 2 (eingetragene Partnerschaft wie Witwer)', amtlich: true },
    { key: 'bvg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.40', titel: 'Bundesgesetz über die berufliche Alters-, Hinterlassenen- und Invalidenvorsorge (BVG)', url: 'https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de', belegt: 'Art. 20a Abs. 1 Bst. a (Begünstigung nach Reglement, fünf Jahre Lebensgemeinschaft), Abs. 2 (nicht bei laufender Witwen- oder Witwerrente)', amtlich: true },
  ],
  quellenHinweis:
    'Maloja Plana steht mit diesen Stellen in keiner Verbindung; die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung. Die Post ist ein Unternehmen, eUmzugCH ein Online-Angebot, das ch.ch verlinkt; die übrigen Quellen sind Gesetze des Bundes, ch.ch und Seiten von Bundesstellen.',
  // Fassungen am Volltext geprüft 06.12.2026 (Fedlex-Filestore, neueste geltende Fassung): RHG 1.1.2022,
  // AIG 1.11.2026, StHG 1.1.2025, DBG 2.9.2026, KVG 1.7.2026, VZV 1.1.2026, OR 1.10.2026, TSV 1.11.2026,
  // dazu VZAE, MG, MDV, ZGB, BVG (je Fassung vom 6.12.2026). AHVG und ATSG wie in der App (de.js, zusammenziehen).
  // Prüfungen 08.12.2026 am fertigen Text: swiss-precision-pruefer, rechts-pruefer, copy-pruefer; Befunde eingearbeitet.
  gesetze: 'RHG Art. 11; VZAE Art. 15; AIG Art. 2, 37; StHG Art. 4b, 38; DBG Art. 9, 40, 105, 107, 124; KVG Art. 7, 61; VZV Art. 26, 74, 77; MG Art. 27; MDV Art. 41; TSV Art. 17d, 17e; OR Art. 19, 143, 144, 257e, 264, 266a, 266c, 266l, 266m, 266o, 267, 267a, 270, 544; ZGB Art. 260, 261, 298a, 360, 374, 378, 457 bis 466, 481, 505, 512; AHVG Art. 23, 24; ATSG Art. 13a; BVG Art. 20a;.',
  eigeneRechnungen: [
    'Keine. Diese Seite rechnet nichts und nennt keine Beträge. Die eigene Prämie zeigt der Prämienrechner des Bundes, die Zahlen je Kanton die Seite «Kantone im Vergleich».',
  ],
};
