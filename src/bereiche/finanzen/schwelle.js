// Schwelleneffekt-Simulator · Rechnung (Abschnitt 1: Netto und Steuern)
//
// Frage: «Was bleibt mir, wenn ich mehr verdiene?» Die Funktion rechnet KEINE neuen Regeln. Sie ruft die
// bestehenden Rechner zweimal auf, einmal mit dem heutigen Lohn und einmal mit «+ X brutto pro Monat», und
// zeigt die Differenz je Baustein.
//
// Bauplan und Fachprüfung: maloja plana/_werkbank/SCHWELLENEFFEKT-BAUPLAN-2026-12-06.md (Abschnitt 0, Entscheide
// Stebler Studios 06.12.2026). Daraus gelten hier:
//   - «Keine Zahl» ist nie 0. Fehlt eine Zeile, gibt es keinen Gesamtbetrag (Muster: einordnen() in data/systemblick.js).
//   - Zwei Zeitpunkte: «sofort» (mehr Netto) und «später» (Steuern; IPV und Mietzins folgen in Abschnitt 2/3).
//     Die Steuer auf das höhere Einkommen kommt mit der Veranlagung, nicht mit dem nächsten Lohn.
//   - X = mehr BRUTTO pro Monat, 12-mal. Einmal in netto umgerechnet; dieses eine Netto geht in alle Rechner.
//     Kein 13. auf den Mehrlohn (der Nutzer gibt einen Monatsbetrag an, nicht einen Jahreslohn).
//   - Pensionskasse als Teilzeile der Abzüge: das ist Guthaben der Person, kein Verlust.
//   - Eingetragenes steuerbares Einkommen → Steuer «keine Zahl» (die Veranlagung lässt sich nicht fortschreiben;
//     steuerbaresEinkommenFuerProfil gäbe beim zweiten Aufruf denselben Wert zurück, das Delta wäre still 0).
//   - Lohn als Brutto erfasst → Steuer «keine Zahl», wie im Steuerrechner (grund 'brutto').
//   - Kita-Kosten im Profil → kein Gesamtbetrag: Kita-Tarife hängen in vielen Gemeinden vom Einkommen ab und
//     sind hier nicht gerechnet. Ohne diese Sperre läge die Zahl genau bei Familien zu hoch.
//   - Sozialhilfe ist nicht in Version 1 (Austritt im Code nicht modelliert, IPV würde doppelt zählen).
//     Diese Sperre kommt mit Abschnitt 2, zusammen mit der IPV-Zeile.
//
// Richtwert, keine Lohnabrechnung: Brutto↔Netto über bruttoZuNettoRichtwert / nettoZuBruttoRichtwert (AHV/IV/EO,
// ALV, PK-Anteil nach Alter). Die Steuern über steuernFuerProfil (ESTV-Messreihen, Kantonshauptort, ohne
// Kirchensteuer). Alle Beträge pro Monat, gerundet je Zeile; Summen aus den gerundeten Zeilen.

import { ERGEBNIS_ART } from '../../data/ergebnisArt.js';
import { steuerEingabenAusDaten, steuernFuerProfil, ERWERBSART_OHNE_SCHAETZUNG } from '../../data/kantonaleSteuerdaten.js';
import { bruttoZuNettoRichtwert, nettoZuBruttoRichtwert, pkAnteilRichtwertMonat } from '../../data/lohnAbzuege.js';
import { alterUndRentenalter } from '../../utils/nettoAusProfil.js';

export const ZEITPUNKT = Object.freeze({ SOFORT: 'sofort', SPAETER: 'spaeter' });
export const ZEILEN_ART = Object.freeze({ BETRAG: 'betrag', KEINE_ZAHL: 'keineZahl' });

// Leistungen, die mit dem Einkommen sinken können, aber in dieser Fassung nicht gerechnet sind. Die Ansicht nennt
// sie unter jeder Zahl («Nicht eingerechnet: …»). Kita steht nicht hier: sie sperrt den Gesamtbetrag (siehe oben).
export const NICHT_GERECHNET = Object.freeze([
  'ipv', 'mietzinsbeitraege', 'sozialhilfe', 'alimentenbevorschussung', 'stipendien', 'gemeinde',
]);

