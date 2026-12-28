import React, { useState, useMemo, useRef, useCallback } from 'react';
import { RechnerForm, Einzelwahl } from './components/RechnerForm.jsx';
import { EmptyState } from './components/EmptyState.jsx';
import { berechneAltersrente, vergleicheVorbezugAufschub, berechneBVGGuthaben, projiziereVorsorge, berechneIKAuszug, vorbelegeIKAuszug, IK_TYP, referenzalterMonate, volleBeitragsdauer, AHV_PARAMS, ahvWerte, lohnWerte, SAEULE3A_ZINSSCHWELLE } from './data/ahvRechner.js';
import { hinweisZeichen, aufklappZeichen, Icons } from './IconSystem.jsx';
import { ExternerLink } from './components/ExternerLink.jsx';
import { OfficialLinkBox } from './OfficialLinkBox.jsx';
import { text, weight, space, radius, ease } from './config/tokens.js';
import { textPx } from './config/textPx.js';
import { renderSource } from './utils/renderSource.js';
import { TwoRingsIcon } from './components/TwoRingsIcon.jsx';
import { berechneKapitalbezug, kapitalsteuerBandbreite, vergleicheStaffelung, alleKapitalKantone } from './data/kapitalbezugSteuer.js';
import { useIsMobile } from './hooks/useIsMobile.js';
import { GlossarText } from './GlossarBegriff.jsx';
import { giltAlsVerheiratet, warVerheiratet } from './utils/zivilstand.js';
import { partnerEinkommenRoh } from './utils/partnereinkommen.js';
import { zahl, betrag, betragSpanne, PROZENT } from './utils/geld.js';
import { betragText, betragsZahl } from './components/BetragText.jsx';
import { angenommeneBeitragsjahre as angenommeneBeitragsjahreFuer } from './utils/beitragsjahreAnnahme.js';
import { jahreslohnAusProfil, lohnIstNetto, lohnBasisOffen } from './utils/jahreslohnAusProfil.js';
import { knopfStil, linkStil } from './components/PrimaryButton.jsx';
import { nettoZuBruttoRichtwert, fruehesterVorbezugMonate } from './data/lohnAbzuege.js';
import { SAEULE3A_HOECHSTABZUG, saeule3aGrenzePerson } from './data/saeule3a.js';
import { istSelbstaendig } from './utils/anstellung.js';
import { ahvBezugAlterFuer, ahvKapitalImBild, fruehesterAhvBezugImBildMonate } from './utils/ahvZukunftsbild.js';
import { ikHochrechnen, kuenftigeIkJahre } from './utils/ikHochrechnung.js';
import { lohnVergleichSperre } from './data/lohnEinordnung.js';
import { alterUndRentenalter } from './utils/nettoAusProfil.js';
import { hauptlohnMonate, dreizehnterStatus } from './utils/dreizehnter.js';

function parseYear(dateStr) {
  if (!dateStr) return null;
  // Jahr aus dem Text (wie nettoAusProfil.js): `new Date('2001-01-01')` ist UTC und läge westlich davon im Vorjahr —
  // seit 26.10.2026 steuert das Geburtsjahr die BVG-Gutschrift-Stufe (BVV 2 Art. 13).
  const m = /^(\d{4})-\d{2}-\d{2}/.exec(String(dateStr));
  if (m) return Number(m[1]);
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? null : d.getFullYear();
}

function currentAge(dateStr) {
  if (!dateStr) return null;
  const birth = new Date(dateStr);
  const now = new Date();
  return now.getFullYear() - birth.getFullYear() - (now < new Date(now.getFullYear(), birth.getMonth(), birth.getDate()) ? 1 : 0);
}

