// «Was steht mir im Stundenlohn zu?» — Rechnung für Arbeit im Stundenlohn (Wunsch Stebler
// Studios, 25.09.2026; gebaut 28.09.2026).
//
// Was die Rechnung kann: aus dem Stundenlohn und den eigenen Angaben den Grundlohn und die
// Zuschläge getrennt zeigen, den Grundlohn gegen den kantonalen Mindestlohn halten und sagen,
// was noch offen ist. Was sie nicht kann: den Vertrag lesen. Jede Frage, die nur der Vertrag
// beantwortet, bleibt als Frage stehen — sie wird nicht mit einer Annahme zugedeckt.
//
// Warum der Grundlohn so wichtig ist: die kantonalen Mindestlöhne gelten OHNE Ferienzuschlag; ohne
// Feiertagszuschlag ist für NE belegt (LEmpl Art. 32d Abs. 3) und für TI ab 2027 (Decreto esecutivo
// 7.10.2026, Anhang: Ferien- UND Feiertagsentschädigung 3.60 % kommen bei Stundenlohn hinzu). GE/JU: an
// der Quelle offen (Fachprüfung 19.10.2026) — die Rechnung zieht den Feiertagszuschlag ohnehin nie ab (sichere Seite). Wer
// «25 Fr. alles inklusive» verdient, hat in Wahrheit einen tieferen Grundlohn — genau den muss
// man vergleichen. Der Feiertagszuschlag wird nie aus dem Betrag herausgerechnet.
//
// Mindestlohn-Befund: kommt aus `pruefeStundenlohn` (eine Wahrheit, kein zweiter Rechenweg).
// Er bleibt ein Befund für die Person selbst; ein Brief an den Arbeitgeber entsteht hier nicht
// (WAGECLAIM_BEREIT = false, Entscheid Stebler Studios 15.07.2026).
//
// Quellen je Aussage: in den Texten (i18n `stundenlohnView`) und unten an den Konstanten.

import { pruefeStundenlohn, stundenAufMonat, wochenstundenUnplausibel } from '../data/lohnCheck.js';
import { BVG_EINTRITTSSCHWELLE_JAHR } from '../data/lohnAbzuege.js';
import { ergebnis, fehlendeAngaben, ERGEBNIS_ART } from '../data/ergebnisArt.js';

// O3 — Schätzung: amtliche Eckwerte (OR, UVV, BVG, kantonaler Mindestlohn), aber mit Annahmen,
// die keine Stelle macht (gleiche Stunden übers Jahr, 13. als Zwölftel des Grundlohns).
// Fehlend ist, ohne was die Rechnung nur halb steht.
export function stundenlohnErgebnis(eingabe) {
  const e = eingabe || {};
  const w = lies(e.wochenstunden);
  return ergebnis(ERGEBNIS_ART.SCHAETZUNG, {
    fehlend: fehlendeAngaben({
      stundenlohn: lies(e.betrag) > 0,
      wochenstunden: w > 0 && !wochenstundenUnplausibel(e.wochenstunden),
      kanton: !!e.kanton,
      ferienform: FERIEN_FORMEN.includes(e.ferienForm) && e.ferienForm !== 'unklar',
    }),
  });
}

// Art des Arbeitsverhältnisses — bestimmt, welche Hinweise und Fragen dazukommen.
export const ARTEN = ['fest', 'abrufEcht', 'abrufUnecht', 'befristet', 'temporaer', 'hausdienst'];

// Wie werden die Ferien bezahlt?
//   inklusive — der genannte Stundenlohn enthält den Ferienzuschlag schon
//   dazu      — der Ferienzuschlag kommt zum genannten Stundenlohn dazu
//   bezahlt   — die Ferien werden bezogen und in dieser Zeit weiterbezahlt (kein Zuschlag)
//   unklar    — nicht bekannt: gerechnet wird mit beiden Lesarten
export const FERIEN_FORMEN = ['inklusive', 'dazu', 'bezahlt', 'unklar'];

export const ANTWORTEN = ['ja', 'nein', 'unklar'];

// OR Art. 329a Abs. 1: mindestens 4 Wochen, bis zum vollendeten 20. Altersjahr 5 Wochen.
export const FERIEN_MIN_WOCHEN = 4;
export const FERIEN_MIN_WOCHEN_BIS_20 = 5;

// Unfallversicherung: gegen Nichtberufsunfälle versichert ab 8 Std./Woche beim selben
// Arbeitgeber (UVV Art. 13 Abs. 1).
export const NBU_MIN_WOCHENSTUNDEN = 8;

// Tessin: der Mindestlohn ist nach Branche gestuft. Unterer Satz und Obergrenze stehen je Jahr in
// data/lohnCheck.js (2026: 20.00–20.50, Decreto 11.12.2025 · 2027: 20.50–21.00, Decreto 7.10.2026).
// Bis 17.12.2026 stand hier eine feste `TI_MINDESTLOHN_OBERGRENZE = 20.5` ohne Jahr — ab 1.1.2027
// hätte der Text «je nach Branche bis 20.50» gesagt (Befund swiss-precision-pruefer 17.12.2026).

