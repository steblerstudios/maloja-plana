// Wächter · Bauplan Lebensbereich, am Kapitel Ausbildung & Arbeit (Stebler Studios 29.11.2026: Lohn aufgeteilt, drei Fragen
// mit Pensum unter dem Lohn, Treppe für die Dienstjahre, Szene «A Treppenhaus»).
// Analyse: stebler-studios/analysen/2026-11-29-ausbildung-arbeit-bauplan.md
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import de from '../i18n/de.js';
import { createT } from '../i18n/index.js';
import { LIGHT_PALETTE } from '../config/constants.js';
import { DEMO_DATA } from '../config/demoData.js';
import { AusbildungZuhause } from '../bereiche/ausbildung/ausbildung.js';
import { InstrumentePanel } from '../components/InstrumentePanel.jsx';

const t = createT({ de }, 'de', 'sie');
const SRC = path.resolve(__dirname, '..');
const lies = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const HEUTE = new Date('2026-11-29T12:00:00');
const mit = (aend) => {
  const d = JSON.parse(JSON.stringify(DEMO_DATA));
  for (const [teil, werte] of Object.entries(aend)) d[teil] = { ...(d[teil] || {}), ...werte };
  return d;
};
const angaben = { offen: () => false, umschalten: () => {}, formular: () => null };
const kapitel = (d, extra = {}) => renderToStaticMarkup(React.createElement(AusbildungZuhause, {
  palette: LIGHT_PALETTE, t, ausbildung: d.ausbildung, allData: d, isDarkMode: false, onNavigate: () => {}, heute: HEUTE, ...extra,
}));
const zaehle = (html, re) => (html.match(re) || []).length;
const zahlText = (html, key) => {
  const m = html.match(new RegExp('data-instrument-zahl="' + key + '"[^>]*>([\\s\\S]*?)</div>'));
  return m ? m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : null;
};
// Arbeitsort Basel-Stadt, brutto, unter dem Mindestlohn: der Boden steht am Meterstab (Mindestlohn gilt am Arbeitsort).
const BS_TIEF = mit({ basis: { canton: 'BS' }, finanzen: { monthlyIncome: '3200', incomeType: 'brutto', workCanton: 'BS' }, ausbildung: { workHoursPerWeek: '42' } });

describe('Bauplan Ausbildung & Arbeit · jedes Bild einmal, die Zahl darunter', () => {
  it('ein Meterstab, eine Treppe, ein Fenster mit Sonne — kein Barometer, keine Jahresringe, keine Uhr', () => {
    for (const d of [DEMO_DATA, BS_TIEF]) {
      const html = kapitel(d);
      expect(zaehle(html, /data-teil="meterstab"/g)).toBe(1);
      expect(zaehle(html, /data-teil="treppe"/g)).toBe(1);
      expect(zaehle(html, /data-teil="fenster-sonne"/g)).toBe(1);
      expect(html).not.toMatch(/data-ring=|data-pensum-anteil|data-teil="ausbildung-lohn"/);
    }
  });
  it('je eine Hauptzahl, jede unter ihrem Bild', () => {
    const html = kapitel(DEMO_DATA);
    for (const [zahl, bild] of [['lohn', 'meterstab'], ['dienst', 'treppe'], ['ferien', 'fenster-sonne']]) {
      expect(zaehle(html, new RegExp('data-instrument-zahl="' + zahl + '"', 'g')), zahl).toBe(1);
      expect(html.indexOf('data-instrument-zahl="' + zahl + '"'), zahl).toBeGreaterThan(html.indexOf('data-teil="' + bild + '"'));
    }
  });
  it('Beispiel Maria: Lohn ≈ Median, 2 Monate Kündigungsfrist, 12 Ferientage offen, Wechsel am 1. April 2028', () => {
    const html = kapitel(DEMO_DATA);
    expect(zahlText(html, 'lohn')).toBe('≈ 0 %');
    expect(zahlText(html, 'dienst')).toBe('2 Monate');
    expect(zahlText(html, 'ferien')).toBe('12 Tage');
    expect(html).toContain('7 volle Dienstjahre, jetzt im 8.');
    expect(html).toContain('Kündigung ab 1. April 2028 erhalten: 3 Monate auf Monatsende');
    expect(html).toMatch(/data-stufe="8" data-erreicht="ja"/);
    expect(html).toMatch(/data-stufe="9" data-erreicht="nein" data-absatz="9"/);
  });
  it('Pensum steht als Zeile unter dem Lohn, nicht als eigenes Bild (Entscheid 29.11.2026)', () => {
    const html = kapitel(DEMO_DATA);
    const lohn = html.slice(html.indexOf('data-teil="treppenhaus-lohn"'), html.indexOf('data-teil="treppenhaus-treppe"'));
    expect(lohn).toContain('data-teil="pensum-zeile"');
  });
});

