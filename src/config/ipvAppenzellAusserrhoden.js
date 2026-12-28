// Prämienverbilligung (IPV) Kanton Appenzell Ausserrhoden — Richtprämie minus Selbstbehalt über dem
// allgemeinen Lebensbedarf, Jahre 2026 und 2027 (K31).
//
// Belege (an der Quelle gelesen 28.09.2026; Erlasse über die API-Route von ar.clex.ch, Gegenprobe
// `texts_of_law/833.199` und `versions/9999999` → HTTP 404), Wortlaute in
// docs/sources/ipv-kantone-2026.md, Abschnitt AR:
//   [1] Gesetz über die Einführung des Bundesgesetzes über die Krankenversicherung (EG zum KVG,
//       bGS 833.14), «Aktuelle Version in Kraft seit: 01.01.2017 (Beschlussdatum: 13.06.2016)».
//       Art. 2 Abs. 1 lit. c–f: steuerbares, massgebendes und anrechenbares Einkommen,
//       allgemeiner Lebensbedarf · Art. 4: der Regierungsrat legt Richtprämien, Selbstbehalt,
//       Kinderabzug und Kinder-Prozentsatz jährlich fest · Art. 11 Abs. 2: Kinder bis zur
//       Obergrenze verbilligt · Art. 12: Obergrenzen · Art. 13 Abs. 1: Richtprämie minus
//       Selbstbehalt · Art. 16: Anspruch, Stichtag 1. Januar · Art. 19: massgebendes Einkommen ·
//       Art. 20/21: Änderung, Rückerstattung · Art. 22: Verwirkung.
//       Die Medienmitteilung vom 31.10.2025 bestätigt: «Das derzeit gültige Gesetz stammt aus dem
//       Jahre 2017.» Eine Teilrevision liegt beim Kantonsrat, in Kraft ist sie nicht.
//   [2] Verordnung zum EG zum KVG (V zum KVG, bGS 833.141), «Aktuelle Version in Kraft seit:
//       01.01.2017 (Beschlussdatum: 27.09.2016)». Art. 5 Abs. 1: 3a über 10'000 bei Personen ohne
//       Vorsorgeeinrichtung, 15 % des steuerbaren Vermögens · Art. 6: Neugeborene ab dem Folgemonat ·
//       Art. 7: höchstens die Prämie «mit der ordentlichen Franchise und mit Unfalldeckung» ·
//       Art. 10: Antrag bis 31. März, in Härtefällen bis 30. April · Art. 13 Abs. 1: «Beträge unter
//       20 Franken werden nicht ausbezahlt.»
//   [3] Sozialversicherungen Appenzell Ausserrhoden (SOVAR), «Merkblatt über die Verbilligung der
//       Prämien … im Jahr 2026» (Merkblatt-IPV-2026.pdf, erstellt 18.12.2025): alle Zahlen 2026 —
//       Richtprämien, Obergrenzen, Selbstbehalt 46 %, Lebensbedarf, Kinderabzug 2'000.
//   [4] Medienmitteilung «Regierungsrat legt individuelle Prämienverbilligung 2026 fest»
//       (12.12.2025): Kinder 80 %, junge Erwachsene in Ausbildung 50 %, «Der Kinderabzug wird bei
//       2'000 Franken belassen», «Der Selbstbehalt wird auf 46 % festgelegt».
//   [5] SOVAR, «Prämienverbilligung bei Zuzug aus dem Ausland — Antrag für das Jahr 2026»: die
//       Jahrgänge («Für Personen mit Jahrgang 2001 oder jünger: Befinden Sie sich am 1.1.2026 in
//       Ausbildung?», «Kinder der Jahrgänge 2008 - 2026»).
//   [6] Steuergesetz (bGS 621.11), Versionen 01.03.2024 und 01.01.2025: Art. 38 Abs. 1 lit. a
//       (Kinderabzug) mit Anhang 1 «Betrag per 1. Januar 2024» (5'300 / 7'400 / 11'600) ·
//       Art. 51 Abs. 1 (steuerfreie Beträge vom Vermögen 75'000, +25'000 je minderjähriges Kind).
//   Die RRB mit den Werten 2026 selbst sind nicht publiziert; die Zahlen stehen im Merkblatt der
//   vollziehenden Kasse [3] und decken sich mit [4]. Ein Berechnungsbeispiel gibt es nicht.
//
//   [7] SOVAR, «Merkblatt über die Verbilligung der Prämien … im Jahr 2027», gelesen 28.12.2026:
//       https://www.sovar.ch/uploads/SOVAR/Formulare/AK/IPV/Merkblatt-ueber-IPV-2027.pdf — Richtprämien,
//       Kinder 80 %, Selbstbehalt 61 %, Lebensbedarf 21'000 / 31'500, Kinderabzug 2'000, Obergrenzen, Frist.
//       Bestätigt durch die Mitteilung der Kantonskanzlei vom 11.12.2026, gelesen in der Wiedergabe von
//       appenzell24.ch (nicht auf ar.ch): «Der Selbstbehalt wird auf 61 Prozent festgelegt», «Der
//       Kinderabzug wird demnach bei 2000 Franken belassen».
//   [8] SOVAR, «Prämienverbilligung - Antrag für das Jahr 2027» (2.0_IPV_Antrag_2027.pdf): Jahrgänge («2002
//       oder jünger» in Ausbildung, «Kinder der Jahrgänge 2009 - 2027»); «bis spätestens am 31. März 2027
//       bei uns einreichen». ⚠️ Art. 10 Abs. 1 [2] nennt weiter die AHV-Gemeindezweigstelle; die App folgt
//       dem Formular der vollziehenden Kasse.
//   EG [1] und Verordnung [2] gelten für 2027 unverändert (Versionen 1156 / 1167, keine künftige, 28.12.2026).
//   Steuerperiode 2025: Steuergesetz [6] Version 1634 (in Kraft seit 01.01.2025), Anhang 1 weiterhin «Betrag
//   per 1. Januar 2024» — Kinderabzug und steuerfreie Beträge also gleich.
//
// 🛑 OBERGRENZE 2027 FÜR ALLEINSTEHENDE OHNE KINDER: im Merkblatt [7] nicht mehr genannt (2026: 35'000).
//    Den Betrag ändert das nicht, und das ist belegt, nicht vermutet: Art. 12 Abs. 1 lit. a Ziff. 1 [1]
//    setzt 35'000, und nach Abs. 2 darf der Regierungsrat «um maximal 10 %» abweichen — die Grenze liegt
//    also bei mindestens 31'500. Der Nullpunkt der Formel 2027 liegt tiefer: 21'000 + 6'302.40 / 0,61 =
//    31'331.80. Wo die Grenze greifen könnte, ist der Betrag schon null. Darum `null` in der Tabelle: die App
//    rechnet, nennt aber keine Grenze.
//
// DAS MODELL IN EINEM SATZ
// (Zahlen 2026, für 2027 siehe IPV_AR_2027.) Die erwachsene Person erhält die Richtprämie 6'025.20 minus 46 % ihres Einkommens über dem
// allgemeinen Lebensbedarf (20'670 allein, 31'005 + 2'000 je Kind mit Kindern); jedes Kind erhält
// fest 80 % seiner Richtprämie (1'114.80) — alles nur bis zu harten Obergrenzen bei Einkommen und
// Vermögen, darüber nichts.
//
// VIER DINGE, DIE APPENZELL AUSSERRHODEN VON DEN BISHERIGEN KANTONEN UNTERSCHEIDEN
//
// 1. DER SELBSTBEHALT BEGINNT ERST ÜBER DEM EXISTENZMINIMUM. 46 % nicht des ganzen Einkommens, sondern
//    der «Differenz zwischen dem massgebendem Einkommen und dem allgemeinen Lebensbedarf» [3]. Der
//    Abbau ist darum steil: für Alleinstehende von der vollen Richtprämie bei 20'670 auf null bei
//    rund 33'768 massgebendem Einkommen.
//
// 2. HARTE OBERGRENZEN (Art. 12 [1], Beträge 2026 [3]). Darüber besteht KEIN Anspruch, auch nicht
//    für die Kinder — ein Abbruch, kein Auslaufen. Die Grenze für Alleinstehende (35'000) liegt über
//    dem Nullpunkt der Formel und wirkt nicht; mit Kindern schneidet sie den festen Kinderanteil ab.
//
// 3. DAS MASSGEBENDE EINKOMMEN IST DAS STEUERBARE, also NACH den Sozialabzügen (Art. 2 lit. c/d [1]).
//    Für Alleinstehende ohne Kinder kennt das Steuergesetz keinen Sozialabzug, dort ist es das
//    Reineinkommen; mit Kindern geht der steuerliche Kinderabzug nach Alter ab ([6], Werte 2024).
//
// 4. DER DECKEL IST NICHT DIE EIGENE PRÄMIE, sondern die Prämie «mit der ordentlichen Franchise und
//    mit Unfalldeckung» (Art. 7 [2]; [3]: «ordentliche Franchise (CHF 300.00)»). Die ist mindestens so
//    hoch wie die erfasste Prämie, aber nicht erfasst. Liegt der gerechnete Betrag über der erfassten
//    Prämie, zeigt die App darum keine Zahl (`praemieFranchise`) — sonst wäre sie zu tief.
//
// GEWÄHLT, NICHT BELEGT (Fragen an die SOVAR: FRAGEN-AN-DIE-AEMTER.md):
//   · Steuerjahr der «letzten rechtskräftigen Steuerveranlagung» (Art. 19 [1]): zwei Jahre zurück, 2024 bzw. 2025. Es zählt nur
//     für den steuerlichen Kinderabzug nach Alter; wo 2024 und die Angaben der App nicht eindeutig
//     dieselbe Altersstufe ergeben, keine Zahl.
//   · Kinder: der feste Anteil von 80 % wird NICHT um den Selbstbehalt gekürzt (Art. 11 Abs. 2 [1]:
//     «Bis zur Obergrenze der Bezugsberechtigung werden die Richtprämien für Kinder … im Umfang des …
//     Prozentsatzes verbilligt»). Übersteigt der Selbstbehalt die Richtprämie der erwachsenen Person,
//     widerspricht dem Art. 16 Abs. 1 lit. c [1] («einen Selbstbehalt aufweist, der die Richtprämie
//     nicht übersteigt») — in diesem Band keine Zahl.
//   · Säule 3a: wer einen BVG-Beitrag über 0 erfasst hat, gehört einer Vorsorgeeinrichtung an (volle
//     Aufrechnung, Art. 19 Abs. 1 lit. a [1]); wer ausdrücklich 0 erfasst hat, gehört keiner an (nur
//     über 10'000, Art. 5 Abs. 1 lit. a [2]) — so liest es auch GR. Leer heisst «nicht erfasst»: dann
//     wird mit und ohne gerechnet, und ergibt das verschiedene Beträge, keine Zahl.
//     ⟨Fachprüfung #480 W4: vorher gab es für Personen ohne Pensionskasse keinen Ausweg.⟩
//   · Rundung auf ganze Franken.
//
// BEWUSST NICHT GEBAUT:
//   · Paare und mehrere Erwachsene (Art. 17 Abs. 1 [1]: gemeinsamer Anspruch der gemeinsam
//     Besteuerten) — das zweite Einkommen fehlt der App.
//   · junge Erwachsene (Jahrgänge 2001–2007 [5]) und Kinder über 18 — Ausbildung ist nicht erfasst.
//   · Kinder, die nach dem 1. Januar des Anspruchsjahres geboren sind (Art. 6 [2]: Anspruch ab dem
//     Folgemonat; Art. 16 Abs. 2 [1]: Verhältnisse am 1. Januar) — keine Zahl.
//   · Quellenbesteuerte, EU/EFTA-Versicherte (Art. 18 [1]), EL-Beziehende (über die EL) und
//     Sozialhilfebeziehende (Art. 15 [1]: volle Grundversicherung, höchstens die Richtprämie).
//   · vom massgebenden Einkommen (Art. 19 Abs. 1 [1]): Einkaufsbeiträge (lit. c), Liegenschafts-
//     aufwand (lit. d), Schwarzarbeit-Einkünfte (lit. e), Vorjahresverluste (lit. f), Parteispenden
//     und freiwillige Leistungen (lit. h/i) — die App erfasst sie nicht; jede würde das Einkommen
//     ERHÖHEN. Die amtlichen Abzüge vor dem Reineinkommen (Berufsauslagen, Versicherungsabzug)
//     fehlen umgekehrt — dann ist das Einkommen hier zu hoch.
import {
  vermoegenSumme, einkommenJahr, rohesEinkommenJahr, geburtsjahr, praemieJahr,
  jahrVorbei, mehrereErwachsene, praemieFehlt, ERWACHSEN, SAEULE_3A, saeule2,
  kinderAlter, ALTER_UNERFASST, UEBER_18,
  ergebnisOhneAnspruch, ergebnisMitAnspruch,
} from './kantonsModell.js';

