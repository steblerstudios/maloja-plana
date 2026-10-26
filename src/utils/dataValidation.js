// ─── Data Validation Layer ──────────────────────────────────
// Lightweight shape-checks for localStorage data.
// Never overwrites existing data on failure — returns
// { valid, errors, sanitized } so callers decide.

const CHAPTER_KEYS = ['basis', 'wohnen', 'finanzen', 'versicherungen', 'ausbildung', 'behoerden', 'notfall'];

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function isString(v) {
  return typeof v === 'string';
}

function isISODate(v) {
  if (!isString(v)) return false;
  const d = new Date(v);
  return !isNaN(d.getTime());
}

/**
 * Validate or5_data shape.
 * Expected: { _version: number, _migratedAt: string, basis: {}, wohnen: {}, ... }
 * Legacy (v0): { basis: {}, wohnen: {}, ... } without _version
 */
export function validateData(data) {
  const errors = [];

  if (!isPlainObject(data)) {
    return { valid: false, errors: ['or5_data is not an object'], sanitized: {} };
  }

  if (data._version !== undefined && typeof data._version !== 'number') {
    errors.push('_version is not a number');
  }

  if (data._migratedAt !== undefined && !isISODate(data._migratedAt)) {
    errors.push('_migratedAt is not a valid ISO date');
  }

  for (const key of CHAPTER_KEYS) {
    if (data[key] !== undefined && !isPlainObject(data[key])) {
      errors.push('chapter "' + key + '" is not an object');
    }
  }

  // Sanitize: strip unexpected top-level keys that aren't chapters or metadata
  const allowedKeys = [...CHAPTER_KEYS, '_version', '_migratedAt', 'schulden', 'betreibung', 'verlustscheine', 'organStatus', 'organDonation', 'finanzen'];
  const sanitized = {};
  for (const key of Object.keys(data)) {
    if (allowedKeys.includes(key) || key.startsWith('_')) {
      sanitized[key] = data[key];
    } else {
      sanitized[key] = data[key];
      // Don't strip unknown keys — they may be from future versions
    }
  }

  return { valid: errors.length === 0, errors, sanitized: data };
}

/**
 * Validate or5_docs shape.
 * Expected: array of document metadata objects.
 */
export function validateDocs(docs) {
  const errors = [];

  if (!Array.isArray(docs)) {
    return { valid: false, errors: ['or5_docs is not an array'], sanitized: [] };
  }

  const sanitized = docs.filter((doc, idx) => {
    if (!isPlainObject(doc)) {
      errors.push('doc[' + idx + '] is not an object');
      return false;
    }
    if (!doc.id) {
      errors.push('doc[' + idx + '] missing id');
      return false;
    }
    return true;
  });

  return { valid: errors.length === 0, errors, sanitized };
}

/**
 * Validate or5_reminders shape.
 * Expected: array of reminder objects.
 */
export function validateReminders(reminders) {
  const errors = [];

  if (!Array.isArray(reminders)) {
    return { valid: false, errors: ['or5_reminders is not an array'], sanitized: [] };
  }

  const sanitized = reminders.filter((r, idx) => {
    if (!isPlainObject(r)) {
      errors.push('reminder[' + idx + '] is not an object');
      return false;
    }
    if (!r.id) {
      errors.push('reminder[' + idx + '] missing id');
      return false;
    }
    return true;
  });

  return { valid: errors.length === 0, errors, sanitized };
}

/**
 * Validate or5_contacts shape (future-safe).
 * Expected: array of contact objects.
 */
export function validateContacts(contacts) {
  const errors = [];

  if (!Array.isArray(contacts)) {
    return { valid: false, errors: ['or5_contacts is not an array'], sanitized: [] };
  }

  const sanitized = contacts.filter((c, idx) => {
    if (!isPlainObject(c)) {
      errors.push('contact[' + idx + '] is not an object');
      return false;
    }
    if (!c.id) {
      errors.push('contact[' + idx + '] missing id');
      return false;
    }
    if (c.name !== undefined && !isString(c.name)) {
      errors.push('contact[' + idx + '] name is not a string');
    }
    return true;
  });

  return { valid: errors.length === 0, errors, sanitized };
}

/**
 * Validate or5_merkliste shape.
 * Expected: array of { id, text, link?, done? } (MerklisteView.jsx).
 */
export function validateMerkliste(items) {
  const errors = [];

  if (!Array.isArray(items)) {
    return { valid: false, errors: ['or5_merkliste is not an array'], sanitized: [] };
  }

  const sanitized = items.filter((m, idx) => {
    if (!isPlainObject(m)) {
      errors.push('merkliste[' + idx + '] is not an object');
      return false;
    }
    if (!m.id) {
      errors.push('merkliste[' + idx + '] missing id');
      return false;
    }
    if (m.text !== undefined && !isString(m.text)) {
      errors.push('merkliste[' + idx + '] text is not a string');
      return false;
    }
    // Fassung 5: tag / erledigtAm nur als 'YYYY-MM-DD' — sonst Feld weg statt Absturz in «Was ansteht».
    for (const feld of ['tag', 'erledigtAm']) {
      if (m[feld] !== undefined && !(isString(m[feld]) && /^\d{4}-\d{2}-\d{2}$/.test(m[feld]))) {
        errors.push('merkliste[' + idx + '] ' + feld + ' is not a date');
        delete m[feld];
      }
    }
    return true;
  });

  return { valid: errors.length === 0, errors, sanitized };
}

