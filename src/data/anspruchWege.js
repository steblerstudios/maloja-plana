// Reine Logik für «Was steht mir zu?» (Entscheid O, 24.10.2026) und Schritt 1 des geführten
// Anspruch-Checks — kein React, damit testbar. Rechnet NICHTS neu: dieselben Aufrufe wie bis
// 27.10.2026 im Schnellcheck (calculateIPV / calculateSozialhilfe / checkELEligibility, alle in
// config/cantonalData.js), mit denselben Ehrlichkeits-Gates. Hierher gezogen, damit beide Orte
// dieselbe Antwort geben und keiner die Gates abschreibt.
import { calculateIPV, calculateSozialhilfe, checkELEligibility } from '../config/cantonalData.js';
import { pegelState, sozialhilfePegelState } from './pegel.js';
import { ipvAbzug, IPV_ABZUG_GRUND } from './ipvAbzug.js';
import { einnahmenErfasst } from '../utils/unterstuetzungseinheit.js';
import { geburtsjahr } from '../config/kantonsModell.js';
import { kompassBearing } from './leistungsKompass.js';

// Die möglichen Wege aus einem Satz Angaben (`probe`: Profil mit den hier angepassten Zahlen).
// Nur POSITIVE Hinweise, nie ein «Nein»-Verdikt. Wirft eine Rechnung, bleibt die Liste leer
// (Orientierung, nie blockierend).
export function wegeAusProbe(probe) {
  const canton = probe?.basis?.canton || '';
  const rent = Number(probe?.wohnen?.rentAmount) || 0;
  const wege = [];
  try {
    // IPV: kantonal + einkommensgetrieben. Ohne Kanton kein erfundener Betrag. Lohn oder Rente (einnahmenErfasst).
    const ipv = (einnahmenErfasst(probe?.finanzen) && canton) ? calculateIPV(probe) : null;
    // E9: ohne amtlich belegten Kanton ein Weg ohne Betrag («prüfen»), wie bei der EL.
    if (ipv && ipv.eligible) wege.push({ key: 'ipv', monthly: ipv.amount });
    else if (ipv && ipv.anspruchMoeglich) wege.push({ key: 'ipv', qualitative: true });
    // Sozialhilfe: nur mit Mietkontext (sonst Bedarf unvollständig) + ungedecktem
    // Bedarf + Vermögen unter Freibetrag — sonst wäre «Anspruch» unehrlich.
    if (rent > 0) {
      const sh = calculateSozialhilfe(probe);
      // Einkommen oder Rente nicht erfasst: ein Weg ohne Betrag, wie Seite, Karte und Dossier (F8-S4). Bis 03.11.2026
      // nannte er hier einen Betrag aus Einkommen 0, etwa CHF 2561 für eine Rentnerin ohne erfasste Rente.
      if (sh?.einkommenFehlt) {
        // Nur, wenn schon das erfasste Einkommen den Bedarf nicht deckt: eine fehlende Rente kann es nur erhöhen (Fachprüfung d18ef9f6).
        if (sh.wegOhneBetrag) wege.push({ key: 'soz', qualitative: true, renteFehlt: !!sh.renteFehlt });
      } else if (sh?.eligible && (sh?.vermoegenUeberFreibetrag || 0) === 0) wege.push({
        key: 'soz', monthly: sh.deficit, vfbUnbestaetigt: !!sh.vfbUnbestaetigt, mitGanzerMiete: !!sh.mitGanzerMiete,
        ansatzTiefer: !!sh.ansatzTiefer, ohneFreibetrag: !!sh.ohneFreibetrag, hinweise: sh.hinweise || [],
      });
    }
    // EL: nur bei AHV-/IV-Kontext (Renten hinterlegt). Qualitativ, kein Betrag.
    const el = checkELEligibility(probe);
    if (el?.elPruefen) wege.push({ key: 'el', qualitative: true });
  } catch { /* Orientierung, nie blockierend */ }
  // IPV ist subsidiär: greift Sozialhilfe, wird die volle Prämie schon über den Sozialhilfe-
  // Bedarf mitgetragen — dann kein zusätzlicher Geldbetrag. Quelle: SKOS-Faktenblatt
  // «IPV und Sozialhilfe» 2024.
  const monetaer = wege.filter((w) => !w.qualitative && w.monthly > 0);
  const ipvSubsumed = monetaer.some((w) => w.key === 'soz');
  const ipvAmount = (monetaer.find((w) => w.key === 'ipv') || {}).monthly || 0;
  return { wege, monetaer, ipvSubsumed, ipvAmount };
}

