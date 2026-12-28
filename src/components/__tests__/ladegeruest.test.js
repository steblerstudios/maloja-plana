// Ladegerüst (30.11.2026): echter Titel, Platzhalter aus Papier mit Haarlinie, kein Schatten,
// role="status" mit Ladetext, Atmen nur ohne «weniger Bewegung» (System und App-Schalter).
import { describe, it, expect } from 'vitest';
import React from 'react';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { Ladegeruest } from '../Ladegeruest.jsx';
import { LIGHT_PALETTE } from '../../config/constants.js';

const t = (k) => (k === 'common.loading' ? 'Laden...' : k);
const html = renderToStaticMarkup(React.createElement(Ladegeruest, { palette: LIGHT_PALETTE, t, titel: 'Wohnen' }));
const css = readFileSync(new URL('../../tokens.css', import.meta.url), 'utf8');
const main = readFileSync(new URL('../../main.jsx', import.meta.url), 'utf8');

describe('Ladegerüst', () => {
  it('meldet sich als Status mit Ladetext und zeigt den Titel', () => {
    expect(html).toMatch(/role="status"/);
    expect(html).toContain('Laden...');
    expect(html).toContain('Wohnen');
  });
  it('Platzhalter: Papier mit Haarlinie, kein Schatten, stumm', () => {
    expect(html).toContain(`border:1px solid ${LIGHT_PALETTE.border}`);
    expect(html).toContain(`background:${LIGHT_PALETTE.surface}`);
    expect(html).not.toMatch(/box-shadow|backdrop-filter/);
    expect(html).toMatch(/class="mp-geruest" aria-hidden="true"/);
  });
  it('atmet nur ohne «weniger Bewegung»', () => {
    const regel = css.match(/@media \(prefers-reduced-motion: no-preference\) \{\s*:root:not\(\[data-reduce-motion="1"\]\) \.mp-geruest \{ animation/);
    expect(regel).not.toBeNull();
    expect(css.match(/\.mp-geruest\s*\{/g)).toHaveLength(1);
  });
  it('Seiten und Kapitel laden mit dem Gerüst, je unter einer Fehlergrenze', () => {
    expect(main).toMatch(/view === 'chapter' && React\.createElement\(ViewErrorBoundary, \{ palette, t, key: 'chapter' \}, React\.createElement\(React\.Suspense, \{ fallback: React\.createElement\(Ladegeruest/);
    expect(main).toMatch(/React\.createElement\(ViewErrorBoundary, \{ palette, t, key: view \},\s*React\.createElement\(React\.Suspense, \{ fallback: React\.createElement\(Ladegeruest/);
  });
});
