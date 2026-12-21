import React, { useState, useEffect, useContext } from 'react';
import { I18nContext } from '../i18n/index.js';
import { schildOptionen } from '../data/schutzschild.js';
import { netzSchildTeile } from '../data/netzSchild.js';
import { NetzSchild } from './NetzSchild.jsx';
import { ReserveTank } from './ReserveTank.jsx';
import { wohnkostenRechnung, DrittelHaus, wohnkostenSatzKey, Vergleichshaus, lageZurRegion, mietVorbehalte } from '../bereiche/wohnen/wohnen.js';
import { Gemeindehaus } from '../bereiche/behoerden/behoerden.js';
import { Kalenderblatt } from './Kalenderblatt.jsx';
import { GAENGE, gangErledigt, gespeicherteHaken } from '../utils/behoerdenGaenge.js';
import { bereitschaft, lagenStand, franchiseStand, FranchiseThermometer, HerzPuls } from '../bereiche/notfall/notfall.js';
import { lohnLage, LohnKlein, lohnLageWert } from './LohnEinordnung.jsx';
import { LOHN_REFERENZ } from '../data/lohnEinordnung.js';
import { dienstLage, ferienLage, pensumLage } from '../utils/arbeitsverhaeltnis.js';
import { bisReferenzalter } from '../utils/referenzalterAbstand.js';
import { istLernend } from '../utils/anstellung.js';
import { getRentComparison } from '../data/mietpreise.js';
import { getHouseholdInfo } from '../config/cantonalData.js';
import { bereichFillColor, chapterColor } from '../data/lebensbereiche.js';
import { reserveTankState } from '../data/reserveTank.js';
import { monthlyExpenses } from '../data/haushaltskosten.js';
import { steuernFuerProfil, steuerEingabenAusDaten } from '../data/kantonaleSteuerdaten.js';
import { steuerfristVorbei } from '../utils/steuerfrist.js';
import { fristAbstand } from '../utils/fristAbstand.js';
import { heuteIso } from '../utils/fristen.js';
import { CHAPTER_KEYS, DARK_PALETTE } from '../config/constants.js';
import { franchiseVorschlag, gesundheitskostenBisher, parseFranchise, kreuzState, kvgWechselfrist } from '../data/franchiseTacho.js';
import { ladeFranchiseOpt } from '../data/franchiseLaden.js';
import { giltAlsVerheiratet } from '../utils/zivilstand.js';
import { zahl, betrag as chfBetrag } from '../utils/geld.js';

// Kapitel je Kachel — bestimmt die Farbe (Hauch und Rand). Dieselben Ziele wie die onClick-Wege unten;
// Kacheln, die in ein Werkzeug führen, tragen die Farbe des Kapitels, in dessen Zeile sie stehen.
export const KACHEL_KAPITEL = {
  tacho: 'versicherungen', wechselfrist: 'versicherungen', schild: 'versicherungen',
  steuerfrist: 'behoerden', gaenge: 'behoerden',
  bereit: 'notfall', franchise: 'notfall',
  lohn: 'ausbildung', dienst: 'ausbildung', pensum: 'ausbildung', ferien: 'ausbildung',
  ausweis: 'basis', referenz: 'basis', grundordnung: 'basis',
  steuer: 'finanzen', tank: 'finanzen',
  wohnkosten: 'wohnen', miete: 'wohnen',
};
import { PanelTitle } from './Heading.jsx';
import { text, weight, space, radius, leading, duration, ease, INSTRUMENT_GROESSE } from '../config/tokens.js';

// Dashboard-Spiegel der vier „Instrumente": eine kompakte Reihe, die jedes
// Instrument als Mini-Glyph + Peilung + Ort zeigt und in die Detailansicht führt.
// Live wo es günstig/robust ist (Schild, Tankanzeige, Steuer-Säule — reine Zustands-
// Funktionen). Das Franchise-Kreuz braucht die Prämien-Pipeline (im Hintergrund geladen); bis sie da
// ist, kein Bild statt eines erfundenen Standes (Ehrlichkeit, seit 11.11.2026 mit echten Kurven). Seit 25.09.2026 hat jedes
// Instrument eine eigene Form: Kreuz · Säule · Tacho (Reserve) · Schild.

// ── Mini-Glyphen (ohne Text, damit sie klein lesbar bleiben) ──

// Franchise-Stand klein: seit 11.11.2026 das Fieberthermometer (components/FranchiseThermometer.jsx), ein Bauteil
// für 64 / 128 / 256 — keine eigene Kleinzeichnung mehr.

// Bilder Arbeit (Stebler Studios 11.11.2026, Skizzen A–C: Ringe, Sonne und Uhr aus B). Alle drei sind Bilder aus dem
// Lebensbereich und tragen die Zahl: klein (Kachel 64) und gross (Zuhause im Kapitel 256), dasselbe Bild.
const arbeitSvg = (key, groesse, kinder, extra = {}) => React.createElement('svg', {
  viewBox: '0 0 60 40', width: '100%', 'aria-hidden': true, ['data-' + key]: groesse, ...extra,
  style: { maxWidth: INSTRUMENT_GROESSE[groesse] + 'px', height: 'auto', display: 'block', overflow: 'visible' },
}, ...kinder);

// Dienstjahre: ein Ring je volles Dienstjahr um einen Kern, höchstens 10 (die Zahl daneben trägt mehr). Dick die zwei
// Ringe, nach denen die gesetzliche Kündigungsfrist wechselt (OR 335c: nach dem 1. und dem 9. Dienstjahr). Noch nicht
// erreicht: nur gestrichelt als Hinweis, wo der Wechsel kommt.
const ARBEIT_GROSS = ['dienst', 'ferien', 'pensum'];
const DIENST_RINGE_HOECHSTENS = 10;
const DIENST_FRISTWECHSEL = [1, 9];
const miniJahresringe = (palette, jahre, groesse = 'klein', fill = palette.sand) => {
  const h = React.createElement;
  const n = Math.max(0, Math.min(DIENST_RINGE_HOECHSTENS, jahre));
  const r = (i) => 1.8 + i * 1.65;
  const ringe = Array.from({ length: n }, (_, k) => {
    const i = k + 1, wechsel = DIENST_FRISTWECHSEL.includes(i);
    return h('circle', { key: 'r' + i, 'data-ring': i, ...(wechsel ? { 'data-fristwechsel': i, 'data-erreicht': 'ja' } : {}), cx: 30, cy: 20, r: r(i), fill: 'none', stroke: fill, strokeWidth: wechsel ? 2.2 : 0.9 });
  });
  const hinweise = DIENST_FRISTWECHSEL.filter((i) => i > n).map((i) =>
    h('circle', { key: 'h' + i, 'data-fristwechsel': i, 'data-erreicht': 'nein', cx: 30, cy: 20, r: r(i), fill: 'none', stroke: palette.border, strokeWidth: 1.2, strokeDasharray: '1.6 1.6' }));
  return arbeitSvg('dienst', groesse, [...hinweise, h('circle', { key: 'kern', cx: 30, cy: 20, r: 1.8, fill: fill }), ...ringe]);
};

