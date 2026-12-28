// Kantonale Mindestlöhne (CHF/Stunde, brutto), Stand per 1.1.2026 — offiziell verifiziert:
//   GE 24.59 (ge.ch, jährlich CPI-indexiert)      · NE 21.35 (ne.ch, jährlich indexiert)
//   BS 22.20 (bs.ch, jährlich indexiert)
//   JU 21.40 — Ordonnance RSJU 822.411 Art. 5, in Kraft seit 1.7.2024 → 2026 unverändert.
//     `indexiert: false` belegt: Art. 5 al. 2 des Gesetzes sagt „Le Gouvernement PEUT
//     adapter" — Ermessen, kein Automatismus. (Volksinitiative auf 23 Fr. hängig, nicht
//     in Kraft → nicht einbauen.)
//   TI 20.00 — sektoral 20.00–20.50, konservativer unterer Wert. Decreto esecutivo vom
//     11.12.2025 (RL 843.620), in Kraft 1.1.2026.
// Verifiziert 2026-07-15 an den Volltexten der Kantonsquellen (nicht an Suchtreffern —
// Wahrheits-Disziplin: exakte Beträge).

// Tabelle JE JAHR (Werte 2027, Seitenrundgang 26.10.2026): vorher ein Eintrag je Kanton. Ein im
// Dezember eingetragener Satz 2027 hätte sofort gegolten — der Riegel unten (`!==`) hätte dann den
// ganzen Dezember 2026 gesperrt, und der neue Satz wäre an Dezemberlöhne angelegt worden. Jetzt gilt je
// Kanton der Satz des laufenden Jahres; fehlt er, der letzte belegte (mit seinem `jahr`, damit der
// Riegel greift). Ein neues Jahr: eigener Block `2027: { GE: {...}, … }`, nur nach Prüfung am Volltext.
const MINDESTLOHN_JE_JAHR = {
  2026: {
    GE: { chfStunde: 24.59, indexiert: true },
    NE: { chfStunde: 21.35, indexiert: true },
    JU: { chfStunde: 21.40, indexiert: false },
    BS: { chfStunde: 22.20, indexiert: true },
    // TI ist nach Branche differenziert (CHF 20.00–20.50); konservativer unterer Wert.
    // ⚠️ `indexiert: true` seit Predeploy-Runde 8 — vorher stand hier `false` mit der
    // Begründung „kein Auto-Index". Das ist sachlich falsch: LSM Art. 4 cpv. 1 ordnet die
    // jährliche LIK-Anpassung ausdrücklich an („Il salario minimo viene aggiornato
    // annualmente secondo l'indice nazionale dei prezzi al consumo"). Dass der Wert 2026
    // unverändert blieb, liegt nur daran, dass die LIK-Veränderung Nov.2025/Nov.2024
    // 0.0 % betrug — richtiges Ergebnis, falsche Begründung. Also: jährlich prüfen.
    // `obergrenze`: höchster Branchensatz (Decreto esecutivo 11.12.2025, Spanne 20.00–20.50) — nur für
    // den Nutzertext «je nach Branche bis …», nie für ein Urteil.
    TI: { chfStunde: 20.00, obergrenze: 20.50, indexiert: true },
  },
  // Werte 2027, eingetragen 14.11.2026. Nur, was der Kanton selbst veröffentlicht hat:
  //   GE 24.73 — ge.ch «Montant et calcul du salaire minimum»: «Il s'élèvera à 24.73 fr. en 2027»
  //     (Conseil d'État, Communiqué hebdomadaire du 7 octobre 2026).
  //   BS 22.50 — bs.ch Medienmitteilung WSU 26.10.2026: «Per 1. Januar 2027 beträgt der kantonale
  //     Mindestlohn 22.50 Franken brutto pro Arbeitsstunde» (§ 3 Abs. 2 Mindestlohngesetz, Mischindex).
  //   NE 21.52 — ne.ch, «Informations brèves de la séance du Conseil d'État du 25 novembre 2026»
  //     (publiziert 26.11.2026, abgerufen 29.11.2026), «Salaire minimum 2027»: «Dès le 1er janvier 2027,
  //     le salaire minimum de base s'élèvera à 21.52 francs/heure» (Landwirtschaft/Wein-/Gartenbau
  //     18.30 nach RSalMin Art. 4 und 5 — hier nicht abgebildet, wie 2026).
  //     https://www.ne.ch/communiques-de-presse/informations-breves-de-la-seance-du-conseil-detat-du-25-novembre-2026
  //   TI 20.50 — eingetragen 17.12.2026. Decreto esecutivo concernente il salario minimo orario per
  //     settore economico del 7 ottobre 2026 (valido dal 1° gennaio 2027), BU 2026 n. 034. Amtliche Seite
  //     des USML (abgerufen 17.12.2026): «I salari devono essere compresi in un intervallo tra una soglia
  //     inferiore di 20.50 franchi all'ora e una soglia superiore di 21.00 franchi all'ora»; Sätze je Branche
  //     «Importi in vigore dal 1° gennaio 2027», z. B. NOGA 47 Detailhandel 20.50, NOGA 41 Hochbau 21.00.
  //     https://www4.ti.ch/dfe/de/usml/salariominimo/salario-minimo-cantonale
  //     Gegenprobe: FAQ des USML vom 12.10.2026, Fragen 4 und 5: «per il 2027 in un intervallo compreso
  //     tra una soglia inferiore di 20.50 franchi e una soglia superiore di 21.00 franchi»; Decreto
  //     «pubblicato sul Bollettino ufficiale del 9 ottobre 2026 ed entra in vigore il 1° gennaio 2027».
  //     https://www4.ti.ch/fileadmin/DFE/DE-USML/salario_minimo/20261012_-_FAQ_salario_minimo.pdf
  //     Wie 2026 der konservative untere Wert; `obergrenze` 21.00 = oberer Satz der Spanne, nur für den
  //     Nutzertext. Erlass selbst gelesen von der Swiss-Precision-Prüfung 17.12.2026 (BU 2026 n. 34 vom
  //     9.10.2026, S. 331–332): Art. 2 hebt den Decreto vom 11.12.2025 auf, Art. 3 «entra in vigore il
  //     1° gennaio 2027»; Anhang je NOGA-Branche (45 von 87 Branchen bei 21.00, 30 bei 20.50).
  //     `indexiert: false`: Die Spannen 2027 (20.50–21.00), 2028 (21.00–21.50) und 2029 (21.75–22.25)
  //     legt das Gesetz fest; erst ab 1.1.2030 Anpassung nach dem LIK (FAQ USML Frage 4). Die Spannen
  //     2028/2029 sind hier bewusst NICHT eingetragen — erst, wenn der Erlass je Branche vorliegt.
  // Noch nicht veröffentlicht (gemessen 17.12.2026): JU. jura.ch nennt weiter 21.40 «depuis le 1er
  // juillet 2024», ohne Wort zu 2027; das Gesetz lässt die Anpassung ins Ermessen der Regierung. Für JU
  // greift ab 1.1.2027 der Jahres-Riegel. LOHNCHECK_DATA_VERSION bleibt darum 2026.
  2027: {
    GE: { chfStunde: 24.73, indexiert: true },
    NE: { chfStunde: 21.52, indexiert: true },
    BS: { chfStunde: 22.50, indexiert: true },
    TI: { chfStunde: 20.50, obergrenze: 21.00, indexiert: false },
  },
};

