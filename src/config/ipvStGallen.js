// Prämienverbilligung (IPV) Kanton St.Gallen — amtliches Belastungsgrenzen-Modell, Jahre 2026 und 2027 (K31).
// Fünfter Kanton mit eigenem Modell, erster, der von Anfang an auf dem gemeinsamen Rahmen
// (config/kantonsModell.js) steht.
//
// Belege (an der Quelle nachgeprüft 20.09.2026), Wortlaute in
// docs/sources/ipv-kantone-2026.md, Abschnitt SG:
//   [1] Regierungsbeschluss über die Prämienverbilligung 2026 (sGS 331.538, nGS 2025-071),
//       vom 9. Dezember 2025, in Vollzug ab 1. Januar 2026. Änderungstabelle: Grunderlass,
//       seither unverändert.
//       Art. 3: regionale Referenzprämien · Art. 5: Belastungsgrenzen · Art. 6: Obergrenze
//       des Einkommens für die Verbilligung nach Art. 65 Abs. 1bis KVG.
//   [2] Verordnung zum EG zur Krankenversicherung (sGS 331.111).
//       Art. 12 Abs. 1/2: massgebendes Einkommen · Art. 12 Abs. 3: Vermögensgrenze ·
//       Art. 14: Kinderabzug Fr. 4000 · Art. 19 Abs. 2: Minimalgarantie 80 % / 50 % ·
//       Art. 20: Mindestbetrag Fr. 100 · Art. 21: Aufteilung im Haushalt.
//   [3] Merkblatt IPV 2026, Form. 4100 01.26, SVA St.Gallen.
//   [4] Regierungsbeschluss über die Prämienverbilligung 2027 (sGS 331.538, nGS 2026-080), vom
//       8. Dezember 2026, in Vollzug ab 1. Januar 2027 (Fassung 3990), gelesen 28.12.2026:
//       https://www.gesetzessammlung.sg.ch/api/de/versions/3990/pdf_file_with_annexes
//       Art. 2: Belastungsgrenzen · Art. 3: Obergrenzen. 🛑 KEINE Referenzprämien mehr — die Artikel
//       sind gegenüber [1] neu nummeriert (Art. 5 → 2, Art. 6 → 3, Art. 7 → 4).
//   [5] Verordnung sGS 331.111 in der Fassung ab 1. Januar 2027 (Fassung 3939, XXXVIII. Nachtrag, nGS
//       2026-033, vom 1.9.2026), gelesen 28.12.2026. Neu Art. 18a Abs. 3: «Die Referenzprämie für eine
//       Altersgruppe in einer Prämienregion entspricht der günstigsten Prämie der ordentlichen
//       obligatorischen Krankenpflegeversicherung mit Unfalleinschluss für diese Altersgruppe und
//       Prämienregion. Massgebend ist die günstigste ordentliche Prämie am 1. Januar des
//       Bezugsjahres.» Art. 18b: Region nach dem Wohnsitz am 1. Januar. Art. 12, 14, 19 Abs. 2, 20
//       und 21 gegenüber 2026 unverändert (Volltext-Vergleich mit Fassung 3827).
//   [6] Merkblatt IPV 2027, Form. 4100 01.27, SVA St.Gallen (PDF vom 15.12.2026), Ziff. 4.1: die
//       Referenzprämien 2027 als Zahl; Ziff. 3.1: Steuerperiode 2025; Frist 31. März 2027.
//       https://www.svasg.ch/online-schalter/pdf/form_4100.pdf
//       Gegengerechnet 28.12.2026: alle neun Zahlen sind auf den Rappen das Zwölffache der günstigsten
//       BAG-Prämie 2027 (Standardmodell, Franchise 300 bzw. 0, mit Unfall) in data/praemienDetail.js —
//       der Test hält das fest.
//       ⚠️ Das Rechenbeispiel in Ziff. 6 geht nicht auf: «15,04 Prozent von CHF 10 000.00» wären
//       1'504, dort steht 1'540 (Summe 5'186 statt 5'222). Massgebend ist der Beschluss [4] mit
//       «15,04 Prozent»; die App rechnet 5'222.
//
// DAS MODELL IN EINEM SATZ
// Verbilligt wird die regionale Referenzprämie, soweit sie die Belastungsgrenze übersteigt —
// und die Belastungsgrenze ist ein Prozentsatz, der MIT dem Einkommen STEIGT. Der Abbau ist
// darum quadratisch, nicht linear wie in ZH, und nicht stufig wie in BE.
//
// 🛑 ZWEI UNTERSCHIEDE ZU ALLEN BISHERIGEN KANTONEN
//
// 1. KEIN DECKEL AUF DIE EFFEKTIVE PRÄMIE. ZH (§ 4 Abs. 3 EG KVG), BE (KKVV Art. 10 Abs. 1),
//    AG (§ 7 Abs. 3 KVGG) und VD (LVLAMal art. 16 al. 1bis) begrenzen die Verbilligung auf die
//    tatsächlich fakturierte Prämie. In St.Gallen steht davon nichts — weder im Beschluss [1]
//    noch in der Verordnung [2]. Gemessen am 20.09.2026 über den vollen Verordnungstext, mit
//    Gegenprobe (die Suche findet «Referenzprämie», «Belastungsgrenze», «Mindestbetrag» und
//    findet ein erfundenes Wort nicht). Darum ruft dieses Modul `praemieFehlt` NICHT auf: die
//    Prämie geht in die Rechnung gar nicht ein. Stattdessen sagt der Vorbehalt, dass sich die
//    Verbilligung an der Referenzprämie bemisst und nicht an der eigenen Prämie.
//    Offener Punkt für die SVA: was gilt, wenn die eigene Prämie tiefer ist als der Betrag?
//
// 2. KEINE PUBLIZIERTE EINKOMMENSGRENZE. Sie ergibt sich rechnerisch aus «Referenzprämie =
//    Belastungsgrenze», ist aber nirgends als Zahl veröffentlicht. Wie in AG trägt die App
//    darum KEINE Grenze (`maxIncome` bleibt null) — eine abgeleitete Grenze wäre die eigene
//    Rechnung, keine amtliche Angabe. Die Zahlen in Art. 6 [1] sind NICHT diese Grenze,
//    sondern die Obergrenze für die Minimalgarantie der Kinder.
//
// BEWUSST NICHT GEBAUT (wie in den anderen Kantonen):
//   · Verheiratete und Paare (Art. 5 Abs. 2 und 4 [1]) — das zweite Einkommen fehlt der App
//   · junge Erwachsene 19–25 — die Minimalgarantie von 50 % hängt am Ausbildungsstatus,
//     den die App nicht erfasst; ebenso die Sockel- und Zuwachs-Zuschläge «je weitere
//     erwachsene Person bis zum vollendeten 25. Altersjahr»
//   · quellenbesteuerte Personen (Art. 7 [1], eigene Obergrenzen, Anrechnung zu 75 %)
//   · vom massgebenden Einkommen: Art. 12 Abs. 2 Ziff. 3 (Leistungen und Einkaufsbeiträge
//     an die berufliche Vorsorge), Ziff. 4 (Liegenschaftsaufwand über dem Pauschalabzug),
//     Ziff. 5 (Vorjahresverluste), Ziff. 5bis (75 % Bruttolohn im vereinfachten Verfahren)
//     und Ziff. 5ter/5quinquies–5septies. Die App erfasst diese Posten nicht. Jede Auslassung
//     senkt das massgebende Einkommen und ERHÖHT damit den Betrag — am deutlichsten Ziff. 3:
//     ein Pensionskassen-Einkauf im Bezugsjahr verschiebt ihn um mehrere hundert Franken.
//     (Befund Fachprüfung 20.09.2026.)
//   · die Bedingung des Kinderabzugs: Art. 14 [2] gewährt ihn nur, wo eine Familienzulage
//     bezogen wird. Die App zieht ihn für jedes erfasste Kind ab — auch das wirkt nach oben.
import {
  vermoegenSumme, einkommenJahr, geburtsjahr,
  jahrVorbei, mehrereErwachsene, ERWACHSEN, KEIN_PRAEMIENDECKEL, SAEULE_3A,
  kinderAlter, ALTER_UNERFASST, UEBER_18, regionAusPLZ,
  ergebnisOhneAnspruch, ergebnisMitAnspruch,
} from './kantonsModell.js';
import { getRegion } from '../data/praemienRegionen.js';

