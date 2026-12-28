import React, { useState } from 'react';
import { text, weight, space, leading, visuallyHiddenStyle } from '../../config/tokens.js';
import { bereichFillColor } from '../../data/lebensbereiche.js';
import { CHAPTER_KEYS } from '../../config/constants.js';
import { BRANCHENLOHN } from '../../data/branchenLohn.js';
import { LOHN_REFERENZ } from '../../data/lohnEinordnung.js';
import { zahl, betrag, PROZENT } from '../../utils/geld.js';
import { linkStil, auswahlStil } from '../../components/PrimaryButton.jsx';
import { lohnLage, lohnLageWert, lohnBasisHinweis, LohnMindestlohnZeilen, LohnSoGerechnet } from '../../components/LohnEinordnung.jsx';
import { Belege } from '../../components/Belege.jsx';
import { FadenWeg } from '../../components/Faden.jsx';
import { istLernend } from '../../utils/anstellung.js';
import { treppeLage, ferienLage, pensumLage, feiertagDatum, stundenlohnLage, ueberStelleVersichert } from './rechnung.js';
import { Meterstab, Treppe, Sonne, Jahreskalender } from './bilder.jsx';
import { Icon } from '../../IconSystem.jsx';
import { KantonsVergleich } from '../behoerden/behoerden.js';
import { arbeitsKanton } from '../../data/lohnCheck.js';
import { FEIERTAGE, FEIERTAGE_JAHR } from '../../data/feiertage.js';
import { getCantonName } from '../../config/kantonPLZ.js';

// Lebensbereich Ausbildung & Arbeit · der Ort (Bauplan Lebensbereich wie Wohnen und Behörden; Stebler Studios 29.11.2026).
// Entscheide (stebler-studios/analysen/2026-11-29-ausbildung-arbeit-bauplan.md): Lohn aufgeteilt — Finanzen fragt «Wie
// viel kommt herein?», hier «Ist mein Lohn fair?» mit Mindestlohn · drei Fragen, Pensum als Zeile unter dem Lohn ·
// Szene «Treppenhaus»: Meterstab (Lohn) · Treppe (Dienstjahre, Kündigungsfrist) · Sonne (Ferien). Runde 4/5 (29.11.2026,
// «a und b ist gut», «C1 und D1»): Meterstab mit allen Marken ohne Türrahmen, Sonne ohne Fenster, Kanton im Vergleich als
// Kacheln mit kleiner Karte wie bei Behörden, Rand mit den Zeichen der App.
//   1 Kopf: wo man arbeitet, gross; Funktion, seit wann, Pensum klein; «ändern ›» öffnet die Angaben zur Arbeit am Bild.
//   2 Szene: je Frage ein Bild, darunter die Zahl gross, was sie heisst, die Werte klein, die Erklärung zum Aufklappen.
//   3 Quellen in einer Zeile im Hausstil · 4 Kanton im Vergleich (Mindestlohn, Arbeitslosenquote) · 5 Rand mit Zeichen.
// Ersetzt im Kapitel das Lohn-Barometer (LohnImKapitel) und die drei kleinen Kacheln Dienstjahre · Ferien · Pensum.

