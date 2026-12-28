import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import de from '../../../i18n/de.js';
import { vertretungLesen, vertretungBereinigt, vertretungHatInhalt, vertretungDruckHtml, VERTRETUNG_MAX } from '../vertretung.js';
import { Vertretungsblatt } from '../vertretungsblatt.jsx';

// «Wer übernimmt, wenn ich ausfalle?» (Entscheid Stebler Studios 21.12.2026, Variante A).
const t = (schluessel, p) => {
  const wert = String(schluessel).split('.').reduce((o, k) => (o == null ? undefined : o[k]), de);
  let text = wert && typeof wert === 'object' ? (wert.sie ?? Object.values(wert)[0]) : wert;
  if (typeof text !== 'string') return schluessel;
  if (p) for (const [k, v] of Object.entries(p)) text = text.split('{' + k + '}').join(String(v));
  return text;
};
const palette = new Proxy({}, { get: (_, k) => (typeof k === 'string' ? '#777777' : undefined) });

const maria = {
  betreute: [{ name: 'Rosa Muster', beziehung: 'Mutter', ort: 'Uster' }],
  taeglich: 'Euthyrox 50 µg um 7 Uhr\nMittagessen um 12',
  einspringen: [{ name: 'Peter Muster', telefon: '+41 79 654 32 10', wofuer: 'Medikamente' }, { name: '', telefon: '', wofuer: '' }],
  unterlagen: 'Ordner im Flur, Schlüssel bei Peter',
};

describe('vertretung · Rechnung', () => {
  it('liest fehlende und kaputte Daten als leere Form', () => {
    for (const nf of [undefined, null, {}, { vertretung: null }, { vertretung: 'x' }, { vertretung: { betreute: 'x', taeglich: 5 } }]) {
      const v = vertretungLesen(nf);
      expect(Array.isArray(v.betreute)).toBe(true);
      expect(Array.isArray(v.einspringen)).toBe(true);
      expect(typeof v.taeglich).toBe('string');
      expect(typeof v.unterlagen).toBe('string');
    }
  });

  it('nimmt nur bekannte Felder und höchstens VERTRETUNG_MAX Zeilen', () => {
    const viele = Array.from({ length: 10 }, (_, i) => ({ name: 'P' + i, geheim: 'nein' }));
    const v = vertretungLesen({ vertretung: { einspringen: viele } });
    expect(v.einspringen).toHaveLength(VERTRETUNG_MAX);
    expect(Object.keys(v.einspringen[0]).sort()).toEqual(['name', 'telefon', 'wofuer']);
  });

  it('bereinigt leere Zeilen', () => {
    expect(vertretungBereinigt(maria).einspringen).toHaveLength(1);
  });

  it('erkennt Inhalt', () => {
    expect(vertretungHatInhalt({})).toBe(false);
    expect(vertretungHatInhalt({ einspringen: [{ name: ' ', telefon: '', wofuer: '' }] })).toBe(false);
    expect(vertretungHatInhalt({ unterlagen: 'Flur' })).toBe(true);
  });
});

describe('vertretung · Druckblatt', () => {
  it('enthält alle vier Teile mit den Angaben', () => {
    const html = vertretungDruckHtml(maria, t, { name: 'Maria Muster', datum: '21.12.2026' });
    for (const s of ['Wer übernimmt, wenn ich ausfalle?', 'Rosa Muster', 'Mutter', 'Peter Muster', '+41 79 654 32 10', 'Ordner im Flur', 'Ausgefüllt von Maria Muster', 'Stand 21.12.2026']) {
      expect(html).toContain(s);
    }
    expect(html).toContain('Euthyrox 50 µg um 7 Uhr<br>Mittagessen um 12');
  });

  it('leere Teile werden Linien zum Ausfüllen von Hand', () => {
    const html = vertretungDruckHtml({}, t);
    expect((html.match(/class="linie"/g) || []).length).toBe(2 + 4 + 3 + 2);
    expect(html).not.toContain('Ausgefüllt von');
  });

  it('eingegebenes HTML wird nicht ausgeführt', () => {
    const html = vertretungDruckHtml({ betreute: [{ name: '<img src=x onerror=alert(1)>' }], taeglich: '<script>alert(1)</script>' }, t, { name: '<b>x</b>' });
    expect(html).not.toContain('<img src=x');
    expect(html).not.toContain('<script>alert');
    expect(html).not.toContain('<b>x</b>');
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;');
  });
});

describe('Vertretungsblatt · Seite', () => {
  it('leer: alle vier Fragen, je eine leere Zeile, Druckknopf, Satz zum leeren Blatt', () => {
    const html = renderToStaticMarkup(React.createElement(Vertretungsblatt, { palette, t, data: {} }));
    for (const k of ['vertretung.betreute.titel', 'vertretung.taeglich.titel', 'vertretung.einspringen.titel', 'vertretung.unterlagen.titel', 'vertretung.drucken', 'vertretung.druckLeer']) {
      expect(html).toContain(t(k).replace(/«|»/g, (m) => m));
    }
    expect((html.match(/data-zeile="betreute"/g) || []).length).toBe(1);
    expect((html.match(/data-zeile="einspringen"/g) || []).length).toBe(1);
  });

  it('mit Angaben: Werte in den Feldern, Labels mit Feld verbunden', () => {
    const html = renderToStaticMarkup(React.createElement(Vertretungsblatt, { palette, t, data: { notfall: { vertretung: maria } } }));
    expect(html).toContain('value="Rosa Muster"');
    expect(html).toContain('value="+41 79 654 32 10"');
    expect(html).toContain('for="mp-vertretung-einspringen-0-telefon"');
    expect(html).toContain('id="mp-vertretung-einspringen-0-telefon"');
    expect(html).toContain(t('vertretung.druckSatz'));
  });
});