const KANTONE_MIT_MINDESTLOHN = [...new Set(Object.values(MINDESTLOHN_JE_JAHR).flatMap((j) => Object.keys(j)))];

// Satz für `heute` aus einer Tabelle je Jahr: das laufende Jahr, sonst das letzte belegte Jahr davor
// (sonst das erste). { chfStunde, indexiert, jahr } oder null, wenn der Kanton keinen Mindestlohn kennt.
// Exportiert für den Test (mit eigener Tabelle, z. B. einem Eintrag 2027 im Dezember 2026).
export function mindestlohnAusTabelle(tabelle, kanton, heute = new Date()) {
  const jahre = Object.keys(tabelle).map(Number).filter((j) => tabelle[j][kanton]).sort((a, b) => a - b);
  if (!jahre.length) return null;
  const laufend = heute.getFullYear();
  const jahr = jahre.includes(laufend) ? laufend : (jahre.filter((j) => j < laufend).pop() ?? jahre[0]);
  return { ...tabelle[jahr][kanton], jahr };
}
const mindestlohnFuer = (kanton, heute = new Date()) => mindestlohnAusTabelle(MINDESTLOHN_JE_JAHR, kanton, heute);

// 42 Std./Woche × 52 / 12 ≈ 182. Referenz für „Vollzeit" in der MINDESTLOHN-Welt:
// die kantonalen Mindestlöhne sind Stundenlöhne, der Monatsboden ist Stundenlohn × 182 (Tessin: siehe WOCHEN_PRO_MONAT).
//
// ⚠️ NICHT als Nenner für den BFS-Median verwenden — das ist ein anderes Bezugssystem.
// Dafür gibt es `LSE_VOLLZEIT_STUNDEN_WOCHE` in `branchenLohn.js` (40). Bis Runde 8
// teilten sich beide Welten diese eine Konstante („eine Wahrheit, kein zweiter
// Umrechnungsweg") — gut gemeint, aber es sind zwei Normen: 6788 × 42/40 = 7127, also
// las ein 40-Std.-Vollzeitler mit exakt dem Median „über dem Median". Systematisch +5%.
export const STUNDEN_PRO_MONAT = 182;
export const VOLLZEIT_STUNDEN_WOCHE = 42;

