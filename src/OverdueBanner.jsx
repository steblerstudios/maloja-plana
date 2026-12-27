import React from 'react';
import { text, weight, radius , space, fontFamily, ease, duration } from './config/tokens.js';
import { Icon } from './IconKern.jsx';
import { inDays } from './utils/helpers.js';
import { useVorlaeufig } from './hooks/vorlaeufigContext.js';
import { lesen } from './utils/persoenlicherSpeicher.js';

// ─── Overdue Reminders Banner ──────────────────────────────
// Shows on Dashboard when there are overdue or due-today reminders.
// Bridges Calendar and Dashboard without duplicating state.
// Liest über die Speicher-Schicht (utils/persoenlicherSpeicher.js), derselbe Key wie CalendarReminders.

const STORAGE_KEY = 'or5_reminders';

const loadReminders = () => {
  try { return JSON.parse(lesen(STORAGE_KEY) || '[]'); }
  catch { return []; }
};

// «Heute» nach Schweizer Uhr, nicht nach UTC. Bis 24.09.2026 stand hier
// `new Date().toISOString()` — zwischen Mitternacht und 1/2 Uhr ist das in UTC noch
// gestern: eine heute fällige Frist galt als morgen, eine gestrige als heute.
const todayISO = () => inDays(0);

export const OverdueBanner = ({ palette, t, onNavigate }) => {
  // Im Beispiel und beim Ausprobieren beginnt der Kalender leer (Entscheid 18.10.2026) —
  // dann meldet auch der Banner keine echten Erinnerungen.
  const vorlaeufig = useVorlaeufig();
  const reminders = vorlaeufig ? [] : loadReminders();
  const today = todayISO();

  const overdue = reminders.filter(r => !r.done && r.dueDate < today);
  const dueToday = reminders.filter(r => !r.done && r.dueDate === today);

  if (overdue.length === 0 && dueToday.length === 0) return null;

  const total = overdue.length + dueToday.length;

  return React.createElement('button', {
    onClick: () => onNavigate('calendar'),
    'aria-label': t ? t('overdue.ariaLabel', { count: total }) : total + ' reminders need attention',
    style: {
      width: '100%',
      padding: '12px 16px',
      // Oben Abstand zur Kopfzeile: die Übersicht beginnt ohne Rand (seit 25.09.2026).
      margin: space.md + 'px 0',
      background: palette.up,
      // Farbrollen (Fassung 9): Rot = warnen (verpasst), Blau = Fristen (heute) — Gold bleibt dem Handeln.
      border: '1px solid ' + (overdue.length > 0 ? palette.rose + '33' : palette.sky + '33'),
      borderRadius: radius.md,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      textAlign: 'left',
      color: palette.text,
      fontFamily: fontFamily,
      transition: `background ${duration.normal}ms ${ease}, border-color ${duration.normal}ms ${ease}`,
    }
  },
    React.createElement('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0,
      }
    },
      // Kalender mit Abzeichen (Icon-Besprechung Punkt 8 «C», Punkt 1): überfällig = rotes !, heute fällig =
      // blaue Sanduhr. Die Glocke heisst nur noch Erinnerung/Benachrichtigung.
      React.createElement(Icon, { name: overdue.length > 0 ? 'kalenderUeberfaellig' : 'kalenderFrist', size: 20, color: palette.text }),
      React.createElement('span', {
        style: { fontWeight: weight.semi, fontSize: text.body, color: palette.text }
      }, total)
    ),

    React.createElement('div', { style: { flex: 1 } },
      overdue.length > 0 && React.createElement('div', {
        style: { fontSize: text.sm, fontWeight: weight.semi, marginBottom: dueToday.length > 0 ? '2px' : 0 }
      }, t ? t('overdue.overdueCount', { count: overdue.length }) : overdue.length + ' overdue'),

      dueToday.length > 0 && React.createElement('div', {
        style: { fontSize: text.sm, color: palette.mid }
      }, t ? t('overdue.dueTodayCount', { count: dueToday.length }) : dueToday.length + ' due today')
    )
  );
};

export default OverdueBanner;
