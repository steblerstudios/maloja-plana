import { describe, it, expect, afterEach, vi } from 'vitest';
import { pruefeStundenlohn, pruefeLohn, getMindestlohn, alleMindestlohnKantone } from '../lohnCheck.js';
import { mindestlohnBoden, lohnBandState } from '../lohnEinordnung.js';
import { stundenlohnRechnen } from '../../utils/stundenlohn.js';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Stundenlohn } from '../../Stundenlohn.jsx';
import { createT } from '../../i18n/index.js';
import de from '../../i18n/de.js';
import fr from '../../i18n/fr.js';
import it_ from '../../i18n/it.js';
import en from '../../i18n/en.js';
import rm from '../../i18n/rm.js';

// Jahres-Riegel (Deploy-Tor 19.10.2026, «sollte, kein Blocker» mit fester Frist):
// Die Mindestlöhne in data/lohnCheck.js sind für 2026 amtlich belegt. Ab dem 01.01.2027
// darf die App nicht still mit diesen Beträgen weiterrechnen — weder «ok» noch «unter dem
// Mindestlohn», weder Betrag noch Marke. Sie sagt stattdessen, dass die Werte für das
// laufende Jahr nicht belegt sind. Vorbild: `jahrVorbei` in config/kantonsModell.js (IPV).
// Keine Beträge für 2027 erfunden: fehlen amtliche Werte, bleibt es beim Hinweis.

// GE und BS haben seit 14.11.2026, NE seit 29.11.2026, TI seit 17.12.2026 amtliche Werte 2027;
// der Riegel greift für die übrigen (Stand 17.12.2026: nur noch JU).
const KANTONE = ['JU'];
const zeit = (iso) => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date(iso)); };