const SPRACHE = { de: 'de-CH', fr: 'fr-CH', it: 'it-CH', en: 'en-GB', rm: 'de-CH' };
// Grösser (Stebler Studios 29.11.2026: «die Zahlen grösser oder?»), Wohnen und Behörden gleich («Ja, angleichen»).
const zahlStil = { fontSize: text['3xl'], fontWeight: weight.semi, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums' };
// Spaltenbreite wie Wohnen und Behörden (BILD 190), der Meterstab mit seinen Beschriftungen breiter. Alle drei Bilder stehen
// auf demselben Boden (HOCH); auf dem Telefon rutschen sie untereinander.
const BILD = 190;
const HOCH = 260;

const feldName = (t, k) => { const v = t('chapters.ausbildung.fields.' + k); return v && typeof v === 'object' ? v.label : v; };
// Gewählte Option eines Auswahlfelds im Klartext (z. B. «Bachelor»), oder leer.
const auswahlText = (t, k, wert) => { const v = t('chapters.ausbildung.fields.' + k); return (v && typeof v === 'object' && v.options && v.options[wert]) || ''; };
// Zahl gross, Einheit klein («2 Monate», «12 Tage»), wie unter den Bildern von Behörden.
const mitEinheit = (wert, einheit) => [String(wert), React.createElement('span', { key: 'e', style: { fontSize: text.sm, fontWeight: weight.normal } }, ' ' + einheit)];

// ── Szene · das Treppenhaus ─────────────────────────────────────────────────────────────────────────────────────────
// Drei Spalten auf einem Boden: Meterstab · Treppe · Sonne. Unter jedem Bild genau eine Hauptzahl.
export const AusbildungTreppenhaus = ({ palette, t, lohn, treppe, ferien, pensum, isDarkMode, lang = 'de', unterLohn = null, unterTreppe = null, unterFerien = null, branche = null, leerWege = {}, stunde = null, lohnFaden = null }) => {
  const h = React.createElement;
  const farbe = bereichFillColor('arbeit', isDarkMode) || palette.sand;
  const loc = SPRACHE[lang] || 'de-CH';
  const boden = { height: HOCH + 'px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', borderBottom: '1px solid ' + palette.mid };
  const spalte = (teil, breite = BILD) => ({ 'data-teil': teil, style: { flex: '0 1 ' + breite + 'px', minWidth: 0, display: 'flex', flexDirection: 'column', marginBottom: space.md + 'px' } });
  const zahlDiv = (key, wert) => h('div', { 'data-instrument-zahl': key, style: { ...zahlStil, color: palette.text, marginTop: space.xs + 'px', overflowWrap: 'anywhere' } }, wert);
  const bezug = (s, teil) => s && h('div', { 'data-teil': teil, style: { fontSize: text.sm, color: palette.text, marginTop: '2px', lineHeight: leading.tight } }, s);
  const detail = (s, teil) => s && h('div', { 'data-teil': teil, style: { fontSize: text.xs, color: palette.mid, marginTop: '2px', lineHeight: leading.normal } }, s);
  const datum = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });

  // A · Lohn. Vergleichbar: Abstand zum Median; sonst der Hinweis, was fehlt (oder warum hier kein Vergleich steht).
  const s = lohn.vergleichbar ? lohn.state : null;
  const lohnHinweis = !lohn.state.show ? t('lohnEinordnung.empty')
    : lohn.sperre ? t('lohnEinordnung.sperre_' + lohn.sperre)
    : !lohn.vergleichbar ? t(lohnBasisHinweis(lohn.state).key, { hours: lohn.state.hoursPerWeek }) : null;
  const lohnWerte = s && [
    t((s.partTime || s.overFullTime) ? 'lohnEinordnung.yourWage40' : 'lohnEinordnung.yourWage', { amount: zahl(s.incomeVergleich) }),
    t('lohnEinordnung.median') + ': ' + betrag(s.median),
  ].join(' · ');
  const pensumZeile = pensum && (pensum.vollzeit ? t('instrumente.pensumVollzeit', { basis: pensum.basis }) : t('instrumente.pensumAnteil', { pct: pensum.prozent, basis: pensum.basis }));

  // B · Treppe. Lehre und Probezeit haben eigene Regeln (Texte der Kachel, fachgeprüft 10.11.2026).
  const fristZahl = treppe && !treppe.lehre && (treppe.inProbezeit ? mitEinheit(7, t('instrumente.tage')) : mitEinheit(treppe.fristMonate, t('instrumente.' + (treppe.fristMonate === 1 ? 'monateEins' : 'monate'))));
  const treppeDetail = treppe && [
    t(treppe.jahre === 0 ? 'ausbildungZuhause.treppeErstes' : treppe.jahre === 1 ? 'ausbildungZuhause.treppeJahrEins' : 'ausbildungZuhause.treppeJahre', { n: treppe.jahre, dienstjahr: treppe.dienstjahr }),
    treppe.naechsterWechsel && !treppe.lehre && t('ausbildungZuhause.naechsterWechsel', { datum: datum(treppe.naechsterWechsel.iso), n: treppe.naechsterWechsel.fristMonate }),
  ].filter(Boolean).join(' · ');

  return h('div', { 'data-teil': 'ausbildung-treppenhaus', style: { display: 'flex', alignItems: 'flex-start', gap: '0 ' + space.lg + 'px', flexWrap: 'wrap', margin: '0 0 ' + space.xs + 'px' } },
    // Frage A · Meterstab mit Bereichen, Grenzen, Median, Branche und Mindestlohn (Runde 4)
    h('div', spalte('treppenhaus-lohn', HOCH),
      h('div', { style: boden }, h('div', { style: { width: '100%', maxWidth: HOCH + 'px' } }, h(Meterstab, { palette, state: s, groesse: 'gross', fillColor: farbe,
        brancheLohn: branche?.lohn || null, referenz: LOHN_REFERENZ, betrag: (n) => zahl(n),
        beschriftung: {
          zonen: ['zoneLow', 'zoneLowerMid', 'zoneUpperMid', 'zoneHigh'].map((z) => t('lohnEinordnung.' + z)),
          spannen: [t('ausbildungZuhause.meterBis', { b: zahl(LOHN_REFERENZ.p10) }), zahl(LOHN_REFERENZ.p10) + '–' + zahl(s ? s.median : LOHN_REFERENZ.median),
            zahl(s ? s.median : LOHN_REFERENZ.median) + '–' + zahl(LOHN_REFERENZ.p90), t('ausbildungZuhause.meterAb', { b: zahl(LOHN_REFERENZ.p90) })],
          sie: t('ausbildungZuhause.meterSie'), auf100: t('ausbildungZuhause.meterAuf100'), median: t('lohnEinordnung.median'),
          mindestlohn: t('lohnEinordnung.mindestlohn'), branche: branche ? t('branche.' + branche.key) : '',
        } }))),
      s && zahlDiv('lohn', lohnLageWert(s)),
      s && bezug(t('lohnEinordnung.readout' + s.rel.charAt(0).toUpperCase() + s.rel.slice(1)), 'lohn-unter'),
      !s && bezug(lohnHinweis, 'lohn-hinweis'),
      !s && leerWege.lohn,
      detail(lohnWerte, 'lohn-detail'),
      // Stundenlohn (29.11.2026, «1 und 2 bauen»): der Mindestlohn gilt je Stunde. Bei Netto als Schätzung beschriftet.
      // Betrag gross (29.11.2026, «die Zahlen grösser»), die Erklärung klein darunter. Fachprüfung 29.11.2026: die Schätzung aus
      // Netto ist nicht rappengenau — ganze Franken, mit dem Weg zum genauen Vergleich.
      s && stunde && h('div', { 'data-teil': 'lohn-stunde', 'data-geschaetzt': stunde.geschaetzt ? 'ja' : 'nein', style: { marginTop: space.xs + 'px' } },
        h('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text, fontVariantNumeric: 'tabular-nums', lineHeight: leading.tight } },
          (stunde.geschaetzt ? '≈ ' : '') + t('ausbildungZuhause.vergleich.proStunde', { wert: stunde.geschaetzt ? zahl(Math.round(stunde.chf)) : zahl(stunde.chf, { stellen: 2 }) })),
        h('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: '2px', lineHeight: leading.normal } },
          t(stunde.geschaetzt ? 'ausbildungZuhause.stundeGeschaetzt' : 'ausbildungZuhause.stundeBrutto'))),
      detail(pensumZeile, 'pensum-zeile'),
      // F3 · der Lohn, wie er jeden Monat hereinkommt, steht bei Finanzen (Münzleiste).
      s && lohnFaden,
      s && h(LohnMindestlohnZeilen, { palette, t, state: s }),
      unterLohn),
    // Frage B · Treppe
    h('div', spalte('treppenhaus-treppe'),
      h('div', { style: boden }, h(Treppe, { palette, lage: treppe, groesse: 'gross', fillColor: farbe })),
      fristZahl && zahlDiv('dienst', fristZahl),
      treppe ? bezug(treppe.lehre ? t('instrumente.dienstLehre') : t(treppe.inProbezeit ? 'ausbildungZuhause.fristProbezeit' : 'ausbildungZuhause.fristSatz'), 'treppe-unter')
        : bezug(t('ausbildungZuhause.treppeLeer'), 'treppe-leer'),
      !treppe && leerWege.treppe,
      detail(treppeDetail, 'treppe-detail'),
      unterTreppe),
    // Frage C · die Sonne allein (Runde 4: ohne Fenster)
    h('div', spalte('treppenhaus-ferien'),
      h('div', { style: boden }, h('div', { style: { width: '160px' } }, h(Sonne, { palette, ferien }))),
      ferien && zahlDiv('ferien', mitEinheit(zahl(ferien.offen != null ? ferien.offen : ferien.jahr, { hoechstens: 1 }),
        t((ferien.offen != null ? ferien.offen : ferien.jahr) === 1 ? 'instrumente.tageEins' : 'instrumente.tage'))),
      ferien ? bezug(t(ferien.offen != null ? 'instrumente.ferienOffenSatz' : 'instrumente.ferienJahrSatz'), 'ferien-unter')
        : bezug(t('ausbildungZuhause.ferienLeer'), 'ferien-leer'),
      !ferien && leerWege.ferien,
      ferien && ferien.offen != null && detail(t('ausbildungZuhause.ferienDetail', { jahr: zahl(ferien.jahr, { hoechstens: 1 }), bezogen: zahl(ferien.bezogen, { hoechstens: 1 }) }), 'ferien-detail'),
      unterFerien)
  );
};

