// Hover nur mit echtem Zeiger (30.11.2026): in CSS nur in `@media (hover: hover)`, in
// JavaScript nur über nurMitZeiger (utils/zeiger.js). Auf dem Handy blieb sonst nach einem
// Tipp eine Fläche gefärbt. Ausnahme: PLZAutocomplete setzt per Maus die aktive Zeile der
// Liste (Auswahl, kein Schmuck).
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { hatZeiger, nurMitZeiger } from '../utils/zeiger.js';

const SRC = path.resolve(__dirname, '..');
const dateien = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) return ['__tests__', '_archiv', 'vendor'].includes(e.name) ? [] : dateien(p);
  return /\.jsx?$/.test(e.name) ? [p] : [];
});

describe('Hover nur mit Zeiger', () => {
  it('jedes onMouseEnter läuft über nurMitZeiger', () => {
    const roh = [];
    for (const f of dateien(SRC)) {
      if (f.endsWith('PLZAutocomplete.jsx')) continue;
      for (const [i, z] of fs.readFileSync(f, 'utf8').split('\n').entries()) {
        if (/onMouse(Enter|Over):/.test(z) && !/nurMitZeiger\(/.test(z)) roh.push(path.relative(SRC, f) + ':' + (i + 1));
      }
    }
    expect(roh).toEqual([]);
  });
  it('jede :hover-Regel in tokens.css steht in @media (hover: hover)', () => {
    const css = fs.readFileSync(path.join(SRC, 'tokens.css'), 'utf8');
    // Blöcke `@media (hover: hover) { … }` herausnehmen (Klammern gezählt), dann darf kein :hover übrig sein.
    let rest = css, i;
    while ((i = rest.indexOf('@media (hover: hover)')) >= 0) {
      let j = rest.indexOf('{', i) + 1, tiefe = 1;
      while (tiefe > 0) { if (rest[j] === '{') tiefe++; else if (rest[j] === '}') tiefe--; j++; }
      rest = rest.slice(0, i) + rest.slice(j);
    }
    expect(rest.replace(/\/\*[\s\S]*?\*\//g, '')).not.toMatch(/:hover/);
  });
  it('hatZeiger fragt das Gerät; ohne Auskunft: kein Zeiger', () => {
    expect(hatZeiger({ matchMedia: () => ({ matches: true }) })).toBe(true);
    expect(hatZeiger({ matchMedia: () => ({ matches: false }) })).toBe(false);
    expect(hatZeiger({})).toBe(false);
    let lief = false;
    nurMitZeiger(() => { lief = true; })({});
    expect(lief).toBe(false); // in der Testumgebung gibt es kein window.matchMedia
  });
});
