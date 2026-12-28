// Fassung 6 · Kapitel Behörden (Runde 9, Entwurf AD; Stebler Studios 25.10.2026 «Bau Behörden 1 bis 7 und 9»):
// Kasten «Folgende Stände …» weg · Zusammenfassung mit Steuererklärung und Betreibungsregister · Steuerfrist als
// Kalenderblatt · Behördengänge offen · «Für den Fall der Fälle» · «Rechtliche Vertretung: nicht erfasst» ·
// Querverweis Steuern ↔ Finanzen · Marias Steuerfrist mit Quelle (31.03.2027).
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ChapterViewComplete } from '../ChapterView.jsx';
import MirrorCards from '../MirrorCards.jsx';
import { BehoerdenZuhause as BehoerdenInstrument, GAENGE, gangErledigt } from '../bereiche/behoerden/behoerden.js';
import { getChapters, LIGHT_PALETTE } from '../config/constants.js';
import { createT } from '../i18n/index.js';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import rm from '../i18n/rm.js';
import { DEMO_DATA } from '../config/demoData.js';

const t = createT({ de }, 'de', 'sie');
const chapters = getChapters(t);
const nurText = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const kapitel = (key, data, allData = DEMO_DATA) => nurText(renderToStaticMarkup(React.createElement(ChapterViewComplete, {
  palette: LIGHT_PALETTE, t, chapter: chapters.find((c) => c.key === key), data, allData: { ...allData, [key]: data },
  onUpdate: () => {}, onUpdateIn: () => {}, onNavigate: () => {},
})));
// `wahlAnfang`: seit 28.11.2026 zeigt die Karte unter dem Haus anfangs die Steuerfrist; 0 zeigt den ersten Gang.
const instrument = (behoerden = DEMO_DATA.behoerden, checked = {}, wahlAnfang = null) => nurText(renderToStaticMarkup(React.createElement(BehoerdenInstrument, {
  palette: LIGHT_PALETTE, t, behoerden, onNavigate: () => {}, checked, onToggle: () => {}, wahlAnfang,
})));
const QUELLE = fs.readFileSync(path.resolve(__dirname, '../ChapterView.jsx'), 'utf8');

describe('Kapitel Behörden', () => {
  it('der Kasten «Folgende Stände und Fristen sind erfasst» ist weg', () => {
    expect(kapitel('behoerden', DEMO_DATA.behoerden)).not.toContain('Folgende Stände und Fristen sind erfasst');
    expect(QUELLE).not.toContain("tr('behördenStatus.intro')");
  });
  // Dritte Runde (23.11.2026 abends, wie Wohnen): mit Szene trägt sie Kanton, offene Erklärungen und Betreibungsregister
  // selbst; die Zusammenfassung wäre doppelt. Ohne Szene (kein allData) steht sie wie bisher.
  it('Zusammenfassung: mit Szene weg, ohne Szene mit Steuererklärung und Betreibungsregister', () => {
    const satz = 'Ihre Steuerangelegenheiten laufen über den Kanton Zürich. Keine offene Steuererklärung, laut Ihren Angaben ist das Betreibungsregister ohne Einträge.';
    expect(kapitel('behoerden', DEMO_DATA.behoerden)).not.toContain(satz);
    const ohneSzene = renderToStaticMarkup(React.createElement(MirrorCards, { chapterKey: 'behoerden', data: DEMO_DATA.behoerden, palette: LIGHT_PALETTE, t }));
    expect(ohneSzene).toContain(satz);
  });
  // Seit dem Muster M2 (25.10.2026) gilt das für jedes Kapitel: leere Felder stehen leise in «Nicht erfasst: …»
  // (vorher eine eigene Zeile nur für die Vertretung).
  // Seit der zweiten Runde (23.11.2026) steht Behörden mit Szene: der Rechtsbeistand am Rand («noch leer»), die Liste mit
  // «Nicht erfasst: …» erst unter «Alle Angaben».
  it('Vertretung leer: am Rand «Rechtsbeistand noch leer», in «Alle Angaben» «Nicht erfasst: Rechtsbeistand …»', () => {
    expect(kapitel('behoerden', DEMO_DATA.behoerden)).toMatch(/Rechtsbeistand noch leer/);
    expect(kapitel('behoerden', { ...DEMO_DATA.behoerden, legalRepresentative: 'Anwältin X' })).toMatch(/Rechtsbeistand: Anwältin X/);
    const liste = (b) => nurText(renderToStaticMarkup(React.createElement(ChapterViewComplete, {
      palette: LIGHT_PALETTE, t, chapter: chapters.find((c) => c.key === 'behoerden'), data: b, allData: { ...DEMO_DATA, behoerden: b },
      onUpdate: () => {}, onUpdateIn: () => {}, onNavigate: () => {}, anfangsOffen: 'liste',
    })));
    expect(liste(DEMO_DATA.behoerden)).toMatch(/Nicht erfasst: Rechtsbeistand[,.]/);
    expect(liste({ ...DEMO_DATA.behoerden, legalRepresentative: 'Anwältin X' })).not.toMatch(/Nicht erfasst: Rechtsbeistand[,.]/);
  });
});

