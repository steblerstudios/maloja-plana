// Feedback aus der Tiefenanalyse (21.12.2026): lftp lief mit «sftp:auto-confirm yes» und nahm den
// Host-Schlüssel des Servers ungeprüft an. Ausserdem widersprach X-Frame-Options
// «SAMEORIGIN» der CSP «frame-ancestors 'none'». Dieser Wächter hält beides fest.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const lies = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8');

describe('Deploy · Host-Schlüssel wird geprüft', () => {
  for (const datei of ['deploy.sh', 'scripts/aufraeumen-trockenlauf.sh']) {
    it(`${datei}: kein ungeprüftes Annehmen des Host-Schlüssels`, () => {
      const s = lies(datei);
      expect(s).not.toMatch(/sftp:auto-confirm yes/);
      expect(s).toMatch(/ssh-keygen -F "\$\{SFTP_HOST\}"/);
    });
  }
});

describe('Header · Clickjacking-Schutz widerspruchsfrei', () => {
  it('X-Frame-Options passt zu frame-ancestors \'none\'', () => {
    const ht = lies('public/.htaccess');
    expect(ht).toMatch(/frame-ancestors 'none'/);
    expect(ht).toMatch(/X-Frame-Options "DENY"/);
  });
});
