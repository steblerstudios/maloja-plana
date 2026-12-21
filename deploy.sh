#!/usr/bin/env bash
# ─── Lokaler Deploy zu Infomaniak (malojaplana.ch) via SFTP ──────────────────
#
# Von einem Rechner mit erlaubter IP ausführen (z.B. dem Mac von Stebler Studios). Infomaniak
# blockt FTP/SSH von GitHub-CI-Rechenzentren per IP-Filter → der Auto-Deploy
# in GitHub Actions funktioniert nicht, ein lokaler Upload schon.
#
# Nutzung:
#   bash deploy.sh                      # PRODUKTION: deployt den 'main'-Stand nach malojaplana.ch
#   bash deploy.sh --stage              # STAGE/Vorschau: deployt den aktuellen Branch nach stage.malojaplana.ch
#   SFTP_PASSWORD='…' bash deploy.sh    # Passwort aus Umgebungsvariable
#   ALLOW_ANY_BRANCH=1 bash deploy.sh   # Notfall: PRODUKTION aus einem anderen Branch deployen
#   SKIP_BACKUP=1 bash deploy.sh        # Rollback-Backup der Live-Version gar nicht erst versuchen
#   DEPLOY_OHNE_BACKUP=1 bash deploy.sh # Notfall: trotz fehlgeschlagenem/leerem Backup hochladen
#   DEPLOY_OHNE_MARKE=1 bash deploy.sh  # Notfall: PRODUKTION ohne Freigabe-Marke (.maloja/predeploy-ok)
#
# Das Rollback-Backup ist ein GATE: schlägt es fehl oder bleibt es leer, bricht der
# Deploy ab, BEVOR etwas hochgeht. Ohne Rückfallpunkt gäbe es keinen Weg zurück.
#
# Voraussetzungen: node/npm + lftp  (lftp installieren: brew install lftp)
# Das Passwort wird NIE in der Datei/im Repo gespeichert.
# Ausführlicher Ablauf + Rollback-Anleitung: siehe RELEASE.md.
#
# ─── STAGE-Umgebung ──────────────────────────────────────────────────────────
# `--stage` spiegelt denselben Build nach stage.malojaplana.ch statt auf die
# echte Domain. Zweck (GitHub Flow): einen Feature-Branch-Stand live
# gegenprüfen, BEVOR er über PR feat→main auf die Produktion geht. Die Stage
# ist wegwerfbar und übernimmt die Integrations-Rolle — es gibt keinen 'dev'.
# Unterschiede zur Produktion:
#   • deployt aus JEDEM Branch (typisch 'feat/…') — keine main-/origin-Sperre
#   • kein Rollback-Backup (Stage ist wegwerfbar)
#   • eigenes Remote-Ziel + eigene Abschluss-URL
#   • alle Seiten «noindex, nofollow» (nie in Suchmaschinen)
# Einmalige Voraussetzung (Infomaniak-Panel, Stebler Studios): Subdomain
# stage.malojaplana.ch anlegen. Deren Docroot-Pfad unten als STAGE_REMOTE_DIR
# setzen (aus dem Panel ablesen). Zugriffsschutz übernimmt das In-App-BetaGate.
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

# ─── Modus wählen: Produktion (default) oder Stage ───
STAGE=0
for arg in "$@"; do
  case "$arg" in
    --stage) STAGE=1 ;;
    *) echo "✗ Unbekanntes Argument: $arg  (erlaubt: --stage)"; exit 1 ;;
  esac
done

# Verbindungs-Details (Host/User/Server-Pfade) gehören nicht ins öffentliche Repo.
# Sie kommen aus Umgebungsvariablen ODER der lokalen, nicht eingecheckten Datei
# .deploy.local (Vorlage: .deploy.local.example). Die Platzhalter unten sind nur
# Fallback/Struktur — der echte Deploy läuft über .deploy.local auf dem lokalen Mac.
[ -f "$(dirname "$0")/.deploy.local" ] && . "$(dirname "$0")/.deploy.local"

