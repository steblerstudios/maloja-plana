// ─── Handy-Test für die bewegte Kugelbahn ────────────────────────────────────
//
// Entscheid Stebler Studios 05.11.2026: «Erst Handy-Test». Dieses Skript liefert
// die zerlegte Kugelbahn (scripts/seiten/politsystem-bewegt.mjs) im lokalen WLAN
// aus — mit genau dem CSP-Kopf, den der Server live schickt (public/.htaccess).
// Was hier auf dem Handy läuft, läuft also auch live.
//
//   npm run handytest:kugelbahn          → Port 4331
//   PORT=5000 npm run handytest:kugelbahn
//
// Nur lesend, nichts wird geschrieben, nichts geht ins Internet. Mit Ctrl-C beenden.

import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { networkInterfaces } from 'node:os';
import { kugelbahnDateien, KUGELBAHN_BASIS } from './seiten/politsystem-bewegt.mjs';

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 4331;

// Den Live-Kopf aus public/.htaccess lesen statt abschreiben — so kann er nicht driften.
const htaccess = readFileSync(resolve(WURZEL, 'public', '.htaccess'), 'utf8');
const LIVE_CSP = htaccess.match(/^Header always set Content-Security-Policy "([^"]+)"/m)?.[1];
if (!LIVE_CSP) throw new Error('CSP-Kopf in public/.htaccess nicht gefunden');

const dateien = kugelbahnDateien();
const TYP = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8' };
const typ = (p) => TYP[p.split('.').pop()] || 'application/octet-stream';

const server = createServer((req, res) => {
  const pfad = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const kopf = { 'Content-Security-Policy': LIVE_CSP, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' };
  if (pfad === '/' || pfad === '/politsystem/bewegt') { res.writeHead(302, { Location: KUGELBAHN_BASIS }); return res.end(); }
  if (pfad.startsWith(KUGELBAHN_BASIS)) {
    const name = pfad.slice(KUGELBAHN_BASIS.length) || 'index.html';
    if (dateien[name]) { res.writeHead(200, { ...kopf, 'Content-Type': typ(name) }); return res.end(dateien[name]); }
  }
  // Schriften und Lizenzen aus public/, sonst nichts.
  if (pfad.startsWith('/fonts/') || pfad.startsWith('/licenses/')) {
    const ziel = normalize(resolve(WURZEL, 'public', '.' + pfad));
    if (ziel.startsWith(resolve(WURZEL, 'public') + sep) && existsSync(ziel)) {
      res.writeHead(200, { ...kopf, 'Content-Type': typ(ziel) });
      return res.end(readFileSync(ziel));
    }
  }
  res.writeHead(404, { ...kopf, 'Content-Type': TYP.txt });
  res.end('Nicht gefunden');
});

server.listen(PORT, '0.0.0.0', () => {
  const adressen = Object.values(networkInterfaces()).flat()
    .filter((a) => a && a.family === 'IPv4' && !a.internal).map((a) => a.address);
  console.log('\nKugelbahn-Handy-Test läuft. Handy ins selbe WLAN, dann öffnen:\n');
  for (const a of adressen) console.log(`  http://${a}:${PORT}${KUGELBAHN_BASIS}`);
  console.log(`\n  (auf diesem Mac: http://localhost:${PORT}${KUGELBAHN_BASIS})`);
  console.log('\nGeprüft wird mit dem Live-CSP-Kopf aus public/.htaccess. Beenden mit Ctrl-C.\n');
});
