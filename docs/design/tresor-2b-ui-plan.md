# Tresor einschalten (Phase 2b-UI) · Plan

> Stand 21.12.2026. Auslöser: die Tiefenanalyse eines Kollegen («Speicher unverschlüsselt, Tresor
> schlafend») und der Auftrag von Stebler Studios «Tresor einschalten → jetzt planen».
> **Nur Plan. Gebaut wird erst auf «bauen».** Spec und Vorgeschichte: [tresor-lock.md](tresor-lock.md).
> Der Entscheid vom 18.07.2026 («2b-UI zuletzt, mit der Logins-Phase») gilt, bis Stebler Studios ihn
> hier ausdrücklich aufhebt (Entscheid E0 unten).

## Ziel

Wer den Tresor einschaltet, hat auf dem Gerät **keine** persönlichen Daten mehr im Klartext:
weder in localStorage noch in IndexedDB noch in Schnappschüssen oder Caches. Beim Start steht
die ruhige Sperrwand, Rechtliches und «Einfache Ansicht» bleiben ohne Passphrase erreichbar.
Der Tresor bleibt **opt-in**; ohne ihn ändert sich für niemanden etwas.

## Was das Modul schon kann (gelesen am 21.12.)

`src/utils/secureStore.js` (274 Zeilen, getestet): `activateTresor` (verlangt 12 Zeichen und
`backupConfirmed`), `unlockTresor`, `persistTresor` (ohne erneutes PBKDF2), `deactivateTresor`.
AES-256-GCM, PBKDF2 600 000, Datensatz V2 mit Iterationen im Kopf. Beim Einschalten werden die
fünf Stores, die Dok-Blobs in IndexedDB und die `*_prerestore`-Kopien entfernt.
`src/LockScreen.jsx` (161 Zeilen) ist die Wand, nur im DEV geladen, mit Stub-Entsperrung.

## Was fehlt — gemessen, nicht geschätzt

**1. 15 Dateien lesen oder schreiben die fünf Stores direkt aus localStorage** (`grep` über
`src/`, ohne Tests). Bei aktivem Tresor sind diese Schlüssel leer; jede dieser Stellen würde
still mit leeren Daten weiterlaufen und beim nächsten Speichern **Klartext neu anlegen**:

| Datei | Store(s) |
|---|---|
| `main.jsx` (503–522, Migration) · `utils/autoSave.js` | data, docs |
| `utils/backupCrypto.js` (Export und Import) | alle fünf |
| `utils/autoBackup.js` | alle fünf |
| `utils/prerestore.js` | alle fünf |
| `utils/reminders.js` · `utils/docReminders.js` · `utils/notifications.js` · `OverdueBanner.jsx` | reminders |
| `utils/merkliste.js` · `MerklisteView.jsx` | merkliste |
| `CalendarReminders.jsx` | reminders, merkliste |
| `components/ExportVorschau.jsx` | reminders, contacts, merkliste |
| `utils/fremdeAenderung.js` · `hooks/useFremdeListe.js` · `main.jsx:873,1801` | Abgleich zwischen Tabs über das `storage`-Ereignis |

**2. Klartext-Ränder, die `purgePlaintext` heute nicht erreicht** (neu gefunden, nicht in tresor-lock.md):
- **Automatische Schnappschüsse** in IndexedDB `maloja-plana-backups` (`autoBackup.js:139–160`):
  bis zu fünf vollständige Klartext-Kopien. Bleiben beim Einschalten liegen.
- **`or5_data_premigration`** (`dataMigration.js:118`): Klartext-Kopie vor jedem Datenumzug.
- **Geteilte Dateien** im Service-Worker-Cache `GETEILT_CACHE` (`public/sw.js:62`): Dateien, die
  über «Teilen» ankommen, liegen dort, bis sie abgelegt sind.
- **Dok-Blobs, die nach dem Entsperren neu gespeichert werden** (`saveDocBlob`), gingen wieder
  im Klartext nach IndexedDB.

**3. Oberfläche:** Wand produktiv laden (lazy, Startbündel 65 kB), Einschalt-Ablauf mit
erzwungener Sicherung, Ausschalten, Fehlerzustände, Texte in 5 Sprachen × Sie/Du.