SFTP_HOST="${SFTP_HOST:-DEIN-HOST.ftp.example.com}"
SFTP_USER="${SFTP_USER:-DEIN-USER}"
REMOTE_DIR="${REMOTE_DIR:-/home/clients/DEIN-KLIENT-HASH/sites/malojaplana.ch/}"
# Docroot der Stage-Subdomain — Pfad aus dem Infomaniak-Panel ablesen und in
# .deploy.local (oder per Umgebungsvariable STAGE_REMOTE_DIR) setzen.
STAGE_REMOTE_DIR="${STAGE_REMOTE_DIR:-/home/clients/DEIN-KLIENT-HASH/sites/stage.malojaplana.ch/}"

if [ "$STAGE" = "1" ]; then
  TARGET_DIR="$STAGE_REMOTE_DIR"
  TARGET_URL="https://stage.malojaplana.ch"
  ENV_NAME="STAGE (Vorschau)"
else
  TARGET_DIR="$REMOTE_DIR"
  TARGET_URL="https://malojaplana.ch"
  ENV_NAME="PRODUKTION (live)"
fi

BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo '?')"

# ─── Release-Sicherheit: nur von 'main' deployen (= geprüfter, gemergter Stand) ──
# Grundsatz (GitHub Flow): Was live ist = 'main' = die "Reinversion". Auf einem
# Feature-Branch (feat/…) wird gebaut, über einen PR feat→main gemergt (CI grün),
# dann von 'main' deployt. Kein 'dev', kein Sync-back.
# Bewusster Ausweg (z.B. Notfall-Hotfix): ALLOW_ANY_BRANCH=1.
# Im Stage-Modus entfällt die Sperre bewusst — dort testet man ja gerade den
# Feature-Branch.
if [ "$STAGE" != "1" ]; then
  if [ "${ALLOW_ANY_BRANCH:-0}" != "1" ] && [ "$BRANCH" != "main" ]; then
    echo "✗ Du bist auf Branch '$BRANCH', nicht auf 'main'."
    echo
    echo "  So gibst du sauber eine Version raus:"
    echo "    1) PR feat→main mergen (grünes CI-Häkchen abwarten)"
    echo "    2) git checkout main && git pull"
    echo "    3) bash deploy.sh"
    echo
    echo "  Erst auf der Vorschau prüfen?          bash deploy.sh --stage"
    echo "  Nur im Notfall direkt aus '$BRANCH':  ALLOW_ANY_BRANCH=1 bash deploy.sh"
    exit 1
  fi

  # 'main' auf Stand mit der Cloud? (sonst würdest du eine veraltete Version live stellen)
  git fetch -q origin main 2>/dev/null || true
  if [ "${ALLOW_ANY_BRANCH:-0}" != "1" ] && [ -n "$(git rev-list HEAD..origin/main 2>/dev/null || true)" ]; then
    echo "✗ 'main' ist hinter 'origin/main'. Erst aktualisieren:  git pull"
    exit 1
  fi

  # ─── Freigabe-Marke: nur den Stand deployen, der das Vortor bestanden hat ──
  # /maloja-predeploy schreibt nach grünem Vortor den geprüften Commit in
  # .maloja/predeploy-ok (Zeile 1 = Hash, Zeile 2 = Zeit). Bis 10.11.2026 prüfte
  # das nur ein Claude-Hook (.claude/settings.json, PreToolUse) — im eigenen
  # Terminal griff das Tor nicht: der Deploy vom 10.11. lief 40 s VOR der Marke
  # (gleicher Commit, ohne Folgen). Jetzt prüft das Skript selbst, vor Passwort
  # und Build. Stage ist frei (dort testet man ja gerade).
  # Bewusster Ausweg im Notfall: DEPLOY_OHNE_MARKE=1.
  MARKE="$(head -n1 "$(dirname "$0")/.maloja/predeploy-ok" 2>/dev/null || true)"
  KOPF="$(git rev-parse HEAD 2>/dev/null || true)"
  if [ "$MARKE" != "$KOPF" ]; then
    if [ "${DEPLOY_OHNE_MARKE:-0}" = "1" ]; then
      echo "⚠️  DEPLOY_OHNE_MARKE=1 — ohne gültige Freigabe-Marke (HEAD ${KOPF:-?}), es wird trotzdem deployt."
    else
      echo "✗ Freigabe-Marke fehlt oder passt nicht zum Stand, der live gehen soll."
      echo "    HEAD:  ${KOPF:-?}"
      echo "    Marke: ${MARKE:-keine}  (.maloja/predeploy-ok)"
      echo
      echo "  Erst das Vortor laufen lassen (/maloja-predeploy). Es setzt die Marke,"
      echo "  wenn alles grün ist. Jeder Merge auf main macht sie wieder ungültig."
      echo
      echo "  Nur im Notfall ohne Marke:  DEPLOY_OHNE_MARKE=1 bash deploy.sh"
      exit 1
    fi
  fi