// Wochen je Monat für die Umrechnung Monatslohn ↔ Mindestlohn. Das Tessin veröffentlicht die Formel selbst:
// «salario mensile / 4.33 (numero medio di settimane in un mese) / ore di lavoro settimanali» (FAQ des USML vom
// 12.10.2026, Frage 6, gelesen 27.12.2026, Link oben bei TI 2027). Mit 52/12 las, wer dort genau das amtliche
// Minimum erhält (42 Std.: CHF 3728.13), fälschlich «scheint unter dem Mindestlohn». Alle anderen Kantone: 52/12.
// Dieselbe Formel stand schon in der FAQ vom 22.11.2024 zum Satz 20.00, sie gilt also auch für 2026
// (https://www4.ti.ch/fileadmin/DFE/DE-USML/salario_minimo/20211124_-_FAQ_salario_minimo.pdf, Frage 6).
// ⚠️ Der Online-Rechner («Calcolatore») auf der USML-Seite nimmt dagegen 4.3333 und nennt bei 42 Std. rund 3731.
// Bewusst die FAQ: Frage 6 regelt die Prüfung selbst, und im Zweifel klagt die App nicht an. Nicht «korrigieren».
// Bei 13 Monatslöhnen gilt auch im Tessin die Jahresformel («salario annuo / 52 (numero di settimane in un anno) /
// ore di lavoro settimanali»): 13 × Monatslohn / 52 ist dasselbe wie 52/12 gegen den Boden × 12/13.
const WOCHEN_PRO_MONAT = { TI: 4.33 };
export function mindestlohnMonat(chfStunde, stundenProWoche, kanton) {
  return chfStunde * stundenProWoche * (WOCHEN_PRO_MONAT[kanton] ?? 52 / 12);
}

export const LOHNCHECK_DATA_VERSION = '2026';

// ─── Jahres-Riegel ───────────────────────────────────────────────────────────
// Die Beträge oben sind für ihr `jahr` amtlich belegt, und vier der fünf Kantone passen
// jährlich an (GE/NE/BS `indexiert: true`; TI 2027–2029 mit gesetzlich festen Spannen, die sich jedes
// Jahr ändern). Ab dem 01.01. des Folgejahres rechnet die App
// darum nicht still mit den alten Sätzen weiter — weder «ok» noch «unter dem Mindestlohn» —,
// sondern sagt, dass die Werte für das laufende Jahr nicht belegt sind (Status
// 'jahrNichtBelegt'). Gleiches Muster wie `jahrVorbei` in config/kantonsModell.js (IPV).
// Neue Werte erst nach Prüfung am Volltext der Kantonsquelle eintragen, nie geschätzt.
// (Deploy-Tor 19.10.2026: einziger offener Punkt mit fester Frist.)
// Bewusst `!==` statt `>`: Werden die Sätze des Folgejahres schon im Dezember eingetragen,
// gelten sie nicht rückwirkend für Dezemberlöhne — ein höherer neuer Satz ergäbe sonst einen
// Fehlalarm gegen korrekt bezahlte Löhne (Befund swiss-precision-pruefer, 19.10.2026).
export function mindestlohnJahrNichtBelegt(jahr, heute = new Date()) {
  return heute.getFullYear() !== jahr;
}

function nichtBelegt(kanton, ml, heute) {
  return { status: 'jahrNichtBelegt', kanton, jahr: ml.jahr, laufendesJahr: heute.getFullYear() };
}

