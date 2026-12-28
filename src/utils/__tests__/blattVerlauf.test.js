// Blatt und Zurück-Taste (30.11.2026): Zurück schliesst nur das Blatt; selbst schliessen
// nimmt den Verlaufseintrag wieder weg, ohne dass der Router einen Seitenwechsel sieht.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import fs from 'node:fs';
import { blattGeoeffnet, blattGeschlossen, blattWeg, popAbfangen, _zuruecksetzen } from '../blattVerlauf.js';

let eintraege;
beforeEach(() => {
  _zuruecksetzen();
  eintraege = [{ state: { y: 0 } }];
  const history = {
    get state() { return eintraege.at(-1).state; },
    pushState: (state) => { eintraege.push({ state }); },
    back: () => { eintraege.pop(); },
  };
  vi.stubGlobal('window', { history, location: { href: 'http://x/#/situationen' } });
});
afterEach(() => vi.unstubAllGlobals());

describe('blattVerlauf', () => {
  it('Öffnen legt einen Eintrag mit derselben Adresse an', () => {
    blattGeoeffnet(() => {});
    expect(eintraege).toHaveLength(2);
    expect(eintraege[1].state.blatt).toBe(true);
  });
  it('Zurück-Taste bei offenem Blatt: schliesst es, der Router wechselt nicht', () => {
    const zu = vi.fn();
    blattGeoeffnet(zu);
    expect(popAbfangen()).toBe(true);
    expect(zu).toHaveBeenCalledTimes(1);
    expect(popAbfangen()).toBe(false); // der nächste popstate ist wieder ein echter Wechsel
  });
  it('selbst geschlossen: Eintrag weg, das eigene Zurück wird geschluckt', () => {
    blattGeoeffnet(() => {});
    blattGeschlossen();
    expect(eintraege).toHaveLength(1);
    expect(popAbfangen()).toBe(true);
    expect(popAbfangen()).toBe(false);
  });
  it('verschwindet mit der Seite: kein Zurückspulen', () => {
    blattGeoeffnet(() => {});
    blattWeg();
    expect(eintraege).toHaveLength(2);
    expect(popAbfangen()).toBe(false);
  });
  it('Seitenwechsel bei offenem Blatt: der Blatt-Eintrag wird ersetzt, kein toter Zurück-Schritt', () => {
    const router = fs.readFileSync(new URL('../hashRouter.js', import.meta.url), 'utf8');
    expect(router).toMatch(/if \(st && st\.blatt\) window\.history\.replaceState\(/);
  });
  it('der Router fragt zuerst das Blatt', () => {
    const router = fs.readFileSync(new URL('../hashRouter.js', import.meta.url), 'utf8');
    expect(router).toMatch(/const handler = \(\) => \{[\s\S]{0,200}if \(popAbfangen\(\)\) return;/);
  });
});
