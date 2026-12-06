import { describe, it, expect, beforeAll } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SchwelleAnsicht, SchwelleSimulator } from '../SchwelleSimulator.jsx';
import { ladeIPVModelle } from '../../../config/cantonalData.js';
import de from '../../../i18n/de.js';
import { createT } from '../../../i18n/index.js';

// Die Ansicht des Schwelleneffekt-Simulators: drei Zustände, Label am Feld, Texte vorhanden (kein roher Schlüssel),
// «keine Zahl» statt 0, Sperre mit Weg zur Sozialhilfe. Die Rechnung selbst prüft schwelle.test.js.

const t = createT({ de }, 'de', 'sie');
const palette = { text: '#111', mid: '#666', border: '#ccc', surface: '#fff', up: '#eee' };
const HEUTE_PROFIL = (finanzen = {}, rest = {}) => ({
  basis: { canton: 'ZH', dateOfBirth: '1990-05-01', maritalStatus: 'single', nationality: 'swiss', household: { adults: 1, children: [] } },
  finanzen: { employmentType: 'employed', incomeType: 'netto', monthlyIncome: 4000, dreizehnter: 'nein', ...finanzen },
  wohnen: { postalCode: '8001', rentAmount: 1200 },
  versicherungen: { kkPremium: 450, franchise: '300' },
  ...rest,
});
const zeichne = (data, stand = 'bereit', eingabe = '500') => renderToStaticMarkup(
  React.createElement(SchwelleAnsicht, { palette, t, data, onNavigate: () => {}, eingabe, setEingabe: () => {}, stand }));
const ohneRohSchluessel = (html) => expect(html).not.toMatch(/chapters\.finanzen\.schwelle\./);

beforeAll(async () => { await ladeIPVModelle(); });

describe('SchwelleSimulator: Ansicht', () => {
  it('Label ist ans Feld gekoppelt', () => {
    const html = zeichne(HEUTE_PROFIL());
    expect(html).toMatch(/<label[^>]*for="schwelle-zusatz"/);
    expect(html).toMatch(/<input[^>]*id="schwelle-zusatz"/);
  });

  it('Zustand laden: Statuszeile, noch keine Zeilen', () => {
    const html = zeichne(HEUTE_PROFIL(), 'laden');
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain(t('chapters.finanzen.schwelle.laden'));
    expect(html).not.toContain('<ul');
  });

  it('Zustand bereit: Zeilen, beide Ergebnisse, Hinweise, keine rohen Schlüssel', () => {
    const html = zeichne(HEUTE_PROFIL());
    expect(html).toContain(t('chapters.finanzen.schwelle.zeile.abzuege'));
    expect(html).toContain(t('chapters.finanzen.schwelle.zeile.steuern'));
    expect(html).toContain(t('chapters.finanzen.schwelle.sofort'));
    expect(html).toContain(t('chapters.finanzen.schwelle.spaeter'));
    expect(html).toContain(t('chapters.finanzen.schwelle.hinweis.zeit'));
    expect(html).toContain(t('chapters.finanzen.schwelle.hinweis.modell'));
    ohneRohSchluessel(html);
  });

  it('Zustand Fehler: gerechnet wird trotzdem, mit Hinweis', () => {
    const html = zeichne(HEUTE_PROFIL(), 'fehler');
    expect(html).toContain(t('chapters.finanzen.schwelle.fehler'));
    expect(html).toContain(t('chapters.finanzen.schwelle.sofort'));
  });

  it('nicht angeboten (selbständig): ein Satz mit Grund, keine Zeilen', () => {
    const html = zeichne(HEUTE_PROFIL({ employmentType: 'selfEmployed' }));
    expect(html).toContain(t('chapters.finanzen.schwelle.nichtAngeboten.selbstaendig'));
    expect(html).not.toContain('<ul');
  });

  it('eingetragenes steuerbares Einkommen: «keine Zahl» mit Grund, kein Betrag später', () => {
    const html = zeichne(HEUTE_PROFIL({ taxableIncome: 40000 }));
    expect(html).toContain(t('chapters.finanzen.schwelle.keineZahl'));
    expect(html).toContain(t('chapters.finanzen.schwelle.grund.steuerbarDirekt'));
    expect(html).toContain(t('chapters.finanzen.schwelle.spaeterOffen'));
  });

  it('Sozialhilfe möglich: Sperre und Weg zur Sozialhilfe', () => {
    const html = zeichne(HEUTE_PROFIL({ monthlyIncome: 2900 }));
    expect(html).toContain(t('chapters.finanzen.schwelle.gesperrt.sozialhilfe'));
    expect(html).toContain(t('chapters.finanzen.schwelle.zurSozialhilfe'));
    expect(html).toContain(t('chapters.finanzen.schwelle.grund.sozialhilfe'));
  });

  it('Du-Form wird verwendet, wenn gewählt', () => {
    const tDu = createT({ de }, 'de', 'du');
    const html = renderToStaticMarkup(React.createElement(SchwelleAnsicht, {
      palette, t: tDu, data: HEUTE_PROFIL({ childcare: 600 }), onNavigate: () => {}, eingabe: '500', setEingabe: () => {}, stand: 'bereit',
    }));
    expect(html).toContain('Du hast Kita-Kosten erfasst');
  });

  it('der Wrapper startet im Zustand laden', () => {
    const html = renderToStaticMarkup(React.createElement(SchwelleSimulator, { palette, t, data: HEUTE_PROFIL(), onNavigate: () => {} }));
    expect(html).toContain('aria-busy="true"');
  });
});
