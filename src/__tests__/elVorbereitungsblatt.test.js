// Punkt A (21.12.2026): EL-Stelle je Kanton und Vorbereitungsblatt EL.
// Wächter für die Regeln aus src/utils/elVorbereitungsblatt.js und src/data/elStellen.js:
// 26 Kantone mit Prüfdatum und amtlicher Seite, Sonderfälle ZH/VD/VS, Lücken als Linie,
// kein Betrag einer EL, nichts geschrieben.
import { describe, it, expect, vi, afterEach } from 'vitest';
import { createT } from '../i18n/index.js';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import { DEMO_DATA } from '../config/demoData.js';
import { EL_STELLEN, EL_STELLEN_GEPRUEFT, elStelleFuer } from '../data/elStellen.js';
import { elVorbereitungsblatt, elBlattInhalt, elBelege } from '../utils/elVorbereitungsblatt.js';

const t = createT({ de }, 'de', 'sie');
const heute = new Date('2026-12-21T12:00:00');
const KANTONE = ['ZH', 'BE', 'LU', 'UR', 'SZ', 'OW', 'NW', 'GL', 'ZG', 'FR', 'SO', 'BS', 'BL', 'SH', 'AR', 'AI', 'SG', 'GR', 'AG', 'TG', 'TI', 'VD', 'VS', 'NE', 'GE', 'JU'];

