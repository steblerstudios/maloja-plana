import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';
import { PflegeAblauf } from '../PflegeAblauf.jsx';

// Jährliche Erinnerung Betreuungsgutschrift (Entscheid Stebler Studios 21.12.2026, Variante a). Der 15. Januar ist ein
// Vorschlag; der Text muss sagen, dass es keinen Stichtag gibt, und die Fünf-Jahres-Regel nennen (AHVG 29septies Abs. 5).
const palette = new Proxy({}, { get: (_, k) => (typeof k === 'string' ? '#777777' : undefined) });
const tVon = (d) => (schluessel, p) => {
  const wert = String(schluessel).split('.').reduce((o, k) => (o == null ? undefined : o[k]), d);
  let text = wert && typeof wert === 'object' ? (wert.sie ?? Object.values(wert)[0]) : wert;
  if (typeof text !== 'string') return schluessel;
  if (p) for (const [k, v] of Object.entries(p)) text = text.split('{' + k + '}').join(String(v));
  return text;
};

describe('Pflege-Ablauf: jährliche Erinnerung Betreuungsgutschrift', () => {
  it('Schritt 1 zeigt den Erinnerungsknopf', () => {
    const t = tVon(de);
    const html = renderToStaticMarkup(React.createElement(PflegeAblauf, { palette, t, onNavigate: () => {} }));
    expect(html).toContain(t('pflege.erinnerung.button'));
    expect(html).toContain('29septies Abs. 5');
  });

  for (const [code, d] of Object.entries({ de, fr, it: it_, en, rm })) {
    it(`${code}: alle Texte da, Vorschlag statt Frist, Abs. 5 und Art. 52l genannt`, () => {
      const e = d.pflege.erinnerung;
      for (const k of ['text', 'button', 'done', 'kalender', 'titel', 'notiz']) expect(e[k], k).toBeTruthy();
      const text = typeof e.text === 'string' ? e.text : e.text.sie + e.text.du;
      expect(text).toMatch(/29septies/);
      expect(text).toMatch(/15/);
      expect(e.notiz).toMatch(/52l/);
    });
  }
});
