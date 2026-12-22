// Rückweg zur automatischen Sicherung (Architektur-Durchsicht 29.11.2026). autoBackup.js legte
// alle 12 h einen Schnappschuss an, aber listBackups und restoreBackup hatten null Aufrufer —
// eine Sicherung, die man nicht zurückholen konnte. Diese Tests halten den Rückweg fest.
import { describe, it, expect } from 'vitest';
import React from 'react';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { AutoSicherungen } from '../components/AutoSicherungen.jsx';
import { listBackups } from '../utils/autoBackup.js';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import rm from '../i18n/rm.js';

const palette = new Proxy({}, { get: (_, k) => (typeof k === 'string' ? '#777777' : undefined) });
const t = (k) => k;
const quelle = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');

describe('AutoSicherungen', () => {
  it('zeigt Titel, Erklärung und zuerst den Ladezustand (nicht «leer»)', () => {
    const html = renderToStaticMarkup(React.createElement(AutoSicherungen, { palette, t, lang: 'de' }));
    expect(html).toContain('autoSicherung.titel');
    expect(html).toContain('autoSicherung.erklaerung');
    expect(html).toContain('autoSicherung.laedt');
    expect(html).not.toContain('autoSicherung.leer');
    expect(html).toContain('role="status"');
  });

  it('kennt alle drei Zustände: laden, Fehler, leer — dazu die Liste', () => {
    const src = quelle('../components/AutoSicherungen.jsx');
    for (const k of ['laedt', 'fehlerLesen', 'leer', 'zurueckholen']) {
      expect(src).toContain(`t('autoSicherung.${k}')`);
    }
    // Fehler kommt als null aus listBackups, nicht als leere Liste.
    expect(src).toMatch(/l === null \? 'fehler'/);
  });

  it('fragt in der Seite nach, Fokus auf «Abbrechen», und ersetzt erst nach dem Ja', () => {
    const src = quelle('../components/AutoSicherungen.jsx');
    expect(src).not.toMatch(/window\.confirm/);
    expect(src).toMatch(/ref: abbrechenKnopf/);
    expect(src).toMatch(/abbrechenKnopf\.current\?\.focus\(\)/);
    // restoreBackup steht nur im Ja-Weg.
    const ja = src.indexOf('const zurueckholen');
    const aufruf = src.indexOf('restoreBackup(id)');
    expect(ja).toBeGreaterThan(-1);
    expect(aufruf).toBeGreaterThan(ja);
  });

  it('nach gelungenem Zurückholen bleiben die Knöpfe bis zum Neuladen gesperrt (Vortor 06.12.2026)', () => {
    // Ein zweites Zurückholen würde die Kopie vor dem Wiederherstellen überschreiben.
    const src = quelle('../components/AutoSicherungen.jsx');
    const weg = src.slice(src.indexOf('const zurueckholen'), src.indexOf('const hinweis'));
    const erfolg = weg.slice(weg.indexOf('if (ergebnis.success)'), weg.indexOf('} else {'));
    expect(erfolg).toContain('window.location.reload()');
    expect(erfolg).not.toContain('setLaeuft(false)');
    expect(weg.slice(weg.indexOf('} else {'))).toContain('setLaeuft(false)');
  });

  it('jeder neue Knopf und Titel setzt seine Farbe selbst (Dunkelmodus)', () => {
    const src = quelle('../components/AutoSicherungen.jsx');
    expect(src).toMatch(/'h3', \{ style: \{[^}]*color: palette\.text/);
    expect(src).toMatch(/knopfStil\(palette, 'neben'\)/);
  });
});

describe('Einbindung', () => {
  it('die Sicherungsseite zeigt die automatischen Sicherungen und bekommt die Sprache', () => {
    const zip = quelle('../ZipExport.jsx');
    expect(zip).toMatch(/React\.createElement\(AutoSicherungen, \{ palette, t, lang \}\)/);
    expect(zip).toMatch(/export const ZipExport = \(\{ palette, t, lang,/);
    const main = quelle('../main.jsx');
    expect(main).toMatch(/React\.createElement\(ZipExport, \{ palette, t, lang,/);
  });

  it('listBackups und restoreBackup haben jetzt einen Aufrufer ausserhalb der Tests', () => {
    const src = quelle('../components/AutoSicherungen.jsx');
    expect(src).toMatch(/import \{ listBackups, restoreBackup \} from '\.\.\/utils\/autoBackup\.js'/);
  });
});

describe('listBackups', () => {
  it('meldet einen Lesefehler als null, damit die Seite ihn von «noch keine» unterscheidet', async () => {
    // In Node gibt es kein IndexedDB: das Öffnen scheitert — genau der Fehlerfall.
    const vorher = console.error;
    console.error = () => {};
    try {
      expect(await listBackups()).toBeNull();
    } finally {
      console.error = vorher;
    }
  });
});

describe('Texte', () => {
  const KEYS = ['titel', 'erklaerung', 'laedt', 'leer', 'fehlerLesen', 'zurueckholen', 'rueckfrage', 'ja', 'erfolg', 'fehlerZurueck'];
  for (const [name, sprache] of Object.entries({ de, en, fr, it: it_, rm })) {
    it(`${name}: alle Schlüssel vorhanden`, () => {
      for (const k of KEYS) expect(sprache.autoSicherung?.[k], `${name}.autoSicherung.${k}`).toBeTruthy();
    });
  }

  it('die Erklärung sagt die Wahrheit über autoBackup.js: 12 Stunden, fünf Kopien', () => {
    const src = quelle('../utils/autoBackup.js');
    expect(src).toMatch(/const MAX_BACKUPS = 5;/);
    expect(src).toMatch(/const MIN_BACKUP_INTERVAL_MS = 12 \* 60 \* 60 \* 1000;/);
    expect(de.autoSicherung.erklaerung.sie).toContain('12 Stunden');
    expect(de.autoSicherung.erklaerung.sie).toContain('fünf neuesten');
  });
});
