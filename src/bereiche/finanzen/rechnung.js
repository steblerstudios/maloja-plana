// Lebensbereich Finanzen · die Rechnungen (Bauplan Lebensbereich, Entwurf Stebler Studios 20.11.2026).
// Nur Zahlen, keine Bilder. Jede Funktion ruft eine bestehende Rechnung auf — hier wird nichts neu gerechnet.
//   lohnMuenzen    Frage «Wo steht mein Lohn?»       → lohnLage (components/LohnEinordnung.jsx), Spiegel von Ausbildung
//   steuerFranken  Frage «Wie viel Steuer?»          → steuernFuerProfil (data/kantonaleSteuerdaten.js)
//   notgroschen    Frage «Wie lange reicht er?»      → reserveTankState (data/reserveTank.js)
//   steuerfrist    Spiegel Behörden (Kalenderblatt)  → behoerden.taxFilingDeadline, wie InstrumentePanel
import { lohnSpiegel, LOHN_REFERENZ, SCALE_MIN, SCALE_MAX } from '../../data/lohnEinordnung.js';
// Der Lohn hat sein Zuhause in Ausbildung & Arbeit. Finanzen spiegelt ihn aus DERSELBEN Rechnung (Regel 01.11.2026):
// lohnLage nimmt den Arbeitskanton und sperrt bei Rente, Geschäftsgewinn, Lehre und (nur bei Netto) möglicher Quellensteuer.
// Bis 06.12.2026 rief lohnMuenzen lohnBandState selbst auf, mit dem Wohnkanton und ohne Sperre (Kapitel-Matrix S7-PR).
import { lohnLage } from '../../components/LohnEinordnung.jsx';
import { steuernFuerProfil, steuerEingabenAusDaten } from '../../data/kantonaleSteuerdaten.js';
import { reserveTankState } from '../../data/reserveTank.js';
import { monthlyExpenses } from '../../data/haushaltskosten.js';
import { steuerfristVorbei } from '../../utils/steuerfrist.js';
import { heuteIso } from '../../utils/fristen.js';

// Die vier Zonen des Lohn-Barometers (LohnEinordnung): unteres Zehntel · unterer · oberer Bereich · oberes Zehntel.
export const LOHN_GRENZEN = [SCALE_MIN, LOHN_REFERENZ.p10, LOHN_REFERENZ.median, LOHN_REFERENZ.p90, SCALE_MAX];

export function lohnMuenzen(data) {
  const f = data?.finanzen || {};
  const netto = Number(f.monthlyIncome) || 0;
  if (!(netto > 0)) return { show: false };
  const { state: st, vergleichbar, sperre, bvgAlter, rentenalter, beitragsfrei } = lohnLage(data);
  const spiegel = lohnSpiegel(st, data, { alter: bvgAlter, rentenalter, beitragsfrei });
  const v = vergleichbar ? st.incomeVergleich : 0;
  // Je Zone, wie weit sie gefüllt ist (0–1). Ohne vergleichbaren Lohn (oder mit Sperre) bleibt alles leer: dann nur die Zahl.
  const fuell = [0, 1, 2, 3].map((i) => (v > 0 ? Math.max(0, Math.min(1, (v - LOHN_GRENZEN[i]) / (LOHN_GRENZEN[i + 1] - LOHN_GRENZEN[i]))) : 0));
  return { show: true, netto, brutto: spiegel ? spiegel.brutto : null, fuell, vergleichbar: v > 0, sperre, median: LOHN_REFERENZ.median };
}

export function steuerFranken(data) {
  const f = data?.finanzen || {};
  if (!((Number(f.monthlyIncome) || 0) > 0)) return null;
  try {
    const st = steuernFuerProfil(steuerEingabenAusDaten(data));
    // Mögliche Quellensteuer sperrt die Rechnung (wie die Kachel): dann kein Betrag, nur der Fall (Bild je Fall, 21.11.2026).
    if (String(st?.grund || '').startsWith('quellensteuer')) return { quelle: true };
    if (!st?.bund || !st.kanton?.kantonal) return null;
    const total = st.kanton.kantonal.total;
    const bund = Math.round(st.bund.steuer);
    // Gemessen am erfassten Monatslohn × 12 (ohne 13., wie der Monatsring; netto oder brutto, wie erfasst), für die Münzen: eine Münze = 1 %.
    const jahr = (Number(f.monthlyIncome) || 0) * 12;
    return { total, bund, monat: Math.round(total / 12), bundAnteil: total > 0 ? bund / total : 0,
      anteilEinkommen: jahr > 0 ? total / jahr : 0, bundAnteilEinkommen: jahr > 0 ? bund / jahr : 0 };
  } catch { return null; }
}

// Vermögen in Münzen (V3, Stebler Studios 20.11.2026 abends): dieselbe Einheit wie die Steuer-Münzen — eine Münze = 1 %
// des erfassten Monatslohns × 12. Das Vermögen selbst rechnet finanzWerte (Konto + Wertschriften + übriges, ohne 3a).
export function vermoegenMuenzen(vermoegen, data) {
  const jahr = (Number(data?.finanzen?.monthlyIncome) || 0) * 12;
  const v = Number(vermoegen) || 0;
  if (!(jahr > 0) || !(v > 0)) return null;
  return { muenzen: Math.round((v / jahr) * 100), anteil: v / jahr };
}

export function notgroschen(data) {
  return reserveTankState({ savings: Number(data?.finanzen?.savingsAccount) || 0, monthlyExpenses: monthlyExpenses(data) });
}

export function steuerfrist(data, heute = heuteIso()) {
  const frist = data?.behoerden?.taxFilingDeadline;
  if (!frist) return null;
  return frist >= heute || steuerfristVorbei(data.behoerden, heute) ? { iso: frist, vorbei: frist < heute } : null;
}