fi

command -v lftp >/dev/null 2>&1 || { echo "✗ lftp fehlt — installieren mit:  brew install lftp"; exit 1; }

# Host-Schlüssel nur bekannt annehmen, nie ungeprüft (sonst Man-in-the-Middle möglich).
# lftp läuft unten mit sftp:auto-confirm no: unbekannter oder geänderter Schlüssel = Abbruch.
if ! ssh-keygen -F "${SFTP_HOST}" >/dev/null 2>&1; then
  echo "✗ Host-Schlüssel für ${SFTP_HOST} fehlt in ~/.ssh/known_hosts."
  echo "  Einmalig:  ssh-keyscan ${SFTP_HOST} >> ~/.ssh/known_hosts"
  echo "  Dann den Fingerabdruck (ssh-keygen -lF ${SFTP_HOST}) mit dem Infomaniak-Panel vergleichen."
  exit 1
fi

if [ -z "${SFTP_PASSWORD:-}" ]; then
  read -r -s -p "SFTP-Passwort für ${SFTP_USER}@${SFTP_HOST}: " SFTP_PASSWORD
  echo
fi

COMMIT="$(git rev-parse --short HEAD 2>/dev/null || echo '?')"
STAMP="$(date +%Y%m%d-%H%M%S)"

echo "→ Ziel: ${ENV_NAME} — ${TARGET_URL}"

# ─── PII-Gate ────────────────────────────────────────────────────────────────
# Kein privater Name/Mail/Home-Pfad/Token in getrackten Dateien (öffentliches
# Repo). Läuft auch pro PR in CI (.github/workflows/ci.yml); hier zusätzlich als
# harter Netz vor jedem Upload. Bricht bei Fund ab (set -e). Doku: scripts/pii-scan.sh.
echo "→ PII-Scan…"
bash "$(dirname "$0")/scripts/pii-scan.sh"

echo "→ Build…  (Branch ${BRANCH}, Commit ${COMMIT})"
npm run build

# Die .htaccess auf dem Server wird von Hand gepflegt (Security-Header, HTTPS-Umleitung,
# Cache-Regeln inkl. K85 — Abschrift in public/.htaccess). Der Deploy darf sie nie
# überschreiben, darum fliegt die aus dem Build raus. (Früher stand hier «Infomaniak
# liefert 503 bei .htaccess, Header übers Panel» — am 25.09.2026 widerlegt: die Datei
# existiert, alle Header kommen aus ihr.)
echo "→ .htaccess aus dem Build entfernen…"
rm -f dist/.htaccess dist/app/.htaccess

# ─── Platzhalter auf der Wurzel darf nicht live (Plan «App nach /app/», PR 2) ─
# Seit dem Umzug liegt die App unter dist/app/, auf / steht die Website. Bis die
# Vorstellungsseite da ist (PR 3), ist dist/index.html nur eine Weiterleitung. Live
# hiesse das: malojaplana.ch zeigt Suchmaschinen nur noch eine Weiterleitung auf eine
# nicht indexierte App. Auf der Vorschau (--stage) ist sie erlaubt.
if [ "$STAGE" != "1" ] && grep -q 'data-platzhalter="uebergang"' dist/index.html 2>/dev/null; then
  echo "✗ dist/index.html ist noch der Platzhalter (Weiterleitung nach /app/)." >&2
  echo "  Produktion erst zusammen mit der Vorstellungsseite (PR 3). Vorschau: bash deploy.sh --stage" >&2
  exit 1
fi