describe('Mindestlohn-Jahres-Riegel', () => {
  afterEach(() => { vi.useRealTimers(); });

  it('31.12.2026 23:59: die Werte 2026 gelten noch — GE brutto unter dem Boden wird benannt', () => {
    zeit('2026-12-31T23:59:00');
    const r = pruefeStundenlohn(3000, 42, 'GE', 'brutto', 'no');
    expect(r.status).toBe('unterMindestlohn');
    expect(r.mindestStunde).toBe(24.59);
    expect(r.jahr).toBe(2026);
  });

  it('01.01.2027 00:00:01: kein Urteil mit Werten 2026, sondern «nicht belegt» (JU)', () => {
    zeit('2027-01-01T00:00:01');
    const r = pruefeStundenlohn(3000, 42, 'JU', 'brutto', 'no');
    expect(r.status).toBe('jahrNichtBelegt');
    expect(r.jahr).toBe(2026);
    expect(r.laufendesJahr).toBe(2027);
    expect(r.kanton).toBe('JU');
    // Kein Betrag aus 2026 darf mitlaufen — sonst zeigt ihn irgendeine Ansicht doch an.
    expect(r).not.toHaveProperty('mindestStunde');
    expect(r).not.toHaveProperty('mindestMonat');
    expect(r).not.toHaveProperty('differenzMonat');
    expect(r).not.toHaveProperty('reduzierterBoden');
  });

  it.each(KANTONE)('%s: 2027 auch über dem Boden kein «ok» aus Werten 2026', (k) => {
    zeit('2027-03-15T12:00:00');
    expect(pruefeStundenlohn(9000, 42, k, 'brutto', 'yes').status).toBe('jahrNichtBelegt');
    expect(pruefeStundenlohn(2000, 42, k, 'brutto', 'no').status).toBe('jahrNichtBelegt');
    expect(pruefeStundenlohn(2000, 42, k, 'netto').status).toBe('jahrNichtBelegt');
  });

  it('Werte gelten nur in IHREM Jahr — auch nicht zu früh (Dezember vor dem neuen Satz)', () => {
    zeit('2025-12-15T12:00:00');
    const r = pruefeStundenlohn(3000, 42, 'GE', 'brutto', 'no');
    expect(r.status).toBe('jahrNichtBelegt');
    expect(r).toMatchObject({ jahr: 2026, laufendesJahr: 2025 });
    expect(r).not.toHaveProperty('mindestStunde');
  });

  it('Kanton ohne Mindestlohn bleibt 2027 «keinGesetz» — der Riegel betrifft nur belegte Kantone', () => {
    zeit('2027-03-15T12:00:00');
    expect(pruefeStundenlohn(3000, 42, 'ZH', 'brutto').status).toBe('keinGesetz');
  });

  it('fehlende oder unplausible Stunden fragen weiterhin zuerst nach', () => {
    zeit('2027-03-15T12:00:00');
    expect(pruefeStundenlohn(3000, 0, 'GE', 'brutto').status).toBe('unvollstaendig');
    expect(pruefeStundenlohn(3000, 80, 'GE', 'brutto').status).toBe('stundenUnplausibel');
  });

  it('pruefeLohn (Referenz-Rechnung) ist ebenfalls verriegelt', () => {
    zeit('2027-01-01T00:00:01');
    const r = pruefeLohn(3000, 'JU');
    expect(r.status).toBe('jahrNichtBelegt');
    expect(r).not.toHaveProperty('mindestStunde');
    expect(pruefeLohn(3000, 'ZH').status).toBe('keinGesetz');
  });

  it('die Rohdaten tragen ihr Jahr: 2027 für GE/NE/BS/TI, 2026 für JU', () => {
    zeit('2027-01-01T00:00:01');
    expect(getMindestlohn('GE')).toMatchObject({ chfStunde: 24.73, jahr: 2027 });
    expect(getMindestlohn('BS')).toMatchObject({ chfStunde: 22.50, jahr: 2027 });
    expect(getMindestlohn('NE')).toMatchObject({ chfStunde: 21.52, jahr: 2027 });
    expect(getMindestlohn('TI')).toMatchObject({ chfStunde: 20.50, jahr: 2027 });
    expect(getMindestlohn('JU')).toMatchObject({ chfStunde: 21.40, jahr: 2026 });
    const jahre = Object.fromEntries(alleMindestlohnKantone().map((k) => [k.kanton, k.jahr]));
    expect(jahre).toEqual({ GE: 2027, NE: 2027, JU: 2026, BS: 2027, TI: 2027 });
  });

  it('GE 2027: Befund mit dem neuen Satz 24.73', () => {
    zeit('2027-01-01T00:00:01');
    const r = pruefeStundenlohn(3000, 42, 'GE', 'brutto', 'no');
    expect(r.status).toBe('unterMindestlohn');
    expect(r.mindestStunde).toBe(24.73);
    expect(r.jahr).toBe(2027);
  });

  describe('Lohn-Barometer', () => {
    it('2026: Mindestlohn-Marke und Betrag wie bisher', () => {
      zeit('2026-06-01T12:00:00');
      expect(mindestlohnBoden('GE')).toMatchObject({ chfStunde: 24.59, jahr: 2026 });
      const s = lohnBandState({ income: 3000, canton: 'GE', hoursPerWeek: 42, incomeType: 'brutto', dreizehnter: 'no' });
      expect(s.mlBreached).toBe(true);
      expect(s.mindestlohnNichtBelegt).toBeNull();
    });

    it('2027: keine Marke, kein Betrag, kein Alarm — dafür der Hinweis mit Datenjahr (JU)', () => {
      zeit('2027-01-01T00:00:01');
      expect(mindestlohnBoden('JU')).toBeNull();
      const s = lohnBandState({ income: 3000, canton: 'JU', hoursPerWeek: 42, incomeType: 'brutto', dreizehnter: 'no' });
      expect(s.mindestlohn).toBeNull();
      expect(s.mlBreached).toBe(false);
      expect(s.konformMit13).toBe(false);
      expect(s.dreizehnterUnklar).toBe(false);
      expect(s.mindestlohnNichtBelegt).toEqual({ jahr: 2026, laufendesJahr: 2027 });
    });

    it('2027 in einem Kanton ohne Mindestlohn: kein Hinweis (es gibt nichts zu belegen)', () => {
      zeit('2027-01-01T00:00:01');
      const s = lohnBandState({ income: 3000, canton: 'ZH', hoursPerWeek: 42, incomeType: 'brutto' });
      expect(s.mindestlohnNichtBelegt).toBeNull();
    });
  });

  it('Stundenlohn-Rechner: 2027 je Lesart «nicht belegt» statt Befund', () => {
    zeit('2027-01-01T00:00:01');
    const r = stundenlohnRechnen({ betrag: '20', wochenstunden: '42', kanton: 'JU', ferienForm: 'unklar', dreizehnter: 'nein', feiertag: 'nein' });
    expect(r.status).toBe('gerechnet');
    const stati = Object.values(r.befunde).map((b) => b.status);
    expect(stati.length).toBeGreaterThan(0);
    expect(stati.every((s) => s === 'jahrNichtBelegt')).toBe(true);
  });

  describe('gerenderter Text im Stundenlohn-Rechner (de)', () => {
    const palette = new Proxy({}, { get: (_, k) => (typeof k === 'string' ? '#777777' : undefined) });
    const t = createT({ de }, 'de', 'sie');
    const seite = (kanton = 'GE') => renderToStaticMarkup(React.createElement(Stundenlohn, {
      palette, t, onUpdateData: () => {},
      data: { finanzen: { stundenlohnRechner: { betrag: '20', wochenstunden: '42', kanton, ferienForm: 'dazu', dreizehnter: 'nein', feiertag: 'nein' } } },
    })).replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');

    it('2026: Befund mit Betrag 24.59 wie bisher', () => {
      zeit('2026-06-01T12:00:00');
      const s = seite();
      expect(s).toContain('24.59');
      expect(s).not.toContain('amtlich belegt');
    });

    it('2027 Jura: keine Stelle, kein «null», kein Gericht als Auskunftsstelle', () => {
      zeit('2027-01-01T00:00:01');
      const s = renderToStaticMarkup(React.createElement(Stundenlohn, {
        palette, t, onUpdateData: () => {},
        data: { finanzen: { stundenlohnRechner: { betrag: '20', wochenstunden: '42', kanton: 'JU', ferienForm: 'dazu', dreizehnter: 'nein', feiertag: 'nein' } } },
      })).replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');
      expect(s).toContain('Der geltende Betrag steht beim Kanton Jura.');
      expect(s).not.toContain('null');
      expect(s).not.toContain('prud');
      expect(s).not.toContain('21.40');
    });

    it('2027 Jura: Hinweis mit beiden Jahren, kein «scheint unter»', () => {
      zeit('2027-01-01T00:00:01');
      const s = seite('JU');
      expect(s).toContain('Die Mindestlöhne in dieser App sind für 2026 amtlich belegt. Für 2027 sind noch keine geprüften Werte erfasst');
      expect(s).not.toContain('scheint unter');
    });

    // TI 2027 (Decreto esecutivo 7.10.2026): unterer Satz 20.50 — ein Grundlohn von 20.00 liegt darunter.
    it('2027 Tessin: Befund mit dem Satz 2027 (20.50), Stelle UIL', () => {
      zeit('2027-01-01T00:00:01');
      const s = seite('TI');
      expect(s).toContain('scheint unter');
      expect(s).toContain('CHF 20.50 pro Stunde, Stand 2027');
      expect(s).toContain('Ufficio dell’ispettorato del lavoro');
      expect(s).not.toContain('amtlich belegt');
    });

    // Befund swiss-precision-pruefer 17.12.2026: die Obergrenze stand als feste Zahl (20.50) ohne Jahr.
    const seiteMitLohn = (kanton, betrag) => renderToStaticMarkup(React.createElement(Stundenlohn, {
      palette, t, onUpdateData: () => {},
      data: { finanzen: { stundenlohnRechner: { betrag, wochenstunden: '42', kanton, ferienForm: 'dazu', dreizehnter: 'nein', feiertag: 'nein' } } },
    })).replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/\s+/g, ' ');

    it('Tessin «ok»: Obergrenze je Jahr — Dezember 2026 bis 20.50, ab 2027 bis 21.00', () => {
      zeit('2026-12-20T10:00:00');
      const dez = seiteMitLohn('TI', '20.80');
      expect(dez).toContain('Je nach Branche liegt er bis CHF 20.50');
      zeit('2027-01-05T10:00:00');
      const jan = seiteMitLohn('TI', '20.80');
      expect(jan).toContain('Stand 2027');
      expect(jan).toContain('Je nach Branche liegt er bis CHF 21.00');
      expect(jan).not.toContain('bis CHF 20.50');
    });

    // Decreto esecutivo 7.10.2026, Anhang: bei Stundenlohn kommt in TI die Feiertagsentschädigung 3.60 % dazu.
    it('Tessin 2027, «kein Feiertagszuschlag»: ruhiger Hinweis auf die Feiertagsentschädigung', () => {
      zeit('2027-01-05T10:00:00');
      const jan = seiteMitLohn('TI', '22');
      expect(jan).toContain('Feiertagsentschädigung von 3,60 %');
      zeit('2026-12-20T10:00:00');
      expect(seiteMitLohn('TI', '22')).not.toContain('Feiertagsentschädigung von 3,60 %');
      zeit('2027-01-05T10:00:00');
      expect(seiteMitLohn('GE', '26')).not.toContain('Feiertagsentschädigung von 3,60 %');
    });
  });

  describe('Lohn-Barometer Tessin: tiefster Satz und Obergrenze', () => {
    afterEach(() => { vi.useRealTimers(); });
    it('Marke trägt die Obergrenze je Jahr, andere Kantone nicht', () => {
      zeit('2026-12-20T10:00:00');
      expect(mindestlohnBoden('TI')).toMatchObject({ chfStunde: 20.00, obergrenze: 20.50, jahr: 2026 });
      zeit('2027-01-05T10:00:00');
      expect(mindestlohnBoden('TI')).toMatchObject({ chfStunde: 20.50, obergrenze: 21.00, jahr: 2027 });
      expect(mindestlohnBoden('GE')).not.toHaveProperty('obergrenze');
    });

    it('Text in allen fünf Sprachen mit Platzhalter, ohne feste Zahl', () => {
      for (const s of [de, fr, it_, en, rm]) {
        expect(s.lohnEinordnung.mindestlohnBranche).toContain('{obergrenze}');
        expect(s.lohnEinordnung.mindestlohnBranche).not.toMatch(/\d/);
        expect(s.stundenlohnView.ml_feiertagPflichtTI).toMatch(/3[,.]60/);
      }
    });
  });

  describe('Hinweistext in allen fünf Sprachen', () => {
    const sprachen = { de, fr, it: it_, en, rm };
    it.each(Object.keys(sprachen))('%s: Kapitel- und Barometer-Satz vorhanden, mit Datenjahr und laufendem Jahr', (lang) => {
      const s = sprachen[lang];
      const kapitel = s.lohnCheck.jahrNichtBelegt;
      const barometer = s.lohnEinordnung.mindestlohnJahrNichtBelegt;
      for (const text of [kapitel, barometer]) {
        expect(typeof text).toBe('string');
        expect(text).toContain('{jahr}');
        expect(text).toContain('{laufend}');
        // Kein Betrag im Text — der Hinweis darf keine Zahl behaupten.
        expect(text).not.toMatch(/\d/);
      }
      expect(kapitel).toContain('{kanton}');
      // Bewusst ohne Stelle: Kontrollstellen sind für Streitfälle da (JU: Arbeitsgericht),
      // und beim Riegel gibt es keinen belegten Betrag, auf den eine Stelle sich beziehen könnte.
      expect(kapitel).not.toContain('{stelle}');
    });
  });
});