// Liest «25.50», «25,50», «1'200» — alles andere (Text, negativ, leer) ergibt 0.
export const lies = (v) => {
  if (v === null || v === undefined) return 0;
  const x = Number(String(v).replace(/['’\s]/g, '').replace(',', '.'));
  return Number.isFinite(x) && x > 0 ? x : 0;
};
const rappen = (x) => Math.round(x * 100) / 100;

// Ferienzuschlag in Bruchteilen: Ferienwochen geteilt durch die Arbeitswochen.
// 4 Wochen → 4/48 = 8,33 % · 5 → 5/47 = 10,64 % · 6 → 6/46 = 13,04 %.
export function ferienSatz(wochen) {
  const w = Number(wochen) || 0;
  if (w <= 0 || w >= 52) return 0;
  return w / (52 - w);
}

// Ferien, die mindestens zustehen: vertraglich mehr ist möglich, weniger nicht.
export function ferienWochenAnspruch(vertragWochen, unter20) {
  const minimum = unter20 ? FERIEN_MIN_WOCHEN_BIS_20 : FERIEN_MIN_WOCHEN;
  const v = lies(vertragWochen);
  return Math.max(v, minimum);
}

// Eine Lesart: aus dem genannten Betrag den Grundlohn und die Zuschläge.
function lesart(betrag, satzFerien, satzFeiertag, dreizehnter, inklusive, mitZuschlag) {
  const grund = inklusive ? betrag / (1 + satzFerien) : betrag;
  const ferien = mitZuschlag ? grund * satzFerien : 0;
  const feiertag = grund * satzFeiertag;
  const dreizehnterAnteil = dreizehnter === 'ja' ? grund / 12 : 0;
  return {
    grundRoh: grund,
    ferienRoh: ferien,
    grund: rappen(grund),
    ferien: rappen(ferien),
    feiertag: rappen(feiertag),
    dreizehnter: rappen(dreizehnterAnteil),
    total: rappen(grund + ferien + feiertag + dreizehnterAnteil),
  };
}

// Mindestlohn am Grundlohn: in allen fünf Kantonen gilt der Mindestlohn OHNE Ferienzuschlag —
// GE LIRT Art. 39K Abs. 5 · TI Decreto esecutivo 11.12.2025 (2026) bzw. 7.10.2026, Anhang (ab 2027) · JU (data/lohnCheck.js, «Ferien-/
// Feiertagszuschläge») · NE LEmpl Art. 32d Abs. 3 (Ferien- und Feiertagsentschädigung nicht
// eingerechnet) · BS MiLoG § 3 Abs. 1 («Zusätzlich ist der gesetzliche Ferienzuschlag
// geschuldet»). Der Feiertagszuschlag wird hier nie aus dem Betrag herausgerechnet. Ohne Wochenstunden rechnet `pruefeStundenlohn` mit einer Stunde:
// der Stundenvergleich hängt nicht davon ab, nur die Monatsdifferenz — die fällt dann weg.
function mindestlohn(grund, wochenstunden, kanton, dreizehnter) {
  const w = wochenstunden > 0 ? wochenstunden : 1;
  const monat = grund * stundenAufMonat(w);
  const befund = pruefeStundenlohn(monat, w, kanton, 'brutto', dreizehnter === 'unklar' ? undefined : dreizehnter, { ausStundenlohn: true });
  if (!(wochenstunden > 0) && befund.status === 'unterMindestlohn') {
    const { mindestMonat, differenzMonat, ...rest } = befund;
    return rest;
  }
  return befund;
}

export function stundenlohnRechnen(eingabe) {
  const e = eingabe || {};
  const betrag = lies(e.betrag);
  const wochenstunden = lies(e.wochenstunden);
  const stundenUnplausibel = wochenstundenUnplausibel(e.wochenstunden);
  const w = stundenUnplausibel ? 0 : wochenstunden;
  const ferienForm = FERIEN_FORMEN.includes(e.ferienForm) ? e.ferienForm : 'unklar';
  const dreizehnter = ANTWORTEN.includes(e.dreizehnter) ? e.dreizehnter : 'unklar';
  const feiertag = ANTWORTEN.includes(e.feiertag) ? e.feiertag : 'unklar';

  const ferienWochen = ferienWochenAnspruch(e.ferienWochen, !!e.unter20);
  const vertragZuWenig = lies(e.ferienWochen) > 0 && lies(e.ferienWochen) < ferienWochen;
  const satzFerien = ferienSatz(ferienWochen);
  // Feiertagszuschlag nur, wenn vereinbart und beziffert — sonst bleibt es eine Frage.
  const satzFeiertag = feiertag === 'ja' ? Math.min(lies(e.feiertagProzent), 100) / 100 : 0;

  if (betrag <= 0) {
    return { status: 'brauchtBetrag', ferienWochen, satzFerien, vertragZuWenig };
  }

  const mitZuschlag = ferienForm !== 'bezahlt';
  const lesarten = ferienForm === 'unklar'
    ? {
        inklusive: lesart(betrag, satzFerien, satzFeiertag, dreizehnter, true, true),
        dazu: lesart(betrag, satzFerien, satzFeiertag, dreizehnter, false, true),
      }
    : { [ferienForm]: lesart(betrag, satzFerien, satzFeiertag, dreizehnter, ferienForm === 'inklusive', mitZuschlag) };

  const befunde = {};
  for (const [key, l] of Object.entries(lesarten)) {
    befunde[key] = e.kanton ? mindestlohn(l.grund, w, e.kanton, dreizehnter) : { status: 'keinKanton' };
  }

  // Jahreslohn (Schätzung): Grundlohn mit Ferien über 52 Wochen = Grundlohn × Stunden × 52,
  // gleich ob die Ferien als Zuschlag oder als bezahlte Wochen kommen. Dazu Feiertage und 13.
  // Gerechnet wird mit dem UNGERUNDETEN Grundlohn; gerundet wird nur die Anzeige.
  // Bei unbekannter Ferienform entscheiden die Lesarten: liegen sie auf verschiedenen Seiten
  // der BVG-Schwelle, hängt die Pflicht an den Ferien — das wird gesagt, nicht geraten.
  const jahrJe = Object.values(lesarten).map((l) => l.grundRoh * (1 + satzFeiertag) * w * 52 * (dreizehnter === 'ja' ? 13 / 12 : 1));
  const jahrTiefRoh = w > 0 ? Math.min(...jahrJe) : null;
  const jahrHochRoh = w > 0 ? Math.max(...jahrJe) : null;
  const jahreslohn = w > 0 ? Math.round(jahrTiefRoh) : null;
  // BVG Art. 2 Abs. 1: versichert, wer bei einem Arbeitgeber MEHR als die Schwelle verdient (auf Rappen verglichen).
  const ueber = (x) => rappen(x) > BVG_EINTRITTSSCHWELLE_JAHR;
  const bvgRoh = w > 0
    ? (ueber(jahrTiefRoh) === ueber(jahrHochRoh) ? (ueber(jahrTiefRoh) ? 'obligatorisch' : 'darunter') : 'haengtAnFerien')
    : 'unbekannt';
  // BVV 2 Art. 1j Abs. 1 Bst. b: befristet auf höchstens drei Monate → nicht unterstellt (vorbehalten
  // Art. 1k: Verlängerung über drei Monate). Wer nicht sagt, dass es länger dauert, bekommt keine
  // Pflichtaussage, sondern den Hinweis auf die Ausnahme.
  const bvg = e.art === 'befristet' && e.ueber3Monate !== 'ja' && (bvgRoh === 'obligatorisch' || bvgRoh === 'haengtAnFerien')
    ? 'befristetKurz'
    : bvgRoh;

  return {
    status: 'gerechnet',
    ferienForm,
    ferienWochen,
    satzFerien,
    vertragZuWenig,
    lesarten,
    befunde,
    wochenstunden: w,
    stundenUnplausibel,
    // Monat = Jahr / 12 (eine Rechnung, kein zweiter Weg). Die Wochenstunden gelten für eine
    // Arbeitswoche ohne Ferienwochen; Stundentotal × 52 Wochen hätte den Ferienzuschlag doppelt gezählt.
    monat: w > 0 ? Object.fromEntries(Object.keys(lesarten).map((k, i) => [k, Math.round(jahrJe[i] / 12)])) : null,
    jahreslohn,
    jahrTief: jahreslohn,
    jahrHoch: w > 0 ? Math.round(jahrHochRoh) : null,
    bvg,
    bvgSchwelle: BVG_EINTRITTSSCHWELLE_JAHR,
    nbu: w > 0 ? (w >= NBU_MIN_WOCHENSTUNDEN ? 'versichert' : 'nurBeruf') : 'unbekannt',
    fragen: offeneFragen(e, { ferienForm, dreizehnter, feiertag }),
  };
}

// Was nur der Vertrag oder die Abrechnung beantwortet — als ruhige Fragen, nicht als Vorwurf.
export function offeneFragen(e, { ferienForm, dreizehnter, feiertag }) {
  const f = [];
  if (ferienForm === 'unklar') f.push('ferienForm');
  if ((ferienForm === 'inklusive' || ferienForm === 'dazu' || ferienForm === 'unklar') && e.ausgewiesen !== 'ja') f.push('ausgewiesen');
  if (feiertag === 'unklar') f.push('feiertag');
  if (dreizehnter === 'unklar') f.push('dreizehnter');
  if (e.art === 'abrufEcht') f.push('bereitschaft');
  if (e.art === 'temporaer') f.push('gav');
  if (e.art === 'befristet' && e.ueber3Monate !== 'ja') f.push('krankheit');
  return f;
}
