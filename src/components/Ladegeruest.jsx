import React from 'react';
import { space, radius, visuallyHiddenStyle } from '../config/tokens.js';
import { SEITENTITEL_STIL } from './Heading.jsx';

// Ladegerüst für Seiten und Kapitel (30.11.2026, Muster aus matura-lernapp `Ladegeruest.tsx`).
// Kopfzeile und Leiste stehen schon, hier kommen der echte Titel und darunter ruhige
// Platzhalter: Papier (`surface`) mit Haarlinie (`border`), Ecke wie Karten (`radius.lg`), kein Schatten (Regel G). Sie
// atmen leise (`.mp-geruest` in tokens.css), nur ohne «weniger Bewegung». Für Screenreader
// steht der Ladetext; die Platzhalter selbst sind stumm.
// Der kleine Berg (CalmLoader) bleibt für kleine nachgeladene Teile.
// Wächter: src/components/__tests__/ladegeruest.test.js
export const Ladegeruest = ({ palette, t, titel, karten = 3 }) => {
  const platz = (key, extra) => React.createElement('div', {
    key, style: { background: palette.surface, border: '1px solid ' + palette.border, borderRadius: radius.lg + 'px', ...extra },
  });
  return React.createElement('div', { role: 'status', style: { padding: space.lg + 'px ' + space.md + 'px' } },
    titel ? React.createElement('div', { style: { ...SEITENTITEL_STIL, color: palette.text, marginBottom: space.lg + 'px' } }, titel) : null,
    React.createElement('span', { style: visuallyHiddenStyle }, t('common.loading')),
    React.createElement('div', { className: 'mp-geruest', 'aria-hidden': 'true', style: { display: 'grid', gap: space.ms + 'px' } },
      React.createElement('div', { style: { height: '14px', width: '40%', borderRadius: radius.xs + 'px', background: palette.up } }),
      ...Array.from({ length: karten }, (_, i) => platz(i, { height: '76px' })),
    ),
  );
};

export default Ladegeruest;
