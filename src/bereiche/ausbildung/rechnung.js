// Lebensbereich Ausbildung & Arbeit · Rechnung (Bauplan Lebensbereich wie Wohnen und Behörden; Stebler Studios 29.11.2026,
// Analyse stebler-studios/analysen/2026-11-29-ausbildung-arbeit-bauplan.md). Nur Zahlen, keine Zeichnung.
// Drei Fragen: A Ist mein Lohn fair? (lohnLage, components/LohnEinordnung.jsx; zieht später hierher) ·
// B Wie fest bin ich angestellt? (treppeLage) · C Wie viel Ferien habe ich noch? (ferienLage). Das Pensum steht als Zeile
// unter A (Entscheid 29.11.2026: «3, Pensum unter A»).
import { dienstLage, ferienLage, pensumLage } from '../../utils/arbeitsverhaeltnis.js';
import { pruefeStundenlohn, stundenAufMonat } from '../../data/lohnCheck.js';

export { dienstLage, ferienLage, pensumLage };

// Treppe: eine Stufe je Dienstjahr, höchstens 10. Nach dem 1. und dem 9. Dienstjahr wechselt die gesetzliche
// Kündigungsfrist (OR Art. 335c Abs. 1: im 1. Dienstjahr 1 Monat, im 2. bis und mit 9. Dienstjahr 2 Monate, danach
// 3 Monate) — dort hat die Treppe einen Absatz.
export const TREPPE_STUFEN = 10;
export const FRISTWECHSEL_NACH = [1, 9];

const isoTag = (d) => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');

// { stufe, jahre, dienstjahr, fristMonate, inProbezeit, naechsterWechsel: { nachJahren, iso, fristMonate } | null } oder
// null (ohne gültiges Datum, Antritt in der Zukunft). Jahre, Dienstjahr und Frist kommen unverändert aus dienstLage.
// Der nächste Wechsel ist der Jahrestag des Antritts nach 1 bzw. 9 vollen Jahren; ein 29. Februar rückt im
// Nicht-Schaltjahr auf den 1. März (Date zählt den Überlauf weiter).
export function treppeLage(employmentStart, heute = new Date()) {
  const d = dienstLage(employmentStart, heute);
  if (!d) return null;
  const nach = FRISTWECHSEL_NACH.find((j) => d.jahre < j) ?? null;
  let naechsterWechsel = null;
  if (nach != null) {
    const [y, m, t] = String(employmentStart).slice(0, 10).split('-').map(Number);
    naechsterWechsel = { nachJahren: nach, iso: isoTag(new Date(y + nach, m - 1, t, 12)), fristMonate: nach === 1 ? 2 : 3 };
  }
  return {
    stufe: Math.min(TREPPE_STUFEN, d.dienstjahr),
    jahre: d.jahre,
    dienstjahr: d.dienstjahr,
    fristMonate: d.kuendigungsfristMonate,
    inProbezeit: d.inProbezeit,
    naechsterWechsel,
  };
}

