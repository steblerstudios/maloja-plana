import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { renderToPipeableStream, renderToStaticMarkup } from 'react-dom/server';
import de from '../i18n/de.js';
import { createT } from '../i18n/index.js';
import { getChapters } from '../config/constants.js';
import { DEMO_DATA } from '../config/demoData.js';
import { LIGHT_PALETTE } from '../config/constants.js';
import { VorlaeufigContext } from '../hooks/vorlaeufigContext.js';
import * as gaenge from '../utils/behoerdenGaenge.js';

// Befund Sicherheitsprüfung 28.12.2026: die Haken der Behördengänge (or5_behoerden_checklist) gingen im Beispiel und
// in der Probe direkt in den echten Speicher, und das Beispiel zeigte die echten Haken: im Kapitel, auf dem Dashboard,
// in den Instrumenten und im Behörden-Dossier. Regel wie in speicherImBeispiel.test.js: vorläufig wird nichts
// gespeichert, und die echten Werte bleiben unsichtbar.

// Das Instrument lädt nach; die Attrappe hält fest, was das Kapitel ihm gibt. So lässt sich der Haken wirklich auslösen.
const gesehen = vi.hoisted(() => ({ props: null }));
vi.mock('../bereiche/behoerden/behoerden.js', async (original) => ({ ...(await original()), BehoerdenZuhause: (props) => { gesehen.props = props; return null; } }));

const t = createT({ de }, 'de');
const chapters = getChapters(t);
const ECHT = { strafregisterauszug: true, wohnsitzbestaetigung: true };
const KEY = 'or5_behoerden_checklist';

let store;
beforeEach(() => {
  store = { [KEY]: JSON.stringify(ECHT) };
  gesehen.props = null;
  gaenge.vergissVorlaeufigeHaken?.(); // vorläufige Haken leben im Modul, nicht über einen Fall hinaus
  globalThis.localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; },
  };
});
afterEach(() => { delete globalThis.localStorage; });

const imModus = (vorlaeufig, el) => React.createElement(VorlaeufigContext.Provider, { value: vorlaeufig }, el);
const kapitelProps = async (vorlaeufig) => {
  const { ChapterViewComplete } = await import('../ChapterView.jsx');
  await new Promise((fertig, fehler) => {
    const strom = renderToPipeableStream(imModus(vorlaeufig, React.createElement(ChapterViewComplete, {
      palette: LIGHT_PALETTE, t, chapter: chapters.find((c) => c.key === 'behoerden'), data: DEMO_DATA.behoerden,
      allData: DEMO_DATA, chapters, lang: 'de', onNavigate: () => {}, onUpdate: () => {},
    })), { onAllReady: () => { strom.pipe(new PassThrough().on('finish', fertig).resume()); }, onError: fehler });
  });
  return gesehen.props;
};
const lies = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

describe('Kapitel Behörden', () => {
  it('vorläufig: zeigt die echten Haken nicht', async () => {
    expect((await kapitelProps(true)).checked).toEqual({});
  });
  it('vorläufig: ein Haken lässt den echten Speicher unberührt', async () => {
    (await kapitelProps(true)).onToggle('betreibungsauszug', true);
    expect(JSON.parse(store[KEY])).toEqual(ECHT);
  });
  it('echt: liest und schreibt wie bisher', async () => {
    const props = await kapitelProps(false);
    expect(props.checked).toEqual(ECHT);
    props.onToggle('betreibungsauszug', true);
    expect(JSON.parse(store[KEY])).toEqual({ ...ECHT, betreibungsauszug: true });
  });
});

