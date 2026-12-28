import { describe, it, expect, beforeAll, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Lebenssituationen from '../Lebenssituationen.jsx';
import { Schnellcheck } from '../Schnellcheck.jsx';
import { calculateIPV, ladeIPVModelle } from '../config/cantonalData.js';
import { satzOhneWeg } from '../data/anspruchWege.js';
import { LIGHT_PALETTE } from '../config/constants.js';
import { createT } from '../i18n/index.js';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';

// ─────────────────────────────────────────────────────────────
// Fehlen Angaben, sagt «Was steht mir zu?» welche — statt «kein klarer Geld-Anspruch».
// Anlass (28.12.2026, Durchgang vor den Testsitzungen): Basel-Stadt, eine Person, 2'600 netto.
// Die Seite schrieb «kein klarer Geld-Anspruch»; mit Geburtsdatum und Prämie sind es 237 im Monat.
// ─────────────────────────────────────────────────────────────

const SPRACHEN = { de, fr, it: it_, en, rm };
const t = createT({ de }, 'de', 'sie');
const zeichne = (Teil, data, tt = t) => renderToStaticMarkup(React.createElement(Teil, { palette: LIGHT_PALETTE, t: tt, data, onNavigate: () => {} }));
const KEINER = de.wasStehtMirZu.ergebnisKeiner;

const profil = ({ canton = 'BS', dob, kk, einkommen = 2600, basis = {}, plz } = {}) => ({
  basis: { canton, maritalStatus: 'single', household: { adults: 1, children: [] }, ...(dob && { dateOfBirth: dob }), ...basis },
  finanzen: { monthlyIncome: einkommen, incomeType: 'netto', dreizehnter: 'nein' },
  wohnen: { ...(plz && { postalCode: plz }) },
  versicherungen: { ...(kk && { kkPremium: kk }) },
});

describe('vor dem Laden der Kantonsmodelle', () => {
  it('kein Urteil, solange noch gerechnet wird', () => {
    expect(satzOhneWeg(profil()).key).toBe('common.loading');
    expect(zeichne(Lebenssituationen, profil())).not.toContain(KEINER);
    expect(zeichne(Schnellcheck, profil())).not.toContain(KEINER);
  });
});

describe('mit geladenen Kantonsmodellen', () => {
  beforeAll(async () => { await ladeIPVModelle(); });

  it('BS ohne Geburtsdatum und Prämie: nennt beide auf einmal', () => {
    expect(satzOhneWeg(profil())).toEqual({ key: 'wasStehtMirZu.ergebnisAngabenFehlen', felder: ['geburtsdatum', 'praemie'] });
  });

  it.each([
    ['nur die Prämie fehlt', { dob: '1986-05-12' }, ['praemie']],
    ['nur das Geburtsdatum fehlt', { kk: 520 }, ['geburtsdatum']],
    ['SG kennt keinen Prämiendeckel: die Prämie wird nicht verlangt', { canton: 'SG', plz: '9000' }, ['geburtsdatum']],
  ])('%s', (_, p, felder) => {
    expect(satzOhneWeg(profil(p)).felder).toEqual(felder);
  });

  it('beide Orte schreiben den Satz, keiner «kein klarer Geld-Anspruch»', () => {
    for (const Teil of [Lebenssituationen, Schnellcheck]) {
      const html = zeichne(Teil, profil());
      expect(html).toContain('Für die Prämienverbilligung fehlen noch Angaben: Geburtsdatum, Krankenkassenprämie.');
      expect(html).not.toContain(KEINER);
    }
  });

  it('sind die Angaben da, steht der Weg (das Beispiel vom 28.12.)', () => {
    const data = profil({ dob: '1986-05-12', kk: 520 });
    expect(calculateIPV(data).eligible).toBe(true);
    const html = zeichne(Lebenssituationen, data);
    expect(html).toContain(t('wasStehtMirZu.ergebnisEiner', { weg: de.schnellcheck.ipv }));
    expect(html).not.toContain('fehlen noch Angaben');
  });

  it('gerechnet und über der Grenze: der bisherige Satz bleibt', () => {
    const data = profil({ dob: '1986-05-12', kk: 520, einkommen: 9000 });
    expect(calculateIPV(data).belegt).not.toBe(false);
    expect(satzOhneWeg(data)).toEqual({ key: 'wasStehtMirZu.ergebnisKeiner' });
    expect(zeichne(Lebenssituationen, data)).toContain(KEINER);
  });

  it('offen aus einem anderen Grund (Paar): kein Feld verlangt, aber auch kein Urteil', () => {
    const data = profil({ dob: '1986-05-12', kk: 520, basis: { maritalStatus: 'married', household: { adults: 2, children: [] } } });
    expect(calculateIPV(data).offen).toBe('haushalt');
    expect(satzOhneWeg(data)).toEqual({ key: 'wasStehtMirZu.ergebnisOffen' });
    expect(zeichne(Lebenssituationen, data)).not.toContain(KEINER);
  });

  // Der Link unter dem Satz: führt zum Rechner, der die fehlenden Angaben abfragt, und nimmt das Netto mit.
  // Gezeichnet wird ohne Browser, darum wird der Knopf beim Zeichnen abgefangen und sein onClick gerufen.
  const klickErgaenzen = (Teil, data) => {
    const spy = vi.spyOn(React, 'createElement');
    const onNavigate = vi.fn();
    try {
      renderToStaticMarkup(React.createElement(Teil, { palette: LIGHT_PALETTE, t, data, onNavigate }));
      const knopf = spy.mock.calls.find(([typ, props]) => typ === 'button' && props?.['data-weg'] === 'angaben-ergaenzen');
      if (!knopf) return null;
      knopf[1].onClick();
      return onNavigate.mock.calls;
    } finally { spy.mockRestore(); }
  };

  it.each([['Lebenssituationen', Lebenssituationen], ['Schnellcheck', Schnellcheck]])('%s: «Angaben ergänzen» öffnet den Rechner mit dem Einkommen', (_, Teil) => {
    expect(zeichne(Teil, profil())).toContain('Angaben ergänzen');
    expect(klickErgaenzen(Teil, profil())).toEqual([['premium', undefined, { schnellcheck: { monthlyIncome: 2600 } }]]);
  });

  it('ein aus brutto geschätztes Netto geht nicht mit (E22), die eingetippte Miete schon', () => {
    const data = profil();
    data.finanzen.incomeType = 'brutto';
    data.wohnen.rentAmount = 500;
    expect(klickErgaenzen(Lebenssituationen, data)).toEqual([['premium', undefined, { schnellcheck: { rentAmount: 500 } }]]);
  });

  it('mit Prämie steht schon der Weg «Prämienverbilligung ›» da: kein zweiter Link', () => {
    const data = profil({ kk: 520 });
    expect(klickErgaenzen(Lebenssituationen, data)).toBe(null);
    expect(zeichne(Lebenssituationen, data)).toContain(de.schnellcheck.ipv + ' ›');
  });

  it('kein Link, wo nichts zu ergänzen ist (über der Grenze, Paar)', () => {
    expect(klickErgaenzen(Lebenssituationen, profil({ dob: '1986-05-12', kk: 520, einkommen: 9000 }))).toBe(null);
    expect(klickErgaenzen(Lebenssituationen, profil({ dob: '1986-05-12', kk: 520, basis: { maritalStatus: 'married', household: { adults: 2, children: [] } } }))).toBe(null);
  });

  it('die angenommenen Werte bleiben draussen: das Profil ist danach unverändert', () => {
    const data = profil();
    const vorher = JSON.stringify(data);
    satzOhneWeg(data);
    expect(JSON.stringify(data)).toBe(vorher);
  });

  it.each(Object.keys(SPRACHEN))('%s: ganzer Satz mit beiden Feldnamen, kein Platzhalter', (lang) => {
    const w = SPRACHEN[lang].wasStehtMirZu;
    const html = zeichne(Lebenssituationen, profil(), createT(SPRACHEN, lang, 'sie'));
    for (const feld of ['geburtsdatum', 'praemie']) expect(html).toContain(w.angabe[feld]);
    expect(html).not.toContain('{angaben}');
    expect(html).not.toContain('wasStehtMirZu.');
    expect(w.ergebnisOffen).toBeTruthy();
    expect(w.angabenErgaenzen).toBeTruthy();
    expect(html).toContain(w.angabenErgaenzen);
  });
});
