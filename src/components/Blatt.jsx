import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { text, weight, space, radius, leading, tippflaeche } from '../config/tokens.js';
import { blattGeoeffnet, blattGeschlossen, blattWeg } from '../utils/blattVerlauf.js';

// Blatt von unten (30.11.2026, Muster tcm-kompass `Blatt.jsx`), für das Handy.
// Material statt Effekt (Regel G): deckendes Papier (`surface`) mit Haarlinie oben, kein
// Schatten, kein Glas. Nicht modal (keine Fokus-Falle, wie im Vorbild und wie die gemeinsame
// Falle in hooks/ es für die Glossar-Erklärung festhält): die Seite bleibt
// bedienbar, ein Tipp daneben schliesst. Schliessen mit ×, Escape, Wischen nach unten und
// der Zurück-Taste (utils/blattVerlauf.js). Fokus beim Öffnen hinein, beim Schliessen zurück
// auf das, was ihn vorher hatte. Gleiten nur ohne «weniger Bewegung» (tokens.css `.mp-blatt`).
// Wächter: src/components/__tests__/blatt.test.js

export const SCHWELLE = 50; // so viele Pixel Wischen nach unten zählen als Absicht

/** Schliesst ein Wischen das Blatt? `weg` in Pixeln, positiv nach unten. Rein. */
export const blattWischSchliesst = (weg) => weg > SCHWELLE;

// `ausloeser`: Ref auf den Knopf, der das Blatt geöffnet hat. Auf dem iPhone bekommt ein angetippter
// Knopf keinen Fokus; ohne diesen Verweis fiele der Fokus beim Schliessen auf <body>.
export function Blatt({ palette, t, titel, onClose, ausloeser, children }) {
  const ref = useRef(null);
  const start = useRef(null);
  const zu = useRef(onClose);
  zu.current = onClose;

  useEffect(() => {
    // Wohin der Fokus beim Schliessen zurückgeht: der Auslöser, sonst was vorher Fokus hatte.
    const zurueck = (ausloeser && ausloeser.current) || (typeof document === 'undefined' ? null : document.activeElement);
    if (ref.current) ref.current.focus({ preventScroll: true });
    blattGeoeffnet(() => zu.current());
    const taste = (ev) => { if (ev.key === 'Escape') { ev.preventDefault(); schliessen(); } };
    window.addEventListener('keydown', taste);
    return () => {
      window.removeEventListener('keydown', taste);
      blattWeg();
      if (zurueck && zurueck.isConnected && typeof zurueck.focus === 'function') zurueck.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- einmal beim Öffnen; der Auslöser steht dann fest
  }, []);

  // Selbst geschlossen (×, Escape, Wischen, Tipp daneben): Verlaufseintrag wieder wegnehmen.
  const schliessen = () => { blattGeschlossen(); zu.current(); };

  // Direkt an <body> (Portal): das Glossar steht mitten in einem Satz (<p>), dort darf kein <div> hängen,
  // und kein Elternteil soll das feste Blatt einschränken. Ohne document (Tests): an Ort und Stelle.
  const blatt = React.createElement(React.Fragment, null,
    React.createElement('div', { 'aria-hidden': 'true', onClick: schliessen, style: { position: 'fixed', inset: 0, zIndex: 60 } }),
    React.createElement('div', {
      ref, role: 'dialog', 'aria-modal': 'false', 'aria-label': titel, tabIndex: -1, className: 'mp-blatt',
      onTouchStart: (ev) => { start.current = ev.touches[0].clientY; },
      onTouchEnd: (ev) => {
        if (start.current == null) return;
        const weg = ev.changedTouches[0].clientY - start.current;
        start.current = null;
        if (blattWischSchliesst(weg)) schliessen();
      },
      style: {
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 61, maxHeight: '70vh', overflowY: 'auto',
        background: palette.surface, color: palette.text, borderTop: '1px solid ' + palette.border,
        borderRadius: radius.xl + 'px ' + radius.xl + 'px 0 0', outline: 'none',
        padding: space.sm + 'px ' + space.lg + 'px calc(' + space.lg + 'px + env(safe-area-inset-bottom))',
      },
    },
      // Griff: zeigt, dass man das Blatt nach unten wischen kann.
      React.createElement('div', { 'aria-hidden': 'true', style: { width: '36px', height: '4px', borderRadius: radius.full + 'px', background: palette.border, margin: '0 auto ' + space.xs + 'px' } }),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: space.sm + 'px' } },
        React.createElement('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text } }, titel),
        React.createElement('button', {
          type: 'button', onClick: schliessen, 'aria-label': t('common.close'),
          style: { minWidth: tippflaeche + 'px', minHeight: tippflaeche + 'px', background: 'none', border: 'none', cursor: 'pointer', color: palette.mid, fontSize: text.xl, lineHeight: 1, fontFamily: 'inherit' },
        }, '×'),
      ),
      React.createElement('div', { style: { fontSize: text.body, lineHeight: leading.normal, color: palette.text } }, children),
    ),
  );
  return typeof document === 'undefined' ? blatt : createPortal(blatt, document.body);
}

export default Blatt;
