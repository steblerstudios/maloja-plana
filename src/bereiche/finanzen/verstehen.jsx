import React from 'react';
import { text, weight, space, radius } from '../../config/tokens.js';
import { bereichFillColor } from '../../data/lebensbereiche.js';
import { KARTEN } from '../../data/kantonskarten.js';
import { KACHELKARTE_LAGE } from '../../data/mietzinsbeitraege.js';
import { getCantonName } from '../../config/kantonPLZ.js';
import { Icon } from '../../IconSystem.jsx';
import { ExternerLink } from '../../components/ExternerLink.jsx';
import { ZUM_VERSTEHEN } from '../../components/ErklaerseiteLink.jsx';

// Lebensbereich Finanzen · «Zum Verstehen» und «Auf der Karte» als Bild (Stebler Studios 20.11.2026: «müssen abgebildet sein
// und idealerweise auch im Münz-Design», Vorschau _werkbank/entwuerfe/finanzen-verstehen-l2b.html, gewählt B1 «both gold»).
//   Erklärseiten  Kachel mit dem Seitenzeichen, das es in der App schon gibt (seite:sozialhilfe, seite:tax)
//   Karten        Münz-Kachelkarte: wie die Kachelkarte von Wohnen (Lage KACHELKARTE_LAGE, jeder Kanton ein Haus), hier
//                 jeder Kanton eine Münze. Werte und Stufen aus dem Kantonsatlas (src/data/kantonskarten.js), nicht neu
//                 gerechnet; vier Stufen in Finanzen-Gold. Die Stufe sagt «höhere Zahl», nicht «besser» (Atlas 24.10.2026).
// Wird nur nachgeladen (ZumVerstehen, React.lazy): die Atlas-Daten gehören nicht in die Startdatei.

// Vier Gold-Stufen, aus Finanzen #C4A870 (hell) / #D2B77E (dunkel). Im Dunkeln dreht die Helligkeit wie im Atlas.
export const GOLD_STUFEN = {
  hell: { 1: '#F1E9D8', 2: '#DDCBA4', 3: '#C4A870', 4: '#8F7843' },
  dunkel: { 1: '#3D3426', 2: '#7A6740', 3: '#D2B77E', 4: '#EFE3C6' },
};
const schriftAuf = (dunkel, s, palette) => ((dunkel ? s >= 3 : s <= 2) ? '#2A2824' : (dunkel ? palette.text : '#FFFFFF'));

