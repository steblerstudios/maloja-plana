import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'node:fs';
import path from 'node:path';
import { LIGHT_PALETTE } from '../config/constants.js';
import { verweiseTrennen, RechtsText, Vertiefung, istInfoSchritt, AblaufStep } from '../AblaufSchale.jsx';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';

// Pilot «weniger Text» (21.12.2026, Ablauf «Die Miete steigt»): Gesetzesverweise wandern aus dem
// Satz in eine §-Marke, vertiefende Absätze hinter «Mehr dazu». Der Text selbst bleibt unverändert.

const t = (k) => (k === 'ablauf.mehrDazu' ? 'Mehr dazu' : 'Beleg');
const sie = (v) => (typeof v === 'string' ? v : v.sie);

describe('verweiseTrennen', () => {
  it('erkennt Verweise in allen fünf Sprachen', () => {
    for (const [name, d] of [['de', de], ['fr', fr], ['it', it_], ['en', en], ['rm', rm]]) {
      const teile = verweiseTrennen(sie(d.mieteSteigt.step1Text));
      expect(teile.filter((x) => x.verweis).length, name).toBe(2);
      expect(teile.map((x) => x.text || '').join(''), name).not.toMatch(/\(/);
    }
  });

  it('nimmt Folgeverweise und Gerichtsentscheide mit, aber keine gewöhnlichen Klammern', () => {
    const teile = verweiseTrennen('Erst (Bst. d), dann (Bundesgericht, BGE 136 III 431), aber (ohne Küche) bleibt.');
    expect(teile.filter((x) => x.verweis).map((x) => x.verweis)).toEqual(['Bst. d', 'Bundesgericht, BGE 136 III 431']);
    expect(teile.map((x) => x.text || '').join('')).toContain('(ohne Küche)');
  });

  it('verliert kein Zeichen: Text + Verweise ergeben den Satz', () => {
    const satz = sie(de.mieteSteigt.step4Schutz);
    const wieder = verweiseTrennen(satz).map((x) => (x.verweis ? ' (' + x.verweis + ')' : x.text)).join('');
    expect(wieder.replace(/\s+/g, ' ')).toBe(satz.replace(/\s+/g, ' '));
  });

  it('lässt Sätze ohne Verweis unverändert', () => {
    expect(verweiseTrennen('Ganz ohne.')).toEqual([{ text: 'Ganz ohne.' }]);
  });
});

describe('RechtsText', () => {
  it('setzt eine §-Marke mit kurzem Namen; der Verweis steht einmal, im verknüpften Text', () => {
    const html = renderToStaticMarkup(React.createElement(RechtsText, { palette: LIGHT_PALETTE, t }, 'Fechten Sie an (OR Art. 270b Abs. 1).'));
    expect(html).toContain('aria-label="§ Beleg"');
    expect(html).toContain('>§</button>');
    expect(html).not.toContain('title=');
    expect(html.match(/OR Art\. 270b Abs\. 1/g)).toHaveLength(1);
    const id = html.match(/aria-controls="([^"]+)"/)[1];
    expect(html).toContain(`id="${id}"`);
    expect(html).toContain('hidden=""');
    expect(html).toContain('> (OR Art. 270b Abs. 1)</span>'); // Leerzeichen davor: Druck und Kopieren
  });
});

describe('Vertiefung', () => {
  it('ist zu, hat einen festen Namen und bleibt für den Druck im DOM', () => {
    const html = renderToStaticMarkup(React.createElement(Vertiefung, { palette: LIGHT_PALETTE, t },
      React.createElement('p', { key: 1 }, 'Eins'), React.createElement('p', { key: 2 }, 'Zwei')));
    expect(html).toContain('aria-expanded="false"');
    expect(html).toMatch(/<\/span>Mehr dazu<\/button>/);
    expect(html).toContain('mp-belege-liste');
    expect(html).toContain('Zwei');
  });

  it('macht einen reinen Info-Schritt nicht zur Aufgabe', () => {
    const schritt = React.createElement(AblaufStep, { title: 'x' },
      React.createElement('p', null, React.createElement(RechtsText, { t }, 'Satz (OR Art. 1).')),
      React.createElement(Vertiefung, { t }, React.createElement('p', null, 'Mehr')));
    expect(istInfoSchritt(schritt)).toBe(true);
  });
});