// Pensum: Uhr mit vier Stundenstrichen, gefüllt im Verhältnis zur Vollzeit-Basis des Lohnvergleichs (pensumLage).
const miniPensum = (palette, anteil, groesse = 'klein', fill = palette.sand) => {
  const h = React.createElement;
  const a = Math.max(0, Math.min(1, anteil));
  const w = a * 2 * Math.PI, x = 30 + 15 * Math.sin(w), y = 20 - 15 * Math.cos(w);
  const striche = [0, 1, 2, 3].map((q) => {
    const c = Math.cos(q * Math.PI / 2), sn = Math.sin(q * Math.PI / 2);
    return h('line', { key: 'st' + q, 'data-stundenstrich': q, x1: 30 + 16.5 * sn, y1: 20 - 16.5 * c, x2: 30 + 19 * sn, y2: 20 - 19 * c, stroke: palette.text, strokeWidth: 1.4, strokeLinecap: 'round' });
  });
  return arbeitSvg('pensum', groesse, [
    h('circle', { key: 'blatt', cx: 30, cy: 20, r: 15, fill: palette.border }),
    a >= 1 ? h('circle', { key: 'voll', cx: 30, cy: 20, r: 15, fill: fill })
      : a > 0 && h('path', { key: 'teil', d: 'M30 20 L30 5 A15 15 0 ' + (a > 0.5 ? 1 : 0) + ' 1 ' + x.toFixed(2) + ' ' + y.toFixed(2) + ' Z', fill: fill }),
    ...striche,
  ], { 'data-pensum-anteil': String(Math.round(a * 100) / 100) });
};

// Ferien: Sonne mit 12 Strahlen. Bezogene Tage färben die Strahlen grau, von oben im Uhrzeigersinn (ferienLage).
// Ohne erfassten Bezug bleiben alle Strahlen hell — kein erfundener Stand.
const FERIEN_STRAHLEN = 12;
const miniFerien = (palette, anteilBezogen, groesse = 'klein', fill = palette.sand) => {
  const h = React.createElement;
  const grau = anteilBezogen == null ? 0 : Math.round(Math.max(0, Math.min(1, anteilBezogen)) * FERIEN_STRAHLEN);
  const strahlen = Array.from({ length: FERIEN_STRAHLEN }, (_, i) => {
    const w = -Math.PI / 2 + i * 2 * Math.PI / FERIEN_STRAHLEN, c = Math.cos(w), sn = Math.sin(w), bezogen = i < grau;
    return h('line', { key: 's' + i, 'data-strahl': i, 'data-bezogen': bezogen ? 'ja' : 'nein', x1: 30 + 11 * c, y1: 20 + 11 * sn, x2: 30 + 17 * c, y2: 20 + 17 * sn, stroke: bezogen ? palette.border : fill, strokeWidth: 2, strokeLinecap: 'round' });
  });
  return arbeitSvg('ferien', groesse, [...strahlen, h('circle', { key: 'kern', cx: 30, cy: 20, r: 8, fill: fill })]);
};

// Referenzalter klein (10.11.2026): ein Lebensweg von der Geburt bis zum Referenzalter, Punkt = heute, Fahne am Ziel.
const miniLebensweg = (palette, anteil) => {
  const h = React.createElement;
  const x = 5 + Math.max(0, Math.min(1, anteil)) * 44;
  return h('svg', { viewBox: '0 0 60 40', width: '100%', 'aria-hidden': true, 'data-referenz': 'klein', style: { maxWidth: INSTRUMENT_GROESSE.klein + 'px', height: 'auto', display: 'block', overflow: 'visible' } },
    h('line', { x1: 5, y1: 27, x2: 49, y2: 27, stroke: palette.border, strokeWidth: 9, strokeLinecap: 'round' }),
    h('line', { x1: 5, y1: 27, x2: x, y2: 27, stroke: palette.sand, strokeWidth: 9, strokeLinecap: 'round' }),
    h('line', { x1: 54, y1: 33, x2: 54, y2: 4, stroke: palette.text, strokeWidth: 2.2 }),
    h('path', { d: 'M54 4 L60 8 L54 12 Z', fill: palette.text }),
    h('circle', { cx: x, cy: 27, r: 6, fill: palette.surface, stroke: palette.text, strokeWidth: 2.5 }));
};

// Grundordnung klein (10.11.2026): eine Grundmauer, ein Stein je Grundordnungs-Angabe, gesetzte gefüllt. Nur das Bild.
const miniGrundmauer = (palette, gesetzt, gesamt) => {
  const h = React.createElement;
  const proReihe = 5, reihen = Math.max(1, Math.ceil(gesamt / proReihe)), w = 9.6, hoch = 9, gap = 2;
  const y0 = 20 - (reihen * hoch + (reihen - 1) * gap) / 2;
  return h('svg', { viewBox: '0 0 60 40', width: '100%', 'aria-hidden': true, 'data-grundordnung': 'klein', style: { maxWidth: INSTRUMENT_GROESSE.klein + 'px', height: 'auto', display: 'block', overflow: 'visible' } },
    Array.from({ length: gesamt }, (_, i) => {
      const r = reihen - 1 - Math.floor(i / proReihe), c = i % proReihe, versatz = r % 2 ? w / 2 : 0;
      return h('rect', { key: i, x: 2 + versatz + c * (w + gap) - (r % 2 ? w / 4 : 0), y: y0 + r * (hoch + gap), width: w, height: hoch, rx: 1,
        fill: i < gesetzt ? palette.sand : palette.surface, stroke: i < gesetzt ? palette.sand : palette.mid, strokeWidth: 1 });
    }));
};

// Der kleine Tank stand bis 10.11.2026 hier als eigene Zeichnung (miniGauge) — jetzt ReserveTank groesse 'klein'.

