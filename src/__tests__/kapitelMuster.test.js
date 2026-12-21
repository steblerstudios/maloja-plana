// Muster für alle Kapitel M1–M8 (Fassung 6, Stebler Studios 25.10.2026: «Bau M1 bis M8»).
// Befunde und Entscheid: docs/design/mockups-stardust-2026-10-23/VERGLEICH.md «Muster für alle Kapitel»
// (Zweig docs/mockups-stardust). Entwurf: seiten-v5.html?nur=z (Wohnen) und die anderen Kapitel.
import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ChapterViewComplete } from '../ChapterView.jsx';
import { getChapters, LIGHT_PALETTE, DARK_PALETTE } from '../config/constants.js';
import { ringDaten } from '../components/Monatsring.jsx';
import { ausgabenPosten } from '../components/Geldfluss.jsx';
import { bereichsTon } from '../utils/lebensbereichFruechte.js';
import { getBereichForChapter } from '../data/lebensbereiche.js';
import { createT } from '../i18n/index.js';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import rm from '../i18n/rm.js';
import { DEMO_DATA } from '../config/demoData.js';

const t = createT({ de }, 'de', 'sie');
const chapters = getChapters(t);
const kapitel = (k) => chapters.find((c) => c.key === k);
const render = (key, data = DEMO_DATA[key], extra = {}) => renderToStaticMarkup(React.createElement(ChapterViewComplete, {
  palette: LIGHT_PALETTE, t, chapter: kapitel(key), data, allData: { ...DEMO_DATA, [key]: data },
  // Seit 20.11.2026 steht die Liste im Kapitel Wohnen hinter «Alle Angaben» (die Abschnitte öffnen oben am Bild):
  // für die Regeln der Liste hier aufgeklappt.
  onUpdate: () => {}, onUpdateIn: () => {}, onNavigate: () => {}, anfangsOffen: 'liste', ...extra,
}));
const nurText = (html) => html.replace(/\u00AD/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/[ \t\n]+/g, ' '); // geschützte Leerzeichen bleiben

describe('M1 · Angaben als eine ruhige Liste', () => {
  // Seit 21.12.2026 (Feedback-Durchgang, Stebler Studios «D») ist jeder Abschnitt eine Karte: Papierfläche,
  // Haarlinie, Oberkante 3 px in der Kapitelfarbe. Weiter verboten: gestrichelte Kästen. Vorher hiess der
  // Wächter «eine Liste, keine Karte je Abschnitt» (Entscheid 27.09.2026).
  it('jeder Abschnitt eine ruhige Karte mit Oberkante in der Kapitelfarbe, nie gestrichelt', () => {
    const html = render('wohnen');
    const liste = html.slice(html.indexOf('data-teil="angaben-liste"'));
    expect(html).toContain('data-teil="angaben-liste"');
    const abschnitte = liste.slice(0, liste.indexOf('data-teil="passend"'));
    expect(abschnitte).not.toMatch(/<section[^>]*style="[^"]*dashed/);
    const karten = abschnitte.match(/<section[^>]*style="[^"]*"/g) || [];
    expect(karten.length).toBeGreaterThan(0);
    for (const k of karten) expect(k).toMatch(/border-top:3px solid/);
  });
  it('PLZ und Ort in einer Zeile', () => {
    const text = nurText(render('wohnen'));
    expect(text).toContain('PLZ · Ort 8004\u00a0Zürich');
    expect(text).not.toMatch(/Postleitzahl 8004/);
  });
});

