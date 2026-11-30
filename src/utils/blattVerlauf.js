// ─── Blatt und Zurück-Taste (30.11.2026) ────────────────────────────────────
// Ein offenes Blatt (components/Blatt.jsx) legt einen Eintrag in den Verlauf, mit
// derselben Adresse. Die Zurück-Taste (Browser, Android, Wischgeste) schliesst dann nur
// das Blatt, statt die Seite zu wechseln. Schliesst man es selbst (×, Escape, Wischen),
// wird der Eintrag wieder entfernt.
//
// Es gibt bewusst nur EINEN popstate-Zuhörer: den in utils/hashRouter.js. Er fragt hier
// zuerst `popAbfangen()`; nur wenn das nein sagt, ist es ein echter Seitenwechsel.
// Wächter: src/utils/__tests__/blattVerlauf.test.js

let schliessen = null;          // Rückruf des offenen Blatts
let naechstenIgnorieren = false; // unser eigenes history.back() nach × / Escape

const verlauf = () => (typeof window === 'undefined' ? null : window.history);

/** Ein Blatt ist offen: Eintrag anlegen. `zu` schliesst es (ohne Verlauf anzufassen). */
export function blattGeoeffnet(zu) {
  const h = verlauf();
  schliessen = zu;
  try { if (h) h.pushState({ ...(h.state || {}), blatt: true }, '', window.location.href); } catch { /* ohne Verlauf: nur ohne Zurück-Taste */ }
}

/** Das Blatt wurde selbst geschlossen (× / Escape / Wischen): den Eintrag wieder wegnehmen. */
export function blattGeschlossen() {
  const h = verlauf();
  const warOffen = schliessen !== null;
  schliessen = null;
  if (warOffen && h && h.state && h.state.blatt) {
    naechstenIgnorieren = true;
    // Kommt der eigene popstate nicht (back() scheitert), soll das Zeichen keinen echten
    // Seitenwechsel später schlucken.
    setTimeout(() => { naechstenIgnorieren = false; }, 500);
    try { h.back(); } catch { naechstenIgnorieren = false; }
  }
}

/** Das Blatt verschwindet mit seiner Seite: nichts zurückspulen. Den liegengebliebenen Eintrag
 *  ersetzt der nächste Seitenwechsel (setHash in utils/hashRouter.js) statt ihn zu überholen. */
export function blattWeg() { schliessen = null; }

/** Für hashRouter: gehört dieser popstate dem Blatt? Dann schliesst es und meldet ja. */
export function popAbfangen() {
  if (naechstenIgnorieren) { naechstenIgnorieren = false; return true; }
  if (schliessen) { const zu = schliessen; schliessen = null; zu(); return true; }
  return false;
}

/** Nur für Tests. */
export function _zuruecksetzen() { schliessen = null; naechstenIgnorieren = false; }
