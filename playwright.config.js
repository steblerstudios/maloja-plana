// Browser-Rundgang (Architektur-Durchsicht 29.11.2026): der einzige Test, der die App wirklich in einem
// Browser startet — Navigation, Umleitungen, nachgeladene Ansichten. Die Vitest-Suite läuft in Node und
// sieht davon nichts. Start: `npm run e2e` (startet selbst einen Vite-Dev-Server auf Port 5175, damit ein
// laufender `npm run dev` auf 5174 nicht stört). Chromium einmalig: `npx playwright install chromium`.
import { defineConfig, devices } from '@playwright/test';

const PORT = 5175;

export default defineConfig({
  testDir: './e2e',
  // Ein Teil geht ein Viertel der Seiten nacheinander durch: normal 3–4 Min., unter Last (direkt nach der
  // Vitest-Suite, gemessen 29.11.2026) über 5. Die Grenze fängt Hänger, nicht langsame Maschinen.
  timeout: 10 * 60 * 1000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 4,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: `http://127.0.0.1:${PORT}/`,
    locale: 'de-CH',
    timezoneId: 'Europe/Zurich',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npx vite',
    env: { PORT: String(PORT) },
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