// ── Branchen am Meterstab ───────────────────────────────────────────────────────────────────────────────────────────
// Wie bisher im Kapitel (F7-K2-6, 27.10.2026): die eigene Branche steht als Strich am Meterstab, die übrigen sind zum
// Antippen; Branchen über dem eigenen Vergleichslohn hell, darunter neutral. Texte der Finanz-Übersicht, unverändert.
const BranchenWahl = ({ palette, t, eigene, gewaehlt, onWaehle, vergleichsLohn }) => {
  const h = React.createElement;
  const knopf = (b) => {
    const an = gewaehlt?.key === b.key;
    return h('button', {
      key: b.key, type: 'button', 'data-branche': b.key, 'aria-pressed': an ? 'true' : 'false', onClick: () => onWaehle(an ? null : b),
      style: { ...auswahlStil(palette, an), minHeight: '44px', padding: '0 ' + space.sm + 'px', fontSize: text.xs, fontWeight: weight.normal, whiteSpace: 'nowrap',
        ...(an ? {} : { background: vergleichsLohn >= b.lohn ? palette.sage + '30' : palette.border + '40', color: vergleichsLohn >= b.lohn ? palette.text : palette.mid }) },
    }, t('branche.' + b.key) + ' ’' + String(b.jahr).slice(2));
  };
  const andere = BRANCHENLOHN.filter((b) => b.key !== 'gesamt' && b.key !== eigene?.key).sort((a, b) => a.lohn - b.lohn);
  const reihe = (liste) => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: space.xs + 'px' } }, liste.map(knopf));
  const klein = { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal };
  return h('div', { 'data-teil': 'branchen-wahl', style: { marginTop: space.sm + 'px' } },
    h('div', { style: { ...klein, color: palette.text, marginBottom: space.xs + 'px' } }, t('finanzUebersicht.branchenvergleich')),
    eigene && h('div', { style: { display: 'flex', alignItems: 'center', gap: space.sm + 'px', flexWrap: 'wrap' } },
      h('span', { style: { ...klein, color: palette.text } }, t('finanzUebersicht.eigeneBranche')), knopf(eigene)),
    eigene && eigene.jahr !== LOHN_REFERENZ.jahr && h('div', { style: { ...klein, marginTop: '4px' } }, t('finanzUebersicht.brancheAltesJahr', { jahr: eigene.jahr })),
    h('details', { style: { marginTop: space.xs + 'px' } },
      h('summary', { style: { cursor: 'pointer', fontSize: text.xs, color: palette.sandDeep || palette.text, minHeight: '44px', display: 'flex', alignItems: 'center' } },
        t(eigene ? 'finanzUebersicht.andereBranchen' : 'finanzUebersicht.brancheVergleichen', { n: andere.length })),
      reihe(andere)),
    !eigene && h('div', { style: { ...klein, marginTop: '4px' } }, t('finanzUebersicht.brancheAngeben')),
    h('div', { style: { ...klein, marginTop: space.xs + 'px' } }, t('finanzUebersicht.branchenQuelle')));
};