const zahl = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

// Wird der Simulator angeboten? Nur für angestellte Erwerbstätige mit eingetragenem Lohn und bekannter Lohnart.
// Rente und Selbständigkeit: andere Rechnung (Bauplan, Testfälle), Grund wird genannt.
export function schwelleAngebot(data = {}, zusatzBruttoMonat = 0) {
  const f = data?.finanzen || {};
  if (data?.basis?.household?.isRetired) return { angeboten: false, grund: 'rente' };
  const ohne = ERWERBSART_OHNE_SCHAETZUNG[f.employmentType];
  if (ohne) return { angeboten: false, grund: ohne };
  if (!(zahl(f.monthlyIncome) > 0)) return { angeboten: false, grund: 'keinLohn' };
  // Leer ist nicht «netto»: ohne Lohnart wüsste die Rechnung nicht, von welchem Brutto sie ausgeht.
  if (f.incomeType !== 'netto' && f.incomeType !== 'brutto') return { angeboten: false, grund: 'lohnartOffen' };
  if (!(zahl(zusatzBruttoMonat) > 0)) return { angeboten: false, grund: 'keinZusatz' };
  return { angeboten: true, grund: null };
}

// Abzüge vom Mehrlohn (AHV/IV/EO, ALV, PK-Anteil), aus dem Richtwert vorher/nachher.
function abzuegeZeile(data, zusatz, heute) {
  const f = data.finanzen;
  const { bvgAlter, rentenalter, beitragsfrei } = alterUndRentenalter(data?.basis, heute);
  const lohn = zahl(f.monthlyIncome);
  const bruttoHeute = f.incomeType === 'brutto'
    ? lohn
    : nettoZuBruttoRichtwert(lohn, bvgAlter, rentenalter, undefined, beitragsfrei);
  const bruttoNeu = bruttoHeute + zusatz;
  const nettoDelta = bruttoZuNettoRichtwert(bruttoNeu, bvgAlter, rentenalter, undefined, beitragsfrei)
    - bruttoZuNettoRichtwert(bruttoHeute, bvgAlter, rentenalter, undefined, beitragsfrei);
  const pkDelta = Math.round(
    pkAnteilRichtwertMonat(bruttoNeu, bvgAlter, rentenalter, undefined, beitragsfrei)
    - pkAnteilRichtwertMonat(bruttoHeute, bvgAlter, rentenalter, undefined, beitragsfrei),
  );
  return {
    zeile: {
      key: 'abzuege', zeitpunkt: ZEITPUNKT.SOFORT, art: ZEILEN_ART.BETRAG,
      delta: -(zusatz - nettoDelta),
      // Teil der Abzüge, der als Guthaben in die Pensionskasse geht (positiv = mehr Guthaben).
      davonPensionskasse: pkDelta,
      // An der BVG-Eintrittsschwelle springt der Abzug; die Ansicht sagt dann, dass es Guthaben ist.
      pkEintritt: pkAnteilRichtwertMonat(bruttoHeute, bvgAlter, rentenalter, undefined, beitragsfrei) === 0 && pkDelta > 0,
    },
    nettoDelta,
  };
}

const keineZahl = (key, zeitpunkt, grund) => ({ key, zeitpunkt, art: ZEILEN_ART.KEINE_ZAHL, delta: null, grund });

