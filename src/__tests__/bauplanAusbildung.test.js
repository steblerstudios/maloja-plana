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
import { AusbildungZuhause, AusbildungFeiertage } from '../bereiche/ausbildung/ausbildung.js';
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
  it('ein Meterstab, eine Treppe, eine Sonne — kein Barometer, keine Jahresringe, keine Uhr, kein Türrahmen, kein Fenster', () => {
    for (const d of [DEMO_DATA, BS_TIEF]) {
      const html = kapitel(d);
      expect(zaehle(html, /data-teil="meterstab"/g)).toBe(1);
      expect(zaehle(html, /data-teil="treppe"/g)).toBe(1);
      expect(zaehle(html, /data-teil="sonne"/g)).toBe(1);
      expect(html).not.toMatch(/data-ring=|data-pensum-anteil|data-teil="ausbildung-lohn"|data-teil="tuerrahmen"|fenster/);
    }
  });
  it('je eine Hauptzahl, jede unter ihrem Bild', () => {
    const html = kapitel(DEMO_DATA);
    for (const [zahl, bild] of [['lohn', 'meterstab'], ['dienst', 'treppe'], ['ferien', 'sonne']]) {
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
  it('Sonne: ein Strahl je Ferientag (Maria 25), bezogene grau (13) — «25 striche oder?»', () => {
    const html = kapitel(DEMO_DATA);
    const sonne = html.slice(html.indexOf('data-teil="sonne"'), html.indexOf('</svg>', html.indexOf('data-teil="sonne"')));
    expect(sonne).toContain('data-strahlen="25"');
    expect((sonne.match(/data-strahl="/g) || []).length).toBe(25);
    expect((sonne.match(/data-bezogen="ja"/g) || []).length).toBe(13);
  });
  it('Feiertage stehen gleich unter der Szene, vor dem Kantonsvergleich', () => {
    const html = kapitel(DEMO_DATA);
    expect(html.indexOf('data-teil="ausbildung-feiertage"')).toBeGreaterThan(html.indexOf('data-teil="treppenhaus-quellen"'));
    expect(html.indexOf('data-teil="ausbildung-feiertage"')).toBeLessThan(html.indexOf('data-teil="ausbildung-vergleich"'));
  });
  it('Pensum steht als Zeile unter dem Lohn, nicht als eigenes Bild (Entscheid 29.11.2026)', () => {
    const html = kapitel(DEMO_DATA);
    const lohn = html.slice(html.indexOf('data-teil="treppenhaus-lohn"'), html.indexOf('data-teil="treppenhaus-treppe"'));
    expect(lohn).toContain('data-teil="pensum-zeile"');
  });
});

describe('Bauplan Ausbildung & Arbeit · Aufbau wie Wohnen und Behörden', () => {
  it('Kopf mit Arbeitgeber gross, Funktion, seit, Pensum klein; dann Szene, Quellen, Kanton im Vergleich, Rand', () => {
    const html = kapitel(DEMO_DATA, { angaben });
    const reihe = ['ausbildung-kopf', 'ausbildung-treppenhaus', 'treppenhaus-quellen', 'ausbildung-vergleich', 'lohn-ausprobieren', 'ausbildung-rand'].map((x) => html.indexOf('data-teil="' + x + '"'));
    expect(reihe.every((i) => i >= 0)).toBe(true);
    expect([...reihe].sort((a, b) => a - b)).toEqual(reihe);
    expect(html).toMatch(/data-teil="kopf-arbeitgeber"[^>]*>Kantonsspital Zürich</);
    for (const k of ['funktion', 'seit', 'pensum']) expect(html, k).toContain('data-kopf-teil="' + k + '"');
    expect(html).toContain('data-aendern="employer"');
  });
  it('Rand wie Wohnen (Runde 6): eigene Angaben mit Zeichen — Ausbildung, Sprachen, Bewilligung, Adresse Arbeitgeber', () => {
    const rand = kapitel(DEMO_DATA, { angaben }).split('data-teil="ausbildung-rand"')[1];
    for (const teil of ['ausbildung', 'sprachen', 'bewilligung', 'arbeitgeber-adresse']) expect(rand, teil).toContain('data-rand="' + teil + '"');
    expect(rand).toContain('Bachelor');
    expect(rand).toContain('ZHAW · CAS Notfallpflege');
    expect(rand).toContain('Deutsch, Englisch, Französisch');
    expect(rand).toContain('data-weg="cv"');
    for (const k of ['schoolName', 'languages']) expect(rand, k).toContain('data-aendern="' + k + '"');
    // Zeichen nach Register (29.11.2026, wie Behörden #932): nie «home» (Startseite) oder «document» (ein Blatt) für Angaben.
    const z = lies('bereiche/ausbildung/zuhause.jsx');
    for (const [teil, zeichen] of [['ausbildung', 'ausbildung'], ['sprachen', 'globe'], ['bewilligung', 'ereignisBewilligung'], ['arbeitgeber-adresse', 'helm']]) expect(z, teil).toContain("randStueck('" + teil + "', '" + zeichen + "'");
  });
  it('die Wege stehen wie bei Wohnen unter «Passend», nicht am Rand; keine Lebenslauf-Vorschau, kein Satz über dem Kopf', () => {
    const k = lies('ChapterView.jsx');
    const passend = k.slice(k.indexOf("case 'ausbildung': return ["), k.indexOf("case 'behoerden':"));
    for (const w of ["weg('cv'", "weg('stundenlohn'", "weg('stelleverloren'", "weg('lehre'"]) expect(passend, w).toContain(w);
    expect(k).not.toMatch(/LebenslaufVorschau, \{ palette, t: tr, ausbildung: data/);
    expect(k).toContain("chapter.key !== 'ausbildung' && React.createElement(MirrorCards");
    expect(kapitel(DEMO_DATA)).not.toContain('data-rand="stundenlohn"');
  });
  it('Ausprobieren (Runde 6): Regler für einen anderen Bruttolohn, nichts gespeichert', () => {
    const html = kapitel(DEMO_DATA);
    expect(html).toMatch(/data-teil="lohn-ausprobieren"[\s\S]*?type="range"/);
    expect(html).toContain('es wird nichts gespeichert');
  });
});

describe('Bauplan Ausbildung & Arbeit · Meterstab mit allen Marken (Runde 4)', () => {
  it('Bereiche mit ihren Beträgen, Median, Ihr Lohn auf 100 %, die eigene Branche', () => {
    const html = kapitel(DEMO_DATA);
    const stab = html.slice(html.indexOf('data-teil="meterstab"'), html.indexOf('</svg>', html.indexOf('data-teil="meterstab"')));
    expect((stab.match(/data-bereich="\d"/g) || []).length).toBe(4);
    for (const b of ['sie', 'sie-100', 'median', 'branche']) expect(stab, b).toContain('data-beschriftung="' + b + '"');
    // Bereiche mit Beträgen (29.11.2026, «gerne noch Zahlen dazu»).
    for (const b of ['bis 4’635', '4’635–7’024', '7’024–12’526', 'ab 12’526']) expect(stab, b).toContain(b);
    expect(stab).toContain('7’024');
    expect(stab).toContain('Gesundheit 6’732');
  });
});

describe('Bauplan Ausbildung & Arbeit · Kanton im Vergleich (C1)', () => {
  // 30.11.2026 (Stebler Studios: «wir nehmen die münzen oder?» · «sieht vorerst besser aus» · «ok aber in gelb ..»):
  // Mindestlohn als Goldmünzen wie die Steuern bei Behörden.
  it('der Vergleich steht unter den Quellen, mit eigenem Titel, Mindestlohn als Goldmünzen, Arbeitslosenquote als Helm', () => {
    const html = kapitel(DEMO_DATA);
    expect(html).toContain('data-teil="ausbildung-vergleich"');
    expect(html).toContain('Mindestlohn und Arbeitsmarkt im Vergleich');
    const z = lies('bereiche/ausbildung/zuhause.jsx');
    expect(z).toMatch(/ebenen: \['mindestlohn', 'alq'\], formen: \{ mindestlohn: 'muenze', alq: 'helm' \}/);
    expect(z).not.toMatch(/alq: 'haus'/);
    // Gold, wo Münzen stehen
    expect(lies('bereiche/behoerden/zuhause.jsx')).toContain("const gold = formen[key] === 'muenze' ?");
    expect(z).toContain("ohneRang: ['mindestlohn']");
  });
});

describe('Bauplan Ausbildung & Arbeit · Formen der Kantonskarte (29.11.2026)', () => {
  it('Waage und Helm zeichnen je Kanton eine eigene Gestalt; die Waage schreibt das Kürzel in Textfarbe', async () => {
    const { Kachelkarte } = await import('../bereiche/wohnen/bilder.jsx');
    const farbe = () => ({ fill: '#6D522D', s: 4, hellSchrift: true });
    for (const form of ['waage', 'helm']) {
      const svg = renderToStaticMarkup(React.createElement(Kachelkarte, { palette: LIGHT_PALETTE, t, kanton: 'ZH', isDarkMode: false, farbe, form }));
      expect((svg.match(new RegExp('data-form="' + form + '"', 'g')) || []).length, form).toBe(26);
    }
    const waage = renderToStaticMarkup(React.createElement(Kachelkarte, { palette: LIGHT_PALETTE, t, kanton: 'ZH', isDarkMode: false, farbe, form: 'waage' }));
    expect(waage).not.toContain('fill="' + LIGHT_PALETTE.surface + '">ZH');
  });
});

describe('Bauplan Ausbildung & Arbeit · Vergleich ohne Rang', () => {
  it('ohne Rang-Satz steht nichts nach dem Wert (gesehen 29.11.2026: «Zürich: keiner. null»)', () => {
    expect(lies('bereiche/behoerden/zuhause.jsx')).toContain("rangSatz ? ' ' + rangSatz : ''");
  });
});

describe('Bauplan Ausbildung & Arbeit · Feiertage am Arbeitsort (dritter Vergleich)', () => {
  const ft = (kanton) => renderToStaticMarkup(React.createElement(AusbildungFeiertage, { palette: LIGHT_PALETTE, t, kanton, heute: HEUTE }));
  it('im Kapitel vor dem Kartenvergleich, für den Arbeitsort', () => {
    const html = kapitel(DEMO_DATA);
    expect(html.indexOf('data-teil="ausbildung-feiertage"')).toBeLessThan(html.indexOf('data-teil="ausbildung-vergleich"'));
  });
  it('Zürich: 9 Feiertage 2026 im Jahreskalender (J1), vorbei grau, der nächste umrandet, Liste zum Aufklappen, mit Erklärung und Quelle', () => {
    const html = ft('ZH');
    expect(html).toContain('9 Feiertage 2026, noch 2');
    // J1 (30.11.2026): ein Wandkalender statt neun Kalenderblätter — das blaue Blatt bleibt den Fristen.
    expect((html.match(/data-teil="jahreskalender"/g) || []).length).toBe(1);
    expect(html).not.toContain('data-teil="kalenderblatt"');
    expect((html.match(/data-punkt="/g) || []).length).toBe(9);
    expect((html.match(/data-punkt="[^"]+" data-vorbei="ja"/g) || []).length).toBe(7);
    expect(html).toMatch(/data-punkt="weihnacht" data-vorbei="nein" data-naechster="ja"/);
    expect((html.match(/data-monat="\d+" data-vorbei="ja"/g) || []).length).toBe(10);
    // Die Liste mit Datum zum Aufklappen
    expect(html).toContain('data-teil="feiertage-aufklappen"');
    expect(html).toContain('Alle Feiertage mit Datum');
    expect((html.match(/data-feiertag="[^"]+" data-vorbei="ja"/g) || []).length).toBe(7);
    expect(html).toMatch(/data-feiertag="weihnacht" data-vorbei="nein" data-naechster="ja"/);
    // A11y-Prüfung 29.11.2026: Zustand für Screenreader als Text.
    expect(html).toContain('Freitag, 25. Dezember');
    expect(html).toContain('Donnerstag, 1. Januar');
    expect(html).toContain('nächster Feiertag');
    expect(html).toContain('role="list"');
    expect((html.match(/data-feiertag="/g) || []).length).toBe(9);
    for (const n of ['Neujahrstag', 'Tag der Arbeit', 'Stephanstag']) expect(html).toContain(n);
    expect(html).toContain('dem Sonntag gleichgestellt');
    expect(html).toContain('data-belege');
  });
  it('nicht einheitlich (FR, SO, AG, NE): keine Liste, nur der Hinweis', () => {
    for (const k of ['FR', 'SO', 'AG', 'NE']) {
      const html = ft(k);
      expect(html, k).toContain('data-feiertage="uneinheitlich"');
      expect(html, k).not.toContain('data-feiertag="');
    }
  });
  it('AI: Vorbehalt «nicht bestätigt»; AR: 2026 nur 7, sonst 8', () => {
    expect(ft('AI')).toContain('data-teil="feiertage-unsicher"');
    expect(ft('AR')).toContain('7 Feiertage 2026, noch');
    expect(ft('AR')).toContain('In den meisten anderen Jahren sind es 8');
    expect(ft('ZH')).not.toContain('feiertage-andere-jahre');
  });
  it('Glarus: Näfelser Fahrt ohne erfundenes Datum', () => {
    expect(ft('GL')).toMatch(/data-feiertag="naefelserFahrt"[\s\S]*?Datum beim Kanton prüfen/);
  });
  it('ohne Kanton: kein erfundener Stand', () => {
    expect(ft('')).toContain('data-feiertage="ohne-kanton"');
  });
});

describe('Bauplan Ausbildung & Arbeit · Ideen 1 und 2 (29.11.2026)', () => {
  it('Stundenlohn unter dem Meterstab: bei Netto (Maria) als Schätzung, bei Brutto ohne', () => {
    const netto = kapitel(DEMO_DATA);
    expect(netto).toMatch(/data-teil="lohn-stunde" data-geschaetzt="ja"[\s\S]*?>≈ CHF\u00a0\d+ pro Stunde<[\s\S]*?Aus dem geschätzten Bruttolohn\. Für einen Vergleich mit dem Mindestlohn den Bruttolohn erfassen\./);
    const brutto = kapitel(mit({ finanzen: { monthlyIncome: '7000', incomeType: 'brutto' } }));
    expect(brutto).toMatch(/data-teil="lohn-stunde" data-geschaetzt="nein"[\s\S]*?>CHF\u00a038\.46 pro Stunde</);
  });
  it('Spiegel am Rand: über die Stelle versichert, mit Weg zu Versicherungen; ohne Angaben kein Spiegel', () => {
    const rand = kapitel(DEMO_DATA).split('data-teil="ausbildung-rand"')[1];
    expect(rand).toContain('data-rand="ueber-stelle-versichert"');
    expect(rand).toContain('Unfall (UVG) · Krankentaggeld · Pensionskasse');
    expect(rand).toContain('data-faden="zu-versicherungen"');
    const ohne = kapitel(mit({ versicherungen: { uvg: 'private', ktg: 'none', bvgInsurer: '' } }));
    expect(ohne).not.toContain('data-rand="ueber-stelle-versichert"');
  });
});

describe('Bauplan Ausbildung & Arbeit · Fachprüfung 29.11.2026', () => {
  it('ohne Arbeitsort: Wohnkanton nur als Annahme, mit Weg nach Finanzen', () => {
    const html = kapitel(mit({ finanzen: { workCanton: '' } }));
    expect(html).toContain('data-teil="arbeitsort-annahme"');
    expect(html).toContain('gezeigt für den Wohnkanton Zürich');
    expect(kapitel(DEMO_DATA)).not.toContain('data-teil="arbeitsort-annahme"');
  });
});

describe('Bauplan Ausbildung & Arbeit · Fäden F1–F4 (29.11.2026)', () => {
  it('Maria (Schweizer Bürgerrecht): Lohn → Finanzen und Versichert → Versicherungen; keine Bewilligungs-Fäden', () => {
    const html = kapitel(DEMO_DATA);
    expect(html).toMatch(/data-faden="lohn-finanzen"[\s\S]*?data-faden-zeichen="muenze"[\s\S]*?Netto im Monat bei Finanzen ›/);
    expect(html).toMatch(/data-faden="zu-versicherungen"[\s\S]*?data-faden-zeichen="schild"/);
    expect(html).not.toContain('data-faden="bewilligung-behoerden"');
    expect(html).not.toContain('data-faden="quellensteuer"');
  });
  it('mit Bewilligung B: Weg zu Behörden und zur Quellensteuer; mit C nur zu Behörden', () => {
    const b = kapitel(mit({ ausbildung: { workPermit: 'b' } }));
    expect(b).toMatch(/data-faden="bewilligung-behoerden"[\s\S]*?data-faden-zeichen="amt"/);
    expect(b).toContain('data-faden="quellensteuer"');
    const c = kapitel(mit({ ausbildung: { workPermit: 'c' } }));
    expect(c).toContain('data-faden="bewilligung-behoerden"');
    expect(c).not.toContain('data-faden="quellensteuer"');
  });
});

describe('Bauplan Ausbildung & Arbeit · Fäden F5–F6 (30.11.2026)', () => {
  it('F5: mit Pensionskasse der Weg zum Vorsorge-Rechner, ohne keiner', () => {
    const html = kapitel(DEMO_DATA);
    expect(html).toMatch(/data-faden="vorsorge"[\s\S]*?data-faden-zeichen="schild"[\s\S]*?Vorsorge-Rechner ›/);
    expect(kapitel(mit({ versicherungen: { bvgInsurer: '' } }))).not.toContain('data-faden="vorsorge"');
  });
  it('F6: nur in der Lehre der Weg zu den Stipendien', () => {
    expect(kapitel(DEMO_DATA)).not.toContain('data-faden="stipendien"');
    const lehre = kapitel(mit({ finanzen: { employmentType: 'apprentice' } }));
    expect(lehre).toMatch(/data-faden="stipendien"[\s\S]*?data-faden-zeichen="muenze"[\s\S]*?Stipendien ›/);
  });
  it('F7: der Weg zur EO steht bei der Stelle immer', () => {
    expect(kapitel(DEMO_DATA)).toMatch(/data-rand="arbeitgeber-adresse"[\s\S]*?data-faden="eo"[\s\S]*?data-faden-zeichen="schild"[\s\S]*?Erwerbsersatz \(EO\) ›/);
    expect(kapitel(mit({ ausbildung: { employer: '' } }))).toContain('data-faden="eo"');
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
    expect(html).toMatch(/data-teil="sonne"[^>]*data-leer="ja"/);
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
    expect(panel).toMatch(/data-instrument-zahl="lohn"[\s\S]*?≈ 0\u202f%/);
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
