// ─── Tresor-Sitzung · der Laufzeit-Schlüssel im Arbeitsspeicher ──────────────
// Tresor Phase 2b-UI, Abschnitt 2 (docs/design/tresor-2b-ui-plan.md, Entscheid E2).
//
// Die Klartext-Ränder (Schnappschüsse, Dok-Blobs, Datenumzug, Vor-Wiederherstellen-Kopie)
// müssen wissen, ob der Tresor aktiv ist und — wenn entsperrt — mit welchem Schlüssel sie
// verschlüsseln. Beides steht hier, bewusst OHNE Krypto-Code: das Modul liegt mit
// autoBackup.js, docBlobs.js und dataMigration.js im Startbündel (65 kB). Verschlüsselt
// wird erst in secureStore.js, das die Ränder nur bei aktivem Tresor nachladen.
//
// Der Schlüssel lebt nur hier im Arbeitsspeicher, nie in einem Speicher des Browsers.
// Gesetzt von secureStore.activateTresor/unlockTresor, gelöscht von deactivateTresor
// (und später von «Jetzt sperren», Abschnitt 3).

export const LOCKED_FLAG = 'or5_locked'; // '1' = Tresor aktiv (Marker im Klartext)

// Kennzeichen eines verschlüsselten Dok-Blobs in IndexedDB. Klartext-Blobs sind
// dataURLs («data:…»), können also nie so beginnen.
export const VERSCHLUESSELT_PRAEFIX = 'maloja-tresor:';

// Ist der Tresor eingeschaltet? Vor dem Entsperren lesbar.
export function tresorAktiv() {
  try { return localStorage.getItem(LOCKED_FLAG) === '1'; } catch { return false; }
}

let aktuelle = null;

// { key: CryptoKey, salt: Uint8Array, iterations: number }
export function sitzungSetzen(sitzung) {
  aktuelle = sitzung && sitzung.key ? sitzung : null;
}

// Laufzeit-Schlüssel oder null (gesperrt bzw. kein Tresor).
export function sitzung() {
  return aktuelle;
}

export function sitzungBeenden() {
  aktuelle = null;
}
