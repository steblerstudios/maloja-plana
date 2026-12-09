// ─── Alle Hintergrundseiten ──────────────────────────────────────────────────
// Längere, nur deutsche Seiten mit Zahlen und Bildern, gebaut von
// scripts/build-seiten.mjs (hintergrundBauen). Jede Seite steht in ihrer
// eigenen Datei; hier nur die Liste, in der Reihenfolge der Sitemap.
//
// krankenkasse.mjs exportiert weiter HINTERGRUND = [KRANKENKASSE, KANTONE_IM_VERGLEICH] für die
// Prüfungen in src/__tests__/hintergrundSeiten.test.js, die dort Zahlen der
// Krankenkasse voraussetzen. /politsystem/ hat eigene: politsystemSeite.test.js.

import { KRANKENKASSE } from './krankenkasse.mjs';
import { KANTONE_IM_VERGLEICH } from './kantone-im-vergleich.mjs';
import { POLITSYSTEM } from './politsystem.mjs';
import { KANTONSATLAS } from './kantonsatlas.mjs';
// 08.12.2026: Umziehen in der Schweiz (Entscheide Stebler Studios 07./08.12.2026). Eigene Prüfungen: umziehenSeite.test.js.
import { UMZIEHEN } from './umziehen.mjs';

export const HINTERGRUND = [KRANKENKASSE, KANTONE_IM_VERGLEICH, POLITSYSTEM, KANTONSATLAS, UMZIEHEN];