// ── Feiertage: Datum im Jahr ─────────────────────────────────────────────────────────────────────────────────────────
// Für die Kalenderblätter der Feiertage (Stebler Studios 29.11.2026, «F1 Kalenderblätter»). Feste Tage aus dem Kalender,
// bewegliche aus Ostern (gregorianisch, Gauss/Meeus). Bettagsmontag: Montag nach dem dritten Sonntag im September
// (Eidg. Dank-, Buss- und Bettag). Jeûne genevois: Donnerstag nach dem ersten Sonntag im September. Die Näfelser Fahrt
// hat eine Sonderregel bei der Karwoche, die hier nicht an einer Quelle geprüft ist: kein Datum (null), kein erfundener Tag.
const iso = (y, m, d) => [y, String(m).padStart(2, '0'), String(d).padStart(2, '0')].join('-');
const mitTagen = (y, m, d, n) => { const x = new Date(y, m - 1, d + n, 12); return iso(x.getFullYear(), x.getMonth() + 1, x.getDate()); };
export function osterSonntag(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const monat = Math.floor((h + l - 7 * m + 114) / 31), tag = ((h + l - 7 * m + 114) % 31) + 1;
  return iso(y, monat, tag);
}
// Erster Sonntag im September, dann n Wochen und t Tage weiter.
const septemberSonntag = (y, woche, plus) => { const erster = new Date(y, 8, 1, 12); const so = 1 + ((7 - erster.getDay()) % 7); return mitTagen(y, 9, so, (woche - 1) * 7 + plus); };
const FEST = { neujahr: [1, 1], berchtold: [1, 2], dreikoenig: [1, 6], instauration: [3, 1], josef: [3, 19], tagDerArbeit: [5, 1], tagDerArbeitNachmittag: [5, 1],
  bundesfeier: [8, 1], mariaHimmelfahrt: [8, 15], allerheiligen: [11, 1], mariaEmpfaengnis: [12, 8], weihnacht: [12, 25], stephan: [12, 26], restauration: [12, 31] };
const NACH_OSTERN = { karfreitag: -2, ostermontag: 1, auffahrt: 39, pfingstmontag: 50, fronleichnam: 60 };
export function feiertagDatum(key, y) {
  if (FEST[key]) return iso(y, FEST[key][0], FEST[key][1]);
  if (key in NACH_OSTERN) { const [oy, om, od] = osterSonntag(y).split('-').map(Number); return mitTagen(oy, om, od, NACH_OSTERN[key]); }
  if (key === 'bettagsmontag') return septemberSonntag(y, 3, 1);
  if (key === 'jeuneGenevois') return septemberSonntag(y, 1, 4);
  return null;
}

// ── Stundenlohn unter dem Meterstab ──────────────────────────────────────────────────────────────────────────────────
// (Stebler Studios 29.11.2026, «1 und 2 bauen»: der Mindestlohn gilt je Stunde, der Meterstab zeigt den Monat.)
// Brutto erfasst: dieselbe Rechnung wie das Formular und der Mindestlohn-Befund (pruefeStundenlohn, Monatslohn ÷
// Stunden im Monat). Netto erfasst: aus dem geschätzten Bruttolohn des Lohnvergleichs, ausdrücklich als Schätzung — ohne
// Mindestlohn-Befund (der bleibt echtem Brutto vorbehalten, Predeploy-Runde 8). { chf, geschaetzt } oder null.
export function stundenlohnLage(lohnState, finanzen, kanton) {
  if (!lohnState || !(lohnState.hoursPerWeek > 0)) return null;
  if (finanzen?.incomeType === 'brutto') {
    const r = pruefeStundenlohn(finanzen.monthlyIncome, lohnState.hoursPerWeek, kanton, 'brutto', finanzen.dreizehnter);
    return r && r.lohnStunde > 0 ? { chf: r.lohnStunde, geschaetzt: false } : null;
  }
  const stunden = stundenAufMonat(lohnState.hoursPerWeek);
  if (!(lohnState.income > 0) || !(stunden > 0)) return null;
  return { chf: Math.round((lohnState.income / stunden) * 100) / 100, geschaetzt: true };
}

// ── Über die Stelle versichert (Spiegel nach Versicherungen & Vorsorge) ──────────────────────────────────────────────
// Was die Anstellung mitbringt, aus dem Kapitel Versicherungen: Unfall und Krankentaggeld «über die Anstellung», dazu eine
// erfasste Pensionskasse. Nur Namen, keine Beträge (die bleiben bei Versicherungen). Liste der Schlüssel, leer = nichts.
export function ueberStelleVersichert(v = {}) {
  return [
    v.uvg === 'employer' && 'uvg',
    v.ktg === 'employer' && 'ktg',
    String(v.bvgInsurer || '').trim() && 'bvg',
  ].filter(Boolean);
}
