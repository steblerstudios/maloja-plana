// ─── Erster Auftritt: wann er läuft (30.11.2026) ────────────────────────────
// Vorbild tcm-kompass/4-app/src/Auftritt.jsx; Entscheid Stebler Studios 30.11.2026
// (Auswahl «Ja, mit Auftritt»), Grenzen aus dem Auftrag:
// - nur beim Start der App, einmal je Sitzung (nicht beim Zurückkehren zur Übersicht),
// - nur auf der Übersicht und nur, wenn die Einführung erledigt ist,
// - nie bei «weniger Bewegung» (System ODER App-Schalter `or5_reducemotion`),
// - nie nach der Vorstellungsseite: wer beim Laden noch keinen Zugang hatte, sah gerade
//   die Code-Wand mit ihrer eigenen Bewegung («Stardust», BetaGate.jsx). Darum wird der
//   Zugang beim LADEN dieser Datei gelesen, nicht erst, wenn die App einhängt.
// Bewusst klein und im Startbündel; das Bild selbst (components/Auftritt.jsx) lädt nach.
// Wächter: src/utils/__tests__/auftritt.test.js

export const AUFTRITT_SCHLUESSEL = 'maloja:auftritt';

const lies = (speicher, k) => { try { return speicher.getItem(k); } catch { return null; } };

// Zugang beim Laden der Seite (gleicher Schlüssel wie BetaGateTor.ZUGANG_KEY, Wächter im Test).
export const zugangBeimStart = typeof localStorage === 'undefined' ? false : lies(localStorage, 'or5_beta_access') === 'true';

/** Rein, für Tests: soll der Auftritt laufen? */
export function auftrittZeigen({ view, onboardingDone, demo, wenigerBewegung, schonGesehen, zugang }) {
  return view === 'dashboard' && onboardingDone === true && !demo && wenigerBewegung === false
    && schonGesehen === false && zugang === true;
}

/** Wunsch «weniger Bewegung» aus System und App. Wo es der Browser nicht sagen kann: ruhig. */
export function wenigerBewegung(fenster = typeof window === 'undefined' ? undefined : window) {
  if (!fenster || typeof fenster.matchMedia !== 'function') return true;
  if (lies(fenster.localStorage, 'or5_reducemotion') === '1') return true;
  return fenster.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Ob der Auftritt in dieser Sitzung schon lief — und ihn als gelaufen merken. */
export function schonGesehenUndMerken(speicher = typeof sessionStorage === 'undefined' ? undefined : sessionStorage) {
  if (!speicher) return true;
  if (lies(speicher, AUFTRITT_SCHLUESSEL) === '1') return true;
  try { speicher.setItem(AUFTRITT_SCHLUESSEL, '1'); } catch { return true; }
  return false;
}
