// ─── Lohn-Einordnung (Barometer) ──────────────────────────────────────────
// Rechnet die Lage des eigenen Lohns gegenüber Median, Durchschnitt und dem
// kantonalen Mindestlohn-Boden. Reine Logik, keine Darstellung.
//
// Spiegelgleich zur Miete gedacht: dort trägt `RegionalBarometer` die Skala,
// hier `components/LohnEinordnung.jsx`. Gleiche Grammatik, andere Domäne.
//
// WAHRHEITS-DISZIPLIN (Maloja = Rechts-/Finanzhilfe):
// Teilzeit wird auf 100% hochgerechnet, damit der Vergleich mit dem Median
// (der ein Vollzeit-Median ist) überhaupt zulässig ist. Sind die Wochenstunden
// NICHT erfasst, ist die Hochrechnung nicht möglich — dann gilt `hoursKnown:false`,
// und die Anzeige darf daraus KEINE Aussage zur Lage ableiten
// (CHF 3000 bei 50% sind CHF 6000 hochgerechnet, nicht CHF 3000).
// Siehe denselben Grundsatz in `lohnCheck.pruefeStundenlohn`.
//
// ⚠️ DREI FUNDE AUS PREDEPLOY-RUNDE 8 sitzen in dieser Datei — Kurzfassung, damit der
// nächste Umbau sie nicht wieder einbaut:
//  1. Der Nenner war 42 (Mindestlohn-Welt) gegen einen 40-Std.-Median (BFS-Norm).
//     Jetzt `LSE_VOLLZEIT_STUNDEN_WOCHE` (40, amtlich belegt in `branchenLohn.js`).
//  2. Hochgerechnet wurde nur NACH UNTEN (`stunden < 42`): wer 45 Std. arbeitete, behielt
//     den Rohlohn — das Barometer sprach eine echte Mindestlohn-Unterschreitung frei,
//     während das Kapitel sie meldete. Jetzt wird bei bekannten Stunden IMMER normalisiert.
//  3. Der Mindestlohn-Befund wurde hier ein ZWEITES Mal gerechnet. Jetzt kommt er aus
//     `pruefeStundenlohn` — eine Wahrheit, kein zweiter Rechenweg.
// Der Kommentar hier behauptete ausserdem „CHF 3000 bei 50% sind CHF 6800" — es sind 6000.

import { LSE_VERTEILUNG, LSE_VOLLZEIT_STUNDEN_WOCHE } from './branchenLohn.js';
// ⚠️ `VOLLZEIT_STUNDEN_WOCHE` (42 = 182 Std./Monat, im Tessin 181.86; Mindestlohn-Welt) wird HIER nur für den einen
// legitimen Zweck genutzt: den TEXT „bei Vollzeit im Monat" in `mindestlohnBoden.monatVollzeit`
// (derselbe Wert wie Kapitel/Brief). Die SKALA/Marke rechnet durchgehend auf der LSE-Norm
// (40 Std.). Wer die 42 für die Marke oder `incomeFTE` verwendet, holt die Zwei-Welten-
// Krankheit zurück — siehe `mindestlohnBoden`.
import { getMindestlohn, pruefeStundenlohn, VOLLZEIT_STUNDEN_WOCHE, mindestlohnMonat, wochenstundenUnplausibel, wochenstundenZuTiefFuerMonatslohn, mindestlohnJahrNichtBelegt } from './lohnCheck.js';
import { nettoZuBruttoRichtwert } from './ahvRechner.js';
import { ergebnis, fehlendeAngaben, ERGEBNIS_ART } from './ergebnisArt.js';
import { quellensteuerMoeglich } from './kantonaleSteuerdaten.js';
import { einkommenIstKeinLohn } from '../utils/monatsrechnung.js';
import { istAngestellt, istLernend } from '../utils/anstellung.js';
import { dreizehnterStatus } from '../utils/dreizehnter.js';

export const LOHN_REFERENZ = {
  median: LSE_VERTEILUNG.median,
  p10: LSE_VERTEILUNG.p10,
  p90: LSE_VERTEILUNG.p90,
  jahr: LSE_VERTEILUNG.jahr,
};

