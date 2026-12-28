// Wächter · Behörden-Fäden (Stebler Studios 28.11.2026, Skizze _werkbank/entwuerfe/behoerden-wohnen-faeden.html,
// «Alle vier bauen»). Wohnen und Behörden bleiben zwei Kapitel; vier Fäden verbinden sie, je mit dem kleinen Zeichen der
// anderen Seite: bei Wohnen das Gemeindehaus (art 'amt'), bei Behörden das Haus (art 'haus').
//   1 Gemeinde · 2 Mietbeiträge · 3 Schlichtung · 4 Wohnsitzbestätigung
import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import de from '../i18n/de.js';
import { createT } from '../i18n/index.js';
import { LIGHT_PALETTE } from '../config/constants.js';
import { DEMO_DATA } from '../config/demoData.js';

// Die Gemeinde kommt nachgeladen (useEffect, läuft im Server-Render nicht): hier fest «Zürich», wie lookupPLZ('8004').
vi.mock('../hooks/useGemeinde.js', () => ({
  useGemeinde: (plz) => (String(plz || '').trim() ? { state: 'eindeutig', gemeinde: 'Zürich', kanton: 'ZH' } : { state: 'keinePlz' }),
}));

const { WohnenZuhause } = await import('../bereiche/wohnen/wohnen.js');
const { BehoerdenZuhause } = await import('../bereiche/behoerden/behoerden.js');
const { gemeindeLage, wohnadresse } = await import('../utils/gemeinde.js');
const { gemeindeLage: ausBehoerden } = await import('../bereiche/behoerden/rechnung.js');

const t = createT({ de }, 'de', 'sie');
const SRC = path.resolve(__dirname, '..');
const lies = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const wohnen = (d = DEMO_DATA) => renderToStaticMarkup(React.createElement(WohnenZuhause, { palette: LIGHT_PALETTE, t, wohnen: d.wohnen, allData: d, isDarkMode: false, onNavigate: () => {} }));
const behoerden = (d = DEMO_DATA) => renderToStaticMarkup(React.createElement(BehoerdenZuhause, {
  palette: LIGHT_PALETTE, t, behoerden: d.behoerden, allData: d, checked: {}, onToggle: () => {}, onNavigate: () => {}, isDarkMode: false,
}));
const faeden = (html, art) => (html.match(new RegExp('data-faden-zeichen="' + art + '"', 'g')) || []).length;
const basel = { ...DEMO_DATA, basis: { ...DEMO_DATA.basis, canton: 'BS' }, wohnen: { ...DEMO_DATA.wohnen, postalCode: '4051', city: 'Basel' } };
const eigentum = { ...DEMO_DATA, wohnen: { ...DEMO_DATA.wohnen, rentAmount: '', mortgageStatus: 'yes', mortgagePayment: '1400' } };

describe('Behörden-Fäden · Wohnen trägt das Gemeindehaus', () => {
  it('1 Gemeinde und 4 Wohnsitzbestätigung unter der Adresse, 3 Schlichtung bei der Vermieterschaft', () => {
    const html = wohnen();
    expect(html).toContain('data-faden="gemeinde"');
    expect(html).toContain('Gemeinde Zürich ›');
    expect(html).toContain('data-faden="wohnsitz"');
    expect(html).toContain('Wohnsitzbestätigung: offen ›');
    expect(html).toContain('data-faden="mietesteigt"');
    expect(html).toContain('data-faden="wohnunggekuendigt"');
    expect(html).toContain('Schlichtungsbehörde, innert 30 Tagen nach Empfang (OR Art. 270b Abs. 1, Art. 273 Abs. 1)');
    // Bei Wohnen nur das Gemeindehaus, nie das Haus.
    expect(faeden(html, 'haus')).toBe(0);
    expect(faeden(html, 'amt')).toBeGreaterThanOrEqual(4);
  });
  it('2 Mietbeiträge nur, wo der Kanton ein Programm hat (Maria ZH: keins, Basel-Stadt: eins)', () => {
    expect(wohnen()).not.toContain('data-faden="mietbeitraege"');
    const html = wohnen(basel);
    expect(html).toContain('data-faden="mietbeitraege"');
    expect(html).toContain('Ein Gesuch bei einer Stelle, darum auch unter Behörden.');
  });
  it('ohne Adresse kein Faden unter der Adresse; mit Hypothek keine Schlichtung im Mietrecht', () => {
    const ohne = wohnen({ ...DEMO_DATA, wohnen: { ...DEMO_DATA.wohnen, address: '', postalCode: '', city: '' } });
    expect(ohne).not.toContain('data-faden="gemeinde"');
    expect(ohne).not.toContain('data-faden="wohnsitz"');
    expect(wohnen(eigentum)).not.toContain('data-faden="mietesteigt"');
  });
});