// Leistungs-Kompass: EINE Peilung für die Übersicht («Was steht mir zu?», components/Leistungsliste.jsx) und den
// Schnellcheck (Schnellcheck.jsx). Behörden-Durchgang 11.11.2026, Matrix B-R2: bis dahin zählte die Übersicht ihre
// Wege selbst und konnte anders zeigen als der Schnellcheck. Gezählt wird jeder Weg aus wegeAusProbe, auch die
// subsidiäre IPV (sie ist ein Weg, nur kein zusätzlicher Betrag). `wege` darf mitgegeben werden, wo der Ort sie
// schon gerechnet hat; es sind dieselben.
export function leistungsKompass(probe, wege = wegeAusProbe(probe).wege) {
  const anzahl = wege.length;
  return { ...kompassBearing({ hasIncome: einnahmenErfasst(probe?.finanzen), benefitCount: anzahl }), anzahl };
}

// Was der IPV-Pegel zeigen darf. Der Pegel (pegelState) misst das rohe Jahreseinkommen an der
// Grenze; die Kantonsmodelle (ZH, BE …) rechnen mit einem eigenen massgebenden Einkommen. Wo die
// beiden auseinanderlaufen, stünde das Wasser neben einem Betrag auf der falschen Seite der Linie
// (Fachprüfung 25.10.2026, PraemienOrientierung.jsx). Darum zeigt das Glas nur, wenn es zu
// calculateIPV passt; sonst dieselbe Aussage ohne Glas. Eine gültige Verfügung geht vor — wie im
// Kapitel Finanzen (components/FinanzAuswertung.jsx, ipvKarte).
//   art 'verfuegung' → Betrag laut Verfügung (bestaetigt) oder höchstens die Verfügung
//   art 'laden'      → Kantonsmodell lädt noch (ladeIPVModelle), kein Betrag
//   art 'offen'      → kein Kanton / kein Beleg: Orientierung ohne Betrag (ipv.noteKey)
//   art 'pegel'      → Glas, passt zu calculateIPV
//   art 'ohneGlas'   → gleiche Aussage wie calculateIPV, ohne Wasserstand
export function ipvAnzeige(probe) {
  const canton = probe?.basis?.canton || '';
  if (!canton || !einnahmenErfasst(probe?.finanzen)) return { art: 'leer' };
  const ipv = calculateIPV(probe);
  const abzug = ipvAbzug(probe, ipv);
  if (abzug.grund === IPV_ABZUG_GRUND.BESTAETIGT || abzug.grund === IPV_ABZUG_GRUND.VERFUEGUNG_UNZUGEORDNET) {
    return { art: 'verfuegung', ipv, betrag: abzug.betrag, bestaetigt: abzug.grund === IPV_ABZUG_GRUND.BESTAETIGT };
  }
  if (ipv.offen === 'laden') return { art: 'laden', ipv };
  if (ipv.belegt === false) return { art: 'offen', ipv };
  // Luzern nach der Anmeldefrist (data/ipvAbzug.js): der Anspruch bleibt, kommt aber nicht mehr ganz
  // an — die Karte im Kapitel Finanzen sagt es dazu, hier ebenso.
  const fristVorbei = abzug.grund === IPV_ABZUG_GRUND.FRIST_VORBEI;
  const pegel = pegelState(probe);
  const passt = ipv.eligible ? (pegel.mode === 'clear' || pegel.mode === 'edge') : pegel.mode === 'over';
  return passt ? { art: 'pegel', ipv, pegel, fristVorbei } : { art: 'ohneGlas', ipv, fristVorbei };
}