// Werte 2026, wörtlich aus [1]. Alle Beträge sind Jahresbeträge in CHF.
export const IPV_SG = {
  jahr: 2026,
  // Art. 12 Abs. 1 [2]: «Reineinkommen der Steuerperiode des vorletzten Jahres vor dem
  // Bezugsjahr» — für 2026 also die Steuerperiode 2024.
  basisjahrAbstand: 2,
  // Art. 3 [1]
  referenz: {
    erwachsen: { 1: 6285.60, 2: 5879.40, 3: 5681.40 },
    jungeErwachsene: { 1: 4492.80, 2: 4218.00, 3: 4063.20 },
    kind: { 1: 1462.80, 2: 1351.20, 3: 1306.80 },
  },
  // Art. 5 [1] — Prozentpunkte. `zuwachs` gilt JE FRANKEN über dem Sockel und wirkt auf das
  // GESAMTE massgebende Einkommen, nicht nur auf den übersteigenden Teil.
  belastung: {
    // Abs. 1: Alleinstehende ohne Kinder
    alleinOhneKinder: { satz: 12.16, sockel: 18700, zuwachs: 0.0002 },
    // Abs. 3: Alleinstehende mit Kindern
    alleinMitKindern: {
      satz: 10.96, sockel: 18700, sockelJungeErwachsene: 9350, sockelKind: 5610,
      zuwachs: 0.0002, zuwachsJungeErwachsene: 0.00005, zuwachsKind: 0.00003,
      zuwachsMax: 0.0003,
    },
  },
  // Art. 19 Abs. 2 [2]: «80 Prozent für Kinder und 50 Prozent für junge Erwachsene in
  // Ausbildung. Vorbehalten bleibt eine weiter gehende Verbilligung nach Art. 65 Abs. 1 KVG.»
  // Also ein Boden, keine Obergrenze.
  minimalgarantie: { kind: 0.80, jungeErwachsene: 0.50 },
  // Art. 6 [1]: bis zu diesem Reineinkommen besteht die Minimalgarantie. Nur Alleinstehende
  // (Bst. a–f); die Werte für Verheiratete sind hier nicht gebaut. Index = Kinderzahl,
  // ab 5 Kindern gilt der letzte Wert.
  obergrenzeGarantieAllein: [41700, 65700, 65700, 70700, 75700, 80700],
  // Art. 12 Abs. 2 Ziff. 1 [2]: «zuzüglich 20 Prozent des steuerbaren Vermögens»
  vermoegenAnteil: 0.20,
  // Art. 12 Abs. 3 [2]: über Fr. 100'000 kein Anspruch; je Kind +20'000, je junge erwachsene
  // Person +40'000, höchstens bis Fr. 150'000.
  vermoegen: { grenze: 100000, jeKind: 20000, jeJungeErwachsene: 40000, maximal: 150000 },
  // Art. 14 [2]: «vermindert sich das massgebende Einkommen um Fr. 4000.–»
  kinderabzug: 4000,
  // Art. 20 [2]: «Eine Prämienverbilligung von weniger als Fr. 100.– je Person und Jahr
  // wird nicht ausgerichtet.»
  mindestbetrag: 100,
};

