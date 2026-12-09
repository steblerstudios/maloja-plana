// Prämienverbilligung (IPV) Kanton Glarus — Richtprämie minus Selbstbehalt in Stufen, Jahre 2026 und 2027 (K31).
//
// Belege (an der Quelle gelesen 28.09.2026; Gesetzessammlung über die API gesetze.gl.ch,
// Gegenprobe erfundene Nummer «VIII D/21/77» → HTTP 404; Dokumente der Fachstelle IPV über den
// Online-Schalter gl.ch, Gegenprobe erfundenes Asset → HTTP 404; bei der Fachprüfung 28.09. eine
// 403-WAF-Seite — gl.ch drosselt Abrufe ohne Browser-Kennung, die Seiten fehlen nicht). Wortlaute in
// docs/sources/ipv-kantone-2026.md, Abschnitt GL:
//   [1] Einführungsgesetz zum KVG (EG KVG), GS VIII D/21/1, Version 2376 «in Kraft seit:
//       01.01.2023 bis: 31.12.2026». Art. 10: Gesamtanspruch (auch eheähnliche Gemeinschaft) ·
//       Art. 11 Abs. 2: Neugeborene ab dem 1. Januar des Folgejahres · Art. 12 Abs. 2/3:
//       Verhältnisse am 31.12. des Vorjahres, Veranlagung der vorletzten Steuerperiode ·
//       Art. 14: Richtprämie minus Selbstbehalt, höchstens die effektive Prämie · Art. 15:
//       Total der Einkünfte · Art. 16 Abs. 3: Kinder 80 % · Art. 17: auf Antrag.
//       Künftige Versionen: 2683 (01.01.–31.12.2027) und 2686 (ab 01.01.2028), beide
//       Landsgemeinde 03.05.2026 — für 2027 bleibt es beim Antrag.
//   [2] Prämienverbilligungsverordnung (PVV), GS VIII D/21/3, Version 2130 «in Kraft seit:
//       01.01.2020». Art. 1: Selbstbehalte 9–14 % · Art. 2/3: Zuschläge und Abzüge ·
//       Art. 4: Grenzbetrag 85'000.
//   [3] Vollzugsverordnung (VV PV), GS VIII D/21/2, Version 2133 «in Kraft seit: 01.01.2020».
//       Art. 6: Frist 31. Januar · Art. 9: Summe der Richtprämien, Aufteilung im Verhältnis,
//       unter Fr. 12 je Person keine Auszahlung · Art. 10: Richtprämien 85 % / 100 % ·
//       Art. 17: eigener Anspruch ab dem Jahr, in dem 18 vollendet wird.
//   [4] Fachstelle IPV, «Richtprämien für die Berechnung der Prämienverbilligung 2026», Glarus,
//       18. November 2025: Erwachsene 5'447, junge Erwachsene 3'896, Kinder 1'500 Fr.
//   [5] Fachstelle IPV, «Erläuterungen und Berechnungsbeispiele zur IPV 2026» — zwei amtliche
//       Beispiele, der Prüfstein der Tests (Alleinstehend 35'000 → 2'297; Eltern mit 2 Kindern
//       65'000 → 6'094).
//   [6] Fachstelle IPV, Merkblatt 2026 (Antrag bis 31. Januar 2026, Konkubinat Gesamtbetrag).
//   [7] Steuergesetz GL, GS VI C/1/1, Version 2445 (Stand 01.01.2024) Art. 45: steuerfreie
//       Beträge Vermögen 76'300 / 152'600 / je Kind 25'400 — Steuerperiode 2024 = Bemessungsjahr.
//       Art. 17 Abs. 1, 23 Abs. 1 Ziff. 6, 24, 25 Abs. 1, 31 Ziff. 3: was zum Total der Einkünfte
//       gehört (gelesen 28.09.2026, `versions/2445/pdf_file_with_annexes`, «Version in Kraft von:
//       01.01.2024 bis: 31.12.2024 (Beschlussdatum: 03.10.2023)»; Gegenprobe `versions/99999` → 404
//       und `VI C/1/77` → 404; Wortlaut in Version 2668 «in Kraft seit: 01.01.2026» gleich).
//
// Belege für 2027 (an der Quelle gelesen 29.11.2026, curl von diesem Rechner; Dokumente über den Online-Schalter
// gl.ch, Ordner «Steuerverwaltung / IPV Prämienverbilligung / 2027»,
// https://www.gl.ch/verwaltung/finanzen-und-gesundheit/online-schalter.html/511/opendcategory/4655):
//   [8] Fachstelle IPV, «Richtprämien für die Berechnung der Prämienverbilligung 2027», «8750 Glarus,
//       18. Oktober 2026» (PDF erstellt 03.11.2026),
//       https://www.gl.ch/public/upload/assets/67760/03%20Richtpr%C3%A4mien%202027.pdf:
//       «a. für Erwachsene (über 25 Jahre): 5’579 Fr. b. für junge Erwachsene (18–25 Jahre): 4’029 Fr.
//       c. für Kinder: 1’560 Fr.»
//   [9] Fachstelle IPV, «Erläuterungen und Berechnungsbeispiele zur IPV 2027 — Gültig für das Jahr 2027» (PDF
//       erstellt 03.11.2026), https://www.gl.ch/public/upload/assets/67755/04%20Erl%C3%A4uterungen%20und%20Berechnungsbeispiele%202027.pdf:
//       «für das Jahr 2027 folgende Selbstbehalte» — dieselben sechs Stufen 9 %–14 % wie [2] Art. 1; Richtprämien
//       wie [8]; anrechenbares Einkommen mit «10% des steuerbaren Vermögen», «Abzüge für Kinder bis 18 Jahre
//       5000 pro Kind», bezahlte Alimente, «definitiven Steuerveranlagung 2025»; Grenzbetrag «CHF 85'000.00»,
//       Kinder «mindestens 80 Prozent der Richtprämie». Zwei amtliche Beispiele, Prüfstein der Tests 2027:
//       Alleinstehend 35'000, 9 % → 5'579 − 3'150 = 2'429; Eltern mit 2 Kindern 65'000, 12 % → 14'278 − 7'800 = 6'478.
//   [10] Fachstelle IPV, «Merkblatt für das Jahr 2027» (PDF erstellt 03.11.2026),
//       https://www.gl.ch/public/upload/assets/67759/02%20Merkblatt%20IPV%202027.pdf: Antrag «bis spätestens am
//       31. Januar 2027»; «Die IPV muss dieses Jahr neu beantragt werden. Ab 2028 erhalten berechtigte Personen
//       die IPV automatisch.»; «am 1. Januar 2027 im Kanton Glarus gemeldet»; Steuerveranlagung 2025.
//   [11] Steuergesetz GL, GS VI C/1/1, Version 2516 «Version in Kraft von: 01.01.2025 bis: 31.12.2025
//       (Beschlussdatum: 01.10.2024)» (https://gesetze.gl.ch/api/de/versions/2516/pdf_file_with_annexes), Art. 45
//       Abs. 1: «77 300 Franken für alleinstehende Steuerpflichtige» · «154 600 Franken für … Steuerpflichtige, die
//       allein mit Kindern … zusammenleben» · «25 800 Franken für jedes minderjährige … Kind» — Steuerperiode 2025
//       = Bemessungsjahr 2027.
//   Gesetzessammlung (API gesetze.gl.ch, 29.11.2026): EG KVG [1] Version 2683 «Stand 1. Januar 2027» ändert nur
//   Art. 1 Abs. 1 und hebt Art. 27 auf (Landsgemeinde 03.05.2026, SBE 2026 45) — die IPV-Artikel 10–17 sind
//   wortgleich mit Version 2376. PVV [2] (Version 2130) und VV PV [3] (Version 2133) haben keine künftige
//   Version: Art. 1–4 PVV und Art. 6, 9 Abs. 3, 10 VV PV gelten 2027 unverändert.
//
// ⟨korrigiert 28.09.2026⟩ Die Erhebung vom 16.09. hatte die Richtprämien nur abgeleitet
// (85 % × 6'408 = 5'446.80), weil gl.ch mit 403 antwortete. Amtlich publiziert sind sie
// GERUNDET: 5'447 [4]. Die App rechnet mit der publizierten Zahl.
//
// DAS MODELL IN EINEM SATZ
// Verbilligt wird die Summe der Richtprämien des Haushalts, soweit sie einen Selbstbehalt
// übersteigt — und dieser Selbstbehalt ist ein Prozentsatz des GANZEN anrechenbaren
// Einkommens, der in 10'000er-Stufen von 9 % auf 14 % springt. An jeder Stufe fällt der
// Betrag sprunghaft (bei 40'000 → 40'001 um rund 400 Franken).
//
// BEWUSST NICHT GEBAUT:
//   · Paare, eingetragene Partnerschaft UND Konkubinat — alle mit Gesamtanspruch ([1] Art. 10
//     lit. a/b); das zweite Einkommen fehlt der App.
//   · junge Erwachsene in Ausbildung (Gesamtanspruch mit den Eltern, [3] Art. 18) und Kinder, die
//     im Anspruchsjahr 18 werden (eigener Anspruch, [3] Art. 17).
//   · Quellenbesteuerte (kein Anspruch bzw. Bruttoeinkommen, [1] Art. 9 Abs. 3 / Art. 16 Abs. 2),
//     EL- und Sozialhilfebeziehende (von Amtes wegen, [3] Art. 20), Personen im Ausland.
//   · Liegenschaften (Unterhaltskosten +, Eigenmietwert −) [2] Art. 2/3; der zusätzliche
//     Vermögensfreibetrag bei halber IV-Rente [7] Art. 45 Ziff. 4 (die App kennt den IV-Grad
//     nicht — mit IV-Rente und Vermögen über 76'300 fällt der Betrag hier zu tief aus).
//     ⟨korrigiert 28.09.2026, Fachprüfung #487 ⚠️1: hier stand auch «Alimente (−)». BEZAHLTE
//     Alimente zieht die App jetzt ab — [2] Art. 3 Abs. 1 lit. c nennt sie ausdrücklich, siehe
//     `glAnrechenbaresEinkommen`.⟩
//   · ~~ERHALTENE Alimente und Familienzulagen: EG KVG und PVV nennen sie nicht ausdrücklich; sie
//     stecken im «Total der Einkünfte» ([1] Art. 15 Abs. 1) nur über das Steuerrecht. Die App
//     rechnet sie NICHT zu — mit ihnen fiele der Betrag tiefer aus (Richtung: hier ZU HOCH);
//     `vorbehaltGL` sagt es bei der Zahl.~~ ⟨überholt 28.09.2026, Re-Review #487 🛑 R1: sie werden
//     jetzt GERECHNET — siehe «TOTAL DER EINKÜNFTE» unten.⟩
//   · Bezahlte Alimente an VOLLJÄHRIGE Kinder: [2] Art. 3 Abs. 1 lit. c nennt nur Ehegatten und
//     minderjährige Kinder; die App fragt nicht, an wen, und zieht alle erfassten bezahlten
//     Alimente ab — bei Alimenten an volljährige Kinder ist der Betrag hier ZU HOCH.
//   · Bezahlte Alimente über dem Einkommen: das anrechenbare Einkommen fällt auf 0, und die App
//     zeigt die volle Richtprämie (höchstens die eigene Prämie). Das ist die Rechnung des Erlasses
//     ([2] Art. 3 zieht ohne Untergrenze ab; [1] Art. 15 kennt kein negatives Einkommen) — kein
//     Riegel, wie BL. Eine Fehleingabe (Jahres- statt Monatsbetrag) ergibt hier eine zu hohe Zahl.
//   · Schulden: steuerbar ist das REINvermögen ([7] Art. 45); `vermoegenSumme` zieht keine Schulden
//     ab — über dem Freibetrag fällt der Betrag dadurch zu tief aus.
//   · Kinderanteil: gedeckelt wird nur der Anteil der erwachsenen Person (Rahmen `deckelnProPerson`);
//     [1] Art. 14 Abs. 1 deckelt je Person — bei einer günstigen Kinderprämie ist die Zahl ZU HOCH.
//   · Zuzug im Anspruchsjahr: «Für … Personen, die im Kanton Glarus Wohnsitz nehmen, beginnt die
//     Berechtigung am 1. Januar des auf … den Zuzug folgenden Jahres» ([1] Art. 11 Abs. 2) — die
//     App kennt den Zuzug nicht; für Zugezogene ist die Zahl dieses Jahr ZU HOCH (Anspruch 0).
//   · Brutto erfasster Lohn: seit 04.11.2026 vorher auf den Netto-Richtwert umgerechnet (cantonalData.js,
//     ipvFinanzenNetto). Der Richtwert lässt NBU und überobligatorische PK weg — leicht ZU TIEF.
//   · Neugeborene im Anspruchsjahr zählen nicht ([1] Art. 11 Abs. 2) — sie werden weggelassen.
//
// TOTAL DER EINKÜNFTE ⟨Re-Review #487 🛑 R1, 28.09.2026⟩: [1] Art. 15 Abs. 1 misst am «Total der
// Einkünfte» der Steuerveranlagung (Ziffer 215 laut [5]), also VOR den allgemeinen Abzügen. Das
// Steuergesetz [7] (Version 2445, Steuerperiode 2024; Wortlaut in Version 2668, Stand 01.01.2026,
// gleich) zählt dazu ausdrücklich:
//   · Art. 23 Abs. 1 Ziff. 6: «Unterhaltsbeiträge, die ein Steuerpflichtiger bei Scheidung,
//     gerichtlicher oder tatsächlicher Trennung für sich erhält, sowie Unterhaltsbeiträge, die ein
//     Elternteil für die unter seiner elterlichen Sorge oder Obhut stehenden Kinder erhält»
//     (Art. 24 Ziff. 7 nimmt sie von den steuerfreien Leistungen ausdrücklich aus);
//   · Art. 17 Abs. 1: alle Einkünfte aus Arbeitsverhältnis «mit Einschluss der Nebeneinkünfte,
//     wie … Zulagen …» — Art. 24 (steuerfrei) nennt Familienzulagen nicht.
// Abgezogen wird erst danach (Art. 25 Abs. 1: «von den gesamten steuerbaren Einkünften … die
// allgemeinen Abzüge gemäss Artikel 31»; bezahlte Alimente dort Ziff. 3) — darum nennt [2] Art. 3
// lit. c nur die BEZAHLTEN. Die App rechnet `finanzen.alimenteReceived` und
// `finanzen.familienzulagen` (monatlich, × 12) zum Total der Einkünfte; unlesbar oder negativ = 0,
// wie beim Abzug. Steckt die Kinderzulage schon im erfassten Nettolohn, zählt sie doppelt (Betrag
// hier zu tief) — `vorbehaltGL` sagt es, wie NW.
import {
  vermoegenSumme, einkommenJahr, rohesEinkommenJahr, geburtsjahr, praemieJahr,
  jahrVorbei, mehrereErwachsene, praemieFehlt, ERWACHSEN, SAEULE_3A,
  kinderAlter, ALTER_UNERFASST, deckelnProPerson,
  ergebnisOhneAnspruch, ergebnisMitAnspruch,
} from './kantonsModell.js';

