// Wächter fürs Vorbereitungsblatt Hilflosenentschädigung (data/heVorbereitungsblatt.js).
// Regeln im Kopf der Datei; Grundlage docs/entscheide/he-vorbereitungsblatt-2026-12.md.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { heBlatt, heBlattHtml, formularLink, HE_FORMULAR, VERRICHTUNGEN } from '../heVorbereitungsblatt.js';
import de from '../../i18n/de.js';

const t = (key, p) => key + (p ? ' ' + JSON.stringify(p) : '');
const daten = {
  basis: { firstName: 'Alex', lastName: 'Muster', dateOfBirth: '1980-04-02', ahv: '756.0000.0000.02', maritalStatus: 'single', phone: '+41 61 000 00 00' },
  wohnen: { address: 'Weg 1', postalCode: '4000', city: 'Basel' },
  versicherungen: { kkInsurer: 'Beispielkasse' },
  notfall: { doctorsList: [{ name: 'Dr. med. Probe', specialty: 'hausarzt', phone: '+41 61 111 11 11' }] },
  finanzen: { bankName: 'Bank X', iban: 'CH00 0000 0000 0000 0000 0' },
};

describe('Vorbereitungsblatt HE — was aufs Blatt kommt', () => {
  it('drei amtliche Formulare: AHV 009.002, IV Erwachsene 001.004, Minderjährige 001.005', () => {
    expect(HE_FORMULAR).toEqual({ ahv: '009.002', iv: '001.004', kind: '001.005' });
    expect(formularLink('iv', 'fr')).toBe('https://www.ahv-iv.ch/p/001.004.f');
    expect(formularLink('ahv', 'it')).toBe('https://www.ahv-iv.ch/p/009.002.i');
    // en und rm: keine eigene Fassung → deutsch
    expect(formularLink('kind', 'en')).toBe('https://www.ahv-iv.ch/p/001.005.d');
    expect(formularLink('kind', 'rm')).toBe('https://www.ahv-iv.ch/p/001.005.d');
  });

  it('die sechs Verrichtungen in der Reihenfolge der Formulare', () => {
    expect(VERRICHTUNGEN).toEqual(['ankleiden', 'aufstehen', 'essen', 'koerperpflege', 'notdurft', 'fortbewegung']);
  });

  it('für mich: Person, Adresse, AHV-Nr. und Hausarzt aus dem Profil', () => {
    const b = heBlatt({ daten, rechner: { person: 'iv' }, fuer: 'ich', t });
    expect(b.angaben.name).toBe('Alex Muster');
    expect(b.angaben.geburt).toBe('02.04.1980');
    expect(b.angaben.ahv).toBe('756.0000.0000.02');
    expect(b.angaben.adresse).toBe('Weg 1, 4000 Basel');
    expect(b.aerzte).toHaveLength(1);
    expect(b.aerzte[0].name).toBe('Dr. med. Probe');
  });

  it('für eine andere Person: keine eigenen Angaben, keine eigenen Ärztinnen', () => {
    const b = heBlatt({ daten, rechner: { person: 'iv' }, fuer: 'andere', t });
    expect(Object.values(b.angaben).every((v) => v === '')).toBe(true);
    expect(b.aerzte).toEqual([]);
    expect(b.krankenkasse).toBe('');
    expect(b.eltern).toBeNull();
  });

  it('Kind: Kind bleibt leer, die eigenen Angaben stehen unter «Eltern» — auch wenn «für mich» gewählt war', () => {
    const b = heBlatt({ daten, rechner: { person: 'kind' }, fuer: 'ich', t });
    expect(b.formular).toBe('001.005');
    expect(b.angaben.name).toBe('');
    expect(b.eltern.name).toBe('Alex Muster');
    expect(b.aerzte).toEqual([]);
  });

  it('lebenspraktische Begleitung nur IV, Erwachsene, zu Hause (Formular 001.004 Abschnitt 5)', () => {
    expect(heBlatt({ daten, rechner: { person: 'iv', wohnen: 'zuhause' }, t }).begleitung.length).toBe(4);
    expect(heBlatt({ daten, rechner: { person: 'iv', wohnen: 'heim' }, t }).begleitung).toEqual([]);
    expect(heBlatt({ daten, rechner: { person: 'ahv' }, t }).begleitung).toEqual([]);
    expect(heBlatt({ daten, rechner: { person: 'kind' }, t }).begleitung).toEqual([]);
  });

  it('ohne Profil: leere Linien statt Fehler', () => {
    const b = heBlatt({ daten: undefined, rechner: {}, t });
    expect(b.angaben.name).toBe('');
    expect(b.person).toBe('iv');
    expect(() => heBlattHtml({ daten: undefined, rechner: {}, t })).not.toThrow();
  });
});