// Werte 2027 aus [4] und [6]; Vermögen, Kinderabzug, Minimalgarantie und Mindestbetrag unverändert [5].
export const IPV_SG_2027 = {
  ...IPV_SG,
  jahr: 2027,
  // [6] Ziff. 4.1 nach der Regel in [5] Art. 18a Abs. 3 (siehe Kopf). «Erwachsene ab 2001» heisst dort
  // Jahrgang 2001 und älter, «Junge Erwachsene 2002 – 2008», «Kinder bis 2009» Jahrgang 2009 und jünger.
  referenz: {
    erwachsen: { 1: 6726.00, 2: 6118.80, 3: 5856.00 },
    jungeErwachsene: { 1: 4538.40, 2: 4428.00, 3: 4218.00 },
    kind: { 1: 1479.60, 2: 1346.40, 3: 1288.80 },
  },
  belastung: {
    // [4] Art. 2 Abs. 1: «15,04 Prozent … um je 0,0002 Prozentpunkte für jeden Franken, um den es
    // Fr. 18'700.– übersteigt».
    alleinOhneKinder: { ...IPV_SG.belastung.alleinOhneKinder, satz: 15.04 },
    // [4] Art. 2 Abs. 3: «13,84 Prozent»; Sockel und Zuwachs wie 2026.
    alleinMitKindern: { ...IPV_SG.belastung.alleinMitKindern, satz: 13.84 },
  },
  // [4] Art. 3 Abs. 1 Bst. a–f.
  obergrenzeGarantieAllein: [42700, 67200, 67200, 72200, 77200, 82200],
};

// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SH_JAHRE). Fehlt ein Jahr,
// rechnet die App nicht — der Jahres-Riegel. Für 2028 zusätzlich beachten: [5] Art. 12 Abs. 2 Ziff. 2
// (Säule 3a) ändert ab 1.1.2028 (Fassung 3940).
export const IPV_SG_JAHRE = { 2026: IPV_SG, 2027: IPV_SG_2027 };

export function sgWerte(jahr = new Date().getFullYear()) {
  return IPV_SG_JAHRE[jahr] || null;
}

// Art. 1 [1]: «regionale Referenzprämien nach Massgabe der vom Bundesamt für Gesundheit
// festgelegten Prämienregionen» — darum die BAG-Daten der App.
// Gegen die SVA-Liste `form_4050` (Stand 01.23) stichprobenweise geprüft (20.09.2026,
// 12 Gemeinden über alle drei Regionen): keine Abweichung.
// ⟨korrigiert 20.09.2026: hier stand, Altstätten weiche ab (BAG 2 gegen SVA 3). Das war ein
// Messfehler — die verwendete BFS-Nummer 3231 gehört zu Au (SG), nicht zu Altstätten (3251).
// Altstätten steht in beiden Quellen auf Region 3. Ein Negativbefund aus geratener Eingabe
// misst die eigene Vermutung.⟩
export function sgRegion(bfsNr) {
  return getRegion(bfsNr);
}

// Belastungsgrenze in PROZENTPUNKTEN. Art. 5 Abs. 1 und 3 [1], 2027: Art. 2 Abs. 1 und 3 [4].
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
// Junge Erwachsene sind im Modell vorgesehen, aber die App erfasst sie nicht (siehe Kopf) —
// der Parameter bleibt darum 0 und ist nur da, damit die Formel vollständig lesbar ist.
export function sgBelastungsgrenze({ me, kinderZahl = 0, jungeErwachsene = 0, werte = IPV_SG }) {
  if (kinderZahl === 0 && jungeErwachsene === 0) {
    const b = werte.belastung.alleinOhneKinder;
    return b.satz + b.zuwachs * Math.max(0, me - b.sockel);
  }
  const b = werte.belastung.alleinMitKindern;
  const sockel = b.sockel + b.sockelJungeErwachsene * jungeErwachsene + b.sockelKind * kinderZahl;
  const zuwachs = Math.min(
    b.zuwachs + b.zuwachsJungeErwachsene * jungeErwachsene + b.zuwachsKind * kinderZahl,
    b.zuwachsMax,
  );
  return b.satz + zuwachs * Math.max(0, me - sockel);
}