// ─── Der Mindestlohn-Befund kennt die Ausnahmen NICHT ────────────────────────
// Predeploy-Runde 8, zweite Batterie (swiss-precision, an den Volltexten belegt).
// Stebler-Studios-Entscheid 2026-07-15: Befund bleibt (er ordnet ein), BRIEF wird
// zurückgehalten (er beschuldigt) — bis die Ausnahmen erfasst sind.
//
// Was die App nicht weiss, und wen es trifft:
//  · **Lehre / Praktikum / unter 18** — in ALLEN drei Kantonen ausgenommen:
//    GE LIRT Art. 39J · TI LSM Art. 3 · JU RSJU 822.41 Art. 3 al. 2 („ne s'applique pas
//    … aux personnes en formation (apprentis, stagiaires)").
//    Eine Lernende in GE mit CHF 800/Monat ergibt 4.62/Std. → „unter Mindestlohn".
//  · **GAV mit beziffertem Mindestlohn** — in TI (Art. 3 cpv. 1 lit. i) und JU (Art. 3
//    al. 3) ist das Gesetz dann GAR NICHT anwendbar. Das trifft genau Gastro, Reinigung,
//    Bau — die Tieflohn-Branchen, für die das Feature gebaut wurde.
//    (GE ist anders: Art. 39L lässt den kantonalen Boden über den GAV siegen — dort ok.)
//  · **GE hat DREI Sätze, nicht einen:** 24.59 allgemein · **18.07** Landwirtschaft/
//    Floriculture (Art. 39K al. 2) · Ferienjobs Studierender (Art. 39K al. 3, NEU in Kraft
//    08.04.2026 nach der Volksabstimmung vom 08.03.2026). Der Code kennt nur den höchsten.
//    Bei TI wurde bewusst der UNTERE Wert genommen (2026: 20.00, 2027: 20.50) — bei GE steht der obere.
//    ⚠️ Fürs Wieder-Einschalten am Volltext klären: Die Ferienjob-Regel wird uneinheitlich
//    referiert — teils als 75 % des Satzes (~18.44, max. 60 Tage/Jahr), teils als GANZE
//    Ausnahme. Beides spricht fürs Ruhen; der Nutzertext sagt nur generisch „Ferienjobs".
//  · **Ferien-/Feiertagszuschläge:** alle fünf definieren den Boden ohne Ferienzuschlag:
//    GE Art. 39K al. 5 · TI Decreto 11.12.2025 (2026) bzw. 7.10.2026, Anhang (ab 2027, ausdrücklich
//    auch ohne Feiertagsentschädigung 3.60 %) · JU · NE LEmpl Art. 32d Abs. 3 (RSN 813.10,
//    État au 1.1.2026: Ferien- UND Feiertagsentschädigung «non comprises») · BS MiLoG § 3
//    Abs. 1 (SG 812.200, Stand 1.7.2022: «Zusätzlich ist der gesetzliche Ferienzuschlag
//    geschuldet» — nur Ferien; Feiertage in BS nicht belegt, das Amt verlangt nur den
//    1. August). Bei Stundenlohn enthält das Monatseinkommen
//    diese ~14 % → der abgeleitete Stundenlohn ist zu hoch → verpasste Unterschreitungen.
//    Sichere Richtung (kein Fehlalarm), darum kein Blocker.
//
// Solange das gilt, darf aus dem Befund KEIN Brief an einen Arbeitgeber entstehen:
// er würde Leute beschuldigen, die korrekt zahlen. Der Befund selbst formuliert darum
// vorsichtig und nennt die Ausnahmen (`lohnCheck.ausnahmen`).
//
// Nachtrag Kapitel 5 (10.11.2026), am Volltext gelesen: Die Ausnahmen sind NICHT in allen fünf Kantonen gleich.
//  · BS MiLoG § 2 Abs. 2 (SG 812.200, Stand 1.7.2022): Praktika bis 6 (bzw. 12) Monate, unter 18 NUR Schülerinnen und
//    Schüler im Ferienjob, Lernende, Familienmitglieder, Au-pairs, Abruf bis 70 Std./Jahr, Integrationsprogramme,
//    allgemeinverbindlicher GAV/NAV mit Mindestlöhnen, Arbeit überwiegend im Ausland.
//  · NE LEmpl (RSN 813.10, État au 1.1.2026): Art. 32cbis nimmt nur Kleinstlöhne ohne AHV-Pflicht aus; Art. 32c lässt
//    den Staatsrat Ausnahmen «dans un contexte de formation ou d'intégration professionnelle» festlegen — dieser
//    Erlass ist NICHT gelesen (in RSN 813.100–813.110 nicht gefunden).
//    ⟨Nachtrag 29.11.2026⟩ Auch NE hat einen tieferen Satz: Landwirtschaft, Wein- und Gartenbau «conformément aux
//    art. 4 et 5 du RSalMin» 18.30 Fr./Std. ab 1.1.2027 (ne.ch, Informations brèves du Conseil d'État du
//    25.11.2026). Der Code kennt wie bei GE nur den allgemeinen Satz; `lohnCheck.ausnahmen` nennt «tiefere Sätze,
//    etwa in der Landwirtschaft». Das RSalMin selbst ist nicht gelesen.
// Darum sagt `lohnCheck.ausnahmen` seither nur noch: jeder Kanton legt die Ausnahmen selbst fest, mit Beispielen.
//
// Zum Wieder-Einschalten nötig: Sektor + Status erfassen (Lehre/Praktikum/unter 18/GAV/
// Landwirtschaft/Ferienjob), GE-Sätze differenzieren, je Satz ein amtlicher Beleg.
// Dann hier auf `true` — der Brief-Code selbst ist gebaut, geprüft und getestet.
export const WAGECLAIM_BEREIT = false;

