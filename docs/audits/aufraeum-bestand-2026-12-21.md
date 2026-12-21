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
- `deps-entwicklung`: Zweig in main enthalten, aber `package-lock.json` geändert (10 Zeilen) → Stebler Studios entscheidet.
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
- 35 gemergte Zweige und 2 Worktrees: auf Ja von Stebler Studios entfernt, siehe unten.
- **Notiert, nicht angefasst:** 121 rm-Altschlüssel, ~12 ungenutzte Exporte, `FinanzUebersicht.jsx` (14 Tests umziehen).
  Das sind Reste von bereits Ersetztem, keine fehlenden Funktionen.

## Entfernt am 21.12.2026 (auf Ja von Stebler Studios)

Vor dem Löschen einzeln gegen `origin/main` geprüft (`git cherry` = 0, kein Worktree).
Wiederherstellen: `git branch <name> <hash>` oder aus `origin/<name>`, die Remote-Zweige auf GitHub sind unberührt.

| Zweig | Commit |
|---|---|
| `aufraeumen/tote-dateien` | `ea96a17c` |
| `behoerden-nachzug-lokal` | `db7f5c4e` |
| `claude/ausbildung-arbeit-bauplan-05cc6f` | `95da8be9` |
| `claude/matrix-befunde-31d273` | `e7f8ecfa` |
| `docs/gesamtbefund-2026-11` | `f21b1177` |
| `feat/arbeit-bilder-ringe-sonne-uhr` | `8ed5f881` |
| `feat/arbeit-rechner-bilder` | `69180f27` |
| `feat/behoerden-bauplan` | `f9278e6a` |
| `feat/behoerden-gemeinde-tuer` | `c65aee1c` |
| `feat/budget-richtwert-haeuser` | `f6416a09` |
| `feat/datenstand-register` | `2c6eb368` |
| `feat/franchise-thermometer` | `9918678e` |
| `feat/instrumente-bilder-hoeher` | `f699b314` |
| `feat/instrumente-formenlehre` | `0930ac1a` |
| `feat/kreditkarte-im-kapitel` | `4fa98924` |
| `feat/notfall-gesundheit-wie-wohnen` | `00fe54b5` |
| `feat/passbild-stil` | `abe8b516` |
| `feat/pflege-uebersicht` | `48025642` |
| `feat/versicherungen-wechselfrist` | `66a40ab9` |
| `feat/werte-2027` | `76e6e945` |
| `feat/wohnen-haus-chalet` | `1b7951b2` |
| `feat/wohnen-mietzins-szene` | `c5e370eb` |
| `feat/wohnen-zahl-regel` | `a2b6baa6` |
| `feature/sicherung-rueckweg` | `7552b672` |
| `fix/bewegung-tokens` | `bdc1275b` |
| `fix/brief-vorschau-sandbox` | `9ea77b1e` |
| `fix/briefe-ablaeufe-adressen` | `aebf9478` |
| `fix/predeploy-befunde-2026-12-06` | `b72a99c1` |
| `fix/sicherung-wiederherstellen` | `73421e8f` |
| `fix/suchtaste-lupe-null` | `f8e16820` |
| `perf/startbuendel-luft` | `5d9a5417` |
| `vorschau/instrumente-alles` | `bf818611` |
| `fix/suche-umlaute` (mit Worktree) | `b6d63127` |
| `docs/bugs-nachfuehren` (mit Worktree `_werkbank/bugs-nachfuehren`) | `59a93b6e` |

Bewusst **stehen gelassen**, obwohl inhaltlich in main: `feat/gruppe-e-rahmen-gestaltung`, `integration/f8-gesamt`, `stage-welle5`. Sie bestehen nur aus Zusammenführ-Commits, die Konfliktlösungen tragen könnten, die `git cherry` nicht sieht.

Ausserdem zwei verwaiste Worktree-Einträge bereinigt (`schulden-pr`, `vorschau`, Ordner existierten nicht mehr).