# ─── sitemap.xml: lastmod auf den Tag des Deploys ────────────────────────────
# Von Hand gepflegt ist der Wert dreimal abgedriftet (zuletzt 20.09.2026: Sitemap
# sagte 17.09., ausgeliefert war der 20.09.). Ein falsches lastmod ist schlimmer
# als keines — Google lernt, dem Datum nicht zu trauen, und kommt seltener.
# Nur dist/ wird angefasst; public/sitemap.xml im Repo bleibt unberührt.
# Zurich, nicht UTC: ein Deploy um 00:30 MESZ soll den 20. tragen, nicht den 19.
if [ -f dist/sitemap.xml ]; then
  HEUTE=$(TZ=Europe/Zurich date +%F)
  # Ohne sed -i: dessen Syntax unterscheidet sich zwischen macOS und Linux.
  sed "s#<lastmod>[^<]*</lastmod>#<lastmod>${HEUTE}</lastmod>#g" \
    dist/sitemap.xml > dist/sitemap.xml.tmp && mv dist/sitemap.xml.tmp dist/sitemap.xml
  if grep -q "<lastmod>${HEUTE}</lastmod>" dist/sitemap.xml; then
    echo "→ sitemap lastmod → ${HEUTE}"
  else
    echo "✗ sitemap lastmod nicht gesetzt — <lastmod> fehlt in dist/sitemap.xml?" >&2
    exit 1
  fi
fi

# ─── version.json: welcher Commit ist live? ──────────────────────────────────
# Bis 23.09.2026 stand der ausgelieferte Commit nur in dieser Konsolen-Ausgabe. Alles,
# was danach «wie weit ist live hinter main» messen wollte, nahm den Release-Tag als
# Ersatz — und der wandert nur, wenn sich die Versionsnummer ändert. Folge: ein
# «Deploy-Rückstand» von 133 Commits, wo 4 waren, der während eines Deploys WUCHS.
# Jetzt liegt die Antwort an der Quelle: https://malojaplana.ch/version.json.
# `sauber: false` heisst: gebaut aus einem Arbeitsbaum mit ungespeicherten Änderungen —
# dann ist der Commit nur eine Annäherung, und das soll man sehen, nicht raten.
# Enthält nichts Persönliches: Commit-Hash und Version stehen ohnehin im öffentlichen Repo.
VOLL_COMMIT="$(git rev-parse HEAD 2>/dev/null || echo '')"
if [ -z "$(git status --porcelain 2>/dev/null)" ]; then SAUBER=true; else SAUBER=false; fi
cat > dist/version.json <<JSON
{
  "commit": "${VOLL_COMMIT}",
  "version": "$(node -p "require('./package.json').version" 2>/dev/null || echo '')",
  "branch": "${BRANCH}",
  "gebaut": "$(TZ=Europe/Zurich date +%Y-%m-%dT%H:%M:%S%z)",
  "sauber": ${SAUBER},
  "ziel": "${ENV_NAME}"
}
JSON
if node -e "const v=require('./dist/version.json'); if(!/^[0-9a-f]{40}\$/.test(v.commit)) process.exit(1)"; then
  echo "→ version.json → ${COMMIT} (sauber: ${SAUBER})"
else
  echo "✗ dist/version.json ungültig — kein Commit-Hash darin?" >&2
  exit 1
fi

# ─── SEO/GEO-Fundament-Gate ──────────────────────────────────────────────────
# Deterministischer Check über dist/ (analog /seo-geo Modus C, Stebler Studios):
# title/description/canonical/OG/JSON-LD + robots.txt/sitemap.xml müssen da sein.
# Maloja rendert clientseitig → KI-Crawler ohne JS sehen nur diese Hülle. Fehlt
# ein Pflicht-Baustein, bricht 'set -e' hier ab, BEVOR etwas hochgeht.
# Doku & Befund: docs/SEO_GEO.md
echo "→ SEO/GEO-Fundament prüfen…"
bash "$(dirname "$0")/scripts/check-seo.sh" dist

# ─── Stage: nie in Suchmaschinen ─────────────────────────────────────────────
# Befund 18.10.2026: stage.malojaplana.ch war öffentlich und trug «index, follow» —
# mit einem Stand vom 10.07. Wer über eine Suche dort landet, sieht womöglich
# überholte Beträge und Regeln. Darum bekommt jede HTML-Seite im Stage-Build
# «noindex, nofollow». robots.txt bleibt offen: eine gesperrte Seite kann Google
# nicht lesen und sähe das noindex nie. Ersetzt keinen Zugriffsschutz (Passwort im
# Infomaniak-Panel) — es hält die Vorschau nur aus den Suchergebnissen.
# Nach dem SEO-Gate, weil dieses den Produktions-Build prüft; Gate unten: bleibt
# eine Seite indexierbar, geht nichts hoch.
if [ "$STAGE" = "1" ]; then
  echo "→ Stage: alle Seiten auf noindex…"
  find dist -name '*.html' -exec perl -pi -e 's#<meta name="robots" content="[^"]*">#<meta name="robots" content="noindex, nofollow">#g' {} +
  OFFEN="$(find dist -name '*.html' -exec grep -L '<meta name="robots" content="noindex, nofollow">' {} + || true)"
  if [ -n "$OFFEN" ]; then
    echo "✗ Stage-Seiten ohne noindex — nichts hochgeladen:" >&2
    echo "$OFFEN" >&2
    exit 1
  fi