// Werte 2026, wörtlich aus [1]–[4], [7]. Beträge in CHF je Jahr.
// Ab 2027 auch IPV_GL_2027 (unten); welches Jahr gilt, entscheidet glWerte() nach dem Kalenderjahr.
export const IPV_GL = {
  jahr: 2026,
  // [1] Art. 12 Abs. 3: «definitive Veranlagung … der vorletzten Steuerperiode».
  basisjahrAbstand: 2,
  // [4] Ziff. 1 lit. a–c.
  richtpraemie: { e: 5447, j: 3896, k: 1500 },
  // [2] Art. 1: «bis 40 000 Franken … 9 %» … «über 80 000 Franken … 14 %».
  selbstbehalt: [
    { bis: 40000, satz: 0.09 },
    { bis: 50000, satz: 0.10 },
    { bis: 60000, satz: 0.11 },
    { bis: 70000, satz: 0.12 },
    { bis: 80000, satz: 0.13 },
    { bis: Infinity, satz: 0.14 },
  ],
  // [2] Art. 2 lit. a: «zehn Prozent des steuerbaren Vermögens».
  vermoegenAnteil: 0.10,
  // [2] Art. 3 lit. b: «5000 Franken für jedes minderjährige Kind».
  kinderabzug: 5000,
  // [1] Art. 16 Abs. 3 i. V. m. [2] Art. 4: Kinder 80 % der Richtprämie bis 85'000.
  mindestanteilKind: 0.8,
  grenzbetragKinder: 85000,
  // [3] Art. 9 Abs. 3: «weniger als 12 Franken je Person und Jahr wird nicht ausgerichtet».
  mindestbetragJePerson: 12,
  // [7] Art. 45 Abs. 1 Ziff. 1–3 (Stand 01.01.2024).
  vermoegenFrei: { allein: 76300, alleinMitKindern: 152600, jeKind: 25400 },
  // [3] Art. 6 Abs. 1: «bis zum 31. Januar des Anspruchsjahres».
  frist: { monat: 1, tag: 31 },
};

