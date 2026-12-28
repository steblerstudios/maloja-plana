import React from 'react';
import { text, weight, space, radius, leading, duration, ease } from '../config/tokens.js';
import { bereichFillColor } from '../data/lebensbereiche.js';
import { kontrast } from '../utils/lebensbereichFruechte.js';
import { Icon } from '../IconSystem.jsx';

// Drei Bilder für den Ablauf «Mahnung» (Probe «Bildsprache», 28.12.2026, Stebler Studios: «Ja, Probe bauen»).
//   Fristenweg    A  Mietrückstand: Brief → Zahlungsfrist → Kündigungsfrist (OR 257d)
//   Kostenbeleg   B  was dazukommen darf: Forderung, Verzugszins, Gebühren (OR 104)
//   Dauerbalken   C  Verjährung 5 · 10 · 20 Jahre (OR 127, 128; SchKG 149a)
// Jede Angabe steht als echter Text da (Liste, Zeilen); gezeichnet ist nur, was aria-hidden trägt.
// Farbe ist nie die einzige Auskunft. Bewegung: einmal beim Erscheinen, still bei «weniger Bewegung» (tokens.css).

const h = React.createElement;
const HEX = /^#[0-9a-f]{6}$/i;
const dunkel = (palette) => HEX.test(palette.bg || '') && kontrast(palette.bg, '#FFFFFF') > kontrast(palette.bg, '#000000');
const einmal = (name) => name + ' ' + duration.slow + 'ms ' + ease;

const Rahmen = ({ palette, teil, titel, children }) => h('figure', {
  'data-teil': teil,
  style: { margin: space.ms + 'px 0', padding: space.md + 'px', border: '1px solid ' + palette.border, borderRadius: radius.lg + 'px', background: palette.surface },
},
  h('figcaption', { style: { fontSize: text.body, fontWeight: weight.semi, color: palette.text, marginBottom: space.ms + 'px' } }, titel),
  children);

const notiz = (palette) => ({ fontSize: text.sm, color: palette.mid, lineHeight: leading.normal, margin: space.ms + 'px 0 0' });

// ── A · Fristenweg ──────────────────────────────────────────────────────────
// Senkrecht statt waagrecht: drei Halte mit Namen passen so auf 320 px und in alle fünf Sprachen.
// Blau = Frist, wie beim Kalenderblatt. Das Ende ist ein Viereck, kein Kreis (Form trägt mit).
const HALT = 14;
const STRECKE = 44;
export const Fristenweg = ({ palette, t }) => {
  const farbe = palette.skyDeep;
  const halte = [1, 2, 3];
  return h(Rahmen, { palette, teil: 'fristenweg', titel: t('mahnung.bild.fristTitel') },
    h('ol', { style: { listStyle: 'none', margin: 0, padding: 0 } }, halte.map((n) => h('li', {
      key: n, style: { position: 'relative', paddingLeft: HALT + space.md + 'px' },
    },
      h('span', { 'aria-hidden': 'true', style: {
        position: 'absolute', left: 0, top: '4px', width: HALT + 'px', height: HALT + 'px', boxSizing: 'border-box', zIndex: 1,
        borderRadius: (n === 3 ? radius.hair : radius.full) + 'px', background: n === 3 ? palette.text : farbe,
      } }),
      n < 3 && h('span', { 'aria-hidden': 'true', style: {
        position: 'absolute', left: (HALT - 4) / 2 + 'px', top: '11px', bottom: '-11px', width: '4px', background: farbe,
        transformOrigin: 'top', animation: einmal('mp-steigen'), animationDelay: (n - 1) * duration.slow + 'ms', animationFillMode: 'backwards',
      } }),
      h('div', { style: { fontSize: text.sm, fontWeight: weight.semi, color: palette.text, lineHeight: leading.normal } }, t('mahnung.bild.halt' + n)),
      h('div', { style: { fontSize: text.sm, color: palette.mid, lineHeight: leading.normal } }, t('mahnung.bild.halt' + n + 'Text')),
      n < 3 && h('div', { style: { minHeight: STRECKE + 'px', display: 'flex', alignItems: 'center', fontSize: text.sm, fontWeight: weight.semi, color: palette.skyDeep } }, t('mahnung.bild.strecke' + n))))));
};

// ── B · Kostenbeleg ─────────────────────────────────────────────────────────
const POSTEN = [['forderung', true], ['zins', true], ['gebuehr', false]];
export const Kostenbeleg = ({ palette, t }) => h(Rahmen, { palette, teil: 'kostenbeleg', titel: t('mahnung.bild.belegTitel') },
  h('ul', { style: { listStyle: 'none', margin: 0, padding: 0 } }, POSTEN.map(([key, ja], i) => h('li', {
    key, 'data-posten': key,
    style: { display: 'flex', alignItems: 'flex-start', gap: space.ms + 'px', padding: space.ms + 'px 0', borderTop: i ? '1px dashed ' + palette.border : 'none' },
  },
    h('span', { 'aria-hidden': 'true', style: {
      flexShrink: 0, width: '24px', height: '24px', boxSizing: 'border-box', borderRadius: radius.full + 'px', display: 'grid', placeItems: 'center',
      border: '1.5px ' + (ja ? 'solid ' + palette.sageDeep : 'dashed ' + palette.mid), color: ja ? palette.sageDeep : palette.mid,
    } }, ja ? h(Icon, { name: 'check', size: 14 }) : h('span', { style: { width: '10px', height: '2px', background: 'currentColor' } })),
    h('div', { style: { minWidth: 0, fontSize: text.sm, lineHeight: leading.normal } },
      h('div', { style: { color: palette.text } }, t('mahnung.bild.' + key) + ': ', h('strong', { style: { fontWeight: weight.semi } }, t('mahnung.bild.' + key + 'Wert'))),
      h('div', { style: { color: palette.mid } }, t('mahnung.bild.' + key + 'Text')))))),
  h('p', { style: notiz(palette) }, t('mahnung.bild.belegNotiz')));

// ── C · Dauerbalken ─────────────────────────────────────────────────────────
export const VERJAEHRUNG_JAHRE = [5, 10, 20];
export const Dauerbalken = ({ palette, t }) => {
  const max = Math.max(...VERJAEHRUNG_JAHRE);
  return h(Rahmen, { palette, teil: 'dauerbalken', titel: t('mahnung.bild.dauerTitel') },
    h('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: space.ms + 'px' } }, VERJAEHRUNG_JAHRE.map((jahre) => h('li', { key: jahre },
      h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: space.sm + 'px', fontSize: text.sm, color: palette.text, marginBottom: space.xs + 'px' } },
        h('span', { style: { minWidth: 0 } }, t('mahnung.bild.dauer' + jahre) + ' '),
        h('strong', { style: { fontWeight: weight.semi, whiteSpace: 'nowrap' } }, t('mahnung.bild.jahre', { n: String(jahre) }))),
      h('div', { 'aria-hidden': 'true', style: { height: '12px', borderRadius: radius.xs + 'px', background: palette.text + '12' } },
        h('div', { 'data-jahre': jahre, style: {
          width: (jahre / max) * 100 + '%', height: '100%', borderRadius: radius.xs + 'px', background: bereichFillColor('finanzen', dunkel(palette)),
          transformOrigin: 'left', animation: einmal('mp-strecken'),
        } }))))),
    h('p', { style: notiz(palette) }, t('mahnung.bild.dauerNotiz')));
};