describe('M1 · Feldnamen ohne das, was der Wert schon sagt', () => {
  const name = (lang, texte) => {
    const tt = createT({ [lang]: texte }, lang, 'sie');
    const html = renderToStaticMarkup(React.createElement(ChapterViewComplete, {
      palette: LIGHT_PALETTE, t: tt, chapter: getChapters(tt).find((c) => c.key === 'wohnen'), data: { ...DEMO_DATA.wohnen, rooms: '' },
      allData: DEMO_DATA, onUpdate: () => {}, onUpdateIn: () => {}, onNavigate: () => {}, anfangsOffen: 'liste',
    }));
    return nurText(html);
  };
  it.each([['de', de, 'Nettomiete (ohne Nebenkosten) CHF', 'Nicht erfasst: Anzahl Zimmer.'], ['fr', fr, 'Loyer net (sans charges) CHF', 'Nombre de pièces.'],
    ['it', it_, 'Affitto netto (senza spese accessorie) CHF', 'Numero di locali.'], ['en', en, 'Net rent (without utilities) CHF', 'Number of rooms.'], ['rm', rm, 'Tschains net (senza custs accessorics) CHF', 'Dumber da stanzas.']])(
    '%s: «CHF/Monat» und das Eingabe-Beispiel fallen in der Liste weg', (lang, texte, miete, zimmer) => {
      const text = name(lang, texte);
      expect(text).toContain(miete);
      expect(text).toContain(zimmer);
    });
});

