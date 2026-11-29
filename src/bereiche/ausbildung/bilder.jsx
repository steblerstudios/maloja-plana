import React from 'react';
import { INSTRUMENT_GROESSE } from '../../config/tokens.js';
import { TREPPE_STUFEN, FRISTWECHSEL_NACH } from './rechnung.js';

// Lebensbereich Ausbildung & Arbeit · die Bilder (Bauplan Lebensbereich; Szene «Treppenhaus», Stebler Studios 29.11.2026:
// «A Treppenhaus», Skizzen stebler-studios/analysen/2026-11-29-ausbildung-szenen-r3.html). Rein Bild: Zahlen und Sätze
// stehen daneben (aria-hidden).
//   Meterstab     Frage A Lohn — am Türrahmen, gefüllt bis zum Lohn; ● Median, ! Mindestlohn, | Branche
//   Treppe        Frage B Anstellung — eine Stufe je Dienstjahr, Absätze nach dem 1. und 9. Jahr (Fristwechsel OR 335c)
//   FensterSonne  Frage C Ferien — die Sonne im Fenster, bezogene Strahlen grau
// `groesse`: 'gross' im Kapitel (Zuhause), 'klein' auf der Kachel der Übersicht (60 × 40 wie die anderen Kacheln).
// Jedes Bild steht auf einer Seite nur einmal (Wächter bauplanAusbildung.test.js).

const svgStil = (groesse) => ({ width: '100%', maxWidth: (groesse === 'klein' ? INSTRUMENT_GROESSE.klein : INSTRUMENT_GROESSE.gross) + 'px', height: 'auto', display: 'block', overflow: 'visible' });

// ── Meterstab ───────────────────────────────────────────────────────────────────────────────────────────────────────
// Senkrecht, zehn Glieder, lineare Skala in Franken von `scaleMin` (unten) bis `scaleMax` (oben), dieselbe feste Skala wie
// der Lohnvergleich (data/lohnEinordnung.js). Gefüllt in der Farbe des Astes Arbeit bis zum Vergleichslohn (Vollzeit,
// brutto, mit anteiligem 13.). Rechts der Punkt = Median, gefärbt nach der Lage (sage darüber, gold darunter, grau nahe).
// Links «!» = kantonaler Mindestlohn, wo der Kanton einen hat (rose, wenn unterschritten). Quer ein Strich = Median der
// gewählten Branche (neutral). Ohne vergleichbaren Lohn (`state` null): gestrichelt, nichts gefüllt.
// `rahmen`: der Türrahmen links (nur im Kapitel, die Szene).
export const Meterstab = ({ palette, state = null, groesse = 'gross', fillColor, brancheLohn = null, rahmen = false }) => {
  const h = React.createElement;
  const klein = groesse === 'klein';
  const fill = fillColor || palette.sand;
  const G = klein ? { w: 60, h: 40, x: 26, b: 8, y0: 38, y1: 2, punktX: 40, r: 5 } : { w: 92, h: 200, x: 40, b: 16, y0: 194, y1: 10, punktX: 66, r: 7 };
  const min = state?.scaleMin ?? 0, max = state?.scaleMax ?? 1;
  const y = (v) => G.y0 - (Math.max(min, Math.min(max, v)) - min) / (max - min) * (G.y0 - G.y1);
  const glieder = 10, gh = (G.y0 - G.y1) / glieder;
  const kinder = [];
  if (rahmen && !klein) {
    kinder.push(h('path', { key: 'rahmen', 'data-teil': 'tuerrahmen', d: 'M4 198 L4 2 L32 2 L32 198', fill: 'none', stroke: palette.sand || palette.mid, strokeWidth: 5, strokeLinejoin: 'round' }));
  }
  for (let i = 0; i < glieder; i++) {
    const gy = G.y0 - gh * (i + 1);
    kinder.push(h('rect', { key: 'g' + i, x: G.x, y: gy, width: G.b, height: gh - (klein ? 0.4 : 1), fill: state ? palette.surface : 'none', stroke: state ? palette.mid : palette.border, strokeWidth: klein ? 0.5 : 1, strokeDasharray: state ? undefined : (klein ? '1.5 1.5' : '3 3') }));
    if (!klein && state) for (let k = 1; k < 5; k++) kinder.push(h('line', { key: 'g' + i + 't' + k, x1: G.x, x2: G.x + (k === 2 ? 8 : 5), y1: gy + gh * k / 5, y2: gy + gh * k / 5, stroke: palette.mid, strokeWidth: 0.8 }));
  }
  if (state) {
    const yl = y(state.incomeVergleich);
    kinder.push(h('rect', { key: 'fuell', 'data-teil': 'meterstab-fuellung', x: G.x, y: yl, width: G.b, height: G.y0 - yl, fill, opacity: 0.9 }));
    if (brancheLohn && brancheLohn < max) kinder.push(h('line', { key: 'branche', 'data-teil': 'meterstab-branche', x1: G.x - 6, x2: G.x + G.b + 6, y1: y(brancheLohn), y2: y(brancheLohn), stroke: palette.mid, strokeWidth: klein ? 1 : 2 }));
    const punkt = state.rel === 'above' ? palette.sage : state.rel === 'below' ? palette.gold : palette.mid;
    kinder.push(h('circle', { key: 'median', 'data-teil': 'meterstab-median', cx: G.punktX, cy: y(state.median), r: G.r, fill: punkt, stroke: palette.surface, strokeWidth: 2 }));
    if (state.mindestlohn && state.mindestlohn.monat < max && !klein) {
      kinder.push(h('text', { key: 'ml', 'data-teil': 'meterstab-mindestlohn', x: G.x - 9, y: y(state.mindestlohn.monat) + 7, textAnchor: 'middle', fontSize: 20, fontWeight: 700,
        fill: state.mlBreached ? (palette.roseDeep || palette.rose) : palette.text, stroke: palette.surface, strokeWidth: 3, paintOrder: 'stroke fill' }, '!'));
    }
  }
  return h('svg', { viewBox: '0 0 ' + G.w + ' ' + G.h, 'aria-hidden': 'true', 'data-teil': 'meterstab', 'data-groesse': groesse, 'data-leer': state ? 'nein' : 'ja', style: svgStil(groesse) }, ...kinder);
};

