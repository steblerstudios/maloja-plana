import { describe, it, expect, beforeAll, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Lebenssituationen from '../Lebenssituationen.jsx';
import { Schnellcheck } from '../Schnellcheck.jsx';
import { AnspruchUeberblick } from '../AnspruchCheck.jsx';
import { calculateIPV, ladeIPVModelle } from '../config/cantonalData.js';
import { satzOhneWeg, ipvAnzeige } from '../data/anspruchWege.js';
import { LIGHT_PALETTE } from '../config/constants.js';
import { createT } from '../i18n/index.js';
import de from '../i18n/de.js';

// ─────────────────────────────────────────────────────────────
// Drei Punkte aus dem Vortor vom 28.12.2026 (nach #1005):
//  1 · Hohes Einkommen: die Prämie nicht als fehlend nennen, wenn auch mit ihr nichts herauskommt.
//  2 · Geführter Check, Schritt 3: nicht nach dem Einkommen fragen, wenn es erfasst ist.
//  3 · Verfügung mit Betrag: kein «kein klarer Geld-Anspruch» daneben.
// ─────────────────────────────────────────────────────────────

const t = createT({ de }, 'de', 'sie');
const JAHR = new Date().getFullYear();
const KEINER = de.wasStehtMirZu.ergebnisKeiner;
const FEHLT = 'fehlen noch Angaben';
const LEER = de.anspruchCheck.resultEmptyIncome.sie;
const zeichne = (Teil, props) => renderToStaticMarkup(React.createElement(Teil, { palette: LIGHT_PALETTE, t, onNavigate: () => {}, ...props }));

const profil = ({ canton = 'BS', dob = '1986-05-12', kk, einkommen = 2600, plz, ort, kinder = [], finanzen = {}, versicherungen = {} } = {}) => ({
  basis: { canton, maritalStatus: 'single', household: { adults: 1, children: kinder }, ...(dob && { dateOfBirth: dob }) },
  finanzen: { monthlyIncome: einkommen, incomeType: 'netto', dreizehnter: 'nein', ...finanzen },
  wohnen: { ...(plz && { postalCode: plz }), ...(ort && { city: ort }) },
  versicherungen: { ...(kk && { kkPremium: kk }), ...versicherungen },
});
beforeAll(async () => { await ladeIPVModelle(); });

describe('1 · hohes Einkommen ohne Prämie', () => {
  it.each([['ZH', '8001', 'Zürich', 9000], ['BE', '3011', 'Bern', 9000], ['BS', undefined, undefined, 6000]])('%s: das Nein steht fest, die Prämie wird nicht verlangt', (canton, plz, ort, einkommen) => {
    expect(calculateIPV(profil({ canton, plz, ort, einkommen })).offen).toBe('praemie');
    expect(satzOhneWeg(profil({ canton, plz, ort, einkommen }))).toEqual({ key: 'wasStehtMirZu.ergebnisKeiner' });
  });
  it('tiefes Einkommen: die Prämie fehlt weiterhin', () => {
    expect(satzOhneWeg(profil()).felder).toEqual(['praemie']);
  });
  it('ohne Geburtsdatum kein Nein aus einem angenommenen Alter', () => {
    expect(satzOhneWeg(profil({ dob: null, einkommen: 9000 })).key).toBe('wasStehtMirZu.ergebnisAngabenFehlen');
  });

  // Das Nein muss für JEDE Prämie stimmen: alle Kantone, Einkommen, mit und ohne Kinder.
  it('sagt der Satz «kein Anspruch», gibt es bei keiner Prämie einen Betrag', () => {
    const ORTE = { ZH: ['8001', 'Zürich'], BE: ['3011', 'Bern'], LU: ['6003', 'Luzern'], SG: ['9000', 'St. Gallen'], FR: ['1700', 'Fribourg'], VD: ['1003', 'Lausanne'], VS: ['1950', 'Sion'], GR: ['7000', 'Chur'], SH: ['8200', 'Schaffhausen'] };
    const falsch = []; let nein = 0;
    for (const canton of 'AG AI AR BE BL BS FR GE GL GR JU LU NE NW OW SG SH SO SZ TG TI UR VD VS ZG ZH'.split(' ')) {
      const [plz, ort] = ORTE[canton] || [];
      for (const kinder of [[], [{ age: 8 }], [{ age: 5 }, { age: 9 }]]) for (let einkommen = 1500; einkommen <= 14000; einkommen += 500) {
        const p = { canton, plz, ort, einkommen, kinder, versicherungen: { franchise: 300 } };
        const ohne = calculateIPV(profil(p));
        if (ohne.eligible || ohne.anspruchMoeglich) continue; // dann steht ein Weg da, nicht dieser Satz
        if (satzOhneWeg(profil(p)).key !== 'wasStehtMirZu.ergebnisKeiner') continue;
        nein += 1;
        for (const kk of [50, 150, 300, 450, 700, 1200, 5000]) {
          const r = calculateIPV(profil({ ...p, kk }));
          if (r.eligible || r.amount > 0) falsch.push([canton, kinder.length, einkommen, kk, r.amount]);
        }
      }
    }
    expect(falsch).toEqual([]);
    expect(nein).toBeGreaterThan(100); // sonst prüft die Schleife nichts
  });
});

describe('2 · geführter Check, Schritt 3', () => {
  const schritt3 = (probe, rest = {}) => zeichne(AnspruchUeberblick, { probe, ...rest });
  it('Einkommen erfasst, Angaben fehlen: sagt welche, fragt nicht nach dem Einkommen', () => {
    const html = schritt3(profil({ dob: null }));
    expect(html).toContain('Geburtsdatum, Krankenkassenprämie');
    expect(html).not.toContain(LEER);
  });
  it('erfasst und gerechnet, kein Anspruch: derselbe Satz wie Schritt 1', () => {
    const html = schritt3(profil({ kk: 520, einkommen: 9000 }));
    expect(html).toContain(KEINER);
    expect(html).not.toContain(LEER);
  });
  it('ohne Einkommen bleibt die Einladung, ohne Kanton fehlt der Kanton', () => {
    expect(schritt3(profil({ einkommen: 0 }))).toContain(LEER);
    const html = schritt3(profil({ canton: '' }));
    expect(html).toContain(de.schnellcheck.noResultNoCanton.sie);
    expect(html).not.toContain(LEER);
  });
  it('der Link nimmt die Übergabe aus Schritt 1 mit, sonst nichts', () => {
    const klick = (uebergabe) => {
      const spy = vi.spyOn(React, 'createElement'); const onNavigate = vi.fn();
      try {
        renderToStaticMarkup(React.createElement(AnspruchUeberblick, { palette: LIGHT_PALETTE, t, probe: profil({ dob: null }), uebergabe, onNavigate }));
        spy.mock.calls.find(([typ, p]) => typ === 'button' && p?.['data-weg'] === 'angaben-ergaenzen')[1].onClick();
      } finally { spy.mockRestore(); }
      return onNavigate.mock.calls;
    };
    const u = { schnellcheck: { monthlyIncome: 2600 } };
    expect(klick(u)).toEqual([['premium', undefined, u]]);
    // Aus brutto geschätzt: Schritt 1 gibt kein Einkommen mit (E22), Schritt 3 erfindet keines.
    expect(klick(undefined)).toEqual([['premium', undefined, undefined]]);
  });
});

describe('3 · Verfügung mit Betrag', () => {
  const mitVerfuegung = () => ({ ...profil(), anspruch: { ipv: { status: 'bestaetigt', betrag: 237, kanton: 'BS', jahr: JAHR } } });
  it('die Testdaten sind wirklich eine gültige Verfügung', () => {
    expect(ipvAnzeige(mitVerfuegung())).toMatchObject({ art: 'verfuegung', betrag: 237 });
  });
  it('kein «kein klarer Geld-Anspruch» neben dem Betrag', () => {
    const html = zeichne(Lebenssituationen, { data: mitVerfuegung() });
    expect(html).toContain('237');
    expect(html).not.toContain(KEINER);
    expect(html).not.toContain(FEHLT);
  });
  it('auch nicht in Schritt 1 und 3; Schritt 3 nennt die Prämienverbilligung', () => {
    expect(zeichne(Schnellcheck, { data: mitVerfuegung() })).not.toContain(KEINER);
    const html = zeichne(AnspruchUeberblick, { probe: mitVerfuegung() });
    expect(html).not.toContain(KEINER);
    expect(html).not.toContain(LEER);
    expect(html).toContain(t('anspruch.items.ipv.label').replace(/&/g, '&amp;'));
  });
});
