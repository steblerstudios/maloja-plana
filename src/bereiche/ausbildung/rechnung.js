// Lebensbereich Ausbildung & Arbeit · Rechnung (Bauplan Lebensbereich wie Wohnen und Behörden; Stebler Studios 29.11.2026,
// Analyse stebler-studios/analysen/2026-11-29-ausbildung-arbeit-bauplan.md). Nur Zahlen, keine Zeichnung.
// Drei Fragen: A Ist mein Lohn fair? (lohnLage, components/LohnEinordnung.jsx; zieht später hierher) ·
// B Wie fest bin ich angestellt? (treppeLage) · C Wie viel Ferien habe ich noch? (ferienLage). Das Pensum steht als Zeile
// unter A (Entscheid 29.11.2026: «3, Pensum unter A»).
import { dienstLage, ferienLage, pensumLage } from '../../utils/arbeitsverhaeltnis.js';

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