// Kapitel 3 F1 (09.11.2026): Der kantonale Mindestlohn gilt am ARBEITSORT, nicht am Wohnort (bs.ch:
// «gewöhnlicher Arbeitsort im Kanton»; ge.ch, ne.ch gleich). Erfasst ist er im Feld finanzen.workCanton;
// leer = Annahme Wohnkanton, und die Ansicht sagt das.
export function arbeitsKanton(allData) {
  const w = allData?.finanzen?.workCanton;
  return { kanton: w || allData?.basis?.canton || null, angenommen: !w };
}

export function kantonHatMindestlohn(kanton) {
  return KANTONE_MIT_MINDESTLOHN.includes(kanton);
}

export function getMindestlohn(kanton, heute = new Date()) {
  return mindestlohnFuer(kanton, heute);
}

// ⚠️ NICHT für den Mindestlohn-Befund verwenden — nimmt blind eine Vollzeit-Anstellung an
// (182 Std./Monat). Bei Teilzeit ergibt das einen Fehlalarm: CHF 3000 bei 50% sind in
// Wirklichkeit CHF 32.97/Std., nicht CHF 16.48/Std. Für alles, was Nutzerinnen gezeigt oder
// in einen Brief geschrieben wird, gilt `pruefeStundenlohn(lohn, wochenstunden, kanton)` —
// sie meldet fehlende Stunden ehrlich als 'unvollstaendig', statt zu raten.
// Bleibt nur als reine Referenz-Rechnung (Vollzeit-Monatslohn vs. Vollzeit-Mindestlohn).
export function pruefeLohn(monatslohnChf, kanton) {
  const heute = new Date();
  const ml = mindestlohnFuer(kanton, heute);
  if (!ml) return { status: 'keinGesetz', kanton };
  if (mindestlohnJahrNichtBelegt(ml.jahr, heute)) return nichtBelegt(kanton, ml, heute);

  const stundenChf = monatslohnChf / mindestlohnMonat(1, VOLLZEIT_STUNDEN_WOCHE, kanton);
  const mindestMonat = mindestlohnMonat(ml.chfStunde, VOLLZEIT_STUNDEN_WOCHE, kanton);

  // Auf Rappen verglichen: sonst entscheidet ein Gleitkomma-Rest am genauen Minimum.
  if (Math.round(monatslohnChf * 100) < Math.round(mindestMonat * 100)) {
    return {
      status: 'unterMindestlohn',
      kanton,
      lohnStunde: Math.round(stundenChf * 100) / 100,
      mindestStunde: ml.chfStunde,
      mindestMonat: Math.round(mindestMonat),
      differenzMonat: Math.round(mindestMonat - monatslohnChf),
      jahr: ml.jahr,
    };
  }

  return {
    status: 'ok',
    kanton,
    lohnStunde: Math.round(stundenChf * 100) / 100,
    mindestStunde: ml.chfStunde,
    jahr: ml.jahr,
  };
}

export function alleMindestlohnKantone(heute = new Date()) {
  return KANTONE_MIT_MINDESTLOHN.map((k) => {
    const v = mindestlohnFuer(k, heute);
    return { kanton: k, ...v, monatBrutto: Math.round(mindestlohnMonat(v.chfStunde, VOLLZEIT_STUNDEN_WOCHE, k)) };
  });
}

