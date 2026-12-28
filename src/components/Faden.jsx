import React from 'react';
import { text } from '../config/tokens.js';
import { linkStil } from './PrimaryButton.jsx';

// Behörden-Fäden (Stebler Studios 28.11.2026, Skizze _werkbank/entwuerfe/behoerden-wohnen-faeden.html, «Alle vier bauen»).
// Wohnen und Behörden bleiben zwei Kapitel. Wo bei Wohnen etwas eine Stelle braucht, steht vor dem Weg ein kleines
// Gemeindehaus in Behördenfarbe (`art: 'amt'`); das Gegenstück bei Behörden trägt ein kleines Haus in Wohnenfarbe
// (`art: 'haus'`). Das Zeichen steht nie allein, immer vor seinem Weg, und ist reines Bild (aria-hidden).

export const FadenZeichen = ({ art, farbe, groesse = 16 }) => {
  const h = React.createElement;
  const svg = (...kinder) => h('svg', { width: groesse, height: groesse, viewBox: '0 0 18 18', 'aria-hidden': 'true', focusable: 'false', 'data-faden-zeichen': art, style: { flexShrink: 0, display: 'block' } }, ...kinder);
  // Ausbildung & Arbeit (Stebler Studios 29.11.2026, «F1–F4»): Fünfliber für Finanzen, Schild für Versicherungen.
  if (art === 'muenze') {
    return svg(h('circle', { cx: 9, cy: 9, r: 7, fill: farbe }), h('circle', { cx: 9, cy: 9, r: 4.6, fill: 'none', stroke: 'currentColor', strokeOpacity: 0.35, strokeWidth: 1 }));
  }
  if (art === 'schild') {
    return svg(h('path', { d: 'M9 1.5 L15.5 4 V9 Q15.5 14 9 16.5 Q2.5 14 2.5 9 V4 Z', fill: farbe }));
  }
  if (art === 'haus') {
    return svg(
      h('path', { d: 'M2 8.5 L9 2.5 L16 8.5', fill: 'none', stroke: farbe, strokeWidth: 1.8, strokeLinejoin: 'round' }),
      h('rect', { x: 4, y: 8, width: 10, height: 8, fill: farbe }));
  }
  return svg(
    h('path', { d: 'M1.5 7 L9 2.5 L16.5 7 Z', fill: farbe }),
    h('rect', { x: 3, y: 7, width: 12, height: 9, fill: 'none', stroke: farbe, strokeWidth: 1.6 }),
    h('path', { d: 'M7.4 16 V12.2 Q9 10.6 10.6 12.2 V16 Z', fill: farbe }));
};

// Der Weg mit seinem Zeichen davor. Farbe des Textes immer gesetzt (Dark-Mode-Falle, src/CLAUDE.md).
// `teil`: data-faden, für Tests und das Gegenstück auf der anderen Seite.
export const FadenWeg = ({ palette, art, farbe, label, onClick, teil, ariaLabel = null }) => React.createElement('button', {
  type: 'button', className: 'mp-link', 'data-faden': teil, onClick, ...(ariaLabel ? { 'aria-label': ariaLabel } : {}),
  style: { ...linkStil(palette), color: palette.sandDeep || palette.text, display: 'inline-flex', alignItems: 'center', gap: '6px', minHeight: '44px', fontSize: text.sm, padding: 0, textAlign: 'left' },
}, React.createElement(FadenZeichen, { art, farbe }), React.createElement('span', null, label + ' ›'));