describe('die anderen Leser derselben Haken', () => {
  it('Dashboard-Zeile: vorläufig zählen die echten Haken nicht', async () => {
    const { buildSnippet } = await import('../Dashboard.jsx');
    const zeile = (vorlaeufig) => buildSnippet('behoerden', { cantoneOfTaxation: 'ZH' }, {}, t, 'de', vorlaeufig);
    expect(zeile(false)).toContain('2/5 erledigt');
    expect(zeile(true)).not.toContain('erledigt');
  });
  it('Dashboard gibt den Modus an die Zeile weiter', () => {
    expect(lies('Dashboard.jsx')).toMatch(/buildSnippet\(key, data\[key\] \|\| \{\}, data, t, lang, vorlaeufig\)/);
  });
  it('Instrumente: die echten Haken ändern im Beispiel nichts', async () => {
    const { InstrumentePanel } = await import('../components/InstrumentePanel.jsx');
    const html = (vorlaeufig) => renderToStaticMarkup(imModus(vorlaeufig, React.createElement(InstrumentePanel, {
      palette: LIGHT_PALETTE, t, data: { behoerden: { cantoneOfTaxation: 'ZH' } }, onNavigate: () => {},
    })));
    const echtMitHaken = html(false);
    const vorlaeufigMitHaken = html(true);
    delete store[KEY];
    const ohneHaken = html(false);
    expect(echtMitHaken).not.toBe(ohneHaken); // Gegenprobe: die Haken wirken sonst
    expect(vorlaeufigMitHaken).toBe(ohneHaken);
  });
  it('Behörden-Dossier: Vorschau und Druck ohne die echten Haken', async () => {
    const { getBehoerdenDossierPreview, generateBehoerdenDossier } = await import('../dossierGenerator.js');
    const abschnitt = (v) => getBehoerdenDossierPreview(DEMO_DATA, chapters, t, {}, v).sections.find((s) => s.key === 'checklist');
    expect(abschnitt(false)).toBeTruthy();
    expect(abschnitt(true)).toBeUndefined();
    expect(generateBehoerdenDossier(DEMO_DATA, chapters, t, {}, false)).toContain(t('checklist.title') + ' (2/');
    expect(generateBehoerdenDossier(DEMO_DATA, chapters, t, {}, true)).not.toContain(t('checklist.title') + ' (');
  });
  it('die Ansicht gibt den Modus an Vorschau und Druck weiter', () => {
    const s = lies('BehoerdenDossier.jsx');
    expect(s).toMatch(/getBehoerdenDossierPreview\(data, chapters, t, calculations, vorlaeufig\)/);
    expect(s).toMatch(/generateBehoerdenDossier\(data, chapters, t, calculations, vorlaeufig\)/);
  });
});

describe('vorläufige Haken leben nur im Arbeitsspeicher und nur für einen Besuch', () => {
  it('tragen von Ansicht zu Ansicht und sind nach dem Moduswechsel vergessen', () => {
    const m = gaenge;
    expect(m.sichereHaken({ ausweisRenewal: true }, true)).toBe('vorlaeufig');
    expect(m.gespeicherteHaken(true)).toEqual({ ausweisRenewal: true });
    expect(m.gespeicherteHaken()).toEqual(ECHT);
    m.vergissVorlaeufigeHaken();
    expect(m.gespeicherteHaken(true)).toEqual({});
    expect(JSON.parse(store[KEY])).toEqual(ECHT);
  });
  it('main.jsx vergisst sie bei jedem Wechsel des Datenstands', () => {
    expect(lies('main.jsx')).toMatch(/letzterDatenModus\.current = datenModus;\s*vergissVorlaeufigeLebenszustaende\(\);\s*vergissVorlaeufigeHaken\(\);/);
  });
  it('das Kapitel bleibt beim Moduswechsel eingehängt und liest die Haken dann neu', () => {
    expect(lies('ChapterView.jsx')).toMatch(/if \(haken\.vorlaeufig !== vorlaeufig\) setHaken\(/);
  });
});

describe('Kapitel-Ansicht: auch die kleinen Merker schreiben vorläufig nicht', () => {
  it('Ankunfts-Satz (or5_ankunft_*) und «Weitere Bereiche» (or5_disclosure_*)', () => {
    const s = lies('ChapterView.jsx');
    const schreibt = s.split('\n').filter((z) => /localStorage\.setItem\(/.test(z));
    expect(schreibt).toHaveLength(2);
    for (const z of schreibt) expect(z).toMatch(/if \(!vorlaeufig\) localStorage\.setItem\(/);
  });
});