// Wochenstunden → Monats-/Jahresstunden (52 Wochen / 12 Monate)
export function stundenAufMonat(stundenProWoche) {
  const w = Number(stundenProWoche) || 0;
  return Math.round((w * 52 / 12) * 10) / 10;
}

// Plausibilitätsgrenze für das freie Feld «Arbeitsstunden pro Woche». KEIN Gesetzeswert:
// sie fängt den häufigen Eintrag eines Pensums in Prozent («80» für 80 %) ab. Mit 80 Std.
// gerechnet halbiert sich der Stundenlohn — ein korrekt bezahlter Lohn erschiene «unter
// Mindestlohn», samt Brief an den Arbeitgeber. Darüber rechnet niemand mit den Stunden;
// die Oberfläche fragt nach. (Beispieldaten trugen seit 15.06.2026 genau diese «80».)
export const WOCHENSTUNDEN_OBERGRENZE = 60;

// Untergrenze nur für die Hochrechnung eines MONATSlohns auf Vollzeit. KEIN Gesetzeswert: sie fängt
// ein Pensum als Bruchteil («0.8» für 80 %, «1» für 100 %). Mit 0.8 Std. gerechnet würden aus
// CHF 6000 rund CHF 300'000 auf Vollzeit. Nicht in `wochenstundenUnplausibel`: im Stundenlohn-Rechner
// ist eine Stunde pro Woche echt möglich (Arbeit auf Abruf), dort wird nichts hochgerechnet.
export const WOCHENSTUNDEN_UNTERGRENZE_MONATSLOHN = 2;

export function wochenstundenZuTiefFuerMonatslohn(stundenProWoche) {
  const h = Number(String(stundenProWoche ?? '').replace(',', '.')) || 0;
  return h > 0 && h < WOCHENSTUNDEN_UNTERGRENZE_MONATSLOHN;
}

export function wochenstundenUnplausibel(stundenProWoche) {
  return (Number(String(stundenProWoche ?? '').replace(',', '.')) || 0) > WOCHENSTUNDEN_OBERGRENZE;
}

export function stundenAufJahr(stundenProWoche) {
  const w = Number(stundenProWoche) || 0;
  return Math.round(w * 52);
}

