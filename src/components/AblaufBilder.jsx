import React from 'react';
import { text, weight, space, radius, leading, duration, ease } from '../config/tokens.js';
import { Icon } from '../IconSystem.jsx';

// Drei Bild-Muster für die Abläufe (Bildsprache, 28.12.2026; Stebler Studios: «Ja, B und C als Muster»,
// Fristenweg nur bei Fristenketten). Zuerst gebaut für «Mahnung».
//   Fristenweg   mehrere Fristen hintereinander (nie für eine einzelne Frist, dafür gibt es das Kalenderblatt)
//   Beleg        eine Frage, je Posten «ja», «nein» oder «kommt darauf an»
//   Dauerbalken  Dauern im Vergleich, Länge im Verhältnis zur längsten
// Die Texte stehen je Ablauf unter `<ns>.bild` in den Sprachdateien.
// Jede Angabe steht als echter Text da (Liste, Zeilen); gezeichnet ist nur, was aria-hidden trägt.
// Farbe ist nie die einzige Auskunft. Bewegung: einmal beim Erscheinen, still bei «weniger Bewegung» (tokens.css).

const h = React.createElement;
const einmal = (name) => name + ' ' + duration.slow + 'ms ' + ease;
const notiz = (palette) => ({ fontSize: text.sm, color: palette.mid, lineHeight: leading.normal, margin: space.ms + 'px 0 0' });
// role="list": Safari/VoiceOver verliert die Liste sonst bei list-style none.
const liste = { listStyle: 'none', margin: 0, padding: 0 };

const Rahmen = ({ palette, teil, titel, children }) => h('figure', {
  'data-teil': teil,
  style: { margin: space.ms + 'px 0', padding: space.md + 'px', border: '1px solid ' + palette.border, borderRadius: radius.lg + 'px', background: palette.surface },
},
  h('figcaption', { style: { fontSize: text.body, fontWeight: weight.semi, color: palette.text, marginBottom: space.ms + 'px' } }, titel),
  children);

// ── Fristenweg ──────────────────────────────────────────────────────────────
// `halte`: Anzahl. Texte: fristTitel, halt1 … haltN, halt1Text …, strecke1 … (N−1).
// Senkrecht: Halte mit Namen passen so auf 320 px und in alle Sprachen. Blau = Frist, wie beim Kalenderblatt.
// Das Ende ist ein Viereck, kein Kreis (die Form trägt mit).
const HALT = 14;
const STRECKE = 44;
export const Fristenweg = ({ palette, t, ns, halte = 3 }) => {
  const b = (k) => t(ns + '.bild.' + k);
  return h(Rahmen, { palette, teil: 'fristenweg', titel: b('fristTitel') },
    h('ol', { role: 'list', style: liste }, Array.from({ length: halte }, (_, i) => i + 1).map((n) => {
      const ende = n === halte;
      return h('li', { key: n, style: { position: 'relative', paddingLeft: HALT + space.md + 'px' } },
        h('span', { 'aria-hidden': 'true', style: {
          position: 'absolute', left: 0, top: '4px', width: HALT + 'px', height: HALT + 'px', boxSizing: 'border-box', zIndex: 1,
          borderRadius: (ende ? radius.hair : radius.full) + 'px', background: ende ? palette.text : palette.skyDeep,
        } }),
        !ende && h('span', { 'aria-hidden': 'true', style: {
          position: 'absolute', left: (HALT - 4) / 2 + 'px', top: '11px', bottom: '-11px', width: '4px', background: palette.skyDeep,
          transformOrigin: 'top', animation: einmal('mp-steigen'), animationDelay: (n - 1) * duration.slow + 'ms', animationFillMode: 'backwards',
        } }),
        h('div', { style: { fontSize: text.sm, fontWeight: weight.semi, color: palette.text, lineHeight: leading.normal } }, b('halt' + n)),
        h('div', { style: { fontSize: text.sm, color: palette.mid, lineHeight: leading.normal } }, b('halt' + n + 'Text')),
        !ende && h('div', { style: { minHeight: STRECKE + 'px', boxSizing: 'border-box', padding: space.sm + 'px 0', lineHeight: leading.normal, display: 'flex', alignItems: 'center', fontSize: text.sm, fontWeight: weight.semi, color: palette.skyDeep } }, b('strecke' + n)));
    })));
};

