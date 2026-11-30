import React from 'react';
import { text, space, radius } from '../config/tokens.js';
import { knopfStil } from './PrimaryButton.jsx';
import { LIGHT_PALETTE } from '../config/constants.js';
import { nachladenNeuVersuchen } from '../i18n/index.js';

// Fehler nur im betroffenen Teil (30.11.2026, Muster matura-lernapp `heute/page.tsx`).
// Eine Grenze um eine Ansicht, ein Kapitel, eine Schublade — oder `klein` um einen Teil
// der Übersicht (ein Instrument, die Werkzeuge). Was ausserhalb liegt, bleibt stehen.
// Nie still: es steht immer ein Satz da und «Noch einmal versuchen».
// Ladefehler (`fehler.nachladen`, gesetzt in lazyMitTexten) sagen das so und laden
// wirklich neu (nachladenNeuVersuchen). Bis 30.11.2026 lag das als ViewErrorBoundary in main.jsx.
// Wächter: src/components/__tests__/fehlergrenze.test.js
export class Fehlergrenze extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, nachladen: false }; }
  static getDerivedStateFromError(err) { return { hasError: true, nachladen: !!(err && err.nachladen) }; }
  componentDidCatch(err, info) { console.error('[Maloja Plana] View error:', err, info?.componentStack); }
  render() {
    if (!this.state.hasError) return this.props.children;
    const { palette, t, klein } = this.props;
    const p = palette || LIGHT_PALETTE;
    const { nachladen } = this.state;
    const satz = t ? t(nachladen ? 'error.nachladen' : klein ? 'error.teil' : 'error.viewCrash') : 'This section encountered an error.';
    return React.createElement('div', {
      role: 'alert',
      style: klein
        ? { padding: space.md + 'px', color: p.text, background: p.surface, border: '1px solid ' + p.border, borderRadius: radius.md + 'px' }
        : { padding: space.xl + 'px', textAlign: 'center', color: p.text },
    },
      React.createElement('p', { style: { fontSize: klein ? text.sm : text.body, margin: '0 0 ' + (klein ? space.sm : space.md) + 'px', color: p.text } }, satz),
      React.createElement('button', {
        type: 'button',
        onClick: () => { if (nachladen) nachladenNeuVersuchen(); this.setState({ hasError: false, nachladen: false }); },
        style: knopfStil(p, klein ? 'neben' : undefined),
      }, t ? t(nachladen ? 'error.nochEinmal' : 'error.tryAgain') : 'Try again'),
    );
  }
}

export default Fehlergrenze;