describe('Bauplan Ausbildung & Arbeit · Aufbau wie Wohnen und Behörden', () => {
  it('Kopf mit Arbeitgeber gross, Funktion, seit, Pensum klein; dann Szene, Quellen, Weg zum Stundenlohn', () => {
    const html = kapitel(DEMO_DATA, { angaben });
    const reihe = ['ausbildung-kopf', 'ausbildung-treppenhaus', 'treppenhaus-quellen', 'ausbildung-wege'].map((x) => html.indexOf('data-teil="' + x + '"'));
    expect(reihe.every((i) => i >= 0)).toBe(true);
    expect([...reihe].sort((a, b) => a - b)).toEqual(reihe);
    expect(html).toMatch(/data-teil="kopf-arbeitgeber"[^>]*>Kantonsspital Zürich</);
    for (const k of ['funktion', 'seit', 'pensum']) expect(html, k).toContain('data-kopf-teil="' + k + '"');
    expect(html).toContain('data-aendern="employer"');
    expect(html).toContain('data-weg="stundenlohn"');
  });
  it('Erklärungen unter ihrem Bild zum Aufklappen (zu, aber im Dokument)', () => {
    const html = kapitel(DEMO_DATA);
    expect(html).toMatch(/<details data-teil="lohn-so-gerechnet"/);
    expect(html).toMatch(/<details data-teil="treppe-erklaerung"/);
    expect(html).toMatch(/<details data-teil="ferien-erklaerung"/);
    expect(html).not.toMatch(/<details[^>]* open/);
    expect(html).toContain('OR Art. 335c');
  });
  it('Quellen in einer Zeile im Hausstil: Lohnstrukturerhebung, OR 335c, OR 329a', () => {
    const q = kapitel(DEMO_DATA).split('data-teil="treppenhaus-quellen"')[1];
    expect(q).toContain('data-belege="liste"');
  });
});

describe('Bauplan Ausbildung & Arbeit · Mindestlohn ist hier zu Hause', () => {
  it('Basel-Stadt unter dem Mindestlohn: «!» am Meterstab und die Mindestlohn-Zeile offen', () => {
    const html = kapitel(BS_TIEF);
    expect(html).toContain('data-teil="meterstab-mindestlohn"');
    expect(html).toContain('data-teil="lohn-mindestlohn"');
  });
  it('Zürich (kein kantonaler Mindestlohn): kein «!»', () => {
    expect(kapitel(DEMO_DATA)).not.toContain('data-teil="meterstab-mindestlohn"');
  });
});

describe('Bauplan Ausbildung & Arbeit · ohne Angaben kein erfundener Stand', () => {
  it('ohne Stellenantritt und Ferien: Treppe und Sonne leer, Satz und «ergänzen ›» am Bild', () => {
    const d = mit({ ausbildung: { employmentStart: '', ferienTageJahr: '', ferienTageBezogen: '' } });
    const html = kapitel(d, { angaben });
    expect(html).toMatch(/data-teil="treppe"[^>]*data-leer="ja"/);
    expect(html).toMatch(/data-teil="fenster-sonne"[^>]*data-leer="ja"/);
    expect(html).not.toContain('data-instrument-zahl="dienst"');
    expect(html).not.toContain('data-instrument-zahl="ferien"');
    expect(html).toContain('data-leer-weg="treppe"');
    expect(html).toContain('data-leer-weg="ferien"');
  });
  it('ohne Lohn: Meterstab leer, Hinweis und Weg nach Finanzen (dort wird der Lohn eingetragen)', () => {
    const html = kapitel(mit({ finanzen: { monthlyIncome: '' } }));
    expect(html).toMatch(/data-teil="meterstab"[^>]*data-leer="ja"/);
    expect(html).not.toContain('data-instrument-zahl="lohn"');
    expect(html).toContain('data-weg="lohn-zu-finanzen"');
  });
});

describe('Bauplan Ausbildung & Arbeit · Kapitel und Übersicht zeigen dasselbe Bild und dieselbe Zahl', () => {
  it('Kachel Lohn = Meterstab klein, Kachel Dienstjahre = Treppe klein; Lohnzahl gleich', () => {
    const panel = renderToStaticMarkup(React.createElement(InstrumentePanel, { palette: LIGHT_PALETTE, t, data: DEMO_DATA, onNavigate: () => {}, nur: ['lohn', 'dienst'] }));
    expect(panel).toMatch(/data-teil="meterstab" data-groesse="klein"/);
    expect(panel).toMatch(/data-teil="treppe" data-groesse="klein"/);
    expect(panel).toMatch(/data-instrument-zahl="lohn"[\s\S]*?≈ 0 %/);
  });
});

describe('Bauplan Ausbildung & Arbeit · Ordnung im Code', () => {
  it('Ordner je Bereich: Rechnung, Bilder, Zuhause, Eingang nicht index.js', () => {
    for (const f of ['rechnung.js', 'bilder.jsx', 'zuhause.jsx', 'ausbildung.js']) expect(fs.existsSync(path.join(SRC, 'bereiche/ausbildung', f)), f).toBe(true);
    expect(fs.existsSync(path.join(SRC, 'bereiche/ausbildung/index.js'))).toBe(false);
  });
  it('die Rechnung zeichnet nicht: rechnung.js holt weder Bauteile noch React', () => {
    const r = lies('bereiche/ausbildung/rechnung.js');
    expect(r).not.toMatch(/from ['"][^'"]*components\//);
    expect(r).not.toMatch(/from ['"]react['"]/);
  });
  it('das Kapitel holt den Bereich über seinen Eingang; das alte Lohn-Barometer im Kapitel ist weg', () => {
    const k = lies('ChapterView.jsx');
    expect(k).toMatch(/import\('\.\/bereiche\/ausbildung\/ausbildung\.js'\)/);
    expect(k).not.toMatch(/LohnImKapitel/);
  });
});