describe('Vorbereitungsblatt HE — Druck', () => {
  it('Betrag und Grad nur auf dem Begleitblatt, nicht auf der Beilage', () => {
    const html = heBlattHtml({ daten, rechner: { person: 'iv', grad: 'mittel', wohnen: 'zuhause' }, fuer: 'ich', t });
    const [beilage, begleit] = html.split('<div class="pv-blatt pv-begleitblatt">');
    expect(begleit).toBeDefined();
    expect(beilage).not.toContain('CHF');
    expect(beilage).not.toContain('heBlatt.begleit.schaetzung');
    expect(begleit).toContain('heBlatt.begleit.schaetzung');
    expect(begleit).toMatch(/CHF\u00a01’2[0-9]{2}/); // 2026: 1 260, 2027: 1 280 (gerechnet)
  });

  it('ohne Grad: nur die Spanne, kein Einzelbetrag', () => {
    const html = heBlattHtml({ daten, rechner: { person: 'ahv', grad: null }, fuer: 'ich', t });
    expect(html).toContain('heBlatt.begleit.spanne');
    expect(html).not.toContain('heBlatt.begleit.schaetzung');
  });

  it('Frist und Zuständigkeit je Träger (IV: IVG Art. 48 / IVV Art. 40, AHV: AHVG Art. 46 Abs. 2)', () => {
    const iv = heBlattHtml({ daten, rechner: { person: 'iv' }, t });
    const ahv = heBlattHtml({ daten, rechner: { person: 'ahv' }, t });
    expect(iv).toContain('heBlatt.frist.iv');
    expect(iv).toContain('heBlatt.wohin.iv');
    expect(ahv).toContain('heBlatt.frist.ahv');
    expect(ahv).toContain('heBlatt.wohin.ahv');
    expect(de.heBlatt.frist.iv).toContain('IVG Art. 48');
    expect(de.heBlatt.frist.ahv).toContain('AHVG Art. 46 Abs. 2');
    expect(de.heBlatt.wohin.iv).toContain('IVV Art. 40 Abs. 1');
  });

  it('keine Bankangaben auf dem Blatt', () => {
    const html = heBlattHtml({ daten, rechner: { person: 'iv' }, fuer: 'ich', t });
    expect(html).not.toContain('Bank X');
    expect(html).not.toContain('CH00');
  });

  it('Angaben werden escapt (Druckfenster erbt Herkunft und Speicher der App)', () => {
    const boes = { ...daten, basis: { ...daten.basis, firstName: '<img src=x onerror=alert(1)>' } };
    const html = heBlattHtml({ daten: boes, rechner: { person: 'iv' }, fuer: 'ich', t });
    expect(html).not.toContain('<img src=x');
    expect(html).toContain('&lt;img');
  });

  it('kein Inline-Skript ausser dem Druckknopf, den die App neu verdrahtet', () => {
    const html = heBlattHtml({ daten, rechner: { person: 'iv' }, t });
    expect(html).not.toMatch(/<script/i);
    expect((html.match(/onclick=/g) || []).length).toBe(1);
    expect(html).toContain('data-druck');
  });
});

