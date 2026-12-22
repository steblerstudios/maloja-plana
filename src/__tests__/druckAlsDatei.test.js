// Wächter (22.12.2026): Ist das Druckfenster blockiert, speichert openPrintWindow das Dokument als Datei und
// meldet es der App (Band «als Datei gespeichert, enthält persönliche Angaben» in main.jsx). Vorher geschah das
// still. Der Lebenslauf sagt es selbst und meldet darum nicht.
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import fs from 'node:fs';
import { openPrintWindow, DRUCK_ALS_DATEI } from '../utils/helpers.js';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import itSprache from '../i18n/it.js';
import rm from '../i18n/rm.js';

function umgebung({ fensterGeht }) {
  const ereignisse = [];
  const klicks = [];
  vi.stubGlobal('window', {
    open: () => (fensterGeht ? { document: { write() {}, close() {}, querySelectorAll: () => [] } } : null),
    dispatchEvent: (e) => { ereignisse.push(e.type); return true; },
  });
  vi.stubGlobal('CustomEvent', class { constructor(type) { this.type = type; } });
  vi.stubGlobal('Blob', class { constructor(teile) { this.teile = teile; } });
  vi.stubGlobal('URL', { createObjectURL: () => 'blob:x', revokeObjectURL: () => {} });
  vi.stubGlobal('document', { createElement: () => ({ click() { klicks.push(this.download); } }) });
  return { ereignisse, klicks };
}

describe('openPrintWindow: Druck als Datei', () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });
  beforeEach(() => vi.useFakeTimers());

  it('Fenster blockiert: Datei gespeichert und gemeldet', () => {
    const { ereignisse, klicks } = umgebung({ fensterGeht: false });
    expect(openPrintWindow('<p>x</p>')).toBe(null);
    expect(klicks.length).toBe(1);
    expect(ereignisse).toEqual([DRUCK_ALS_DATEI]);
  });

  it('meldet: false (Lebenslauf sagt es selbst): keine zweite Meldung', () => {
    const { ereignisse } = umgebung({ fensterGeht: false });
    openPrintWindow('<p>x</p>', { meldet: false });
    expect(ereignisse).toEqual([]);
  });

  it('Fenster offen: keine Datei, keine Meldung', () => {
    const { ereignisse, klicks } = umgebung({ fensterGeht: true });
    expect(openPrintWindow('<p>x</p>')).not.toBe(null);
    expect(klicks).toEqual([]);
    expect(ereignisse).toEqual([]);
  });

  it('die App hört auf das Ereignis und zeigt den Text in allen 5 Sprachen', () => {
    const main = fs.readFileSync(new URL('../main.jsx', import.meta.url), 'utf8');
    expect(main).toMatch(/addEventListener\(DRUCK_ALS_DATEI/);
    expect(main).toMatch(/t\('trust\.druckAlsDatei'\)/);
    for (const sprache of [de, en, fr, itSprache, rm]) expect(sprache.trust.druckAlsDatei).toBeTruthy();
  });
});
