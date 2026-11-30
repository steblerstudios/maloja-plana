// Fehler nur im betroffenen Teil (30.11.2026): die Grenze zeigt einen Satz und «Noch einmal
// versuchen», unterscheidet Ladefehler und steht um Übersicht, Instrumente und Werkzeuge.
import { describe, it, expect } from 'vitest';
import React from 'react';
import fs from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { Fehlergrenze } from '../Fehlergrenze.jsx';
import { LIGHT_PALETTE } from '../../config/constants.js';

const t = (k) => k;
const zeige = (fehler, props = {}) => {
  const g = new Fehlergrenze({ palette: LIGHT_PALETTE, t, ...props });
  g.state = Fehlergrenze.getDerivedStateFromError(fehler);
  return renderToStaticMarkup(g.render());
};
const lies = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');

describe('Fehlergrenze', () => {
  it('ohne Fehler: die Kinder', () => {
    const g = new Fehlergrenze({ palette: LIGHT_PALETTE, t, children: 'Inhalt' });
    expect(g.render()).toBe('Inhalt');
  });
  it('Ansicht: Satz und Knopf, als Hinweis angesagt', () => {
    const html = zeige(new Error('x'));
    expect(html).toMatch(/role="alert"/);
    expect(html).toContain('error.viewCrash');
    expect(html).toContain('error.tryAgain');
  });
  it('Ladefehler: eigener Satz und «Noch einmal versuchen»', () => {
    const f = new Error('Netz'); f.nachladen = true;
    const html = zeige(f);
    expect(html).toContain('error.nachladen');
    expect(html).toContain('error.nochEinmal');
  });
  it('klein: ruhige Karte aus Papier mit Haarlinie, Text mit eigener Farbe', () => {
    const html = zeige(new Error('x'), { klein: true });
    expect(html).toContain('error.teil');
    expect(html).toContain(`border:1px solid ${LIGHT_PALETTE.border}`);
    expect(html).toContain(`color:${LIGHT_PALETTE.text}`);
    expect(html).not.toMatch(/box-shadow/);
  });
  it('steht um Übersicht, Instrumente und Werkzeuge', () => {
    expect(lies('../../main.jsx')).toMatch(/React\.createElement\(Fehlergrenze, \{ palette, t, key: 'dashboard' \}, React\.createElement\(Dashboard/);
    const dash = lies('../../Dashboard.jsx');
    expect(dash).toMatch(/createElement\(Fehlergrenze, \{ palette, t, klein: true \}, React\.createElement\(React\.Suspense, \{ fallback: null \},\s*React\.createElement\(InstrumentePanel/);
    expect(dash).toMatch(/createElement\(Fehlergrenze, \{ palette, t, klein: true \}, React\.createElement\(React\.Suspense, \{ fallback: null \},\s*React\.createElement\(WerkzeugGruppen/);
  });
});
