// Wohin ein Weg von einer öffentlichen Seite in die App führt: eine Quelle für alle Seiten.
// Benutzt von scripts/build-seiten.mjs («Beispiel ansehen») und scripts/seiten/kantonsatlas.mjs
// (der Weg unter jeder Karte, Brückenstück 09.11.2026). Ändert sich die Adresse der App, hier ändern.
// Das Beta-Tor lässt die Adresse durch — nach «Ohne Code ausprobieren» steht man dort, mit Code ebenso.
export const appAnsicht = (view) => `/app/#/${view}`;
// Dieselbe Ansicht, aber ohne Zugangscode direkt im Beispiel (src/BetaGate.jsx, beispielAusAdresse: der Zusatz
// fällt sofort weg, der Anker bleibt). Wer Zugang hat, bekommt die eigene App. Seit «App nach /app/» (#776/#779)
// zeigen beide direkt auf /app/; alte Links auf / leitet /weiterleitung.js weiter.
export const appBeispiel = (view) => `/app/?beispiel#/${view}`;
// Die Startseite einer Sprache führt ins Beispiel in dieser Sprache (Gruppe E, H1, 11.11.2026): `lang` stellt die
// App um (src/i18n/index.js), `beispiel` öffnet das Beispiel ohne Code. Vorher stand hier nur `/?lang=xx`, und der
// Knopf «… ohne Zugangscode» endete vor dem Beta-Tor.
export const appBeispielSprache = (code) => `/app/?lang=${code}&beispiel`;

// Ein Knopf je Teil (Entscheid Stebler Studios 06.12.2026, Konzept «Krank oder verunfallt», Abschnitt d):
// Ein Abschnitt einer Erklärseite kann `app: { ansicht: 'kvg', text: 'Franchise im Blick' }` tragen. Dann steht
// in seiner Wegleiste ein Weg direkt in diese App-Ansicht, im Beispiel ohne Zugangscode (wie «Beispiel ansehen»).
// Der Text sagt, was man dort tun kann; «In der App» davor sagt, dass man die Seite verlässt.
// Ziele nur aus VALID_VIEWS (src/utils/hashRouter.js), keine Umleitungen — geprüft im Wächter
// src/__tests__/erklaerseiteAppKnoepfe.test.js, weil hashRouter.js im Bau (Node) nicht ladbar ist.
// `esc` kommt vom Bau, damit hier nicht eine zweite Maskierung entsteht.
// Ein Teil kann auch mehrere Wege tragen (/mieten/, zwei Abläufe): dann eine Liste solcher Einträge.
// «In der App» steht in der Sprache der Seite, weil /mieten/ die Wege auch in den Übersetzungen hat.
const WEG_WO = { de: 'In der App', fr: 'Dans l’app', it: 'Nell’app', en: 'In the app', rm: 'En l’app' }; // TODO(rm): provisorisch — Gegenlese
export function appWeg(app, esc, wo, sprache = 'de') {
  if (Array.isArray(app) && app.length) return app.map((a) => appWeg(a, esc, wo, sprache)).join('');
  if (!WEG_WO[sprache]) throw new Error(`${wo}: kein Wort für «In der App» in «${sprache}»`);
  if (!app || typeof app !== 'object' || !/^[a-z]+$/.test(app.ansicht || '') || !String(app.text || '').trim()) {
    throw new Error(`${wo}: «app» braucht { ansicht: 'kleinbuchstaben', text: '…' }, bekommen: ${JSON.stringify(app)}`);
  }
  return `<a class="weg weg-app" href="${appBeispiel(app.ansicht)}"><span aria-hidden="true">→</span> ` +
    `<span class="weg-wo">${WEG_WO[sprache]}</span> ${esc(app.text)}</a>`;
}
