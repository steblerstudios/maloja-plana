// Rundgang durch alle Seiten und Umleitungen — im echten Browser.
//
// Die Liste kommt aus der App selbst (src/utils/hashRouter.js: VALID_VIEWS, UMLEITUNGEN), geladen über
// den Vite-Dev-Server. Keine eigene Seitenliste hier: eine neue Seite ist automatisch mit dabei.
//
// Je Seite: Adresse aufrufen, neu laden, warten bis alles nachgeladen ist. Rot, wenn
//   • ein unbehandelter Fehler fällt (pageerror) oder eine Ansicht abstürzt ('[Maloja Plana] View error',
//     main.jsx ViewErrorBoundary / ErrorBoundary),
//   • eine gültige Seite still auf die Übersicht zurückfällt (Adresse geändert),
//   • eine Umleitung nicht am Ziel landet oder ihre Sprungmarke fehlt.
// Andere Konsolen-Fehler werden gesammelt und am Ende angehängt, machen den Test aber nicht rot
// (React-Entwicklungswarnungen laufen auch über console.error).
//
// Stand: leeres Profil (erster Start). Beta-Tor, Einführung und Tour sind übersprungen.
import { test, expect } from '@playwright/test';

const ABSTURZ = /\[Maloja Plana\] View error|Maloja Plana.*crash|Uncaught/i;

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('or5_beta_access', 'true');
    localStorage.setItem('or5_onboarding_done', 'true');
    localStorage.setItem('or5_tour_done', 'true');
    localStorage.setItem('or5_lang', 'de');
  });
});

async function seitenListe(page) {
  await page.goto('/');
  return page.evaluate(async () => {
    const r = await import('/src/utils/hashRouter.js');
    const { CHAPTER_KEYS } = await import('/src/config/constants.js');
    return { views: [...r.VALID_VIEWS], umleitungen: r.UMLEITUNGEN, kapitel: CHAPTER_KEYS.length };
  });
}

async function besuche(page, hash) {
  const fehler = [];
  const konsole = [];
  const aufFehler = (e) => fehler.push('pageerror: ' + e.message);
  const aufKonsole = (m) => {
    if (m.type() !== 'error') return;
    const t = m.text();
    if (ABSTURZ.test(t)) fehler.push('absturz: ' + t.slice(0, 300));
    else konsole.push(t.slice(0, 200));
  };
  page.on('pageerror', aufFehler);
  page.on('console', aufKonsole);
  await page.goto('/' + hash);
  await page.reload();
  await page.waitForLoadState('networkidle');
  // Nachgeladene Ansicht: kurz Luft für React.lazy und springeZuAnker (bis 2 s).
  await page.waitForTimeout(400);
  const adresse = await page.evaluate(() => window.location.hash);
  // Eine Ansicht, die gar nichts zeigt (z. B. fehlt in ANSICHTEN), wirft keinen Fehler. Text zählen reicht nicht:
  // die Leistungs-Zeile unten im Hauptbereich steht immer da (gemessen 29.11.2026). Darum: mindestens eine
  // Überschrift im Hauptbereich — jede Ansicht hat eine, die leere hat keine.
  const inhalt = await page.evaluate(() => document.querySelectorAll('#mp-main h1, #mp-main h2, #mp-main h3').length);
  page.off('pageerror', aufFehler);
  page.off('console', aufKonsole);
  return { fehler, konsole, adresse, inhalt };
}

// Vier Teile laufen parallel (je ein Browser, derselbe Dev-Server): ~1,5 statt 6 Minuten.
// `RUNDGANG_NUR=kreditkarte,tax npm run e2e` geht nur diese Seiten durch (Fehlersuche).
const TEILE = 4;
const NUR = (process.env.RUNDGANG_NUR || '').split(',').map((s) => s.trim()).filter(Boolean);
test.describe.configure({ mode: 'parallel' });

for (let teil = 0; teil < TEILE; teil++) {
test(`Teil ${teil + 1}/${TEILE}: jede Seite und jede Umleitung lädt ohne Absturz und landet am richtigen Ort`, async ({ page }, info) => {
  const { views, umleitungen, kapitel } = await seitenListe(page);
  expect(views.length).toBeGreaterThan(50);

  const probleme = [];
  const nebenbei = [];
  const alle = [];
  for (const v of views) {
    if (v === 'chapter') continue; // ohne Index — die Kapitel kommen unten einzeln
    alle.push({ hash: '#/' + v, view: v });
  }
  for (let i = 0; i < kapitel; i++) alle.push({ hash: '#/chapter/' + i, view: 'chapter' });
  const gefiltert = NUR.length ? alle.filter((z) => NUR.includes(z.view) || NUR.includes(z.hash.slice(2))) : alle;
  const ziele = gefiltert.filter((_, i) => i % TEILE === teil);

  for (const z of ziele) {
    const { fehler, konsole, adresse, inhalt } = await besuche(page, z.hash);
    for (const f of fehler) probleme.push(`${z.hash}: ${f}`);
    if (inhalt === 0) probleme.push(`${z.hash}: keine Überschrift im Hauptbereich — Ansicht zeigt nichts`);
    for (const k of konsole) nebenbei.push(`${z.hash}: ${k}`);

    const u = umleitungen[z.view];
    if (u) {
      const erwartet = u.view === 'chapter' && u.chapterIndex != null ? `#/chapter/${u.chapterIndex}` : '#/' + u.view;
      if (adresse !== erwartet) probleme.push(`${z.hash}: Umleitung landet auf ${adresse || '(leer)'} statt ${erwartet}`);
      if (u.anker && (await page.locator('#' + u.anker).count()) === 0) {
        probleme.push(`${z.hash}: Sprungmarke #${u.anker} fehlt auf ${adresse}`);
      }
    } else if (adresse !== z.hash) {
      probleme.push(`${z.hash}: Adresse wurde zu ${adresse || '(leer)'} — Seite fällt zurück`);
    }
  }

  if (nebenbei.length) {
    await info.attach('konsolen-fehler.txt', { body: [...new Set(nebenbei)].join('\n'), contentType: 'text/plain' });
  }
  console.log(`Rundgang Teil ${teil + 1}: ${ziele.length} Adressen, ${probleme.length} Probleme, ${new Set(nebenbei).size} weitere Konsolen-Fehler`);
  expect(probleme, probleme.join('\n')).toEqual([]);
});
}
