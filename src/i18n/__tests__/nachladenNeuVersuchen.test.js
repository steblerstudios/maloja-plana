// Nachladen, das sich wiederholen lässt (30.11.2026): ein gescheiterter Ladeversuch wird mit
// `nachladen` markiert, und nachladenNeuVersuchen() gibt ihm einen frischen Versuch.
// Ohne das merkt sich React.lazy den Fehler für immer, und «Noch einmal versuchen» hilft nie.
// Ohne DOM geprüft: die Hülle liefert ein Element vom Typ React.lazy; dessen Laden wird wie
// in React selbst über `_init(_payload)` angestossen (wirft erst das Warten, dann Fehler/Modul).
import { describe, it, expect } from 'vitest';
import React from 'react';
import { lazyMitTexten, nachladenNeuVersuchen } from '../index.js';

async function lade(Huelle) {
  const typ = Huelle({}).type;
  for (let i = 0; i < 5; i++) {
    try { return { modul: typ._init(typ._payload) }; } catch (e) {
      if (e && typeof e.then === 'function') { await e.then(() => {}, () => {}); continue; }
      return { fehler: e };
    }
  }
  return {};
}

describe('lazyMitTexten', () => {
  it('Fehler tragen `nachladen`; ohne neuen Versuch bleibt es beim Fehler', async () => {
    let mal = 0;
    const Teil = lazyMitTexten(() => { mal += 1; return Promise.reject(new Error('Netz weg')); });
    const a = await lade(Teil);
    expect(a.fehler.nachladen).toBe(true);
    const b = await lade(Teil);
    expect(b.fehler.nachladen).toBe(true);
    expect(mal).toBe(1);
  });
  it('nach nachladenNeuVersuchen() lädt es wirklich neu', async () => {
    let mal = 0;
    const Inhalt = () => React.createElement('p', null, 'da');
    const Teil = lazyMitTexten(() => { mal += 1; return mal === 1 ? Promise.reject(new Error('Netz weg')) : Promise.resolve({ default: Inhalt }); });
    expect((await lade(Teil)).fehler.nachladen).toBe(true);
    nachladenNeuVersuchen();
    expect((await lade(Teil)).modul).toBe(Inhalt);
    expect(mal).toBe(2);
  });
});
