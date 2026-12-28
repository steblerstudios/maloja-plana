// Startbildschirm am Handy: Zeichen in der Kopfzeile statt Kärtchen im Bergbild (Stebler Studios 28.11.2026,
// Variante D). Das Kärtchen rutschte bei langem Titel (320 px, fr) auf die Kapitel-Stationen.
// Geprüft wird der Quelltext, wie bei den anderen Kopfzeilen-Wächtern (main.jsx ist zu gross zum Rendern).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import Icons from '../IconKern.jsx';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import rm from '../i18n/rm.js';
import en from '../i18n/en.js';

const main = readFileSync(fileURLToPath(new URL('../main.jsx', import.meta.url)), 'utf8');
const knopf = main.slice(main.indexOf("key: 'startbild'") - 200, main.indexOf("key: 'search'"));

describe('Startbildschirm-Zeichen in der Kopfzeile', () => {
  it('nur am Handy und nur solange es zu zeigen ist', () => {
    expect(knopf).toMatch(/isMobile && startbildZeichen && React\.createElement\('button'/);
  });
  it('am Handy kein Kärtchen im Bergbild, am Computer weiter', () => {
    expect(main).toMatch(/installKarte: !tourOpen && !isMobile && \(\(klein\) =>/);
  });
  it('führt zur Anleitung, merkt sich «angeschaut» und geht dann weg', () => {
    expect(knopf).toContain("handleNavigate('installApp')");
    expect(knopf).toContain("localStorage.setItem('or5_install_gesehen', '1')");
    expect(knopf).toContain('setStartbildZeichen(false)');
  });
  it('nicht, wenn Maloja schon als App läuft oder das Kärtchen weggeklickt wurde', () => {
    expect(main).toMatch(/display-mode: standalone/);
    expect(main).toMatch(/getItem\('or5_install_hinweis'\) !== 'weg'/);
  });
  it('Zeichen aus dem Register, Name für Vorleseprogramme in allen fünf Sprachen', () => {
    expect(typeof Icons.handy).toBe('function');
    expect(knopf).toContain("zeichen('handy', 18, 1.5)");
    expect(knopf).toContain("'aria-label': t('install.navSub')");
    for (const sprache of [de, fr, it_, rm, en]) expect(sprache.install.navSub).toBeTruthy();
  });
  it('unter 360 px Logo 150 und Abstand 6, damit Logo und drei Knöpfe auf eine Zeile passen', () => {
    // Stebler Studios 28.11.2026 «Logo etwas schmaler»: 8 + 150 + 8 + 3 × 44 + 2 × 6 + 8 = 318 ≤ 320.
    expect(main).toMatch(/const eng = vw < 360;/);
    expect(main).toMatch(/MarkenLogo, \{ palette, breite: eng \? 150 : 180 \}/);
    expect(main).toMatch(/padding: eng \? '16px 8px' : '16px 12px'/);
    expect(main).toMatch(/gap: eng \? '6px' : space\.sm/);
  });
  it('Tippfläche 44 × 44, Farbe gesetzt (Dunkelmodus)', () => {
    expect(knopf).toMatch(/minWidth: '44px', minHeight: '44px'/);
    expect(knopf).toMatch(/color: palette\.text/);
  });
});