// ── Feiertage am Arbeitsort ─────────────────────────────────────────────────────────────────────────────────────────
// Der dritte Vergleich (Stebler Studios 29.11.2026: Matrix «beides», hier «Ja, Feiertage bauen»): keine Karte und keine
// Rangfolge, sondern die Liste des eigenen Kantons (Daten: data/feiertage.js = Kantonsatlas, SECO Stand 2024). Wo der Kanton
// nicht einheitlich ist (FR, SO, AG, NE), steht keine Liste, nur der Hinweis; wo die Angabe nicht bestätigt ist (AI), ein
// Vorbehalt. Gezählt sind die dem Sonntag gleichgestellten Feiertage, nicht alle freien Tage.
export const AusbildungFeiertage = ({ palette, t, kanton, lang = 'de', heute = new Date(), angenommen = null }) => {
  const h = React.createElement;
  const f = kanton ? FEIERTAGE[kanton] : null;
  const klein = { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal, margin: space.xs + 'px 0 0' };
  const name = kanton ? getCantonName(kanton, t) : '';
  const titel = h('h3', { 'data-teil': 'feiertage-titel', style: { margin: 0, fontSize: text.sm, fontWeight: weight.semi, color: palette.text } },
    f ? t('ausbildungZuhause.feiertage.titel', { kanton: name }) : t('ausbildungZuhause.feiertage.titelOhne'));
  if (!f) return h('div', { 'data-teil': 'ausbildung-feiertage', 'data-feiertage': 'ohne-kanton' }, titel, h('p', { style: klein }, t('ausbildungZuhause.feiertage.ohneKanton')));
  const quelle = f.url.includes('seco.admin.ch') ? t('ausbildungZuhause.feiertage.quelleSeco', { url: f.url }) : t('ausbildungZuhause.feiertage.quelleKanton', { kanton: name, url: f.url });
  // Fachprüfung 29.11.2026: ohne erfassten Arbeitsort gilt der Wohnkanton nur als Annahme — das steht dabei (`angenommen`).
  return h('div', { 'data-teil': 'ausbildung-feiertage', 'data-feiertage': f.uneinheitlich ? 'uneinheitlich' : 'liste' },
    titel,
    angenommen,
    f.uneinheitlich
      ? h('p', { 'data-teil': 'feiertage-uneinheitlich', style: { ...klein, color: palette.text, fontSize: text.sm } }, t('ausbildungZuhause.feiertage.uneinheitlich', { kanton: name }))
      : h(React.Fragment, null,
        // J1 (Stebler Studios 30.11.2026, «J1 Jahreskalender»): das Jahr als Wandkalender, je Feiertag ein Punkt, vorbei grau,
        // der nächste umrandet, die Zahl darunter wie bei der Sonne. Ersetzt die Kalenderblätter von F1 (Runde 6): das blaue
        // Blatt bleibt den Fristen vorbehalten. Die Liste mit Datum steht darunter zum Aufklappen.
        (() => {
          const heuteIso = [heute.getFullYear(), String(heute.getMonth() + 1).padStart(2, '0'), String(heute.getDate()).padStart(2, '0')].join('-');
          const tage = f.liste.map((k) => ({ k, iso: feiertagDatum(k, FEIERTAGE_JAHR) }));
          const kommend = tage.filter((x) => x.iso && x.iso >= heuteIso);
          const naechster = kommend[0]?.k || null;
          const loc = SPRACHE[lang] || 'de-CH';
          return h(React.Fragment, null,
            h('div', { style: { maxWidth: '300px', marginTop: space.sm + 'px' } },
              h(Jahreskalender, { palette, tage, heuteIso, naechster, jahr: Number(FEIERTAGE_JAHR), locale: loc })),
            h('div', { 'data-teil': 'feiertage-anzahl', style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text, marginTop: space.xs + 'px' } },
              t(String(heute.getFullYear()) === String(FEIERTAGE_JAHR) ? 'ausbildungZuhause.feiertage.anzahlNoch' : 'ausbildungZuhause.feiertage.anzahl', { n: f.n26, jahr: FEIERTAGE_JAHR, m: kommend.length })),
            f.n !== f.n26 && h('p', { 'data-teil': 'feiertage-andere-jahre', style: klein }, t('ausbildungZuhause.feiertage.andereJahre', { n: f.n })),
            h('details', { 'data-teil': 'feiertage-aufklappen', style: { marginTop: space.xs + 'px' } },
              h('summary', { style: { cursor: 'pointer', minHeight: '44px', display: 'flex', alignItems: 'center', fontSize: text.sm, fontWeight: weight.semi, color: palette.goldDeep, listStyle: 'none' } },
                t('ausbildungZuhause.feiertage.listeAufklappen') + ' ›'),
              h('ul', { 'data-teil': 'feiertage-liste', role: 'list', style: { listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '2px' } },
                tage.map(({ k, iso }) => {
                  const vorbei = !!iso && iso < heuteIso;
                  const ist = k === naechster;
                  const datum = iso ? new Date(iso + 'T12:00:00').toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' }) : t('ausbildungZuhause.feiertage.ohneDatum');
                  // A11y-Prüfung 29.11.2026: «vorbei» als Text für Screenreader, sichtbar durchgestrichen; «nächster Feiertag» steht
                  // sichtbar dabei und fett. Nicht nur über die Farbe.
                  return h('li', { key: k, 'data-feiertag': k, 'data-vorbei': vorbei ? 'ja' : 'nein', ...(ist ? { 'data-naechster': 'ja' } : {}),
                    style: { display: 'flex', gap: space.sm + 'px', fontSize: text.sm, lineHeight: leading.normal, color: vorbei ? palette.mid : palette.text, fontWeight: ist ? weight.semi : weight.normal } },
                    h('span', { style: { minWidth: '11em', textDecoration: vorbei ? 'line-through' : 'none', color: vorbei ? palette.mid : palette.text } }, datum),
                    h('span', { lang, style: { color: vorbei ? palette.mid : palette.text, overflowWrap: 'anywhere' } }, t('feiertage.' + k),
                      ist && h('span', { style: { fontWeight: weight.normal, color: palette.text } }, ' · ' + t('ausbildungZuhause.feiertage.naechsterSr'))),
                    vorbei && h('span', { style: visuallyHiddenStyle }, t('ausbildungZuhause.feiertage.vorbeiSr')));
                }))));
        })()),
    !f.sicher && h('p', { 'data-teil': 'feiertage-unsicher', role: 'note', style: { ...klein, color: palette.text } }, t('ausbildungZuhause.feiertage.unsicher')),
    h('p', { 'data-teil': 'feiertage-erklaerung', style: klein }, t('ausbildungZuhause.feiertage.erklaerung')),
    h(Belege, { palette, t, zeile: quelle, style: { marginTop: space.xs + 'px' } }));
};

