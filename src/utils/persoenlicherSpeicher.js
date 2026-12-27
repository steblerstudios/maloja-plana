// ─── Persönlicher Speicher · die eine Tür zu den fünf Tresor-Schlüsseln ────────
// Tresor Phase 2b-UI, Abschnitt 1 (docs/design/tresor-2b-ui-plan.md, Entscheid E1 «A»).
//
// Alles, was die persönlichen Stores liest, schreibt oder auf Änderungen aus anderen
// Tabs hört, geht über dieses Modul — nie direkt an localStorage. Ein Wächter-Test
// (src/__tests__/persoenlicherSpeicherWaechter.test.js) hält das fest. Einzige Ausnahme:
// utils/secureStore.js, das die Stores beim Ein- und Ausschalten selbst umpackt.
//
// Heute (Abschnitt 1) reicht die Schicht 1:1 an localStorage durch: dieselben rohen
// Strings, dieselben Fehler (ein gesperrter Speicher wirft weiter, die Aufrufer fangen
// das wie bisher), dasselbe `storage`-Ereignis für den Abgleich zwischen Tabs.
// Kein Verhalten ändert sich.
//
// Bewusst klein und ohne Abhängigkeiten: das Modul liegt im Startbündel (65 kB).
// Kein Import aus secureStore.js — der zöge die Krypto ins Startbündel.

// Die fünf Schlüssel, die der Tresor schützt (Spec tresor-lock.md §2).
// secureStore.js übernimmt die Liste von hier (TRESOR_STORES), damit es nur eine gibt.
export const PERSOENLICHE_SCHLUESSEL = Object.freeze([
  'or5_data', 'or5_docs', 'or5_reminders', 'or5_merkliste', 'or5_contacts',
]);

function pruefeSchluessel(key) {
  if (!PERSOENLICHE_SCHLUESSEL.includes(key)) {
    throw new Error(`persoenlicherSpeicher: «${key}» ist kein persönlicher Schlüssel.`);
  }
}

// ── Die Naht für Abschnitt 3 ──
// Hier entscheidet später der Tresor-Zustand, wohin gelesen und geschrieben wird:
// ohne Tresor an localStorage (wie heute), entsperrt in den Arbeitsspeicher, gesperrt
// gar nicht. Bis dahin gibt es nur die eine Quelle. `localStorage` wird bei jedem
// Aufruf frisch nachgeschlagen, nie gemerkt: der Löschweg (utils/datenLoeschen.js)
// ersetzt `setItem` auf dem Prototyp, und Tests tauschen den Speicher aus.
const quelle = () => localStorage;

// Roher String oder null — genau wie localStorage.getItem.
export function lesen(key) {
  pruefeSchluessel(key);
  return quelle().getItem(key);
}

// Erwartet den fertigen String (die Aufrufer serialisieren selbst, wie bisher).
export function schreiben(key, wert) {
  pruefeSchluessel(key);
  quelle().setItem(key, wert);
}

export function entfernen(key) {
  pruefeSchluessel(key);
  quelle().removeItem(key);
}

// Meldet Änderungen an `key` aus einem ANDEREN Tab desselben Ursprungs. Das
// `storage`-Ereignis kommt im schreibenden Tab selbst nie an. `key === null` im
// Ereignis heisst `localStorage.clear()` — das betrifft jeden Schlüssel, also auch
// diesen. `fn` bekommt das Ereignis. Gibt die Abmeldung zurück.
export function abonnieren(key, fn) {
  pruefeSchluessel(key);
  if (typeof window === 'undefined') return () => {};
  const handler = (e) => {
    if (!e || (e.key !== key && e.key !== null)) return;
    fn(e);
  };
  window.addEventListener('storage', handler);
  return () => window.removeEventListener('storage', handler);
}