// Stundenlohn aus Monatslohn + tatsächlichen Wochenstunden (genauer als die 182h-Annahme).
// Prüft gegen den kantonalen Mindestlohn, falls vorhanden.
//
// WAHRHEITS-DISZIPLIN — die Einkommensart entscheidet, WAS behauptet werden darf:
// Die Mindestlöhne oben sind BRUTTO-Stundenlöhne. Der Feld-Hinweis zu `monthlyIncome` rät
// ausdrücklich zu Netto („Netto ist was auf Ihrem Konto ankommt"). Ein Netto-Lohn gegen den
// Brutto-Boden gerechnet erklärt korrekt bezahlte Leute für unterbezahlt: GE, CHF 4'000
// netto auf 42 Std. → 21.98/Std. < 24.59 → Warnung + Brief; brutto wären das ~4'550 =
// 25.00/Std., also legal. Dieser Befund geht per Einschreiben an einen Arbeitgeber.
//
// ABER: Die Basis ist nur für EINE Richtung nötig. Brutto ist IMMER ≥ netto (netto =
// brutto − Abzüge). Also gilt für jede Basis: der echte Bruttolohn ist ≥ dem erfassten Wert.
//   · Erfasster Stundenlohn ≥ Boden  → 'ok' ist BEWEISBAR, egal welche Basis.
//     Wer netto schon darüber liegt, liegt brutto erst recht darüber.
//   · Erfasster Stundenlohn < Boden  → nur mit ausdrücklichem 'brutto' belegt.
//     Bei netto/unbekannt kann der echte Bruttolohn darüber liegen → 'basisUnklar'.
//
// ⚠️ Predeploy-Runde 8, ZWEITE Batterie (Rechts-Prüfer, gegen den Fix selbst): Der erste
// Fix prüfte die Basis VOR der Rechnung und gab bei netto immer 'basisUnklar' zurück.
// Damit war GE/CHF 8'000 netto (= 43.96/Std., klar über dem Boden) „unklar" und der
// Verdachts-Brief wurde angeboten — derselbe Fehler wie vorher bei 'ok', nur umgezogen.
// Ein halber Fix ist ein Fehler.
//
// Richtige Fehlerrichtung bleibt: wer den Parameter vergisst, bekommt im Zweifelsfall
// Schweigen statt einer Falschanschuldigung.
// Vorbild im Haus: `AlvRechner` (braucht brutto), `SozialhilfeRechner` (braucht netto) —
// beide prüfen `finanzen.incomeType` und befüllen bei falscher Basis nicht vor.
// ─── Der 13. Monatslohn zählt an den Mindestlohn (JAHRES-Boden) ───────────────
// Amtlich belegt 2026-07-18 für ALLE fünf Mindestlohn-Kantone: der kantonale Mindestlohn
// ist ein Jahres-Boden. Wird ein 13. bezahlt, darf der Basis-Monats-/Stundenlohn um den
// Faktor 12/13 tiefer liegen, solange der Jahres-Total den Boden erreicht.
//   · GE — „peut être versé en 13 mensualités", reduzierter Satz 22.70 (2026), amtlich ge.ch.
//     24.59 × 12/13 = 22.70. LIRT.
//   · NE — reduzierter Basis-Satz 19.71 (2026). 21.35 × 12/13 = 19.71.
//   · JU — kein publizierter Satz; der 13.-Anteil wird an den Boden 21.40 angerechnet
//     (jura.ch: „la part du 13e est prise en compte"). Gleiche Mathematik.
//   · BS — bs.ch FAQ: zählt NUR, wenn der 13. anteilig-monatlich ausbezahlt wird
//     („damit er in der Kontrollperiode berücksichtigt werden kann"). Ein Jahresend-13.
//     zählt in BS NICHT → darum ist ein hartes 'ok' hier unehrlich, siehe 'konformMit13'.
//   · TI — FAQ USML 12.10.2026, Frage 6: «Se lo stipendio è pagato per 13 mensilità utilizzare la formula del
//     salario annuo» (Jahreslohn / 52 / Wochenstd.), also ohne 4.33. ⟨Hier stand bis 27.12.2026 «× 4.33 × 12/13».⟩
// Konsequenz: den 13. NICHT anzurechnen erzeugt Falsch-Alarm (korrekt bezahlte 13.-Bezüger
// als „unter Mindestlohn"). Der reduzierte Boden = voller Satz × 12/13, auf Rappen gerundet
// (deckt sich mit den publizierten GE/NE-Sätzen). Beleg + Quellen: Referenz-Memory
// `reference_mindestlohn_13_monatslohn_kantone`.
export function reduzierterBoden13(chfStunde) {
  return Math.round(chfStunde * 12 / 13 * 100) / 100;
}

function hatDreizehnten(v) {
  return v === true || v === 'yes' || v === 'ja';
}

// Wurde die 13.-Frage überhaupt beantwortet? Ein leeres/unbekanntes Feld ist NICHT
// dasselbe wie „kein 13." — genau diese Vermengung erzeugt im 12/13-Spalt einen
// Falsch-Alarm gegen einen korrekt bezahlten 13.-Bezüger, der das Feld nur nicht gesetzt hat.
function dreizehnterAngegeben(v) {
  return v === true || v === false || v === 'yes' || v === 'ja' || v === 'no' || v === 'nein';
}