// Die Rechnung selbst — ohne App-Daten, damit die Tests sie gegen die amtlichen Artikel
// prüfen können. `personen`: 'e' für die erwachsene Person, 'k' je Kind.
//
// `meVorKinderabzug` ist die Grösse, an der Art. 6 [1] die Obergrenze für die Minimalgarantie
// misst: «die massgebende Obergrenze des nach Art. 12 Abs. 2 Ziff. 1 bis 5septies … ermittelten
// Reineinkommens». Ziff. 6 — der Kinderabzug — ist darin ausdrücklich NICHT enthalten.
// ⟨korrigiert 20.09.2026 nach der Fachprüfung: vorher wurde `me` verglichen, also das
// Einkommen NACH Kinderabzug. Die Garantie griff dadurch bis 4'000 je Kind zu weit oben —
// und das wirkte nach oben, auf CHF 1'170 je Kind an der Kante.⟩
export function ipvStGallenRechnen({ region, personen, me, meVorKinderabzug = me, werte = IPV_SG }) {
  const kinderZahl = personen.filter((p) => p === 'k').length;
  const referenzErwachsen = werte.referenz.erwachsen[region];
  const referenzKind = werte.referenz.kind[region];
  const referenzSumme = referenzErwachsen + kinderZahl * referenzKind;

  const grenzeProzent = sgBelastungsgrenze({ me, kinderZahl, werte });
  const eigenanteil = (grenzeProzent / 100) * me;
  const gruppe = Math.max(0, referenzSumme - eigenanteil);

  // Art. 21 [2]: «entspricht der Anteil einer Person dem Prozentsatz der Verbilligung der
  // Referenzprämien» — also anteilig nach Referenzprämie, wie in ZH.
  const prozentsatz = referenzSumme > 0 ? gruppe / referenzSumme : 0;
  const anteilErwachsen = prozentsatz * referenzErwachsen;
  const anteilKind = prozentsatz * referenzKind;

  // Art. 19 Abs. 2 [2] ist ein BODEN, kein Deckel: das Kind erhält mindestens 80 % seiner
  // Referenzprämie — aber nur bis zur Obergrenze nach Art. 6 [1]. Darüber gilt allein der
  // anteilige Betrag.
  const obergrenze = werte.obergrenzeGarantieAllein[
    Math.min(kinderZahl, werte.obergrenzeGarantieAllein.length - 1)
  ];
  const garantieGilt = kinderZahl > 0 && meVorKinderabzug <= obergrenze;
  const garantieKind = werte.minimalgarantie.kind * referenzKind;
  const kindBetrag = garantieGilt ? Math.max(anteilKind, garantieKind) : anteilKind;

  // Art. 20 [2]: unter Fr. 100 je Person und Jahr wird nichts ausgerichtet — je Person
  // geprüft, nicht auf der Summe.
  const proPerson = (betrag) => (betrag < werte.mindestbetrag ? 0 : betrag);
  const total = proPerson(anteilErwachsen) + kinderZahl * proPerson(kindBetrag);

  // Vergleichsgrösse «höchstens möglich»: dieselbe Rechnung bei massgebendem Einkommen 0.
  const maximal = referenzSumme;

  // Zwei verschiedene Gründe für «kein Betrag», die sich sonst verwechseln lassen:
  // Über der Grenze rechnet die Formel selbst null; im Band knapp darunter besteht sehr
  // wohl ein Anspruch, er wird nur nach Art. 20 [2] nicht ausgerichtet. In Region 1 liegt
  // dieses Band zwischen rund 38'414 und 38'833 massgebendem Einkommen.
  // ⟨ergänzt 20.09.2026 nach der Fachprüfung: vorher stand in beiden Fällen «die
  // Referenzprämie liegt nicht über der Belastungsgrenze» — im zweiten Fall falsch.⟩
  const rohSumme = anteilErwachsen + kinderZahl * kindBetrag;
  const grund = total > 0 ? null : (rohSumme > 0 ? 'mindestbetrag' : 'ueberGrenze');

  return {
    total, maximal, referenzSumme, grenzeProzent, eigenanteil, grund,
    anteilErwachsen: proPerson(anteilErwachsen),
    kindBetrag: proPerson(kindBetrag),
    garantieGilt,
  };
}

