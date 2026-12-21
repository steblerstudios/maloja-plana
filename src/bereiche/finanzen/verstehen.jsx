import React from 'react';
import { text, weight, space, radius, leading } from '../../config/tokens.js';
import { bereichFillColor } from '../../data/lebensbereiche.js';
import { KARTEN } from '../../data/kantonskarten.js';
import { getCantonName } from '../../config/kantonPLZ.js';
import { Icon } from '../../IconSystem.jsx';
import { ExternerLink } from '../../components/ExternerLink.jsx';
import { ZUM_VERSTEHEN } from '../../components/ErklaerseiteLink.jsx';
import { Belege } from '../../components/Belege.jsx';
import { MuenzRang } from './bilder.jsx';

// Lebensbereich Finanzen · «Zum Verstehen» als Bild und «Kanton im Vergleich».
//   Erklärseiten  Kachel mit dem Seitenzeichen, das es in der App schon gibt (seite:sozialhilfe, seite:tax), Stebler Studios
//                 20.11.2026 («müssen abgebildet sein … im Münz-Design», B1).
//   Vergleich     Steuern bei 80'000 als Rangfolge aus Münzstapeln (Gold, wie der Steuerstapel im Ring; Behörden zeigt
//                 sie als Karte), Stebler Studios 29.11.2026 (Skizze docs/design/finanzen-set-bildarten-2.html, BAUPLAN-
//                 FINANZEN.md). Werte aus dem Kantonsatlas (src/data/kantonskarten.js), nicht neu gerechnet. Ersetzt die
//                 zwei Münz-Kachelkarten unter «Mehr dazu».
// Wird nur nachgeladen (React.lazy): die Atlas-Daten gehören nicht in die Startdatei (Wächter verstehenImWerkzeug).

const SEITEN_VIEW = { '/sozialhilfe/': 'sozialhilfe', '/steuern/': 'tax' };

export default function FinanzenVerstehen({ palette, t, isDarkMode }) {
  const h = React.createElement;
  const z = ZUM_VERSTEHEN.finanzen;
  const gold = bereichFillColor('finanzen', isDarkMode) || palette.gold;
  const titel = (schluessel) => h('h4', { style: { margin: space.md + 'px 0 ' + space.sm + 'px', fontSize: text.sm, fontWeight: weight.semi, color: palette.text } }, t(schluessel));
  const raster = (min) => ({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(' + min + 'px, 1fr))', gap: space.sm + 'px' });
  const kachel = ([href, name]) => h(ExternerLink, {
    key: href, t, href, hrefLang: 'de', lang: 'de',
    style: { display: 'flex', alignItems: 'center', gap: space.ms + 'px', minHeight: '64px', padding: space.sm + 'px ' + space.ms + 'px', border: '1px solid ' + palette.border, borderRadius: radius.md, color: palette.text, textDecoration: 'none', fontSize: text.sm, fontWeight: weight.medium },
  }, h('span', { 'aria-hidden': 'true', style: { color: gold, display: 'inline-flex' } }, h(Icon, { name: 'seite:' + (SEITEN_VIEW[href] || 'tax'), size: 40 })), name);
  // Die Karten stehen seit 21.11.2026 in der Szene unter «Mehr dazu» (wie die Kantonskarte bei Wohnen): FinanzenKarten.
  return h('section', { 'data-teil': 'zum-verstehen', 'data-bild': 'finanzen-verstehen', style: { marginTop: space.lg + 'px' } },
    titel('erklaerseite.zumVerstehen'),
    h('div', { style: raster(160) }, z.seiten.map(kachel)));
}

const zahlAus = (v) => Number(String(v ?? '').replace(/[’'\s%]/g, '').replace(',', '.'));
// Wie viele Kantone liegen höher, wie viele tiefer (ohne Wertung «gut/schlecht»).
export const rangLage = (werte, kanton) => {
  const ihr = werte[kanton];
  if (!Number.isFinite(ihr)) return null;
  const alle = Object.values(werte).filter(Number.isFinite);
  return { hoeher: alle.filter((n) => n > ihr).length, tiefer: alle.filter((n) => n < ihr).length, von: alle.length };
};
const rangSatz = (t, r) => {
  const ns = 'finanzenVergleich.';
  const oben = r.hoeher === 0 ? t(ns + 'hoechster') : t(r.hoeher === 1 ? ns + 'hoeherEins' : ns + 'hoeher', { n: r.hoeher, von: r.von });
  const unten = r.tiefer === 0 ? t('behoerdenZuhause.vergleich.tiefster') : t(r.tiefer === 1 ? 'behoerdenZuhause.vergleich.tieferEins' : 'behoerdenZuhause.vergleich.tiefer', { n: r.tiefer, von: r.von });
  return oben + ' ' + unten;
};

// Steuern im Vergleich (Stebler Studios 29.11.2026 abends: «nur steuern»): im Kantonsatlas gehört nur die Ebene «Steuern bei
// 80'000» zu Finanzen; Prämie und Prämienlast gehören zur Gesundheit (dort mit dem Prämien-Thermometer, eigene Arbeit; die
// Koffer-Karte steht im Commit 47254e02 zum Wiederverwenden). Darum kein Set mit Kacheln, sondern ein Bild mit Satz.
export const FinanzenVergleich = ({ palette, t, kanton, isDarkMode }) => {
  const h = React.createElement;
  const klein = { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal };
  const name = kanton ? getCantonName(kanton, t) : '';
  const ns = 'finanzenVergleich.';
  const S = KARTEN.steuer;
  const werte = Object.fromEntries(Object.entries(S.werte).map(([k, v]) => [k, zahlAus(v.text)]));
  const ihr = kanton && S.werte[kanton] ? S.werte[kanton].text : null;
  const rang = ihr ? rangLage(werte, kanton) : null;
  const quellen = (S.quellen || []).map((q) => '[[' + q.text + '|' + q.url + ']]');
  return h('div', { 'data-teil': 'vergleich-steuern' },
    h('p', { 'data-teil': 'vergleich-einstieg', style: { margin: '0 0 ' + space.sm + 'px', fontSize: text.sm, color: palette.mid, lineHeight: leading.normal } },
      name ? t(ns + 'einstieg', { kanton: name }) : t(ns + 'einstiegOhne')),
    ihr && h('p', { 'data-teil': 'vergleich-ihr', style: { margin: '0 0 ' + space.sm + 'px', fontSize: text.sm, color: palette.text, lineHeight: leading.normal } },
      h('span', { style: { fontWeight: weight.semi } }, name + ': ' + ihr + '.'), rang ? ' ' + rangSatz(t, rang) : ''),
    h('div', { role: 'img', 'aria-label': t(ns + 'steuerAria', { kanton: name || '–', wert: ihr || '–' }) },
      h(MuenzRang, { palette, werte, kanton, isDarkMode, schreib: (n) => (Object.values(S.werte).find((v) => zahlAus(v.text) === n) || {}).text || '' })),
    h('p', { 'data-teil': 'vergleich-legende', style: { ...klein, margin: space.xs + 'px 0 0' } },
      t(ns + 'steuerRangLegende') + ' ' + t('behoerdenZuhause.vergleich.steuerLegende')),
    h('p', { style: { ...klein, margin: '2px 0 0' } }, t('instrumente.steuerKarteSatz')),
    quellen.length > 0 && h(Belege, { palette, t, zeile: t('wohnenKarten.quellenWort') + ': ' + quellen.join(', ') + '.', style: { marginTop: space.xs + 'px' } }));
};