// Werte 2026. Alle Beträge sind Jahresbeträge in CHF.
export const IPV_AR = {
  jahr: 2026,
  // [3]: «Richtprämie für Erwachsene CHF 6'025.20», «Richtprämie für junge Erwachsene CHF 4'233.60».
  richtpraemie: { e: 6025.20, j: 4233.60 },
  // [3]: «Prämie für minderjährige Kinder (80%) CHF 1'114.80» — der verbilligte Betrag selbst.
  kinderBetrag: 1114.80,
  // [3]/[4]: «Der Selbstbehalt entspricht 46% aus der Differenz zwischen dem massgebendem Einkommen
  // und dem allgemeinen Lebensbedarf».
  selbstbehalt: 0.46,
  // [3]: «Alleinstehende ohne Kinder CHF 20'670.00», «Verheiratete und Alleinerziehende mit Kindern
  // CHF 31'005.00», «Pro Kind CHF 2'000.00» (Art. 2 Abs. 1 lit. e/f [1]).
  lebensbedarf: { alleinstehend: 20670, mitKindern: 31005 },
  abzugJeKind: 2000,
  // [3] «Obergrenzen Massgebendes Einkommen»: Alleinstehende ohne Kinder, Alleinerziehende mit 1, 2,
  // 3, 4, «5 und mehr» Kindern. Index = Kinderzahl, ab 5 der letzte Wert.
  obergrenzeEinkommen: [35000, 46200, 47000, 50400, 56700, 63000],
  // [3]: «Alleinstehende und Alleinerziehende CHF 120'000.00» (steuerbares Vermögen).
  obergrenzeVermoegen: 120000,
  // Art. 5 Abs. 1 lit. d [2]: «15 Prozent des steuerbaren Vermögens».
  vermoegenAnteil: 0.15,
  // [6] Art. 51 Abs. 1 lit. b/c: «Fr. 75 000.–» und «zusätzlich für jedes minderjährige Kind …
  // Fr. 25 000.–».
  vermoegenFreibetrag: { alleinstehend: 75000, jeKind: 25000 },
  // [6] Art. 38 Abs. 1 lit. a Ziff. 1–3 mit Anhang 1 («Betrag per 1. Januar 2024»): bis zur
  // Vollendung des 4. Altersjahres 5'300, bis zur Vollendung des 15. 7'400, danach 11'600.
  kinderabzugSteuer: { bis4: 5300, bis15: 7400, ab15: 11600 },
  // GEWÄHLT: das Steuerjahr der «letzten rechtskräftigen Steuerveranlagung» (siehe Kopf).
  steuerjahr: 2024,
  // Art. 13 Abs. 1 [2]: «Beträge unter 20 Franken werden nicht ausbezahlt.»
  mindestbetrag: 20,
  // Art. 10 [2]; [3]: «vom 1. Januar 2026 bis 31. März 2026».
  frist: { ordentlich: '2026-03-31', haertefall: '2026-04-30' },
};

