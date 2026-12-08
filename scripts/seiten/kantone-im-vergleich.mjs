// ─── Hintergrundseite: Kantone im Vergleich ──────────────────────────────────
//
// Schritt 2 nach dem Entscheid «Weg A» (04.11.2026): Zahlen aus dem
// Maloja-Kantonsatlas nebeneinander, damit sichtbar wird, was der Wohnort für
// einen Haushalt ausmacht. Vorschlag und Nachträge:
// stebler-studios/VORSCHLAG-erklaerseiten-in-maloja-2026-11-04.md (ausserhalb
// dieses Repos).
//
// Gleiche Art wie /krankenkasse/ (Begründung im Kopf von krankenkasse.mjs):
// Zahlen erlaubt, aber nur aus Daten ({{platzhalter}}, scripts/seiten-vergleich.mjs),
// mit sichtbarem Stand und Prüfdatum.
//
// Regeln aus dem Atlas-Entscheid vom 24.10.2026: keine Rangliste, keine
// Wertungsfarben; ein Zusammenhang ist eine Beobachtung, keine Erklärung.
// Befunde und Forderungen gehören NICHT auf diese Seite (offen: E1–E6 der
// Entscheid-Vorlage Befunde/Petitionen).
// ─────────────────────────────────────────────────────────────────────────────