// ── Kapitel Ausbildung & Arbeit (Zuhause, gross) ────────────────────────────────────────────────────────────────────
// `angaben` (aus ChapterView, wie Wohnen und Behörden): { offen(k), umschalten(k), formular(k) }. Der Abschnitt Arbeit
// (Schlüssel 'employer': Arbeitgeber, Funktion, Branche, Stellenantritt, Stunden, Ferien) öffnet sein Formular am Bild.
export const AusbildungZuhause = ({ palette, t, ausbildung, allData, onNavigate, isDarkMode, lang = 'de', angaben = null, heute = new Date() }) => {
  const h = React.createElement;
  const d = ausbildung || {};
  const daten = { ...allData, ausbildung: d };
  // Ausprobieren (Runde 6, wie «andere Miete» bei Wohnen): ein anderer Bruttolohn im Monat, nur angesehen, nie gespeichert.
  const [probe, setProbe] = useState(null);
  // Arbeitsort (Mindestlohn und Feiertage gelten dort). Ohne Angabe: Wohnkanton, ausdrücklich als Annahme (Fachprüfung 29.11.2026).
  const ort = arbeitsKanton(allData);
  const lohnEcht = lohnLage(daten);
  const lohn = probe != null && lohnEcht.vergleichbar ? lohnLage({ ...daten, finanzen: { ...daten.finanzen, monthlyIncome: String(probe), incomeType: 'brutto' } }) : lohnEcht;
  // Lehrvertrag: eigene Regeln (OR 344a, 346), dieselbe Prüfung wie die Kachel (utils/anstellung.js).
  const lernend = istLernend(allData?.finanzen);
  const tl = treppeLage(d.employmentStart, heute);
  const treppe = tl && { ...tl, lehre: lernend };
  const ferien = ferienLage(d.ferienTageJahr, d.ferienTageBezogen);
  const pensum = pensumLage(d.workHoursPerWeek);
  const eigene = BRANCHENLOHN.find((b) => b.key !== 'gesamt' && b.key === d.branche) || null;
  const [branche, setBranche] = useState(undefined);
  const gewaehlt = branche === undefined ? eigene : branche;
  const loc = SPRACHE[lang] || 'de-CH';
  const satz = { fontSize: text.sm, color: palette.text, lineHeight: leading.normal, margin: 0 };
  const klein = { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal };

  const weg = (label, ziel, key) => onNavigate && h('button', {
    type: 'button', className: 'mp-link', 'data-weg': key, onClick: ziel,
    style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm, padding: 0, textAlign: 'left' },
  }, label + ' ›');
  // Fäden zu anderen Kapiteln (Stebler Studios 29.11.2026, «F1–F4», nach dem Muster von Wohnen ↔ Behörden #931): ein
  // kleines Zeichen des anderen Kapitels in dessen Farbe vor dem Weg, nur wo eine Angabe dazu passt.
  const faden = (teil, art, kapitel, label, ziel) => onNavigate && h(FadenWeg, { key: teil, palette, art, farbe: bereichFillColor(kapitel, isDarkMode) || palette.mid, label, onClick: ziel, teil });
  // `wofuer`: was geändert wird, für Screenreader (A11y-Prüfung 29.11.2026: fünfmal «ändern ›» war nicht unterscheidbar).
  const aendern = (wort = 'aendern', k = 'employer', wofuer = null) => angaben && !angaben.offen(k) && h('button', {
    type: 'button', className: 'mp-link', 'data-aendern': k, onClick: () => angaben.umschalten(k), ...(wofuer ? { 'aria-label': wofuer + ': ' + t('wohnenKopf.' + wort) } : {}),
    style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm, padding: 0, fontWeight: weight.semi, color: palette.sandDeep || palette.goldDeep, textDecoration: 'none' },
  }, t('wohnenKopf.' + wort) + ' ›');
  const formular = (k = 'employer') => angaben && angaben.offen(k) && h('div', { key: 'f-' + k, 'data-szene-formular': k, style: { margin: space.sm + 'px 0' } }, angaben.formular(k));

  // 1 · Kopf
  const arbeitgeber = String(d.employer || '').trim();
  const kleineZahl = (label, wert, teil) => h('div', { key: teil, 'data-kopf-teil': teil, style: { minWidth: 0 } },
    h('div', { style: { fontSize: text.xs, color: palette.mid, lineHeight: leading.tight } }, label),
    h('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text, fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' } }, wert));
  const seit = tl ? new Date(String(d.employmentStart).slice(0, 10) + 'T12:00:00').toLocaleDateString(loc, { month: 'long', year: 'numeric' }) : null;
  const kopf = h('div', { 'data-teil': 'ausbildung-kopf', style: { marginBottom: space.md + 'px' } },
    arbeitgeber && h('div', { 'data-teil': 'kopf-label', style: { fontSize: text.xs, color: palette.mid, lineHeight: leading.tight } }, feldName(t, 'employer')),
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: space.sm + 'px', flexWrap: 'wrap' } },
      h('div', { 'data-teil': 'kopf-arbeitgeber', style: { fontSize: text['2xl'], fontWeight: weight.semi, lineHeight: 1.15, color: palette.text, overflowWrap: 'anywhere' } },
        arbeitgeber || t('ausbildungZuhause.arbeitgeberOffen')),
      aendern(arbeitgeber ? 'aendern' : 'ergaenzen')),
    h('div', { style: { display: 'flex', gap: space.xs + 'px ' + space.lg + 'px', flexWrap: 'wrap', marginTop: space.sm + 'px' } },
      String(d.jobTitle || '').trim() && kleineZahl(feldName(t, 'jobTitle'), String(d.jobTitle).trim(), 'funktion'),
      seit && kleineZahl(feldName(t, 'employmentStart'), seit, 'seit'),
      pensum && kleineZahl(t('instrumente.pensum'), zahl(pensum.stunden, { hoechstens: 1 }) + ' ' + t('instrumente.stunden') + ' · ≈ ' + pensum.prozent + PROZENT, 'pensum')),
    formular());

  // 2 · Erklärungen am Bild (<details> wie bei Wohnen und Behörden)
  const erklaerung = (teil, titel, ...inhalt) => h('details', { 'data-teil': teil, style: { marginTop: space.xs + 'px' } },
    h('summary', { style: { cursor: 'pointer', minHeight: '44px', display: 'flex', alignItems: 'center', fontSize: text.sm, fontWeight: weight.semi, color: palette.goldDeep, listStyle: 'none' } }, titel + ' ›'),
    h('div', { style: { paddingBottom: space.xs + 'px' } }, ...inhalt));
  const s = lohn.vergleichbar ? lohn.state : null;
  const unterLohn = s && h(LohnSoGerechnet, { palette, t, state: s, data: daten, lage: lohn, titel: t('ausbildungZuhause.lohnMehr') + ' ›',
    kinder: h(BranchenWahl, { palette, t, eigene, gewaehlt, onWaehle: setBranche, vergleichsLohn: s.incomeVergleich }) });
  const unterTreppe = treppe && erklaerung('treppe-erklaerung', t('ausbildungZuhause.treppeMehr'),
    h('p', { style: satz }, treppe.lehre ? t('instrumente.dienstLehre')
      : treppe.inProbezeit ? t('instrumente.dienstProbezeit')
      : t(treppe.fristMonate === 1 ? 'instrumente.dienstFristEins' : 'instrumente.dienstFrist', { n: treppe.fristMonate })),
    !treppe.lehre && treppe.jahre === 0 && h('p', { style: { ...klein, margin: space.xs + 'px 0 0' } }, t('instrumente.dienstProbezeitLaenger')),
    h('p', { style: { ...klein, margin: space.xs + 'px 0 0' } }, t('ausbildungZuhause.treppeBild')));
  const unterFerien = ferien && erklaerung('ferien-erklaerung', t('ausbildungZuhause.ferienMehr'),
    h('p', { style: satz }, t('instrumente.ferienMinimum')),
    h('p', { style: { ...klein, margin: space.xs + 'px 0 0' } }, t('ausbildungZuhause.ferienBild')));

  // Ohne Angabe: der Weg zum Formular an Ort und Stelle (wie «ergänzen ›» bei Wohnen); fehlt beim Lohn die Einkommensart
  // oder der Betrag, führt er nach Finanzen, wo der Lohn eingetragen wird.
  const ergaenzen = (key) => angaben ? h('button', {
    type: 'button', className: 'mp-link', 'data-aendern': 'employer', 'data-leer-weg': key, onClick: () => angaben.umschalten('employer'),
    style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm, padding: 0, textAlign: 'left', fontWeight: weight.semi, color: palette.sandDeep || palette.goldDeep, textDecoration: 'none' },
  }, t('wohnenKopf.ergaenzen') + ' ›') : null;
  const lohnZuFinanzen = !lohn.state.show || (!lohn.sperre && !lohn.vergleichbar && lohnBasisHinweis(lohn.state).ziel === 'finanzen');
  const leerWege = {
    lohn: lohn.sperre ? null : lohnZuFinanzen ? weg(t('chapters.finanzen.short'), () => onNavigate('chapter', CHAPTER_KEYS.indexOf('finanzen')), 'lohn-zu-finanzen') : ergaenzen('lohn'),
    treppe: ergaenzen('treppe'),
    ferien: ergaenzen('ferien'),
  };

  const ortAnnahme = ort.angenommen && ort.kanton ? h('p', { 'data-teil': 'arbeitsort-annahme', style: { ...klein, margin: space.xs + 'px 0' } },
    t('ausbildungZuhause.arbeitsortAnnahme', { kanton: getCantonName(ort.kanton, t) }), ' ',
    weg(t('chapters.finanzen.short'), () => onNavigate('chapter', CHAPTER_KEYS.indexOf('finanzen')), 'arbeitsort-ergaenzen')) : null;
  return h('div', { 'data-teil': 'ausbildung-zuhause', style: { marginBottom: space.lg + 'px' } },
    kopf,
    h(AusbildungTreppenhaus, { palette, t, lohn, treppe, ferien, pensum, isDarkMode, lang, unterLohn, unterTreppe, unterFerien, branche: s ? gewaehlt : null, leerWege,
      lohnFaden: (Number(daten.finanzen?.monthlyIncome) || 0) > 0 ? faden('lohn-finanzen', 'muenze', 'finanzen', t('ausbildungZuhause.fadenLohn'), () => onNavigate('chapter', CHAPTER_KEYS.indexOf('finanzen'))) : null,
      stunde: lohn.vergleichbar ? stundenlohnLage(lohn.state, probe != null ? { ...daten.finanzen, monthlyIncome: String(probe), incomeType: 'brutto' } : daten.finanzen, arbeitsKanton(allData).kanton) : null }),
    // 3 · Quellen und der Weg zum Stundenlohn (dort der Mindestlohn je Stunde, mit Kantonskarte).
    h('div', { 'data-teil': 'treppenhaus-quellen', style: { marginTop: space.sm + 'px' } }, h(Belege, { palette, t, zeile: t('ausbildungZuhause.quellen') })),
    // Feiertage gleich unter der Szene (Runde 6, Stebler Studios 29.11.2026: «Gleich unter die Szene»), nah bei der Sonne der
    // Ferien; die Kantonskarten folgen danach.
    h('div', { style: { marginTop: space.md + 'px', borderTop: '1px solid ' + palette.border + '88', paddingTop: space.sm + 'px' } },
      h(AusbildungFeiertage, { palette, t, kanton: ort.kanton || '', lang, heute, angenommen: ortAnnahme })),
    // 4 · Kanton im Vergleich (C1, 29.11.2026): Kacheln mit kleiner Karte wie bei Behörden. Der Mindestlohn gilt am Arbeitsort.
    // Formen (29.11.2026): Häuschen nur bei Wohnen, Münzen nur bei der Steuer — hier die Waage (Zeichen des Mindestlohns)
    // und der Helm (Leitform des Kapitels), in Haselnuss.
    h('div', { 'data-teil': 'ausbildung-vergleich', style: { marginTop: space.md + 'px' } },
      h('h3', { 'data-teil': 'vergleich-titel', style: { margin: space.lg + 'px 0 ' + space.xs + 'px', fontSize: text.sm, fontWeight: weight.semi, color: palette.text } }, t('ausbildungZuhause.vergleich.titel')),
      ortAnnahme,
      // Mindestlohn als Münzen (Stebler Studios 30.11.2026, «wir nehmen die münzen oder?», «sieht vorerst besser aus»; vorher
      // die Waage), in Gold wie die Steuern bei Behörden («ok aber in gelb ..»).
      h(KantonsVergleich, { palette, t, kanton: ort.kanton || '', isDarkMode, ebenen: ['mindestlohn', 'alq'], formen: { mindestlohn: 'muenze', alq: 'helm' }, gross: true,
        texte: 'ausbildungZuhause.vergleich', ohneRang: ['mindestlohn'],
        // Die Atlastexte sind deutsch: Wörter aus den Übersetzungen, Zahlen aus dem Atlas.
        // Tessin (Fachprüfung 29.11.2026): der Satz hängt von der Branche ab (20.00–20.50, lohnCheck.js), 20.00 ist der untere Wert.
        wertText: (key, v, kt) => key !== 'mindestlohn' ? v.text : v.s === 1 ? t('ausbildungZuhause.vergleich.keinMindestlohn')
          : t(kt === 'TI' ? 'ausbildungZuhause.vergleich.proStundeAb' : 'ausbildungZuhause.vergleich.proStunde', { wert: (String(v.text).match(/\d+(?:\.\d+)?/) || [''])[0] }),
        spanneText: (key, sp) => key === 'mindestlohn'
          ? t(sp.s === 1 ? 'ausbildungZuhause.vergleich.ohneMindestlohn' : 'ausbildungZuhause.vergleich.mitMindestlohn', { n: (String(sp.text).match(/\d+/) || [''])[0] })
          : String(sp.text).replace(' bis ', ' ' + t('ausbildungZuhause.vergleich.bis') + ' ') }),
),
    // 5 · Ausprobieren (Runde 6, wie «andere Miete» bei Wohnen): der Meterstab oben folgt; nichts wird gespeichert.
    lohnEcht.vergleichbar && h('div', { 'data-teil': 'lohn-ausprobieren', style: { marginTop: space.md + 'px', borderTop: '1px solid ' + palette.border + '88', paddingTop: space.sm + 'px' } },
      h('h3', { style: { margin: 0, fontSize: text.sm, fontWeight: weight.semi, color: palette.text } }, t('ausbildungZuhause.probe.titel')),
      h('label', { htmlFor: 'ausbildung-probe', style: { display: 'block', fontSize: text.xs, color: palette.mid, marginTop: space.xs + 'px' } }, t('ausbildungZuhause.probe.label')),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: space.sm + 'px', flexWrap: 'wrap' } },
        // A11y-Prüfung 29.11.2026: Betrag als Wert ansagen, Hinweis verknüpfen, Sand dunkel (Kontrast), 44 px hoch; kein zweites aria-live.
        h('input', { id: 'ausbildung-probe', type: 'range', min: 3000, max: 13000, step: 50, value: probe ?? Math.round(lohnEcht.state.income / 50) * 50,
          'aria-valuetext': betrag(probe ?? Math.round(lohnEcht.state.income / 50) * 50), 'aria-describedby': 'ausbildung-probe-hinweis',
          onChange: (e) => setProbe(Number(e.target.value)), style: { flex: '1 1 200px', minHeight: '44px', accentColor: palette.sandDeep || palette.sand } }),
        h('span', { 'data-teil': 'probe-wert', style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text, fontVariantNumeric: 'tabular-nums' } },
          betrag(probe ?? Math.round(lohnEcht.state.income / 50) * 50)),
        probe != null && h('button', { type: 'button', className: 'mp-link', 'data-teil': 'probe-zurueck', onClick: () => setProbe(null),
          style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm, padding: 0 } }, t('ausbildungZuhause.probe.zurueck') + ' ›')),
      h('p', { id: 'ausbildung-probe-hinweis', style: { ...klein, margin: space.xs + 'px 0 0' } }, t('ausbildungZuhause.probe.hinweis'))),
    // 6 · Rand wie Wohnen (Runde 6, 29.11.2026): die eigenen Angaben mit Zeichen, je «ändern ›» am Ort. Die Wege zu anderen
    // Seiten stehen wie bei Wohnen unter «Passend». Zeichen nach Register (config/iconInventar.js, «eine Bedeutung = ein
    // Zeichen», wie Behörden #932): Ausbildung = Schulhut, Sprachen = Globus, Bewilligung = «Aufenthalt & Bewilligung»,
    // Arbeitgeber = Helm (Ast Arbeit); vorher «document» (ein Blatt) und «home» (Startseite).
    (() => {
      // Oben ausgerichtet wie bei Behörden #932 (Zeichen auf der Höhe des Titels).
      const randStueck = (teil, icon, titel, satzText, ...wege) => h('div', { key: teil, 'data-rand': teil, style: { display: 'flex', gap: space.sm + 'px', alignItems: 'flex-start', flex: '1 1 220px', minWidth: 0 } },
        // Der Spiegel trägt die Farbe seines Kapitels (wie bei Wohnen), die eigenen Angaben die Textfarbe.
        h('div', { 'aria-hidden': 'true', style: { flex: '0 0 auto', display: 'flex', marginTop: '2px', color: teil === 'ueber-stelle-versichert' ? (bereichFillColor('versicherungen', isDarkMode) || palette.text) : palette.text } }, h(Icon, { name: icon, size: 36 })),
        h('div', { style: { minWidth: 0 } },
          h('div', { style: { fontSize: text.body, fontWeight: weight.semi, color: palette.text, overflowWrap: 'anywhere' } }, titel),
          h('div', { style: { fontSize: text.sm, color: palette.mid, lineHeight: leading.normal, overflowWrap: 'anywhere' } }, satzText),
          h('div', { style: { display: 'flex', gap: space.md + 'px', flexWrap: 'wrap' } }, ...wege.filter(Boolean))));
      const leer = t('wohnenKopf.nochLeer');
      const abschluss = auswahlText(t, 'educationLevel', d.educationLevel);
      const schule = [String(d.schoolName || '').trim(), String(d.certifications || '').trim()].filter(Boolean).join(' · ');
      const sprachen = String(d.languages || '').trim();
      const bewilligung = auswahlText(t, 'workPermit', d.workPermit);
      const adresse = String(d.employerAddress || '').trim();
      const versichert = ueberStelleVersichert(allData?.versicherungen);
      return h(React.Fragment, null,
        h('div', { 'data-teil': 'ausbildung-rand', style: { display: 'flex', flexWrap: 'wrap', gap: space.md + 'px ' + space.xl + 'px', borderTop: '1px solid ' + palette.border + '88', paddingTop: space.sm + 'px', marginTop: space.md + 'px' } },
          randStueck('ausbildung', 'ausbildung', abschluss || feldName(t, 'educationLevel'), schule || leer,
            weg(t('ausbildungZuhause.rand.lebenslaufWeg'), () => onNavigate('cv'), 'cv'), aendern(abschluss || schule ? 'aendern' : 'ergaenzen', 'schoolName', feldName(t, 'educationLevel')),
            // F6 (Stebler Studios 30.11.2026, «Ja, Fäden bauen»): solange eine Ausbildung läuft, der Weg zu den Stipendien.
            // «Läuft» erkennt die App nur an der Lehre (Anstellungstyp «In Lehre», utils/anstellung.js); ein Studium ohne Stelle
            // ist nicht erfasst, darum dort kein Faden statt einer Vermutung.
            lernend && faden('stipendien', 'muenze', 'finanzen', t('nav.stipendien'), () => onNavigate('stipendien'))),
          randStueck('sprachen', 'globe', feldName(t, 'languages'), sprachen || leer, aendern(sprachen ? 'aendern' : 'ergaenzen', 'languages', feldName(t, 'languages'))),
          randStueck('bewilligung', 'ereignisBewilligung', feldName(t, 'workPermit'), bewilligung || leer, aendern(bewilligung ? 'aendern' : 'ergaenzen', 'employer', feldName(t, 'workPermit')),
            // F1 · mit einer Bewilligung (nicht bei Schweizer Bürgerrecht) der Weg zu Behörden.
            d.workPermit && d.workPermit !== 'swiss' && faden('bewilligung-behoerden', 'amt', 'behoerden', t('nav.bewilligung'), () => onNavigate('bewilligung')),
            // F2 · ohne Niederlassungsbewilligung (C) wird in der Regel Quellensteuer abgezogen (DBG Art. 83, Seite Quellensteuer).
            d.workPermit && !['swiss', 'c'].includes(d.workPermit) && faden('quellensteuer', 'muenze', 'finanzen', t('nav.quellensteuer'), () => onNavigate('quellensteuer'))),
          randStueck('arbeitgeber-adresse', 'helm', feldName(t, 'employerAddress'), adresse || leer, aendern(adresse ? 'aendern' : 'ergaenzen', 'employer', feldName(t, 'employerAddress')),
            // F7 (Stebler Studios 30.11.2026, «Immer zeigen»): der Weg zur EO steht bei der Stelle immer. Ein Feld «Kind
            // erwartet» gibt es nicht; die EO gilt neben Mutterschaft und Vaterschaft auch für Dienst, darum ohne Bedingung.
            faden('eo', 'schild', 'versicherungen', t('nav.eo'), () => onNavigate('eo'))),
          // Spiegel (29.11.2026, «1 und 2 bauen»), wie «Hausrat · Haftpflicht versichert» bei Wohnen: was die Stelle mitbringt,
          // nur Namen, der Weg führt zu Versicherungen & Vorsorge. Nur mit Angaben.
          versichert.length > 0 && randStueck('ueber-stelle-versichert', 'versicherungen', t('ausbildungZuhause.rand.versichertTitel'),
            versichert.map((k) => t('ausbildungZuhause.rand.versichert.' + k)).join(' · '),
            faden('zu-versicherungen', 'schild', 'versicherungen', t('chapters.versicherungen.title'), () => onNavigate('chapter', CHAPTER_KEYS.indexOf('versicherungen'))),
            // F5 (30.11.2026): mit einer Pensionskasse der Weg zum Vorsorge-Rechner (was die 2. Säule bringt).
            versichert.includes('bvg') && faden('vorsorge', 'schild', 'versicherungen', t('nav.vorsorge'), () => onNavigate('vorsorge')))),
        formular('schoolName'), formular('languages'));
    })());
};
