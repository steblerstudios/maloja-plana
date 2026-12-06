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
//   - Sozialhilfe ist nicht in Version 1 (Austritt im Code nicht modelliert, IPV würde doppelt zählen, weil der
//     Sozialhilfe-Bedarf die volle Prämie enthält, sozialhilfeKern.js). Kommt Sozialhilfe heute oder mit dem
//     Mehrlohn in Frage, gibt es keinen Gesamtbetrag und keine IPV-Zeile (Abschnitt 2, 06.12.2026).
//   - IPV (Abschnitt 2): calculateIPV vorher/nachher. Die meisten Kantone rechnen mit einer früheren Veranlagung,
//     nicht mit dem heutigen Lohn. Welche, sagt das Kantonsmodul selbst (`vorbehaltKey` + `noteParams.basisjahr`,
//     Texte ipv.vorbehalt* in i18n). Die Zeile reicht diesen Schlüssel weiter; eine eigene Kantonstabelle gibt es
//     hier bewusst nicht (eine Quelle je Regel). Die Zeile steht unter «später».
//
//   - Mietzinsbeiträge (Abschnitt 3): Die App rechnet hier KEINEN Betrag, nur eine Vorprüfung gegen die kantonale
//     Richtgrenze (mietzinsEinschaetzung, data/mietzinsbeitraege.js; massgebend ist beim Kanton ein eigenes
//     Einkommen, nicht der Lohn). Darum hat die Zeile nie eine Zahl: Kann der Mehrlohn den Beitrag betreffen
//     (Grenze überschritten, Beitrag kann sinken, Grenze je Gemeinde/Mietbelastung), steht sie als «keine Zahl» mit
//     Grund da und es gibt keinen Gesamtbetrag «später». Betrifft er ihn sicher nicht (kein Programm, nur Familien
//     ohne Kind, keine WFG-Wohnung, heute schon über der Grenze), entfällt sie.
//
// 13. Monatslohn: Steuer und IPV rechnen den Hauptlohn × 13, wenn es einen 13. gibt. Damit der Mehrlohn trotzdem
// 12-mal zählt, wird er beim Hauptlohn mit 12/13 eingesetzt (profilMitMehrlohn).
//
// Richtwert, keine Lohnabrechnung: Brutto↔Netto über bruttoZuNettoRichtwert / nettoZuBruttoRichtwert (AHV/IV/EO,
// ALV, PK-Anteil nach Alter). Die Steuern über steuernFuerProfil (ESTV-Messreihen, Kantonshauptort, ohne
// Kirchensteuer). Alle Beträge pro Monat, gerundet je Zeile; Summen aus den gerundeten Zeilen.

import { ERGEBNIS_ART } from '../../data/ergebnisArt.js';
import { steuerEingabenAusDaten, steuernFuerProfil, ERWERBSART_OHNE_SCHAETZUNG, quellensteuerMoeglich, KANTONAL_DATA_VERSION } from '../../data/kantonaleSteuerdaten.js';
import { bruttoZuNettoRichtwert, nettoZuBruttoRichtwert, pkAnteilRichtwertMonat } from '../../data/lohnAbzuege.js';
import { alterUndRentenalter } from '../../utils/nettoAusProfil.js';
import { hauptlohnMonate, dreizehnterStatus } from '../../utils/dreizehnter.js';
import { istAngestellt, istLernend } from '../../utils/anstellung.js';
import { rentenMonat } from '../../utils/unterstuetzungseinheit.js';
import { calculateIPV, calculateSozialhilfe } from '../../config/cantonalData.js';
import { mietzinsEinschaetzung } from '../../data/mietzinsbeitraege.js';

export const ZEITPUNKT = Object.freeze({ SOFORT: 'sofort', SPAETER: 'spaeter' });
export const ZEILEN_ART = Object.freeze({ BETRAG: 'betrag', KEINE_ZAHL: 'keineZahl' });

// Leistungen, die mit dem Einkommen sinken können, aber in dieser Fassung nicht gerechnet sind. Die Ansicht nennt
// sie unter jeder Zahl («Nicht eingerechnet: …»). Kita steht nicht hier: sie sperrt den Gesamtbetrag (siehe oben).
export const NICHT_GERECHNET = Object.freeze([
  'mietzinsbeitraege', 'sozialhilfe', 'alimentenbevorschussung', 'stipendien', 'gemeinde',
]);

const zahl = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