// Werte 2027, wörtlich aus [7]; Vermögensanteil, Freibeträge, Kinderabzug der Steuer und Mindestbetrag
// unverändert (siehe Kopf).
export const IPV_AR_2027 = {
  ...IPV_AR,
  jahr: 2027,
  // [7]: «Richtprämie für Erwachsene CHF 6'302.40», «Richtprämie für junge Erwachsene CHF 4'548.00».
  richtpraemie: { e: 6302.40, j: 4548.00 },
  // [7]: «Prämie für minderjährige Kinder (80%) CHF 1'166.40».
  kinderBetrag: 1166.40,
  // [7]: «Der Selbstbehalt entspricht 61% der Differenz zwischen dem massgebenden Einkommen und dem
  // allgemeinen Lebensbedarf.»
  selbstbehalt: 0.61,
  // [7]: «Alleinstehende ohne Kindern CHF 21'000.00», «Verheiratete und Alleinerziehende mit Kinder
  // CHF 31'500.00», «Pro Kind CHF 2'000.00».
  lebensbedarf: { alleinstehend: 21000, mitKindern: 31500 },
  abzugJeKind: 2000,
  // [7] «Obergrenzen Massgebendes Einkommen»: Alleinerziehende mit 1 bis 5 und mehr Kindern. Ohne Kinder
  // nicht publiziert und ohne Wirkung (siehe Kopf).
  obergrenzeEinkommen: [null, 46200, 47000, 50400, 56700, 63000],
  // [7]: «Alleinstehende und Alleinerziehende CHF 120'000.00».
  obergrenzeVermoegen: 120000,
  steuerjahr: 2025,
  // [7]: «Diese läuft bis zum 31. März 2027»; Härtefälle Art. 10 Abs. 2 [2].
  frist: { ordentlich: '2027-03-31', haertefall: '2027-04-30' },
};

// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SH_JAHRE). Fehlt ein Jahr,
// rechnet die App nicht — der Jahres-Riegel.
export const IPV_AR_JAHRE = { 2026: IPV_AR, 2027: IPV_AR_2027 };

export function arWerte(jahr = new Date().getFullYear()) {
  return IPV_AR_JAHRE[jahr] || null;
}

// Steuerlicher Kinderabzug für ein Kind im Alter `alter` am Ende der Steuerperiode ([6] Art. 38
// Abs. 2). Noch nicht geboren (`alter < 0`) → kein Abzug.
export function arKinderabzugSteuer(alter, werte = IPV_AR) {
  const k = werte.kinderabzugSteuer;
  if (alter < 0) return 0;
  if (alter < 4) return k.bis4;
  if (alter < 15) return k.bis15;
  return k.ab15;
}

// Die Rechnung selbst — ohne App-Daten. `me` = massgebendes Einkommen, `kinderZahl` = minderjährige
// Kinder. Jahresbeträge in CHF, ungerundet. `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
export function ipvAppenzellAusserrhodenRechnen({ me, kinderZahl = 0, werte = IPV_AR }) {
  const p = werte;
  const me0 = Math.max(0, me);
  const obergrenze = p.obergrenzeEinkommen[Math.min(kinderZahl, p.obergrenzeEinkommen.length - 1)];
  const lebensbedarf = kinderZahl > 0 ? p.lebensbedarf.mitKindern : p.lebensbedarf.alleinstehend;
  const anrechenbar = Math.max(0, me0 - lebensbedarf - p.abzugJeKind * kinderZahl);
  const selbstbehaltBetrag = p.selbstbehalt * anrechenbar;
  const erwachsen = Math.max(0, p.richtpraemie.e - selbstbehaltBetrag);
  const kinder = kinderZahl * p.kinderBetrag;
  const basis = { obergrenze, lebensbedarf, anrechenbar, selbstbehaltBetrag, unklar: false };
  // Art. 12 [1]: über der Obergrenze kein Anspruch, auch nicht für die Kinder.
  // `null` = nicht publiziert und ohne Wirkung (2027, Alleinstehende ohne Kinder; siehe Kopf).
  if (obergrenze !== null && me0 > obergrenze) return { ...basis, erwachsen: 0, kinder: 0, total: 0, grund: 'ueberGrenze' };
  // Art. 16 Abs. 1 lit. c [1] gegen Art. 11 Abs. 2 [1] (siehe Kopf): mit Kindern und einem
  // Selbstbehalt über der Richtprämie ist offen, ob die Kinder ihren Anteil behalten.
  if (kinderZahl > 0 && selbstbehaltBetrag > p.richtpraemie.e) {
    return { ...basis, erwachsen: 0, kinder, total: kinder, grund: null, unklar: true };
  }
  const total = erwachsen + kinder;
  let grund = null;
  if (!(total > 0)) grund = 'ueberGrenze';
  else if (total < p.mindestbetrag) grund = 'mindestbetrag';
  return { ...basis, erwachsen, kinder, total: grund ? 0 : total, grund };
}