describe('Instrument oben', () => {
  it('Steuerfrist als Kalenderblatt mit Satz, offen, Weg zu Steuern und zum Kapitel Finanzen', () => {
    const text = instrument();
    expect(text).toContain('Steuererklärung fällig am 31. März 2027');
    // Die offenen Erklärungen stehen seit der dritten Runde (23.11.2026 abends) nur noch im Kopf, nicht doppelt bei der Frist.
    expect(text).toContain('Offene Erklärungen 0');
    expect(text).not.toContain('Offene Steuererklärungen: 0');
    expect(text).toContain('Alles zu Ihren Steuern');
    expect(text).toContain('Steuerbetrag und Belastung');
  });
  it('verpasste Frist: der belegte Hinweis bleibt', () => {
    expect(instrument({ ...DEMO_DATA.behoerden, taxFilingDeadline: '2020-03-31', pendingTaxReturns: '1' })).toContain('Die erfasste Frist ist vorbei.');
  });
  it('Behördengänge offen: 5 Gänge, «Steuererklärung eingereicht» als Vorschlag bei 0 offen', () => {
    expect(GAENGE).toHaveLength(5);
    expect(GAENGE.map((g) => g.id)).not.toContain('patientenverfuegung');
    // Seit der Nachprüfung nur mit Frist (dann mit Steuerjahr), siehe unten.
    expect(gangErledigt('steuererklaerung', {}, { pendingTaxReturns: '0', taxFilingDeadline: '2027-03-31' })).toBe(true);
    expect(gangErledigt('steuererklaerung', {}, { pendingTaxReturns: '0' })).toBe(false);
    expect(gangErledigt('steuererklaerung', { steuererklaerung: false }, { pendingTaxReturns: '0', taxFilingDeadline: '2027-03-31' })).toBe(false);
    expect(gangErledigt('steuererklaerung', {}, { pendingTaxReturns: '1' })).toBe(false);
    expect(instrument(DEMO_DATA.behoerden, {}, 0)).toContain('1 von 5 erledigt.');
  });
  // Seit der zweiten Runde am Rand, mit dem Satz «Ihr Testament gehört hierher …».
  it('«Für den Fall der Fälle»: nur das Testament, die Vorsorge steht im Notfall (F7-K5-2)', () => {
    const text = instrument();
    expect(text).toContain('Ihr Testament gehört hierher.');
    expect(text).toMatch(/Testament: Nein/);
    expect(text).toContain('Vorsorge im Kapitel Notfall');
    expect(text).not.toMatch(/Vorsorgeauftrag Noch nicht/);
    expect(text).not.toMatch(/Patientenverfügung Noch nicht/);
  });
});

describe('Querverweis und Beispiel', () => {
  it('Finanzen: «Passend» führt zu Steuerfrist & Steuererklärung', () => {
    const text = kapitel('finanzen', DEMO_DATA.finanzen);
    expect(text).toContain('Steuerfrist & Steuererklärung');
  });
  it('Maria: Steuerfrist 31.03.2027 (ZStB Nr. 133.1), nicht in der Vergangenheit', () => {
    expect(DEMO_DATA.behoerden.taxFilingDeadline).toBe('2027-03-31');
  });
});

describe('Texte in allen fünf Sprachen', () => {
  for (const [name, s] of Object.entries({ en, fr, it: it_, rm })) {
    it(name, () => {
      for (const k of Object.keys(de.behoerdenInstrument)) expect(s.behoerdenInstrument?.[k], name + ' ' + k).toBeTruthy();
      for (const k of ['keineOffene', 'eineOffene', 'offene', 'betreibungLeer', 'betreibungEintraege']) expect(s.mirror.behoerden[k], name + ' ' + k).toBeTruthy();
      // Muster M2 (25.10.2026): «Nicht erfasst: …» für alle Kapitel statt der eigenen Vertretungs-Zeile.
      expect(s.chapterView.abschnitt.nichtErfasst).toContain('{liste}');
      expect(s.chapterView.passend.steuerfrist).toBeTruthy();
    });
  }
});

