// Fassung 6 · Kapitel Ausbildung (Runde 9, Entwurf AC; gebaut Abnahme 25.10.2026, Stebler Studios «Bau Ausbildung 1 bis 5»):
// Zusammenfassung mit Arbeitgeber, Dauer und Stunden · «Wo steht Ihr Lohn?» oben · Vorschau des Lebenslaufs ·
// Werte nicht mehr über den Kartenrand · «Aufenthaltsbewilligung» bei Schweizer/innen «nicht nötig».
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ChapterViewComplete } from '../ChapterView.jsx';
import { LebenslaufVorschau } from '../components/LebenslaufVorschau.jsx';
import { getChapters, LIGHT_PALETTE } from '../config/constants.js';
import { createT } from '../i18n/index.js';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import rm from '../i18n/rm.js';
import { DEMO_DATA } from '../config/demoData.js';
import { MirrorCards } from '../MirrorCards.jsx';

const t = createT({ de }, 'de', 'sie');
const chapters = getChapters(t);
const nurText = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
// Seit dem Bauplan (29.11.2026) stehen die Angaben zur Arbeit am Bild; die Liste klappt unter «Alle Angaben» auf ('liste').
const kapitel = (ausbildung = DEMO_DATA.ausbildung, allData = DEMO_DATA) => nurText(renderToStaticMarkup(React.createElement(ChapterViewComplete, {
  palette: LIGHT_PALETTE, t, chapter: chapters.find((c) => c.key === 'ausbildung'), data: ausbildung, allData: { ...allData, ausbildung },
  onUpdate: () => {}, onUpdateIn: () => {}, onNavigate: () => {}, anfangsOffen: 'liste',
})));
const QUELLE = fs.readFileSync(path.resolve(__dirname, '../ChapterView.jsx'), 'utf8');

// Runde 6 (Stebler Studios 29.11.2026, «Satz über dem Kopf weg»): der Satz steht nicht mehr auf der Kapitelseite; der
// Baustein (MirrorCards) bleibt und wird hier direkt geprüft.
const satz = (ausbildung = DEMO_DATA.ausbildung) => nurText(renderToStaticMarkup(React.createElement(MirrorCards, { chapterKey: 'ausbildung', data: ausbildung, allData: { ...DEMO_DATA, ausbildung }, palette: LIGHT_PALETTE, t })));
describe('Zusammenfassung', () => {
  it('steht nicht mehr über dem Kopf der Kapitelseite', () => {
    expect(kapitel()).not.toContain('Aktuell tätig als');
  });
  it('Maria: Arbeitgeber, seit wann, wie lange, Stunden', () => {
    expect(satz()).toMatch(/Bachelor\. Aktuell tätig als Pflegefachfrau FH — bei Kantonsspital Zürich seit 01\.04\.2019 \(\d+ Jahre(, \d+ Monate?)?\), 42 Std\.\/Woche\./);
  });
  it('ohne Datum und Stunden: nur der Grundsatz mit Arbeitgeber', () => {
    const a = { ...DEMO_DATA.ausbildung, employmentStart: '', workHoursPerWeek: '' };
    expect(satz(a)).toContain('Bachelor. Aktuell tätig als Pflegefachfrau FH — bei Kantonsspital Zürich.');
  });
});

describe('Oben im Kapitel', () => {
  // F7-K4-1 (01.11.2026) «Der Lohnvergleich gehört zur Arbeit», seit 29.11.2026 als Meterstab im Treppenhaus
  // (bereiche/ausbildung, Wächter bauplanAusbildung.test.js) statt als Barometer aus FinanzAuswertung.
  it('F7-K4-1: der Lohnvergleich steht hier, nachgeladen, im Treppenhaus', () => {
    expect(QUELLE).toContain("import('./bereiche/ausbildung/ausbildung.js')");
    expect(fs.readFileSync(path.resolve(__dirname, '../bereiche/ausbildung/zuhause.jsx'), 'utf8')).toContain('lohnLage(daten)');
  });
  it('Vorschau des Lebenslaufs nur aus erfassten Angaben', () => {
    const text = nurText(renderToStaticMarkup(React.createElement(LebenslaufVorschau, { palette: LIGHT_PALETTE, t, ausbildung: DEMO_DATA.ausbildung, allData: DEMO_DATA, onNavigate: () => {} })));
    expect(text).toContain('Maria Muster');
    expect(text).toContain('Pflegefachfrau FH · Zürich · maria.muster@example.ch');
    expect(text).toContain('seit 04/2019 · Pflegefachfrau FH, Kantonsspital Zürich');
    expect(text).toContain('Bachelor, ZHAW · CAS Notfallpflege');
    expect(text).toContain('Lebenslauf erstellen ›');
  });
  it('ohne Angaben: keine Vorschau', () => {
    expect(renderToStaticMarkup(React.createElement(LebenslaufVorschau, { palette: LIGHT_PALETTE, t, ausbildung: {}, allData: { basis: {} } }))).toBe('');
  });
});

describe('Angaben', () => {
  it('Schweizer/in: «Aufenthaltsbewilligung nicht nötig (Schweizer Bürgerrecht)»', () => {
    expect(kapitel()).toContain('Aufenthaltsstatus (Ausweis) nicht nötig (Schweizer Bürgerrecht)');
  });
  it('mit Bewilligung: die Bewilligung wie bisher', () => {
    expect(kapitel({ ...DEMO_DATA.ausbildung, workPermit: 'b' })).toContain('Aufenthaltsstatus (Ausweis) B');
  });
  // Muster M1 (25.10.2026) löst die Spalten 3 : 2 ab: Zeilen wie im Entwurf — die Bezeichnung nimmt den
  // Platz, den der Wert übrig lässt (trennt nach Silben), der Wert höchstens 62 % und bricht nur
  // zwischen Wörtern. Bei 3 : 2 brachen Telefonnummern («+41 79 654 32 / 10»).
  it('Zeilen: Bezeichnung nimmt den Rest und trennt nach Silben, Wert höchstens 62 %', () => {
    expect(QUELLE).toMatch(/'dt', \{ style: \{[^}]*flex: '1 1 0'[^}]*hyphens: 'auto'/);
    expect(QUELLE).toMatch(/'dd', \{ style: \{[^}]*maxWidth: '62%'[^}]*overflowWrap: 'break-word'/);
  });
});

describe('Texte in allen fünf Sprachen', () => {
  for (const [name, s] of Object.entries({ en, fr, it: it_, rm })) {
    it(name, () => {
      for (const k of Object.keys(de.lebenslaufVorschau)) expect(s.lebenslaufVorschau?.[k], name + ' ' + k).toBeTruthy();
      for (const k of ['bei', 'seit', 'stunden']) expect(s.mirror.ausbildung[k], name + ' ' + k).toBeTruthy();
      expect(s.chapterView.bewilligungNichtNoetig).toBeTruthy();
    });
  }
});