> ✅ **Entschieden, Stebler Studios 21.12.2026** («ja bauen»): **alle sechs Empfehlungen E0–E5
> angenommen**, Bau-Freigabe für die Abschnitte 1–5. Der Entscheid vom 18.07.2026 ist damit
> für Level 1 aufgehoben; Logins-Themen bleiben vertagt.

## Entscheide für Stebler Studios (vor dem Bau)

| # | Frage | Empfehlung | Warum |
|---|---|---|---|
| **E0** | Den Entscheid vom 18.07. («zuletzt, mit Logins») aufheben? | **Ja, aber nur Level 1** (Passphrase, opt-in). Biometrie, Passkey, Server bleiben in der Logins-Phase. | Der wichtigste Befund der Tiefenanalyse. Level 1 ist unabhängig von Logins; die Sorge «bei jedem Feature wieder anfassen» löst E1. |
| **E1** | Datenmodell: **A** eine Speicher-Schicht, über die alle 15 Stellen lesen und schreiben (Daten nach dem Entsperren nur im Arbeitsspeicher) · **B** nach dem Entsperren Klartext in `sessionStorage` | **A** | B legt wieder Klartext in den Browser, solange der Tab offen ist, und verfehlt das Ziel. A ist mehr Arbeit, aber neue Features greifen danach automatisch über die Schicht. |
| **E2** | Schnappschüsse bei aktivem Tresor | **Mit dem Tresor-Schlüssel verschlüsseln** (gleiches Format wie der Datensatz) | Ausschalten nähme den Rückfallpunkt weg; Klartext lassen hebelt den Tresor aus. |
| **E3** | Wann sperrt der Tresor? | **Beim Start und auf Knopfdruck** («Jetzt sperren»). Auto-Sperre nach Zeit später. | Ruhige UX zuerst; Auto-Sperre braucht eigene Abwägung (Formulare mitten im Ausfüllen). |
| **E4** | Zweiter Tab | **Zeigt die Wand; geschrieben wird nur im zuletzt entsperrten Tab**, der andere meldet «in einem anderen Fenster geöffnet». | Zwei Tabs mit eigenem Arbeitsspeicher würden sich sonst gegenseitig überschreiben. |
| **E5** | Erinnerungen und Banner bei gesperrtem Tresor | **Nichts Inhaltliches anzeigen**, nur «Der Tresor ist gesperrt». | Sonst stünden Fristen und Namen vor der Wand. |

## Bauabschnitte (je ein Entwurfs-PR)

1. **Speicher-Schicht ohne Verhaltensänderung.** Neues Modul (Arbeitsname
   `utils/persoenlicherSpeicher.js`): `lesen(key)`, `schreiben(key, wert)`, `abonnieren(key, fn)`.
   Ohne Tresor reicht es 1:1 an localStorage durch. Alle 15 Stellen darauf umstellen.
   Wächter-Test: ausserhalb der Schicht und `secureStore.js` greift kein Code mehr direkt auf
   die fünf Schlüssel zu. Volle Suite grün, Startbündel byte-nah unverändert.
   *Gebaut 21.12.2026 (Entwurfs-PR, nicht gemergt):* Schicht mit `lesen`, `schreiben`,
   `entfernen`, `abonnieren`; die Naht für Abschnitt 3 ist `quelle()` in der Schicht.
   Wächter `src/__tests__/persoenlicherSpeicherWaechter.test.js`. Startbündel 62,96 → 63,21 kB.
   Bewusst nicht erfasst (ganzer Speicher, keine einzelnen Stores): `storageMonitor.js`
   (Grössenmessung) und der Löschweg `datenLoeschen.js` — in Abschnitt 2/3 mitdenken.
