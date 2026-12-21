# Maloja-Frontend · Aufräum-Bestand 21.12.2026

Gegen `origin/main` (e7f8ecfa, 06.12.2026) geprüft. Nur gelesen, nichts geändert.

## Zweige (102 lokal)

**In main enthalten, ohne Worktree (35) — lokal löschbar, Remote-Zweige bleiben:**
aufraeumen/tote-dateien, behoerden-nachzug-lokal, claude/ausbildung-arbeit-bauplan-05cc6f,
claude/matrix-befunde-31d273, docs/gesamtbefund-2026-11, feat/arbeit-bilder-ringe-sonne-uhr,
feat/arbeit-rechner-bilder, feat/behoerden-bauplan, feat/behoerden-gemeinde-tuer,
feat/budget-richtwert-haeuser, feat/datenstand-register, feat/franchise-thermometer,
feat/gruppe-e-rahmen-gestaltung, feat/instrumente-bilder-hoeher, feat/instrumente-formenlehre,
feat/kreditkarte-im-kapitel, feat/notfall-gesundheit-wie-wohnen, feat/passbild-stil,
feat/pflege-uebersicht, feat/versicherungen-wechselfrist, feat/werte-2027, feat/wohnen-haus-chalet,
feat/wohnen-mietzins-szene, feat/wohnen-zahl-regel, feature/sicherung-rueckweg, fix/bewegung-tokens,
fix/brief-vorschau-sandbox, fix/briefe-ablaeufe-adressen, fix/predeploy-befunde-2026-12-06,
fix/sicherung-wiederherstellen, fix/suchtaste-lupe-null, integration/f8-gesamt,
perf/startbuendel-luft, stage-welle5, vorschau/instrumente-alles
(Beleg: `git merge-base --is-ancestor` oder `git cherry origin/main` = 0 ungemergte Patches.)

**Bleiben:** alle Zweige mit offener PR; die Vorgänger-Zweige der offenen Erklärseiten-PRs
(claude/erklaer-*-<hash>, sicherung/*, claude/admiring-haibt, vigorous-babbage, feature/muster-schwester-apps)
— sie tragen eigene, nirgends sonst enthaltene Commits; erst nach Merge der Nachfolger prüfen.
Ebenso geschlossene, ungemergte PR-Zweige (Ideen/Proben) und `geparkt/*`, `gerettet/*`.

## Worktrees (27)

- Weg möglich: `.claude/worktrees/suche-umlaute` (fix/suche-umlaute, PR #945 gemergt, sauber, 67 MB);
  `_werkbank/bugs-nachfuehren` (PR #944 gemergt, sauber, 52 MB; liegt ausserhalb `.claude/worktrees`).
- Zwei verwaiste Einträge (Ordner im Scratchpad existieren nicht mehr): `schulden-pr`, `vorschau` → `git worktree prune`.
- `deps-entwicklung`: Zweig in main enthalten, aber `package-lock.json` geändert (10 Zeilen) → Sophie entscheidet.
- Alle anderen: offene PR oder aktive Arbeit ohne PR (elastic-noyce, jovial-mayer, erklaer-schulden-dd5931,
  erklaer-stipendien, matrix-befunde, erklaer-aufenthalt, erklaer-mieten) → bleiben.
- `werte-2027-jahreswechsel` (PR #960): nicht angefasst.

## Code und Doku (ordnungshueter)

Sicher: `test-results/` nicht in `.gitignore`; ungenutzte Importe/Variablen in AblaufSchale.jsx,
KVGLeistungen.jsx, KVGWechsel.jsx und 3 Tests; tote Verweise auf `docs/archive/` in HARNESS_PLAN.md,
AGENT_MANIFEST.md, future-features.md.
Wahrscheinlich: `src/FinanzUebersicht.jsx` (nur noch von 14 Tests gehalten); ABLAEUFE.md:95/194 nennt sie noch;
`git-sync.sh` (merged `dev`, das es nicht gibt); KUHGLOCKE_IMPLEMENTATION_NOTE.md (sagt «nicht implementiert»);
~12 ungenutzte Exporte; 121 Alt-Schlüssel nur in `rm.js`.
Unsicher / bleibt: *_DATA_SOURCE-Konstanten, crypto/vault.js, iconInventar.js, rechtsregeln.js, Münz-SVGs,
~115 i18n-Kandidaten, PROMPT.md-Zahlen veraltet.

## Stand nach dem Durchgang (21.12.2026, 16:45)

- Umgesetzt auf `aufraeumen/reste-2026-12` (b9fdb0a6): Kleinkram und zwei Notizen archiviert.
- Gesichert: ungesicherte Lockfile-Änderung aus `deps-entwicklung` → Zweig `deps/entwicklung-nachzug-2026-12` (d10187bc), ungetestet.
- **Offen, wartet auf Sophie:** 35 gemergte Zweige und 2 gemergte Worktrees entfernen.
- **Notiert, nicht angefasst:** 121 rm-Altschlüssel, ~12 ungenutzte Exporte, `FinanzUebersicht.jsx` (14 Tests umziehen).
  Das sind Reste von bereits Ersetztem, keine fehlenden Funktionen.
