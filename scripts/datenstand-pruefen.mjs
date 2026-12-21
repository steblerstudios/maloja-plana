// Datenstand prüfen — mit ECHTER Uhr, für das Vortor (/maloja-predeploy) und den Werte-Wechsel im Dezember.
//
//   node scripts/datenstand-pruefen.mjs              → Tabelle aller Datensätze, Exit 0/1/2
//   node scripts/datenstand-pruefen.mjs --stichtag 2027-01-02   → so, als wäre heute dieser Tag
//
// Exit 0 = ✅ alles aktuell.
// Exit 1 = ⚠️ mindestens ein Datensatz abgelaufen oder läuft in ≤ 45 Tagen ab → nachsehen, ob es neue
//          Werte gibt (maloja-swiss-facts), dann in der Datendatei nachtragen. Kein Blocker — aber vor
//          dem Deploy entscheiden lassen (gleiches Muster wie build-sl-preise.mjs --pruefen).
// Exit 2 = ⚠️ ein Datensatz liess sich nicht lesen → «keine Aussage», nie als «aktuell» melden.
//
// Warum nicht in der Testsuite: Die Suite läuft auf fester Uhr (src/__tests__/festeUhr.setup.js),
// damit am 1.1. nicht jeder Commit rot wird. Die Frist gehört ins Vortor, nicht in den Commit-Hook.
// Regel und Register: src/data/datenstand.js.

import { DATENSAETZE, datenstandBericht, BALD_TAGE } from '../src/data/datenstand.js';

const i = process.argv.indexOf('--stichtag');
const stichtag = i > 0 ? new Date(process.argv[i + 1] + 'T12:00:00') : new Date();
if (!Number.isFinite(stichtag.getTime())) {
  console.error('Stichtag unlesbar: ' + process.argv[i + 1]);
  process.exit(2);
}

const zeilen = await datenstandBericht(stichtag, DATENSAETZE);
const ZEICHEN = { abgelaufen: '🔴', bald: '⚠️ ', aktuell: '✅', fehler: '❓' };
const ORDNUNG = { fehler: 0, abgelaufen: 1, bald: 2, aktuell: 3 };
zeilen.sort((a, b) => ORDNUNG[a.status] - ORDNUNG[b.status] || (a.tage ?? 0) - (b.tage ?? 0) || a.id.localeCompare(b.id));

const tag = stichtag.toISOString().slice(0, 10);
console.log(`Datenstand am ${tag} — ${zeilen.length} Datensätze (Regel: Jahr X bis 31.12.X prüfen, «bald» = ≤ ${BALD_TAGE} Tage)\n`);
for (const z of zeilen) {
  if (z.status === 'fehler') {
    console.log(`${ZEICHEN.fehler} ${z.name} — nicht lesbar: ${z.fehler}  (${z.datei})`);
    continue;
  }
  const stand = z.stand ? 'Stand ' + z.stand : 'abgedeckt bis ' + z.abgedecktBis;
  const frist = z.status === 'abgelaufen' ? `seit ${-z.tage} Tagen abgelaufen` : `prüfen bis ${z.pruefenBis} (${z.tage} Tage)`;
  console.log(`${ZEICHEN[z.status]} ${z.name} — ${stand}, ${frist}  (${z.datei})`);
}

const zahl = (s) => zeilen.filter((z) => z.status === s).length;
console.log(`\n${zahl('aktuell')} aktuell · ${zahl('bald')} bald · ${zahl('abgelaufen')} abgelaufen · ${zahl('fehler')} nicht lesbar`);
process.exit(zahl('fehler') > 0 ? 2 : zahl('abgelaufen') + zahl('bald') > 0 ? 1 : 0);