describe('Vorbereitungsblatt HE — Kind, Datum, echte Texte', () => {
  it('Kind: beide Elternteile wie im Formular 001.005 Abschnitt 2, der zweite leer', () => {
    const html = heBlattHtml({ daten, rechner: { person: 'kind' }, fuer: 'ich', t });
    expect(html).toContain('heBlatt.abschnitt.kind');
    expect(html).toContain('heBlatt.abschnitt.eltern');
    expect(html).toContain('heBlatt.feld.zweiterElternteil');
    expect(html).toContain('Alex Muster');
  });

  it('Erstelldatum nach Ortszeit (kurz nach Mitternacht nicht der Vortag)', () => {
    const html = heBlattHtml({ daten, rechner: {}, t, heute: new Date(2027, 0, 1, 0, 30) });
    expect(html).toContain('01.01.2027');
    expect(html).not.toContain('31.12.2026');
  });

  it('Fristsatz nennt die Regel UND die Ausnahme (IVG Art. 48 Abs. 2, AHVG Art. 46 Abs. 2 Satz 2)', () => {
    expect(de.heBlatt.frist.iv).toMatch(/in der Regel/);
    expect(de.heBlatt.frist.iv).toMatch(/nicht kennen konnte/);
    expect(de.heBlatt.frist.ahv).toMatch(/nicht kennen konnte/);
    expect(de.heBlatt.wohin.ahv).toContain('ATSG Art. 29 Abs. 3');
  });

  it('mit echtem französischem Text: Link auf die französische Fassung, keine Schlüssel im Blatt', async () => {
    const fr = (await import('../../i18n/fr.js')).default;
    const lies = (key, p) => {
      const v = key.split('.').reduce((o, k) => (o == null ? o : o[k]), fr);
      const s = v && typeof v === 'object' ? v.sie : v;
      return String(s ?? key).replace(/\{(\w+)\}/g, (_, k) => (p && p[k] != null ? p[k] : ''));
    };
    const html = heBlattHtml({ daten, rechner: { person: 'iv', grad: 'leicht' }, fuer: 'ich', t: lies, lang: 'fr' });
    expect(html).toContain('https://www.ahv-iv.ch/p/001.004.f');
    expect(html).toContain('allocation pour impotent');
    expect(html).not.toMatch(/heBlatt\.|hilflos\./);
  });
});

describe('Vorbereitungsblatt HE — nur lesen', () => {
  it('das Modul schreibt nicht in den Speicher', () => {
    const src = readFileSync(new URL('../heVorbereitungsblatt.js', import.meta.url), 'utf8');
    expect(src).not.toMatch(/localStorage|indexedDB|setItem|onUpdateData|speichern\(/);
  });
});

describe('Vorbereitungsblatt HE — Schätzung wie im Rechner gekennzeichnet', () => {
  it('2027: gerechnete Werte tragen den Hinweis «gerechnet»', () => {
    const h27 = heBlattHtml({ daten, rechner: { person: 'iv', grad: 'mittel' }, t, heute: new Date(2027, 1, 1) });
    expect(h27).toContain('hilflos.gerechnetNote');
    expect(h27).toMatch(/CHF\u00a01’280.*2027/);
    const h26 = heBlattHtml({ daten, rechner: { person: 'iv', grad: 'mittel' }, t, heute: new Date(2026, 11, 21) });
    expect(h26).not.toContain('hilflos.gerechnetNote');
    expect(h26).toMatch(/CHF\u00a01’260.*2026/);
  });

  it('kein Betrag: der Grund aus dem Rechner steht da (AHV leicht im Heim, Kind im Heim)', () => {
    expect(heBlattHtml({ daten, rechner: { person: 'ahv', grad: 'leicht', wohnen: 'heim' }, t })).toContain('hilflos.ahvLeichtHeim');
    expect(heBlattHtml({ daten, rechner: { person: 'kind', wohnen: 'heim' }, t })).toContain('hilflos.kindHeim');
  });
});
