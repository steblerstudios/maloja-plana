import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { zahl as geldZahl } from '../utils/geld.js';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { preloadPLZ } from '../config/cantonalData.js';
import { PremiumSubsidy } from '../PremiumSubsidy.jsx';
import i18nDe from '../i18n/de.js';
import i18nFr from '../i18n/fr.js';
import i18nIt from '../i18n/it.js';
import i18nEn from '../i18n/en.js';
import i18nRm from '../i18n/rm.js';

// Sprachdateien (zusammen ~3,8 MB) statisch laden: ein import() im Testkörper zählt gegen
// das 5-s-Testtimeout und lief unter Last der vollen Suite darüber (Pre-Commit 18.10.2026).
const TEXTE = { de: i18nDe, fr: i18nFr, it: i18nIt, en: i18nEn, rm: i18nRm };

// K31 — der IPV-Rechner für ZG (neu gefasst nach der Fachprüfung #475, 28.09.2026). Sichtbar sein muss:
//   1. ein Betrag für eine Einzelperson (Richtprämie − 8 %) — keine «nicht bezifferte Grenze» mehr.
//   2. keine Einkommensgrenze und keine Musterwerte (60 000 / 3 600).
//   3. knapp über dem Nullpunkt KEIN «Nicht berechtigt», sondern der Grund `zgNaeherung`.
//   4. Vorbehalt ZG (Veranlagung 2024), Satz ohne Prämienregion (nicht der Aargau-Satz).

const palette = new Proxy({}, { get: (_, k) => (typeof k === 'string' ? '#777777' : undefined) });
const t = (k, p) => (p && typeof p === 'object' && Object.keys(p).length ? k + '(' + Object.values(p).join('|') + ')' : k);
const render = (data) => renderToStaticMarkup(React.createElement(PremiumSubsidy, { palette, t, data, onUpdateData: () => {} }));

const profil = (monthlyIncome, extra = {}) => ({
  basis: { canton: 'ZG', dateOfBirth: '1980-05-01', maritalStatus: 'single', household: { adults: 1, children: extra.children || [] } },
  finanzen: { monthlyIncome, ...(extra.finanzen || {}) },
  wohnen: { postalCode: '6300', city: 'Zug', rentAmount: 1500 },
  versicherungen: { kkPremium: 400 },
});

