import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { UMZIEHEN } from '../../scripts/seiten/umziehen.mjs';
import { HINTERGRUND } from '../../scripts/seiten/hintergrund.mjs';
import { ERKLAERSEITE, ZUM_VERSTEHEN } from '../components/ErklaerseiteLink.jsx';
import { VALID_VIEWS } from '../utils/hashRouter.js';

// ─────────────────────────────────────────────────────────────
// Hintergrundseite /umziehen/ · Entscheide Stebler Studios 07./08.12.2026
// Konzept, Quellenprüfung und Entscheid-Tabelle: docs/entscheide/erklaerseite-umziehen-2026-12.md
//
// Drei Riegel:
//   1. Prüfdatum (Individualbesteuerung, Fassungen der Gesetze, ch.ch und Post).
//   2. Keine Beträge in Franken und keine Kantonszahlen: die stehen auf
//      /kantone-im-vergleich/ und im Kantonsatlas.
//   3. Was die Quellen- und die Fachprüfung korrigiert haben, bleibt korrigiert.
// ─────────────────────────────────────────────────────────────

const WURZEL = process.cwd();
const lies = (pfad) => fs.readFileSync(path.resolve(WURZEL, 'public', pfad, 'index.html'), 'utf8');
const sichtbar = (html) => html
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();
const html = lies('umziehen');
const text = sichtbar(html);

describe('/umziehen/', () => {
  it('steht in der Liste der Hintergrundseiten', () => {
    expect(HINTERGRUND).toContain(UMZIEHEN);
  });

  it('ist noch nicht über ihr Prüfdatum hinaus', () => {
    expect(UMZIEHEN.pruefenBis).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const heute = new Date().toISOString().slice(0, 10);
    expect(heute <= UMZIEHEN.pruefenBis, `Prüfdatum ${UMZIEHEN.pruefenBis} überschritten: Gesetze, ch.ch, Post und Individualbesteuerung nachlesen`).toBe(true);
  });

  it('nennt keine Beträge in Franken und keine Prozente', () => {
    for (const muster of [/\bCHF\b/i, /\bFr\.\s*\d/, /\d[\d'’.]*\s*Franken/i, /\d+\s*%/]) {
      expect(text, `Muster ${muster}`).not.toMatch(muster);
    }
  });

  it('trägt den Vorbehalt oben und unten', () => {
    expect(text.slice(0, 1500)).toContain('keine Rechtsberatung');
    expect(text).toContain('Orientierungshilfe auf Basis öffentlicher Informationen');
  });

  it('hat neun Teile mit den Ankern, auf die die App springt', () => {
    expect(UMZIEHEN.abschnitte).toHaveLength(9);
    expect(html).toContain('id="zusammenziehen"');
    expect(ERKLAERSEITE.zusammenziehen).toBe('/umziehen/#zusammenziehen');
  });

  it('behält die Korrekturen der Prüfung', () => {
    // RHG Art. 11 ist ein Auftrag an die Kantone, keine direkte Bundespflicht.
    expect(text).toContain('verlangt der Bund von den Kantonen');
    // AIG Art. 37 Abs. 2: auch mit B besteht ein Anspruch.
    expect(text).toContain('Mit B haben Sie Anspruch darauf, wenn Sie nicht arbeitslos sind');
    // KVG Art. 7 Abs. 5: die alte Kasse endet erst mit Bestätigung der neuen (Rechtsprüfung 08.12.2026).
    expect(text).toContain('ohne Unterbruch versichert');
    // OR Art. 143: Solidarität nur durch Erklärung, nicht «in der Regel» (Rechtsprüfung 08.12.2026).
    expect(text).not.toMatch(/haftet in der Regel für das Ganze/);
    // StHG Art. 4b (nicht Art. 68).
    expect(UMZIEHEN.quellen.find((q) => q.key === 'sthg').belegt).toContain('Art. 4b');
    expect(html).not.toMatch(/StHG Art\. 68/);
    // OR Art. 257e: Sparkonto oder Depot, nicht «Sperrkonto».
    expect(text).toContain('Sparkonto oder in einem Depot auf Ihren Namen');
    expect(text).not.toMatch(/Sperrkonto/);
    // TSV Art. 17d Abs. 3: zehn Tage.
    expect(text).toContain('innert zehn Tagen');
    // KVG Art. 61: Regionen in Abs. 2bis.
    expect(UMZIEHEN.quellen.find((q) => q.key === 'kvg').belegt).toContain('2bis');
    // Quellensteuer: eigene Regel (DBG Art. 107, StHG Art. 38).
    expect(text).toContain('Mit Quellensteuer gilt etwas anderes');
    // KVG Art. 7: kein erfundener Satz «Ein Umzug ist kein Wechselgrund».
    expect(text).not.toMatch(/kein (eigener )?Wechselgrund/);
    // BVG Art. 20a: nur wenn das Reglement es vorsieht.
    expect(text).toContain('Ob sie das tut, steht im Reglement');
    // Nicht belegt, darum nicht auf der Seite.
    expect(text).not.toMatch(/nur gemeinsam kündigen/);
    expect(text).not.toMatch(/AMICUS/);
  });

  it('nennt keine Kantonszahlen, sondern verlinkt Vergleich und Atlas', () => {
    for (const ziel of ['/kantone-im-vergleich/', '/kantonsatlas/#karte-steuer', '/kantonsatlas/#karte-praemie', '/kantonsatlas/#karte-miete', '/kantonsatlas/#karte-leer']) {
      expect(html, ziel).toContain(`href="${ziel}"`);
    }
  });

  it('alle Wege in die App führen auf Ansichten, die es gibt', () => {
    const wege = UMZIEHEN.abschnitte.flatMap((a) => a.wege || []).map((w) => w.href);
    const app = wege.filter((h) => h.startsWith('/app/'));
    expect(app.length).toBeGreaterThan(5);
    for (const h of app) expect(VALID_VIEWS, h).toContain(h.split('#/')[1]);
  });

  it('jede Quelle im Text steht in der Liste, und jede Quelle wird gebraucht', () => {
    const roh = UMZIEHEN.abschnitte.map((a) => `${a.kurz} ${a.html}`).join(' ');
    const genutzt = new Set([...roh.matchAll(/\[\[q:([a-zA-Z0-9]+)\]\]/g)].map((m) => m[1]));
    const keys = UMZIEHEN.quellen.map((q) => q.key);
    for (const k of genutzt) expect(keys, k).toContain(k);
    for (const k of keys) expect(genutzt.has(k), k).toBe(true);
  });

  it('die App führt aus Kapitel Wohnen, Umzug und Zusammenziehen hierher', () => {
    expect(ERKLAERSEITE.umzug).toBe('/umziehen/');
    expect(ZUM_VERSTEHEN.wohnen.seiten.map(([h]) => h)).toContain('/umziehen/');
  });

  it('Kantone im Vergleich führt mit einem Satz hierher', () => {
    expect(lies('kantone-im-vergleich')).toContain('<a href="/umziehen/">Umziehen</a>');
  });
});
