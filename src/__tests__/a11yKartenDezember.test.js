// Barrierefreiheit aus dem Vortor vom 21.12.2026 (Karte maloja): Suche sagt die Trefferzahl an, Trefferzeilen
// sind 44 px hoch, Sprünge achten auf «Reduzierte Bewegung», nach «Abbrechen» steht der Fokus wieder am Knopf.
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { SearchView } from '../SearchView.jsx';
import { zurErwachsenenErfassung } from '../ChapterView.jsx';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import rm from '../i18n/rm.js';

const palette = new Proxy({}, { get: (_, k) => (typeof k === 'string' ? '#777777' : undefined) });
const t = (k, p = {}) => {
  let v = k.split('.').reduce((o, s) => o?.[s], de) ?? k;
  if (typeof v === 'object') v = v.sie;
  return v.replace(/\{(\w+)\}/g, (m, s) => (s in p ? p[s] : m));
};
const quelle = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
afterEach(() => vi.unstubAllGlobals());

describe('Suche', () => {
  const suche = (anfrage) => {
    vi.stubGlobal('sessionStorage', { getItem: () => anfrage, setItem: () => {} });
    return renderToStaticMarkup(React.createElement(SearchView, { palette, t, chapters: [], onNavigate: () => {} }));
  };
  const ansage = (html) => html.match(/<[a-z]+ role="status"[^>]*>([^<]*)</)?.[1];
  const zeilen = (html) => html.match(/<button[^>]*>/g) || [];

  it('sagt die Trefferzahl an, und sie stimmt mit den Zeilen überein', () => {
    const html = suche('ver');
    expect(zeilen(html).length).toBeGreaterThan(1);
    expect(ansage(html)).toBe(zeilen(html).length + ' Treffer');
  });
  it('sagt «Keine Treffer», und ohne Anfrage ist die Ansage da, aber leer', () => {
    expect(ansage(suche('xyzqw'))).toBe('Keine Treffer');
    expect(ansage(suche(''))).toBe('');
  });
  it('Trefferzeilen sind mindestens 44 px hoch', () => {
    for (const z of zeilen(suche('ver'))) expect(z).toMatch(/min-height:44px/);
  });
  it('Texte in allen fünf Sprachen, Mehrzahl mit Platzhalter', () => {
    for (const s of [de, en, fr, it_, rm]) {
      expect(s.search.trefferEins).toMatch(/^1 /);
      expect(s.search.trefferViele).toContain('{n}');
    }
  });
});

describe('Reduzierte Bewegung', () => {
  const sprung = ({ schalter, system }) => {
    vi.stubGlobal('document', { documentElement: { dataset: schalter ? { reduceMotion: '1' } : {} } });
    vi.stubGlobal('window', { matchMedia: () => ({ matches: system }) });
    let art;
    zurErwachsenenErfassung({ getElementById: () => ({ scrollIntoView: (o) => { art = o.behavior; } }) });
    return art;
  };
  it('Sprung ist weich, ausser der Schalter in der App oder das System will Ruhe', () => {
    expect(sprung({ schalter: false, system: false })).toBe('smooth');
    expect(sprung({ schalter: true, system: false })).toBe('auto');
    expect(sprung({ schalter: false, system: true })).toBe('auto');
  });
  it('keine Datei springt mehr fest mit behavior: «smooth»', () => {
    for (const d of ['../ChapterView.jsx', '../Tour.jsx', '../CalendarReminders.jsx']) {
      expect(quelle(d), d).not.toMatch(/behavior: 'smooth'/);
      expect(quelle(d), d).toContain('sprungArt()');
    }
  });
});

describe('Automatische Sicherungen', () => {
  it('merkt sich den auslösenden Knopf und gibt ihm nach der Rückfrage den Fokus zurück', () => {
    const src = quelle('../components/AutoSicherungen.jsx');
    expect(src).toMatch(/ausloeser\.current = e\.currentTarget/);
    expect(src).toMatch(/ausloeser\.current\.focus\(\)/);
  });
});