// Feste Skala: unten unter dem tiefsten Mindestlohn-Boden, oben über dem P90.
// Bewusst nicht datenabhängig — der Balken soll zwischen zwei Sitzungen nicht springen.
export const SCALE_MIN = 3000;
export const SCALE_MAX = 13000;

// „Nahe am Median“ — innerhalb ±5%. Darunter/darüber wäre eine Scheingenauigkeit.
const NEAR_TOLERANZ = 0.05;

const num = (v) => {
  const n = parseFloat(String(v ?? '').replace(',', '.'));
  return isFinite(n) ? n : 0;
};

// Kantonaler Mindestlohn als Monatsbetrag — auf der LSE-NORM (40 Std./Woche), weil er als
// Marke auf DIESEM Balken sitzt und der Balken `incomeFTE` zeigt (ebenfalls auf 40 Std.).
//
// ⚠️ Predeploy-Runde 8, ZWEITE Batterie (Qualitäts-Prüfer, gegen den Fix selbst): Hier stand
// `STUNDEN_PRO_MONAT` (182 = 42-Std.-Welt) — also genau die Zwei-Welten-Krankheit, die
// dieselbe Runde in `pruefeStundenlohn` behoben und auf dem Barometer übersehen hat.
// Folge: GE, exakt am Boden bei 42 Std. (CHF 4'475) → Balken bei 4'262, „!"-Marke bei 4'475.
// Der Balken stand LINKS der Marke — sah unterschritten aus —, während `mlBreached` korrekt
// `false` war und der Text schwieg. Füllung und Marke widersprachen einander, systematisch
// um 5 %. Eine Skala, ein Nenner.
//
// ⚠️ ZWEI Monatsbeträge, weil sie ZWEI Zwecken dienen (Predeploy-Runde 8, DRITTE Prüfung,
// Code-Review gegen den Fix selbst):
//   · `monat` = auf der LSE-Norm (40 Std.) → die POSITION der „!"-Marke auf dem Balken, der
//     `incomeFTE` (ebenfalls 40 Std.) zeigt. GE: 4262. Sonst stünde der Balken systematisch
//     5 % neben der Marke (die Zwei-Welten-Krankheit, hier korrekt behoben).
//   · `monatVollzeit` = auf der Mindestlohn-Norm (`VOLLZEIT_STUNDEN_WOCHE`, 42 Std.) → der
//     TEXT „bei Vollzeit rund CHF X im Monat". GE: 4475 — derselbe Wert wie Kapitel und Brief.
// Beide sind offiziell: ge.ch publiziert „4263 CHF pour 40 heures … 4475 CHF pour 42 heures".
// Der Fix der zweiten Batterie nahm für die MARKE die 40 Std. — richtig — liess aber den
// TEXT auf derselben 40-Std.-Zahl (4262) und widersprach damit dem Rest der App (4475).
export function mindestlohnBoden(canton) {
  const ml = getMindestlohn(canton);
  // Jahres-Riegel (lohnCheck.js): ohne belegten Satz fürs laufende Jahr weder Marke noch Betrag.
  if (!ml || mindestlohnJahrNichtBelegt(ml.jahr)) return null;
  return {
    chfStunde: ml.chfStunde,
    monat: Math.round(mindestlohnMonat(ml.chfStunde, LSE_VOLLZEIT_STUNDEN_WOCHE, canton)), // 40 Std. — Marke
    monatVollzeit: Math.round(mindestlohnMonat(ml.chfStunde, VOLLZEIT_STUNDEN_WOCHE, canton)),  // 42 Std. — Text (TI: 4.33 Wochen)
    jahr: ml.jahr,
    // TI: nach Branche gestuft — der Text sagt «tiefster Satz, je nach Branche bis …» (17.12.2026).
    ...(ml.obergrenze ? { obergrenze: ml.obergrenze } : {}),
  };
}

