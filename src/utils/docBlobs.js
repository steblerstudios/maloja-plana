// ============================================================================
// DOKUMENT-BLOBS
// ----------------------------------------------------------------------------
// Dokument-Dateien (base64-dataURLs) liegen NICHT mehr im begrenzten
// localStorage (or5_docs), sondern in IndexedDB (idb-Helper, storage.js).
// or5_docs trägt nur noch Metadaten. Dieses Modul kapselt das Lesen/Schreiben
// der Blobs und stellt reine Hilfsfunktionen für Migration/Backup bereit.
// ============================================================================
import { idb } from './storage.js';
import { tresorAktiv, sitzung, VERSCHLUESSELT_PRAEFIX } from './tresorSitzung.js';

// ── Tresor (2b-UI, Abschnitt 2) ───────────────────────────────────────────
// Bei aktivem Tresor geht ein neuer Blob nur verschlüsselt nach IndexedDB:
// VERSCHLUESSELT_PRAEFIX + Datensatz (gleiches Format wie or5_tresor). Gelesen wird er
// mit dem Laufzeit-Schlüssel; ohne Sitzung (gesperrt) gilt er als nicht vorhanden.
// Krypto nur nachladen, wenn wirklich verschlüsselt wird — Startbündel.
const istVerschluesselt = (file) => typeof file === 'string' && file.startsWith(VERSCHLUESSELT_PRAEFIX);
const tresorModul = () => import('./secureStore.js');

const blobOeffnen = async (file) => {
  if (!istVerschluesselt(file)) return file;
  if (!sitzung()) return null;
  const { entschluesseln } = await tresorModul();
  try {
    return await entschluesseln(file.slice(VERSCHLUESSELT_PRAEFIX.length));
  } catch {
    return null; // beschädigt oder fremder Schlüssel: lieber fehlend als Chiffrat anzeigen
  }
};

// ── idb-gebundene Persistenz (Browser-only, async) ────────────────────────

// Speichert einen Dokument-Blob (dataURL) unter der Dokument-id. Ohne Tresor wie
// immer im Klartext; bei aktivem Tresor nur verschlüsselt, gesperrt gar nicht.
export const saveDocBlob = async (id, dataUrl) => {
  if (!tresorAktiv()) return idb.save(id, dataUrl);
  if (!sitzung()) throw new Error('Der Tresor ist gesperrt — die Datei wurde nicht gespeichert.');
  const { verschluesseln } = await tresorModul();
  return idb.save(id, VERSCHLUESSELT_PRAEFIX + await verschluesseln(dataUrl));
};

// Nur für secureStore.deactivateTresor: schreibt ausdrücklich Klartext zurück.
export const saveDocBlobKlartext = (id, dataUrl) => idb.save(id, dataUrl);

// Liest den Blob (dataURL) zu einer Dokument-id; null wenn nicht vorhanden.
export const getDocBlob = async (id) => {
  const record = await idb.get(id);
  return record ? blobOeffnen(record.file ?? null) : null;
};

// Geht alle gespeicherten Blobs durch: `fn(file)` gibt den neuen Wert zurück,
// denselben (unverändert lassen) oder null (entfernen). Für secureStore beim Ein- und
// Ausschalten; arbeitet auf den rohen Werten, ohne zu entschlüsseln.
export const blobsUmschreiben = async (fn) => {
  const keys = await idb.getAllKeys();
  for (const key of keys) {
    const record = await idb.get(key);
    if (!record || record.file == null) continue;
    const neu = await fn(record.file);
    if (neu === null) await idb.delete(key);
    else if (neu !== record.file) await idb.save(key, neu);
  }
};

// Entfernt den Blob zu einer Dokument-id.
export const deleteDocBlob = (id) => idb.delete(id);

// Schreibwege der Dokument-Liste in main.jsx (Upload, Löschen, Ablaufdatum).
// `setDocs` ist der Setter der Liste, die gerade gilt: echt `setDocuments`, im
// Beispiel-Modus die Beispiel-Liste im Arbeitsspeicher.
// Echt: die Datei geht nach IndexedDB, in die Liste (→ Auto-Save nach or5_docs) nur
// die Metadaten. Im Beispiel-Modus (K24) bleibt alles in der Beispiel-Liste im
// Arbeitsspeicher: kein IndexedDB, die Datei bleibt inline (Herunterladen geht),
// die echte Liste wird nicht angefasst. Belegt in src/__tests__/beispielDokumente.test.js.
export const dokumentAktionen = ({ demoMode, setDocs }) => ({
  hinzufuegen: async (doc) => {
    if (!demoMode && doc.data != null) await saveDocBlob(doc.id, doc.data);
    setDocs((prev) => [...prev, demoMode ? doc : stripBlob(doc)]);
  },
  loeschen: (id) => {
    setDocs((prev) => prev.filter((d) => d.id !== id));
    return demoMode ? Promise.resolve() : deleteDocBlob(id);
  },
  ablaufAendern: (id, expiryDate) =>
    setDocs((prev) => prev.map((d) => (d.id === id ? { ...d, expiryDate } : d))),
});

// Sammelt alle Blobs als { [id]: dataUrl } — für selbst-enthaltende Backups.
export const getAllDocBlobs = async () => {
  const keys = await idb.getAllKeys();
  const out = {};
  for (const key of keys) {
    const record = await idb.get(key);
    if (!record || record.file == null) continue;
    const file = await blobOeffnen(record.file);
    if (file != null) out[key] = file;
  }
  return out;
};

// Füllt fehlende `data`-Blobs einer Dokument-Liste aus IndexedDB auf
// (eine idb-Sammlung). Für selbst-enthaltende Snapshots/Backups.
export const hydrateDocs = async (docs) => {
  if (!Array.isArray(docs)) return docs;
  const blobs = await getAllDocBlobs();
  return docs.map((d) =>
    (d && d.id != null && d.data == null && blobs[d.id] != null)
      ? { ...d, data: blobs[d.id] }
      : d
  );
};

// ── Reine Funktionen (ohne idb, in Node testbar) ──────────────────────────

// Kopie des Dokuments ohne den (potenziell grossen) `data`-Blob.
export const stripBlob = (doc) => {
  if (!doc || typeof doc !== 'object') return doc;
  const { data, ...meta } = doc;
  return meta;
};

// Hat mindestens ein Dokument noch einen inline-Blob (`data`)?
export const needsMigration = (docs) =>
  Array.isArray(docs) && docs.some((d) => d && d.data != null);

// Trennt eine Dokument-Liste in Metadaten und Blobs:
//   { metaDocs: [...ohne data], blobs: { [id]: dataUrl } }
// Nur Dokumente mit id UND data liefern einen Blob; metaDocs ist immer
// vollständig (auch Dokumente, die schon ohne data sind).
export const splitDocsForMigration = (docs) => {
  const metaDocs = [];
  const blobs = {};
  if (!Array.isArray(docs)) return { metaDocs, blobs };
  for (const doc of docs) {
    if (!doc || typeof doc !== 'object') continue;
    metaDocs.push(stripBlob(doc));
    if (doc.id != null && doc.data != null) blobs[doc.id] = doc.data;
  }
  return { metaDocs, blobs };
};