describe('M2 · «x von n» und das Fehlende', () => {
  it('am Abschnitt «x von n», das Übrige leise in «Nicht erfasst: …»', () => {
    const html = render('versicherungen', { ...DEMO_DATA.versicherungen, kkZusatz: '', kkZusatzPremium: '' });
    expect(html).toMatch(/data-erfasst="6\/7"[^>]*><span aria-hidden="true">6 von 7<\/span><span[^>]*>6 von 7 Angaben erfasst</);
    expect(nurText(html)).toContain('Nicht erfasst: Zusatzversicherung.');
  });
  it('Prämie nur mit ihrer Versicherung: ohne Lebensversicherung fehlt keine Prämie (31.10.2026)', () => {
    const ohne = { ...DEMO_DATA.versicherungen, lifeInsurance: 'no', lifeInsurancePremium: '' };
    expect(nurText(render('versicherungen', ohne))).not.toContain('Lebensversicherung Prämie');
    const mit = nurText(render('versicherungen', { ...ohne, lifeInsurance: 'yes' }));
    expect(mit).toContain('Lebensversicherung Prämie');
    const betrag = nurText(render('versicherungen', { ...DEMO_DATA.versicherungen, lifeInsurance: 'no', lifeInsurancePremium: '600' }));
    expect(betrag).toContain('Lebensversicherung Prämie');
  });
  it('wichtige leere Felder (Grundordnung, empfohlen) mit «ergänzen ›»', () => {
    const html = render('basis', { ...DEMO_DATA.basis, phone: '' });
    expect(html).toMatch(/data-fehlt="phone"[\s\S]*?ergänzen ›/);
  });
  it('Finanzen: die Nebenerwerb-Felder fehlen erst mit Nebenerwerb', () => {
    expect(render('finanzen')).not.toMatch(/data-fehlt="side|Nicht erfasst:[^<]*Nebenerwerb/);
  });
});

describe('M2 · Wohnen: Eigentum nur, wo es gilt (Fachprüfung 25.10.2026)', () => {
  it('der Aufenthaltstyp steht bei der Adresse; Eigentum ohne Angabe steht in «… · noch leer»', () => {
    const html = render('wohnen');
    const adresse = nurText(html.slice(html.indexOf('id="mp-section-address"'), html.indexOf('id="mp-section-rentAmount"')));
    expect(adresse).toContain('Aufenthaltstyp Hauptwohnsitz');
    expect(nurText(html.split('data-teil="leere-abschnitte"')[1])).toMatch(/^[^›]*Eigentum ergänzen › noch leer/);
  });
  it('Hypothek «Nein»: Zins, Immobilienwert und Gebäudeversicherung fehlen nicht', () => {
    const html = render('wohnen', { ...DEMO_DATA.wohnen, mortgageStatus: 'no' });
    const eigentum = nurText(html.slice(html.indexOf('id="mp-section-mortgageStatus"')));
    // «Hypothek vorhanden? Nein» ist die einzige Angabe, die zählt — der Abschnitt ist damit vollständig
    expect(eigentum).not.toMatch(/^\s*Eigentum \d+ von/);
    expect(eigentum).not.toContain('Nicht erfasst: Hypothekarzins');
  });
});

describe('M3 · leere Abschnitte in einer Zeile', () => {
  it('Versicherungen (Maria): «Mobilität · Sozialversicherung» mit «ergänzen ›» und «noch leer»', () => {
    const html = render('versicherungen');
    const leer = html.slice(html.indexOf('data-teil="leere-abschnitte"'));
    expect(nurText(leer)).toMatch(/^[^›]*Mobilität · Sozialversicherung ergänzen › noch leer/);
  });
});

describe('M4 · Einheiten und Namen im Wert', () => {
  it('Franchise «CHF 1’500», «Pensionskasse», Kennnummer am Stück', () => {
    const text = nurText(render('versicherungen'));
    expect(text).toContain('Franchise CHF\u00a01’500');
    expect(text).toContain('Pensionskasse BVK');
    expect(text).not.toContain('BVG/Pensionskasse');
    // am Stück per CSS (nowrap), der Text bleibt beim Kopieren dieselbe Nummer
    expect(render('versicherungen')).toMatch(/white-space:nowrap">CSS-2024-7788991</);
  });
  it('Wochenstunden mit Einheit', () => {
    expect(nurText(render('ausbildung'))).toContain('42\u00a0Std./Woche');
  });
});

describe('M6 · «Als Nächstes» ruhig', () => {
  it('zentriert, Umrissknopf statt Goldknopf, keine Versalien', () => {
    const html = render('wohnen', DEMO_DATA.wohnen, { nextChapter: kapitel('finanzen'), onNext: () => {} });
    const ende = html.slice(html.indexOf('data-teil="als-naechstes"'));
    expect(ende).toMatch(/^[^>]*text-align:center/);
    // Fassung 9 (05.11.2026, M9): Nebenknopf aus dem Baustein — leer, Rand, KNOPF_RADIUS statt Pille.
    expect(ende).toMatch(/<button[^>]*border-radius:12px[^>]*background:transparent[^>]*border:1px solid/);
    expect(ende).not.toMatch(/<button[^>]*border-radius:9999px/);
    expect(ende).not.toMatch(/text-transform:uppercase/);
  });
  it('Notfall: «Alle Kapitel durchgegangen» mit «Ihre Daten bleiben auf diesem Gerät.»', () => {
    const text = nurText(render('notfall'));
    expect(text).toContain('Alle Kapitel durchgegangen');
    expect(text).toContain('Ihre Daten bleiben auf diesem Gerät.');
  });
});

describe('M7 · Passend wie im Entwurf', () => {
  it('Wohnen: Untertitel aus dem Entwurf, Umzug mit 4 Schritten', () => {
    const passend = nurText(render('wohnen').split('data-teil="passend"')[1]);
    for (const s of ['Umzug Ablauf · 4 Schritte', 'Nur in einzelnen Kantonen und Gemeinden · je nach Einkommen', 'Ablauf · Fristen und Anfechtung', 'Mietvertrag ablegen Unterlagen · Mietvertrag']) expect(passend, s).toContain(s);
  });
  it('Ausbildung: Namen aus dem Entwurf', () => {
    const passend = nurText(render('ausbildung').split('data-teil="passend"')[1]);
    for (const s of ['Lebenslauf erstellen Aus Ihren Angaben · als PDF', 'Neue Stelle Ablauf · 5 Schritte', 'Stundenlohn & Mindestlohn']) expect(passend, s).toContain(s);
  });
  // Seit der dritten Runde Behörden (23.11.2026 abends): Steuern hat seinen Weg in der Erklärung unter dem Kalenderblatt
  // («Alles zu Ihren Steuern»), darum nicht noch einmal unter «Passend». Briefvorlagen bleiben dort.
  it('Behörden: Briefvorlagen unter «Passend», Steuern bei der Frist statt doppelt', () => {
    // Der Weg «Alles zu Ihren Steuern» in der Szene ist nachgeladen; geprüft in behoerdenKapitel.test.js.
    const passend = nurText(render('behoerden').split('data-teil="passend"')[1]);
    expect(passend).toContain('Fristverlängerung, Wohnungskündigung, Krankenkassenwechsel');
    expect(passend).not.toContain('Steuern schätzen, Abzüge, Frist verlängern');
  });
  it('Symbole in einer Kachel (36 px)', () => {
    expect(render('wohnen').split('data-teil="passend"')[1]).toMatch(/width:36px;height:36px;border-radius:12px/);
  });
});

describe('M8 · eine Bereichsfarbe je Kapitel', () => {
  it('Monatsring und Geldfluss: Miete in der Wohnen-Farbe, Krankenkasse in der Versicherungen-Farbe', () => {
    for (const palette of [LIGHT_PALETTE, DARK_PALETTE]) {
      const posten = ausgabenPosten(DEMO_DATA, t, palette);
      const farbe = (k) => posten.find((p) => p.key === k)?.color || posten.find((p) => p.key === k)?.farbe;
      expect(farbe('rent')).toBe(bereichsTon('wohnen', palette));
      expect(farbe('healthInsurance')).toBe(bereichsTon('versicherungen', palette));
    }
  });
  it('hell und dunkel: die Fruchtfarbe des Bereichs (hell der Flächenton lightDeep)', () => {
    expect(bereichsTon('wohnen', LIGHT_PALETTE)).toBe(getBereichForChapter('wohnen').lightDeep);
    expect(bereichsTon('wohnen', DARK_PALETTE)).toBe(getBereichForChapter('wohnen').dark);
  });
  it('der Monatsring im Kapitel Finanzen nimmt dieselben Farben, grösster Bereich zuerst', () => {
    for (const palette of [LIGHT_PALETTE, DARK_PALETTE]) {
      const { gruppen } = ringDaten({ data: DEMO_DATA, t, palette, einkommen: 6200, verplant: 4000 });
      expect(gruppen[0].key).toBe('wohnen');
      expect(gruppen.find((g) => g.key === 'wohnen').farbe).toBe(bereichsTon('wohnen', palette));
      expect(gruppen.find((g) => g.key === 'versicherungen').farbe).toBe(bereichsTon('versicherungen', palette));
    }
  });
});

// A11y-Prüfung 25.10.2026 (WCAG 1.4.11): jedes Ringstück der Versicherungen ≥ 3:1 gegen den Grund.
const lum = (h) => { const r = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2]; };
const kontrast = (a, b) => { const x = lum(a); const y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
describe('M8 · Kontrast der Flächen', () => {
  it.each([['hell', LIGHT_PALETTE], ['dunkel', DARK_PALETTE]])('%s: Miete, Krankenkasse, Hausrat, Haftpflicht ≥ 3:1 gegen den Grund', (_n, palette) => {
    const posten = ausgabenPosten(DEMO_DATA, t, palette);
    for (const k of ['rent', 'healthInsurance', 'householdInsurance', 'liabilityInsurance']) {
      const p = posten.find((x) => x.key === k);
      const f = p.color || p.farbe;
      expect(kontrast(f, palette.up), k + ' ' + f).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('Texte in allen fünf Sprachen', () => {
  for (const [name, s] of Object.entries({ en, fr, it: it_, rm })) {
    it(name, () => {
      for (const k of ['erfasst', 'erfasstSr', 'nichtErfasst', 'ergaenzenAria']) expect(s.chapterView.abschnitt[k], name + ' ' + k).toBeTruthy();
      for (const k of ['stdProWoche', 'plzOrt']) expect(s.chapterView[k], name + ' ' + k).toBeTruthy();
      for (const k of Object.keys(de.chapterView.passend)) expect(s.chapterView.passend[k], name + ' passend.' + k).toBeTruthy();
    });
  }
});