const D = 30, LUFT = 6, ZELLE = D + LUFT;
export const MuenzKachelkarte = ({ palette, t, karte, kanton, isDarkMode }) => {
  const K = KARTEN[karte];
  if (!K) return null;
  const h = React.createElement;
  const dunkel = !!isDarkMode;
  const stufen = GOLD_STUFEN[dunkel ? 'dunkel' : 'hell'];
  const eigen = kanton && K.werte[kanton] ? kanton : null;
  const lagen = Object.entries(KACHELKARTE_LAGE);
  const breite = (Math.max(...lagen.map(([, [, s]]) => s)) + 1) * ZELLE + 4;
  const hoehe = (Math.max(...lagen.map(([, [z]]) => z)) + 1) * ZELLE + 4;
  // Schrift wie die Kachelkarte von Wohnen: so gross, dass sie ab 280 px Kartenbreite mindestens text.xs (13 px) misst.
  const schrift = Math.ceil(text.xs * breite / 280 * 100) / 100;
  const name = eigen ? getCantonName(eigen, t) : '';
  const beschreibung = eigen
    ? t('erklaerseite.karteBeschreibungMit', { titel: K.titel, kanton: name })
    : t('erklaerseite.karteBeschreibungOhne', { titel: K.titel });
  const muenzen = lagen.map(([k, [z, s]]) => {
    const cx = s * ZELLE + D / 2 + 2, cy = z * ZELLE + D / 2 + 2;
    const st = K.werte[k] ? K.werte[k].s : 0;
    const ihr = k === eigen;
    return h('g', { key: k, 'data-kanton': k, 'data-stufe': st, ...(ihr ? { 'data-ihr': 'ja' } : {}) },
      h('circle', { cx, cy, r: D / 2, fill: st ? stufen[st] : 'none', stroke: ihr ? palette.text : palette.border, strokeWidth: ihr ? 2.5 : 1 }),
      // Perlrand der Icon-Münze, fein
      h('circle', { cx, cy, r: D / 2 - 2.5, fill: 'none', stroke: '#FFFFFF', strokeOpacity: 0.35, strokeWidth: 0.8, strokeDasharray: '0.2 2', strokeLinecap: 'round' }),
      h('text', { x: cx, y: cy + schrift * 0.35, textAnchor: 'middle', fontSize: schrift, fontWeight: ihr ? weight.bold : weight.medium, fill: st ? schriftAuf(dunkel, st, palette) : palette.mid }, k));
  });
  const zeile = (stil, ...kinder) => h('p', { style: { margin: 0, fontSize: text.sm, color: palette.text, ...stil } }, ...kinder);
  const link = { color: palette.skyDeep || palette.text, fontWeight: weight.medium, textDecoration: 'underline', textUnderlineOffset: '2px' };
  return h('figure', { 'data-teil': 'muenz-kachelkarte', 'data-karte': karte, style: { margin: 0, padding: space.ms + 'px', border: '1px solid ' + palette.border, borderRadius: radius.md, minWidth: 0 } },
    h('p', { lang: 'de', style: { margin: '0 0 ' + space.sm + 'px', fontSize: text.sm, fontWeight: weight.semi, color: palette.text } },
      K.titel, h('span', { style: { fontWeight: weight.normal, color: palette.mid, fontSize: text.xs } }, ' · ' + K.einheit)),
    h('svg', { viewBox: '0 0 ' + breite + ' ' + hoehe, role: 'img', 'aria-label': beschreibung, focusable: 'false', style: { display: 'block', width: '100%', maxWidth: '320px', height: 'auto' } }, ...muenzen),
    h('figcaption', { style: { marginTop: space.sm + 'px' } },
      eigen
        ? zeile({ fontWeight: weight.semi }, name + ': ', h('span', { lang: 'de' }, K.werte[eigen].text),
          K.ch && h('span', { style: { fontWeight: weight.normal, color: palette.mid } }, ' · ' + t('erklaerseite.ganzeSchweiz') + ' ', h('span', { lang: 'de' }, K.ch)))
        : zeile({ color: palette.mid }, t('erklaerseite.ohneKanton', { bereich: t('chapters.basis.title') })),
      // Die Steuer-Karte rechnet ein festes Beispiel, nicht die eigene Steuer (der Stapel im Ring): sonst sähe es wie ein Widerspruch aus.
      karte === 'steuer' && zeile({ color: palette.mid, fontSize: text.xs, marginTop: '2px' }, t('instrumente.steuerKarteSatz')),
      h('ul', { role: 'list', lang: 'de', style: { listStyle: 'none', padding: 0, margin: space.sm + 'px 0 0', display: 'flex', flexWrap: 'wrap', gap: space.xs + 'px ' + space.ms + 'px', fontSize: text.xs, color: palette.mid } },
        K.spannen.map((s) => h('li', { key: s.s, style: { display: 'flex', alignItems: 'center', gap: space.xs + 'px' } },
          h('i', { 'aria-hidden': 'true', style: { display: 'inline-block', width: '12px', height: '12px', borderRadius: radius.full, background: stufen[s.s], boxShadow: 'inset 0 0 0 1px ' + palette.mid } }),
          s.text))),
      h('p', { style: { margin: space.sm + 'px 0 0', fontSize: text.sm } },
        h(ExternerLink, { t, href: '/kantonsatlas/#' + K.anker, hrefLang: 'de', style: link }, t('erklaerseite.karte')))));
};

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

// «Auf der Karte»: die zwei Münz-Kachelkarten, für «Mehr dazu» in der Finanzen-Szene.
export const FinanzenKarten = ({ palette, t, kanton, isDarkMode }) => {
  const h = React.createElement;
  return h('div', { 'data-teil': 'finanzen-karten', style: { marginTop: space.sm + 'px' } },
    h('h4', { style: { margin: space.sm + 'px 0', fontSize: text.sm, fontWeight: weight.semi, color: palette.text } }, t('erklaerseite.aufDerKarte')),
    h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: space.sm + 'px' } },
      ZUM_VERSTEHEN.finanzen.karten.map(([href]) => h(MuenzKachelkarte, { key: href, palette, t, karte: href.split('#karte-')[1], kanton, isDarkMode }))));
};
