// K116 · Zwei offene Maloja-Tabs überschreiben einander nicht mehr still.
//
// Erprobt am 24.09.2026 im Browser, vor diesem Test: Tab B speicherte einen
// Nachnamen, Tab A (älterer Stand) änderte danach den Titel — der Nachname war aus
// `or5_data` verschwunden, ohne Meldung. Ursache: das Auto-Save schreibt den GANZEN
// Stand des eigenen Tabs, und der `storage`-Listener hörte nur aufs Lösch-Signal.
//
// Kein DOM-Test (vitest ohne jsdom, siehe fokusFalle.test.js). Belegt sind darum:
//   1. welche Schlüssel als fremde Änderung zählen (seit Tresor 2b-UI §1 über die
//      Speicher-Schicht abonniert, Ereignis hier von Hand nachgestellt),
//   2. die Meldung, wie sie gerendert wird,
//   3. ein Wächter an der AUFRUFSTELLE: das Auto-Save bricht ab, bevor es schreibt.
// Das Zusammenspiel zweier echter Tabs ist im Browser nachgemessen, nicht hier.
import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { abonniereFremdeAenderung, FREMD_RELEVANT } from '../utils/fremdeAenderung.js';
import { AutoSaveStatus } from '../AutoSaveStatus.jsx';
import de from '../i18n/de.js';

const lies = (p) => fs.readFileSync(path.resolve(__dirname, '..', p), 'utf8');

// Node hat kein window: ein EventTarget genügt, die Schicht hört dort aufs `storage`-Ereignis.
globalThis.window = new EventTarget();
const sende = (key) => {
  const e = new Event('storage');
  e.key = key;
  window.dispatchEvent(e);
};
const zaehltAlsFremd = (key) => {
  const fn = vi.fn();
  const ab = abonniereFremdeAenderung(fn);
  sende(key);
  ab();
  return fn.mock.calls.length > 0;
};

describe('abonniereFremdeAenderung — was das eigene Auto-Save überschriebe', () => {
  it('Angaben, Dokumentliste und clear() zählen', () => {
    expect(FREMD_RELEVANT).toEqual(['or5_data', 'or5_docs']);
    expect(zaehltAlsFremd('or5_data')).toBe(true);
    expect(zaehltAlsFremd('or5_docs')).toBe(true);
    expect(zaehltAlsFremd(null)).toBe(true);
  });

  it('Einstellungen und das Lösch-Signal zählen nicht', () => {
    for (const k of ['or5_lang', 'or5_theme', 'or5_loeschsignal', 'or5_last_backup', 'or5_data_premigration']) {
      expect(zaehltAlsFremd(k)).toBe(false);
    }
  });

  it('nach der Abmeldung kommt nichts mehr an', () => {
    const fn = vi.fn();
    abonniereFremdeAenderung(fn)();
    sende('or5_data');
    expect(fn).not.toHaveBeenCalled();
  });
});

describe('AutoSaveStatus meldet die fremde Änderung', () => {
  // sandDeep: seit Fassung 9 (05.11.2026) ist «Seite neu laden» ein Nebenknopf aus knopfStil (Schrift sandDeep).
  const palette = { text: '#111', surface: '#fff', border: '#ccc', mid: '#666', sage: '#6a6', sandDeep: '#7a5c1e' };
  const t = (k) => k.split('.').reduce((o, s) => o?.[s], de);

  it('zeigt den Satz und den einen Handgriff «Seite neu laden»', () => {
    const html = renderToStaticMarkup(React.createElement(AutoSaveStatus, { palette, t, fremdGeaendert: true }));
    expect(html).toContain(de.common.fremdGeaendert);
    expect(html).toMatch(/<button[^>]*type="button"[^>]*>Seite neu laden<\/button>/);
    expect(html).toContain('aria-live="polite"');
    expect(html).not.toContain(de.common.saved);
  });

  it('der Knopf setzt seine Farbe selbst (Dunkelmodus)', () => {
    const html = renderToStaticMarkup(React.createElement(AutoSaveStatus, { palette, t, fremdGeaendert: true }));
    expect(html.match(/<button[^>]*style="([^"]*)"/)[1]).toMatch(/(^|;)color:#7a5c1e/);
  });

  it('ohne fremde Änderung: keine Meldung', () => {
    const html = renderToStaticMarkup(React.createElement(AutoSaveStatus, { palette, t, fremdGeaendert: false }));
    expect(html).not.toContain(de.common.fremdGeaendert);
  });
});

describe('main.jsx — das Auto-Save schreibt nach fremder Änderung nicht mehr', () => {
  const main = lies('main.jsx');

  it('der Listener nutzt dieselbe Entscheidung', () => {
    expect(main).toMatch(/return abonniereFremdeAenderung\(\(\) => setFremdGeaendert\(true\)\);/);
  });

  // Seit B4 (10/2026) schreibt main.jsx nicht mehr selbst, sondern über
  // speichereFallsOffen (utils/autoSave.js) — dort steht die Sperre vor dem Schreiben,
  // belegt in autoSavePagehide.test.js. Hier: main.jsx reicht den Zustand durch.
  it('jeder Speicherweg bekommt die Sperre mit', () => {
    expect(main).toMatch(/speichereFallsOffen\(\{[^}]*fremdGeaendert[^}]*\}\)/);
    const effekt = main.slice(main.indexOf('const ersteOffeneAenderung'), main.indexOf('const updateData ='));
    expect(effekt).not.toMatch(/localStorage\.setItem\(/);
  });

  it('die Meldung bekommt den Zustand', () => {
    expect(main).toMatch(/AutoSaveStatus, \{[^}]*fremdGeaendert[^}]*\}/);
  });
});