// Werte 2027, wörtlich aus [8]–[11]. Selbstbehalte, Vermögensanteil, Kinderabzug, Kindergarantie und
// Grenzbetrag nennt [9] ausdrücklich für 2027; der Mindestbetrag je Person ([3] Art. 9 Abs. 3) und die Frist
// ([3] Art. 6 Abs. 1, [10]) gelten unverändert (VV PV ohne künftige Version).
export const IPV_GL_2027 = {
  ...IPV_GL,
  jahr: 2027,
  // [8] Ziff. 1 lit. a–c; [9] «Richtprämien 2027».
  richtpraemie: { e: 5579, j: 4029, k: 1560 },
  // [11] Art. 45 Abs. 1 Ziff. 1–3 (Stand 01.01.2025 — Steuerperiode 2025, vgl. [9] «Steuerveranlagung 2025»).
  vermoegenFrei: { allein: 77300, alleinMitKindern: 154600, jeKind: 25800 },
};

// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SZ_JAHRE). Fehlt ein Jahr, rechnet die
// App nicht — der Jahres-Riegel. 2028: [10] kündigt den Automatismus an (Landsgemeinde 03.05.2026, EG KVG
// Version 2686) — dann neu prüfen, nicht einfach fortschreiben.
export const IPV_GL_JAHRE = { 2026: IPV_GL, 2027: IPV_GL_2027 };