fi

# ─── Rollback-Sicherung: aktuelle Live-Version sichern, BEVOR sie überschrieben wird ──
# Spiegelt den aktuellen Remote-Stand nach ./.deploy-backups/<zeit>/ (gitignored).
# Zurückrollen: den gesicherten Ordner wieder hochspielen (siehe RELEASE.md → Rollback).
# Im Stage-Modus kein Backup: die Vorschau ist wegwerfbar, es gibt nichts zu retten.
#
# GATE (seit 14.09.2026): Schlägt das Spiegeln fehl ODER bleibt der Backup-Ordner
# leer, bricht der Deploy hier ab — die Live-Version wird nicht angefasst.
# Vorher lief der Deploy nach einem gescheiterten Backup einfach weiter („⚠️ …
# läuft trotzdem weiter"). Am 14.09.2026 scheiterte das Backup mit «Login
# incorrect»; der Upload scheiterte damals zufällig am selben Fehler. Bei einer
# anderen Ursache (Netz, Timeout, falscher/leerer REMOTE_DIR) wäre die
# Live-Version ohne Rücksprung überschrieben worden. Ein leeres Backup ist kein
# Backup. Bewusster Ausweg, nur auf ausdrücklichen Zuruf: DEPLOY_OHNE_BACKUP=1.
if [ "${SKIP_BACKUP:-0}" != "1" ] && [ "$STAGE" != "1" ]; then
  BACKUP_DIR="./.deploy-backups/${STAMP}"
  mkdir -p "$BACKUP_DIR"
  echo "→ Rollback-Backup der aktuellen Live-Version nach ${BACKUP_DIR}…"
  # Passwort via Umgebungsvariable (LFTP_PASSWORD + --env-password), NICHT im
  # Befehlstext — so können Sonderzeichen (Komma, ", \, $ …) nichts zerbrechen.
  # net:max-retries begrenzt: bei Verbindungsproblemen gibt das Backup auf,
  # statt endlos „Verbinde…" zu schleifen — und läuft dann ins Gate unten.
  #
  # 🛑 --exclude-glob .ftpquota (20.09.2026). Der Infomaniak-Server FÜHRT diese Datei auf,
  # gibt sie aber nicht heraus. lftp beendet das Spiegeln deshalb mit Fehlercode — und das
  # Gate unten warf daraufhin einen VOLLSTÄNDIGEN Rückfallpunkt (39 Dateien) weg und brach
  # den Deploy ab. Der Fehler war echt, die Folgerung falsch.
  #
  # Bewusst hier und nicht am Gate: das Gate weich zu machen («ein paar Fehler sind ok»)
  # hätte es beim nächsten ECHTEN Fehler wertlos gemacht. Stattdessen verschwindet die eine
  # Ursache, die nachweislich nichts über die Brauchbarkeit des Backups aussagt — die Datei
  # gehört dem Hoster, nicht der Website, und fehlt in keinem Rücksprung.
  # ✅ ERPROBT am 20.09.2026, 20:29 beim Deploy von 0.1.39-beta: das Backup spiegelte
  # 177 Dateien ohne Abbruch, wo derselbe Lauf am Morgen noch scheiterte.
  # Meldet lftp weiterhin einen Fehler, ist es eine ANDERE Ursache — dann greift das Gate
  # zu Recht, und die Zeile unten sagt, wie viele Dateien schon da waren.
  BACKUP_FEHLER=""
  if ! LFTP_PASSWORD="${SFTP_PASSWORD}" lftp -u "${SFTP_USER}" --env-password "sftp://${SFTP_HOST}" \
      -e "set sftp:auto-confirm no; set net:timeout 15; set net:max-retries 2; set net:reconnect-interval-base 5; mirror --verbose --exclude-glob .ftpquota \"${REMOTE_DIR}\" \"${BACKUP_DIR}\"; bye"; then
    BACKUP_FEHLER="lftp hat das Spiegeln mit Fehler beendet (Login? Netz? Timeout? REMOTE_DIR?)"
  elif [ -z "$(find "$BACKUP_DIR" -type f -print -quit 2>/dev/null)" ]; then
    # Exit 0 von lftp heisst nur „Befehl lief durch" — nicht „es kam etwas an".
    BACKUP_FEHLER="Backup-Ordner ist leer — ein leeres Backup ist kein Backup (REMOTE_DIR falsch oder leer?)"
  fi

  if [ -n "$BACKUP_FEHLER" ]; then
    # Unvollständige/leere Sicherung nicht als Rückfallpunkt liegen lassen.
    # Gefahrlos: die Live-Version selbst ist unberührt (der Upload kam noch nicht).
    #
    # 🛑 Vorher sagen, WAS weggeworfen wird. Am 20.09.2026 verschwanden hier wortlos
    # 39 fertig gespiegelte Dateien — sichtbar war nur «Backup fehlgeschlagen». Wer nicht
    # weiss, dass etwas Brauchbares dastand, sucht die Ursache an der falschen Stelle.
    BACKUP_DATEIEN="$(find "$BACKUP_DIR" -type f 2>/dev/null | wc -l | tr -d ' ')"
    if [ "$BACKUP_DATEIEN" -gt 0 ]; then
      echo "  ℹ️ ${BACKUP_DATEIEN} Datei(en) waren bereits gespiegelt — sie werden verworfen,"
      echo "     weil ein unvollständiger Rückfallpunkt schlimmer ist als gar keiner."
    fi
    rm -rf "$BACKUP_DIR"
    if [ "${DEPLOY_OHNE_BACKUP:-0}" = "1" ]; then
      echo "  ⚠️ Backup fehlgeschlagen: ${BACKUP_FEHLER}"
      echo "  ⚠️ DEPLOY_OHNE_BACKUP=1 gesetzt — Deploy läuft bewusst OHNE Rückfallpunkt weiter."
    else
      echo
      echo "✗ Deploy abgebrochen — Rollback-Backup fehlgeschlagen:"
      echo "  ${BACKUP_FEHLER}"
      echo
      echo "  Die Live-Version wurde NICHT angefasst. Ohne Backup gäbe es keinen Weg zurück."
      echo "  Ursache beheben (Zugangsdaten · Netz · REMOTE_DIR) und neu starten."
      echo
      echo "  Nur im Notfall, bewusst ohne Rückfallpunkt:  DEPLOY_OHNE_BACKUP=1 bash deploy.sh"
      echo "  🛑 Dieser Ausweg gilt NICHT, wenn oben «0 Datei(en) waren bereits gespiegelt»"
      echo "     steht oder der Grund «Login» lautet: dann kommt die Verbindung gar nicht"
      echo "     zustande, und der Upload danach scheitert genauso — nur ohne Rücksprung."
      exit 1
    fi
  fi

  # Selbst-Aufräumen: .deploy-backups/ soll nicht endlos wachsen (jede volle
  # Sicherung ist ~100 MB). Wir behalten nur die neuesten KEEP_BACKUPS Stück.
  # Zahl hier anpassen, wenn du mehr/weniger Rückfallpunkte willst.
  KEEP_BACKUPS=3
  if [ -d ./.deploy-backups ]; then
    # 1) leere Fehlstart-Ordner (fehlgeschlagene Backups) entfernen
    find ./.deploy-backups -mindepth 1 -maxdepth 1 -type d -empty -exec rm -rf {} + 2>/dev/null || true
    # 2) nur die neuesten KEEP_BACKUPS behalten, ältere weg. Ordnernamen sind
    #    Zeitstempel → alphabetisch absteigend = neueste zuerst. Bewusst find
    #    statt `ls ./.deploy-backups/*/`: ohne Treffer scheitert ls, und unter
    #    `set -o pipefail` riss das still den ganzen Deploy ab (Befund 14.09.2026).
    find ./.deploy-backups -mindepth 1 -maxdepth 1 -type d 2>/dev/null | sort -r | tail -n +$((KEEP_BACKUPS + 1)) | while read -r old; do
      echo "  ⌫ alte Rollback-Sicherung entfernen: ${old}"
      rm -rf "$old"
    done
  fi