export const KANTONE_IM_VERGLEICH = {
  pfad: 'kantone-im-vergleich',
  titel: 'Kantone im Vergleich: was der Wohnort ausmacht',
  beschreibung:
    'Prämie, Steuern, Miete, Unterstützung, Familie, Arbeit: die Zahlen der 26 Kantone nebeneinander, mit Quelle und Stand, ohne Rangliste.',
  brotkrume: 'Kantone im Vergleich',
  kicker: 'Kantone im Vergleich',
  inhaltTitel: 'Inhalt',
  stand: 'Prämien 2027 (BAG, September 2026); Prämienlast mit Prämie 2026, Einkommen 2022 (ESTV) und Verbilligung 2025 (BAG); Steuern 2026; Mieten und Löhne 2024; Sozialhilfe 2025; EL Dezember 2025; Leerwohnungen Juni 2026; Arbeitslosigkeit September 2026; Familienzulagen 2026; Kita-Abzug Steuerjahr 2026.',
  // Die Zahlen veralten in Schüben: Familienzulagen und Kita-Abzug im Januar,
  // Sozialhilfe im Dezember, die Arbeitslosenquote monatlich. Fachprüfung
  // 04.11.2026: Prüfdatum vor die eigenen Stichtage gelegt. Danach wird der Test rot.
  pruefenBis: '2027-01-15',
  hinweis:
    'Orientierung, keine Rechts- oder Finanzberatung. Kantonsdurchschnitte sagen wenig über einen einzelnen Haushalt; jede Zahl hat ihre eigene Grundlage und ihren eigenen Stand.',
  vorbehalt:
    'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Statistiken — keine Rechts-, Versicherungs- oder Finanzberatung</strong>. Sie vergleicht Durchschnitte, die verschieden erhoben werden und verschieden alt sind. Sie bewertet die Kantone nicht. Die Tabellen sind nach der Zahl sortiert, nicht nach Güte: Eine tiefe Zahl ist nicht besser und eine hohe nicht schlechter, hinter jeder stehen eigene Kosten, Löhne und Entscheide. Massgebend sind die zuständigen Stellen.',
  vorspann:
    'Wer in der Schweiz umzieht, wechselt oft mehr als die Wohnung. Prämie, Steuern, Miete und die Hilfe, die es gibt, hängen vom Kanton ab. Diese Seite stellt die Zahlen der 26 Kantone nebeneinander, damit sichtbar wird, wie gross die Unterschiede sind. Sie bewertet die Kantone nicht. Was beim Umziehen sonst dazugehört, steht auf der Seite <a href="/umziehen/">Umziehen</a>.',
  // 08.12.2026: letzter Satz mit Link nach Entscheid Stebler Studios (Konzept Umziehen, Frage 5).
  inhaltsverzeichnis: true,
  // Drei Schichten (Brand Book §8, 09.11.2026): zuerst ein Punktstreifen je
  // Zahl (scripts/seiten-vergleich.mjs, streifen), dann ein Satz aus dem
  // gegengelesenen Text, die Tabellen aufklappbar, Wege.
  schichten: true,
  stilZusatz: `
    .streifen{ margin:0 0 20px }
    .streifen-titel{ font-size:15px; font-weight:600; margin:0 0 8px }
    .streifen-achse{ position:relative; height:24px; margin:0 8px }
    .streifen-achse::before{ content:""; position:absolute; left:0; right:0; top:11px; height:2px; background:var(--rand) }
    .streifen-achse i{ position:absolute; top:6px; width:12px; height:12px; margin-left:-6px; box-sizing:border-box; border-radius:50%; border:1.5px solid var(--heidel); background:var(--flaeche) }
    .streifen-achse b{ position:absolute; top:0; height:24px; width:2px; margin-left:-1px; background:var(--text) }
    .streifen-ende{ display:flex; justify-content:space-between; gap:12px; margin:6px 0 0; font-size:13px; color:var(--leise) }
    .streifen-ende span:last-child{ text-align:right }
    .streifen-ch{ position:relative; height:18px; margin:0 8px; font-size:13px; color:var(--leise) }
    .streifen-ch span{ position:absolute; transform:translateX(-50%); white-space:nowrap }
    .streifen-ende strong{ color:var(--text); font-weight:600 }
    .streifen-legende{ margin:4px 0 0; font-size:13px }
    .streifen-legende i{ display:inline-block; width:10px; height:10px; box-sizing:border-box; border-radius:50%; border:1.5px solid var(--heidel); vertical-align:middle }
    .streifen-legende b{ display:inline-block; width:2px; height:12px; background:var(--text); vertical-align:middle; margin-left:6px }
    @media (forced-colors:active){ .streifen-achse b, .streifen-legende b, .streifen-achse::before{ background:CanvasText; forced-color-adjust:none } }`,
  abschnitte: [
    {
      id: 'praemie-einkommen',
      titel: '1. Wie schwer wiegt die Prämie?',
      bild: '<!--FIG:spraemie-->',
      kurz: 'Die mittlere Prämie für Erwachsene liegt {{jahr}} je nach Kanton zwischen {{v.praemie.tief}} und {{v.praemie.hoch}} Franken; wie schwer sie wiegt, hängt auch vom Einkommen ab. [[q:praemienKantone]]',
      wege: [{ href: '/krankenkasse/', text: 'Krankenkasse erklärt' }, { href: '/praemienverbilligung/', text: 'Prämienverbilligung' }],
      html: `
        <p>Die mittlere Prämie für Erwachsene liegt {{jahr}} zwischen {{v.praemie.tief}} Franken {{v.praemie.tiefName}} und {{v.praemie.hoch}} Franken {{v.praemie.hochName}}, in der ganzen Schweiz bei {{v.praemie.ch}} Franken. [[q:praemienKantone]] Kantonale Massnahmen, die die Prämie selbst senken, sind in diesen Zahlen nicht getrennt ausgewiesen. Warum das so ist, erklärt die Seite <a href="/krankenkasse/">Krankenkasse erklärt</a>.</p>
<!--TAB:vpraemie-->
        <p>Ob eine Prämie schwer wiegt, hängt auch vom Einkommen ab. Die Prämienlast setzt die Jahresprämie 2026 ins Verhältnis zum Median-Reineinkommen 2022 aus der Steuerstatistik, also dem Einkommen nach Abzügen, bei dem die eine Hälfte mehr und die andere weniger hat. Für eine unverheiratete Person mit diesem Einkommen liegt sie zwischen {{v.last.tief}} {{v.last.tiefName}} und {{v.last.hoch}} {{v.last.hochName}}. [[q:estvStatistik]]</p>
        <p>Rechnet man die Prämienverbilligung, die ein Kanton insgesamt auszahlt, auf alle Versicherten um, sinkt dieser Rechenwert auf {{v.lastNachIpv.tief}} {{v.lastNachIpv.tiefName}} bis {{v.lastNachIpv.hoch}} {{v.lastNachIpv.hochName}}{{v.lastNachIpv.hochZusatz}}. [[q:bagOkp]] Das ist nicht die Last einer bestimmten Person: Die Verbilligung geht vor allem an Haushalte mit tiefem Einkommen und an Kinder, eine Person mit Medianeinkommen erhält je nach Kanton keine oder wenig.</p>
<!--TAB:vlast-->
        <p class="leise"><strong>Vorbehalte:</strong> Prämie, Einkommen und Verbilligung stammen aus drei verschiedenen Jahren; quellenbesteuerte Personen fehlen, und die Lohnentwicklung seit 2022 ist nicht drin. Die Verbilligung umfasst alle 2025 ausbezahlten Beiträge, auch Nachzahlungen für Vorjahre. Solche Nachzahlungen fallen in einigen Kantonen stärker ins Gewicht, vor allem in Zürich, Appenzell Innerrhoden und Graubünden; dort liegt der Rechenwert tiefer, als er für das Jahr 2025 allein wäre. Im Kanton Aargau ist es umgekehrt: Die Beiträge für Vorjahre ergeben dort unter dem Strich weniger als null, der Rechenwert liegt deshalb etwas höher. Im Kanton Zürich wird die Verbilligung zuerst provisorisch ausbezahlt und später abgerechnet. [[q:zhIpv]] Kantonale Massnahmen, die die Prämie selbst senken, sind in diesen Zahlen nicht getrennt ausgewiesen. Ob Sie Anspruch auf Verbilligung haben, steht auf der Seite <a href="/praemienverbilligung/">Prämienverbilligung</a>.</p>`,
    },
    {
      id: 'steuern',
      titel: '2. Wie viel bleibt nach den Steuern?',
      bild: '<!--FIG:ssteuer-->',
      kurz: 'Ein Beispiel für eine einzige Lebenslage: ledig, ohne Kinder, ohne Konfession, 80\'000 Franken Bruttolohn, Steuern an Bund, Kanton und Gemeinde im Kantonshauptort, Steuerjahr 2026. In anderen Gemeinden desselben Kantons sieht es anders aus. [[q:estvSteuerrechner]]',
      wege: [{ href: '/steuern/', text: 'Steuern' }],
      html: `
        <p>Bei 80'000 Franken Bruttolohn zahlt eine ledige Person ohne Kinder und ohne Konfession im Kantonshauptort zwischen {{v.steuer.tief}} des Lohns {{v.steuer.tiefName}} und {{v.steuer.hoch}} {{v.steuer.hochName}} an Bund, Kanton und Gemeinde. [[q:estvSteuerrechner]] Auch innerhalb eines Kantons zählt die Gemeinde; die Spalte «Gemeinden im Kanton» zeigt die Spanne von der tiefsten zur höchsten Belastung.</p>
<!--TAB:vsteuer-->
        <p class="leise">Ein Beispiel für eine einzige Lebenslage. Mit Kindern, Partnerin oder Partner, Vermögen oder anderem Lohn sieht die Rechnung anders aus; wie die Steuern aufgebaut sind, steht auf der Seite <a href="/steuern/">Steuern</a>.</p>`,
    },
    {
      id: 'wohnen',
      titel: '3. Was kostet das Wohnen?',
      bild: '<!--FIG:swohnen-->',
      kurz: 'Eine 3-Zimmer-Wohnung kostete 2024 im Durchschnitt zwischen {{v.mieteAnteil.tief}} und {{v.mieteAnteil.hoch}} eines Vollzeit-Medianlohns (brutto) der Grossregion. Wer Teilzeit arbeitet oder mit dem Nettolohn rechnet, kommt auf mehr. [[q:bfsMiete]] [[q:bfsLse]]',
      wege: [{ href: '#nebeneinander', text: 'Alle Zahlen nebeneinander' }, { href: '/kantonsatlas/', text: 'Kantonsatlas' }],
      html: `
        <p>Eine 3-Zimmer-Wohnung kostete 2024 im Durchschnitt zwischen {{v.miete.tief}} Franken im Monat {{v.miete.tiefName}} und {{v.miete.hoch}} Franken {{v.miete.hochName}}, in der ganzen Schweiz {{v.miete.ch}} Franken. [[q:bfsMiete]] Gemessen am Medianlohn der Region sind das zwischen {{v.mieteAnteil.tief}} und {{v.mieteAnteil.hoch}}. [[q:bfsLse]]</p>
<!--TAB:vmiete-->
<!--TAB:vmieteanteil-->
        <p>Wie leicht man eine Wohnung findet, zeigt die Leerwohnungsziffer: der Anteil der Wohnungen und Einfamilienhäuser, die an einem Stichtag leer stehen und zur Miete oder zum Kauf angeboten sind. Sie reichte am 1. Juni 2026 von {{v.leer.tief}} {{v.leer.tiefName}} bis {{v.leer.hoch}} {{v.leer.hochName}}. [[q:bfsLeer]]</p>
<!--TAB:vleer-->
        <p class="leise"><strong>Vorbehalte:</strong> Die Mieten sind Durchschnitte aller vermieteten Wohnungen, auch langjähriger Verträge, nicht die Preise neuer Inserate; in kleinen Kantonen sind sie unsicherer geschätzt. Der Medianlohn ist ein Bruttolohn, auf eine Vollzeitstelle umgerechnet, und gilt für eine der sieben Grossregionen, nicht für den einzelnen Kanton. Wer Teilzeit arbeitet oder mit dem Nettolohn rechnet, kommt auf einen höheren Anteil.</p>`,
    },
    {
      id: 'unterstuetzung',
      titel: '4. Wie viele beziehen Unterstützung?',
      bild: '<!--FIG:sunterstuetzung-->',
      kurz: 'Die Quoten zeigen, wer bezieht, nicht, wer Anspruch hätte.',
      wege: [{ href: '/sozialhilfe/', text: 'Sozialhilfe' }, { href: '/was-steht-mir-zu/', text: 'Was steht mir zu?' }],
      html: `
        <p>Die Sozialhilfequote zeigt, wie viele Menschen im Jahr wirtschaftliche Sozialhilfe, also Geld vom Sozialdienst, bezogen haben. Sie lag 2025 zwischen {{v.sozialhilfe.tief}} {{v.sozialhilfe.tiefName}} und {{v.sozialhilfe.hoch}} {{v.sozialhilfe.hochName}}, in der ganzen Schweiz bei {{v.sozialhilfe.ch}}. Seit dem Jahr 2025 erstellt das Bundesamt für Statistik die Zahlen vollständig nach einer neuen Methode; Vergleiche mit früheren Jahren sind darum nur mit Vorsicht möglich. [[q:bfsSozialhilfe]]</p>
        <p>Ergänzungsleistungen (EL) helfen, wenn AHV- oder IV-Rente und eigenes Einkommen die Lebenskosten nicht decken. Im Dezember 2025 bezogen sie zwischen {{v.el.tief}} der Menschen mit Altersrente {{v.el.tiefName}} und {{v.el.hoch}} {{v.el.hochName}}. [[q:bsvEl]]</p>
<!--TAB:vunterstuetzung-->
        <p class="leise"><strong>Vorbehalt:</strong> Die Quoten zeigen, wer bezieht, nicht, wer Anspruch hätte. Wer eine Leistung nicht beantragt, fehlt in der Statistik. Die Regeln, das Vermögen, die Mieten und die Finanzierung von Heimaufenthalten unterscheiden sich von Kanton zu Kanton. Eine hohe Quote kann auf mehr Bedarf hindeuten, aber auch darauf, dass die Leistung bekannter ist oder leichter beantragt wird.</p>`,
    },
    {
      id: 'familie',
      titel: '5. Was bekommen Familien?',
      bild: '<!--FIG:sfamilie-->',
      kurz: 'Die Kinderzulage beträgt 2026 in allen Kantonen mindestens {{v.kinderzulage.tief}} Franken im Monat, das gesetzliche Minimum. [[q:bsvFamz]] Die Grafik zeigt den ersten Ansatz; viele Kantone zahlen für ältere Kinder oder ab dem dritten Kind mehr.',
      wege: [{ href: '/was-steht-mir-zu/', text: 'Was steht mir zu?' }],
      html: `
        <p>Die Kinderzulage beträgt 2026 in allen Kantonen mindestens {{v.kinderzulage.tief}} Franken im Monat, das gesetzliche Minimum nach dem Familienzulagengesetz. Den höchsten ersten Ansatz gibt es {{v.kinderzulage.hochName}}: {{v.kinderzulage.hoch}} Franken. [[q:bsvFamz]] Viele Kantone zahlen ab einem bestimmten Alter oder ab dem dritten Kind mehr, und in der Landwirtschaft gelten eigene Ansätze; die Tabelle zeigt den ersten Ansatz.</p>
<!--TAB:vfamilie-->
        <p>Für die Betreuung durch Kita, Tagesfamilie oder Hort lassen sich bei den Steuern die belegten Kosten abziehen, bis zu einer Grenze. Das gilt für Kinder unter 14, die im gleichen Haushalt leben wie die Person, die für ihren Unterhalt sorgt, wenn die Betreuung wegen Arbeit, Ausbildung oder Erwerbsunfähigkeit nötig ist. Bei der direkten Bundessteuer liegt die Grenze im Steuerjahr {{v.kita.bundJahr}} bei {{v.kita.bund}} Franken je Kind. [[q:dbg]] Ab 2027 sind es {{v.kita.bund2027}} Franken. [[q:as2026486]] Die Kantone setzen eigene Grenzen: {{v.kita.unterBund}} Kantone liegen im Steuerjahr {{v.kita.bundJahr}} darunter, {{v.kita.abBund}} auf oder über dem Bund. [[q:estvKantonsblaetter]] {{v.kita.nichtVerglichenName}} ist nicht mitgezählt, siehe den Vorbehalt.</p>
<!--TAB:vkita-->
        <p class="leise"><strong>Vorbehalt:</strong> Ein tiefer Abzug ist nicht automatisch eine Lücke. Wie viel Betreuung kostet, hängt auch davon ab, wie stark Kanton und Gemeinde Kita-Plätze verbilligen und wie hoch der Steuertarif ist. Abzüge für die Betreuung durch die Eltern selbst, die einzelne Kantone kennen, sind nicht verglichen. Für Neuenburg ist nur der Wert für 2025 ausgewiesen; der Abzug ist dort zudem auf die Elternbeiträge an die familienergänzende Betreuung nach dem kantonalen Gesetz begrenzt. [[q:estvDrittbetreuung]] Neuenburg zählt deshalb beim Vergleich mit dem Bund nicht mit.</p>`,
    },
    {
      id: 'arbeit',
      titel: '6. Wie viele sind als arbeitslos gemeldet?',
      bild: '<!--FIG:salq-->',
      kurz: 'Die Quote zählt Menschen, die beim RAV als arbeitslos gemeldet sind. Wer keine Stelle hat, aber nicht gemeldet ist, fehlt.',
      wege: [{ href: '#zusammenhaenge', text: 'Was zusammenhängt' }],
      html: `
        <p>Im September 2026 waren zwischen {{v.alq.tief}} der Erwerbspersonen {{v.alq.tiefName}} und {{v.alq.hoch}} {{v.alq.hochName}} als arbeitslos gemeldet, in der ganzen Schweiz {{v.alq.ch}}. [[q:seco]]</p>
<!--TAB:valq-->
        <p class="leise"><strong>Vorbehalt:</strong> Die Quote zählt Menschen, die beim RAV als arbeitslos gemeldet sind. Wer keine Stelle hat, aber nicht gemeldet ist, fehlt. Es ist ein Monatswert, der saisonal schwankt.</p>`,
    },
    {
      id: 'nebeneinander',
      titel: '7. Alle Zahlen nebeneinander',
      bild: '<!--FIG:salle-->',
      kurz: 'Eine tiefe Zahl ist nicht besser und eine hohe nicht schlechter, hinter jeder stehen eigene Kosten, Löhne und Entscheide.',
      wege: [{ href: '/kantonsatlas/', text: 'Als Karten im Kantonsatlas' }, { href: '#zusammenhaenge', text: 'Was zusammenhängt' }],
      html: `
        <p>Eine Auswahl der Zahlen aller Kantone in einer Tabelle, alphabetisch. Auf dem Handy lässt sie sich waagrecht verschieben; die Spalte mit dem Kanton bleibt stehen. Als Karten zeigt dieselben Zahlen der <a href="/kantonsatlas/">Kantonsatlas</a>.</p>
<!--TAB:nebeneinander-->`,
    },
    {
      id: 'zusammenhaenge',
      titel: '8. Was zusammenhängt',
      bild: '<!--TAB:zusammenhang-->',
      kurz: 'Ein Zusammenhang ist keine Erklärung, und er gilt für Kantone, nicht für Menschen.',
      wege: [{ href: '#nebeneinander', text: 'Alle Zahlen nebeneinander' }],
      html: `
        <p>Legt man die Zahlen nebeneinander, fällt auf, dass manche zusammen steigen und fallen. Die Tabelle oben zeigt das als Korrelation über die 26 Kantone, ein Mass dafür, wie stark zwei Zahlen gemeinsam steigen und fallen. Als Kontrolle ist auch die Rangfolge gerechnet; sagen beide Rechnungen Verschiedenes, steht die schwächere Stufe.</p>
        <p class="merke"><strong>Kurz gesagt:</strong> Ein Zusammenhang ist keine Erklärung, und er gilt für Kantone, nicht für Menschen. Dass Kantone mit höherer Prämie meist auch mehr Sozialhilfe haben, heisst nicht, dass Menschen mit hoher Prämie eher Sozialhilfe beziehen. Oft haben dieselben Kantone bei mehreren Zahlen hohe Werte, und dahinter können ganz andere Gründe liegen: Sprachregion, Alter der Bevölkerung, Wohnungsmarkt, Arbeitsplätze, Regeln. Jeder Kanton zählt einmal, egal wie viele Menschen dort leben. Was die Zahlen zeigen, ist ein Anlass zum Fragen, nicht die Antwort.</p>`,
    },
  ],
  quellen: [
    { key: 'praemienKantone', herausgeber: 'Bundesamt für Gesundheit', titel: 'Kantonale Prämien 2026/2027', datum: '29.09.2026', url: 'https://cms.news.admin.ch/fileservice/sdweb-docs-prod-nsbcch-files/files/2026/09/29/f21880a8-516b-414a-8044-15f6e1c84c18.pdf', belegt: 'mittlere Prämie je Kanton und für die ganze Schweiz', amtlich: true },
    { key: 'estvStatistik', herausgeber: 'Eidgenössische Steuerverwaltung', titel: 'Statistiken zur direkten Bundessteuer', datum: 'Steuerjahr 2022', url: 'https://www.estv.admin.ch/de/statistiken-zur-direkten-bundessteuer', belegt: 'Median-Reineinkommen je Kanton, Grundlage der Prämienlast', amtlich: true },
    { key: 'bagOkp', herausgeber: 'Bundesamt für Gesundheit', titel: 'Statistik der obligatorischen Krankenversicherung 2025', datum: 'Tabellen T 4.02 und T 4.08, Datenstand 15.07.2026', url: 'https://www.bag.admin.ch/de/statistik-der-obligatorischen-krankenversicherung', belegt: 'Bezugsquote und durchschnittlicher Beitrag der Prämienverbilligung je Kanton', amtlich: true },
    { key: 'zhIpv', herausgeber: 'Kanton Zürich', titel: 'Kanton legt Prämienverbilligungen 2025 fest', datum: '26.09.2024', url: 'https://www.zh.ch/de/news-uebersicht/medienmitteilungen/2024/09/kanton-legt-praemienverbilligungen-2025-fest.html', belegt: 'provisorische Auszahlung und spätere Abrechnung in Zürich', amtlich: true },
    { key: 'estvSteuerrechner', herausgeber: 'Eidgenössische Steuerverwaltung', titel: 'Steuerbelastung in den Kantonen und Gemeinden', datum: 'Steuerjahr 2026, abgerufen 24.10.2026, Tessin nachgemessen 28.11.2026', url: 'https://swisstaxcalculator.estv.admin.ch/#/taxburden/income-wealth-tax', belegt: 'Steuerbelastung im Kantonshauptort und in den Gemeinden', amtlich: true },
    { key: 'bfsMiete', herausgeber: 'Bundesamt für Statistik', titel: 'Strukturerhebung: durchschnittlicher Mietpreis nach Kanton und Zimmerzahl', datum: '2024, Tabelle T 09.03.03.01', url: 'https://dam-api.bfs.admin.ch/hub/api/dam/assets/36398431/master', belegt: 'durchschnittliche Nettomiete je Kanton', amtlich: true },
    { key: 'bfsLse', herausgeber: 'Bundesamt für Statistik', titel: 'Lohnstrukturerhebung nach Grossregion', datum: '2024', url: 'https://www.bfs.admin.ch/bfs/de/home/statistiken/arbeit-erwerb/loehne-erwerbseinkommen-arbeitskosten/lohnstruktur/grossregionen.html', belegt: 'Medianlohn der Grossregion', amtlich: true },
    { key: 'bfsLeer', herausgeber: 'Bundesamt für Statistik', titel: 'Leerwohnungszählung 2026', datum: 'Stichtag 1.6.2026, publiziert 10.9.2026', url: 'https://dam-api.bfs.admin.ch/hub/api/dam/assets/36836216/master', belegt: 'Leerwohnungsziffer je Kanton', amtlich: true },
    { key: 'bfsSozialhilfe', herausgeber: 'Bundesamt für Statistik', titel: 'Sozialhilfestatistik: wirtschaftliche Sozialhilfe', datum: '2025, publiziert 27.10.2026', url: 'https://www.bfs.admin.ch/bfs/de/home/statistiken/soziale-sicherheit/sozialhilfe/sozialhilfebeziehende/wirtschaftliche-sozialhilfe.html', belegt: 'Sozialhilfequote je Kanton (Tabelle px-x-1304030000_121)', amtlich: true },
    { key: 'bsvEl', herausgeber: 'Bundesamt für Sozialversicherungen', titel: 'Statistik der Ergänzungsleistungen 2025', datum: 'Dezember 2025, publiziert 26.05.2026', url: 'https://www.bsv.admin.ch/de/statistik-el', belegt: 'EL-Quote zur AHV je Kanton', amtlich: true },
    { key: 'bsvFamz', herausgeber: 'Bundesamt für Sozialversicherungen', titel: 'Arten und Ansätze der Familienzulagen 2026', datum: 'Stand 1.1.2026', url: 'https://www.bsv.admin.ch/dam/de/sd-web/acU7RgJgeisY/Arten%20und%20Ans%C3%A4tze%20der%20Familienzulagen_2026.pdf', belegt: 'Kinderzulage je Kanton', amtlich: true },
    { key: 'dbg', herausgeber: 'Bundeskanzlei (Fedlex), SR 642.11', titel: 'Bundesgesetz über die direkte Bundessteuer (DBG), Art. 33 Abs. 3', datum: 'Fassung vom 1.1.2026; Betrag von 25\'800 Fr. seit 1.1.2025 (AS 2024 479)', url: 'https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/20260101/de', belegt: 'Höchstabzug für Kinderdrittbetreuung bei der direkten Bundessteuer und seine Bedingungen', amtlich: true },
    { key: 'as2026486', herausgeber: 'Bundeskanzlei (Fedlex)', titel: 'Verordnung des EFD über den Ausgleich der Folgen der kalten Progression für die natürlichen Personen bei der direkten Bundessteuer (Verordnung über die kalte Progression, VKP), Art. 5 Abs. 2', datum: 'vom 11.09.2026, in Kraft ab 1.1.2027 (AS 2026 486)', url: 'https://www.fedlex.admin.ch/eli/oc/2026/486/de', belegt: 'Höchstabzug für Kinderdrittbetreuung ab 2027', amtlich: true },
    { key: 'estvDrittbetreuung', herausgeber: 'Eidgenössische Steuerverwaltung', titel: 'Steuermäppchen: Abzug der Kosten für die Drittbetreuung der Kinder', datum: 'Steuerperiode 2025', url: 'https://www.estv2.admin.ch/stp/sm/drittbetreuungskosten-de-fr.pdf', belegt: 'Höchstabzug und Begrenzung im Kanton Neuenburg', amtlich: true },
    { key: 'estvKantonsblaetter', herausgeber: 'Eidgenössische Steuerverwaltung und Schweizerische Steuerkonferenz', titel: 'Kantonsblätter', datum: 'Stand Februar 2026', url: 'https://www.estv.admin.ch/de/kantonsblaetter', belegt: 'Abzug für Kinderbetreuung je Kanton', amtlich: true },
    { key: 'seco', herausgeber: 'Staatssekretariat für Wirtschaft', titel: 'Die Lage auf dem Arbeitsmarkt, September 2026', datum: 'publiziert 6.10.2026', url: 'https://www.seco.admin.ch/de/newnsb/Cdju9-o8WGML', belegt: 'Arbeitslosenquote je Kanton', amtlich: true },
  ],
  quellenHinweis:
    'Maloja Plana steht mit diesen Stellen in keiner Verbindung; die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung. Die Zahlen stammen aus dem Maloja-Kantonsatlas, der sie aus diesen Quellen sammelt.',
  gesetze: 'DBG Art. 33 Abs. 3 (Kinderdrittbetreuung), Fassung 1.1.2026 am Volltext gelesen; Betrag ab 1.1.2027 aus dem Erlasstext AS 2026 486 (gelesen 05.11.2026).',
  eigeneRechnungen: [
    'Prämienlast: Jahresprämie 2026 der Erwachsenen geteilt durch das Median-Reineinkommen 2022 der Unverheirateten (ESTV). Nach Verbilligung: Prämienlast mal (1 − Bezugsquote × durchschnittlicher Beitrag in Prozent der mittleren Prämie), aus der BAG-Statistik 2025; die Entlastung ist ein Anteil an der mittleren Prämie aller Versicherten, hier auf die Erwachsenenprämie angewendet.',
    'Miete am Medianlohn: Miete 3 Zimmer im Kanton geteilt durch den Medianlohn der Grossregion, beide 2024; für die ganze Schweiz mit dem Schweizer Medianlohn.',
    'Zusammenhänge: Korrelationskoeffizient nach Pearson über die 26 Kantone, ungewichtet, zur Kontrolle auch nach Rangfolge (Spearman). «Deutlich» ab einem Betrag von 0,6, «teilweise» ab 0,3, darunter «kaum»; weichen die beiden Rechnungen in der Stufe ab, gilt die schwächere. Bei 26 Kantonen ist jede Stufe unsicher: Ein gemessenes r von 0,7 liegt mit 95 % Wahrscheinlichkeit etwa zwischen 0,43 und 0,86.',
  ],
};