// ── Beleg ───────────────────────────────────────────────────────────────────
// `posten`: [[schlüssel, stand]], stand 'ja' (Haken) · 'nein' (Strich) · 'offen' (Welle, kommt darauf an)
// · 'betrag' (Preisliste, ohne Zeichen).
// `neutral`: Haken ohne Grün, wo «ja» nichts Gutes heisst (Pfändung).
// Texte je Posten: <schlüssel>, <schlüssel>Wert (das Wort zum Zeichen), <schlüssel>Text.
const ZEICHEN = {
  ja: () => h(Icon, { name: 'check', size: 14 }),
  nein: () => h('span', { style: { width: '10px', height: '2px', background: 'currentColor' } }),
  offen: () => h('svg', { width: 12, height: 6, viewBox: '0 0 12 6', focusable: 'false' }, h('path', { d: 'M1 4C2.5 1 4.5 1 6 3S9.5 5 11 2', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' })),
};
export const Beleg = ({ palette, t, ns, posten, titel = 'belegTitel', notizKey = 'belegNotiz', neutral = false }) => {
  const b = (k) => t(ns + '.bild.' + k);
  const jaFarbe = neutral ? palette.text : palette.sageDeep;
  return h(Rahmen, { palette, teil: 'beleg', titel: b(titel) },
    h('ul', { role: 'list', style: liste }, posten.map(([key, stand], i) => h('li', {
      key, 'data-posten': key, 'data-stand': stand,
      style: { display: 'flex', alignItems: 'flex-start', gap: space.ms + 'px', padding: space.ms + 'px 0', borderTop: i ? '1px dashed ' + palette.border : 'none' },
    },
      stand !== 'betrag' && h('span', { 'aria-hidden': 'true', style: {
        flexShrink: 0, width: '24px', height: '24px', boxSizing: 'border-box', borderRadius: radius.full + 'px', display: 'grid', placeItems: 'center',
        border: '1.5px ' + (stand === 'nein' ? 'dashed ' + palette.mid : 'solid ' + (stand === 'ja' ? jaFarbe : palette.mid)), color: stand === 'ja' ? jaFarbe : palette.mid,
      } }, ZEICHEN[stand]()),
      h('div', { style: { minWidth: 0, fontSize: text.sm, lineHeight: leading.normal } },
        h('div', { style: { color: palette.text } }, b(key) + t('ablauf.trenner'), h('strong', { style: { fontWeight: weight.semi } }, b(key + 'Wert'))),
        h('div', { style: { color: palette.mid } }, b(key + 'Text')))))),
    notizKey && h('p', { style: notiz(palette) }, b(notizKey)));
};

// ── Dauerbalken ─────────────────────────────────────────────────────────────
// `dauern`: Zahlen in derselben Einheit. Texte: dauerTitel, dauer<Zahl>, dauerEinheit («{n} Jahre»), dauerNotiz.
// `goldDeep` statt der Kapitelfarbe: die Füllung braucht hell 3:1 gegen Karte und Spur (a11y-Prüfer 28.12.2026).
export const Dauerbalken = ({ palette, t, ns, dauern }) => {
  const b = (k, v) => t(ns + '.bild.' + k, v);
  const max = Math.max(...dauern);
  return h(Rahmen, { palette, teil: 'dauerbalken', titel: b('dauerTitel') },
    h('ul', { role: 'list', style: { ...liste, display: 'grid', gap: space.ms + 'px' } }, dauern.map((n) => h('li', { key: n },
      h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: space.sm + 'px', fontSize: text.sm, color: palette.text, marginBottom: space.xs + 'px' } },
        h('span', { style: { minWidth: 0 } }, b('dauer' + n) + ' '),
        h('strong', { style: { fontWeight: weight.semi, whiteSpace: 'nowrap' } }, b('dauerEinheit', { n: String(n) }))),
      h('div', { 'aria-hidden': 'true', className: 'mp-nur-bildschirm', style: { height: '12px', borderRadius: radius.xs + 'px', background: palette.text + '12' } },
        h('div', { 'data-dauer': n, style: {
          width: Math.round((n / max) * 1000) / 10 + '%', height: '100%', borderRadius: radius.xs + 'px', background: palette.goldDeep,
          transformOrigin: 'left', animation: einmal('mp-strecken'),
        } }))))),
    h('p', { style: notiz(palette) }, b('dauerNotiz')));
};