// Der Kanton kennt einen Mindestlohn, aber für das laufende Jahr ist kein Satz belegt →
// { jahr, laufendesJahr } für den Hinweis; sonst null (auch in Kantonen ohne Mindestlohn).
export function mindestlohnNichtBelegt(canton) {
  const heute = new Date();
  const ml = getMindestlohn(canton, heute);
  return ml && mindestlohnJahrNichtBelegt(ml.jahr, heute) ? { jahr: ml.jahr, laufendesJahr: heute.getFullYear() } : null;
}

// Lage des Lohns auf dem Barometer.
// { show, income, incomeFTE, partTime, overFullTime, hoursKnown, hoursPerWeek,
//   rel: 'near'|'above'|'below'|null, pct, delta, median,
//   mindestlohn, mlBreached, befundStatus, scaleMin, scaleMax }
// `alter`/`rentenalter`/`beitragsfrei` aus alterUndRentenalter (utils/nettoAusProfil.js): im Rentenalter ohne ALV/PK,
// vor der Beitragspflicht (Jahrgang: im Jahr bis 17) ohne jeden Abzug.
export function lohnBandState({ income, canton, hoursPerWeek, incomeType, dreizehnter, alter, rentenalter = false, beitragsfrei = false } = {}) {
  const lohn = num(income);
  const stunden = num(hoursPerWeek);
  const median = LOHN_REFERENZ.median;
  const hat13 = dreizehnter === true || dreizehnter === 'yes' || dreizehnter === 'ja';

  if (lohn <= 0) return { show: false };

  // Über der Plausibilitätsgrenze (lohnCheck.js) gelten die Stunden als unbekannt — keine
  // Hochrechnung, kein Urteil; die Anzeige fragt nach (meist ein Pensum in Prozent).
  // Dasselbe unter der Untergrenze: sonst würde aus einem Pensum als Bruchteil ein Vollzeitlohn
  // von mehreren Hunderttausend Franken.
  const stundenZuTief = wochenstundenZuTiefFuerMonatslohn(stunden);
  const stundenUnplausibel = wochenstundenUnplausibel(stunden) || stundenZuTief;
  const hoursKnown = stunden > 0 && !stundenUnplausibel;

  // JEDES Bezugsmass auf diesem Barometer ist BRUTTO: der BFS-Median ist ein
  // „Bruttomedianlohn", der kantonale Mindestlohn ein Brutto-Stundenlohn. Ein Netto-Lohn
  // ist mit keinem davon vergleichbar — und die App rät im Feld-Hinweis zu Netto.
  // Ohne ausdrückliches 'brutto' sagt dieses Instrument darum GAR NICHTS.
  // (Predeploy-Runde 8 fixte zuerst nur den Mindestlohn; die Median-Aussage lief weiter
  // und erklärte einen Netto-Lohn für „unter dem Schweizer Median". Halber Fix = Fehler.)
  // Netto-Fähigkeit (Phase 2): ist der Lohn als Netto erfasst, schätzen wir das Brutto
  // (AHV/ALV + PK nach Alter, `nettoZuBruttoRichtwert`) und rechnen die Skala/Marke darauf —
  // in der Anzeige deutlich als «geschätzt aus Netto» markiert. Ohne Alter fällt die PK weg.
  const geschaetztAusNetto = incomeType === 'netto' && lohn > 0;
  const effektiverLohn = geschaetztAusNetto ? nettoZuBruttoRichtwert(lohn, alter, rentenalter, undefined, beitragsfrei) : lohn;
  const effektiveBasis = geschaetztAusNetto ? 'brutto' : incomeType;
  const basisKnown = effektiveBasis === 'brutto';

  // Mindestlohn-Befund NICHT selbst rechnen — `pruefeStundenlohn` ist die eine Wahrheit.
  const befund = pruefeStundenlohn(effektiverLohn, stunden, canton, effektiveBasis, dreizehnter);
  // WAHRHEITS-DISZIPLIN: die Mindestlohn-„!"-Warnung ist eine Rechts-Aussage (→ ggf. Brief
  // an den Arbeitgeber) und bleibt dem ECHTEN Brutto vorbehalten — NIE ein Alarm auf einem
  // aus Netto GESCHÄTZTEN Brutto. Auch 'konformMit13' färbt nur bei echtem Brutto.
  const mlBreached = !geschaetztAusNetto && befund.status === 'unterMindestlohn';
  const konformMit13 = !geschaetztAusNetto && befund.status === 'konformMit13';
  // Im 12/13-Spalt mit offener 13.-Frage: kein Urteil, sondern Einladung zur Angabe.
  // Ebenfalls dem echten Brutto vorbehalten (auf der Netto-Schätzung schweigt das Instrument).
  const dreizehnterUnklar = !geschaetztAusNetto && befund.status === 'dreizehnterUnklar';

  // Vergleichbar ist der Lohn nur mit BEIDEM: bekannter Basis und bekannten Stunden.
  const comparable = basisKnown && hoursKnown;

  // Hochrechnung auf die LSE-Norm (40 Std./Woche) — nur mit bekannten Stunden.
  // IMMER normalisieren, wenn die Stunden da sind: auch nach unten, wenn jemand mehr
  // als Vollzeit arbeitet. Sonst wird ein 45-Std.-Lohn mit einem 40-Std.-Median verglichen.
  const incomeFTE = hoursKnown
    ? Math.round(effektiverLohn / (stunden / LSE_VOLLZEIT_STUNDEN_WOCHE))
    : effektiverLohn;
  const partTime = hoursKnown && stunden < LSE_VOLLZEIT_STUNDEN_WOCHE;
  const overFullTime = hoursKnown && stunden > LSE_VOLLZEIT_STUNDEN_WOCHE;

  // Der BFS-Median ist ein standardisierter Monatslohn INKL. anteiligem 13. (Jahreslohn/12).
  // Ein Monats-Basislohn wird darum erst mit ×13/12 fair vergleichbar; ohne diesen Schritt
  // liest sich ein 13.-Bezüger rund 8 % zu tief ein. `incomeVergleich` trägt die Median-
  // und Zonen-Aussage; `incomeFTE` bleibt die reine Teilzeit-Hochrechnung (für die FTE-Notiz).
  const incomeVergleich = hat13 ? Math.round(incomeFTE * 13 / 12) : incomeFTE;

  // Ohne bekannte Stunden ist die Lage gegenüber einem VOLLZEIT-Median nicht bestimmbar;
  // ohne bekannte Basis ist sie es gegenüber einem BRUTTO-Median ebenso wenig.
  // Vorher stand hier trotzdem ein `rel` — die Anzeige machte daraus „Ihr Lohn liegt unter
  // dem Schweizer Median", also genau die Vollzeit-Annahme, die `c56272f` abgeschafft hat.
  // Kein Ersatz-Urteil: `rel: null`, die Anzeige lädt zum Nachtragen ein.
  const delta = comparable ? incomeVergleich - median : null;
  const rel = !comparable ? null
    : Math.abs(delta) / median <= NEAR_TOLERANZ ? 'near'
    : (delta > 0 ? 'above' : 'below');
  const pct = comparable ? Math.round(Math.abs(delta) / median * 100) : null;

  return {
    show: true,
    income: effektiverLohn,
    incomeRoh: lohn,
    geschaetzt: geschaetztAusNetto,
    incomeFTE,
    incomeVergleich,
    hat13,
    partTime,
    overFullTime,
    hoursKnown,
    stundenUnplausibel,
    stundenZuTief,
    basisKnown,
    comparable,
    einkommensart: incomeType || null,
    hoursPerWeek: stunden,
    rel,
    pct,
    delta,
    median,
    mindestlohn: mindestlohnBoden(canton),
    mindestlohnNichtBelegt: mindestlohnNichtBelegt(canton),
    mlBreached,
    konformMit13,
    dreizehnterUnklar,
    befundStatus: befund.status,
    scaleMin: SCALE_MIN,
    scaleMax: SCALE_MAX,
  };
}

