// Blatt von unten (30.11.2026): Papier mit Haarlinie, kein Schatten/Glas, Dialog-Rolle ohne
// Falle, Schliessen-Knopf mit Namen und Tippfläche, Wischen ab 50 px. Am Handy für das Glossar.
import { describe, it, expect } from 'vitest';
import React from 'react';
import fs from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { Blatt, blattWischSchliesst, SCHWELLE } from '../Blatt.jsx';
import { alsBlatt } from '../../GlossarBegriff.jsx';
import { DARK_PALETTE } from '../../config/constants.js';

const t = (k) => (k === 'common.close' ? 'Schliessen' : k);
const html = renderToStaticMarkup(React.createElement(Blatt, { palette: DARK_PALETTE, t, titel: 'IPV', onClose: () => {} }, 'Erklärung'));

describe('Blatt', () => {
  it('Dialog mit Namen, nicht modal, fokussierbar', () => {
    expect(html).toMatch(/role="dialog"/);
    expect(html).toMatch(/aria-modal="false"/);
    expect(html).toMatch(/aria-label="IPV"/);
    expect(html).toMatch(/tabindex="-1"/);
  });
  it('Papier mit Haarlinie oben, kein Schatten, kein Glas', () => {
    expect(html).toContain(`background:${DARK_PALETTE.surface}`);
    expect(html).toContain(`border-top:1px solid ${DARK_PALETTE.border}`);
    expect(html).not.toMatch(/box-shadow|backdrop-filter|blur\(/);
  });
  it('Schliessen-Knopf mit Namen und 44 px', () => {
    expect(html).toMatch(/<button[^>]*aria-label="Schliessen"[^>]*min-width:44px;min-height:44px/);
  });
  it('Wischen nach unten ab der Schwelle schliesst', () => {
    expect(SCHWELLE).toBe(50);
    expect(blattWischSchliesst(51)).toBe(true);
    expect(blattWischSchliesst(50)).toBe(false);
    expect(blattWischSchliesst(-80)).toBe(false);
  });
  it('gleitet nur über die Bewegungs-Tokens', () => {
    const css = fs.readFileSync(new URL('../../tokens.css', import.meta.url), 'utf8');
    expect(css).toMatch(/\.mp-blatt \{ animation: mp-blatt-herein var\(--mp-duration-normal\) var\(--mp-ease-default\)/);
  });
});

describe('Glossar: wann als Blatt', () => {
  const fenster = (zeiger, breite) => ({ matchMedia: () => ({ matches: zeiger }), innerWidth: breite });
  it('Handy (kein Zeiger) oder schmal → Blatt; Computer → Sprechblase', () => {
    expect(alsBlatt(fenster(false, 390))).toBe(true);
    expect(alsBlatt(fenster(true, 390))).toBe(true);
    expect(alsBlatt(fenster(true, 1280))).toBe(false);
    expect(alsBlatt(undefined)).toBe(false);
  });
});
