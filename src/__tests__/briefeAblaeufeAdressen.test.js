// Briefe-Prüfung 29.11.2026: (1) Abläufe öffnen den passenden Brief vorgewählt, (2) die Mietkündigung
// aus dem Umzug nennt nie stillschweigend die NEUE Wohnung, (3) jede Vorwahl zeigt auf eine echte Vorlage.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { generateLetter, briefVorbelegung, BRIEF_ANGABEN, angabenEingetippt } from '../briefGenerator.js';
import { LEASE_AUS_UMZUG } from '../UmzugAblauf.jsx';
import { createT } from '../i18n/index.js';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import itTranslations from '../i18n/it.js';
import rm from '../i18n/rm.js';

const t = createT({ de, en, fr, it: itTranslations, rm }, 'de');
const src = join(dirname(fileURLToPath(import.meta.url)), '..');
const lies = (f) => readFileSync(join(src, f), 'utf8');

const neu = {
  basis: { firstName: 'Anna', lastName: 'Muster' },
  // Profil nach Schritt 1 des Umzugs: schon die NEUE Adresse und die neue Vermieterschaft.
  wohnen: { address: 'Neugasse 9', postalCode: '8001', city: 'Zürich', landlord: 'Neu Immobilien AG' },
};
const empfaenger = (html) => html.match(/<div class="recipient">([\s\S]*?)<\/div>\s*<div class="date-line">/)[1];

describe('Mietkündigung — Wohnung und Vermieterschaft', () => {
  it('ohne Angaben gilt das Profil wie bisher', () => {
    const html = generateLetter('leaseTermination', neu, t);
    expect(html).toContain('Mietobjekt: Neugasse 9');
    expect(empfaenger(html)).toContain('Neu Immobilien AG');
  });

  it('aus dem Umzug: nie die neue Wohnung, sondern «[bitte ergänzen]»', () => {
    const html = generateLetter('leaseTermination', neu, t, { angaben: { ...LEASE_AUS_UMZUG } });
    expect(html).not.toContain('Mietobjekt: Neugasse 9');
    expect(html).toContain('Mietobjekt: ' + t('briefe.fillIn'));
    expect(empfaenger(html)).not.toContain('Neu Immobilien AG');
  });

  it('eingetragene alte Wohnung und Vermieterschaft stehen im Brief, escaped', () => {
    const html = generateLetter('leaseTermination', neu, t, { angaben: { mietobjekt: 'Altweg 1', vermieter: 'Alt & Co' } });
    expect(html).toContain('Mietobjekt: Altweg 1');
    expect(empfaenger(html)).toContain('Alt &amp; Co');
    expect(html).not.toContain('Neugasse 9</p>');
  });

  it('Absender bleibt die aktuelle Adresse', () => {
    const html = generateLetter('leaseTermination', neu, t, { angaben: { mietobjekt: 'Altweg 1', vermieter: '' } });
    expect(html).toContain('Neugasse 9<br>8001 Zürich');
  });

  it('eigene Wahl: Felder sind mit dem Profil vorbelegt und zählen für die Export-Vorschau', () => {
    const v = briefVorbelegung('leaseTermination', neu);
    expect(v).toEqual({ mietobjekt: 'Neugasse 9', vermieter: 'Neu Immobilien AG' });
    expect(angabenEingetippt('leaseTermination', v)).toBe(true);
    expect(briefVorbelegung('addressChange', neu)).toEqual({});
  });

  it('Felder haben Label und Hilfe in allen fünf Sprachen', () => {
    for (const lang of ['de', 'en', 'fr', 'it', 'rm']) {
      const tl = createT({ de, en, fr, it: itTranslations, rm }, lang);
      for (const f of BRIEF_ANGABEN.leaseTermination) {
        for (const teil of ['label', 'hilfe']) {
          const key = `briefe.leaseTermination.felder.${f.key}.${teil}`;
          expect(tl(key), `${lang} ${key}`).not.toBe(key);
        }
      }
    }
  });
});

describe('Abläufe öffnen den passenden Brief vorgewählt', () => {
  const faelle = [
    ['UmzugAblauf.jsx', "onNavigate('briefe', undefined, 'addressChange')"],
    ['UmzugAblauf.jsx', "onNavigate('briefe', undefined, { template: 'leaseTermination', angaben: LEASE_AUS_UMZUG })"],
    ['Wegzug.jsx', "onNavigate('briefe', undefined, 'addressChange')"],
    ['KVGWechsel.jsx', "onNavigate('briefe', undefined, 'insuranceSwitch')"],
    ['TaxCalculator.jsx', "onNavigate('briefe', undefined, 'taxExtension')"],
  ];
  it.each(faelle)('%s → %s', (datei, aufruf) => {
    expect(lies(datei)).toContain(aufruf);
  });

  it('jede Vorwahl in den Ablauf-Dateien nennt eine Vorlage, die es gibt', () => {
    const dateien = ['UmzugAblauf.jsx', 'Wegzug.jsx', 'KVGWechsel.jsx', 'TaxCalculator.jsx', 'StelleVerloren.jsx',
      'BetreibungErhalten.jsx', 'Todesfall.jsx', 'SelbstMahnen.jsx', 'MahnungErhalten.jsx'];
    const re = /onNavigate\('briefe', undefined, (?:'(\w+)'|\{ template: '(\w+)')/g;
    let gefunden = 0;
    for (const d of dateien) {
      for (const m of lies(d).matchAll(re)) {
        gefunden += 1;
        const key = m[1] || m[2];
        expect(generateLetter(key, neu, t), `${d}: ${key}`).not.toBe('');
      }
    }
    expect(gefunden).toBeGreaterThanOrEqual(10);
  });
});
