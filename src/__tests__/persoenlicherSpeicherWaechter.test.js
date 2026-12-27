// Tresor 2b-UI, Abschnitt 1 · Wächter: die fünf persönlichen Stores gehen nur über die
// Speicher-Schicht (utils/persoenlicherSpeicher.js). Bei aktivem Tresor sind diese Schlüssel
// in localStorage leer; jede Stelle, die daran vorbei liest, liefe still mit leeren Daten
// weiter und legte beim nächsten Speichern Klartext neu an (Plan, «Was fehlt» 1).
//
// Erlaubt direkt: die Schicht selbst und utils/secureStore.js (packt beim Ein- und
// Ausschalten um). Alles andere in src/ (ohne Tests) wird statisch geprüft:
//   1. kein getItem/setItem/removeItem (und kein .get/.set/.remove eines Hilfsmoduls) mit
//      einem der fünf Schlüssel oder einer Konstante, die einen davon hält;
//   2. wer einen der Schlüssel nennt, ruft Speicher-Methoden nicht mit einem berechneten
//      Schlüssel auf (Schleifen über die Liste) — ausser den unten begründeten Dateien;
//   3. auf das `storage`-Ereignis hört nur die Schicht, dazu das Lösch-Signal in main.jsx.
// Ganze Zeilen-Kommentare zählen nicht; ein Treffer in einem Kommentar am Zeilenende wäre
// ein Fehlalarm in die sichere Richtung.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { PERSOENLICHE_SCHLUESSEL } from '../utils/persoenlicherSpeicher.js';

const SRC = path.resolve(__dirname, '..');
const ERLAUBT_DIREKT = new Set(['utils/persoenlicherSpeicher.js', 'utils/secureStore.js']);

// Dateien, die einen der Schlüssel nennen UND Speicher-Methoden mit berechnetem Schlüssel
// aufrufen — geprüft am 21.12.2026, je mit Grund:
const ERLAUBT_BERECHNET = {
  // applyBackup: Thema und Sprache (or5_theme, or5_lang) direkt, die fünf Stores über
  // liesWert/schreibWert/entferneWert → Schicht. Dazu `lies` für die Meta-Angaben.
  'utils/backupCrypto.js': 'Thema/Sprache direkt, persönliche Stores über die Schicht',
  // Liest die Stores über die Schicht; berechnet sind nur die eigenen *_prerestore-Kopien
  // und or5_prerestore_date (Tresor-Abschnitt 2 nimmt sie in purgePlaintext auf).
  'utils/prerestore.js': 'nur *_prerestore-Kopien direkt',
};

const dateien = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) return e.name === '__tests__' ? [] : dateien(p);
  return /\.(js|jsx|mjs)$/.test(e.name) && !/\.test\./.test(e.name) ? [p] : [];
});

const ohneZeilenKommentare = (q) => q.split('\n')
  .map((z) => (/^\s*(\/\/|\/\*|\*)/.test(z) ? '' : z))
  .join('\n');

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const LITERAL = `['"\`](?:${PERSOENLICHE_SCHLUESSEL.map(esc).join('|')})['"\`]`;

