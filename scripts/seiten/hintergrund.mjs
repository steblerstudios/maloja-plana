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
import { AUFENTHALT } from './aufenthalt.mjs';

// 07.12.2026: Wenn jemand stirbt (Entscheid Stebler Studios 06.12.2026). Eigene Prüfungen: todesfallSeite.test.js.
import { TODESFALL } from './todesfall.mjs';

// 07.12.2026: Vorsorgeauftrag und Patientenverfügung (Bau-Ja Stebler Studios 07.12.2026). Eigene Prüfungen: vorsorgeauftragSeite.test.js.
import { VORSORGEAUFTRAG } from './vorsorgeauftrag.mjs';

// Aufenthalt (10.12.2026): nur Deutsch nach Entscheid G6, darum hier und nicht in seiten-inhalt.mjs.
export const HINTERGRUND = [KRANKENKASSE, KANTONE_IM_VERGLEICH, POLITSYSTEM, KANTONSATLAS, TODESFALL, VORSORGEAUFTRAG, UMZIEHEN, AUFENTHALT];