/**
 * Validate or5_haus shape («Mein Zuhause», utils/haus.js).
 * Expected: array of { id, art: 'ablauf'|'ding', raum, titel, naechsterTag?, garantieBis?, erledigtAm? }.
 */
export function validateHaus(items) {
  const errors = [];

  if (!Array.isArray(items)) {
    return { valid: false, errors: ['or5_haus is not an array'], sanitized: [] };
  }

  const sanitized = items.filter((h, idx) => {
    if (!isPlainObject(h)) {
      errors.push('haus[' + idx + '] is not an object');
      return false;
    }
    if (!h.id) {
      errors.push('haus[' + idx + '] missing id');
      return false;
    }
    if (h.art !== 'ablauf' && h.art !== 'ding') {
      errors.push('haus[' + idx + '] unknown art');
      return false;
    }
    if (!isString(h.titel)) {
      errors.push('haus[' + idx + '] titel is not a string');
      return false;
    }
    // Daten nur als 'YYYY-MM-DD' (null = einmalig erledigt) — sonst Feld weg statt Absturz.
    for (const feld of ['naechsterTag', 'garantieBis', 'erledigtAm']) {
      if (h[feld] !== undefined && h[feld] !== null && !(isString(h[feld]) && /^\d{4}-\d{2}-\d{2}$/.test(h[feld]))) {
        errors.push('haus[' + idx + '] ' + feld + ' is not a date');
        delete h[feld];
      }
    }
    return true;
  });

  return { valid: errors.length === 0, errors, sanitized };
}

// Anzahl-Obergrenzen für Listen im Backup — grosszügig, aber endlich.
// Zweck: eine manipulierte oder kaputte Datei darf den Restore nicht mit
// Millionen Einträgen in localStorage/IndexedDB treiben. Die Werte liegen
// weit über dem, was ein Lebensordner real enthält:
// - docs 2000: ~200 Scans/Jahr über 10 Jahre (Lohnabrechnungen, Policen, Verfügungen).
// - reminders 5000: Kalender-Einträge inkl. Wiederholungen über Jahre.
// - contacts/merkliste/haus 2000: Adressen, Notizen bzw. Hausabläufe — real Dutzende, nicht Tausende.
// - schulden/betreibung/verlustscheine 1000: ein Betreibungsregister-Auszug
//   hat Dutzende Posten; 1000 ist die Grössenordnung „kann nicht echt sein".
export const BACKUP_LIST_LIMITS = {
  docs: 2000, reminders: 5000, contacts: 2000, merkliste: 2000, haus: 2000,
  schulden: 1000, betreibung: 1000, verlustscheine: 1000,
};

function exceedsLimit(list, key) {
  return Array.isArray(list) && list.length > BACKUP_LIST_LIMITS[key];
}

/**
 * Validate a complete backup payload (as produced by export).
 * Returns { valid, errors } without modifying the payload.
 * Der Aufrufer (restoreBackup / ZipExport) schreibt bei valid=false NICHTS.
 */
export function validateBackupPayload(payload) {
  const errors = [];

  if (!isPlainObject(payload)) {
    return { valid: false, errors: ['Backup payload is not an object'] };
  }

  if (!payload.created || !isISODate(payload.created)) {
    errors.push('Missing or invalid "created" timestamp');
  }

  if (!payload.version || !isString(payload.version)) {
    errors.push('Missing or invalid "version" field');
  }

  if (payload.data !== undefined) {
    const dataResult = validateData(payload.data);
    errors.push(...dataResult.errors.map(e => 'data: ' + e));
    // Listen innerhalb von or5_data (SchuldenManager) — nur zählen, Form prüft die App.
    if (isPlainObject(payload.data)) {
      for (const key of ['schulden', 'betreibung', 'verlustscheine']) {
        if (exceedsLimit(payload.data[key], key)) {
          errors.push('data: ' + key + ' exceeds limit of ' + BACKUP_LIST_LIMITS[key]);
        }
      }
    }
  }

  // Top-Level-Listen: erst der Cap (ein Fehler statt Tausender Element-Fehler),
  // sonst die Form-Prüfung.
  const lists = [
    ['docs', validateDocs],
    ['reminders', validateReminders],
    ['contacts', validateContacts],
    ['merkliste', validateMerkliste],
    ['haus', validateHaus],
  ];
  for (const [key, validate] of lists) {
    if (payload[key] === undefined) continue;
    if (exceedsLimit(payload[key], key)) {
      errors.push(key + ': exceeds limit of ' + BACKUP_LIST_LIMITS[key] + ' entries');
      continue;
    }
    errors.push(...validate(payload[key]).errors.map(e => key + ': ' + e));
  }

  return { valid: errors.length === 0, errors };
}