2. **Klartext-Ränder schliessen.** Schnappschüsse verschlüsselt (E2), `premigration` und
   `GETEILT_CACHE` in `purgePlaintext`, Dok-Blobs bei aktivem Tresor nur verschlüsselt speichern.
   Tests: nach dem Einschalten findet eine Durchsuchung von localStorage, IndexedDB und Cache
   keinen der Testwerte mehr im Klartext.
   *Gebaut 21.12.2026 (gestapelter Entwurfs-PR auf Abschnitt 1, nicht gemergt):* Laufzeit-
   Schlüssel in `utils/tresorSitzung.js` (Startbündel, ohne Krypto); `activateTresor` und
   `unlockTresor` setzen ihn, `deactivateTresor` löscht ihn. Schnappschüsse tragen bei aktivem
   Tresor den Inhalt nur im Feld `tresor` (Format V2), Dok-Blobs als `maloja-tresor:` + Datensatz.
   Beim Einschalten zusätzlich: Waisen-Blobs verschlüsselt, `premigration` und `GETEILT_CACHE`
   entfernt (`klartextRaenderSchliessen`, exportiert für Abschnitt 3). `*_prerestore`: bei
   aktivem Tresor **gar keine** Kopie (kein Code liest sie; Rückfall sind die verschlüsselten
   Schnappschüsse). Ausschalten entschlüsselt Blobs und Schnappschüsse. Test
   `src/utils/__tests__/tresorKlartextRaender.test.js`. Startbündel 63,21 → 63,54 kB.
   **Offen für Abschnitt 3/4:** (a) Dateien, die bei aktivem Tresor über «Teilen» ankommen,
   legt der Service Worker wieder im Klartext ab (er kennt keinen Schlüssel) — nach dem
   Entsperren übernehmen oder `klartextRaenderSchliessen` aufrufen. (b) Vor dem Einschalten
   wartende geteilte Dateien einordnen lassen, sonst sind sie weg. (c) Wiederherstellen bei
   aktivem Tresor schreibt über die Schicht — erst sicher, wenn sie in den Arbeitsspeicher
   schreibt; R4 (Schnappschuss vorher) dann als verschlüsselter Schnappschuss. (d) Gesperrt
   verweigert `saveDocBlob`; die Wand muss das Hochladen vorher verhindern.
3. **Entsperren beim Start.** Wand produktiv und lazy; Naht in `main.jsx` vor dem ersten Lesen;
   `unlockTresor` → Schicht im Arbeitsspeicher; Speichern über `persistTresor` (gebündelt, nicht
   bei jedem Tastendruck); E4 und E5. Drei Zustände (leer, Fehler, lädt) gemäss `src/CLAUDE.md`.
4. **Ein- und Ausschalten in den Einstellungen.** Ablauf: verschlüsselte Sicherung erstellen und
   bestätigen → Merksatz wählen (mind. 12 Zeichen, «nimm einen ganzen Satz») → einschalten.
   Klar und ruhig: «Vergessener Satz = Daten weg, die Sicherung ist der einzige Weg zurück.»
   Ausschalten mit Passphrase. Texte in 5 Sprachen, Sie und Du, RM mit `TODO(rm)`.
5. **Prüfen.** `sicherheits-pruefer`, `a11y-pruefer`, `copy-pruefer`, `qualitaets-pruefer`;
   Playwright-Rundgang (Grundlage PR #937): einschalten → neu laden → Wand → entsperren → ändern →
   neu laden → Daten da; falscher Satz; zweiter Tab. **Danach von Hand im Browser und am Handy**,
   sonst kein `verified-live`.

## Risiken

- **Datenverlust** durch einen Fehler im Einschalt- oder Speicherpfad. Gegenmittel: Sicherung
  ist Pflicht vor dem Einschalten, Abschnitt 1 ändert kein Verhalten, Abschnitt 3 erst nach
  grünem Rundgang.
- **Startbündel** steht bei 62,9/65 kB. Wand und `secureStore` nur nachladen, wenn `or5_locked = 1`.
- **XSS hebelt jede Client-Verschlüsselung aus** (tresor-lock.md §7): die CSP `self` bleibt
  Voraussetzung, kein `unsafe-inline` für Skripte.
- **Parallele Sitzungen** in `main.jsx` (Kollision #915): vor Abschnitt 1 und 3 um Merge-Pause bitten.

## Nicht in diesem Plan

Biometrie, Passkey, Schlüssel im OS-Speicher, Server-Sicherung (`src/crypto/vault.js`),
Pflicht-Tresor, Auto-Sperre nach Zeit. Alles Logins-Phase.