fi

echo "→ Upload via SFTP nach ${SFTP_HOST}  (${ENV_NAME})…"
# Passwort via Umgebungsvariable (siehe Backup-Schritt) — sonderzeichensicher.
LFTP_PASSWORD="${SFTP_PASSWORD}" lftp -u "${SFTP_USER}" --env-password "sftp://${SFTP_HOST}" \
  -e "set sftp:auto-confirm no; set net:max-retries 3; set net:timeout 20; set net:reconnect-interval-base 5; set mirror:parallel-transfer-count 4; mirror -R --verbose ./dist/ \"${TARGET_DIR}\"; bye"

# ─── Verwaiste Build-Dateien auf dem Server entfernen ────────────────────────
# Vite vergibt inhaltsbasierte Namen (index-<hash>.js). Der Upload oben läuft
# bewusst OHNE --delete, darum blieb bisher jeder je gebaute Stand liegen:
# Stand 24.08.2026 lagen 5475 Dateien in assets/ für 115 aktuelle (~48 Deploys).
#
# --delete NUR auf assets/, niemals auf das Wurzelverzeichnis: dist/.htaccess
# wird oben absichtlich entfernt (Infomaniak liefert sonst 503), ein --delete
# auf der Wurzel würde die serverseitige .htaccess mitnehmen. Lokal nachgestellt
# und bestätigt. assets/ dagegen stammt zu 100 % aus dem Build.
#
# Läuft NACH dem Upload und ist nicht-fatal: schlägt das Aufräumen fehl, ist der
# Deploy trotzdem gut. Die Rollback-Sicherung entstand vorher (Zeile ~138).
#
# Seit dem Umzug nach /app/ (Plan PR 2) entsteht der Build in dist/app/assets/. Das alte
# /assets/ auf der Wurzel bleibt bewusst liegen: alte Service Worker und zwischengespeicherte
# Seiten verweisen noch darauf. Wegräumen frühestens Juli 2027, von Hand.
if [ "$STAGE" != "1" ]; then
  echo "→ Verwaiste Build-Dateien in app/assets/ entfernen…"
  LFTP_PASSWORD="${SFTP_PASSWORD}" lftp -u "${SFTP_USER}" --env-password "sftp://${SFTP_HOST}" \
    -e "set sftp:auto-confirm no; set net:max-retries 3; set net:timeout 20; mirror -R --delete --verbose ./dist/app/assets/ \"${TARGET_DIR%/}/app/assets\"; bye" \
    || echo "  ⚠️ Aufräumen fehlgeschlagen — der Deploy selbst ist durch."
