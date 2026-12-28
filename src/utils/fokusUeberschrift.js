// ─── Beim Ortswechsel: Fokus auf die Überschrift (30.11.2026) ───────────────
// Muster aus den Schwester-Apps (tcm-kompass `#ort-titel`): nach einem Wechsel nach vorn
// landet der Fokus auf dem Seitentitel, nicht auf dem ganzen Hauptbereich. Der Screenreader
// sagt so zuerst, wo man ist. Kein zusätzliches `aria-live`: der Fokus genügt.
//
// Die Seite kann nachgeladen werden; dann steht zuerst das Ladegerüst da (sein Titel ist
// bewusst keine Überschrift). Darum wartet die Hilfe kurz, bis eine echte Überschrift im
// Hauptbereich erscheint, und fällt sonst auf den Hauptbereich zurück wie bisher.
// Wächter: src/utils/__tests__/fokusUeberschrift.test.js

export const WARTE_MS = 2000;

/** Erste Überschrift (h1/h2) im Hauptbereich, die nicht versteckt ist — oder null. Rein. */
export function ersteUeberschrift(main) {
  if (!main || typeof main.querySelectorAll !== 'function') return null;
  for (const h of main.querySelectorAll('h1, h2')) {
    if (!h.closest('[hidden], [aria-hidden="true"]')) return h;
  }
  return null;
}

function fokussiere(el) {
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.setAttribute('data-fokus-ziel', '');
  el.focus({ preventScroll: true });
}

/** Fokus auf die Überschrift, sobald sie da ist; sonst auf `main`. Liefert eine Abmeldung. */
export function fokusAufUeberschrift(main, { warte = WARTE_MS, Beobachter = typeof MutationObserver === 'undefined' ? null : MutationObserver } = {}) {
  if (!main) return () => {};
  const h = ersteUeberschrift(main);
  if (h) { fokussiere(h); return () => {}; }
  main.focus({ preventScroll: true });
  if (!Beobachter) return () => {};
  let fertig = false;
  const ende = () => { if (fertig) return; fertig = true; beob.disconnect(); clearTimeout(uhr); };
  const beob = new Beobachter(() => {
    const neu = ersteUeberschrift(main);
    if (!neu) return;
    // Hat die Person inzwischen selbst etwas angewählt, lässt die Hilfe den Fokus in Ruhe.
    if (document.activeElement === main || document.activeElement === document.body) fokussiere(neu);
    ende();
  });
  beob.observe(main, { childList: true, subtree: true });
  const uhr = setTimeout(ende, warte);
  return ende;
}