describe('K31 IPV-Rechner, Kanton Zug', () => {
  beforeAll(async () => {
    preloadPLZ();
    await import('../config/ipvZug.js');
    await new Promise((r) => setTimeout(r, 0));
  });
  // Festes Datum: die Beträge hängen am Kalenderjahr.
  beforeEach(() => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-09-28T12:00:00')); });
  afterEach(() => { vi.useRealTimers(); });

  it('01.01.2027: Betrag 2 802/Jahr, Vorbehalt mit Basisjahr 2025', () => {
    vi.setSystemTime(new Date('2027-01-01T12:00:00'));
    const html = render(profil(2500));
    expect(html).toContain('CHF 2’802');
    expect(html).toContain('ipv.vorbehaltZG(2027|2025)');
    expect(html).toContain('ipv.jahrEineRegion(2027)');
    expect(html).toContain('ipv.zgFristLaeuft(2027|2028)');
  });

  it('«kein Anspruch» nennt die Obergrenze des Jahres', () => {
    expect(render(profil(7000))).toContain('ipv.zgKeinAnspruch(89’900)');
    vi.setSystemTime(new Date('2027-01-01T12:00:00'));
    expect(render(profil(7000))).toContain('ipv.zgKeinAnspruch(99’900)');
  });

  it('Einzelperson, 30 000 im Jahr: Betrag 2 585/Jahr, 215/Monat, ohne Grenze und ohne Musterwerte', () => {
    const html = render(profil(2500));
    // Gesuch Pflicht (§ 11 IPVG): «Möglicher Betrag — nur auf Antrag» statt «Berechtigt» mit Häkchen
    expect(html).toContain('premium.eligibleAntrag');
    expect(html).toContain('CHF 2’585');
    expect(html).toContain('CHF 215');
    expect(html).not.toContain('premium.maxIncome');
    for (const z of [60000, 3600, 62310]) {
      expect(html).not.toContain(String(z));
      expect(html).not.toContain(geldZahl(z));
    }
    expect(html).toMatch(/ipv\.zgFrist(Laeuft|Vorbei)/);
  });

  it('Vorbehalt ZG mit Basisjahr 2024 und der Satz ohne Prämienregion', () => {
    const html = render(profil(2500));
    expect(html).toContain('ipv.vorbehaltZG(2026|2024)');
    expect(html).toContain('ipv.jahrEineRegion(2026)');
    expect(html).not.toContain('ipv.jahrOhneRegion');
  });

  it('🛑 knapp über dem Nullpunkt: kein «Nicht berechtigt», sondern die Näherung als Grund', () => {
    const html = render(profil(5200));
    expect(html).toContain('ipv.offenGrund.zgNaeherung');
    expect(html).not.toContain('premium.notEligible');
  });

  it('🛑 Re-Review B2: 6 000 im Monat noch kein «Nicht berechtigt» (Berufskosten-Pauschale in der Untergrenze)', () => {
    const html = render(profil(6000));
    expect(html).toContain('ipv.offenGrund.zgNaeherung');
    expect(html).not.toContain('premium.notEligible');
  });

  it('deutlich darüber: «kein Anspruch» mit dem Zuger Satz', () => {
    const html = render(profil(6500));
    expect(html).toContain('ipv.zgKeinAnspruch');
    expect(html).not.toContain('ipv.incomeAboveLimit');
  });

  it('alle ZG-Texte in allen fünf Sprachen; der alte Einzelpersonen-Grund ist weg', async () => {
    for (const sprache of ['de', 'fr', 'it', 'en', 'rm']) {
      const texte = TEXTE[sprache];
      for (const k of ['vorbehaltZG', 'zgKeinAnspruch', 'zgUnterMindestbetrag', 'zgFristLaeuft', 'zgFristVorbei', 'zgGesuchNichtAbgezogen', 'jahrEineRegion']) {
        expect(typeof texte.ipv[k], `${sprache}.js: ipv.${k} fehlt`).toBe('string');
        expect(texte.ipv[k].length).toBeGreaterThan(40);
      }
      expect(texte.ipv.vorbehaltZG).toContain('{basisjahr}');
      expect(texte.ipv.zgFristVorbei).toContain('{folgejahr}');
      // Die Obergrenze wechselt mit dem Jahr (2026 89 900, 2027 99 900): nie fest im Text.
      expect(texte.ipv.zgKeinAnspruch).toContain('{obergrenze}');
      const alle = [...Object.keys(texte.ipv).filter((k) => k.startsWith('zg') || k === 'vorbehaltZG').map((k) => texte.ipv[k]), texte.ipv.offenGrund.zgNaeherung];
      for (const x of alle) expect(x, sprache).not.toMatch(/[89]9\D?900|202\d/);
      expect(typeof texte.ipv.offenGrund.zgNaeherung, `${sprache}: offenGrund.zgNaeherung`).toBe('string');
      expect(texte.ipv.offenGrund.zgGrenzeEinzelperson).toBeUndefined();
      // W3: 89 900 gilt für alle, nicht «für Haushalte»
      expect(texte.ipv.zgKeinAnspruch).not.toMatch(/Haushalt|ménages|economie domestiche|households|chasadas/i);
      // Fixrunde 2 (B3): der Vorbehalt nennt beide Richtungen und die Doppelzählung der Zulagen
      const v = texte.ipv.vorbehaltZG;
      expect(v, `${sprache}: zu tief`).toMatch({ de: /eher zu tief/, fr: /plutôt trop bas/, it: /piuttosto troppo basso/, en: /tends to be too low/, rm: /plitost memia bass/ }[sprache]);
      expect(v, `${sprache}: zu hoch`).toMatch({ de: /zu hoch/, fr: /trop élevé/, it: /troppo alto/, en: /too high/, rm: /memia aut/ }[sprache]);
      expect(v, `${sprache}: doppelt`).toMatch({ de: /doppelt/, fr: /deux fois/, it: /due volte/, en: /count twice/, rm: /duas giadas/ }[sprache]);
    }
    // 💡 en: Reineinkommen und das erfasste Einkommen heissen nicht beide «net income»
    const en = TEXTE.en.ipv;
    for (const k of ['vorbehaltZG', 'zgKeinAnspruch', 'zgUnterMindestbetrag']) expect(en[k], k).not.toMatch(/net income/);
    expect(en.offenGrund.zgNaeherung).not.toMatch(/net income/);
  });
});