describe('EL-Stellen je Kanton', () => {
  it('alle 26 Kantone, je mit Prüfdatum und https-Seite', () => {
    expect(Object.keys(EL_STELLEN).sort()).toEqual([...KANTONE].sort());
    for (const k of KANTONE) {
      expect(EL_STELLEN_GEPRUEFT[k], k).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(EL_STELLEN[k].seite, k).toMatch(/^https:\/\//);
      if (EL_STELLEN[k].formular) expect(EL_STELLEN[k].formular, k).toMatch(/^https:\/\//);
    }
  });

  it('kein Link auf finfo.zas.admin.ch (antwortet auch auf erfundene Formulare mit 200)', () => {
    const alle = JSON.stringify(EL_STELLEN);
    expect(alle).not.toMatch(/finfo\.zas\.admin\.ch/);
  });

  it('ZH: Stadt Zürich und Winterthur nach Ort, sonst die Wohnsitzgemeinde', () => {
    expect(elStelleFuer('ZH', 'Zürich').name).toMatch(/Stadt Zürich/);
    expect(elStelleFuer('ZH', 'zurich').name).toMatch(/Stadt Zürich/);
    expect(elStelleFuer('ZH', ' Winterthur ').name).toMatch(/Winterthur/);
    const uster = elStelleFuer('ZH', 'Uster');
    expect(uster.gemeinde).toBe(true);
    expect(uster.einreichen).toBe('gemeinde');
    expect(elStelleFuer('ZH', '').gemeinde).toBe(true);
  });

  it('Einreichungsort je Kanton (Fachprüfung 21.12.2026, Wortlaut in docs/sources)', () => {
    for (const k of ['AG', 'AR', 'BE', 'BL', 'GR', 'JU', 'LU', 'SO', 'TG', 'TI', 'VS', 'ZG']) expect(elStelleFuer(k).einreichen, k).toBe('zweigstelle');
    expect(elStelleFuer('VD').einreichen).toBe('agence');
    expect(elStelleFuer('NE').einreichen).toBe('agenceRegionale');
    for (const k of ['BS', 'GE', 'FR', 'OW', 'SG', 'SH', 'UR']) expect(elStelleFuer(k).einreichen, k).toBe(null);
    expect(elStelleFuer('ZH', 'Zürich').einreichen).toBe(null);
    expect(elStelleFuer('SZ').einreichen).toBe('beides');
    for (const k of ['AI', 'GL', 'NW']) expect(elStelleFuer(k).einreichen, k).toBe('regel');
    expect(elStelleFuer('XX')).toBe(null);
  });
});

describe('Vorbereitungsblatt EL', () => {
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('Einreichungsort steht auf dem Blatt: VD, VS, Regel, ZH-Gemeinde', () => {
    expect(elVorbereitungsblatt({ basis: { canton: 'VD' } }, t, { lang: 'de', heute })).toContain(t('elBlatt.einreichen.agence'));
    expect(elVorbereitungsblatt({ basis: { canton: 'VS' } }, t, { lang: 'de', heute })).toContain(t('elBlatt.einreichen.zweigstelle'));
    expect(elVorbereitungsblatt({ basis: { canton: 'GL' } }, t, { lang: 'de', heute })).toContain(t('elBlatt.einreichen.regel'));
    expect(elVorbereitungsblatt({ basis: { canton: 'SZ' } }, t, { lang: 'de', heute })).toContain(t('elBlatt.einreichen.beides'));
    expect(elVorbereitungsblatt({ basis: { canton: 'NE' } }, t, { lang: 'de', heute })).toContain(t('elBlatt.einreichen.agenceRegionale'));
    const uster = elVorbereitungsblatt({ basis: { canton: 'ZH' }, wohnen: { city: 'Uster' } }, t, { lang: 'de', heute });
    expect(uster).toContain(t('elBlatt.stelleGemeinde'));
    expect(uster).toContain('https://www.zh.ch/de/soziales/ergaenzungsleistungen-ahv-iv.html');
    const bs = elVorbereitungsblatt({ basis: { canton: 'BS' } }, t, { lang: 'de', heute });
    expect(bs).not.toMatch(/AHV-Zweigstelle/);
    expect(bs).toContain(t('elBlatt.einreichen.direkt'));
  });

  it('«nicht einreichen» steht oben, «ein allfälliger Anspruch», TI-Formular italienisch', () => {
    const html = elVorbereitungsblatt({ basis: { canton: 'TI' } }, t, { lang: 'de', heute });
    expect(html.indexOf(t('elBlatt.nichtEinreichen'))).toBeLessThan(html.indexOf(t('elBlatt.abschnitt.stelle')));
    expect(t('elBlatt.anspruchAb')).toMatch(/^Ein allfälliger Anspruch/);
    expect(html).toContain('Das verlinkte Formular ist auf Italienisch.');
  });

  it('Konkubinat ist kein Zivilstand: Linie; Rappen bleiben; unbekannte Auswahl wird Linie', () => {
    const inhalt = elBlattInhalt({ basis: { maritalStatus: 'cohabiting' }, finanzen: { ahvRente: '1234.5', ivBezug: 'gibtsnicht' } }, t);
    const person = inhalt.abschnitte.find((a) => a.key === 'person');
    expect(person.zeilen.find((z) => z.label === 'Zivilstand').wert).toBe('');
    const renten = inhalt.abschnitte.find((a) => a.key === 'renten');
    expect(renten.zeilen[0].wert).toBe('CHF\u00a01’234.50');
    expect(renten.zeilen[3].wert).toBe('');
  });

  it('Beispiel Maria: Stelle der Stadt Zürich, Werte wie erfasst', () => {
    const html = elVorbereitungsblatt(DEMO_DATA, t, { lang: 'de', heute });
    expect(html).toContain('Amt für Zusatzleistungen zur AHV/IV der Stadt Zürich');
    expect(html).toContain('Maria Muster');
    expect(html).toContain('756.1234.5678.97');
    expect(html).toContain('15.03.1992');
    expect(html).toContain('Erstellt am 21.12.2026');
    expect(html).toContain(t('elBlatt.anspruchAb'));
    expect(html).toContain('<html lang="de">');
  });

  it('keine EL-Rechnung: kein Lebensbedarf, keine Summe, kein Anspruch', () => {
    const html = elVorbereitungsblatt(DEMO_DATA, t, { lang: 'de', heute });
    expect(html).not.toMatch(/Lebensbedarf|Total|Summe|voraussichtlich|Anspruch von/);
    // Maria: Sparkonto 18'500 und 3a erscheinen je einzeln, nicht zusammengezählt.
    const inhalt = elBlattInhalt(DEMO_DATA, t);
    const vermoegen = inhalt.abschnitte.find((a) => a.key === 'vermoegen');
    expect(vermoegen.zeilen.length).toBe(6);
  });

  it('Fehlendes bleibt eine leere Linie, nie 0', () => {
    const leer = { basis: { canton: 'BE' }, wohnen: { rentAmount: '0' }, finanzen: { ahvRente: '' } };
    const html = elVorbereitungsblatt(leer, t, { lang: 'de', heute });
    expect(html).toContain('el-linie');
    expect(html).not.toMatch(/CHF[ \u00a0]0\b/);
    expect(html).toContain(t('elBlatt.ohneName'));
    expect(html).toContain(EL_STELLEN.BE.formular);
  });

  it('ohne Kanton: Hinweis aufs Verzeichnis statt einer geratenen Stelle', () => {
    const html = elVorbereitungsblatt({ basis: {} }, t, { lang: 'de', heute });
    expect(html).toContain(t('elBlatt.stelleOhneKanton'));
  });

  it('ohne direktes Formular: Seite der Stelle und «nachfragen»', () => {
    const html = elVorbereitungsblatt({ basis: { canton: 'AG' } }, t, { lang: 'de', heute });
    expect(html).toContain(EL_STELLEN.AG.seite);
    expect(html).toContain(t('elBlatt.formularNachfragen'));
  });

  it('Sprache des Formulars wird genannt, wenn sie von der Ansicht abweicht', () => {
    const html = elVorbereitungsblatt({ basis: { canton: 'GE' } }, t, { lang: 'de', heute });
    expect(html).toContain('Das verlinkte Formular ist auf Französisch.');
    const tFr = createT({ de, fr }, 'fr', 'sie');
    const htmlFr = elVorbereitungsblatt({ basis: { canton: 'GE' } }, tFr, { lang: 'fr', heute });
    expect(htmlFr).not.toContain(tFr('elBlatt.formularSprache', { sprache: tFr('elBlatt.sprache.fr') }));
  });

  it('Belege je Lage: Miete oder Eigentum, Lohn nur mit Lohn, Bewilligung nur ohne CH-Pass', () => {
    expect(elBelege({ basis: { nationality: 'swiss' }, wohnen: {}, finanzen: {} })).toEqual(['renten', 'konten', 'vorsorge', 'krankenkasse', 'miete', 'steuern']);
    const b = elBelege({ basis: { nationality: 'italian' }, wohnen: { propertyValue: '400000' }, finanzen: { monthlyIncome: '2000' } });
    expect(b).toContain('lohn');
    expect(b).toContain('eigentum');
    expect(b).not.toContain('miete');
    expect(b).toContain('bewilligung');
  });

  it('Eingaben werden maskiert', () => {
    const html = elVorbereitungsblatt({ basis: { canton: 'BE', firstName: '<img src=x onerror=alert(1)>' } }, t, { lang: 'de', heute });
    expect(html).not.toContain('<img src=x');
    expect(html).toContain('&lt;img');
  });

  it('schreibt nichts: kein Speicher, kein Netz (auch im Beispiel-Modus)', () => {
    const setItem = vi.fn();
    const fetchSpy = vi.fn();
    vi.stubGlobal('localStorage', { getItem: () => null, setItem, removeItem: setItem });
    vi.stubGlobal('indexedDB', { open: setItem });
    vi.stubGlobal('fetch', fetchSpy);
    elVorbereitungsblatt(DEMO_DATA, t, { lang: 'de', heute });
    expect(setItem).not.toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
