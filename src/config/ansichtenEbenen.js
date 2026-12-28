// ─── Ebenen der Ansichten: Zurück-Weg und Richtung (30.11.2026) ─────────────
// Muster aus tcm-kompass `adresse.js` (ANSICHTEN mit `zurueck`, `richtung`). Maloja kennt die
// Ebenen schon, nur verteilt; hier werden sie EINMAL zusammengelesen, nicht neu erfunden:
//   - Pfade der Brotkrume (PFADE: Unterlagen drucken → Ablage, Notfallkarte → Notfall …)
//   - Rechner unter ihrem Kapitel (RECHNER_KAPITEL, Form X)
//   - Abläufe unter dem Kapitel ihres Lebensbereichs (ablaufBereich + astKapitel)
//   - Kapitel unter der Übersicht; alles andere direkt unter der Übersicht.
// Die Rollhöhe beim Zurück merkt sich Maloja schon (merkeStelle in utils/hashRouter.js) —
// darum hier keine zweite Fassung und kein Nachroll-Notbehelf.
//
// Ein Ort heisst `ansicht` oder, für Kapitel, `chapter:<key>`.
// Wächter: src/config/__tests__/ansichtenEbenen.test.js

import { PFADE, RECHNER_KAPITEL } from './brotkrumePfade.js';
import { ablaufBereich } from './ansichtenRegister.js';
import { astKapitel } from '../data/lebensbereiche.js';
import { CHAPTER_KEYS } from './constants.js';

// Eltern aus PFADE, die keine eigene Ansicht sind, sondern ein Kapitel meinen.
const ELTERN_ORT = { versicherungskapitel: 'chapter:versicherungen', notfallvorsorge: 'chapter:notfall' };

/** Der Ort einer Ansicht (Kapitel mit Schlüssel). */
export const ortVon = (view, chapterIdx) =>
  view === 'chapter' ? 'chapter:' + (CHAPTER_KEYS[chapterIdx] || CHAPTER_KEYS[0]) : view;

/** Die Ebene darüber: wohin «zurück» führt. Übersicht: null. */
export function elternVon(ort) {
  if (!ort || ort === 'dashboard') return null;
  if (ort.startsWith('chapter:')) return 'dashboard';
  const pfad = PFADE[ort];
  if (pfad) return ELTERN_ORT[pfad.eltern] || pfad.eltern;
  if (RECHNER_KAPITEL[ort]) return 'chapter:' + RECHNER_KAPITEL[ort];
  const kap = astKapitel(ablaufBereich(ort));
  if (kap) return 'chapter:' + kap;
  return 'dashboard';
}

/** Richtung eines Wechsels: «tiefer» (eine Ebene hinein), «hinauf» (eine Ebene zurück), sonst «quer». */
export function richtung(von, nach) {
  if (!von || !nach || von === nach) return 'quer';
  if (elternVon(nach) === von) return 'tiefer';
  if (elternVon(von) === nach) return 'hinauf';
  return 'quer';
}