// O3 — Ergebnis-Art der Lohn-Einordnung: ORIENTIERUNG. Das Instrument ordnet den Lohn in die
// BFS-Lohnverteilung ein (Median, Zehntel) — eine Grössenordnung, keine Rechnung nach Regel für den
// Einzelfall. Der Mindestlohn-Hinweis darin ist schärfer, aber nur ein Teil; für das Instrument als
// Ganzes gilt die vorsichtigere Art. Bei Netto schätzt es das Brutto (nettoZuBruttoRichtwert).
// Fehlend: was das Instrument zum Schweigen bringt (siehe lohnBandState und LohnEinordnung.jsx).
//   einkommen       ohne Lohn nichts einzuordnen
//   einkommensart   ohne Brutto/Netto kein Vergleich (alle Bezugsmasse sind brutto)
//   wochenstunden   ohne Stunden keine Hochrechnung auf Vollzeit
export function lohnEinordnungErgebnis({ income, incomeType, hoursPerWeek }) {
  return ergebnis(ERGEBNIS_ART.ORIENTIERUNG, {
    fehlend: fehlendeAngaben({
      einkommen: num(income) > 0,
      einkommensart: incomeType === 'brutto' || incomeType === 'netto',
      wochenstunden: num(hoursPerWeek) > 0 && !wochenstundenUnplausibel(hoursPerWeek) && !wochenstundenZuTiefFuerMonatslohn(hoursPerWeek),
    }),
  });
}

