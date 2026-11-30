// Beim Ortswechsel: Fokus auf die Überschrift (30.11.2026). Ohne DOM: kleine Attrappen.
import { describe, it, expect, vi } from 'vitest';
import { ersteUeberschrift, fokusAufUeberschrift } from '../fokusUeberschrift.js';

const element = (tag, { versteckt = false } = {}) => {
  const attr = {};
  return {
    tag, fokus: 0,
    hasAttribute: (k) => k in attr, setAttribute: (k, v) => { attr[k] = v; }, getAttribute: (k) => attr[k],
    closest: () => (versteckt ? {} : null),
    focus() { this.fokus += 1; },
  };
};
const hauptbereich = (ueberschriften) => ({
  liste: ueberschriften, fokus: 0,
  querySelectorAll() { return this.liste; },
  focus() { this.fokus += 1; },
});

describe('ersteUeberschrift', () => {
  it('nimmt die erste sichtbare, überspringt versteckte', () => {
    const v = element('h2', { versteckt: true }), h = element('h2');
    expect(ersteUeberschrift(hauptbereich([v, h]))).toBe(h);
    expect(ersteUeberschrift(hauptbereich([]))).toBeNull();
    expect(ersteUeberschrift(null)).toBeNull();
  });
});

describe('fokusAufUeberschrift', () => {
  it('Überschrift da: Fokus darauf, tabindex -1, nicht auf main', () => {
    const h = element('h2'); const m = hauptbereich([h]);
    fokusAufUeberschrift(m, { Beobachter: null });
    expect(h.fokus).toBe(1);
    expect(h.getAttribute('tabindex')).toBe('-1');
    expect(m.fokus).toBe(0);
  });
  it('noch keine Überschrift (Seite lädt nach): erst main, dann die Überschrift, sobald sie da ist', () => {
    vi.stubGlobal('document', { activeElement: null, body: {} });
    let melde;
    class Beob { constructor(cb) { melde = cb; } observe() {} disconnect() { this.zu = true; } }
    const m = hauptbereich([]);
    document.activeElement = m;
    fokusAufUeberschrift(m, { Beobachter: Beob, warte: 50 });
    expect(m.fokus).toBe(1);
    const h = element('h2'); m.liste = [h];
    melde();
    expect(h.fokus).toBe(1);
    vi.unstubAllGlobals();
  });
  it('hat die Person schon selbst etwas angewählt, bleibt der Fokus dort', () => {
    vi.stubGlobal('document', { activeElement: { anderes: true }, body: {} });
    let melde;
    class Beob { constructor(cb) { melde = cb; } observe() {} disconnect() {} }
    const m = hauptbereich([]);
    fokusAufUeberschrift(m, { Beobachter: Beob, warte: 50 });
    const h = element('h2'); m.liste = [h];
    melde();
    expect(h.fokus).toBe(0);
    vi.unstubAllGlobals();
  });
});