// Wird der Simulator angeboten? Nur für angestellte Erwerbstätige mit eingetragenem Lohn und bekannter Lohnart.
// Rente und Selbständigkeit: andere Rechnung (Bauplan, Testfälle), Grund wird genannt.
// Fachprüfung 06.12.2026 abends (swiss-precision, Blocker 3 und sollte 2/3):
//   - IV-Bezug, Renten > 0 oder Referenzalter erreicht → nicht anbieten. Die Steuer rechnet nur den Lohn, IPV und
//     Sozialhilfe rechnen die Rente ein (Steuer zu tief, «später» zu hoch); mehr Lohn kann die IV-Rente kürzen.
//   - Nur angestellt (istAngestellt): eine leere Erwerbsart wäre sonst wie angestellt gerechnet.
//   - Ohne Geburtsdatum kein PK-Anteil im Richtwert → «sofort» bis 9 % zu hoch. Nicht anbieten, Grund nennen.
export function schwelleAngebot(data = {}, zusatzBruttoMonat = 0, heute = new Date()) {
  const f = data?.finanzen || {};
  if (data?.basis?.household?.isRetired) return { angeboten: false, grund: 'rente' };
  const ohne = ERWERBSART_OHNE_SCHAETZUNG[f.employmentType];
  if (ohne) return { angeboten: false, grund: ohne };
  if (f.ivBezug === 'ganz' || f.ivBezug === 'teil' || zahl(f.ivRente) > 0) return { angeboten: false, grund: 'iv' };
  if (rentenMonat(f) > 0) return { angeboten: false, grund: 'rente' };
  if (!istAngestellt(f)) return { angeboten: false, grund: 'erwerbsartOffen' };
  const alter = alterUndRentenalter(data?.basis, heute);
  if (alter.alter == null) return { angeboten: false, grund: 'geburtsdatumFehlt' };
  if (alter.rentenalter) return { angeboten: false, grund: 'rente' };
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
  // Mit 13. Monatslohn rechnet der Richtwert Eintrittsschwelle und Obergrenze der Pensionskasse auf 12 Löhnen
  // (lohnAbzuege.js, Fachprüfung 06.12.2026 sollte 1): die PK-Teilzeile und «kommen in die Pensionskasse» wären
  // dann womöglich falsch. Darum ohne Teilzeile, mit Hinweis.
  const mitDreizehntem = dreizehnterStatus(f.dreizehnter) === 'ja';
  return {
    zeile: {
      key: 'abzuege', zeitpunkt: ZEITPUNKT.SOFORT, art: ZEILEN_ART.BETRAG,
      delta: -(zusatz - nettoDelta),
      // Teil der Abzüge, der als Guthaben in die Pensionskasse geht (positiv = mehr Guthaben). null = nicht ausgewiesen.
      davonPensionskasse: mitDreizehntem ? null : pkDelta,
      // An der BVG-Eintrittsschwelle springt der Abzug; die Ansicht sagt dann, dass es Guthaben ist.
      pkEintritt: !mitDreizehntem && pkAnteilRichtwertMonat(bruttoHeute, bvgAlter, rentenalter, undefined, beitragsfrei) === 0 && pkDelta > 0,
    },
    nettoDelta,
    mitDreizehntem,
  };
}

const keineZahl = (key, zeitpunkt, grund) => ({ key, zeitpunkt, art: ZEILEN_ART.KEINE_ZAHL, delta: null, grund });

// Kantons-, Gemeinde- und Bundessteuer vorher/nachher, als Monatsbetrag (Jahressteuer ÷ 12).
function steuernZeile(data, nettoDelta, heute) {
  const p = steuerEingabenAusDaten(data);
  // Quellensteuer geht SOFORT vom Lohn ab (DBG Art. 88 Abs. 1 Bst. a): die Zeile steht unter «sofort», damit auch
  // «Bleibt sofort» keinen Betrag zeigt (Fachprüfung 06.12.2026 abends, Blocker 1 von sozio und swiss-precision).
  if (p.quellensteuer) return keineZahl('steuern', ZEITPUNKT.SOFORT, p.quellensteuer === 'g' ? 'quellensteuerG' : 'quellensteuer');
  // Die Messreihe gilt für ein Steuerjahr (KANTONSSTEUER_STEUERJAHR). Danach keine Zahl, bis sie nachgeführt ist.
  if (heute.getFullYear() > Number(KANTONAL_DATA_VERSION)) return keineZahl('steuern', ZEITPUNKT.SPAETER, 'steuerjahr');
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
    // Für den Satz unter der Zeile: Kantonshauptort, ohne Kirchensteuer, Steuerjahr der Messreihe.
    steuerjahr: Number(KANTONAL_DATA_VERSION),
  };
}

// Das Profil mit dem Mehrlohn: Netto-Lohn + Netto-Delta, Brutto-Lohn + Brutto-Zusatz (IPV und Sozialhilfe rechnen
// brutto selbst über nettoMonatAusProfil in netto um, mit demselben Richtwert). Mit 13. Monatslohn × 12/13, damit der
// Mehrlohn im Jahr 12-mal zählt (siehe oben).
function profilMitMehrlohn(data, zusatz, nettoDelta) {
  const f = data.finanzen;
  const proMonat = f.incomeType === 'brutto' ? zusatz : nettoDelta;
  const faktor = 12 / hauptlohnMonate(f.dreizehnter);
  return { ...data, finanzen: { ...f, monthlyIncome: zahl(f.monthlyIncome) + proMonat * faktor } };
}

