import { defineConfig, configDefaults } from 'vitest/config';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ersteBilder, kernPfade, teilen } from './scripts/i18nKern.mjs';

// ─── PWA: Cache-Name an Bundle-Hash koppeln ────────────────────────────────
// Ersetzt '__BUILD_HASH__' in der ausgelieferten sw.js (im Ausgabeordner, auch mit
// --outDir) durch den Hash des Entry-Bundles (z. B. index-1fb26e10.js → 1fb26e10). Dadurch ändern sich die
// sw.js-Bytes bei jedem Deploy garantiert → der Browser erkennt das SW-Update
// zuverlässig → activate räumt den alten Cache. Kein manuelles Hochzählen mehr.
// Zero-deps (nur node:fs/node:path), läuft nur beim Build.
function stampServiceWorkerCacheVersion() {
  let buildHash = '';
  let outDir = '';
  return {
    name: 'maloja-stamp-sw-cache-version',
    apply: 'build',
    configResolved(config) {
      // K66: build.outDir ist relativ zu root (oder absolut) — nicht fest 'dist'.
      outDir = path.resolve(config.root, config.build.outDir);
    },
    generateBundle(_options, bundle) {
      const entry = Object.values(bundle).find((c) => c.type === 'chunk' && c.isEntry);
      // Seit Vite 5 ist der Hash base64url (A–Z, a–z, 0–9, _ und -), immer 8 Zeichen.
      // Vorher nur [a-z0-9] — das träfe ein «-» im Hash nicht und fiele still auf den
      // Zeitstempel zurück. Darum: genau die letzten 8 Zeichen vor «.js».
      const match = entry?.fileName.match(/-([A-Za-z0-9_-]{8})\.js$/);
      // Fallback: falls kein Hash im Namen (unerwartet), Zeitstempel — nie leer lassen.
      buildHash = match ? match[1] : Date.now().toString(36);
    },
    closeBundle() {
      const swPath = path.join(outDir, 'sw.js');
      if (!fs.existsSync(swPath)) return;
      const src = fs.readFileSync(swPath, 'utf8');
      if (!src.includes('__BUILD_HASH__')) return;
      fs.writeFileSync(swPath, src.replaceAll('__BUILD_HASH__', buildHash));
    },
  };
}

// ─── Sprachen in Kern und Rest teilen ─────────────────────────────────────
// `virtual:sprache/de-kern` und `-rest` entstehen aus src/i18n/de.js (scripts/i18nKern.mjs).
// Die fünf Sprachdateien bleiben die eine Quelle, die Paritätstests lesen sie unverändert.
function spracheTeilen() {
  const PRAEFIX = 'virtual:sprache/';
  const quelle = (sprache) => path.resolve(__dirname, 'src/i18n', `${sprache}.js`);
  const lese = async (datei) => (await import(`${pathToFileURL(datei)}?v=${fs.statSync(datei).mtimeMs}`)).default;
  return {
    name: 'maloja-sprache-teilen',
    resolveId: (id) => (id.startsWith(PRAEFIX) ? `\0${id}` : null),
    async load(id) {
      if (!id.startsWith(`\0${PRAEFIX}`)) return null;
      const [sprache, teil] = id.slice(PRAEFIX.length + 1).split('-');
      this.addWatchFile(quelle(sprache));
      const pfade = kernPfade(ersteBilder(path.resolve(__dirname, 'src')), await lese(quelle('de')));
      const geteilt = teilen(await lese(quelle(sprache)), pfade);
      return `export default ${JSON.stringify(geteilt[teil])};`;
    },
  };
}

export default defineConfig({
  base: process.env.BASE_URL || '/',
  plugins: [react(), stampServiceWorkerCacheVersion(), spracheTeilen()],
  server: {
    port: Number(process.env.PORT) || 5174,
    strictPort: true,
    host: '127.0.0.1',
    open: false,
  },
  test: {
    // `.claude/worktrees/*` sind vollstaendige Arbeitskopien des Repos. Sie sind
    // via .gitignore aus git raus, aber vitest kennt .gitignore nicht — ohne
    // dieses Exclude zaehlt `npm test` die Tests jeder offenen Parallel-Sitzung
    // mit (Zahlen vervielfacht, fremde halbfertige Branches faerben das
    // Ergebnis rot). Das Deploy-Gate muss nur diesen Arbeitsbaum messen.
    // `e2e/` ist der Browser-Rundgang (Playwright, `npm run e2e`) — eigener Runner, nicht vitest.
    exclude: [...configDefaults.exclude, '**/.claude/**', 'e2e/**'],
    // Feste Test-Uhr (22.10.2026), sonst wird die Suite am 1.1.2027 rot.
    setupFiles: ['./src/__tests__/festeUhr.setup.js'],
    // Zeitgrenze 30 s statt 5 s (Verbesserungen B2, 06.11.2026). Gemessen: unter normaler Last braucht kein
    // Test über 2 s (langsamster 1,8 s); mit drei gleichzeitigen Läufen auf demselben Mac liefen 8–10 Tests
    // in die 5 s, jedes Mal andere — vor allem die, die grosse Module erst im Test laden (fünf Sprachdateien,
    // ganze Ansichten). Vorher bekamen einzelne Tests je einzeln 20 000 / 30 000 ms nachgerüstet (22 Stellen);
    // die bleiben, diese Grenze macht den Rest der Suite gleich robust. Ein echter Hänger fällt weiter auf, nur später.
    testTimeout: 30_000,
    hookTimeout: 30_000,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react-dom') || id.includes('node_modules/react/')) return 'vendor';
          if (id.includes('data/plzGemeinde')) return 'plzGemeinde';
          if (id.includes('data/praemienDetail')) return 'praemienDetail';
        },
      },
    },
  },
});
