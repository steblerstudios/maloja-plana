// Gemeinsame Schreib-API für den Kalender (or5_reminders).
// Damit jeder Ablauf eine Frist in den Kalender legen kann — ruhig, ohne Duplikate.
// CalendarReminders.jsx nutzt dieselben load/save-Funktionen (eine Quelle der Wahrheit).

import { inDays } from './helpers.js';
import { lesen, schreiben } from './persoenlicherSpeicher.js';

const STORAGE_KEY = 'or5_reminders';

const todayISO = () => inDays(0);

export const loadReminders = () => {
  try { return JSON.parse(lesen(STORAGE_KEY) || '[]'); }
  catch { return []; }
};

export const saveReminders = (reminders) => {
  try { schreiben(STORAGE_KEY, JSON.stringify(reminders)); return true; }
  catch { return false; } // Speicher voll — Misserfolg melden statt still schlucken
};

// Legt eine Erinnerung an. Idempotent: existiert schon eine offene Erinnerung
// mit gleichem Titel und Datum, wird sie nicht doppelt angelegt (gibt die
// bestehende zurück). So darf ein Ablauf den Knopf gefahrlos mehrfach anbieten.
export const addReminder = ({ title, dueDate, category = 'personal', recurrence = 'once', notes = '' }) => {
  if (!title || !dueDate) return null;
  const reminders = loadReminders();
  const existing = reminders.find(r => !r.done && r.title === title && r.dueDate === dueDate);
  if (existing) return existing;
  const reminder = {
    id: Date.now().toString() + '_' + Math.random().toString(36).slice(2, 8),
    title,
    dueDate,
    category,
    recurrence,
    notes,
    done: false,
    completedDate: null,
    createdDate: todayISO(),
  };
  // Nur als Erfolg melden, wenn das Speichern wirklich geklappt hat (sonst kein falsches ✓).
  return saveReminders([...reminders, reminder]) ? reminder : null;
};

// Für jeden Erinnerungs-Knopf: im Beispiel und beim Ausprobieren (`vorlaeufig`, main.jsx)
// bleibt nichts — addReminder ginge sonst in den ECHTEN Kalender (Review 14.10.2026).
// Rückgabe: 'gespeichert' | 'vorlaeufig' | null (Speichern gescheitert, kein falsches ✓).
// Den Text dazu wählt der Knopf: bei 'vorlaeufig' common.savedTemporary.
export const erinnerungSichern = (reminder, vorlaeufig) => {
  if (vorlaeufig) return 'vorlaeufig';
  return addReminder(reminder) ? 'gespeichert' : null;
};