fi

echo
echo "✓ Deploy fertig — ${TARGET_URL}  (${ENV_NAME})"
echo "  Stand jetzt: Branch ${BRANCH}, Commit ${COMMIT}"
if [ "$STAGE" = "1" ]; then
  echo "  Das ist die Vorschau. Passt alles? → PR feat→main mergen, dann  bash deploy.sh  (Produktion)."
else
  # ─── Release-Tag automatisch (verhindert Tag-Drift) ───
  # Der deployte Prod-Stand wird als v<version aus package.json> markiert, damit
  # der letzte Live-Stand immer als Tag existiert. Idempotent: ist der Tag schon
  # da (Version unverändert), passiert nichts. Nicht-fatal: ein Tag-Fehler soll
  # den erfolgreichen Deploy nicht rot färben.
  VERSION="$(node -p "require('./package.json').version" 2>/dev/null || echo '')"
  if [ -n "$VERSION" ]; then
    TAG="v${VERSION}"
    if git rev-parse -q --verify "refs/tags/${TAG}" >/dev/null 2>&1; then
      echo "  ✓ Release-Tag ${TAG} existiert bereits."
    elif git tag -a "${TAG}" -m "Release ${TAG} — deployt ${STAMP} (${COMMIT})" && git push origin "${TAG}"; then
      echo "  ✓ Release-Tag ${TAG} gesetzt und gepusht."
    else
      echo "  ⚠ Tag ${TAG} nicht gesetzt/gepusht — bei Bedarf manuell nachholen."
    fi
  fi
  echo "  Zurückrollen? Siehe RELEASE.md → 'Rollback'."
fi
