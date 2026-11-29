// Datenstand-Register (src/data/datenstand.js) — auf der FESTEN Test-Uhr.
// Hier wird nur geprüft, dass das Register vollständig und lesbar ist und die Regel richtig rechnet.
// Ob heute etwas abgelaufen ist, sagt scripts/datenstand-pruefen.mjs mit echter Uhr (Vortor) —
// ein Test, der am 1.1. rot wird, würde jeden Commit blockieren (festeUhr.setup.js).
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DATENSAETZE, datenstandBericht, ausTabelle, ausJahren, ausStempel, pruefenBis, status, BALD_TAGE,
} from '../datenstand.js';
import { IPV_MODULE } from '../../config/cantonalData.js';

const SRC = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const WURZEL = resolve(SRC, '..');

describe('Datenstand-Register — vollständig', () => {
  it('jede Jahres-Konstante in src/data und src/config ist im Register genannt', () => {
    const genannt = new Set(DATENSAETZE.flatMap((d) => d.namen));
    const muster = /export const ([A-Z0-9_]+(?:_DATA_VERSION|_JE_JAHR|_JE_STEUERJAHR|_STEUERJAHR|_JAHRE|_STAND))\b/g;
    const fehlt = [];
    for (const ordner of ['data', 'config']) {
      for (const datei of readdirSync(join(SRC, ordner)).filter((f) => f.endsWith('.js'))) {
        const text = readFileSync(join(SRC, ordner, datei), 'utf8');
        for (const [, name] of text.matchAll(muster)) {
          if (!genannt.has(name)) fehlt.push(`${ordner}/${datei}: ${name}`);
        }
      }
    }
    expect(fehlt, 'neuen Datensatz in src/data/datenstand.js eintragen').toEqual([]);
  });

  it('alle 26 Kantone der Prämienverbilligung sind drin', () => {
    const ids = new Set(DATENSAETZE.map((d) => d.id));
    for (const kt of Object.keys(IPV_MODULE)) expect(ids.has('ipv-' + kt.toLowerCase())).toBe(true);
    expect(Object.keys(IPV_MODULE)).toHaveLength(26);
  });

  it('ids sind eindeutig, jede genannte Datei existiert', () => {
    const ids = DATENSAETZE.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const d of DATENSAETZE) expect(existsSync(join(WURZEL, d.datei)), d.datei).toBe(true);
  });

  it('jeder Datensatz lässt sich lesen und hat ein plausibles Jahr — keiner kommt als «fehler»', async () => {
    const zeilen = await datenstandBericht(new Date('2026-10-22T10:00:00Z'));
    const fehler = zeilen.filter((z) => z.status === 'fehler').map((z) => `${z.id}: ${z.fehler}`);
    expect(fehler).toEqual([]);
    for (const z of zeilen) {
      if (z.turnus === 'jahr') {
        expect(z.abgedecktBis, z.id).toBeGreaterThanOrEqual(2020);
        expect(z.abgedecktBis, z.id).toBeLessThanOrEqual(2035);
      } else {
        expect(z.stand, z.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it('das Register liest die Konstanten, statt Jahre zu führen (ein Ding, ein Ort)', () => {
    const text = readFileSync(join(SRC, 'data/datenstand.js'), 'utf8');
    // Keine Jahreszahl als Wert im Register selbst (nur in Kommentaren und im Stempel-Muster).
    const code = text.split('\n').filter((z) => !z.trim().startsWith('//')).join('\n');
    expect(code).not.toMatch(/abgedecktBis:\s*20\d{2}/);
  });

  it('das Register liegt nicht im App-Code (Startbündel): nichts in src/ importiert es', () => {
    const treffer = [];
    const gehe = (ordner) => {
      for (const e of readdirSync(ordner, { withFileTypes: true })) {
        const p = join(ordner, e.name);
        if (e.isDirectory()) { if (e.name !== '__tests__') gehe(p); continue; }
        if (!/\.(js|jsx|ts)$/.test(e.name) || p.endsWith('datenstand.js')) continue;
        if (/from ['"][./]+(data\/)?datenstand\.js['"]/.test(readFileSync(p, 'utf8'))) treffer.push(p);
      }
    };
    gehe(SRC);
    expect(treffer).toEqual([]);
  });
});

describe('Datenstand-Register — Lesen', () => {
  it('ausTabelle: letztes Jahr und dessen Quelle (quelle oder source)', () => {
    expect(ausTabelle({ 2026: { quelle: 'alt' }, 2027: { quelle: 'neu' } })).toEqual({ abgedecktBis: 2027, quelle: 'neu' });
    expect(ausTabelle({ 2026: { source: 'BAG' } })).toEqual({ abgedecktBis: 2026, quelle: 'BAG' });
    expect(ausTabelle({ 2026: {} }).quelle).toBeNull();
    expect(() => ausTabelle({})).toThrow();
  });

  it('ausJahren und ausStempel', () => {
    expect(ausJahren([2025, 2026]).abgedecktBis).toBe(2026);
    expect(ausStempel('2026').abgedecktBis).toBe(2026);
    expect(ausStempel('2026-06').abgedecktBis).toBe(2026);
    expect(ausStempel('2026-10-19').abgedecktBis).toBe(2026);
    expect(ausStempel('07.2026').abgedecktBis).toBe(2026);
    expect(ausStempel('2026 (Orientierung)').abgedecktBis).toBe(2026);
    expect(() => ausStempel('ohne Jahr')).toThrow();
  });
});

describe('Datenstand-Register — Regel', () => {
  it('Jahr X ist bis 31.12.X zu prüfen; SL-Preise 4 Monate ab Stand', () => {
    expect(pruefenBis({ abgedecktBis: 2026 })).toBe('2026-12-31');
    expect(pruefenBis({ stand: '2026-10-06' }, 'monate:4')).toBe('2027-02-06');
  });

  it('status: aktuell · bald (≤ 45 Tage) · abgelaufen', () => {
    expect(BALD_TAGE).toBe(45);
    expect(status('2026-12-31', new Date('2026-10-22T10:00:00'))).toMatchObject({ status: 'aktuell', tage: 70 });
    expect(status('2026-12-31', new Date('2026-11-16T10:00:00'))).toMatchObject({ status: 'bald', tage: 45 });
    expect(status('2026-12-31', new Date('2026-12-31T23:00:00'))).toMatchObject({ status: 'bald', tage: 0 });
    expect(status('2026-12-31', new Date('2027-01-01T08:00:00'))).toMatchObject({ status: 'abgelaufen', tage: -1 });
  });

  it('ein unlesbarer Datensatz wird «fehler», nie «aktuell»', async () => {
    const kaputt = [{ id: 'x', name: 'X', datei: 'x', namen: [], turnus: 'jahr', lesen: async () => { throw new Error('weg'); } }];
    const [z] = await datenstandBericht(new Date('2026-10-22T10:00:00'), kaputt);
    expect(z).toMatchObject({ status: 'fehler', fehler: 'weg' });
  });

  it('am 1.1.2027 ist ein Datensatz, der nur 2026 abdeckt, abgelaufen; einer mit 2027 nicht', async () => {
    const zwei = [
      { id: 'a', name: 'A', datei: 'a', namen: [], turnus: 'jahr', lesen: async () => ausTabelle({ 2026: {} }) },
      { id: 'b', name: 'B', datei: 'b', namen: [], turnus: 'jahr', lesen: async () => ausTabelle({ 2026: {}, 2027: {} }) },
    ];
    const [a, b] = await datenstandBericht(new Date('2027-01-01T08:00:00'), zwei);
    expect(a.status).toBe('abgelaufen');
    expect(b.status).toBe('aktuell');
  });
});
