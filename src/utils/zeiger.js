// ─── Hover nur mit echtem Zeiger (30.11.2026) ───────────────────────────────
// Auf dem Handy feuert ein Antippen auch `mouseenter`; ein von Hand gebauter Hover blieb
// danach als gefärbte Fläche hängen. Wie in CSS (`@media (hover: hover)`, tokens.css) läuft
// der Hover darum nur, wo das Gerät wirklich darüberfahren kann. Das Zurücksetzen
// (`onMouseLeave`) bleibt ungeschützt: es stellt nur den Ruhezustand her.
// Wächter: src/__tests__/hoverNurMitZeiger.test.js

export const hatZeiger = (fenster = typeof window === 'undefined' ? undefined : window) => {
  try { return !!(fenster && typeof fenster.matchMedia === 'function' && fenster.matchMedia('(hover: hover)').matches); } catch { return false; }
};

export const nurMitZeiger = (f) => (e) => { if (hatZeiger()) f(e); };