// Steuer-Säule im Kleinen — Spiegel der EINEN Säule aus SteuerSaeulen.jsx, die die Person
// betrifft (Wunsch 25.09.2026): ihr Zivilstand, in Sand wie «aktuell gewählt» im Rechner,
// oben gerundet, auf der Grundlinie stehend. Eine einzelne Säule hat nichts, woran ihre Höhe
// sich messen könnte — darum feste Höhe; die Zahl darunter trägt die Aussage. Ohne Betrag
// gestrichelt, wie die Platzhalter-Säule im Rechner. <title> mit Name und Betrag (Hover).
// F7-K5-1 (01.11.2026): Mit Gesamtzahl zwei Teile: unten satt die Bundessteuer, oben heller Kanton und Gemeinde (Schätzung).
const S_BASIS = 40, S_BREIT = 16, S_HOCH = 30;
const oben = (x, y, w, h, r) => 'M ' + x + ' ' + (y + h) + ' V ' + (y + r) + ' Q ' + x + ' ' + y + ' ' + (x + r) + ' ' + y
  + ' H ' + (x + w - r) + ' Q ' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + ' V ' + (y + h);
const miniSaeule = (palette, t, { betragJahr, verheiratet, bundAnteil, titelText }) => {
  const h = React.createElement;
  const x = 20;
  const titel = titelText || t('tax.saeulen.' + (verheiratet ? 'gemeinsam' : 'ledig')) + (betragJahr != null ? ': ' + chfBetrag(betragJahr) : '');
  // Mindesthöhe, damit der Bund-Teil auch bei kleinem Anteil sichtbar bleibt; die Zahl steht im Text.
  const bundHoch = bundAnteil != null ? Math.max(5, Math.round(S_HOCH * bundAnteil)) : null;
  return h('svg', { viewBox: '0 0 56 44', width: '100%', style: { height: 'auto', display: 'block' }, role: 'img', 'aria-label': titel },
    bundHoch != null && h('path', { d: oben(x, S_BASIS - S_HOCH, S_BREIT, S_HOCH, 3) + ' Z', fill: palette.sand, opacity: 0.4 }, h('title', null, titel)),
    bundHoch != null && h('rect', { x, y: S_BASIS - bundHoch, width: S_BREIT, height: bundHoch, fill: palette.sand }),
    bundHoch != null ? null : betragJahr != null
      ? h('path', { d: oben(x, S_BASIS - S_HOCH, S_BREIT, S_HOCH, 3) + ' Z', fill: palette.sand }, h('title', null, titel))
      : h('path', { d: oben(x + 0.5, S_BASIS - S_HOCH, S_BREIT - 1, S_HOCH, 2), fill: 'none', stroke: palette.mid, strokeWidth: 1, strokeDasharray: '2 2' }, h('title', null, titel)),
    h('line', { x1: 12, x2: 44, y1: S_BASIS + 0.5, y2: S_BASIS + 0.5, stroke: palette.border, strokeWidth: 1 })
  );
};