export function glWerte(jahr = new Date().getFullYear()) {
  return IPV_GL_JAHRE[jahr] || null;
}

// Selbstbehalt-Satz nach [2] Art. 1 — «bis» einschliesslich, wie im Wortlaut.
export function glSatz(ae, werte = IPV_GL) {
  return werte.selbstbehalt.find((s) => Math.max(0, ae) <= s.bis).satz;
}

// Anrechenbares Einkommen nach [1] Art. 15, [2] Art. 2/3.
// [2] Art. 3 Abs. 1 lit. c: vom Total der Einkünfte abzuziehen sind «Alimente für die geschiedenen
// oder getrennt lebenden Ehepartner und für minderjährige Kinder» (`alimenteBezahlt`, CHF/Jahr).
// GEWÄHLT: die erfassten bezahlten Alimente gelten als solche (die App fragt nicht, an wen).
// ⟨28.09.2026, Fachprüfung #487 ⚠️1⟩
// Zum Total der Einkünfte gehören erhaltene Alimente ([7] Art. 23 Abs. 1 Ziff. 6) und
// Familienzulagen ([7] Art. 17 Abs. 1 «Zulagen») — `alimenteErhalten`, `familienzulagen` (CHF/Jahr).
// ⟨28.09.2026, Re-Review #487 🛑 R1⟩
export function glAnrechenbaresEinkommen({
  totalEinkuenfte, vermoegen, kinderZahl, alimenteBezahlt = 0, alimenteErhalten = 0, familienzulagen = 0,
  werte = IPV_GL,
}) {
  const p = werte;
  const frei = (kinderZahl > 0 ? p.vermoegenFrei.alleinMitKindern : p.vermoegenFrei.allein)
    + p.vermoegenFrei.jeKind * kinderZahl;
  const steuerbar = Math.max(0, Math.max(0, vermoegen) - frei);
  const total = totalEinkuenfte + Math.max(0, alimenteErhalten) + Math.max(0, familienzulagen);
  return Math.max(0, total + p.vermoegenAnteil * steuerbar - p.kinderabzug * kinderZahl
    - Math.max(0, alimenteBezahlt));
}

