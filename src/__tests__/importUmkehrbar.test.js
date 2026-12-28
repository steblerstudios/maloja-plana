// Import einer Sicherungsdatei ist umkehrbar (28.12.2026). Der Weg selbst ist in
// utils/__tests__/autoBackupUmkehrbar.test.js geprüft; hier die Seite und ihre Texte.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import rm from '../i18n/rm.js';

const zip = readFileSync(new URL('../ZipExport.jsx', import.meta.url), 'utf8');
const weg = zip.slice(zip.indexOf('const wiederherstellen'), zip.indexOf('const cancelImport'));

describe('Import einer Sicherungsdatei: die Seite', () => {
  it('geht nur über den umkehrbaren Weg, nie direkt über backupCrypto.restoreBackup', () => {
    expect(weg).toContain('importiereSicherung(wartendeSicherung)');
    expect(zip).not.toMatch(/\brestoreBackup\b/);
  });

  it('ein nicht gesicherter Stand hat einen eigenen Satz', () => {
    expect(weg).toMatch(/STAND_NICHT_GESICHERT\) \{\s*setBackupStatus\(\{ type: 'error', msg: t\('autoSicherung\.fehlerVorher'\)/);
  });

  it('nach dem Gelingen bleibt der Import bis zum Neuladen gesperrt, nach dem Scheitern nicht', () => {
    const erfolg = weg.slice(weg.indexOf('if (result.success)'), weg.indexOf('return;', weg.indexOf('if (result.success)')));
    expect(erfolg).toContain('window.location.reload()');
    expect(erfolg).not.toContain('setErsetzt(false)');
    expect(weg.slice(weg.indexOf('window.location.reload()'))).toContain('setErsetzt(false)');
    expect(zip.match(/disabled: ersetzt/g)).toHaveLength(3); // Dateiwahl, Ja, Abbrechen
  });
});

describe('Import einer Sicherungsdatei: die Texte', () => {
  for (const [name, sprache] of Object.entries({ de, en, fr, it: it_, rm })) {
    it(`${name}: Rückfrage und Hinweis nennen die Liste so, wie sie auf der Seite heisst`, () => {
      for (const k of ['confirmRestore', 'preRestoreNote']) {
        const w = sprache.backup[k];
        for (const f of typeof w === 'string' ? [w] : Object.values(w)) expect(f).toContain(sprache.autoSicherung.titel);
      }
    });
  }
});