// 🛑 Die Regel, die im Pilot einmal gebrochen wurde (Kündigungsfrist OR 273 lag hinter «Mehr dazu»,
// Blocker rechts-pruefer und polygrafin, 21.12.2026): Was beim Nichtlesen Rechte kostet, wird nicht
// zugeklappt. Heuristik über den deutschen Text jedes Absatzes, der in einer Ansicht hinter `mehr(…)`
// steht: kein «innert»/«innerhalb» (Frist) und kein «gilt als» (Säumnisfolge). Ein Treffer heisst nicht
// zwingend Fehler, aber er verlangt einen bewussten Entscheid mit Fachprüfung.
describe('Hinter «Mehr dazu» liegt keine Frist', () => {
  const SRC = path.resolve(__dirname, '..');
  const ansichten = fs.readdirSync(SRC).filter((f) => f.endsWith('.jsx'))
    .map((f) => [f, fs.readFileSync(path.join(SRC, f), 'utf8')])
    .filter(([, src]) => /\bmehr\('/.test(src));

  it('mindestens eine Ansicht nutzt die Vertiefung', () => {
    expect(ansichten.map(([f]) => f)).toContain('MieteSteigt.jsx');
  });

  // Bewusste Ausnahmen (Probe «Bildsprache», 28.12.2026): der Absatz darf zuklappen, weil sein Kern
  // sichtbar bleibt, im Bild und in der Warnung. Der Test unten verlangt genau das.
  // Kern: was bei Nichtlesen Geld oder Rechte kostet (deutscher Text der sichtbaren Bildtexte).
  const GEDECKT = {
    'mahnung.step2Verjaehrung': ['Dauerbalken', 'dauerAchtung', [/Läuft die Frist noch/, /Anzahlung/, /Schuldanerkennung/, /Betreibung/, /immer 10 Jahre/, /selbst geltend/]],
    'mahnung.step4Miete': ['Fristenweg', 'fristAchtung', [/zuerst/, /Wohnung/, /mindestens 30 Tage/]],
    'mahnung.step3Text': ['Beleg', 'belegAchtung', [/Rechnungsnummer/, /Gebühren bestritten/, /schriftlich/, /Rest offen/]],
    'betreibung.step2Text': ['Fristenweg', 'fristAchtung', [/20 Tage für die eigene Klage, sonst/, /rechtzeitig anfechten, sonst/, /Handelsregister/, /10 Tage/, /frühestens 20 Tage/]],
    'wohnungGekuendigt.step4Danach': ['Fristenweg', 'fristAchtung', [/30 Tagen nach der Klagebewilligung/, /Wer ablehnt, muss auch klagen/, /Erstreckung/, /Verhandlung unbedingt erscheinen/]],
    'iv.stepRechtText': ['Fristenweg', 'fristAchtung', [/Ohne Beschwerde innert 30 Tagen/, /Verfügung/, /Versicherungsgericht/, /200 bis 1000/]],
    'kind.step4Text': ['Dauerbalken', 'dauerAchtung', [/innert sechs Monaten/, /Bedingungen/, /anerkennen/, /Arbeitslosigkeit/]],
    'unfallKrankheit.step2UnfallText': ['Beleg', 'belegAchtung', [/sofort melden/, /der Krankenkasse melden/, /31\. Tag/, /sofort die Krankenkasse informieren/, /nicht den Lohnausfall/]],
    'zusammenziehen.step3Text': ['Beleg', 'belegAchtung', [/ganz von Hand/, /Testament oder Erbvertrag/]],
    'zusammenziehen.step3Vorsorge': ['Beleg', 'belegAchtung', [/Reglement/, /Meldung/, /fünf Jahren/, /Ehe geht vor/]],
    'mieteSteigt.step2Text': ['Beleg', null, [/Formular/, /Begründung/, /angedroht/, /weniger als zehn Tage/]],
    'mieteSteigt.step3Text': ['Beleg', null, [/höchstens 3 %/, /höchstens 40 %/, /Übersetzter Ertrag/]],
    'mieteSteigt.step5Text': ['Fristenweg', 'fristAchtung', [/ab Empfang der Antwort/, /30 Tage für das Gericht/, /Kommt keine, laufen/, /Staffelmiete/]],
    'ausweis.step1Text': ['Dauerbalken', 'dauerAchtung', [/über das Reiseende hinaus/]],
    'ausweis.step4Text': ['Beleg', 'belegAchtung', [/innert 30 Arbeitstagen nach Empfang/, /65 Franken/, /innert 10/, /Zuschlag/]],
    'betreibung.step3Text': ['Beleg', null, [/Existenzminimum bleibt/, /unpfändbar/, /Schuldenberatung hilft/]],
  };
  for (const [key, [bild, achtung, kern]] of Object.entries(GEDECKT)) {
    it('sichtbar neben «Mehr dazu»: ' + key, () => {
      const ns = key.split('.')[0];
      const [, src] = ansichten.find(([, x]) => x.includes("mehr('" + key + "'") || x.includes(", '" + key + "')"));
      expect(src).toContain('createElement(' + bild + ", { palette, t, ns: '" + ns + "'");
      if (achtung) expect(src).toContain("warnung('" + ns + '.bild.' + achtung + "')");
      const sichtbar = Object.values(de[ns].bild).map(sie).join(' ');
      for (const re of kern) expect(sichtbar).toMatch(re);
    });
  }

  for (const [datei, src] of ansichten) {
    it(datei, () => {
      const schluessel = [...src.matchAll(/\bmehr\(([^)]*)\)/g)].flatMap((m) => [...m[1].matchAll(/'([\w.]+)'/g)].map((x) => x[1]));
      expect(schluessel.length).toBeGreaterThan(0);
      const fristen = schluessel.filter((k) => {
        if (GEDECKT[k]) return false;
        const [ns, key] = k.split('.');
        return /\binnert\b|\binnerhalb\b|\bgilt als\b/.test(sie(de[ns][key]));
      });
      expect(fristen).toEqual([]);
    });
  }
});