// Aufruf aus calculateIPV (config/cantonalData.js) für SG mit Beleg. Die App rechnet nur, wo
// ihre Angaben dafür reichen; sonst dieselbe Orientierung wie ein unbelegter Kanton, mit Grund
// in `offen`.
export function ipvStGallen(data, hh, ipvData, youngAdultsCount, orientierung, lookupPLZ) {
  const b = data.basis || {};
  const f = data.finanzen || {};
  // Die Regierung legt die Werte jährlich bis 15. Dezember fürs Folgejahr fest ([2] Art. 19 Abs. 1,
  // ab 2027 [5] Art. 18 Abs. 2 und 19 Abs. 1bis); 2027: Beschluss vom 8.12.2026 [4]. Anspruchsjahr =
  // laufendes Kalenderjahr; für ein Jahr ohne Eintrag lieber keine Zahl als eine aus veralteten Sätzen.
  const p = sgWerte();
  if (!p) return orientierung('jahr');
  const jahr = p.jahr;
  if (jahrVorbei(jahr)) return orientierung('jahr');
  if (mehrereErwachsene(hh, b)) return orientierung('haushalt');
  // Der Beschluss nennt einen Stichtag nur für die Prämienregion (Art. 2 Abs. 1 [1]:
  // «Die Zugehörigkeit zur Prämienregion richtet sich nach dem zivilrechtlichen Wohnsitz
  // am 1. Januar des Jahres der Prämienverbilligung»), nicht fürs Alter. Darum gewählt,
  // nicht belegt — Name und Begründung in config/kantonsModell.js. Gehört auf die
  // Frageliste an die Ämter, wie der gleichgelagerte ZH-Punkt.
  const geburt = geburtsjahr(b);
  if (!geburt || !ERWACHSEN.mangelsStichtag(jahr, geburt)) return orientierung('alter');
  // Bezugsjahr ist das Anspruchsjahr, darum beim eingetippten Alter ein Jahr dazu — wie in BE.
  const kinderJahre = kinderAlter(hh.children, jahr, 1);
  if (ALTER_UNERFASST(kinderJahre)) return orientierung('alter');
  // Über 18: junge Erwachsene sind bewusst nicht gebaut (siehe Kopf).
  if (UEBER_18(kinderJahre)) return orientierung('haushalt');

  const { region } = regionAusPLZ({ data, kanton: 'SG', lookupPLZ, regionFn: sgRegion });
  if (!region) return orientierung('region');

  const kinderZahl = kinderJahre.length;
  const vermoegen = vermoegenSumme(f);
  // Art. 12 Abs. 3 [2]: Grenze steigt je Kind, höchstens bis 150'000.
  const vermoegensgrenze = Math.min(
    p.vermoegen.grenze + p.vermoegen.jeKind * kinderZahl,
    p.vermoegen.maximal,
  );
  if (vermoegen > vermoegensgrenze) return orientierung('vermoegen');

  // Art. 12 Abs. 2 [2]: Reineinkommen + 20 % des steuerbaren Vermögens + Säule 3a
  // − Kinderabzug Fr. 4000 je Kind (Art. 14).
  // Die Zurechnung der 3a ist hier unbedingt (Ziff. 2, keine Schwelle, kein Deckel) und
  // setzt auf dem Reineinkommen auf, in dem sie abgezogen wäre. Das Nettoeinkommen der App
  // trägt sie schon — Regel `voll`, also kein weiterer Zuschlag.
  // (Befund Fachprüfung 20.09.2026: vorher wurde sie ein zweites Mal addiert — 630.60/Jahr
  // zu wenig bei 3'000 Einzahlung; bei 12'000 fiel der Anspruch auf null.)
  // 🛑 Die App kennt nicht das steuerbare Gesamtvermögen, sondern die Summe der erfassten
  // Posten — derselbe Vorbehalt wie in den anderen Kantonen, er steht in der Anzeige.
  const meVorKinderabzug = einkommenJahr(f, SAEULE_3A.voll) + p.vermoegenAnteil * vermoegen;
  const me = Math.max(0, meVorKinderabzug - p.kinderabzug * kinderZahl);

  // 🛑 Hier ruft jeder andere Kanton `praemieFehlt`. St.Gallen nicht — und zwar begründet:
  // siehe KEIN_PRAEMIENDECKEL.SG. Die Zeile steht da, damit das Auslassen sichtbar ist.
  void KEIN_PRAEMIENDECKEL.SG;

  const r = ipvStGallenRechnen({
    region, personen: ['e', ...kinderJahre.map(() => 'k')], me, meVorKinderabzug, werte: p,
  });
  const annual = Math.round(r.total);
  const maxAnnual = Math.round(r.maximal);
  // Keine publizierte Einkommensgrenze (siehe Kopf) — `maxIncome` bleibt bewusst null.
  const cantonData = { ...ipvData, maxIncome: null };
  const basisjahr = jahr - p.basisjahrAbstand;
  const gemeinsam = {
    canton: 'SG', cantonData, jahr, vorbehaltKey: 'ipv.vorbehaltSG',
    extra: { region, basisjahr },
  };
  if (annual <= 0) {
    return ergebnisOhneAnspruch({
      ...gemeinsam,
      noteKey: r.grund === 'mindestbetrag' ? 'ipv.sgUnterMindestbetrag' : 'ipv.sgKeinAnspruch',
    });
  }
  // Die Frist läuft jedes Jahr neu: für ein Anspruchsjahr vom 1. September des Vorjahres bis
  // zum 31. März des Anspruchsjahres [3]. Ist sie fürs gebaute Jahr vorbei, zeigt die App den
  // Betrag weiter — aber mit dem Hinweis, dass jetzt das Folgejahr dran ist. Anders als in AG
  // ist das kein Bedauern, sondern ein offenes Fenster.
  const fristAbgelaufen = new Date() > new Date(`${jahr}-03-31T23:59:59`);
  return ergebnisMitAnspruch({
    ...gemeinsam, annual, maxAnnual, youngAdultsCount,
    noteKey: fristAbgelaufen ? 'ipv.sgFristFolgejahr' : 'ipv.sgFristLaeuft',
    noteParams: { jahr, folgejahr: jahr + 1 },
  });
}