// Lohn-Kette (Stebler Studios 01.11.2026): von der Angabe bis zum Vergleich mit dem Median, Zeile für Zeile,
// aus denselben Werten wie das Barometer. `null`, wenn sie nichts Haltbares sagen kann: Barometer nicht
// vergleichbar, Rente oder Geschäftsgewinn, oder Netto mit möglicher Quellensteuer (der Richtwert kennt sie nicht).
// Warum ein Lohn-Vergleich nichts Haltbares sagt, oder null. Eine Regel für Kette, Spiegel, Barometer und Branchen.
// Im Rentenalter ohne ausdrücklich «angestellt» ist das Einkommen vermutlich eine Rente.
// Netto mit möglicher Quellensteuer: der Richtwert kennt sie nicht, das geschätzte Brutto läge zu tief.
export function lohnVergleichSperre(data, rentenalter) {
  if (einkommenIstKeinLohn(data) || (rentenalter && !istAngestellt(data?.finanzen))) return 'keinLohn';
  // Der Median zählt Löhne von Lernenden nicht mit (branchenLohn.js).
  if (istLernend(data?.finanzen)) return 'lernend';
  if (data?.finanzen?.incomeType === 'netto' && quellensteuerMoeglich(data)) return 'quellensteuer';
  return null;
}

export function lohnKette(state, data, { alter, rentenalter, beitragsfrei } = {}) {
  if (!state?.comparable || lohnVergleichSperre(data, rentenalter)) return null;
  const zeilen = [];
  if (state.geschaetzt) {
    zeilen.push({ key: 'ketteNetto', betrag: state.incomeRoh });
    zeilen.push({ key: beitragsfrei ? 'ketteBruttoOhneAbzug' : alter == null ? 'ketteBruttoOhnePk' : 'ketteBrutto', betrag: state.income });
  } else {
    zeilen.push({ key: 'ketteBruttoAngabe', betrag: state.income });
  }
  if (state.partTime || state.overFullTime) zeilen.push({ key: 'ketteAuf40', betrag: state.incomeFTE, stunden: state.hoursPerWeek });
  if (state.hat13) zeilen.push({ key: 'ketteMit13', betrag: state.incomeVergleich });
  zeilen.push({ key: 'ketteMedian', betrag: state.median, jahr: LOHN_REFERENZ.jahr });
  // Nur bei leerem Feld: Bei «Nein» ist der Vergleich richtig, es gibt nichts dazuzurechnen.
  return { zeilen, hinweis13: dreizehnterStatus(data?.finanzen?.dreizehnter) === 'offen' };
}

// Spiegel im Kapitel Finanzen: Netto und geschätztes Brutto, ohne Median. Nur bei netto erfasstem Lohn.
export function lohnSpiegel(state, data, { alter, rentenalter, beitragsfrei } = {}) {
  if (!state?.geschaetzt || beitragsfrei || lohnVergleichSperre(data, rentenalter)) return null;
  return { key: alter == null ? 'spiegelOhnePk' : 'spiegel', netto: state.incomeRoh, brutto: state.income };
}