// Franchise-Kreuz klein (B-F5, Stebler Studios 11.11.2026: «kreuz sollte kachel mit daten sein»): dieselbe Rechnung
// wie das Kreuz im Werkzeug (kreuzState) — tiefe Franchise sand, hohe sky, wie dort; der Strich «bisher» steht bei
// den eigenen Kosten. Ohne geladene Prämien (st.show false) kein Bild: kein erfundener Stand. Nur das Bild, ohne Wörter.
export const KreuzKlein = ({ palette, st }) => {
  if (!st || !st.show || !st.kurve || st.kurve.length < 2) return null;
  const h = React.createElement;
  const x = (c) => 4 + (Math.min(c, st.scaleMax) / st.scaleMax) * 52;
  const span = st.yMax - st.yMin || 1;
  const y = (v) => 36 - ((v - st.yMin) / span) * 32;
  const linie = (k) => st.kurve.map((p) => x(p.c).toFixed(1) + ',' + y(p[k]).toFixed(1)).join(' ');
  return h('svg', { viewBox: '0 0 60 40', width: '100%', 'aria-hidden': true, 'data-kreuz': 'klein', style: { maxWidth: INSTRUMENT_GROESSE.klein + 'px', height: 'auto', display: 'block', overflow: 'visible' } },
    h('line', { x1: 4, x2: 56, y1: 38.5, y2: 38.5, stroke: palette.border, strokeWidth: 1 }),
    h('polyline', { 'data-linie': 'tief', points: linie('tief'), fill: 'none', stroke: palette.sand, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' }),
    h('polyline', { 'data-linie': 'hoch', points: linie('hoch'), fill: 'none', stroke: palette.sky, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' }),
    st.costs > 0 && h('line', { 'data-teil': 'kreuz-bisher', x1: x(st.costs).toFixed(1), x2: x(st.costs).toFixed(1), y1: 1, y2: 39, stroke: palette.text, strokeWidth: 2.5 })
  );
};

// Seit 09.11.2026 zeigt die Schild-Kachel das Netz-Schild klein (Stebler Studios: «wir nehmen das Netz-Schild»);
// das alte Mini-Schild «Pflicht / Empfohlen» (36 px) war beim Umbau F7-K3-6 stehen geblieben.

// eingebettet: steht im Dashboard-Block «Was steht mir zu?» (seit 25.09.2026) —
// Titel dann in der Grösse der übrigen Zwischentitel dort, kein eigener Abstand nach unten.
// `jetzt`: nur für Tests (Wechselzeit); sonst heute.
export const InstrumentePanel = ({ palette, t, data, onNavigate, eingebettet = false, nur = null, zuhause = false, dokumente = [], grundordnungStand = null, jetzt = null }) => {
  // Zuhause (Kapitel Arbeit, 11.11.2026): die Arbeit-Bilder gross 256, je eine ganze Zeile. Nur diese drei kennen die Grösse.
  const arbeitGroesse = zuhause ? 'gross' : 'klein';
  // Farbe = Lebensbereich Arbeit (Haselnuss), wie das Lohn-Barometer; vorher Sand (Stebler Studios 11.11.: «andere farb»).
  const arbeitFarbe = bereichFillColor('arbeit', palette.bg === DARK_PALETTE.bg) || palette.sand;
  const h = React.createElement;
  const v = data?.versicherungen || {};
  // Dieselbe Rechnung wie das Netz-Schild im Kapitel: eingetragen = Summe der gefüllten Stufen über alle Teile.
  const netzOpts = { ...schildOptionen(data), finanzen: data?.finanzen, kanton: data?.basis?.canton };
  const netz = netzSchildTeile(v, netzOpts);
  const netzZahl = netz.teile.reduce((a, p) => ({ covered: a.covered + p.erreicht, total: a.total + p.n }), { covered: 0, total: 0 });
  const tank = reserveTankState({ savings: Number(data?.finanzen?.savingsAccount) || 0, monthlyExpenses: monthlyExpenses(data) });

  // Steuer: dieselbe Rechnung wie Steuerrechner und Finanz-Übersicht (E39: steuernFuerProfil).
  // F7-K5-1 (Stebler Studios 01.11.2026): die ganze Einkommenssteuer, dieselbe Zahl wie das Kapitel Finanzen, als grobe
  // Schätzung ausgewiesen. Fachprüfung 01.11.2026: nur für den gemessenen Fall (Lohn erfasst, unselbständig, nicht pensioniert).
  // Mögliche Quellensteuer sperrt die Rechnung selbst (quellensteuerMoeglich), hier nur der kurze Satz.
  // Sonst bleibt die Bundessteuer allein.
  let bundessteuer = null;
  let steuerGanz = null;
  let quellensteuer = false;
  try {
    if ((Number(data?.finanzen?.monthlyIncome) || 0) > 0 || (Number(data?.finanzen?.taxableIncome) || 0) > 0) {
      const eingaben = steuerEingabenAusDaten(data);
      const st = steuernFuerProfil(eingaben);
      bundessteuer = st?.bund ? Math.round(st.bund.steuer) : null;
      quellensteuer = String(st?.grund || '').startsWith('quellensteuer');
      if (st?.bund && st.kanton?.kantonal && (Number(data?.finanzen?.monthlyIncome) || 0) > 0) {
        // Kurz, die Kachel ist schmal; ausführlich in Finanzen (annahmenTexte).
        const annahmen = [['ohneDreizehnten', 'steuerOhne13'], ['alleinverdiener', 'steuerAllein'], ['einzeln', 'steuerEinzeln'], ['kinderabzugGanz', 'steuerKinder']]
          .filter(([k]) => st.annahmen?.[k]).map(([, k]) => t('instrumente.' + k));
        steuerGanz = { total: st.kanton.kantonal.total, bund: bundessteuer, annahmen };
      }
    }
  } catch { /* Orientierung, nie blockierend */ }

  // Franchise-Kreuz: erster Vorschlag statt der Frage — sobald die Prämien im Hintergrund
  // geladen sind (nur mit Kasse + PLZ). Bis dahin und ohne Kosten bleibt die Frage stehen.
  const [franchiseOpt, setFranchiseOpt] = useState(null);
  const plz = data?.wohnen?.postalCode, kasse = data?.versicherungen?.kkInsurer, geburt = data?.basis?.dateOfBirth;
  useEffect(() => {
    if (nur && !nur.includes('tacho')) return undefined;
    let aktiv = true;
    ladeFranchiseOpt(data).then((o) => { if (aktiv) setFranchiseOpt(o); }).catch(() => { if (aktiv) setFranchiseOpt(null); });
    return () => { aktiv = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plz, kasse, geburt]);
  const vorschlag = franchiseOpt ? franchiseVorschlag(franchiseOpt, {
    costs: gesundheitskostenBisher(data),
    eigeneFranchise: parseFranchise(data?.versicherungen?.franchise),
    ersparnisse: data?.finanzen?.savingsAccount,
  }) : { art: 'offen' };
  // Das Bild der Kachel aus derselben Rechnung wie das Kreuz im Werkzeug (B-F5).
  const kreuzKleinSt = franchiseOpt ? kreuzState(franchiseOpt, gesundheitskostenBisher(data), new Date(), parseFranchise(data?.versicherungen?.franchise)) : null;
  const kreuzKlein = kreuzKleinSt && kreuzKleinSt.show ? kreuzKleinSt : null;
  // Immer als Schätzung und mit dem Prämienjahr (Rechts-Prüfung 25.09.2026). Seit 26.10.2026 ist das in der
  // Wechselzeit (Ende September bis 31.12.) das Folgejahr — franchiseLaden.js rechnet dann mit dessen Prämien.
  const kreuzSub = vorschlag.art === 'passt' ? t(vorschlag.polster ? 'instrumente.kreuzPasstPolster' : 'instrumente.kreuzPasst')
    : vorschlag.art === 'wechsel' ? t(vorschlag.polster ? 'instrumente.kreuzWechselPolster' : 'instrumente.kreuzWechsel', { franchise: zahl(vorschlag.franchise), jahr: franchiseOpt?.praemienJahr || '' })
    : t('instrumente.tachoSub');

  const setup = t('instrumente.setup');
  // Eigene Zeile für die Frist: direkt neben dem Betrag läse sie sich als Zahlungstermin (Fachprüfung 01.11.2026).
  const frist = data?.behoerden?.taxFilingDeadline;
  const heute = heuteIso();
  const fristGilt = frist && (frist >= heute || steuerfristVorbei(data.behoerden, heute));
  const steuerSaetze = steuerGanz ? [
    t('instrumente.steuerGanz', { total: zahl(steuerGanz.total) }),
    t('instrumente.steuerDavon', { bund: zahl(steuerGanz.bund) }),
    ...steuerGanz.annahmen,
    ...(fristGilt ? [t('instrumente.steuerFrist', { datum: frist.split('-').reverse().join('.') })] : []),
  ] : [];

  // Wohnen (10.11.2026, «zwei Instrumente je Lebensbereich»): dieselben Rechnungen wie im Kapitel Wohnen.
  const wohnR = wohnkostenRechnung(data?.wohnen, data, null);
  const wohnFarbe = bereichFillColor('wohnen', palette.bg === DARK_PALETTE.bg) || palette.sage;
  const kantonW = data?.basis?.canton || '';
  const mietVergleich = kantonW && wohnR.netto > 0 && !wohnR.eigentum
    ? getRentComparison(kantonW, { rooms: data?.wohnen?.rooms, householdSize: (getHouseholdInfo(data) || {}).householdSize || 1 }) : null;
  const mietLage = mietVergleich ? lageZurRegion(wohnR.netto, mietVergleich.regional) : null;
  const mietHinweise = mietVergleich ? mietVorbehalte(t, mietVergleich) : [];

  // Sprache fürs Kalenderblatt (Monatsname) wie im Kapitel Behörden. useContext statt useT: Tests rendern ohne Provider.
  const lang = useContext(I18nContext)?.lang || 'de';
  const blattLocale = { de: 'de-CH', fr: 'fr-CH', it: 'it-CH', en: 'en-GB', rm: 'de-CH' }[lang] || 'de-CH';
  // Behörden (10.11.2026): dieselben Regeln wie das Kapitel (BehoerdenInstrument, utils/behoerdenGaenge.js).
  const bh = data?.behoerden || {};
  const fristIso = bh.taxFilingDeadline ? String(bh.taxFilingDeadline).slice(0, 10) : null;
  const fristVorbei = !!fristIso && steuerfristVorbei(bh, heute);
  const fristAb = fristIso ? fristAbstand(fristIso) : null;
  // Versicherungen (11.11.2026): Wechselfrist der Krankenkasse als Kalenderblatt, nur in der Wechselzeit (kvgWechselfrist).
  const wechsel = kvgWechselfrist(jetzt || new Date());
  const wechselAb = wechsel.zeigen ? fristAbstand(wechsel.iso, (jetzt || new Date()).getTime()) : null;
  // Zahl nur, wenn die Frist noch kommt oder verpasst ist und noch etwas offen sein kann — eine erledigte alte Frist ist Geschichte.
  const fristZeigen = fristAb && (!fristAb.vorbei || fristVorbei);
  const erledigteGaenge = GAENGE.filter((g) => gangErledigt(g.id, gespeicherteHaken(), bh)).length;
  const gaengeBegonnen = Object.keys(bh).length > 0;

  // Gesundheit (10.11.2026): Bereitschaft wie das Kapitel Notfall, Franchise-Stand wie die KVG-Seite (Reiter Franchise).
  const bereit = bereitschaft(data);
  const frJahr = new Date().getFullYear();
  const frStand = franchiseStand(data);

  // Arbeit (10.11.2026): dieselbe Lage wie das Lohn-Barometer (lohnLage) — Zahl nur, wenn auch der Balken eine Lage zeigt.
  const lohn = lohnLage(data);
  const ls = lohn.state;
  const lohnHinweise = lohn.vergleichbar ? [
    ls.geschaetzt ? t('instrumente.lohnGeschaetzt') : null,
    ls.partTime ? t('lohnEinordnung.fulltimeNote') : null,
    ls.mlBreached ? t('instrumente.lohnUnterMindestlohn') : null,
  ].filter(Boolean) : [];

  // Arbeit — Dienstjahre (OR 335b/335c, utils/arbeitsverhaeltnis.js) und Pensum (Wochenstunden wie das Lohn-Barometer).
  const arbeit = data?.ausbildung || {};
  const dienst = dienstLage(arbeit.employmentStart);
  // Pensum und Ferien (neue Felder 10.11.2026): je eine Rechnung in utils/arbeitsverhaeltnis.js (11.11.2026).
  const pensum = pensumLage(arbeit.workHoursPerWeek);
  const ferien = ferienLage(arbeit.ferienTageJahr, arbeit.ferienTageBezogen);

  // Basis (10.11.2026, Stebler Studios «alle drei»): Ausweis aus dem Lebensordner (Dokument type 'id' mit Ablaufdatum),
  // Referenzalter aus dem Geburtsdatum (referenzalterMonate, AHV 21), Grundordnung wie die Fortschritts-Karte (grundordnung).
  const ausweise = (Array.isArray(dokumente) ? dokumente : []).filter((d) => d && d.type === 'id' && /^\d{4}-\d{2}-\d{2}/.test(String(d.expiryDate || '')));
  const ausweis = ausweise.map((d) => String(d.expiryDate).slice(0, 10)).sort()[0] || null;
  const ausweisAb = ausweis ? fristAbstand(ausweis) : null;
  const referenz = bisReferenzalter(data?.basis);
  const refAlter = referenz ? (referenz.referenzMonate % 12
    ? t('instrumente.referenzAlterMonate', { jahre: Math.floor(referenz.referenzMonate / 12), monate: referenz.referenzMonate % 12 })
    : String(referenz.referenzMonate / 12)) : '';

  const tiles = [
    {
      key: 'tacho', name: t('instrumente.tacho'), sub: kreuzSub,
      // Gemeinsames System (10.11.2026): Bild · grosse Zahl · ein Satz. Betrag über betrag() → Sichtschutz greift.
      ...(vorschlag.art === 'passt' || vorschlag.art === 'wechsel' ? {
        zahl: { wert: chfBetrag(vorschlag.franchise), einheit: '' },
        satz: vorschlag.art === 'passt' ? kreuzSub
          : t(vorschlag.polster ? 'instrumente.kreuzWechselPolsterKurz' : 'instrumente.kreuzWechselKurz', { jahr: franchiseOpt?.praemienJahr || '' }),
      } : {}),
      glyph: kreuzKlein ? h(KreuzKlein, { palette, st: kreuzKlein }) : null,
      onClick: () => onNavigate('praemien'),
    },
    // Nur in der Wechselzeit eine Kachel; sonst fehlt sie ganz (kein Druck ohne Anlass).
    ...(wechselAb ? [{
      key: 'wechselfrist', name: t('instrumente.wechselfrist'),
      zahl: wechselAb.tage === 0 ? { wert: t('behördenStatus.today'), einheit: '' }
        : { wert: String(wechselAb.n), einheit: t('instrumente.' + wechselAb.einheit + (wechselAb.n === 1 ? 'Eins' : '')) },
      satz: t('instrumente.wechselfristSatz'),
      sub: t('instrumente.wechselfristSatz'),
      glyph: h(Kalenderblatt, { iso: wechsel.iso, palette, locale: blattLocale }),
      onClick: () => onNavigate('kvgwechsel'),
    }] : []),
    {
      key: 'steuerfrist', name: t('instrumente.steuerfrist'),
      ...(fristZeigen ? {
        zahl: fristAb.tage === 0 ? { wert: t('behördenStatus.today'), einheit: '' }
          : { wert: String(fristAb.n), einheit: t('instrumente.' + fristAb.einheit + (fristAb.n === 1 ? 'Eins' : '')) },
        satz: t(fristVorbei ? 'instrumente.steuerfristVorbeiSatz' : 'instrumente.steuerfristSatz'),
      } : {}),
      sub: fristIso ? t('dashboard.glanceNoDeadline') : setup,
      glyph: fristZeigen ? h(Kalenderblatt, { iso: fristIso, palette, locale: blattLocale, vorbei: fristVorbei }) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('behoerden')),
    },
    {
      key: 'gaenge', name: t('instrumente.gaenge'),
      ...(gaengeBegonnen ? {
        zahl: { wert: erledigteGaenge + '/' + GAENGE.length, einheit: '' },
        satz: t('instrumente.gaengeSatz'),
      } : {}),
      sub: setup,
      // Dasselbe Gemeindehaus wie im Kapitel, klein 64 (Bauplan Behörden 21.11.2026; vorher ein Kästchen je Gang).
      glyph: h(Gemeindehaus, { palette, erledigt: erledigteGaenge, total: GAENGE.length, farbe: bereichFillColor('behoerden', palette.bg === DARK_PALETTE.bg) || palette.mid, groesse: 'klein' }),
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('behoerden')),
    },
    {
      key: 'bereit', name: t('instrumente.bereit'),
      zahl: { wert: bereit.erledigt + '/' + bereit.gesamt, einheit: '' },
      satz: t('instrumente.bereitSatz'),
      sub: setup,
      glyph: h(HerzPuls, { palette, lagen: lagenStand(data), groesse: 'klein' }),
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('notfall')),
    },
    {
      key: 'franchise', name: t('instrumente.franchise'),
      ...(frStand ? {
        zahl: frStand.franchiseOffen > 0
          ? { wert: chfBetrag(frStand.franchiseVerbraucht), einheit: t('instrumente.franchiseVon', { franchise: zahl(frStand.franchise) }) }
          : { wert: chfBetrag(frStand.franchise), einheit: '' },
        satz: t(frStand.franchiseOffen > 0 ? 'instrumente.franchiseSatz' : 'instrumente.franchiseErreichtSatz', { jahr: frJahr }),
      } : {}),
      sub: setup,
      glyph: frStand ? h(FranchiseThermometer, { palette, stand: frStand, groesse: 'klein' }) : null,
      onClick: () => onNavigate('kvg', undefined, 'franchise'),
    },
    {
      key: 'lohn', name: t('instrumente.lohn'),
      ...(lohn.vergleichbar ? {
        zahl: { wert: lohnLageWert(ls), einheit: '' },
        satz: t('instrumente.lohnSatz', { jahr: LOHN_REFERENZ.jahr }),
        mehr: lohnHinweise,
      } : {}),
      sub: lohn.sperre ? t('instrumente.lohnKeinVergleich') : setup,
      glyph: lohn.vergleichbar ? h(LohnKlein, { palette, state: ls, fillColor: bereichFillColor('arbeit', palette.bg === DARK_PALETTE.bg) || palette.sand }) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('ausbildung')),
    },
    {
      key: 'dienst', name: t('instrumente.dienst'),
      ...(dienst ? {
        zahl: dienst.jahre >= 1
          ? { wert: String(dienst.jahre), einheit: t(dienst.jahre === 1 ? 'instrumente.jahrEins' : 'instrumente.jahre') }
          : { wert: String(dienst.monate), einheit: t('instrumente.' + (dienst.monate === 1 ? 'monateEins' : 'monate')) },
        satz: arbeit.employer ? t('instrumente.dienstSatzBei', { employer: String(arbeit.employer) }) : t('instrumente.dienstSatz'),
        // Fachprüfung 10.11.2026: Lehrvertrag hat eigene Regeln (OR 344a, 346); eine vertraglich längere Probezeit
        // (bis 3 Monate, OR 335b Abs. 2) braucht in Monat 2 und 3 einen Hinweis.
        mehr: istLernend(data?.finanzen) ? [t('instrumente.dienstLehre')]
          : dienst.inProbezeit ? [t('instrumente.dienstProbezeit')]
          : [t(dienst.kuendigungsfristMonate === 1 ? 'instrumente.dienstFristEins' : 'instrumente.dienstFrist', { n: dienst.kuendigungsfristMonate }),
            ...(dienst.monate < 3 ? [t('instrumente.dienstProbezeitLaenger')] : [])],
      } : {}),
      sub: setup,
      glyph: dienst ? miniJahresringe(palette, dienst.jahre, arbeitGroesse, arbeitFarbe) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('ausbildung')),
    },
    {
      key: 'pensum', name: t('instrumente.pensum'),
      ...(pensum ? {
        zahl: { wert: zahl(pensum.stunden, { hoechstens: 1 }), einheit: t('instrumente.stunden') },
        satz: t('instrumente.pensumSatz'),
        // Fachprüfung 10.11.2026: 40 Std. ist die Rechenbasis des Lohnvergleichs (BFS), nicht «die» Vollzeit — ab 100 % «Vollzeit».
        mehr: [pensum.vollzeit
          ? t('instrumente.pensumVollzeit', { basis: pensum.basis })
          : t('instrumente.pensumAnteil', { pct: pensum.prozent, basis: pensum.basis })],
      } : {}),
      sub: setup,
      glyph: pensum ? miniPensum(palette, pensum.anteil, arbeitGroesse, arbeitFarbe) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('ausbildung')),
    },
    {
      key: 'ferien', name: t('instrumente.ferien'),
      ...(ferien ? {
        zahl: ferien.offen != null
          ? { wert: zahl(ferien.offen, { hoechstens: 1 }), einheit: t(ferien.offen === 1 ? 'instrumente.tageEins' : 'instrumente.tage') }
          : { wert: zahl(ferien.jahr, { hoechstens: 1 }), einheit: t('instrumente.tage') },
        satz: t(ferien.offen != null ? 'instrumente.ferienOffenSatz' : 'instrumente.ferienJahrSatz'),
        mehr: [t('instrumente.ferienMinimum')],
      } : {}),
      sub: setup,
      glyph: ferien ? miniFerien(palette, ferien.anteilBezogen, arbeitGroesse, arbeitFarbe) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('ausbildung')),
    },
    {
      key: 'ausweis', name: t('instrumente.ausweis'),
      ...(ausweisAb ? {
        zahl: ausweisAb.tage === 0 ? { wert: t('behördenStatus.today'), einheit: '' }
          : { wert: String(ausweisAb.n), einheit: t('instrumente.' + ausweisAb.einheit + (ausweisAb.n === 1 ? 'Eins' : '')) },
        satz: t(ausweisAb.vorbei ? 'instrumente.ausweisAbgelaufenSatz' : 'instrumente.ausweisSatz'),
      } : {}),
      sub: setup,
      glyph: ausweisAb ? h(Kalenderblatt, { iso: ausweis, palette, locale: blattLocale, vorbei: ausweisAb.vorbei }) : null,
      onClick: () => onNavigate('tresor'),
    },
    {
      key: 'referenz', name: t('instrumente.referenz'),
      ...(referenz && !referenz.erreicht ? {
        zahl: referenz.jahre >= 1
          ? { wert: String(referenz.jahre), einheit: t(referenz.jahre === 1 ? 'instrumente.jahrEins' : 'instrumente.jahre') }
          : { wert: String(referenz.restMonate), einheit: t('instrumente.' + (referenz.restMonate === 1 ? 'monateEins' : 'monate')) },
        satz: t('instrumente.referenzSatz', { alter: refAlter }),
        mehr: data?.basis?.gender ? [] : [t('instrumente.referenzOhneGeschlecht')],
      } : {}),
      sub: referenz?.erreicht ? t('instrumente.referenzErreicht') : setup,
      glyph: referenz && !referenz.erreicht ? miniLebensweg(palette, 1 - referenz.monate / referenz.referenzMonate) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('basis')),
    },
    {
      key: 'grundordnung', name: t('instrumente.grundordnung'),
      ...(grundordnungStand && grundordnungStand.total > 0 ? {
        zahl: { wert: grundordnungStand.filled + '/' + grundordnungStand.total, einheit: '' },
        satz: t('instrumente.grundordnungSatz'),
      } : {}),
      sub: setup,
      glyph: grundordnungStand && grundordnungStand.total > 0 ? miniGrundmauer(palette, grundordnungStand.filled, grundordnungStand.total) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('basis')),
    },
    {
      // Bis 25.09.2026 stand hier der Leistungs-Kompass — er ist jetzt Kopf der Leistungsliste.
      key: 'steuer', name: t('instrumente.steuer'),
      ...(steuerGanz && !quellensteuer ? {
        zahl: { wert: '≈ ' + chfBetrag(steuerGanz.total), einheit: '' },
        satz: t('instrumente.steuerSatz'),
        mehr: steuerSaetze.slice(1),
      } : {}),
      sub: quellensteuer ? t('instrumente.steuerQuelle')
        : steuerGanz ? steuerSaetze.map((z, i) => h('span', { key: i, style: { display: 'block', marginTop: i ? '2px' : 0, color: i ? palette.soft : palette.mid } }, z))
          : bundessteuer != null ? t('instrumente.steuerBetrag', { value: zahl(bundessteuer) }) : setup,
      glyph: miniSaeule(palette, t, {
        betragJahr: quellensteuer ? null : bundessteuer, verheiratet: giltAlsVerheiratet(data?.basis?.maritalStatus),
        bundAnteil: steuerGanz ? steuerGanz.bund / steuerGanz.total : null, titelText: steuerGanz ? steuerSaetze.join(' ') : null,
      }),
      onClick: () => (steuerGanz ? onNavigate('chapter', CHAPTER_KEYS.indexOf('finanzen')) : onNavigate('tax')),
    },
    {
      key: 'tank', name: t('instrumente.tank'),
      // Seit 10.11.2026 die Monate gross (wie zuoberst auf der Übersicht), statt «4.7 Monate Reserve» klein.
      zahl: tank.mode === 'months' && tank.level !== 'empty'
        ? { wert: zahl(tank.months, { hoechstens: 1 }), einheit: t(tank.months === 1 ? 'instrumente.tankMonat' : 'instrumente.tankMonate') } : null,
      satz: t('instrumente.tankSatz'),
      sub: tank.mode === 'months' ? t('instrumente.tankMonths', { months: tank.months }) : setup,
      glyph: h(ReserveTank, { palette, t, savings: tank.savings, monthlyExpenses: tank.monthlyExpenses || 0, groesse: 'klein' }),
      onClick: () => onNavigate('finanzuebersicht'),
    },
    {
      key: 'wohnkosten', name: t('instrumente.wohnkosten'),
      ...(wohnR.anteil != null ? {
        zahl: { wert: zahl(wohnR.anteil, { hoechstens: wohnR.ueberDrittel && Math.round(wohnR.anteil) === 33 ? 1 : 0 }) + ' %', einheit: '' },
        satz: t(wohnkostenSatzKey(wohnR)),
        mehr: [t('instrumente.wohnkostenDrittel')],
      } : {}),
      sub: wohnR.kosten > 0 ? t('instrumente.wohnkostenOhneEinkommen') : setup,
      glyph: wohnR.kosten > 0 ? h(DrittelHaus, { palette, anteil: wohnR.anteil, ueberDrittel: wohnR.ueberDrittel, mitPartner: wohnR.mitPartner, fuell: wohnFarbe, groesse: 'klein' }) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('wohnen')),
    },
    {
      key: 'miete', name: t('instrumente.miete'),
      ...(mietLage ? {
        zahl: { wert: mietLage.richtung === 'Equal' ? '≈ 0 %' : (mietLage.pct > 0 ? '+' : '−') + Math.abs(mietLage.pct) + ' %', einheit: '' },
        satz: t('instrumente.mieteSatz', { year: mietVergleich.year }),
        mehr: mietHinweise,
      } : {}),
      sub: wohnR.eigentum ? t('instrumente.mieteEigentum') : setup,
      glyph: mietVergleich ? h(Vergleichshaus, { palette, lage: { netto: wohnR.netto, vergleich: mietVergleich, lage: mietLage }, fuell: wohnFarbe, groesse: 'klein' }) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('wohnen')),
    },
    {
      key: 'schild', name: t('instrumente.schild'),
      ...(netz.st.touched && netzZahl.total > 0 ? {
        zahl: { wert: netzZahl.covered + '/' + netzZahl.total, einheit: '' },
        satz: t('instrumente.schildSatz'),
      } : {}),
      sub: netz.st.touched ? t('instrumente.schildCount', { covered: netzZahl.covered, total: netzZahl.total }) : setup,
      glyph: netz.st.touched ? h(NetzSchild, { palette, t, versicherungen: v, ...netzOpts, groesse: 'klein' }) : null,
      onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('versicherungen')),
    },
  ];

  // Kachel in der Farbe ihres Kapitels (Farb-Durchgang 21.12.2026, Stebler Studios: Füllung A «Hauch», Rand «als Hauch»).
  // Deckend (Regel G), nur getönt: Fläche hell 8 % / dunkel 12 % Kapitelfarbe, Rand 35 % / 40 %. Kontraste in
  // docs/design/farbe-ecken-motion-2026-12-21.html (Text hell ≥ 13:1, dunkel ≥ 8.7:1; leise ≥ 5.3:1 / ≥ 4.6:1).
  const dunkel = palette.bg === DARK_PALETTE.bg;
  const ton = (key, anteil) => {
    const f = chapterColor(KACHEL_KAPITEL[key], dunkel);
    return f ? 'color-mix(in srgb, ' + f + ' ' + anteil + '%, ' + palette.surface + ')' : null;
  };
  const kachelFlaeche = (key, hover) => ton(key, dunkel ? (hover ? 18 : 12) : (hover ? 14 : 8)) || (hover ? palette.up : 'transparent');
  const kachelRand = (key, hover) => ton(key, dunkel ? (hover ? 60 : 40) : (hover ? 55 : 35)) || palette.border + '44';

  // F7-D10: in der Kapitel-Zeile nur die Kacheln dieses Kapitels, ohne Titel.
  const kacheln = nur ? nur.map((k) => tiles.find((x) => x.key === k)).filter(Boolean) : tiles;
  const titel = h(PanelTitle, {
    palette,
    style: eingebettet
      ? { margin: 0, fontSize: text.sm, fontWeight: weight.semi, color: palette.text }
      : { margin: '0 0 ' + space.xs + 'px 0' },
  }, t('instrumente.title'));

  return h('div', { style: nur ? { padding: '4px 0 ' + space.sm + 'px' } : eingebettet ? { marginTop: space.lg + 'px' } : { marginBottom: space['2xl'] + 'px' } },
    // Eingebettet: Titel ohne Einleitung — die Finanz-Übersicht steht als Karte direkt darüber.
    nur ? null : eingebettet ? h('div', { style: { marginBottom: space.sm + 'px' } }, titel) : titel,
    !eingebettet && !nur && h('p', { style: { fontSize: text.sm, color: palette.mid, margin: '0 0 ' + space.md + 'px 0', lineHeight: leading.relaxed } }, t('instrumente.intro')),
    // Festes 2-Spalten-Raster: bei genau vier Instrumenten ergibt das ein ruhiges
    // 2×2 statt eines verwaisten 3+1 (auto-fit liess bei ~570 px drei Kacheln zu).
    h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space.sm + 'px' } },
      kacheln.map((tile, i) => h('button', {
        key: tile.key,
        onClick: tile.onClick,
        // Bewegung B «Ruhige Feder» (21.12.2026): erscheint nacheinander, gibt beim Drücken nach (tokens.css, .mp-kachel).
        className: 'mp-kachel','data-kachel-kapitel': KACHEL_KAPITEL[tile.key] || '',
        ...(tile.zahl ? { 'aria-label': tile.name + ': ' + tile.zahl.wert + (tile.zahl.einheit ? ' ' + tile.zahl.einheit : '') + '. ' + tile.satz + (tile.mehr && tile.mehr.length ? '. ' + tile.mehr.join(' ') : ''), title: tile.name } : {}),
        style: {
          // Die Säule trägt mehrere Sätze: In der Finanzen-Zeile hat jede Kachel die ganze Breite, sonst brechen sie auf dem Handy in viele kurze Zeilen.
          ...(nur?.includes('steuer') || (zuhause && ARBEIT_GROSS.includes(tile.key)) ? { gridColumn: '1 / -1' } : {}),
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          padding: space.md + 'px', background: kachelFlaeche(tile.key, false), color: palette.text,
          border: '1px solid ' + kachelRand(tile.key, false), borderRadius: radius.md,
          cursor: 'pointer', fontFamily: 'inherit', textAlign: 'center', '--mp-i': i,
          transition: 'background ' + duration.normal + 'ms ' + ease + ', border-color ' + duration.normal + 'ms ' + ease + ', transform ' + duration.fast + 'ms var(--mp-ease-feder)',
        },
        onMouseEnter: (e) => { e.currentTarget.style.background = kachelFlaeche(tile.key, true); e.currentTarget.style.borderColor = kachelRand(tile.key, true); },
        onMouseLeave: (e) => { e.currentTarget.style.background = kachelFlaeche(tile.key, false); e.currentTarget.style.borderColor = kachelRand(tile.key, false); },
      },
        // Spiegel Startseite: ein Behälter, eine Breite für alle Instrumente (INSTRUMENT_GROESSE.klein, Brand Book «Instrumente»).
        h('div', { 'data-instrument-glyph': tile.key, style: zuhause && ARBEIT_GROSS.includes(tile.key)
          ? { width: '100%', maxWidth: INSTRUMENT_GROESSE.gross + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center' }
          : { width: INSTRUMENT_GROESSE.klein + 'px', minHeight: INSTRUMENT_GROESSE.klein + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center' } }, tile.glyph),
        // Grosse Zahl (10.11.2026, zuerst beim Tank): eine Stufe unter der Karte zuoberst (2xl statt 3xl),
        // damit dort die lauteste Stelle bleibt. Mit Zahl entfällt der kleine Satz — er sagte dasselbe.
        tile.zahl && h('div', { 'data-instrument-zahl': tile.key, style: { display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: space.xs + 'px', flexWrap: 'wrap' } },
          h('span', { style: { fontSize: text['2xl'], fontWeight: weight.semi, lineHeight: 1.1, color: palette.text, fontVariantNumeric: 'tabular-nums' } }, tile.zahl.wert),
          tile.zahl.einheit && h('span', { style: { fontSize: text.sm, color: palette.mid } }, tile.zahl.einheit)),
        // Mit Zahl: ein Satz, was sie bedeutet, statt des Namens (Skizze 10.11.2026, «ja super genau so»).
        // Der Name bleibt im aria-label/title, damit das Instrument benannt ist.
        tile.zahl
          ? h('div', { style: { fontSize: text.sm, color: palette.mid, lineHeight: leading.normal } }, tile.satz)
          : h('div', { style: { fontSize: text.sm, fontWeight: weight.medium } }, tile.name),
        // Dunkel auf dem Hauch: `soft` hätte nur 4.05–4.46:1, `mid` hält ≥ 4.62:1 (21.12.2026).
        tile.zahl && tile.mehr && tile.mehr.length > 0 && h('div', { style: { fontSize: text.xs, color: dunkel ? palette.mid : palette.soft, lineHeight: leading.normal } },
          tile.mehr.map((z, i) => h('span', { key: i, style: { display: 'block', marginTop: i ? '2px' : 0 } }, z))),
        !tile.zahl && h('div', { style: { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal } }, tile.sub)
      ))
    )
  );
};

export default InstrumentePanel;