export const VorsorgeRechner = ({ palette, t, data, onNavigate, onUpdateData }) => {
  const isMobile = useIsMobile();
  const birthYear = parseYear(data.basis?.dateOfBirth);
  // Geburtsmonat für die volle Beitragsdauer der Frauen JG 1961–63 (Merkblatt 3.01 Ziff. 12) und seit 26.10.2026 für
  // die monatsgenaue Restzeit der BVG-Hochrechnung (berechneBVGGuthaben). Erwartet JJJJ-MM-TT, sonst volle Jahre.
  const birthMonth = Number(String(data.basis?.dateOfBirth || '').split('-')[1]) || undefined;
  const alter = currentAge(data.basis?.dateOfBirth);
  // Echtes Referenzalter (AHV 21) für diese Person — für Frauen der Übergangsgeneration
  // (JG 1961–63) tiefer als 65. Es ist der NEUTRALE Default fürs Bezugsalter: sonst zeigt
  // der Rechner ihnen einen ungefragten „Aufschub" auf 65, den sie nie gewählt haben.
  const refAlterMonate = referenzalterMonate({ geschlecht: data.basis?.gender, geburtsjahr: birthYear });
  const refAlterJahre = refAlterMonate / 12;
  // Referenzalter als Text: «65 Jahre» oder «64 Jahre 6 Monate» (Übergangsjahrgänge) —
  // für Ergebnisblock und Szenariotexte, damit nirgends eine feste «65» steht.
  const fmtAlterMonate = (monate) => Math.floor(monate / 12) + ' ' + t('vr.jahre')
    + (monate % 12 ? ' ' + (monate % 12) + ' ' + t('vr.monate') : '');

  // Bruttojahreslohn aus den Finanzen (inkl. 13.), nicht bei netto erfasstem Lohn (utils/jahreslohnAusProfil.js).
  const nettoHinterlegt = lohnIstNetto(data.finanzen) && Number(data.finanzen?.monthlyIncome) > 0;
  const basisOffen = lohnBasisOffen(data.finanzen);
  const [einkommen, setEinkommen] = useState(() => jahreslohnAusProfil(data.finanzen));
  // F8-V1 (Stebler Studios 05.11.2026): Bei netto erfasstem Lohn bleibt das Feld leer, wie bisher — aber die App
  // bietet das geschätzte Bruttojahr zum Übernehmen an, sichtbar als Schätzung. Nie automatisch: die Rente hängt
  // daran. Schätzung wie im ALV-Rechner (nettoZuBruttoRichtwert), ×13 nur bei 13. Monatslohn «Ja».
  // Rente, Geschäftsgewinn oder mögliche Quellensteuer: kein verlässliches Brutto, kein Vorschlag.
  const bruttoVorschlag = (() => {
    if (!nettoHinterlegt) return 0;
    const { bvgAlter, rentenalter, beitragsfrei } = alterUndRentenalter(data.basis);
    const sperre = lohnVergleichSperre(data, rentenalter);
    if (sperre === 'keinLohn' || sperre === 'quellensteuer') return 0;
    const monat = nettoZuBruttoRichtwert(Number(data.finanzen.monthlyIncome), bvgAlter, rentenalter, undefined, beitragsfrei);
    return monat > 0 ? Math.round(monat * hauptlohnMonate(data.finanzen?.dreizehnter)) : 0;
  })();
  // Fachprüfung 05.11.2026: die Annahmen des Vorschlags offen nennen (13. Monatslohn offen → 12 Monate; Familienzulagen
  // im Netto heben die Schätzung). Nach der Übernahme ersetzt ein eigener Hinweis den Satz «bitte Brutto eintragen».
  const vorschlagOhneDreizehnten = dreizehnterStatus(data.finanzen?.dreizehnter) === 'offen';
  const vorschlagUebernommen = bruttoVorschlag > 0 && String(einkommen) === String(bruttoVorschlag);
  const [beitragsjahre, setBeitragsjahre] = useState('');
  const [erziehungsjahre, setErziehungsjahre] = useState('');
  const [betreuungsjahre, setBetreuungsjahre] = useState('');
  // Betreuen mehrere Personen dieselbe Person, teilen sie die Gutschrift zu gleichen Teilen (AHVV Art. 52i).
  const [betreuendeAnzahl, setBetreuendeAnzahl] = useState('');
  // Betreut die Ehepartnerin oder der Ehepartner mit, wird der eigene Anteil nicht nochmals halbiert (ahvRechner.js).
  const [partnerBetreutMit, setPartnerBetreutMit] = useState(false);
  const [bezugAlter, setBezugAlter] = useState(() => String(refAlterJahre));
  const [ruecktrittDragging, setRuecktrittDragging] = useState(false);
  // Zukunft-Graph: Zeichenfläche = echte Breite (Schriftskala 23.11.2026). Vorher fest 680 Einheiten,
  // am Handy auf ~44 % geschrumpft: Achsenzahlen 9 Einheiten ≈ 4 px. Jetzt 260–680, Schrift 14.
  const [zukunftBreite, setZukunftBreite] = useState(680);
  const zukunftBeobachter = useRef(null);
  const zukunftMessen = useCallback((el) => {
    if (zukunftBeobachter.current) { zukunftBeobachter.current.disconnect(); zukunftBeobachter.current = null; }
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([e]) => setZukunftBreite(Math.max(260, Math.min(680, Math.round(e.contentRect.width)))));
    ro.observe(el);
    zukunftBeobachter.current = ro;
  }, []);  // Zukunft-Graph: Handle wird gerade gezogen → Live-Tooltip
  const [verheiratet, setVerheiratet] = useState(giltAlsVerheiratet(data.basis?.maritalStatus));
  // Splitting und Plafonierung rechnen mit dem Bruttolohn (massgebender Lohn nach AHVG). Im Profil
  // steht nur der NETTOlohn der Partnerin/des Partners — der wäre die falsche Basis (rund 12–17 %
  // zu tief, ohne 13.). Darum nicht vorbefüllen, sondern am Feld darauf hinweisen. Hochrechnen
  // geht nicht: die Abzüge hängen von der Pensionskasse ab.
  const partnerNettoImProfil = Number(partnerEinkommenRoh(data.basis)) > 0;
  const [einkommenPartner, setEinkommenPartner] = useState('');
  // Aus dem Kapitel «Versicherungen» (Pensionskassen-Guthaben laut Ausweis) — nicht zweimal eingeben.
  const [bvgGuthaben, setBvgGuthaben] = useState(() => {
    const b = data.versicherungen?.bvgBalance;
    return b == null || b === '' || !Number.isFinite(Number(b)) ? '' : String(Math.round(Number(b)));
  });
  // Umwandlungssatz der eigenen Pensionskasse (leer = BVG-Mindestsatz 6,8 %).
  const [bvgUmwandlung, setBvgUmwandlung] = useState('');
  const [rendite, setRendite] = useState('1.5');
  const [saeule3bInput, setSaeule3bInput] = useState(data.finanzen?.pension3bBalance ? String(Math.round(Number(data.finanzen.pension3bBalance))) : '');
  const [saeule3aAnnualInput, setSaeule3aAnnualInput] = useState(data.finanzen?.pension3a ? String(Math.round(Number(data.finanzen.pension3a))) : '');
  const [activeTab, setActiveTab] = useState('ahv');
  // Kapitalbezugssteuer (Zukunft-Tab): Kanton aus den Basis-Daten vorbelegt, Anzahl
  // gestaffelter Bezugsjahre für den Progressions-Vergleich.
  const [kbKanton, setKbKanton] = useState(data.basis?.canton || '');
  const [kbTranchen, setKbTranchen] = useState('3');

  // IK-Auszug (Beitragshistorie nachstellen): wird — anders als die übrigen Rechner-
  // Felder — in data.vorsorge.ikAuszug persistiert (die nachgestellte Historie ist
  // Aufwand, den man nicht verlieren will). Opt-in: erst wenn „verwenden" aktiv ist,
  // ersetzt die echte Historie die Annahme in der AHV-Berechnung.
  const [ikEntries, setIkEntries] = useState(() => (Array.isArray(data.vorsorge?.ikAuszug) ? data.vorsorge.ikAuszug : []));
  const [ikActive, setIkActive] = useState(() => !!data.vorsorge?.ikActive);
  const [ikJugend, setIkJugend] = useState(() => (Array.isArray(data.vorsorge?.ikAuszug) ? data.vorsorge.ikAuszug.some(e => e.typ === IK_TYP.JUGEND) : false));
  const [ikExpanded, setIkExpanded] = useState(null); // von-Jahr der aufgeklappten Phase
  const [zukunftIkOpen, setZukunftIkOpen] = useState(false); // IK-Editor im Zukunft-Reiter (gleiche Wahrheit, kein Doppel-Eintrag)

  // IK-Auszug + Opt-in persistieren (Standard-Datenpfad; respektiert Sandbox/demoMode).
  // Erster Render überspringt das Schreiben, damit ein leerer Rechner keinen
  // vorsorge-Block anlegt.
  const ikDidMount = React.useRef(false);
  React.useEffect(() => {
    if (!onUpdateData) return;
    if (!ikDidMount.current) { ikDidMount.current = true; return; }
    onUpdateData('vorsorge', 'ikAuszug', ikEntries);
    onUpdateData('vorsorge', 'ikActive', ikActive);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Persistiert, wenn sich die IK-Daten ändern; `onUpdateData` (Prop) bewusst keine Dep.
  }, [ikEntries, ikActive]);

  // Erziehungs-/Betreuungsgutschriften halbieren (Ehejahre, Merkblatt 3.01 Ziff. 19/20): der Schalter
  // «Verheiratet» im Rechner entscheidet (Stebler Studios, 22.10.2026). Steht er auf «Nein», wird nur geteilt,
  // wenn das Profil eine frühere Ehe nennt (geschieden, verwitwet, aufgelöste Partnerschaft) — dort
  // lagen die Gutschriftjahre in den Ehejahren. Ein «Nein» bei Profil «verheiratet» ist eine bewusste
  // Was-wäre-wenn-Rechnung und teilt nicht.
  const gutschriftTeilen = verheiratet
    || (warVerheiratet(data.basis?.maritalStatus) && !giltAlsVerheiratet(data.basis?.maritalStatus));
  const saeule3aBalance = Number(data.finanzen?.pension3aBalance) || 0;
  const saeule3aAnnual = Number(saeule3aAnnualInput) || 0;
  const parsedEinkommen = Number(einkommen) || 0;
  const parsedBezugAlter = Number(bezugAlter) || refAlterJahre;
  // Das Feld «Bezugsalter» teilt seinen Wert mit dem Regler im Zukunftsbild (Rücktritt ab 58, wegen
  // BVG/3a). Die AHV kommt nie vor dem frühesten Vorbezug, und bis dahin bleibt man beitragspflichtig
  // → für die AHV gilt max(Rücktritt, frühester Bezug) — im AHV-Block wie im Zukunftsbild
  // (Bugsuche B-18/B-19, utils/ahvZukunftsbild.js). BVG und 3a rechnen weiter mit dem Rücktritt.
  const fruehesterAhvBezugMonate = fruehesterAhvBezugImBildMonate(refAlterMonate);
  const ahvBezugAlter = ahvBezugAlterFuer(parsedBezugAlter, fruehesterAhvBezugMonate);
  // Leere Beitragsjahre (Audit B9): die Rente ab Bezug braucht die Jahre BIS zum Bezug, nicht
  // die bis heute — sonst stünde neben der bis zum Bezug hochgerechneten BVG eine AHV, die
  // mitten in der Erwerbszeit abgeschnitten ist (40 J., Ø 80'000: 20/44 statt 44/44). Annahme:
  // lückenlos ab 21 bis zum Bezug, höchstens 44, beim Vorbezug entsprechend weniger
  // (utils/beitragsjahreAnnahme.js) — dieselbe Rechnung wie projektionAhv.
  // Wird sichtbar als Annahme ausgewiesen (vr.beitragsjahreAngenommen).
  //
  // Das Feld zählt die Beitragsjahre BIS ZUM REFERENZALTER (Stebler Studios, 22.10.2026): dort rechnet die
  // AHV definitiv (Merkblatt 3.04 Ziff. 5), und wer vorbezieht, zahlt bis dahin weiter (Ziff. 8).
  // So bleibt die Zahl gleich, wenn der Regler fürs Bezugsalter verschoben wird. Beim Vorbezug
  // fehlen bis zum Referenzalter die vollen Vorbezugsjahre (Teilrente), gemessen an der vollen
  // Beitragsdauer des Jahrgangs; leer gilt die Annahme aus utils/beitragsjahreAnnahme.js.
  const beitragsjahreAngenommen = !Number(beitragsjahre);
  const beitragsjahreReferenzalter = Number(beitragsjahre) || angenommeneBeitragsjahreFuer(refAlterJahre, refAlterJahre);
  const volleDauer = volleBeitragsdauer({ geburtsjahr: birthYear || 1970, geburtsmonat: birthMonth, geschlecht: data.basis?.gender });
  // Fehlende Jahre zwischen Bezug und Referenzalter in KALENDERjahren (gezählt wird bis zum 31.12. vor
  // dem Rentenbeginn, Merkblatt 3.01 Ziff. 12) — bei Frauen JG 1961–63 hängt das am Geburtsmonat
  // (Fachprüfung 22.10.: JG 1962, September, Bezug 63 → 2, nicht 1). Ohne Monat wie die Annahme.
  const fehlendeJahreBisReferenzalter = (bezug) => {
    const bezugMonate = Math.max(Math.round(bezug * 12), refAlterMonate - 24);
    if (bezugMonate >= refAlterMonate) return 0;
    if (birthMonth) return Math.floor((birthMonth - 1 + refAlterMonate) / 12) - Math.floor((birthMonth - 1 + bezugMonate) / 12);
    return angenommeneBeitragsjahreFuer(refAlterJahre, refAlterJahre) - angenommeneBeitragsjahreFuer(bezugMonate / 12, refAlterJahre);
  };
  const beitragsjahreBeiBezug = (bezug) => {
    if (beitragsjahreAngenommen) return angenommeneBeitragsjahreFuer(bezug, refAlterJahre);
    return Math.max(0, Math.min(beitragsjahreReferenzalter, volleDauer) - fehlendeJahreBisReferenzalter(bezug));
  };
  const angenommeneBeitragsjahre = angenommeneBeitragsjahreFuer(ahvBezugAlter, refAlterJahre);
  const parsedBeitragsjahre = beitragsjahreBeiBezug(ahvBezugAlter);
  // Leer oder ungültig = allein (1). Ganze Zahl, die Rechnung fällt sonst ebenfalls auf 1 zurück.
  const parsedBetreuendeAnzahl = Math.max(1, Math.floor(Number(betreuendeAnzahl)) || 1);
  // Statistische Lebenserwartung ab 65 (BFS, gerundet): Frauen ~88, Männer ~85,
  // sonst ~86. Vorbelegt aus dem hinterlegten Geschlecht, jederzeit anpassbar.
  // Bestimmt, über wie viele Jahre AHV/BVG-Rente und 3a/3b-Kapital gerechnet werden.
  const LE_DEFAULT = { female: 88, male: 85, diverse: 86 };
  const [lebenserwartung, setLebenserwartung] = useState(() => String(LE_DEFAULT[data.basis?.gender] || 86));
  const parsedLE = Math.max(70, Math.min(105, Number(lebenserwartung) || 86));

  // Die Werte, mit denen die Rechner ohne Stichtag rechnen (heute), samt ihrem Jahr. Angezeigt als
  // «Stand {jahr}»: läuft die Tabelle aus (2028 ohne Nachtrag), steht sichtbar das Jahr der Werte da,
  // nicht still das laufende (Übergabe Werte 2027, Befund 2, 22.10.2026).
  const ahvWerteHeute = ahvWerte();
  const lohnWerteHeute = lohnWerte();

  // Aus dem nachgestellten IK-Auszug abgeleitete Kennzahlen (nur wenn aktiv + Einträge).
  const ikResult = useMemo(
    () => (ikActive && ikEntries.length ? berechneIKAuszug(ikEntries) : null),
    [ikActive, ikEntries]
  );

  // IK bis zum Referenzalter hochrechnen (Bugsuche B-17, Entscheid Stebler Studios 10.11.2026):
  // die künftigen Jahre ab dem Jahr nach dem letzten IK-Jahr bis zum Referenzalter (dieselbe Annahme
  // wie ohne IK), Einkommen gemischt (utils/ikHochrechnung.js). Ohne Geburtsjahr keine Hochrechnung.
  const ikHoch = useMemo(() => {
    if (!ikResult || !birthYear) return null;
    // Bis zur vollen Beitragsdauer des Jahrgangs (Frauen der Übergangsgeneration 43, nicht 44 —
    // Nachprüfung 10.11.2026).
    const zukunftsJahre = kuenftigeIkJahre({ eintraege: ikEntries, geburtsjahr: birthYear, jahreBisReferenzalter: volleDauer });
    return ikHochrechnen({ ik: ikResult, zukunftsJahre, einkommenHeute: parsedEinkommen, volleDauer });
  }, [ikResult, ikEntries, birthYear, parsedEinkommen, volleDauer]);
  // Erziehungsgutschriften mit IK: die grössere Zahl aus IK und Eingabefeld («Jahre mit Kindern unter
  // 16» zählt auch künftige Jahre) — sonst fehlten jungen Eltern alle künftigen Gutschriften
  // (Fachprüfung 10.11.2026, Art. 29sexies AHVG). Ebenso Betreuung.
  const ikErziehung = ikResult ? Math.max(ikResult.erziehungsjahre, Number(erziehungsjahre) || 0) : 0;
  const ikBetreuung = ikResult ? Math.max(ikResult.betreuungsjahre, Number(betreuungsjahre) || 0) : 0;
  // Beitragsjahre bei Bezug aus den Jahren bis zum Referenzalter — dieselbe Zählung wie ohne IK.
  const ikBeitragsjahreBei = (bezug) => (ikHoch
    ? Math.max(0, Math.min(ikHoch.beitragsjahreReferenzalter, volleDauer) - fehlendeJahreBisReferenzalter(bezug))
    : (ikResult ? ikResult.beitragsjahre : 0));
  const ikBeitragsjahreBeiBezug = ikBeitragsjahreBei(ahvBezugAlter);
  const ikEinkommen = ikHoch ? ikHoch.durchschnittlichesJahreseinkommen : (ikResult ? ikResult.durchschnittlichesJahreseinkommen : 0);
  const ikReferenzalterJahre = ikHoch ? ikHoch.beitragsjahreReferenzalter : undefined;

  const ahvResult = useMemo(() => {
    // Bei aktivem IK-Auszug ersetzt die echte Historie die Annahme (Einkommen/Beitragsjahre/Erziehung),
    // hochgerechnet bis zum Referenzalter (B-17).
    const eink = ikResult ? ikEinkommen : parsedEinkommen;
    const bj = ikResult ? ikBeitragsjahreBeiBezug : parsedBeitragsjahre;
    const erz = ikResult ? ikErziehung : (Number(erziehungsjahre) || 0);
    const betr = ikResult ? ikBetreuung : (Number(betreuungsjahre) || 0);
    if (eink <= 0) return null;
    return berechneAltersrente({
      geburtsjahr: birthYear || 1970,
      geburtsmonat: birthMonth,
      geschlecht: data.basis?.gender,
      durchschnittlichesJahreseinkommen: eink,
      beitragsjahre: bj,
      erziehungsjahre: erz,
      betreuungsjahre: betr,
      betreuendeAnzahl: parsedBetreuendeAnzahl,
      partnerBetreutMit,
      bezugAlter: ahvBezugAlter,
      verheiratet,
      gutschriftTeilen,
      einkommenPartner: Number(einkommenPartner) || 0,
      beitragsjahreReferenzalter: ikResult ? ikReferenzalterJahre : beitragsjahreReferenzalter,
    });
  }, [ikResult, ikEinkommen, ikBeitragsjahreBeiBezug, ikReferenzalterJahre, ikErziehung, ikBetreuung, parsedEinkommen, parsedBeitragsjahre, beitragsjahreReferenzalter, erziehungsjahre, betreuungsjahre, parsedBetreuendeAnzahl, partnerBetreutMit, ahvBezugAlter, verheiratet, gutschriftTeilen, einkommenPartner, birthYear, birthMonth, data.basis?.gender]);

  const vorbezugVergleich = useMemo(() => {
    // Mit IK (hochgerechnet) dieselben Werte wie im AHV-Block (Fachprüfung B-17, 10.11.2026).
    const eink = ikHoch ? ikEinkommen : parsedEinkommen;
    const ref = ikHoch ? ikReferenzalterJahre : beitragsjahreReferenzalter;
    const bjBei = ikHoch ? ikBeitragsjahreBei : beitragsjahreBeiBezug;
    if (eink <= 0) return [];
    const vergleich = (bj) => vergleicheVorbezugAufschub(eink, bj, data.basis?.gender, birthYear || 1970, birthMonth, ref);
    // Je Zeile dieselbe Zählung wie im AHV-Block für genau dieses Bezugsalter (Vorbezug → Teilrente
    // bis zum Referenzalter, dann alle Jahre bis zum Referenzalter) — nicht abhängig vom Regler, und
    // dieselbe Rente für dasselbe Alter auf beiden Stellen des Bildschirms.
    return vergleich(ref).map(zeile =>
      vergleich(bjBei(zeile.bezugAlter)).find(z => z.bezugAlter === zeile.bezugAlter));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- beitragsjahreBeiBezug/ikBeitragsjahreBei hängen nur an den gelisteten Werten.
  }, [parsedEinkommen, ikHoch, ikEinkommen, ikReferenzalterJahre, beitragsjahre, beitragsjahreReferenzalter, volleDauer, refAlterJahre, refAlterMonate, data.basis?.gender, birthYear, birthMonth]);

  const bvgResult = useMemo(() => {
    if (parsedEinkommen <= 0 || !alter) return null;
    return berechneBVGGuthaben({
      alter,
      jahresbruttolohn: parsedEinkommen,
      aktuellesGuthaben: Number(bvgGuthaben) || 0,
      austrittsalter: parsedBezugAlter,
      umwandlungssatz: Number(bvgUmwandlung) || undefined,
      geburtsjahr: birthYear || undefined,
      geburtsmonat: birthMonth,
    });
  }, [parsedEinkommen, alter, bvgGuthaben, parsedBezugAlter, bvgUmwandlung, birthYear, birthMonth]);

  // Säule 3a: höchstens der jährliche Höchstabzug (BVV 3 Art. 7 Abs. 1) — mit Pensionskasse der kleine,
  // ohne der grosse, dort zudem höchstens 20 % des Erwerbseinkommens (Kapitel 4). Selbständige sind nicht
  // obligatorisch BVG-versichert: dort zählt nur eine eingetragene Kasse oder ein Guthaben.
  const selbstaendig = istSelbstaendig(data.finanzen);
  const hatPensionskasse = (!selbstaendig && !!(bvgResult && bvgResult.versichert)) || !!data.versicherungen?.bvgInsurer || Number(bvgGuthaben) > 0;
  const saeule3aGrenze = saeule3aGrenzePerson({ steuerjahr: SAEULE3A_HOECHSTABZUG.steuerjahr, hatPensionskasse, erwerbseinkommen: parsedEinkommen });
  const saeule3aJahr = Math.min(saeule3aAnnual, saeule3aGrenze);
  const saeule3aGekappt = saeule3aAnnual > saeule3aGrenze;

  const projektion = useMemo(() => {
    if (!alter) return null;
    const bvgSerie = (bvgResult && bvgResult.jahresDetail || []).map(d => d.guthaben);
    return projiziereVorsorge({
      alter,
      austrittsalter: parsedBezugAlter,
      bvgHeute: Number(bvgGuthaben) || 0,
      bvgSerie,
      s3aBalance: saeule3aBalance,
      s3aAnnual: saeule3aJahr,
      s3aRendite: Number(rendite) || 0,
      s3bBalance: Number(saeule3bInput) || 0,
      s3bAnnual: 0,
      s3bRendite: Number(rendite) || 0,
    });
  }, [alter, parsedBezugAlter, bvgGuthaben, bvgResult, saeule3aBalance, saeule3aJahr, saeule3bInput, rendite]);

  // AHV fürs Zukunftsbild: auf durchgehende Beiträge bis zum Rücktritt projiziert
  // (angenommeneBeitragsjahre, beim Vorbezug ab Referenzalter neu berechnet), sonst würde die
  // AHV mit den heutigen Beitragsjahren stark unterschätzt. Eingetragene Beitragsjahre gehen vor.
  // Das Zukunftsbild setzt das RÜCKTRITTSalter (Regler ab 58). Die AHV kommt nie vor dem frühesten
  // Vorbezug, und bis dahin bleibt man beitragspflichtig → AHV wie bei Bezug am frühesten Tag
  // (Bugsuche B-18, utils/ahvZukunftsbild.js) — dieselbe Grenze wie im AHV-Block (ahvBezugAlter, B-19).
  const ahvBezugImBild = ahvBezugAlter;
  // Mit IK (hochgerechnet, B-17) dieselben Werte wie im AHV-Block — vorher las das Bild den IK
  // gar nicht, obwohl vr.zukunftIkAktiv sagt, es nutze die IK-Historie.
  const mitIkImBild = !!ikHoch;
  const beitragsjahreImBild = mitIkImBild ? ikBeitragsjahreBei(ahvBezugImBild) : beitragsjahreBeiBezug(ahvBezugImBild);
  const einkommenImBild = mitIkImBild ? ikEinkommen : parsedEinkommen;
  const projektionAhv = useMemo(() => {
    if (einkommenImBild <= 0) return null;
    const bj = beitragsjahreImBild;
    return berechneAltersrente({
      geburtsjahr: birthYear || 1970,
      geburtsmonat: birthMonth,
      geschlecht: data.basis?.gender,
      durchschnittlichesJahreseinkommen: einkommenImBild,
      beitragsjahre: bj,
      erziehungsjahre: mitIkImBild ? ikErziehung : (Number(erziehungsjahre) || 0),
      betreuungsjahre: mitIkImBild ? ikBetreuung : (Number(betreuungsjahre) || 0),
      betreuendeAnzahl: parsedBetreuendeAnzahl,
      partnerBetreutMit,
      bezugAlter: ahvBezugImBild,
      verheiratet,
      gutschriftTeilen,
      einkommenPartner: Number(einkommenPartner) || 0,
      beitragsjahreReferenzalter: mitIkImBild ? ikReferenzalterJahre : beitragsjahreReferenzalter,
    });
  }, [einkommenImBild, beitragsjahreImBild, mitIkImBild, ikErziehung, ikBetreuung, ikReferenzalterJahre, beitragsjahreReferenzalter, ahvBezugImBild, erziehungsjahre, betreuungsjahre, parsedBetreuendeAnzahl, partnerBetreutMit, verheiratet, gutschriftTeilen, einkommenPartner, birthYear, birthMonth, data.basis?.gender]);

  // Heutige AHV-Anwartschaft für den Startpunkt der AHV-Fläche im Zukunftsbild: nur die Jahre
  // bis heute (IK-Historie oder höchstens Alter − 21), Bezug im Referenzalter. Seit leere
  // Beitragsjahre «bis zum Bezug» heissen (B9), wäre ahvResult hier schon der Wert bei Rücktritt
  // und die Fläche liefe flach statt von heute zum Rücktritt anzusteigen.
  const ahvHeute = useMemo(() => {
    if (!alter) return null;
    const eink = ikResult ? ikResult.durchschnittlichesJahreseinkommen : parsedEinkommen;
    if (eink <= 0) return null;
    const bisHeute = ikResult ? ikResult.beitragsjahre : Math.min(beitragsjahreReferenzalter, Math.max(0, Math.floor(alter) - 21));
    if (bisHeute <= 0) return null;
    return berechneAltersrente({
      geburtsjahr: birthYear || 1970,
      geburtsmonat: birthMonth,
      geschlecht: data.basis?.gender,
      durchschnittlichesJahreseinkommen: eink,
      beitragsjahre: bisHeute,
      erziehungsjahre: ikResult ? ikResult.erziehungsjahre : (Number(erziehungsjahre) || 0),
      betreuungsjahre: ikResult ? ikResult.betreuungsjahre : (Number(betreuungsjahre) || 0),
      betreuendeAnzahl: parsedBetreuendeAnzahl,
      partnerBetreutMit,
      verheiratet,
      gutschriftTeilen,
      einkommenPartner: Number(einkommenPartner) || 0,
    });
  }, [alter, ikResult, parsedEinkommen, beitragsjahreReferenzalter, erziehungsjahre, betreuungsjahre, parsedBetreuendeAnzahl, partnerBetreutMit, verheiratet, gutschriftTeilen, einkommenPartner, birthYear, birthMonth, data.basis?.gender]);

  // Kapitalbezugssteuer auf das voraussichtliche Vorsorgekapital (BVG+3a+3b) bei
  // Rücktritt — falls als Kapital statt Rente bezogen. Bund exakt (Art. 38 DBG),
  // Kanton als Orientierung, plus Staffelungs-Vergleich (Progression).
  const kapitalbezug = useMemo(() => {
    const kapital = Math.round(projektion?.endsumme?.total || 0);
    if (kapital <= 0) return null;
    const kuerzel = kbKanton || null;
    return {
      kapital,
      einzel: berechneKapitalbezug({ betrag: kapital, kuerzel, verheiratet }),
      bandbreite: kuerzel ? null : kapitalsteuerBandbreite(kapital),
      staffel: vergleicheStaffelung({ betrag: kapital, tranchen: Number(kbTranchen) || 3, kuerzel, verheiratet }),
    };
  }, [projektion, kbKanton, kbTranchen, verheiratet]);

  const s = {
    title: { fontSize: text.lg, fontWeight: weight.semi, marginBottom: space.md + 'px', display: 'flex', alignItems: 'center', gap: space.sm + 'px' },
    section: { padding: space.md + 'px', background: palette.up, borderRadius: radius.lg + 'px', marginBottom: space.md + 'px', fontSize: text.sm },
    label: { fontWeight: weight.semi, marginBottom: space.xs + 'px', fontSize: text.sm },
    sublabel: { color: palette.mid, fontSize: text.xs, marginTop: '2px' },
    // Kapitel 4, Gestaltung D: Tippfläche 44 px wie in den anderen Rechnern.
    input: { width: '140px', minHeight: '44px', boxSizing: 'border-box', padding: '8px 12px', fontSize: text.body, border: '1px solid ' + palette.feldrand, borderRadius: radius.md + 'px', background: palette.surface, color: palette.text, fontFamily: 'inherit', outline: 'none' },
    row: { display: 'flex', gap: space.md + 'px', flexWrap: 'wrap', marginBottom: space.sm + 'px', alignItems: 'flex-end' },
    highlight: { padding: space.md + 'px', background: palette.sage + '22', borderRadius: radius.lg + 'px', border: '1px solid ' + palette.sage, marginBottom: space.md + 'px' },
    big: { fontSize: text.xl, fontWeight: weight.bold, color: palette.sageDeep },
    table: { width: '100%', borderCollapse: 'collapse', fontSize: text.sm },
    th: { textAlign: 'left', padding: '8px 8px', borderBottom: '1px solid ' + palette.border, color: palette.mid, fontWeight: weight.medium },
    td: { padding: '8px 8px', borderBottom: '1px solid ' + palette.border },
    tdActive: { padding: '8px 8px', borderBottom: '1px solid ' + palette.border, fontWeight: weight.semi, color: palette.sageDeep },
    source: { marginTop: space.md + 'px', fontSize: text.xs, color: palette.skyDeep },
    checkbox: { display: 'flex', alignItems: 'center', gap: space.xs + 'px', cursor: 'pointer', ...(isMobile ? { minHeight: '44px' } : {}) },
    intlDetails: { marginTop: space.md + 'px', background: palette.up, border: '1px solid ' + palette.border + '88', borderRadius: radius.md + 'px', padding: space.sm + 'px ' + space.md + 'px' },
    intlSummary: { fontSize: text.sm, fontWeight: weight.semi, color: palette.text, cursor: 'pointer' },
    intlIntro: { fontSize: text.xs, color: palette.mid, lineHeight: 1.6, margin: space.sm + 'px 0' },
    intlSit: { paddingTop: space.sm + 'px', marginTop: space.sm + 'px', borderTop: '1px solid ' + palette.border + '66' },
    intlSitTitle: { fontSize: text.sm, fontWeight: weight.semi, color: palette.sageDeep || palette.text },
    intlSitText: { fontSize: text.xs, color: palette.mid, lineHeight: 1.55, margin: '2px 0 4px' },
    intlLink: { ...linkStil(palette), fontSize: text.xs },
    intlContact: { fontSize: text.xs, color: palette.mid, marginTop: space.md + 'px', fontWeight: weight.medium },
  };

  const field = (labelText, value, setter, opts = {}) =>
    React.createElement('div', null,
      React.createElement('div', { style: s.label }, labelText),
      opts.sublabel && React.createElement('div', { style: s.sublabel }, opts.sublabel),
      React.createElement('input', {
        style: { ...s.input, width: opts.width || '140px' },
        type: 'number',
        inputMode: 'decimal',
        value,
        onChange: e => setter(e.target.value),
        placeholder: opts.placeholder || '',
        min: opts.min,
        max: opts.max,
        // Die Bezeichnung steht als <div> darüber — ohne Namen hörte ein Screenreader nur «Eingabefeld».
        'aria-label': labelText,
      }),
      opts.extra || null
    );

  const fmt = (v) => v != null ? zahl(v) : '–';

  // Annahme-Zeile bei leeren Beitragsjahren; beim Vorbezug mit beiden Zählungen (bis zum Bezug
  // die Teilrente, ab dem Referenzalter die Neuberechnung, Merkblatt 3.04 Ziff. 4/5).
  const annahmeText = () => {
    // AHV-Bezugsalter, nicht das Rücktrittsalter: «bis zum Bezug (60 Jahre)» gibt es nicht (B-19).
    if (Math.round(ahvBezugAlter * 12) >= refAlterMonate) {
      return t('vr.beitragsjahreAngenommen', { alter: fmtAlterMonate(refAlterMonate), jahre: Math.min(beitragsjahreReferenzalter, volleDauer) });
    }
    return t('vr.beitragsjahreAngenommenVorbezug', {
      alter: fmtAlterMonate(Math.round(ahvBezugAlter * 12)),
      jahre: angenommeneBeitragsjahre,
      referenzalter: fmtAlterMonate(refAlterMonate),
      jahreRef: ahvResult ? ahvResult.beitragsjahreReferenzalter : beitragsjahreReferenzalter,
    });
  };

  // === IK-Auszug: Helfer + Render ===
  const ikTypLabel = (typ) => t('vr.ikTyp' + typ.charAt(0).toUpperCase() + typ.slice(1));
  const IK_TYP_WAHL = [IK_TYP.ERWERB, IK_TYP.ALV, IK_TYP.ERZIEHUNG, IK_TYP.BETREUUNG, IK_TYP.LUECKE, IK_TYP.JUGEND];

  // Aufeinanderfolgende Jahre gleichen Typs zu Lebensphasen-Blöcken bündeln.
  const groupPhases = (entries) => {
    const sorted = [...entries].sort((a, b) => a.jahr - b.jahr);
    const phases = [];
    for (const e of sorted) {
      const last = phases[phases.length - 1];
      if (last && last.typ === e.typ && e.jahr === last.bis + 1) { last.bis = e.jahr; last.jahre.push(e); }
      else phases.push({ typ: e.typ, von: e.jahr, bis: e.jahr, jahre: [e] });
    }
    return phases;
  };

  const updateYear = (jahr, patch) => setIkEntries(prev => prev.map(e => e.jahr === jahr ? { ...e, ...patch } : e));

  const prefillIK = () => setIkEntries(vorbelegeIKAuszug({
    geburtsjahr: birthYear, aktuellesAlter: alter, aktuellesEinkommen: parsedEinkommen, mitJugendjahren: ikJugend,
  }));

  const toggleJugend = () => {
    const next = !ikJugend;
    setIkJugend(next);
    if (!birthYear) return;
    const hasJugend = ikEntries.some(e => e.typ === IK_TYP.JUGEND);
    if (next && !hasJugend) {
      const j = [];
      for (let a = 17; a < 21; a++) j.push({ jahr: birthYear + a, alter: a, einkommen: parsedEinkommen, typ: IK_TYP.JUGEND });
      setIkEntries([...j, ...ikEntries]);
    } else if (!next && hasJugend) {
      setIkEntries(ikEntries.filter(e => e.typ !== IK_TYP.JUGEND));
    }
  };

  const resetIK = () => { setIkEntries([]); setIkActive(false); setIkExpanded(null); };

  const renderIKAuszug = () => {
    const phases = groupPhases(ikEntries);
    const r = ikEntries.length ? berechneIKAuszug(ikEntries) : null;
    return React.createElement('details', { style: s.intlDetails, open: ikEntries.length > 0 },
      React.createElement('summary', { style: s.intlSummary }, t('vr.ikTitle')),
      React.createElement('p', { style: s.intlIntro }, t('vr.ikIntro')),

      // Empty-State (dritter Konsistenz-Baustein): ruhiger Titel + Anleitung + eine Handlung
      ikEntries.length === 0 && React.createElement(EmptyState, {
        palette,
        title: t('vr.ikEmptyTitle'),
        description: t('vr.ikEmpty'),
        style: { marginTop: space.sm + 'px' },
        action: React.createElement(React.Fragment, null,
          React.createElement('button', { style: knopfStil(palette, 'haupt', { disabled: !birthYear }), onClick: prefillIK, disabled: !birthYear }, t('vr.ikPrefill')),
          !birthYear && React.createElement('div', { style: { ...s.sublabel, color: palette.skyDeep, marginTop: space.xs + 'px' } }, t('vr.geburtsdatumFehlt'))
        ),
      }),

      // Gefüllt: Jugend-Schalter + Phasen-Blöcke + Live-Auswertung
      ikEntries.length > 0 && React.createElement(React.Fragment, null,
        React.createElement('label', { style: { ...s.checkbox, marginBottom: space.sm + 'px' } },
          React.createElement('input', { type: 'checkbox', checked: ikJugend, onChange: toggleJugend }),
          React.createElement('span', null, t('vr.ikJugend'))
        ),

        ...phases.map(ph => {
          const isOpen = ikExpanded === ph.von;
          const count = ph.jahre.length;
          const avg = Math.round(ph.jahre.reduce((sum, e) => sum + (Number(e.einkommen) || 0), 0) / count);
          const meta = ph.von + (ph.bis > ph.von ? '–' + ph.bis : '') + ' · ' + count + ' ' + t('vr.jahre') + (ph.typ !== IK_TYP.LUECKE ? ' · Ø ' + betragsZahl(avg) : '');
          return React.createElement('div', { key: ph.typ + ph.von, style: { border: '1px solid ' + palette.border, borderRadius: radius.sm + 'px', marginBottom: space.xs + 'px', overflow: 'hidden' } },
            React.createElement('button', {
              onClick: () => setIkExpanded(isOpen ? null : ph.von),
              style: { width: '100%', textAlign: 'left', display: 'flex', justifyContent: 'space-between', gap: space.sm + 'px', alignItems: 'center', padding: space.sm + 'px ' + space.md + 'px', background: palette.up, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: text.sm, color: palette.text }
            },
              React.createElement('span', null, aufklappZeichen(isOpen), ikTypLabel(ph.typ)),
              React.createElement('span', { style: { color: palette.mid, fontSize: text.xs, textAlign: 'right' } }, meta)
            ),
            isOpen && React.createElement('div', { style: { padding: space.sm + 'px ' + space.md + 'px' } },
              ...ph.jahre.map(e => React.createElement('div', { key: e.jahr, style: { display: 'flex', gap: space.sm + 'px', alignItems: 'center', marginBottom: space.xs + 'px', flexWrap: 'wrap' } },
                React.createElement('span', { style: { width: '78px', fontSize: text.xs, color: palette.mid } }, e.jahr + (e.alter ? ' (' + e.alter + ')' : '')),
                React.createElement('input', {
                  type: 'number', inputMode: 'decimal', value: e.einkommen, 'aria-label': t('vr.ikIncome') + ' ' + e.jahr,
                  onChange: ev => updateYear(e.jahr, { einkommen: Number(ev.target.value) || 0 }),
                  disabled: e.typ === IK_TYP.LUECKE,
                  style: { ...s.input, width: '104px', padding: '4px 8px', fontSize: text.sm, opacity: e.typ === IK_TYP.LUECKE ? 0.5 : 1 }
                }),
                React.createElement('select', {
                  value: e.typ, 'aria-label': t('vr.ikYear') + ' ' + e.jahr,
                  onChange: ev => updateYear(e.jahr, { typ: ev.target.value }),
                  style: { ...s.input, width: 'auto', padding: '4px 8px', fontSize: text.sm }
                }, ...IK_TYP_WAHL.map(ty => React.createElement('option', { key: ty, value: ty }, ikTypLabel(ty))))
              ))
            )
          );
        }),
        React.createElement('div', { style: { ...s.sublabel, marginTop: space.xs + 'px' } }, t('vr.ikEditHint')),

        // Live-Auswertung (Success-Feedback)
        r && React.createElement('div', { 'aria-live': 'polite', style: { ...s.section, marginTop: space.sm + 'px', background: palette.sage + '11', border: '1px solid ' + palette.sage + '33' } },
          React.createElement('div', { style: s.label }, t('vr.ikSummary')),
          React.createElement('div', null, t('vr.ikBeitragsjahre') + ': ' + (ahvResult ? Math.min(r.beitragsjahre, ahvResult.volleBeitragsdauer) + '/' + ahvResult.volleBeitragsdauer : r.beitragsjahre + '/' + AHV_PARAMS.volleBeitragsjahre)),
          React.createElement('div', null, t('vr.ikDurchschnitt') + ': ' + betrag(r.durchschnittlichesJahreseinkommen)),
          r.jugendjahreGenutzt > 0 && React.createElement('div', { style: { color: palette.sageDeep } }, t('vr.ikJugendGenutzt') + ': ' + r.jugendjahreGenutzt),
          r.luecken > 0 && React.createElement('div', { style: { color: palette.skyDeep } }, t('vr.ikLuecken') + ': ' + r.luecken),
          r.alvJahre > 0 && React.createElement('div', { style: { color: palette.mid, fontSize: text.xs, marginTop: space.xs + 'px', lineHeight: 1.5 } }, t('vr.ikAlvHinweis', { n: r.alvJahre }))
        ),

        // Opt-in: Historie für die Berechnung verwenden
        React.createElement('label', { style: { ...s.checkbox, marginTop: space.sm + 'px', fontWeight: weight.semi } },
          React.createElement('input', { type: 'checkbox', checked: ikActive, onChange: () => setIkActive(!ikActive) }),
          React.createElement('span', null, t('vr.ikUse'))
        ),
        React.createElement('button', {
          onClick: resetIK,
          style: { ...knopfStil(palette, 'gefahr'), marginTop: space.sm + 'px' }
        }, t('vr.ikReset')),
        React.createElement('div', { style: { ...s.sublabel, marginTop: space.sm + 'px', lineHeight: 1.5 } }, t('vr.ikDisclaimer'))
      )
    );
  };

  // Reiter als Daten — für ARIA-Tabs-Muster (tablist/tab/tabpanel) + Pfeiltasten-Navigation.
  const TABS = [
    { key: 'ahv', label: t('vr.tabAhv') },
    { key: 'bvg', label: t('vr.tabBvg') },
    { key: 'vergleich', label: t('vr.tabVergleich') },
    { key: 'zukunft', label: t('vr.tabZukunft') },
    { key: 'fz', label: t('vr.tabFreizuegigkeit') },
  ];

  // ── Rechner-Form X (F7-A2, 27.10.2026) ─────────────────────────────────────────────────────────────
  // Die Reiter sind die gemeinsame Tabs-Komponente (Pfeiltasten, RechnerForm `reiter`). Je Reiter: Ergebnis zuerst
  // (Live-Region), dann «Ihre Angaben» (die gemeinsamen Felder + die des Reiters), dann was der Reiter sonst zeigt.
  // Die Zukunftsgrafik ist das Instrument des Reiters (F7-R3) und steht unter der Live-Region. Rechnung unverändert.
  const angabenGemeinsam = React.createElement('div', { style: s.section },
      React.createElement('div', { style: s.row },
        field(t('vr.einkommen'), einkommen, setEinkommen, { sublabel: vorschlagUebernommen ? t('vr.bruttoUebernommen') : nettoHinterlegt ? t('vr.nettoHint') : basisOffen ? t('einkommensart.offenBrutto') : t('vr.einkommenHint'),
          extra: bruttoVorschlag > 0 && !String(einkommen).trim() && React.createElement('div', { 'data-vr-vorschlag': '', style: { ...s.sublabel, maxWidth: '260px', marginTop: space.xs + 'px' } },
            t('vr.bruttoVorschlag', { betrag: zahl(bruttoVorschlag), netto: zahl(Number(data.finanzen.monthlyIncome)) }), ' ',
            vorschlagOhneDreizehnten ? t('vr.bruttoVorschlagOhneDreizehnten') + ' ' : '',
            t('vr.bruttoVorschlagZulagen'), ' ',
            React.createElement('button', { type: 'button', onClick: () => setEinkommen(String(bruttoVorschlag)),
              style: { background: 'none', border: 'none', padding: '4px 0', minHeight: '44px', color: palette.sageDeep, textDecoration: 'underline', cursor: 'pointer', font: 'inherit' } },
              t('vr.bruttoUebernehmen'))) }),
        field(t('vr.beitragsjahre'), beitragsjahre, setBeitragsjahre, { placeholder: String(Math.min(beitragsjahreReferenzalter, volleDauer)), width: '80px', min: 1, max: 44, sublabel: t('vr.beitragsjahreHint', { referenzalter: fmtAlterMonate(refAlterMonate) }) }),
        field(t('vr.bezugAlter'), bezugAlter, setBezugAlter, { width: '80px', min: 58, max: 70,
          sublabel: [
            // Kapitel 4: Rücktritt vor dem frühesten Bezug → sagen, ab wann die AHV gerechnet ist.
            ahvBezugAlter > parsedBezugAlter && t('vr.bezugAlterFrueh', { frueh: fmtAlterMonate(Math.round(ahvBezugAlter * 12)) }),
            // Frauen 1961–1969: Vorbezug ab 62 möglich (AHVG Art. 40c), nicht gerechnet — immer dazu sagen.
            fruehesterVorbezugMonate({ geschlecht: data.basis?.gender, geburtsjahr: birthYear }) < refAlterMonate - 24 && t('vr.bezugAlterUebergang'),
          ].filter(Boolean).join(' ') || undefined })
      ),
      React.createElement('div', { style: s.row },
        field(t('vr.erziehungsjahre'), erziehungsjahre, setErziehungsjahre, { placeholder: '0', width: '80px', sublabel: t('vr.erziehungsjahreHint') }),
        field(t('vr.betreuungsjahre'), betreuungsjahre, setBetreuungsjahre, { placeholder: '0', width: '80px', sublabel: t('vr.betreuungsjahreHint') }),
        (Number(betreuungsjahre) > 0 || (ikResult && ikResult.betreuungsjahre > 0)) &&
          field(t('vr.betreuendeAnzahl'), betreuendeAnzahl, setBetreuendeAnzahl, { placeholder: '1', width: '80px', min: 1, max: 9, sublabel: t('vr.betreuendeAnzahlHint') }),
        (Number(betreuungsjahre) > 0 || (ikResult && ikResult.betreuungsjahre > 0)) && gutschriftTeilen && parsedBetreuendeAnzahl > 1 &&
          React.createElement(Einzelwahl, {
            palette, id: 'vr-partner-betreut-mit',
            label: t('vr.partnerBetreutMit'), hinweis: t('vr.partnerBetreutMitHint'),
            optionen: [{ wert: false, label: t('common.no') }, { wert: true, label: t('common.yes') }],
            wert: partnerBetreutMit, onWahl: setPartnerBetreutMit,
          }),
        React.createElement(Einzelwahl, {
          palette, id: 'vr-verheiratet',
          label: React.createElement(React.Fragment, null, t('vr.verheiratet'), verheiratet && React.createElement('span', { style: { marginLeft: '8px', verticalAlign: '-2px', display: 'inline-block' } }, React.createElement(TwoRingsIcon, { size: 15, color: palette.sage }))),
          optionen: [{ wert: false, label: t('common.no') }, { wert: true, label: t('common.yes') }],
          wert: verheiratet, onWahl: setVerheiratet,
        }),
        verheiratet && field(t('vr.einkommenPartner'), einkommenPartner, setEinkommenPartner, { sublabel: partnerNettoImProfil ? t('vr.partnerNettoHint') : undefined })
      )
    );

  const zukunftTeile = (activeTab === 'zukunft' && projektion && projektion.timeline.length > 1 && (() => {
        const tl = projektion.timeline;           // alter..Rücktritt (aus der Engine)
        const end = projektion.endsumme;
        const START = Math.floor(alter);
        const AXIS_END = 100;                      // keine Alters-Diskriminierung: Zeitachse bis 100
        const ret = Math.max(START, Math.round(parsedBezugAlter));
        const retMin = Math.max(58, START);
        const retMax = Math.max(retMin, 70);
        // Bedeutungs-Alter mit leichtem Magneten: 63 (früheste AHV), 64, 65 (Referenz),
        // 70 (spätester Aufschub). Beim Ziehen „rasten" sie sanft ein (Fangradius 0.6 J),
        // ohne die freien Zwischenalter zu blockieren. Ganzzahl bleibt der Normalfall.
        const SNAP_AGES = [63, 64, 65, 70].filter((a) => a >= retMin && a <= retMax);
        const snap = (a) => { const near = SNAP_AGES.find((s) => Math.abs(a - s) <= 0.6); return near != null ? near : Math.round(a); };
        const setRet = (a) => setBezugAlter(String(Math.max(retMin, Math.min(retMax, snap(a)))));
        // Kapital pro Alter: bis Rücktritt aus der Engine, danach flach (Pension, kein Drawdown).
        const val = (a) => (a <= ret ? (tl[a - START] || tl[tl.length - 1]) : end);
        const ages = [];
        for (let a = START; a <= AXIS_END; a++) ages.push(a);
        // AHV als kapitalisierte Fundament-Fläche (Barwert der lebenslangen Rente:
        // Monatsrente × Monate bis Alter 85). Wächst von heutiger Anwartschaft zur
        // projizierten bei Rücktritt, dann flach — die 1. Säule als sichtbares Fundament.
        // Beim Vorbezug: bis zum Referenzalter die Vorbezugsrente, danach die neu berechnete.
        // Nie vor dem frühesten Vorbezug (Bugsuche B-18): vorher zählten bei Rücktritt 58 rund 84
        // Monate Vorbezugsrente, und früher aufhören zeigte ein grösseres Fundament.
        const ahvBild = ahvKapitalImBild({
          ruecktrittJahre: parsedBezugAlter, fruehesterBezugMonate: fruehesterAhvBezugMonate, refAlterJahre,
          lebenserwartung: parsedLE,
          monatsrente: projektionAhv ? projektionAhv.monatsrente : 0,
          monatsrenteReferenzalter: projektionAhv ? projektionAhv.monatsrenteReferenzalter : 0,
        });
        const ahvHorizonM = ahvBild.horizonM;
        const ahvCapRet = projektionAhv ? ahvBild.kapital : 0;
        const ahvCapNow = (ahvHeute ? ahvHeute.monatsrente : 0) * ahvHorizonM;
        const ahvAt = (a) => a <= START ? ahvCapNow : (a >= ret ? ahvCapRet : ahvCapNow + (ahvCapRet - ahvCapNow) * (a - START) / Math.max(1, ret - START));
        // Stabile y-Skala (rundet auf, damit sie beim Ziehen nicht zappelt).
        const rawMax = (end.total + ahvCapRet) * 1.1;
        const step = rawMax > 400000 ? 100000 : 50000;
        const maxY = Math.max(step, Math.ceil(rawMax / step) * step);
        const VBW = zukunftBreite, eng = VBW < 480;
        const VBH = eng ? 300 : 340, x0 = 54, x1 = VBW - (eng ? 16 : 52), y0 = 30, yB = VBH - 60;
        const FS = textPx.xs; // 14: Zeichenfläche = Bildschirm-Pixel, also echte 14 px
        const xA = (a) => x0 + (a - START) / (AXIS_END - START) * (x1 - x0);
        const yV = (v) => yB - v / maxY * (yB - y0);
        // Flächen als kumulierte Höhen pro Alter (AHV zuunterst als Fundament).
        const band = (lo, hi) => {
          let d = 'M ' + xA(START).toFixed(1) + ' ' + yV(hi(START)).toFixed(1);
          for (let k = 1; k < ages.length; k++) d += ' L ' + xA(ages[k]).toFixed(1) + ' ' + yV(hi(ages[k])).toFixed(1);
          for (let k = ages.length - 1; k >= 0; k--) d += ' L ' + xA(ages[k]).toFixed(1) + ' ' + yV(lo(ages[k])).toFixed(1);
          return d + ' Z';
        };
        const zero = () => 0;
        const lAhv = (a) => ahvAt(a);
        const lBvg = (a) => ahvAt(a) + val(a).bvg;
        const l3a = (a) => ahvAt(a) + val(a).bvg + val(a).s3a;
        const l3b = (a) => ahvAt(a) + val(a).bvg + val(a).s3a + val(a).s3b;
        // Vier klar unterscheidbare Säulen-Farben. Im Farbenblind-Modus greift eine
        // Okabe-Ito-Palette (Grau/Blau/Orange/Türkis) — sonst kollidierten hier drei
        // bläulich-graue Töne (AHV soft, BVG sky, 3b sage→blau).
        const cbChart = palette.colorBlind;
        const colBvg = cbChart ? '#2E7DB8' : palette.sky;
        const col3a  = cbChart ? '#E69F00' : palette.gold;
        const col3b  = cbChart ? '#0F9D8C' : palette.sage;
        const xret = xA(ret);
        const ageFromEvent = (e) => {
          const svg = e.currentTarget.ownerSVGElement || e.currentTarget;
          const r = svg.getBoundingClientRect();
          const vbX = (e.clientX - r.left) / r.width * VBW;
          return START + (vbX - x0) / (x1 - x0) * (AXIS_END - START);
        };
        const xticks = []; for (let a = Math.ceil(START / 10) * 10; a <= AXIS_END; a += 10) xticks.push(a);
        const yticks = [0, 0.5, 1].map((f) => maxY * f);
        const legendItem = (col, label) => React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: text.xs, color: palette.mid } },
          React.createElement('span', { style: { width: '10px', height: '10px', borderRadius: radius.hair, background: col, display: 'inline-block' } }), label);
        // Monatliche Rente ab Rücktritt — macht alle vier Säulen VERGLEICHBAR:
        // AHV/BVG sind lebenslange Renten; 3a/3b sind Kapital, hier transparent auf
        // eine Monatsrente umgelegt (Kapital gleichmässig verteilt bis Alter 85).
        const drawdownMonate = Math.max(12, (parsedLE - ret) * 12);
        const ahvMonat = projektionAhv ? projektionAhv.monatsrente : 0;
        const bvgMonat = (bvgResult && bvgResult.versichert) ? bvgResult.monatsrente : 0;
        const s3aMonat = end.s3a > 0 ? end.s3a / drawdownMonate : 0;
        const s3bMonat = end.s3b > 0 ? end.s3b / drawdownMonate : 0;
        const colAhv = cbChart ? '#8A8D92' : palette.soft;  // AHV = ruhiger Granit-Ton (Fundament); CB: neutrales Grau, distinkt zu Blau/Orange/Türkis
        return { zahl: React.createElement('div', { style: s.highlight },
            React.createElement('div', { style: s.label }, t('vr.zukunftEnde') + ' (' + end.alter + ')'),
            React.createElement('div', { style: s.big }, betragText(t, end.total)),
            React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginTop: space.xs } },
              'BVG ' + betragsZahl(end.bvg) + ' · 3a ' + betragsZahl(end.s3a) + ' · 3b ' + betragsZahl(end.s3b))
          ),
          grafik: React.createElement('div', null,
          (() => {
            if (!ahvMonat && !bvgMonat && !s3aMonat && !s3bMonat) return null;
            const totMonat = ahvMonat + bvgMonat + s3aMonat + s3bMonat;
            const pctOf = (v) => totMonat > 0 ? (v / totMonat * 100) : 0;
            const seg = (col, v, label) => v > 0 ? React.createElement('div', {
              key: label, style: { width: pctOf(v).toFixed(1) + '%', background: col, display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 0 } },
              pctOf(v) >= 16 ? React.createElement('span', { style: { fontSize: text.xs, fontWeight: weight.semi, color: palette.surface, whiteSpace: 'nowrap' } }, label) : null) : null;
            const legendDot = (col, label, amount) => amount > 0 ? React.createElement('span', { key: label, style: { display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: text.xs, color: palette.mid } },
              React.createElement('span', { style: { width: '9px', height: '9px', borderRadius: radius.hair, background: col, display: 'inline-block' } }),
              label + ' ' + betrag(amount) + ' / ' + t('vr.monat')) : null;
            const kapitalRente = s3aMonat > 0 || s3bMonat > 0;
            return React.createElement('div', { style: { ...s.section, marginBottom: space.md + 'px' } },
              React.createElement('div', { style: s.label }, t('vr.zukunftRente')),
              React.createElement('div', { style: { fontSize: text.lg, fontWeight: weight.bold, color: palette.text, marginBottom: space.sm + 'px' } },
                betragText(t, totMonat, {}, '', ' / ' + t('vr.monat'))),
              // Flat-Design-Balken: monatliche Rente, alle vier Säulen vergleichbar
              // AHV (Granit) + BVG (Himmel) + 3a (Gold) + 3b (Salbei)
              React.createElement('div', { style: { display: 'flex', height: '30px', borderRadius: radius.sm + 'px', overflow: 'hidden', background: palette.up } },
                seg(colAhv, ahvMonat, 'AHV'), seg(colBvg, bvgMonat, 'BVG'), seg(col3a, s3aMonat, '3a'), seg(col3b, s3bMonat, '3b')),
              React.createElement('div', { style: { display: 'flex', gap: space.md + 'px', flexWrap: 'wrap', marginTop: space.sm + 'px' } },
                legendDot(colAhv, 'AHV', ahvMonat), legendDot(colBvg, 'BVG', bvgMonat), legendDot(col3a, '3a', s3aMonat), legendDot(col3b, '3b', s3bMonat)),
              React.createElement('div', { style: { ...s.sublabel, marginTop: space.xs } }, t('vr.zukunftRenteAufteilung')),
              projektionAhv && projektionAhv.kuerzungsbetrag > 0 ? React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs, lineHeight: 1.5 } },
                'AHV ' + t('vr.abAlterKurz', { alter: fmtAlterMonate(refAlterMonate), betrag: fmt(projektionAhv.monatsrenteReferenzalter) }) + ' / ' + t('vr.monat')) : null,
              kapitalRente ? React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs, lineHeight: 1.5 } }, t('vr.zukunftRenteKapitalHinweis', { le: parsedLE })) : null,
              React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs, lineHeight: 1.5 } }, t('vr.zukunftRenteHinweis'))
            );
          })(),
          React.createElement('svg', { ref: zukunftMessen, viewBox: '0 0 ' + VBW + ' ' + VBH, width: '100%', role: 'group', 'aria-label': t('vr.tabZukunft'), style: { display: 'block', marginBottom: space.sm + 'px', touchAction: 'none' } },
            // Lebensphasen-Hintergrund
            React.createElement('rect', { x: x0, y: y0, width: Math.max(0, xret - x0), height: yB - y0, fill: palette.sage, opacity: 0.05 }),
            React.createElement('rect', { x: xret, y: y0, width: Math.max(0, x1 - xret), height: yB - y0, fill: palette.sky, opacity: 0.05 }),
            // Flächen: AHV-Fundament (kapitalisiert) zuunterst, dann Kapital BVG/3a/3b
            React.createElement('path', { d: band(zero, lAhv), fill: colAhv, opacity: 0.5 }),
            React.createElement('path', { d: band(lAhv, lBvg), fill: colBvg, opacity: 0.55 }),
            React.createElement('path', { d: band(lBvg, l3a), fill: col3a, opacity: 0.6 }),
            React.createElement('path', { d: band(l3a, l3b), fill: col3b, opacity: 0.5 }),
            // Pensionsphase dimmen (Kapital wird gehalten, wächst nicht weiter)
            React.createElement('rect', { x: xret, y: y0, width: Math.max(0, x1 - xret), height: yB - y0, fill: palette.surface, opacity: 0.4 }),
            // y-Gitter + Ticks (CHF)
            ...yticks.map((v, i) => React.createElement('g', { key: 'y' + i },
              React.createElement('line', { x1: x0, y1: yV(v), x2: x1, y2: yV(v), stroke: palette.border, strokeWidth: 0.5, opacity: 0.6 }),
              React.createElement('text', { x: x0 - 6, y: yV(v) + 5, fill: palette.mid, fontSize: FS, fontFamily: 'inherit', textAnchor: 'end' }, v >= 1000 ? Math.round(v / 1000) + 'k' : Math.round(v)))),
            // Achsen
            React.createElement('line', { x1: x0, y1: yB, x2: x1, y2: yB, stroke: palette.mid, strokeWidth: 1 }),
            React.createElement('line', { x1: x0, y1: y0, x2: x0, y2: yB, stroke: palette.mid, strokeWidth: 1 }),
            // x-Ticks (Alter)
            ...xticks.map((a, i) => React.createElement('g', { key: 'x' + i },
              React.createElement('line', { x1: xA(a), y1: yB, x2: xA(a), y2: yB + 4, stroke: palette.mid, strokeWidth: 1 }),
              React.createElement('text', { x: xA(a), y: yB + 18, fill: palette.mid, fontSize: FS, fontFamily: 'inherit', textAnchor: 'middle' }, String(a)))),
            // Achsentitel (Bedeutung!)
            React.createElement('text', { x: x0 - 48, y: y0 - 12, fill: palette.text, fontSize: FS, fontWeight: weight.semi, fontFamily: 'inherit' }, 'CHF'),
            // Achsentitel links unter der Achse, unter den CHF-Zahlen: rechts stiess er an «Pension».
            React.createElement('text', { x: x0 - 6, y: yB + 26, fill: palette.text, fontSize: FS, fontWeight: weight.semi, fontFamily: 'inherit', textAnchor: 'end' }, t('vr.achseAlter')),
            // Lebensphasen-Beschriftung
            React.createElement('text', { x: (x0 + xret) / 2, y: yB + 46, fill: palette.mid, fontSize: FS, fontFamily: 'inherit', textAnchor: 'middle' }, t('vr.phaseErwerb')),
            React.createElement('text', { x: (xret + x1) / 2, y: yB + 46, fill: palette.mid, fontSize: FS, fontFamily: 'inherit', textAnchor: 'middle' }, t('vr.phasePension')),
            // Renten-Readout IN der Pensionsphase — macht die AHV im Graph sichtbar (Rente ≠ Kapital, darum Beschriftung statt Fläche)
            // Beim Ziehen zeigt der Zieh-Hinweis dieselbe Rente; das Kästchen tritt zurück, sonst lägen beide übereinander.
            !ruecktrittDragging && (ahvMonat + bvgMonat) > 0 && (x1 - xret) > 210 && React.createElement('g', { key: 'pensRente' },
              React.createElement('rect', { x: Math.min(x1 - 204, (xret + x1) / 2 - 100), y: y0 + 14, width: 200, height: 46, rx: 6, fill: palette.surface, stroke: palette.border, strokeWidth: 1 }),
              React.createElement('text', { x: Math.min(x1 - 104, (xret + x1) / 2), y: y0 + 32, fill: palette.mid, fontSize: FS, fontFamily: 'inherit', textAnchor: 'middle' }, t('vr.zukunftRente')),
              React.createElement('text', { x: Math.min(x1 - 104, (xret + x1) / 2), y: y0 + 51, fill: palette.text, fontSize: FS, fontWeight: weight.bold, fontFamily: 'inherit', textAnchor: 'middle' },
                // Nur die tatsächlich vorhandenen Säulen benennen (wie die Legende) —
                // sonst stünde „AHV 0", wenn kein Einkommen erfasst ist, aber BVG versichert.
                [ahvMonat > 0 ? 'AHV ' + betragsZahl(ahvMonat) : null, bvgMonat > 0 ? 'BVG ' + betragsZahl(bvgMonat) : null].filter(Boolean).join(' + '))),
            // Rücktritts-Linie + Marke
            React.createElement('line', { x1: xret, y1: y0 - 4, x2: xret, y2: yB, stroke: palette.text, strokeWidth: 1.5 }),
            React.createElement('text', { x: Math.min(x1 - 50, Math.max(x0 + 50, xret)), y: y0 - 12, fill: palette.text, fontSize: FS, fontWeight: weight.bold, fontFamily: 'inherit', textAnchor: 'middle' }, t('vr.bezugAlter') + ' ' + ret),
            // Snap-Marken an den Bedeutungs-Altern (63/64/65/70): kleine Kerben an der
            // Achse, damit die einrastenden Alter sichtbar sind. Das aktive Alter in Gold.
            ...SNAP_AGES.map((a) => React.createElement('g', { key: 'snap' + a },
              React.createElement('line', { x1: xA(a), y1: yB, x2: xA(a), y2: yB - 6, stroke: a === ret ? col3a : palette.mid, strokeWidth: a === ret ? 2 : 1, opacity: a === ret ? 1 : 0.55 }))),
            // Interaktions-Overlay: Klick + Ziehen
            React.createElement('rect', { x: x0, y: y0 - 10, width: x1 - x0, height: yB - y0 + 10, fill: 'transparent', style: { cursor: 'ew-resize' },
              onPointerDown: (e) => { setRuecktrittDragging(true); setRet(ageFromEvent(e)); try { e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId); } catch { /* Pointer-Capture optional */ } },
              onPointerMove: (e) => { if (e.buttons & 1) setRet(ageFromEvent(e)); },
              onPointerUp: () => setRuecktrittDragging(false),
              onPointerCancel: () => setRuecktrittDragging(false),
              onLostPointerCapture: () => setRuecktrittDragging(false) }),
            // Live-Tooltip beim Ziehen: Alter + resultierende Monatsrente sofort sichtbar
            // (Wunsch von Stebler Studios — „was bringt das" ohne loszulassen). Ruhig, folgt dem Handle.
            ruecktrittDragging && (() => {
              const totMonatChart = ahvMonat + bvgMonat + s3aMonat + s3bMonat;
              const hasRente = totMonatChart > 0;
              const tw = hasRente ? 160 : 84, th = hasRente ? 48 : 28;
              const tx = Math.min(x1 - tw / 2, Math.max(x0 + tw / 2, xret));
              return React.createElement('g', { key: 'dragTip', style: { pointerEvents: 'none' } },
                React.createElement('rect', { x: tx - tw / 2, y: y0 + 4, width: tw, height: th, rx: 6, fill: palette.text, opacity: 0.94 }),
                React.createElement('text', { x: tx, y: y0 + (hasRente ? 22 : 23), fill: palette.surface, fontSize: FS, fontWeight: weight.bold, fontFamily: 'inherit', textAnchor: 'middle' }, t('vr.bezugAlter') + ' ' + ret),
                hasRente ? React.createElement('text', { x: tx, y: y0 + 41, fill: palette.surface, fontSize: FS, fontFamily: 'inherit', textAnchor: 'middle', opacity: 0.9 }, betrag(totMonatChart) + ' / ' + t('vr.monat')) : null);
            })(),
            // Ziehbarer Handle mit Tastatur + Fokus (barrierefrei) — beim Ziehen grösser
            React.createElement('circle', { cx: xret, cy: y0 - 4, r: ruecktrittDragging ? 10 : 8, fill: palette.text, stroke: palette.surface, strokeWidth: 2,
              tabIndex: 0, role: 'slider', 'aria-label': t('vr.bezugAlter'), 'aria-valuemin': retMin, 'aria-valuemax': retMax, 'aria-valuenow': ret, 'aria-valuetext': t('vr.bezugAlter') + ' ' + ret, style: { cursor: 'ew-resize', outline: 'none', transition: 'r 120ms ' + ease },
              onKeyDown: (e) => {
                if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setRet(ret - 1); }
                else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setRet(ret + 1); }
                else if (e.key === 'Home') { e.preventDefault(); setRet(retMin); }
                else if (e.key === 'End') { e.preventDefault(); setRet(retMax); }
              } })
          ),
          // Rücktritts-Szenario: übersetzt das gezogene Alter in Klartext und bleibt
          // dabei ehrlich zu den frühesten Bezugsaltern (AHV 63, BVG 58, 3a 60). Reine
          // Erklärung — die AHV-Monatsrente oben ist bereits auf frühestens 63 gedeckelt.
          (() => {
            // Referenzalter geschlechts-/jahrgangsabhängig (AHV 21) — nicht pauschal 65,
            // sonst widerspräche der Szenariotext der (bereits korrekten) Prozentzahl aus
            // projektionAhv. Delta in Monaten, weil das Referenzalter der Übergangs-
            // generation krumm ist (z. B. 64 J 6 M) und „0,5 Jahre" unschön läse.
            // Dieselbe Grenze wie projektionAhv und die AHV-Fläche (utils/ahvZukunftsbild.js): 63,
            // so wie es auch die Texte nennen. Frauen der Übergangsgeneration (ab 62) noch nicht
            // abgebildet (D10, BUGS.md B-18).
            const ahvMin = fruehesterAhvBezugMonate / 12;
            // Delta gegen parsedBezugAlter (NICHT das gerundete ret) rechnen: es beschreibt den
            // Rücktritt. projektionAhv rechnet mit max(Rücktritt, ahvMin) — ab dort dasselbe, so
            // driften Szenario-Text und pct im krummen Referenzalter-Default nicht auseinander.
            const deltaMonate = Math.round((parsedBezugAlter - refAlterJahre) * 12);
            const nAbsM = Math.abs(deltaMonate);
            const delta = deltaMonate;
            const dauer = nAbsM % 12 === 0
              ? String(nAbsM / 12) + ' ' + t(nAbsM / 12 === 1 ? 'vr.szenarioJahr' : 'vr.szenarioJahre')
              : String(nAbsM) + ' ' + t(nAbsM === 1 ? 'vr.szenarioMonat' : 'vr.szenarioMonate');
            const pctVal = projektionAhv ? projektionAhv.vorbezugAufschub : 0;
            const pct = (pctVal > 0 ? '+' : '') + pctVal.toFixed(1) + PROZENT;
            const ahvBezug = Math.max(ahvMin, Math.min(70, ret));
            const referenzalter = fmtAlterMonate(refAlterMonate);
            const line = (txt, key) => React.createElement('div', { key, style: { fontSize: text.xs, color: palette.mid, lineHeight: 1.5, marginTop: '4px' } }, txt);
            const rows = [];
            if (delta < 0) {
              rows.push(line(t('vr.zukunftSzenarioFrueh', { dauer, referenzalter }), 'a'));
              rows.push(line(t('vr.zukunftSzenarioAhvFrueh', { alter: ahvBezug, pct }), 'b'));
              if (ret < ahvMin) rows.push(line(t('vr.zukunftSzenarioBridge', { von: ret }), 'c'));
              // Die Annahmen hinter der AHV bei Rücktritt vor dem frühesten Bezug (Fachprüfung B-18).
              if (ret < ahvMin) rows.push(line(t('vr.zukunftAhvAnnahme'), 'c2'));
              rows.push(line(t('vr.zukunftSzenarioSaeulen'), 'd'));
            } else if (delta > 0) {
              rows.push(line(t('vr.zukunftSzenarioAufschub', { dauer, referenzalter }), 'a'));
              rows.push(line(t('vr.zukunftSzenarioAhvAufschub', { alter: ahvBezug, pct }), 'b'));
              rows.push(line(t('vr.zukunftSzenarioWeiter'), 'c'));
            } else {
              rows.push(line(t('vr.zukunftSzenarioReferenz', { referenzalter }), 'a'));
            }
            return React.createElement('div', { style: { ...s.section, marginBottom: space.md + 'px' } },
              React.createElement('div', { style: s.label }, t('vr.zukunftSzenarioTitle')),
              ...rows
            );
          })(),
          // Legende = alle vier Flächen: AHV (kapitalisiertes Fundament) + BVG/3a/3b.
          React.createElement('div', { style: { display: 'flex', gap: space.md + 'px', flexWrap: 'wrap', marginBottom: space.xs + 'px' } },
            legendItem(colAhv, 'AHV'), legendItem(colBvg, 'BVG'), legendItem(col3a, '3a'), legendItem(col3b, '3b')),
          React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginBottom: space.xs + 'px', lineHeight: 1.5 } }, t('vr.zukunftAhvFlaeche', { le: parsedLE })),
          React.createElement('div', { style: { fontSize: text.xs, color: palette.sageDeep, marginBottom: space.xs + 'px' } }, t('vr.zukunftGraphHinweis')),
          React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, lineHeight: 1.5 } }, t('vr.zukunftHinweis'))
        ) };
      })()) || null;

  const ergebnisJeReiter = {
    ahv: activeTab === 'ahv' && ahvResult && React.createElement(React.Fragment, null,
      React.createElement('div', { 'aria-live': 'polite', style: s.highlight },
        React.createElement('div', { style: s.label }, t('vr.ahvRente')),
        React.createElement('div', { style: s.big }, betragText(t, ahvResult.monatsrente, {}, '', ' / ' + t('vr.monat'))),
        React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginTop: space.xs } },
          betragText(t, ahvResult.jahresrente, {}, '', ' / ' + t('vr.jahr'))
        ),
        // Vorbezug: im Referenzalter neu berechnet, der Kürzungsbetrag bleibt (Merkblatt 3.04 Ziff. 5).
        ahvResult.kuerzungsbetrag > 0 && React.createElement('div', { style: { fontSize: text.sm, fontWeight: weight.semi, color: palette.text, marginTop: space.sm + 'px' } },
          t('vr.renteAbReferenzalter', { alter: fmtAlterMonate(ahvResult.referenzalterMonate), betrag: fmt(ahvResult.monatsrenteReferenzalter) }) + ' / ' + t('vr.monat')
        ),
        ahvResult.kuerzungsbetrag > 0 && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: '2px', lineHeight: 1.5 } },
          t('vr.vorbezugNeuberechnung')
        )
      ),
      React.createElement('div', { style: s.section },
        React.createElement('div', null, t('vr.skalenfaktor') + ': ' + (ahvResult.skalenfaktor * 100).toFixed(1) + '% (' + ahvResult.beitragsjahre + '/' + ahvResult.volleBeitragsdauer + ' ' + t('vr.jahre') + ')',
          ikResult && React.createElement('span', { style: { marginLeft: space.xs + 'px', fontSize: text.xs, color: palette.sageDeep, fontWeight: weight.semi } }, '· ' + t('vr.ikFromIk'))
        ),
        beitragsjahreAngenommen && !ikResult && React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginTop: space.xs } },
          annahmeText()
        ),
        ahvResult.fehlendeBeitragsjahre > 0 && React.createElement('div', { style: { color: palette.skyDeep } },
          t('vr.fehlendeBeitragsjahre') + ': ' + ahvResult.fehlendeBeitragsjahre
        ),
        ahvResult.vorbezugAufschub !== 0 && React.createElement('div', null,
          (ahvResult.vorbezugAufschub > 0 ? t('vr.aufschub') : t('vr.vorbezug')) + ': ' + Math.abs(ahvResult.vorbezugAufschub).toFixed(1) + PROZENT
            + (ahvResult.kuerzungsbetrag > 0 ? ' = ' + betrag(ahvResult.kuerzungsbetrag) + ' / ' + t('vr.monat') : '')
        ),
        // Frauen JG 1961–1969 haben tiefere, einkommensabhängige Kürzungssätze (Merkblatt 3.04 Ziff. 4),
        // die der Rechner nicht abbildet — die Franken-Kürzung oben ist für sie zu hoch.
        ahvResult.vorbezugAufschub < 0 && data.basis?.gender === 'female' && birthYear >= 1961 && birthYear <= 1969
          && React.createElement('div', { style: { fontSize: text.xs, color: palette.skyDeep, marginTop: '2px' } }, t('vr.vorbezugFrauenUebergang')),
        ahvResult.rentenzuschlag > 0 && React.createElement('div', { 'data-teil': 'rentenzuschlag', style: { fontSize: text.sm, color: palette.text, marginTop: space.xs + 'px', lineHeight: 1.5 } },
          t('vr.rentenzuschlag', { betrag: fmt(ahvResult.rentenzuschlag) })
            + (gutschriftTeilen || verheiratet ? ' ' + t('vr.rentenzuschlagSplitting') : '')),
        // Referenzalter nur zeigen, wenn es von 65 abweicht (Frauen der AHV-21-Übergangs-
        // generation) — sonst kein Clutter. Quelle: berechneAltersrente → referenzalterMonate.
        ahvResult.referenzalterMonate !== 780 && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: '2px' } },
          t('vr.referenzalter') + ': ' + fmtAlterMonate(ahvResult.referenzalterMonate)
        ),
        ahvResult.erziehungsgutschrift > 0 && React.createElement('div', null,
          t('vr.erziehungsgutschrift') + ': ' + betrag(ahvResult.erziehungsgutschrift) + ' / ' + t('vr.jahr')
        ),
        ahvResult.gutschriftGeteilt && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: '2px', lineHeight: 1.5 } },
          t('vr.gutschriftGeteilt')
        ),
        ahvResult.erziehungsjahre > 0 && ahvResult.betreuungsjahre > 0 && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: '2px', lineHeight: 1.5 } },
          t('vr.gutschriftHinweis')
        ),
        ahvResult.plafoniert && React.createElement('div', { style: { color: palette.skyDeep } },
          t('vr.plafoniert') + ': ' + betrag(ahvResult.totalEhepaar) + ' / ' + t('vr.monat') + ' (' + t('vr.ehepaar') + ')'
        ),
        React.createElement('div', { style: { marginTop: space.sm + 'px', color: palette.mid, fontSize: text.xs } },
          t('vr.minMax') + ': ' + betragSpanne(ahvWerteHeute.minRente, ahvWerteHeute.maxRente) + ' / ' + t('vr.monat') + ' (' + t('vr.stand', { jahr: ahvWerteHeute.jahr }) + ')'
        )
      )
    ),
    bvg: bvgResult ? React.createElement(React.Fragment, null,
      bvgResult && bvgResult.versichert && React.createElement(React.Fragment, null,
        React.createElement('div', { style: s.highlight },
          React.createElement('div', { style: s.label }, t('vr.bvgRente')),
          React.createElement('div', { style: s.big }, betragText(t, bvgResult.monatsrente, {}, '', ' / ' + t('vr.monat'))),
          React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginTop: space.xs } },
            t('vr.bvgGuthabenBei') + ' ' + parsedBezugAlter + ': ' + betrag(bvgResult.guthaben)
          )
        ),
        React.createElement('div', { style: s.section },
          React.createElement('div', null, t('vr.koordinierterLohn') + ': ' + betrag(bvgResult.koordinierterLohn)),
          React.createElement('div', null, t('vr.umwandlungssatz') + ': ' + bvgResult.umwandlungssatz + '% ' +
            ((Number(bvgUmwandlung) >= 1 && Number(bvgUmwandlung) <= 10) ? t('vr.umwandlungssatzEigenMarker') : t('vr.umwandlungssatzMindest'))),
          // 6,8 % gilt nur im Referenzalter (BVG Art. 14 Abs. 2); vor dem Referenzalter ohne eigenen Satz sagen.
          parsedBezugAlter < refAlterJahre && !(Number(bvgUmwandlung) >= 1 && Number(bvgUmwandlung) <= 10)
            && React.createElement('div', { 'data-teil': 'uws-vor-referenzalter', style: { fontSize: text.xs, color: palette.skyDeep, marginTop: '2px', lineHeight: 1.5 } },
              t('vr.umwandlungssatzVorReferenzalter', { referenzalter: fmtAlterMonate(refAlterMonate) })),
          // Jahr nur bei einem festgelegten Satz; danach ist der Satz die Annahme (ahvRechner.js, BVG_MINDESTZINS_ANNAHME).
          React.createElement('div', null, t('vr.mindestzins')
            + (bvgResult.zinsJahr && bvgResult.zinsJahr <= bvgResult.zinsBelegtBis ? ' ' + bvgResult.zinsJahr : '') + ': ' + bvgResult.zinssatz + PROZENT),
          // Festgelegte Jahre mit ihrem Satz, danach vorsichtig die Annahme (Entscheid Stebler Studios 16.11.2026).
          bvgResult.zinsBelegtBis && React.createElement('div', { 'data-teil': 'mindestzins-annahme', style: { fontSize: text.xs, color: palette.skyDeep, marginTop: '2px', lineHeight: 1.5 } },
            t('vr.mindestzinsAnnahme', { bisJahr: bvgResult.zinsBelegtBis, abJahr: bvgResult.zinsBelegtBis + 1, annahme: bvgResult.zinsAnnahme }))
        )
      ),
      bvgResult && !bvgResult.versichert && React.createElement('div', { style: { ...s.section, color: palette.skyDeep } },
        t('vr.bvgNichtVersichert') + ' (' + t('vr.bvgSchwelle', { schwelle: lohnWerteHeute.eintrittsschwelle, jahr: lohnWerteHeute.jahr }) + ')'
      )
    ) : null,
    zukunft: zukunftTeile && React.createElement(React.Fragment, null,
      React.createElement('p', { style: { fontSize: text.sm, color: palette.mid, lineHeight: 1.55, margin: '0 0 ' + space.md + 'px' } }, t('vr.zukunftIntro')),
      zukunftTeile.zahl),
    vergleich: activeTab === 'vergleich' && vorbezugVergleich.length > 0 && React.createElement(React.Fragment, null,
      React.createElement('div', { style: { ...s.label, marginBottom: space.sm + 'px' } }, t('vr.vorbezugVergleich')),
      React.createElement('table', { style: s.table },
        React.createElement('thead', null,
          React.createElement('tr', null,
            React.createElement('th', { style: s.th }, t('vr.bezugAlterLabel')),
            React.createElement('th', { style: s.th }, t('vr.monatsrenteLabel')),
            React.createElement('th', { style: s.th }, t('vr.jahresrenteLabel')),
            React.createElement('th', { style: s.th }, t('vr.anpassungLabel'))
          )
        ),
        React.createElement('tbody', null,
          vorbezugVergleich.map(row =>
            React.createElement('tr', { key: row.bezugAlter },
              React.createElement('td', { style: row.bezugAlter === ahvBezugAlter ? s.tdActive : s.td }, row.bezugAlter),
              // Vorbezugszeilen: darunter die Rente ab dem Referenzalter (Neuberechnung) — derselbe
              // Wert wie im AHV-Block, sonst widerspräche die Tabelle dem Ergebnis.
              ...[['monatsrente', 'monatsrenteReferenzalter'], ['jahresrente', 'jahresrenteReferenzalter']].map(([feld, feldRef]) =>
                React.createElement('td', { key: feld, style: row.bezugAlter === ahvBezugAlter ? s.tdActive : s.td },
                  betragText(t, row[feld]),
                  row.anpassung < 0 && row[feldRef] !== row[feld] && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, fontWeight: weight.normal } },
                    t('vr.abAlterKurz', { alter: fmtAlterMonate(refAlterMonate), betrag: fmt(row[feldRef]) }))
                )),
              React.createElement('td', { style: row.bezugAlter === ahvBezugAlter ? s.tdActive : s.td },
                row.anpassung === 0 ? '–' : (row.anpassung > 0 ? '+' : '') + row.anpassung.toFixed(1) + PROZENT
              )
            )
          )
        )
      ),

      // Combined AHV + BVG total
      ahvResult && bvgResult && bvgResult.versichert && React.createElement('div', { style: { ...s.highlight, marginTop: space.md + 'px' } },
        React.createElement('div', { style: s.label }, t('vr.totalRente')),
        React.createElement('div', { style: s.big }, betragText(t, ahvResult.monatsrente + bvgResult.monatsrente, {}, '', ' / ' + t('vr.monat'))),
        React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginTop: space.xs } },
          t('vr.saeulen') + ': AHV ' + betrag(ahvResult.monatsrente) + ' + BVG ' + betrag(bvgResult.monatsrente)
        ),
        beitragsjahreAngenommen && !ikResult && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } },
          annahmeText()
        )
      ),

      // 3a forecast
      (() => {
        const has3a = saeule3aBalance > 0 || saeule3aAnnual > 0;
        const yearsLeft = alter ? Math.max(0, parsedBezugAlter - alter) : 0;
        const projected3a = saeule3aBalance + (saeule3aJahr * yearsLeft);
        if (!has3a) return React.createElement('div', { style: { ...s.section, color: palette.mid, marginTop: space.md + 'px' } },
          hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('vr.saeule3aHint'))
        );
        return React.createElement('div', { style: { ...s.section, marginTop: space.md + 'px', background: palette.sky + '0A', border: '1px solid ' + palette.sky + '25' } },
          React.createElement('div', { style: s.label }, t('vr.saeule3a')),
          React.createElement('div', { style: { fontSize: text.lg, fontWeight: weight.bold, color: palette.skyDeep } }, betragText(t, projected3a)),
          React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } },
            t('vr.saeule3aKapital', { alter: parsedBezugAlter }) + ' — ' + t('vr.saeule3aDetail', { balance: fmt(saeule3aBalance), years: yearsLeft, annual: fmt(saeule3aJahr) })
          ),
          saeule3aGekappt && React.createElement('div', { 'data-teil': 's3a-gekappt', style: { fontSize: text.xs, color: palette.skyDeep, marginTop: '2px', lineHeight: 1.5 } },
            t('vr.saeule3aGekappt', { max: fmt(saeule3aGrenze) })),
          ahvResult && bvgResult && bvgResult.versichert && React.createElement('div', { style: { marginTop: space.sm + 'px', fontWeight: weight.semi, fontSize: text.sm } },
            t('vr.totalMitSaeule3a') + ': ' + betrag(ahvResult.monatsrente + bvgResult.monatsrente) + '/' + t('vr.monat') + ' + ' + betrag(projected3a) + ' ' + t('vr.saeule3a')
          )
        );
      })()
    ),
    fz: React.createElement('div', { style: { ...s.section, background: palette.sky + '0A', border: '1px solid ' + palette.sky + '25' } },
        React.createElement('div', { style: { fontWeight: weight.semi, marginBottom: space.sm + 'px', color: palette.text } }, t('vr.fzTitle')),
        React.createElement('div', { style: { color: palette.mid, lineHeight: 1.6 } }, t('vr.fzIntro'))
      ),
  };
  const angabenJeReiter = {
    bvg: React.createElement('div', { style: { ...s.section, display: 'flex', gap: space.md, flexWrap: 'wrap' } },
        field(t('vr.bvgGuthaben'), bvgGuthaben, setBvgGuthaben, { placeholder: '0', sublabel: t('vr.bvgGuthabenHint') }),
        field(t('vr.umwandlungssatzEigen'), bvgUmwandlung, setBvgUmwandlung, { sublabel: t('vr.umwandlungssatzHint'), width: '110px', min: 1, max: 10 })
      ),
    zukunft: React.createElement('div', { style: s.section },
        React.createElement('div', { style: s.row },
          field(t('vr.rendite'), rendite, setRendite, { width: '90px', min: 0, max: 10, sublabel: t('vr.renditeHint') }),
          field(t('vr.s3aAnnual'), saeule3aAnnualInput, setSaeule3aAnnualInput, { placeholder: '0', sublabel: t('vr.s3aAnnualHint') }),
          field(t('vr.s3bGuthaben'), saeule3bInput, setSaeule3bInput, { placeholder: '0' }),
          field(t('vr.lebenserwartung'), lebenserwartung, setLebenserwartung, { width: '90px', min: 66, max: 105, sublabel: t('vr.lebenserwartungHint') })
        )
      ),
  };
  const weiteresJeReiter = {
    ahv: React.createElement(React.Fragment, null,
      // IK-Auszug nachstellen (echte Beitragshistorie statt Annahme)
      renderIKAuszug(),
      // AHV mit Auslandbezug (Orientierung), einklappbar
    React.createElement('details', { style: s.intlDetails },
      React.createElement('summary', { style: s.intlSummary }, t('vr.intlTitle')),
      React.createElement('p', { style: s.intlIntro }, t('vr.intlIntro')),
      [
        { key: 'leaving', title: 'vr.intlLeavingTitle', text: 'vr.intlLeavingText', url: 'https://www.zas.admin.ch/de/verlassen-der-schweiz' },
        { key: 'voluntary', title: 'vr.intlVoluntaryTitle', text: 'vr.intlVoluntaryText', url: 'https://www.zas.admin.ch/de/freiwillige-ahviv' },
        { key: 'refund', title: 'vr.intlRefundTitle', text: 'vr.intlRefundText', url: 'https://www.zas.admin.ch/de/rueckverguetungen' },
      ].map(sit =>
        React.createElement('div', { key: sit.key, style: s.intlSit },
          React.createElement('div', { style: s.intlSitTitle }, t(sit.title)),
          React.createElement('div', { style: s.intlSitText }, t(sit.text)),
          React.createElement(ExternerLink, { t, href: sit.url, style: s.intlLink }, t('vr.intlMore'))
        )
      ),
      React.createElement('div', { style: s.intlContact }, t('vr.intlContact'))
    )
    ),
    zukunft: React.createElement(React.Fragment, null,
      React.createElement('div', { style: { ...s.section, marginBottom: space.md + 'px' } },
        React.createElement('div', { style: s.label }, t('vr.zukunftIkTitle')),
        (ikActive && ikResult)
          ? React.createElement('div', { style: { display: 'flex', alignItems: 'baseline', gap: space.xs + 'px', flexWrap: 'wrap' } },
              React.createElement('span', { style: { color: palette.sage } }, hinweisZeichen('check', 10)),
              React.createElement('span', { style: { fontSize: text.sm, color: palette.text, lineHeight: 1.5 } },
                t('vr.zukunftIkAktiv', { jahre: ikResult.beitragsjahre, eink: fmt(ikResult.durchschnittlichesJahreseinkommen) }),
                // Mit Hochrechnung (B-17) zusätzlich die Werte, mit denen das Bild wirklich rechnet.
                ikHoch && ikHoch.zukunftsJahre > 0 ? ' ' + t('vr.zukunftIkHochgerechnet', { jahre: ikHoch.beitragsjahreReferenzalter, eink: fmt(ikHoch.durchschnittlichesJahreseinkommen) }) : null)
            )
          : React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, lineHeight: 1.5 } }, t('vr.zukunftIkInaktiv')),
        React.createElement('div', { style: { display: 'flex', gap: space.md + 'px', flexWrap: 'wrap', marginTop: space.sm + 'px' } },
          React.createElement('button', {
            onClick: () => setZukunftIkOpen(o => !o),
            style: knopfStil(palette, 'leise')
          }, zukunftIkOpen ? t('vr.zukunftIkHide') : t('vr.zukunftIkEdit')),
          React.createElement('button', {
            onClick: () => setActiveTab('ahv'),
            style: { ...linkStil(palette), fontSize: text.sm }
          }, t('vr.zukunftIkJump'))
        ),
        zukunftIkOpen && React.createElement('div', { style: { marginTop: space.sm + 'px' } }, renderIKAuszug())
      ),
      alter && React.createElement('div', { style: { ...s.section, marginTop: space.sm + 'px' } },
        React.createElement('div', { style: s.label }, t('vr.altersKostenTitle')),
        React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, lineHeight: 1.55, marginTop: space.xs + 'px', marginBottom: space.sm + 'px' } }, t('vr.altersKostenIntro')),
        ...['K1', 'K2', 'K3', 'K4', 'K5'].map((k) => React.createElement('div', {
          key: k, style: { display: 'flex', gap: space.sm + 'px', fontSize: text.sm, color: palette.text, lineHeight: 1.5, marginBottom: space.xs + 'px' },
        },
          React.createElement('span', { 'aria-hidden': 'true', style: { color: palette.skyDeep, flexShrink: 0, fontWeight: weight.bold } }, '·'),
          React.createElement('span', null, t('vr.altersKosten' + k))
        )),
        onNavigate && React.createElement('button', {
          onClick: () => onNavigate('pflege'),
          style: { ...linkStil(palette), marginTop: space.xs + 'px', fontSize: text.sm, fontWeight: weight.medium },
        }, t('gepaeck.w.pflege'))
      ),

      // Vergünstigungen im Alter (Braindump-32 #1): bei tiefer Rente steht oft mehr zu,
      // als bekannt ist. Surfaced im Pensionsplanungs-Kontext. Nur echte, kuratierte
      // Quellen (OfficialLinkBox = auditierte Registry) + Cross-Link zum Schnellcheck;
      // keine erfundenen Zahlen. EL/Pro Senectute/AHV stehen schon im Fuss-Linkkasten.
      alter && React.createElement('div', {
        style: { ...s.section, marginTop: space.sm + 'px', background: palette.sky + '18', border: '1px solid ' + palette.sky },
      },
        React.createElement('div', { style: s.label }, t('vr.altersHilfenTitle')),
        React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, lineHeight: 1.55, marginTop: space.xs + 'px' } }, t('vr.altersHilfenIntro')),
        React.createElement(OfficialLinkBox, { palette, t, data, ids: ['praemienverbilligung'] }),
        React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, lineHeight: 1.55, marginTop: space.sm + 'px' } }, t('vr.altersHilfenRegional')),
        onNavigate && React.createElement('button', {
          onClick: () => onNavigate('situationen'),
          style: { ...linkStil(palette), marginTop: space.sm + 'px', fontSize: text.sm, fontWeight: weight.medium },
        }, t('vr.altersHilfenCheck'))
      ),

      // 3a-Zinsschwelle: ruhiger Strategie-Hinweis, sobald das voraussichtliche
      // 3a-Kapital die Vorzugszins-Schwelle übersteigt. Kein Knick in der Kurve
      // (die Engine modelliert 3a als einen Klumpen mit einer angenommenen Rendite
      // — ein Einzelkonto-Knick wäre für Mehr-Konten-Fälle falsch); stattdessen die
      // Strategie sichtbar machen und zum gestaffelten Bezug unten überleiten.
      projektion && projektion.endsumme.s3a > SAEULE3A_ZINSSCHWELLE && React.createElement('div', {
        style: { ...s.section, marginTop: space.sm + 'px', background: palette.sage + '11', border: '1px solid ' + palette.sage + '33' },
      },
        React.createElement('div', { style: s.label }, t('vr.zukunft3aSchwelleTitle')),
        React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, lineHeight: 1.55, marginTop: space.xs + 'px' } },
          t('vr.zukunft3aSchwelle', { schwelle: fmt(SAEULE3A_ZINSSCHWELLE) }))
      ),

      // Steuer beim Kapitalbezug (2. Säule/3a als Kapital statt Rente) — einklappbar,
      // rechnet auf dem voraussichtlichen Kapital. Bund exakt, Kanton Orientierung.
      kapitalbezug && React.createElement('details', { style: s.intlDetails },
        React.createElement('summary', { style: s.intlSummary }, t('vr.kbTitle')),
        React.createElement('p', { style: s.intlIntro }, t('vr.kbIntro')),

        // Kanton-Auswahl (aus Basis-Daten vorbelegt)
        React.createElement('div', { style: { display: 'flex', gap: space.sm + 'px', alignItems: 'center', flexWrap: 'wrap', margin: space.sm + 'px 0 ' + space.xs + 'px' } },
          React.createElement('label', { style: { ...s.label, marginBottom: 0 }, htmlFor: 'kbKanton' }, t('vr.kbCanton')),
          React.createElement('select', { id: 'kbKanton', value: kbKanton, onChange: e => setKbKanton(e.target.value), style: { ...s.input, width: 'auto', cursor: 'pointer' } },
            React.createElement('option', { value: '' }, t('vr.kbCantonNone')),
            ...alleKapitalKantone().map(k => React.createElement('option', { key: k.kuerzel, value: k.kuerzel }, k.kuerzel + ' – ' + k.hauptort)))
        ),
        React.createElement('div', { style: s.sublabel }, t('vr.kbBasisHint')),

        // Ergebnis auf dem voraussichtlichen Kapital
        (() => {
          const { kapital, einzel, bandbreite } = kapitalbezug;
          if (einzel.hatKanton) {
            return React.createElement('div', { 'aria-live': 'polite', style: { ...s.section, marginTop: space.sm + 'px' } },
              React.createElement('div', { style: s.label }, t('vr.kbOnCapital', { betrag: fmt(kapital) })),
              React.createElement('div', { style: { fontSize: text.lg, fontWeight: weight.bold, color: palette.text, marginTop: space.xs + 'px' } },
                betragText(t, einzel.total, {}, '', ' (' + t('vr.kbEffective', { pct: einzel.effektiverSatz }) + ')')),
              React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: '2px' } },
                t('vr.kbFederal') + ' ' + betrag(einzel.bund) + ' · ' + t('vr.kbCantonal') + ' ' + betrag(einzel.kantonGemeinde) + ' (' + einzel.hauptort + ')'),
              React.createElement('div', { style: { marginTop: space.xs + 'px', fontWeight: weight.semi, color: palette.sageDeep } },
                t('vr.kbNet') + ': ' + betrag(einzel.netto))
            );
          }
          return React.createElement('div', { 'aria-live': 'polite', style: { ...s.section, marginTop: space.sm + 'px' } },
            React.createElement('div', { style: s.label }, t('vr.kbOnCapital', { betrag: fmt(kapital) })),
            React.createElement('div', { style: { fontSize: text.lg, fontWeight: weight.bold, color: palette.text, marginTop: space.xs + 'px' } },
              betragText(t, [bandbreite.minTotal, bandbreite.maxTotal])),
            React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: '2px' } },
              t('vr.kbRange', { minK: bandbreite.minHauptort, maxK: bandbreite.maxHauptort })),
            React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs + 'px' } },
              t('vr.kbFederal') + ' ' + betrag(einzel.bund) + ' (' + t('vr.kbExact') + ')'),
            React.createElement('div', { style: { fontSize: text.xs, color: palette.skyDeep, marginTop: space.xs + 'px', lineHeight: 1.5 } }, t('vr.kbPickCanton'))
          );
        })(),

        // Staffelung: Progression sichtbar machen
        kapitalbezug.staffel && React.createElement('div', { style: { ...s.section, marginTop: space.sm + 'px', background: palette.sage + '11', border: '1px solid ' + palette.sage + '33' } },
          React.createElement('div', { style: { display: 'flex', gap: space.sm + 'px', alignItems: 'center', flexWrap: 'wrap' } },
            React.createElement('span', { style: { ...s.label, marginBottom: 0 } }, t('vr.kbStaffelTitle')),
            React.createElement('select', { value: kbTranchen, onChange: e => setKbTranchen(e.target.value), 'aria-label': t('vr.kbStaffelTitle'), style: { ...s.input, width: 'auto', padding: '4px 8px', fontSize: text.sm, cursor: 'pointer' } },
              ...['2', '3', '4', '5'].map(n => React.createElement('option', { key: n, value: n }, t('vr.kbStaffelYears', { n }))))
          ),
          kapitalbezug.staffel.ersparnis > 0
            ? React.createElement('div', { style: { marginTop: space.xs + 'px' } }, t('vr.kbStaffelResult', { total: fmt(kapitalbezug.staffel.gestaffeltTotal), einmal: fmt(kapitalbezug.staffel.einmalTotal), ersparnis: fmt(kapitalbezug.staffel.ersparnis) }))
            : React.createElement('div', { style: { marginTop: space.xs + 'px', color: palette.mid } }, t('vr.kbStaffelNone')),
          React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs + 'px', lineHeight: 1.5 } }, t('vr.kbStaffelHint'))
        ),

        // Disclaimer + amtlicher Rechner
        // Kapitel 4, P9: Sperre nach einem Einkauf (BVG Art. 79b Abs. 3), gehört neben den Steuervergleich.
        React.createElement('div', { 'data-teil': 'kb-einkauf', style: { fontSize: text.xs, color: palette.skyDeep, marginTop: space.sm + 'px', lineHeight: 1.5 } }, t('vr.kbEinkaufSperre')),
        React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.sm + 'px', lineHeight: 1.5 } }, t('vr.kbDisclaimer')),
        React.createElement(ExternerLink, { t, href: 'https://swisstaxcalculator.estv.admin.ch/', style: { ...s.intlLink, display: 'inline-block', marginTop: space.xs + 'px' } }, t('vr.kbOfficialLink')),
        React.createElement('div', { style: s.source }, renderSource(t('vr.kbSource'), null, t))
      )
    ),
    fz: React.createElement(React.Fragment, null,
      [
        { key: 'job', icon: 'work', color: palette.sage },
        { key: 'gap', icon: 'timeline', color: palette.gold },
        { key: 'self', icon: 'selfEmployment', color: palette.sand },
        { key: 'abroad', icon: 'mobility', color: palette.sky },
      ].map(sc => {
        const titleKey = 'vr.fzScenario' + sc.key.charAt(0).toUpperCase() + sc.key.slice(1);
        const textKey = titleKey + 'Text';
        const ScIcon = Icons[sc.icon];
        return React.createElement('div', {
          key: sc.key,
          style: { display: 'flex', gap: space.md + 'px', alignItems: 'flex-start', padding: space.md + 'px 0', borderBottom: '1px solid ' + palette.border + '44' }
        },
          React.createElement('div', { style: { width: '28px', height: '28px', flexShrink: 0, color: sc.color, marginTop: '2px' } },
            ScIcon ? ScIcon() : null
          ),
          React.createElement('div', null,
            React.createElement('div', { style: { fontWeight: weight.semi, fontSize: text.sm, marginBottom: space.xs + 'px' } }, t(titleKey)),
            React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, lineHeight: 1.6 } }, t(textKey))
          )
        );
      }),
      React.createElement('div', { style: { ...s.highlight, background: palette.sky + '18', border: '1px solid ' + palette.sky, marginTop: space.md + 'px' } },
        React.createElement('div', { style: { fontSize: text.sm, lineHeight: 1.6 } }, t('vr.fzTip'))
      ),
      React.createElement('div', { style: { marginTop: space.md + 'px' } },
        React.createElement('div', { style: { fontWeight: weight.medium, fontSize: text.sm, marginBottom: space.sm + 'px' } }, t('vr.fzLinks')),
        [
          { key: 'BSV', url: 'https://www.bsv.admin.ch/de/bv-gesetze-verordnungen' },
          { key: 'Auffang', url: 'https://www.aeis.ch/' },
          { key: 'FINMA', url: 'https://www.finma.ch/en/authorisation/types-of-licensing/' },
        ].map(link =>
          React.createElement('div', { key: link.key, style: { marginBottom: space.xs + 'px' } },
            React.createElement(ExternerLink, {
              t,
              href: link.url,
              style: { ...linkStil(palette), fontSize: text.sm }
            }, t('vr.fzLink' + link.key))
          )
        )
      )
    ),
  };
  const gemeinsameAngaben = [einkommen, beitragsjahre, bezugAlter, erziehungsjahre, betreuungsjahre];

  return React.createElement(RechnerForm, {
    palette, t, view: 'vorsorge', onNavigate,
    titel: t('vr.title'),
    reiter: { id: 'vr', label: t('vr.title'), liste: TABS, aktiv: activeTab, onWahl: setActiveTab },
    ergebnis: ergebnisJeReiter[activeTab] || null,
    ohneErgebnis: t('vr.einkommenEingeben'),
    vorbehalt: (activeTab === 'bvg' || activeTab === 'zukunft') && !alter && React.createElement('p', { style: { fontSize: text.sm, color: palette.mid, margin: space.sm + 'px 0 0' } }, t('vr.geburtsdatumFehlt')),
    instrument: activeTab === 'zukunft' && zukunftTeile ? zukunftTeile.grafik : null,
    angaben: activeTab === 'fz' ? null : {
      erfasst: gemeinsameAngaben.filter((v) => String(v ?? '').trim() !== '').length, gesamt: gemeinsameAngaben.length,
      inhalt: React.createElement('div', { style: { paddingTop: space.xs + 'px' } }, angabenGemeinsam, angabenJeReiter[activeTab] || null),
    },
    stelle: React.createElement(OfficialLinkBox, { palette, t, data, ids: ['ahv', 'ergaenzungsleistungen', 'prosenectute'], alsZeilen: true }),
    quelle: renderSource(t('vr.source', { jahr: ahvWerteHeute.jahr }) + (ahvWerteHeute.verordnung ? ' ' + t('common.betraegeVerordnung', { jahr: ahvWerteHeute.jahr, ...ahvWerteHeute.verordnung }) : ''), null, t),
  },
    weiteresJeReiter[activeTab] || null,
    onNavigate && React.createElement('button', {
      onClick: () => onNavigate('finanzuebersicht'),
      style: { ...linkStil(palette), fontSize: text.sm, fontWeight: weight.medium, marginTop: space.md + 'px' }
    }, t('nav.finanzUebersicht'))
  );
};

export default VorsorgeRechner;