// Reine Rechnung — ohne App-Daten, damit die Tests die amtlichen Beispiele [5] nachrechnen.
// `erwachsene` gibt es nur für das Beispiel «Eltern mit 2 Kindern»; die App rechnet mit 1.
//
// 🛑 DIE OFFENE STELLE, wie in BL: [1] Art. 16 Abs. 3 garantiert Kindern 80 % der Richtprämie,
// «sofern die Berechnung gemäss Artikel 14 Absatz 1 einen tieferen Anspruch … ergibt». Zwei
// Lesarten:
//   (a) Boden auf dem Ganzen: Gesamtanspruch = max(Differenz, Kinder × 80 %).
//   (b) Boden je Kind: Differenz im Verhältnis der Richtprämien verteilt ([3] Art. 9 Abs. 1),
//       jedes Kind erhält mindestens 80 % — zusätzlich zum Anteil der Erwachsenen.
// Das amtliche Beispiel [5] (65'000, zwei Kinder, 6'094) passt nur zu (a) — oder es lässt die
// Garantie weg, obwohl 65'000 unter 85'000 liegt; der Satz direkt darunter nennt sie ausdrücklich.
// Nach (b) wären es 7'178. Die App rechnet beide und zeigt eine Zahl nur, wo sie übereinstimmen.
// 2027 dasselbe Bild: [9] 65'000, zwei Kinder → 6'478 passt nur zu (a); nach (b) wären es 7'558.
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026, wie die Beispiele [5]).
export function ipvGlarusRechnen({ kinderZahl = 0, ae, erwachsene = 1, werte = IPV_GL }) {
  const p = werte;
  const rp = p.richtpraemie;
  const ae0 = Math.max(0, ae);
  const satz = glSatz(ae0, p);
  const selbstbehalt = satz * ae0;
  const summe = erwachsene * rp.e + kinderZahl * rp.k;
  const differenz = Math.max(0, summe - selbstbehalt);
  const garantie = kinderZahl > 0 && ae0 <= p.grenzbetragKinder;
  const bodenKind = garantie ? p.mindestanteilKind * rp.k : 0;
  const anteilE = summe > 0 ? (differenz * rp.e) / summe : 0;
  const anteilK = summe > 0 ? (differenz * rp.k) / summe : 0;
  // Beide Lesarten, je Person aufgeteilt (für Deckel und Mindestbetrag je Person).
  // (a) Boden auf dem Ganzen, Kinder zuerst: liegt der Kinderanteil unter dem Boden, erhalten die
  //     Kinder den Boden und die Erwachsenen den Rest der Differenz (höchstens bis 0).
  let a = { erwachsen: anteilE, kind: anteilK };
  if (kinderZahl > 0 && anteilK < bodenKind) {
    a = { erwachsen: Math.max(0, differenz - kinderZahl * bodenKind) / erwachsene, kind: bodenKind };
  }
  const b = { erwachsen: anteilE, kind: Math.max(anteilK, bodenKind) };
  return {
    satz, selbstbehalt, summe, differenz, garantie,
    varianten: { a, b },
    maximal: summe,
  };
}