// Der Satz, wenn kein Weg herauskommt. «Kein klarer Geld-Anspruch» darf nur stehen, wenn die IPV gerechnet
// ist. Bis 28.12.2026 stand er auch da, wenn nur Angaben fehlten: BS, eine Person, 2'600 netto — mit
// Geburtsdatum und Prämie sind dort 237 im Monat möglich.
// Die Kantonsmodelle melden immer nur die ERSTE Lücke. Damit alle auf einmal dastehen, wird eine gemeldete
// Lücke mit einem angenommenen Wert gefüllt und nochmals gefragt. Der angenommene Wert dient nur dazu, die
// nächste Lücke zu finden; ein Betrag daraus verlässt diese Funktion nie.
// Grenze: für eine fehlende PLZ wird nichts angenommen. Eine Prämie, die erst danach gefragt wird (z. B. ZH, BE),
// steht darum erst da, wenn die PLZ erfasst ist.
// Fehlt nur die Prämie und kommt auch mit einer sehr hohen nichts heraus, steht das Nein fest: die Prämie deckelt
// den Betrag nur, sie erhöht ihn nie (über alle Kantone geprüft: anspruchDreiPunkte.test.js). Dann wird sie nicht
// verlangt. Bei angenommenem Geburtsdatum gilt das nicht — junge Erwachsene rechnen anders.
// Eine Verfügung mit Betrag geht vor: der Betrag steht schon da, ein Satz «kein Anspruch» wäre daneben falsch.
//   → { key, felder? }, felder: 'geburtsdatum' | 'praemie' | 'plz'; key null = kein Satz
export function satzOhneWeg(probe) {
  const keiner = { key: 'wasStehtMirZu.ergebnisKeiner' };
  try {
    const art = ipvAnzeige(probe).art;
    if (art === 'laden') return { key: 'common.loading' };
    if (art === 'verfuegung') return { key: null };
    if (art !== 'offen') return keiner;
    const felder = [];
    let p = probe;
    for (let i = 0; i < 3; i += 1) {
      const { offen } = calculateIPV(p);
      if (offen === 'alter' && !geburtsjahr(p.basis)) {
        felder.push('geburtsdatum');
        p = { ...p, basis: { ...p.basis, dateOfBirth: (new Date().getFullYear() - 40) + '-01-01' } };
      } else if (offen === 'praemie' && !felder.includes('praemie')) {
        felder.push('praemie');
        p = { ...p, versicherungen: { ...p.versicherungen, kkPremium: 5000 } };
      } else {
        if (offen === 'region' && !/^\d{4}$/.test(String(p.wohnen?.postalCode || '').trim())) felder.push('plz');
        break;
      }
    }
    if (felder.join() === 'praemie') {
      const mitPraemie = calculateIPV(p);
      if (mitPraemie.belegt && !mitPraemie.eligible && !mitPraemie.anspruchMoeglich) return keiner;
    }
    return felder.length ? { key: 'wasStehtMirZu.ergebnisAngabenFehlen', felder } : { key: 'wasStehtMirZu.ergebnisOffen' };
  } catch { return keiner; }
}

// Derselbe Satz als Text, für alle drei Orte (Lebenssituationen.jsx, Schnellcheck.jsx, AnspruchCheck.jsx). `ergaenzen`: es fehlen Angaben,
// die der Prämien-Rechner abfragt — dann steht darunter der Link dorthin.
export function textOhneWeg(probe, t) {
  const { key, felder = [] } = satzOhneWeg(probe);
  return { text: key && t(key, { angaben: felder.map((f) => t('wasStehtMirZu.angabe.' + f)).join(', ') }), ergaenzen: felder.length > 0 };
}

// Sozialhilfe-Pegel: braucht Kanton, Einkommen und Miete, sonst wäre der Bedarf unvollständig.
export function sozialhilfeAnzeige(probe) {
  const canton = probe?.basis?.canton || '';
  const rent = Number(probe?.wohnen?.rentAmount) || 0;
  if (!canton || !einnahmenErfasst(probe?.finanzen) || rent <= 0) return null;
  return sozialhilfePegelState(probe);
}
