// ─── Local Notification Utilities ───────────────────────────
// Prepares push notification support without any external services.
// All notification logic is local-first and privacy-respecting.
//
// Phase 1 (current): Service worker registration + permission scaffold
// Phase 2 (future):  Browser Notification API for overdue reminders
// Phase 3 (future):  Background sync for periodic reminder checks

import { inDays } from './helpers.js';
import { lesen } from './persoenlicherSpeicher.js';

// Pfadneutral: unter `/app/` gebaut (BASE_URL), liegt auch der Service Worker dort und
// gilt nur für diesen Ordner — nie für die Website daneben.
const BASIS = import.meta.env.BASE_URL || '/';
const SW_PATH = BASIS + 'sw.js';

// Meldet Service Worker ab, deren Scope genau die Wurzel der Origin ist. Angaben in
// localStorage und IndexedDB bleiben unberührt. Gibt die Zahl der Abmeldungen zurück.
export const altenWurzelSwAbmelden = async (sw = navigator.serviceWorker, ursprung = location.origin) => {
  if (!sw || typeof sw.getRegistrations !== 'function') return 0;
  const wurzel = ursprung + '/';
  const alte = (await sw.getRegistrations()).filter((r) => r.scope === wurzel);
  await Promise.all(alte.map((r) => r.unregister()));
  return alte.length;
};

// ─── Service Worker Registration ───────────────────────────
export const registerServiceWorker = async () => {
  if (!('serviceWorker' in navigator)) {
    console.info('[Notifications] Service workers not supported');
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.register(SW_PATH, {
      scope: BASIS,
      // sw.js immer am Netz prüfen (nicht aus dem HTTP-Cache) — sonst bemerkt der
      // Browser ein Deploy u. U. tagelang nicht.
      updateViaCache: 'none',
    });
    console.info('[Notifications] SW registered:', registration.scope);

    // Plan «App nach /app/», PR 2: Der Service Worker aus der Zeit vor dem Umzug hat den
    // Scope `/` und würde die Website abfangen. Unter /app/ meldet die App ihn ab. (Wer
    // zuerst die Wurzel öffnet, bekommt dafür den Abschieds-SW unter /sw.js.)
    if (BASIS !== '/') altenWurzelSwAbmelden().catch(() => {});

    // K59: Was diese Seite vor der Kontrolle durch den Service Worker geladen hat
    // (Haupt-Skript, Stylesheet, Sprache), liegt sonst nicht im Offline-Speicher.
    navigator.serviceWorker.ready.then((bereit) => {
      const adressen = performance.getEntriesByType('resource').map((e) => e.name);
      bereit.active?.postMessage({ type: 'assets-ablegen', adressen });
    }).catch(() => {});

    // Auto-Update: sobald ein neuer Service Worker die Kontrolle übernimmt, die
    // Seite einmal neu laden, damit ein Deploy ohne manuelles Hard-Refresh ankommt.
    // Guard: nur, wenn diese Seite schon von einer früheren Version kontrolliert
    // wurde (kein Reload beim allerersten Install).
    if (navigator.serviceWorker.controller && !window.__mpSwReloadHooked) {
      window.__mpSwReloadHooked = true;
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
      });
    }

    // Proaktiv nach einer neueren Version suchen: jetzt + wenn die App wieder
    // sichtbar wird (PWA aus dem Hintergrund). Fehler bewusst verschluckt.
    registration.update().catch(() => {});
    if (!window.__mpSwVisibilityHooked) {
      window.__mpSwVisibilityHooked = true;
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') registration.update().catch(() => {});
      });
    }

    return registration;
  } catch (error) {
    console.error('[Notifications] SW registration failed:', error);
    return null;
  }
};

// ─── Permission Management ─────────────────────────────────
export const getNotificationPermission = () => {
  // Ohne Fenster (Vorabdarstellung, Test) gibt es keine Benachrichtigungen — nicht abstürzen.
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  return Notification.permission; // 'default', 'granted', 'denied'
};

export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';

  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return 'error';
  }
};

// ─── Local Notification (browser API) ──────────────────────
// Shows a browser notification for overdue reminders.
// Only fires if user has explicitly granted permission.
export const showLocalNotification = (title, body, tag) => {
  if (getNotificationPermission() !== 'granted') return false;

  try {
    const notification = new Notification(title, {
      body,
      icon: BASIS + 'icon-192.png',
      tag: tag || 'maloja-plana-reminder',
      silent: true, // respectful: no sound
    });

    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    return true;
  } catch {
    return false;
  }
};

// ─── Reminder Check (runs on app load) ─────────────────────
// Checks localStorage for overdue reminders and shows notification
// if the user has opted in. No background polling, no server calls.
export const checkOverdueReminders = (t) => {
  if (getNotificationPermission() !== 'granted') return;
  // Gruppe C, L1 (11.11.2026): der einzige Schalter in den Einstellungen wirkt hier. Voreinstellung an.
  if (getNotificationPrefs().overdueReminders === false) return;

  try {
    const reminders = JSON.parse(lesen('or5_reminders') || '[]');
    const today = inDays(0);
    const overdue = reminders.filter(r => !r.done && r.dueDate < today);

    if (overdue.length > 0) {
      const title = t
        ? t('overdue.notificationTitle', { count: overdue.length })
        : overdue.length + ' overdue reminder(s)';
      const body = t
        ? t('overdue.notificationBody')
        : 'Open Maloja Plana to review your reminders.';

      showLocalNotification(title, body, 'overdue-check');
    }
  } catch {
    // Silently fail — never break the app for notifications
  }
};

// ─── Notification preferences (stored locally) ─────────────
const PREF_KEY = 'or5_notification_prefs';

export const getNotificationPrefs = () => {
  try {
    return JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
  } catch {
    return {};
  }
};

export const saveNotificationPrefs = (prefs) => {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
    return true;
  } catch {
    return false;
  }
};
