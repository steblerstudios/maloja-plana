import { useState, useEffect } from 'react';
import { gemeindeLage } from '../utils/gemeinde.js';

// Die Gemeinde zur Postleitzahl bei Wohnen, für die Tür im Gemeindehaus (Behörden) und den Faden unter der Adresse
// (Wohnen). Das Verzeichnis (167 kB) kommt nachgeladen wie beim Umzug; bis es da ist { state: 'laden' }, bei einem
// Ladefehler bleibt es dabei (dann steht kein Name, nie ein falscher).
// Ergebnis: { state: 'keinePlz' | 'laden' | 'ohne' | 'mehrdeutig' | 'eindeutig', gemeinde?, kanton? }.
export const useGemeinde = (postalCode) => {
  const [plz, setPlz] = useState(null);
  useEffect(() => {
    let lebt = true;
    import('../data/plzGemeinde.js').then((m) => { if (lebt) setPlz(m); }).catch(() => {});
    return () => { lebt = false; };
  }, []);
  const wert = String(postalCode || '').trim();
  if (!wert) return { state: 'keinePlz' };
  return plz ? gemeindeLage(plz.lookupPLZ(wert)) : { state: 'laden' };
};