// Gibt die Verstösse einer Quelle zurück (rein, damit der Wächter sich selbst prüfen lässt).
function verstoesse(rel, roh) {
  if (ERLAUBT_DIREKT.has(rel)) return [];
  const q = ohneZeilenKommentare(roh);
  const funde = [];

  // Konstanten, die genau einen der Schlüssel halten (const STORAGE_KEY = 'or5_…').
  const namen = [...q.matchAll(new RegExp(`\\b(?:const|let|var)\\s+([A-Za-z_$][\\w$]*)\\s*=\\s*${LITERAL}`, 'g'))]
    .map((m) => m[1]);
  const ziel = namen.length ? `(?:${LITERAL}|\\b(?:${namen.map(esc).join('|')})\\b)` : LITERAL;

  // 1. Direkter Zugriff mit einem der Schlüssel.
  const direkt = new RegExp(`\\.(?:getItem|setItem|removeItem|get|set|remove)\\(\\s*${ziel}`, 'g');
  for (const m of q.matchAll(direkt)) funde.push(`${rel}: direkter Zugriff «${m[0]}»`);

  // 2. Berechneter Schlüssel in einer Datei, die die Stores kennt.
  const kenntStores = new RegExp(LITERAL).test(q) || namen.length > 0
    || /\b(?:PERSOENLICHE_SCHLUESSEL|TRESOR_STORES|FREMD_RELEVANT)\b/.test(q);
  if (kenntStores && !(rel in ERLAUBT_BERECHNET)) {
    // Konstanten mit einem ANDEREN festen Schlüssel (const PREF_KEY = 'or5_notif_prefs') sind
    // nicht berechnet und darum unbedenklich.
    const fremdeKonstanten = new Set([...q.matchAll(/\b(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(['"`])([^'"`]*)\2\s*;/g)]
      .filter((m) => !PERSOENLICHE_SCHLUESSEL.includes(m[3]))
      .map((m) => m[1]));
    for (const m of q.matchAll(/\.(?:getItem|setItem|removeItem)\(\s*(?![\s'"`)])([A-Za-z_$][\w$]*)?/g)) {
      const naechstes = /^\s*[,)]/.test(q.slice(m.index + m[0].length));
      if (m[1] && fremdeKonstanten.has(m[1]) && naechstes) continue;
      funde.push(`${rel}: Speicher-Methode mit berechnetem Schlüssel «${m[0]}»`);
    }
  }

  // 3. Das `storage`-Ereignis.
  const hoerer = [...q.matchAll(/addEventListener\(\s*['"`]storage['"`]/g)].length;
  if (hoerer && rel !== 'main.jsx') funde.push(`${rel}: hört selbst auf das storage-Ereignis`);
  return funde;
}

describe('Wächter · persönliche Stores nur über die Speicher-Schicht', () => {
  it('kein Code in src/ greift an der Schicht vorbei auf die fünf Schlüssel zu', () => {
    const alle = dateien(SRC).flatMap((p) => {
      const rel = path.relative(SRC, p).split(path.sep).join('/');
      return verstoesse(rel, fs.readFileSync(p, 'utf8'));
    });
    expect(alle).toEqual([]);
  });

  it('main.jsx hört auf das storage-Ereignis nur fürs Lösch-Signal', () => {
    const main = ohneZeilenKommentare(fs.readFileSync(path.join(SRC, 'main.jsx'), 'utf8'));
    const stellen = [...main.matchAll(/addEventListener\(\s*['"`]storage['"`]\s*,\s*\(e\)\s*=>\s*\{\s*([^\n]*)/g)];
    expect(stellen).toHaveLength(1);
    expect(stellen[0][1]).toMatch(/^if \(e\.key !== 'or5_loeschsignal' \|\| !e\.newValue\) return;/);
  });

  it('die begründeten Ausnahmen gibt es noch, und sie lesen über die Schicht', () => {
    for (const rel of Object.keys(ERLAUBT_BERECHNET)) {
      const q = fs.readFileSync(path.join(SRC, rel), 'utf8');
      expect(q, rel).toMatch(/from '\.\/persoenlicherSpeicher\.js';/);
      expect(q, rel).not.toMatch(new RegExp(`\\.(?:getItem|setItem|removeItem)\\(\\s*${LITERAL}`));
    }
  });
});

// Der Wächter muss anschlagen, sonst beweist sein Schweigen nichts.
describe('Wächter · schlägt an (Selbstprüfung)', () => {
  const fall = (code, rel = 'utils/x.js') => verstoesse(rel, code);

  it('erkennt direkten Zugriff mit Literal, Konstante und Hilfsmodul', () => {
    expect(fall("const a = localStorage.getItem('or5_data');")).toHaveLength(1);
    expect(fall('localStorage.setItem("or5_docs", x);')).toHaveLength(1);
    expect(fall('localStorage.removeItem(`or5_contacts`);')).toHaveLength(1);
    expect(fall("const K = 'or5_reminders';\nconst r = localStorage.getItem(K);").length).toBeGreaterThan(0);
    expect(fall("storage.set('or5_merkliste', []);")).toHaveLength(1);
    expect(fall("sessionStorage.setItem('or5_data', s);")).toHaveLength(1);
  });

  it('erkennt Schleifen über die Liste', () => {
    expect(fall("for (const k of ['or5_data', 'or5_docs']) localStorage.getItem(k);")).toHaveLength(1);
    expect(fall('for (const k of TRESOR_STORES) out[k] = localStorage.getItem(k);')).toHaveLength(1);
  });

  it('erkennt eigene storage-Hörer', () => {
    expect(fall("window.addEventListener('storage', h);")).toHaveLength(1);
  });

  it('lässt den Weg über die Schicht und fremde Schlüssel durch', () => {
    expect(fall("import { lesen } from './persoenlicherSpeicher.js';\nconst a = lesen('or5_data');")).toEqual([]);
    expect(fall("localStorage.getItem('or5_theme'); localStorage.getItem(k);")).toEqual([]);
    expect(fall("// localStorage.getItem('or5_data') — nur ein Kommentar")).toEqual([]);
    expect(fall("localStorage.getItem('or5_data');", 'utils/secureStore.js')).toEqual([]);
  });
});
