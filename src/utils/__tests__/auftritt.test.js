// Erster Auftritt (30.11.2026): wann er läuft und wie er aussieht.
import { describe, it, expect } from 'vitest';
import React from 'react';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { auftrittZeigen, wenigerBewegung, schonGesehenUndMerken, AUFTRITT_SCHLUESSEL } from '../auftritt.js';
import Auftritt, { lichtDerStunde, FREI, ENDE } from '../../components/Auftritt.jsx';
import { ZUGANG_KEY } from '../../BetaGateTor.jsx';
import { DARK_PALETTE } from '../../config/constants.js';
import { duration } from '../../config/tokens.js';

const ja = { view: 'dashboard', onboardingDone: true, demo: false, wenigerBewegung: false, schonGesehen: false, zugang: true };
const speicher = (werte = {}) => ({ getItem: (k) => (k in werte ? werte[k] : null), setItem: (k, v) => { werte[k] = v; } });

describe('auftrittZeigen', () => {
  it('läuft nur auf der Übersicht, nach der Einführung, ohne Demo', () => {
    expect(auftrittZeigen(ja)).toBe(true);
    expect(auftrittZeigen({ ...ja, view: 'chapter' })).toBe(false);
    expect(auftrittZeigen({ ...ja, onboardingDone: false })).toBe(false);
    expect(auftrittZeigen({ ...ja, demo: true })).toBe(false);
  });
  it('nie bei «weniger Bewegung», nie zweimal je Sitzung', () => {
    expect(auftrittZeigen({ ...ja, wenigerBewegung: true })).toBe(false);
    expect(auftrittZeigen({ ...ja, schonGesehen: true })).toBe(false);
  });
  it('nie direkt nach der Vorstellungsseite (Code-Wand mit eigener Bewegung)', () => {
    expect(auftrittZeigen({ ...ja, zugang: false })).toBe(false);
    const quelle = readFileSync(new URL('../auftritt.js', import.meta.url), 'utf8');
    expect(quelle).toContain(`'${ZUGANG_KEY}'`);
  });
});

describe('wenigerBewegung', () => {
  const fenster = (reduce, app) => ({ matchMedia: () => ({ matches: reduce }), localStorage: speicher(app ? { or5_reducemotion: '1' } : {}) });
  it('System oder App-Schalter genügt; ohne Auskunft gilt ruhig', () => {
    expect(wenigerBewegung(fenster(false, false))).toBe(false);
    expect(wenigerBewegung(fenster(true, false))).toBe(true);
    expect(wenigerBewegung(fenster(false, true))).toBe(true);
    expect(wenigerBewegung({})).toBe(true);
  });
});

describe('schonGesehenUndMerken', () => {
  it('erst nein, dann ja; gesperrter Speicher gilt als gesehen', () => {
    const s = speicher();
    expect(schonGesehenUndMerken(() => s)).toBe(false);
    expect(schonGesehenUndMerken(() => s)).toBe(true);
    expect(s.getItem(AUFTRITT_SCHLUESSEL)).toBe('1');
    expect(schonGesehenUndMerken(() => ({ getItem: () => null, setItem: () => { throw new Error('voll'); } }))).toBe(true);
  });
  it('wirft schon das Lesen des Speichers (Safari, Cookies blockiert): kein Absturz, kein Auftritt', () => {
    expect(schonGesehenUndMerken(() => { throw new Error('SecurityError'); })).toBe(true);
    const gesperrt = { matchMedia: () => ({ matches: false }) };
    Object.defineProperty(gesperrt, 'localStorage', { get() { throw new Error('SecurityError'); } });
    expect(wenigerBewegung(gesperrt)).toBe(false);
  });
});

describe('Auftritt-Bild', () => {
  it('Licht der Stunde: Sonne am Tag, Mond in der Nacht', () => {
    expect(lichtDerStunde(7).art).toBe('sonne');
    expect(lichtDerStunde(12).art).toBe('sonne');
    expect(lichtDerStunde(19).art).toBe('sonne');
    expect(lichtDerStunde(23).art).toBe('mond');
    expect(lichtDerStunde(3).art).toBe('mond');
  });
  it('etwa 2,3 s, aus den Zeit-Tokens', () => {
    expect(FREI).toBe(3 * duration.cinematic + duration.slow + duration.fast);
    expect(FREI).toBeGreaterThan(2000);
    expect(ENDE - FREI).toBe(duration.slow); // weg schneller als kommen
  });
  it('deckender Grund, stumm für Screenreader, kein Glas, kein Schatten', () => {
    const html = renderToStaticMarkup(React.createElement(Auftritt, { palette: DARK_PALETTE, jetzt: new Date(2026, 10, 30, 12), onFertig: () => {} }));
    expect(html).toMatch(/class="mp-auftritt" aria-hidden="true"/);
    expect(html).toContain(`background:${DARK_PALETTE.bg}`);
    expect(html).not.toMatch(/backdrop-filter|box-shadow|blur\(/);
  });
});