// `ausStundenlohn`: der Monatsbetrag wurde vom Stundenlohn-Rechner selbst mit `stundenAufMonat` gebildet und
// geht mit demselben Teiler zurück. Mit 4.33 läse sich im Tessin ein Stundenlohn von 20.49 als 20.51.
// Auch die gerundeten Monatsstunden heben sich so auf; mit ungerundeten verschöbe sich der eingegebene Betrag.
export function pruefeStundenlohn(monatslohnChf, stundenProWoche, kanton, einkommensart, dreizehnter, { ausStundenlohn = false } = {}) {
  const lohn = Number(monatslohnChf) || 0;
  // Vor jeder Rechnung: ein Pensum in Prozent im Stundenfeld ergäbe einen Falsch-Alarm.
  if (wochenstundenUnplausibel(stundenProWoche)) return { status: 'stundenUnplausibel' };
  const stundenGerundet = stundenAufMonat(stundenProWoche);
  if (lohn <= 0 || stundenGerundet <= 0) return { status: 'unvollstaendig' };

  // Gerechnet wird mit ungerundeten Monatsstunden, gerundet nur die Anzeige: mit 34.7 statt 34.67 (8 Std./Woche)
  // gäbe es genau am Minimum einen Falsch-Alarm. Ausnahme `ausStundenlohn`, siehe oben.
  // Zwei Teiler nur im Tessin (siehe WOCHEN_PRO_MONAT): der volle Boden gilt am Monatslohn, der um 12/13
  // reduzierte an der Jahresformel. In allen anderen Kantonen sind beide gleich.
  const woche = Number(stundenProWoche);
  const stundenVoll = ausStundenlohn ? stundenGerundet : mindestlohnMonat(1, woche, kanton);
  const stundenJahresformel = ausStundenlohn ? stundenGerundet : woche * 52 / 12;
  const jeStunde = (stunden) => Math.round((lohn / stunden) * 100) / 100;
  const lohnStunde13 = jeStunde(stundenJahresformel);
  const hat13 = hatDreizehnten(dreizehnter);
  const lohnStunde = jeStunde(stundenVoll);
  const stundenMonat = Math.round(stundenVoll * 10) / 10;
  const heute = new Date();
  const ml = mindestlohnFuer(kanton, heute);
  const base = { lohnStunde, stundenMonat, kanton };
  if (!ml) return { ...base, status: 'keinGesetz' };
  // Jahres-Riegel vor jedem Urteil: ohne belegten Satz für das laufende Jahr kein Vergleich.
  // Kein `mindestStunde` im Ergebnis, damit keine Ansicht den alten Betrag doch noch zeigt.
  if (mindestlohnJahrNichtBelegt(ml.jahr, heute)) return { ...base, ...nichtBelegt(kanton, ml, heute) };

  // Über dem VOLLEN Boden ist die Unterschreitung arithmetisch ausgeschlossen — ohne
  // Basis- und ohne 13.-Frage.
  if (lohnStunde >= ml.chfStunde) {
    // `obergrenze` nur, wo der Satz nach Branche gestuft ist (TI) — für den Satz «je nach Branche bis …».
    return { ...base, status: 'ok', mindestStunde: ml.chfStunde, jahr: ml.jahr, ...(ml.obergrenze ? { obergrenze: ml.obergrenze } : {}) };
  }

  // Mit 13.: zwischen reduziertem (×12/13) und vollem Boden ist der Lohn qualifiziert
  // konform — SOFERN der 13. an den Mindestlohn angerechnet wird (in BS nur bei anteilig
  // monatlicher Auszahlung). Kein hartes 'ok' (das würde einen BS-Jahresend-13. maskieren),
  // kein Falsch-Alarm. Wie 'ok' unabhängig von der Basis beweisbar: liegt schon der erfasste
  // (evtl. Netto-)Lohn ≥ reduziertem Boden, liegt der echte Bruttolohn erst recht darüber.
  const reduziert = reduzierterBoden13(ml.chfStunde);
  const base13 = { ...base, lohnStunde: lohnStunde13, stundenMonat: stundenGerundet };
  if (hat13 && lohnStunde13 >= reduziert) {
    return {
      ...base13,
      status: 'konformMit13',
      mindestStunde: ml.chfStunde,
      reduzierterBoden: reduziert,
      jahr: ml.jahr,
    };
  }

  // Darunter: nur ein ausdrückliches 'brutto' belegt die Unterschreitung. Der maßgebliche
  // Boden ist mit 13. der reduzierte (der Basislohn muss nur diesen erreichen).
  if (einkommensart !== 'brutto') {
    return { ...(hat13 ? base13 : base), status: 'basisUnklar', einkommensart: einkommensart || null };
  }

  // Im 12/13-Spalt [reduzierter Boden … voller Boden) hängt das Urteil AN der 13.-Frage:
  // mit 13. konform, ohne 13. Unterschreitung. Ist die Frage unbeantwortet, wäre beides
  // eine Behauptung — also NICHT anklagen, sondern (wie 'basisUnklar') zur Angabe einladen.
  // Unter dem reduzierten Boden ist es ohnehin eine Unterschreitung (13. ändert nichts).
  if (!dreizehnterAngegeben(dreizehnter) && lohnStunde13 >= reduziert) {
    return {
      ...base,
      status: 'dreizehnterUnklar',
      mindestStunde: ml.chfStunde,
      reduzierterBoden: reduziert,
      jahr: ml.jahr,
    };
  }

  const mindestMonat = hat13 ? reduziert * stundenJahresformel : ml.chfStunde * stundenVoll;
  return {
    ...(hat13 ? base13 : base),
    status: 'unterMindestlohn',
    mindestStunde: ml.chfStunde,
    ...(hat13 ? { reduzierterBoden: reduziert } : {}),
    mindestMonat: Math.round(mindestMonat),
    differenzMonat: Math.round(mindestMonat - lohn),
    jahr: ml.jahr,
  };
}