// Nachprüfung 25.10.2026 (swiss-precision Muss): der Haken nennt das Steuerjahr und ist als Vorschlag gekennzeichnet —
// sonst stand «Steuererklärung eingereicht» angehakt neben der Frist fürs nächste Jahr.
import { erledigtesSteuerjahr, offeneErklaerungen } from '../bereiche/behoerden/behoerden.js';
import { LIGHT_PALETTE as PALETTE_K51 } from '../config/constants.js';

describe('F7-K5-1: Behörden nennt dieselbe Steuerzahl wie Finanzen', () => {
  const zeile = (allData) => nurText(renderToStaticMarkup(React.createElement(BehoerdenInstrument, { palette: PALETTE_K51, t: (k, p) => k + (p ? JSON.stringify(p) : ''), behoerden: DEMO_DATA.behoerden, onNavigate: () => {}, allData })));
  it('Beispiel Maria: Gesamtbetrag mit Schätzung', () => {
    expect(zeile(DEMO_DATA)).toContain('instrumente.steuerGanz');
    // 19.11.2026: 8’431 → 9’635, weil Maria jetzt einen 13. Monatslohn hat (dreizehnter: 'yes').
    expect(zeile(DEMO_DATA)).toContain('9’635');
    expect(zeile(DEMO_DATA)).toContain('tax.roughEstimateBadge');
  });
  it('mögliche Quellensteuer und ohne Profil: keine Zahl', () => {
    expect(zeile({ ...DEMO_DATA, ausbildung: { ...DEMO_DATA.ausbildung, workPermit: 'b' } })).not.toContain('instrumente.steuerGanz');
    expect(zeile(undefined)).not.toContain('instrumente.steuerGanz');
  });
});

describe('Nachprüfung: Steuerjahr und leere Werte', () => {
  const heute = new Date(2026, 9, 25);
  it('Frist noch vor uns, 0 offen: das Jahr davor ist erledigt (2027 → 2025)', () => {
    expect(erledigtesSteuerjahr({ taxFilingDeadline: '2027-03-31', pendingTaxReturns: '0' }, heute)).toBe(2025);
  });
  it('Frist vorbei, 0 offen: die Erklärung zu dieser Frist ist erledigt (2026 → 2025)', () => {
    expect(erledigtesSteuerjahr({ taxFilingDeadline: '2026-03-31', pendingTaxReturns: '0' }, heute)).toBe(2025);
  });
  it('ohne Frist oder mit offenen: kein Jahr, kein Vorschlag', () => {
    expect(erledigtesSteuerjahr({ pendingTaxReturns: '0' }, heute)).toBeNull();
    expect(erledigtesSteuerjahr({ taxFilingDeadline: '2027-03-31', pendingTaxReturns: '1' }, heute)).toBeNull();
  });
  // Fachprüfung 23.11.2026: eine alte Frist (mehr als ein Jahr zurück) gibt keinen Vorschlag mehr.
  it('alte Frist: kein Vorschlag aus «0 offen»', () => {
    const heute = new Date(2026, 10, 23);
    expect(erledigtesSteuerjahr({ taxFilingDeadline: '2024-03-31', pendingTaxReturns: '0' }, heute)).toBeNull();
    expect(erledigtesSteuerjahr({ taxFilingDeadline: '2025-03-31', pendingTaxReturns: '0' }, heute)).toBe(2024);
    expect(erledigtesSteuerjahr({ taxFilingDeadline: '2027-03-31', pendingTaxReturns: '0' }, heute)).toBe(2025);
  });
  it('leer, null und Leerzeichen heissen «nicht erfasst»', () => {
    expect(offeneErklaerungen({ pendingTaxReturns: null })).toBeNull();
    expect(offeneErklaerungen({ pendingTaxReturns: ' ' })).toBeNull();
    expect(offeneErklaerungen({ pendingTaxReturns: ' 0' })).toBe(0);
    expect(kapitel('behoerden', { ...DEMO_DATA.behoerden, pendingTaxReturns: null })).not.toContain('Keine offene Steuererklärung');
  });
  it('Maria: «Steuererklärung 2025 eingereicht» mit Hinweis auf den Vorschlag', () => {
    const text = instrument(DEMO_DATA.behoerden, {}, 0);
    expect(text).toContain('Steuererklärung 2025 eingereicht');
    expect(text).toContain('Vorgeschlagen, weil 0 offene Steuererklärungen erfasst sind');
  });
});