// Kantons-, Gemeinde- und Bundessteuer vorher/nachher, als Monatsbetrag (Jahressteuer ÷ 12).
function steuernZeile(data, nettoDelta) {
  const p = steuerEingabenAusDaten(data);
  if (zahl(p.direktSteuerbar) > 0) return keineZahl('steuern', ZEITPUNKT.SPAETER, 'steuerbarDirekt');
  if (p.einkommensart === 'brutto') return keineZahl('steuern', ZEITPUNKT.SPAETER, 'brutto');
  const vorher = steuernFuerProfil(p);
  const nachher = steuernFuerProfil({ ...p, nettolohnJahr: p.nettolohnJahr + nettoDelta * 12 });
  const grund = vorher.grund || nachher.grund || vorher.kanton?.grund || nachher.kanton?.grund;
  if (grund) return keineZahl('steuern', ZEITPUNKT.SPAETER, grund);
  const totalVorher = vorher.kanton?.kantonal?.total;
  const totalNachher = nachher.kanton?.kantonal?.total;
  // 'ausserhalb' (Einkommen nicht in der Messreihe), 'ungeprueft', 'keinKanton': keine Zahl, nie geschätzt.
  if (!Number.isFinite(totalVorher) || !Number.isFinite(totalNachher)) {
    const lage = vorher.kanton?.lage !== 'innerhalb' ? vorher.kanton?.lage : nachher.kanton?.lage;
    return keineZahl('steuern', ZEITPUNKT.SPAETER, lage || 'keineSteuer');
  }
  return {
    key: 'steuern', zeitpunkt: ZEITPUNKT.SPAETER, art: ZEILEN_ART.BETRAG,
    delta: -Math.round((totalNachher - totalVorher) / 12),
    vorherJahr: totalVorher,
    nachherJahr: totalNachher,
    annahmen: vorher.annahmen,
  };
}

/**
 * Was bleibt von «+ zusatzBruttoMonat» brutto pro Monat?
 * @param {object} data Profil, wie die App es speichert
 * @param {{ zusatzBruttoMonat: number, heute?: Date }} optionen
 * @returns {{
 *   angeboten: boolean, grund: string|null, zusatzBruttoMonat: number,
 *   zeilen: Array<{ key, zeitpunkt, art, delta: number|null, grund? }>,
 *   bleibtSofort: number|null, bleibtSpaeter: number|null,
 *   gesperrt: string[], nichtGerechnet: readonly string[], ergebnisArt: string,
 * }}
 *   bleibtSofort  = Mehrlohn + Abzüge (das Netto im nächsten Lohn)
 *   bleibtSpaeter = bleibtSofort + Steuern (sobald die Veranlagung das höhere Einkommen erfasst)
 *   Beide null, sobald eine nötige Zeile «keine Zahl» ist oder `gesperrt` nicht leer ist.
 */
export function schwelleneffekt(data = {}, { zusatzBruttoMonat = 0, heute = new Date() } = {}) {
  const zusatz = Math.round(zahl(zusatzBruttoMonat));
  const angebot = schwelleAngebot(data, zusatz);
  const basis = { zusatzBruttoMonat: zusatz, nichtGerechnet: NICHT_GERECHNET, ergebnisArt: ERGEBNIS_ART.SCHAETZUNG };
  if (!angebot.angeboten) {
    return { ...basis, angeboten: false, grund: angebot.grund, zeilen: [], bleibtSofort: null, bleibtSpaeter: null, gesperrt: [] };
  }

  const { zeile: abzuege, nettoDelta } = abzuegeZeile(data, zusatz, heute);
  const steuern = steuernZeile(data, nettoDelta);
  const zeilen = [abzuege, steuern];

  const gesperrt = [];
  if (zahl(data?.finanzen?.childcare) > 0) gesperrt.push('kita');

  const summe = (zp) => {
    const teil = zeilen.filter((z) => zp.includes(z.zeitpunkt));
    if (gesperrt.length || teil.some((z) => z.art !== ZEILEN_ART.BETRAG)) return null;
    return zusatz + teil.reduce((s, z) => s + z.delta, 0);
  };

  return {
    ...basis,
    angeboten: true,
    grund: null,
    zeilen,
    bleibtSofort: summe([ZEITPUNKT.SOFORT]),
    bleibtSpaeter: summe([ZEITPUNKT.SOFORT, ZEITPUNKT.SPAETER]),
    gesperrt,
  };
}