// Summe nach [3] Art. 9 Abs. 3 — je Person unter 12 Franken nichts.
function proPerson(v, p) {
  return v < p.mindestbetragJePerson ? 0 : v;
}

export function ipvGlarus(data, hh, ipvData, youngAdultsCount, orientierung) {
  const b = data.basis || {};
  const f = data.finanzen || {};
  // Anspruchsjahr = laufendes Kalenderjahr (glWerte). 2027 seit 29.11.2026 eingetragen ([8]–[11]); für ein
  // Jahr ohne Eintrag keine Zahl.
  const p = glWerte();
  if (!p) return orientierung('jahr');
  const jahr = p.jahr;
  const basisjahr = jahr - p.basisjahrAbstand;
  // Zweite Sicherung, falls je ein Datensatz eines vergangenen Jahres hereingereicht wird.
  if (jahrVorbei(jahr)) return orientierung('jahr');
  // [1] Art. 10 lit. a/b: gemeinsam Besteuerte und eheähnliche Gemeinschaft = Gesamtanspruch.
  if (mehrereErwachsene(hh, b)) return orientierung('haushalt');
  // [1] Art. 12 Abs. 2: Verhältnisse am 31.12. des Vorjahres; [3] Art. 10: Erwachsene «über 25».
  const geburt = geburtsjahr(b);
  if (!geburt || !ERWACHSEN.abEndeVorjahr(jahr, geburt)) return orientierung('alter');
  // Kinder: höchstmögliches Alter im Anspruchsjahr (eingetipptes Alter + 1). Wer im
  // Anspruchsjahr 18 wird, hat einen eigenen Anspruch ([3] Art. 17) — nicht gebaut.
  const kinderJahre = kinderAlter(hh.children, jahr, 1);
  if (ALTER_UNERFASST(kinderJahre)) return orientierung('alter');
  if (kinderJahre.some((a) => a >= 18)) return orientierung('haushalt');
  // [1] Art. 11 Abs. 2 / Art. 12 Abs. 2: ein im Anspruchsjahr geborenes Kind zählt erst ab dem
  // Folgejahr. Nur mit Geburtsdatum erkennbar (das Alter 0 gilt ohnehin als «nicht erfasst»).
  const kinderZahl = (hh.children || []).filter((c) => !String(c.birthDate || '').startsWith(String(jahr))).length;

  const roh = rohesEinkommenJahr(f);
  if (roh < 0) return orientierung('einkommenNegativ');
  // Monatlich erfasst; unlesbar oder negativ ⇒ 0 (wie Uri, BL, BS).
  const jaehrlich = (v) => { const x = Number(v); return Number.isFinite(x) && x > 0 ? x * 12 : 0; };
  const ae = glAnrechenbaresEinkommen({
    totalEinkuenfte: einkommenJahr(f, SAEULE_3A.totalDerEinkuenfte),
    vermoegen: vermoegenSumme(f),
    kinderZahl,
    alimenteBezahlt: jaehrlich(f.alimentePaid),
    // [7] Art. 23 Abs. 1 Ziff. 6 und Art. 17 Abs. 1 — siehe Kopf «TOTAL DER EINKÜNFTE».
    alimenteErhalten: jaehrlich(f.alimenteReceived),
    familienzulagen: jaehrlich(f.familienzulagen),
    werte: p,
  });

  // [1] Art. 14 Abs. 1: «höchstens aber der effektiven Jahresprämie … der anspruchsberechtigten
  // Person» — je Person, also nur der Anteil der erwachsenen Person gegen ihre Prämie.
  const praemie = praemieJahr(data);
  if (praemieFehlt(praemie)) return orientierung('praemie');

  const r = ipvGlarusRechnen({ kinderZahl, ae, werte: p });
  // [3] Art. 9 Abs. 3 zählt, was an den Versicherer geht — also NACH dem Deckel: eine Prämie unter
  // 12 Franken im Jahr ergibt keine Auszahlung. ⟨28.09.2026, Fachprüfung #487 ⚠️2: vorher vor dem
  // Deckel, und die Regel war in keinem erreichbaren Fall wirksam (Mutant überlebte).⟩
  const nachDeckel = (v) => Math.round(proPerson(Math.min(v.erwachsen, praemie), p) + kinderZahl * proPerson(v.kind, p));
  const va = nachDeckel(r.varianten.a);
  const vb = nachDeckel(r.varianten.b);
  if (va !== vb) return orientierung('mindestanspruch');
  const annual = vb;
  const maxAnnual = deckelnProPerson(r.maximal, p.richtpraemie.e, praemie);
  // Keine publizierte Einkommensgrenze — sie ergäbe sich nur aus der Rechnung. Der Grenzbetrag
  // 85'000 gilt nur für die Kindergarantie.
  const cantonData = { ...ipvData, maxIncome: null };
  const gemeinsam = {
    canton: 'GL', cantonData, jahr, vorbehaltKey: 'ipv.vorbehaltGL',
    extra: { basisjahr, jahrKey: 'ipv.jahrGL' },
  };
  if (annual <= 0) {
    const roheSumme = Math.min(r.varianten.b.erwachsen, praemie) + kinderZahl * r.varianten.b.kind;
    return ergebnisOhneAnspruch({
      ...gemeinsam,
      noteKey: roheSumme > 0 ? 'ipv.glUnterMindestbetrag' : 'ipv.glKeinAnspruch',
    });
  }
  // [3] Art. 6 Abs. 1/1a: Antrag bis 31. Januar des Anspruchsjahres; danach nur die Prämien ab
  // dem Folgemonat nach der Antragstellung.
  const fristVorbei = new Date() > new Date(`${jahr}-01-31T23:59:59`);
  return ergebnisMitAnspruch({
    ...gemeinsam, annual, maxAnnual, youngAdultsCount,
    extra: { ...gemeinsam.extra, anmeldefristVorbei: fristVorbei, fristNichtAbgezogenKey: 'ipv.glFristNichtAbgezogen' },
    // Ab 2028 automatisch (Merkblatt IPV 2027, Ziff. 8: Landsgemeinde 3.5.2026) — nach der Frist 2027 darf der Text
    // keinen Antrag bis 31. Januar 2028 ankündigen (swiss-precision-pruefer 29.11.2026).
    noteKey: fristVorbei ? (jahr >= 2027 ? 'ipv.glFristVorbeiAuto' : 'ipv.glFristVorbei') : 'ipv.glFristLaeuft',
    noteParams: { jahr, folgejahr: jahr + 1 },
  });
}