// ── Treppe ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// Zehn Stufen von links unten nach rechts oben; die Stufen nach dem 1. und 9. Dienstjahr sind breiter (Absatz = die Frist
// wechselt). Erreichte Stufen gefüllt, die heutige satt mit einem Punkt darauf, kommende gestrichelt. Ohne Stellenantritt
// (`lage` null): alle gestrichelt.
export const Treppe = ({ palette, lage = null, groesse = 'gross', fillColor }) => {
  const h = React.createElement;
  const klein = groesse === 'klein';
  const fill = fillColor || palette.sand;
  const G = klein ? { w: 60, h: 40, x0: 6, boden: 38, sh: 3.4, sb: 4, ab: 8, r: 3 } : { w: 200, h: 150, x0: 10, boden: 146, sh: 13, sb: 15, ab: 30, r: 6 };
  const kinder = [];
  let x = G.x0, punkt = null;
  for (let i = 1; i <= TREPPE_STUFEN; i++) {
    const absatz = FRISTWECHSEL_NACH.includes(i);
    const w = absatz ? G.ab : G.sb;
    const erreicht = !!lage && i <= lage.stufe;
    const heute = !!lage && i === lage.stufe;
    kinder.push(h('rect', {
      key: 's' + i, 'data-stufe': i, 'data-erreicht': erreicht ? 'ja' : 'nein', ...(absatz ? { 'data-absatz': i } : {}),
      x, y: G.boden - G.sh * i, width: w, height: G.sh * i,
      fill: erreicht ? fill : 'none', opacity: erreicht && !heute ? 0.7 : 1,
      stroke: erreicht ? fill : palette.border, strokeWidth: klein ? 0.6 : 1.2, strokeDasharray: erreicht ? undefined : (klein ? '1.5 1.5' : '3 3'),
    }));
    if (heute) punkt = { cx: x + w / 2, cy: G.boden - G.sh * i - G.r - 1 };
    x += w;
  }
  if (punkt) kinder.push(h('circle', { key: 'heute', 'data-teil': 'treppe-heute', ...punkt, r: G.r, fill: palette.text, stroke: palette.surface, strokeWidth: klein ? 1 : 2 }));
  return h('svg', { viewBox: '0 0 ' + G.w + ' ' + G.h, 'aria-hidden': 'true', 'data-teil': 'treppe', 'data-groesse': groesse, 'data-leer': lage ? 'nein' : 'ja', style: svgStil(groesse) }, ...kinder);
};

// ── Fenster mit Sonne ───────────────────────────────────────────────────────────────────────────────────────────────
// Die Sonne der Kachel «Ferien» (12 Strahlen, bezogene grau, von oben im Uhrzeigersinn) im Fenster des Treppenhauses.
// Ohne erfassten Bezug bleiben alle Strahlen hell; ohne Anspruch (`ferien` null) ist die Sonne grau und gestrichelt.
const STRAHLEN = 12;
export const FensterSonne = ({ palette, ferien = null, fillColor, sonne }) => {
  const h = React.createElement;
  const gold = sonne || palette.gold || palette.sand;
  const grau = ferien?.anteilBezogen == null ? 0 : Math.round(Math.max(0, Math.min(1, ferien.anteilBezogen)) * STRAHLEN);
  const cx = 60, cy = 56, r = 15;
  const strahlen = Array.from({ length: STRAHLEN }, (_, i) => {
    const w = -Math.PI / 2 + i * 2 * Math.PI / STRAHLEN, c = Math.cos(w), s = Math.sin(w), bezogen = i < grau;
    return h('line', { key: 's' + i, 'data-strahl': i, 'data-bezogen': bezogen ? 'ja' : 'nein', x1: cx + (r + 5) * c, y1: cy + (r + 5) * s, x2: cx + (r + 16) * c, y2: cy + (r + 16) * s,
      stroke: !ferien ? palette.border : bezogen ? palette.border : gold, strokeWidth: 4, strokeLinecap: 'round', strokeDasharray: ferien ? undefined : '2 3' });
  });
  return h('svg', { viewBox: '0 0 120 120', 'aria-hidden': 'true', 'data-teil': 'fenster-sonne', 'data-leer': ferien ? 'nein' : 'ja', style: { ...svgStil('gross'), maxWidth: '150px' } },
    h('rect', { x: 6, y: 6, width: 108, height: 100, rx: 4, fill: palette.up || palette.surface, stroke: fillColor || palette.sand || palette.mid, strokeWidth: 5 }),
    ...strahlen,
    h('circle', { cx, cy, r, fill: ferien ? gold : 'none', stroke: ferien ? gold : palette.border, strokeWidth: 2, strokeDasharray: ferien ? undefined : '3 3' }),
    h('line', { x1: 0, y1: 112, x2: 120, y2: 112, stroke: fillColor || palette.sand || palette.mid, strokeWidth: 6, strokeLinecap: 'round' }));
};