// Aufruf aus calculateIPV (config/cantonalData.js) für AR mit Beleg. Der Kanton kennt eine einzige
// Prämienregion (BAG: Region 0 für alle 20 Gemeinden) und rechnet mit einer kantonsweiten
// Richtprämie — darum ohne PLZ (`brauchtPLZ: false`).
export function ipvAppenzellAusserrhoden(data, hh, ipvData, youngAdultsCount, orientierung) {
  const b = data.basis || {};
  const f = data.finanzen || {};
  const v = data.versicherungen || {};
  // Der Regierungsrat legt die Werte jährlich im Dezember fest (für 2026 am 12.12.2025 [4], für 2027 im
  // Dezember 2026 [7]). Anspruchsjahr = laufendes Kalenderjahr; ohne Eintrag lieber keine Zahl.
  const p = arWerte();
  if (!p) return orientierung('jahr');
  const jahr = p.jahr;
  if (jahrVorbei(jahr)) return orientierung('jahr');
  if (mehrereErwachsene(hh, b)) return orientierung('haushalt');
  // [5]: «Für Personen mit Jahrgang 2001 oder jünger: Befinden Sie sich am 1.1.2026 in Ausbildung?»
  // — Jahrgang 2000 und älter ist 2026 erwachsen, wer im Anspruchsjahr 26 wird. Dieselbe Regel wie
  // LU, AG und SH, hier aus dem amtlichen Antragsformular für genau dieses Jahr.
  const geburt = geburtsjahr(b);
  if (!geburt || !ERWACHSEN.imAnspruchsjahr(jahr, geburt)) return orientierung('alter');
  // Art. 16 Abs. 2 [1]: Verhältnisse am 1. Januar; Art. 6 [2]: Neugeborene erst ab dem Folgemonat.
  const kinder = hh.children || [];
  if (kinder.some((c) => /^\d{4}-\d{2}-\d{2}/.test(c.birthDate || '') && c.birthDate.slice(0, 10) > `${jahr}-01-01`)) {
    return orientierung('kindNachStichtag');
  }
  // [5]: «Kinder der Jahrgänge 2008 - 2026» — höchstens 18 im Anspruchsjahr.
  const kinderJahre = kinderAlter(kinder, jahr, 1);
  if (ALTER_UNERFASST(kinderJahre)) return orientierung('alter');
  if (UEBER_18(kinderJahre)) return orientierung('haushalt');
  const kinderZahl = kinderJahre.length;

  // Steuerlicher Kinderabzug im Steuerjahr (gewählt, zwei Jahre zurück). Aus dem Geburtsdatum eindeutig; aus dem
  // eingetippten Alter (heute, ohne Datum) liegt das Alter Ende des Steuerjahres bei «Alter − 2» oder «Alter − 1»
  // — geben die beiden verschiedene Stufen, keine Zahl.
  const abstand = jahr - p.steuerjahr;
  let kinderabzug = 0;
  for (const c of kinder) {
    if (/^\d{4}-/.test(c.birthDate || '')) {
      kinderabzug += arKinderabzugSteuer(p.steuerjahr - Number(c.birthDate.slice(0, 4)), p);
    } else {
      const a = Number(c.age);
      const tief = arKinderabzugSteuer(a - abstand, p);
      if (tief !== arKinderabzugSteuer(a - abstand + 1, p)) return orientierung('alter');
      kinderabzug += tief;
    }
  }
  // Minderjährige Kinder mit Kinderabzug im Steuerjahr zählen für den Vermögens-Freibetrag.
  const kinderImSteuerjahr = kinder.filter((c) => (/^\d{4}-/.test(c.birthDate || '')
    ? Number(c.birthDate.slice(0, 4)) <= p.steuerjahr
    : Number(c.age) - abstand >= 0)).length;

  const vermoegen = vermoegenSumme(f);
  const steuerbaresVermoegen = Math.max(0, vermoegen - p.vermoegenFreibetrag.alleinstehend
    - p.vermoegenFreibetrag.jeKind * kinderImSteuerjahr);
  // Art. 12 Abs. 1 lit. b [1], Betrag 2026 [3]: harte Grenze. Die App kennt nur die erfassten Posten.
  if (steuerbaresVermoegen > p.obergrenzeVermoegen) return orientierung('vermoegen');

  const roh = rohesEinkommenJahr(f);
  if (!(roh >= 0)) return orientierung('einkommenNegativ');
  // Säule 3a (Art. 19 Abs. 1 lit. a/b [1], Art. 5 Abs. 1 lit. a [2]). Das Nettoeinkommen der App
  // trägt die Einzahlung schon; mit Vorsorgeeinrichtung bleibt sie ganz drin (`voll`), ohne wird
  // der Teil bis 10'000 wieder abgezogen (`freibetragOhneSaeule2`, config/kantonsModell.js).
  const saeule3a = Math.max(0, Number(f.pension3a) || 0);
  // Erfasster BVG-Beitrag über 0 → Vorsorgeeinrichtung; ausdrücklich 0 → keine; leer → unbekannt.
  // ⟨26.10.2026⟩ Seit heute aus `saeule2()` (kantonsModell.js), dieselbe Lesart wie AG, BS, GR — dazu
  // neu: Pensionskasse «Trifft nicht zu» heisst ebenfalls «keine».
  const status = saeule2(v);
  const bvBekannt = status !== null;
  const mitBV = status === true;
  const massgebend = (mitVorsorge) => einkommenJahr(f, mitVorsorge ? SAEULE_3A.voll : SAEULE_3A.freibetragOhneSaeule2)
    - kinderabzug + p.vermoegenAnteil * steuerbaresVermoegen;
  const r = ipvAppenzellAusserrhodenRechnen({ me: massgebend(bvBekannt ? mitBV : true), kinderZahl, werte: p });
  if (!bvBekannt && saeule3a > 0) {
    const ohneBV = ipvAppenzellAusserrhodenRechnen({ me: massgebend(false), kinderZahl, werte: p });
    if (Math.round(ohneBV.total) !== Math.round(r.total) || ohneBV.unklar !== r.unklar) {
      return orientierung('saeule2Unbekannt');
    }
  }
  if (r.unklar) return orientierung('mindestanspruch');

  // Art. 7 [2]: höchstens die Prämie mit der ordentlichen Franchise und mit Unfalldeckung — sie ist
  // mindestens so hoch wie die erfasste Prämie. Liegt der Anteil der erwachsenen Person darunter,
  // greift der Deckel sicher nicht; sonst ist er offen (siehe Kopf). Die Kinderprämien kennt die App
  // nicht; der Kinderanteil bleibt ungedeckelt.
  const praemie = praemieJahr(data);
  if (praemieFehlt(praemie)) return orientierung('praemie');
  if (r.erwachsen > praemie) return orientierung('praemieFranchise');

  const annual = Math.round(r.total);
  // «höchstens möglich»: bei Einkommen 0 wäre es die ganze Richtprämie — aber höchstens bis zum
  // unbekannten Deckel; die erfasste Prämie ist die untere Schranke dafür.
  // ⟨Fachprüfung #480 K3: vorher an der erfassten Prämie gedeckelt — die ist aber nur die untere
  // Schranke des Deckels, «höchstens möglich» fiel dadurch zu tief aus.⟩
  const maxAnnual = Math.round(p.richtpraemie.e + kinderZahl * p.kinderBetrag);

  // Die Obergrenze des massgebenden Einkommens ist amtlich als Zahl publiziert ([3], [7]) — je Haushalt.
  // 2027 ohne Kinder nicht: dann `null`, die Anzeige nennt keine Grenze (wie AI, NW, SG).
  const cantonData = { ...ipvData, maxIncome: r.obergrenze };
  // Keine Prämienregion: eigener Satz statt `ipv.jahrOhneRegion`, der den Aargau nennt.
  const gemeinsam = { canton: 'AR', cantonData, jahr, vorbehaltKey: 'ipv.vorbehaltAR', extra: { jahrKey: 'ipv.jahrAR' } };
  if (annual <= 0) {
    return ergebnisOhneAnspruch({
      ...gemeinsam,
      noteKey: r.grund === 'mindestbetrag' ? 'ipv.arUnterMindestbetrag' : 'ipv.arKeinAnspruch',
      // Der Satz «kein Anspruch» nennt den Selbstbehalt des Jahres (2026: 46, 2027: 61).
      noteParams: { prozent: Math.round(p.selbstbehalt * 100) },
    });
  }
  // Art. 22 Abs. 2 lit. a [1]: nach der Frist verwirkt. Dann zieht die App im Budget, in der
  // KK-Last-Karte und im Prämienbeleg nichts ab (data/ipvAbzug.js) und sagt warum — mit dem eigenen
  // Text `ipv.arFristNichtAbgezogen` (Leser wie in FR: `fristNichtAbgezogenKey`).
  // ⟨Fachprüfung #480 W2: vorher bewusst nicht gesetzt, weil die Leser nur den Luzerner Text kannten;
  // das Budget zog dadurch seit dem 31.03. einen verwirkten Betrag ab.⟩
  const fristVorbei = new Date() > new Date(`${p.frist.ordentlich}T23:59:59`);
  return ergebnisMitAnspruch({
    ...gemeinsam, annual, maxAnnual, youngAdultsCount,
    extra: { ...gemeinsam.extra, anmeldefristVorbei: fristVorbei, fristNichtAbgezogenKey: 'ipv.arFristNichtAbgezogen' },
    noteKey: fristVorbei ? 'ipv.arFristVorbei' : 'ipv.arFristLaeuft',
    noteParams: { jahr, folgejahr: jahr + 1 },
  });
}