// Kommt Sozialhilfe in Frage? Bedarf nicht gedeckt, oder Betrag offen (Freibetrag entscheidet, Vermögen, Konkubinat,
// knapp über dem Bedarf). Dieselben Felder, mit denen die Sozialhilfe-Anzeigen einen Weg zeigen.
const sozialhilfeMoeglich = (s) => Boolean(s?.bedarfUngedeckt || s?.betragOffen);

// IPV-Ergebnis in drei Arten, wie einordnen() in data/systemblick.js: «keine Zahl» nie wie 0.
function ipvArt(r) {
  if (r?.belegt && r.eligible && Number.isFinite(r.annual)) return 'betrag';
  if (r?.belegt && r.amount === 0) return 'keinAnspruch';
  return 'keineZahl';
}

// Prämienverbilligung vorher/nachher (Jahr ÷ 12). null = Zeile entfällt (weder heute noch nachher Anspruch).
function ipvZeile(data, neu) {
  const vorher = calculateIPV(data);
  const nachher = calculateIPV(neu);
  const av = ipvArt(vorher);
  const an = ipvArt(nachher);
  if (av === 'keineZahl' || an === 'keineZahl') {
    const r = av === 'keineZahl' ? vorher : nachher;
    return keineZahl('ipv', ZEITPUNKT.SPAETER, r?.offen || r?.noteKey || 'ipvOffen');
  }
  if (av === 'keinAnspruch' && an === 'keinAnspruch') return null;
  const jahr = (r, art) => (art === 'betrag' ? r.annual : 0);
  const vorherJahr = jahr(vorher, av);
  const nachherJahr = jahr(nachher, an);
  const quelle = av === 'betrag' ? vorher : nachher;
  return {
    key: 'ipv', zeitpunkt: ZEITPUNKT.SPAETER, art: ZEILEN_ART.BETRAG,
    delta: Math.round((nachherJahr - vorherJahr) / 12),
    vorherJahr,
    nachherJahr,
    // Auf welcher Veranlagung der Kanton rechnet (Text ipv.<vorbehaltKey> mit {basisjahr}).
    vorbehaltKey: quelle.vorbehaltKey || null,
    noteParams: quelle.noteParams || {},
    kanton: quelle.canton || null,
  };
}

// Einschätzungen, bei denen der Beitrag den Haushalt sicher nicht betrifft — dann keine Zeile.
const MIETZINS_NICHT_BETROFFEN = ['familiesOnly', 'wfgNein'];