describe('Behörden-Fäden · Behörden trägt das Haus', () => {
  it('3 Schlichtung am Rechtsbeistand, zur Miete, nicht mit Hypothek', () => {
    const html = behoerden();
    expect(html).toContain('data-teil="faden-schlichtung"');
    expect(html).toContain('data-faden="mietesteigt"');
    expect(html).toContain('data-faden="wohnunggekuendigt"');
    expect(faeden(html, 'amt')).toBe(0);
    expect(behoerden(eigentum)).not.toContain('data-faden="mietesteigt"');
  });
  it('2 Mietbeiträge unter «Warum ›» beim Wegweiser, nur mit Programm im Wohnkanton', () => {
    expect(behoerden()).not.toContain('data-faden="mietbeitraege"');
    expect(behoerden(basel)).toContain('Mietbeiträge bei Wohnen ›');
  });
  it('1 Tür und 4 Gang Wohnsitz: Adresse und Wege zu Wohnen stehen in den Karten (beide erst nach Antippen sichtbar)', () => {
    const src = lies('bereiche/behoerden/zuhause.jsx');
    expect(src).toMatch(/faeden-gemeinde[\s\S]{0,200}faden\('adresse'[\s\S]{0,200}faden\('umzug'/);
    expect(src).toMatch(/g\.id === 'wohnsitzbestaetigung'[\s\S]{0,300}faden\('wohnsitz'/);
    expect(t('faeden.wohnadresse', { adresse: wohnadresse(DEMO_DATA.wohnen) })).toBe('Wohnadresse: Langstrasse 42, 8004 Zürich');
  });
});

describe('Behörden-Fäden · eine Gemeinde-Rechnung für beide', () => {
  it('Behörden reicht dieselbe Rechnung weiter; Adresse als eine Zeile', () => {
    expect(ausBehoerden).toBe(gemeindeLage);
    expect(gemeindeLage([{ gemeinde: 'Zürich', kanton: 'ZH' }])).toMatchObject({ state: 'eindeutig', gemeinde: 'Zürich' });
    expect(gemeindeLage([{}, {}]).state).toBe('mehrdeutig');
    expect(gemeindeLage([]).state).toBe('ohne');
    expect(wohnadresse({ address: ' Langstrasse 42 ', postalCode: '8004', city: 'Zürich' })).toBe('Langstrasse 42, 8004 Zürich');
    expect(wohnadresse({ city: 'Zürich' })).toBe('Zürich');
    expect(wohnadresse(null)).toBe('');
  });
});

// Fachprüfung #931 (06.12.2026): Schlichtung und Mietbeiträge nur mit Beleg für Miete (OR Art. 253).
// Vorher galt nur «Hypothek > 0» als Eigentum: Eigentum ohne Hypothek oder gar keine Wohndaten zeigten Mietrecht.
describe('Behörden-Fäden · nur zur Miete, mit Beleg', () => {
  const ohneHypothek = { ...DEMO_DATA, wohnen: { ...DEMO_DATA.wohnen, rentAmount: '', mortgageStatus: 'no', mortgagePayment: '', propertyValue: '800000', utilities: '300' } };
  const ohneMiete = { ...DEMO_DATA, wohnen: { ...DEMO_DATA.wohnen, rentAmount: '' } };
  const baselEigentum = { ...basel, wohnen: { ...basel.wohnen, rentAmount: '', mortgageStatus: 'no', propertyValue: '900000' } };
  it('Eigentum ohne Hypothek: keine Schlichtung, weder bei Wohnen noch bei Behörden', () => {
    expect(wohnen(ohneHypothek)).not.toContain('data-faden="mietesteigt"');
    expect(behoerden(ohneHypothek)).not.toContain('data-faden="mietesteigt"');
  });
  it('ohne erfasste Miete wird nicht «Miete» angenommen', () => {
    expect(wohnen(ohneMiete)).not.toContain('data-faden="mietesteigt"');
    expect(behoerden(ohneMiete)).not.toContain('data-faden="mietesteigt"');
  });
  it('Mietbeiträge auch bei Wohnen nur zur Miete (Basel-Stadt mit Eigentum: keiner)', () => {
    expect(wohnen(baselEigentum)).not.toContain('data-faden="mietbeitraege"');
    expect(behoerden(baselEigentum)).not.toContain('Mietbeiträge bei Wohnen ›');
  });
  it('der Fristsatz sagt, ab wann die 30 Tage laufen', () => {
    expect(de.faeden.schlichtung).toContain('innert 30 Tagen nach Empfang');
  });
});