// Mietzinsbeitrag vorher/nachher. null = keine Zeile (kein Programm im Kanton, oder sicher nicht betroffen).
function mietzinsZeile(data, neu) {
  const kanton = data?.basis?.canton;
  const vorher = mietzinsEinschaetzung(data, kanton);
  if (!vorher.hasProgram) return null;
  const nachher = mietzinsEinschaetzung(neu, kanton);
  const kv = vorher.assessment?.key;
  const kn = nachher.assessment?.key;
  if (MIETZINS_NICHT_BETROFFEN.includes(kv)) return null;
  // Heute schon über der Grenze: der Mehrlohn ändert daran nichts — aber nur, wo der Kanton ein Einkommen misst, das
  // dem der App entspricht. BS (massgebend) und ZG (steuerbar) messen tiefer als der Nettolohn: dort ist «über der
  // Grenze» kein sicherer Ausschluss (Fachprüfung 06.12.2026 abends, sollte 9) → nicht vorprüfbar.
  if (kv === 'incomeHigh' && !vorher.info?.einkommensBasis) return null;
  if (kv === 'incomeHigh') {
    return { ...keineZahl('mietzins', ZEITPUNKT.SPAETER, 'mietzinsNichtPruefbar'), kanton, grenzeJahr: vorher.incomeLimit ?? null,
      einkommenVorherJahr: vorher.annualIncome, einkommenNachherJahr: nachher.annualIncome };
  }
  // likely → incomeHigh: der Mehrlohn überschreitet die Richtgrenze — eine Schwelle, deren Betrag die App nicht kennt.
  // likely → likely: unter der Grenze kann der Beitrag sinken (z. B. BS: Faktor mit dem Einkommen), Betrag unbekannt.
  // Alle übrigen (Gemeinde-Grenze, Mietbelastung GE, Tabelle offen, Einkommen fehlt): nicht vorprüfbar.
  const grund = kv === 'likely' ? (kn === 'incomeHigh' ? 'mietzinsGrenze' : 'mietzinsKannSinken') : (kv || 'mietzinsOffen');
  return {
    ...keineZahl('mietzins', ZEITPUNKT.SPAETER, grund),
    kanton,
    grenzeJahr: vorher.incomeLimit ?? null,
    einkommenVorherJahr: vorher.annualIncome,
    einkommenNachherJahr: nachher.annualIncome,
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
  const angebot = schwelleAngebot(data, zusatz, heute);
  const basis = { zusatzBruttoMonat: zusatz, nichtGerechnet: NICHT_GERECHNET, ergebnisArt: ERGEBNIS_ART.SCHAETZUNG };
  if (!angebot.angeboten) {
    return { ...basis, angeboten: false, grund: angebot.grund, zeilen: [], bleibtSofort: null, bleibtSpaeter: null, gesperrt: [], hinweise: [] };
  }

  const { zeile: abzuege, nettoDelta, mitDreizehntem } = abzuegeZeile(data, zusatz, heute);
  const steuern = steuernZeile(data, nettoDelta, heute);
  const neu = profilMitMehrlohn(data, zusatz, nettoDelta);

  const gesperrt = [];
  const hinweise = [];
  if (zahl(data?.finanzen?.childcare) > 0) gesperrt.push('kita');
  if (mitDreizehntem) hinweise.push('dreizehnterPk');

  // Sozialhilfe: heute oder mit dem Mehrlohn möglich → keine IPV-Zeile (doppelt gezählt) und kein Gesamtbetrag.
  const sozialhilfe = sozialhilfeMoeglich(calculateSozialhilfe(data)) || sozialhilfeMoeglich(calculateSozialhilfe(neu));
  if (sozialhilfe) gesperrt.push('sozialhilfe');
  // Fehlt Miete ODER Prämie, ist der Sozialhilfe-Bedarf zu tief und Sozialhilfe nicht sicher ausgeschlossen
  // (Fachprüfung 06.12.2026 abends, sozio 8 / swiss-precision 5). Dann Hinweis und keine IPV-Zahl: sie könnte doppelt
  // zählen, falls doch Sozialhilfe in Frage kommt.
  const grundlageFehlt = !(zahl(data?.wohnen?.rentAmount) > 0) || !(zahl(data?.versicherungen?.kkPremium) > 0);
  if (!sozialhilfe && grundlageFehlt) hinweise.push('sozialhilfeUngeprueft');

  // IPV ohne Zahl, wo das Modell die Lage nicht abbildet (Fachprüfung 06.12.2026 abends, sollte 6 und 10):
  //   Lernende — die IPV kann vom Einkommen der Eltern abhängen; Ausweis G — Wohnsitz im Ausland, das Modell rechnet
  //   mit dem Arbeitskanton.
  const ipvSperre = sozialhilfe ? 'sozialhilfe'
    : grundlageFehlt ? 'sozialhilfeUngeprueft'
      : istLernend(data?.finanzen) ? 'lernend'
        : quellensteuerMoeglich(data) === 'g' ? 'grenzgaenger' : null;
  const ipv = ipvSperre ? keineZahl('ipv', ZEITPUNKT.SPAETER, ipvSperre) : ipvZeile(data, neu);
  const mietzins = mietzinsZeile(data, neu);
  const zeilen = [abzuege, steuern, ...(ipv ? [ipv] : []), ...(mietzins ? [mietzins] : [])];
  // «Nicht eingerechnet» nach Profil (sozio 7): Mietbeiträge nur ohne erfasstes Programm, Alimentenbevorschussung nur
  // mit Kind, Stipendien nur in Ausbildung oder mit Kind. Sozialhilfe und Gemeinde immer.
  const kinder = (data?.basis?.household?.children || []).length;
  const programm = mietzinsEinschaetzung(data, data?.basis?.canton).hasProgram;
  const nichtGerechnet = NICHT_GERECHNET.filter((k) => {
    if (k === 'mietzinsbeitraege') return !programm;
    if (k === 'alimentenbevorschussung') return kinder > 0;
    if (k === 'stipendien') return kinder > 0 || istLernend(data?.finanzen);
    return true;
  });

  const summe = (zp) => {
    const teil = zeilen.filter((z) => zp.includes(z.zeitpunkt));
    if (gesperrt.length || teil.some((z) => z.art !== ZEILEN_ART.BETRAG)) return null;
    return zusatz + teil.reduce((s, z) => s + z.delta, 0);
  };

  return {
    ...basis,
    angeboten: true,
    grund: null,
    nichtGerechnet,
    zeilen,
    bleibtSofort: summe([ZEITPUNKT.SOFORT]),
    bleibtSpaeter: summe([ZEITPUNKT.SOFORT, ZEITPUNKT.SPAETER]),
    gesperrt,
    hinweise,
  };
}
