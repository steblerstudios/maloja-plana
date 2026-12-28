# Konzept: Beratungsmodus und Übergabe aufs Handy (mit Planet13)

**Stand:** 28.12.2026 · **Status:** Entwurf, nichts gebaut · **Weg entschieden (Stebler Studios, 28.12.2026):** Stufe 1 ohne Server, nur die Angaben. Ein Server ist eine mögliche Stufe 2, darüber wird erst entschieden, wenn es ihn gibt.
**Anlass:** Planet13 möchte Maloja Plana in der Beratung nutzen.

---

## 0. Der Weg in Kürze (28.12.2026)

| | Stufe 1 · ohne Server | Stufe 2 · mit Server (später, offen) |
|---|---|---|
| **Was geht aufs Handy** | die Angaben (Name, Miete, Lohn usw.) | zusätzlich Fotos und Scans |
| **Wie** | der PC zeigt ein paar QR-Codes nacheinander, das Handy liest sie | verschlüsselte Abholung, Abschnitt 4 |
| **Dokumente** | fotografiert die Person danach selbst mit dem eigenen Handy | können am PC eingescannt werden |
| **Versprechen «kein Server»** | bleibt | muss neu gefasst werden |

### Ablauf Stufe 1

1. Die Mitarbeiterin öffnet Maloja am PC im **Beratungsmodus**: Alles bleibt im Arbeitsspeicher, nichts wird auf dem PC gespeichert.
2. Beide füllen die Angaben aus.
3. «Aufs Handy übergeben»: Der PC zeigt die Codes nacheinander, in Schleife, mit «1 von 4».
4. Die Person öffnet Maloja am Handy, wählt «Angaben übernehmen» und hält die Kamera hin. Das Handy zählt mit und meldet, wenn alle Teile da sind.
5. Das Handy zeigt, was es übernimmt, und fragt vor dem Überschreiben vorhandener Angaben.
6. Der PC beendet den Beratungsmodus und vergisst alles.

### Gemessen und geschätzt

- **Gemessen 28.12.2026:** Die Angaben der Beispielperson (`DEMO_DATA`) sind 3405 Zeichen, mit gzip 1666 Bytes. Als Text kodiert (base64) sind das rund 2220 Zeichen, also **etwa 4 Codes** bei rund 560 Nutzbytes je Code (`QR_MAX_BYTES` = 600).
- **Nicht gemessen:** wie gross die Angaben echter Personen werden. Vor dem Bau mit einem voll ausgefüllten Stand prüfen und eine Obergrenze festlegen.
- **Nicht geprüft:** ob ältere Handys die Codes zuverlässig vom Bildschirm lesen. Das gehört als Probe an den Anfang.

### Was Stufe 1 braucht

- **Kamera freigeben.** Die Live-Seite sperrt sie heute (`Permissions-Policy: camera=()`, `public/.htaccess`, live nachgemessen 28.12.2026). Nötig wäre `camera=(self)`: eine kleine, bewusste Lockerung, mit Sicherheits-Review und Satz in der Datenschutzerklärung.
- **Lesen mit laufender Kamera.** jsQR ist im Projekt schon dabei, liest heute aber nur einzelne Fotos (`src/kkScanner.js`).
- **Beta-Code.** Solange die Code-Wand steht, braucht auch die Person am Handy einen Zugang.
- **Kein Staff-Login.** Ohne Server gibt es nichts, was ein Login schützen könnte, und ein nur im Browser geprüftes Passwort wäre kein echter Schutz. Den Beratungsmodus darf jede Person öffnen.

### Grenze, die offen gesagt werden muss

Die Codes enthalten die Angaben lesbar. Wer den Bildschirm in dem Moment abfilmt, hat sie. Darum: Codes nur auf Knopfdruck zeigen, nach kurzer Zeit ausblenden, Bildschirm abgewandt aufstellen. Ob es zusätzlich einen kurzen Zahlencode braucht, klärt der Sicherheits-Review.

---

## 1. Was Planet13 möchte

Wie bei WhatsApp Web, nur in die andere Richtung:

1. Eine Person sitzt bei Planet13 mit einer Mitarbeiterin am PC im Internetcafé.
2. Die Mitarbeiterin meldet sich mit ihrem **Staff-Passwort** an und füllt Maloja zusammen mit der Person aus.
3. Am Ende zeigt der PC einen **QR-Code**.
4. Die Person scannt ihn mit dem eigenen Handy, und die Daten **wandern aufs Handy**.
5. Auf dem PC wird danach **alles gelöscht**. Die nächste Person sieht nichts.

Das passt zur Grundidee von Maloja: Die Daten gehören der Person und bleiben am Ende nur auf ihrem eigenen Gerät.

## 2. Was es im Code schon gibt (gemessen 06.12.2026)

| Baustein | Wo | Bedeutung für die Übergabe |
|---|---|---|
| Angaben im Browser-Speicher (`or5_data`, `or5_docs` usw.) | `src/utils/storage.js` | Das ist, was übergeben werden muss |
| Dokumente in der Browser-Datenbank, bis 20 MB je Stück | `src/utils/docBlobs.js` | Macht die Datenmenge gross |
| Verschlüsseltes Backup (AES-256-GCM, PBKDF2), Obergrenze 50 MB | `src/utils/backupCrypto.js` | Verpacken und Wiedereinlesen gibt es schon |
| Krypto an einer einzigen Stelle | `src/utils/cryptoCore.js` | Kein zweiter Krypto-Code nötig |
| QR-Code, Obergrenze rund 600 Bytes | `src/utils/qrSicher.js` | Für die Daten selbst viel zu klein |
| Beispiel-Modus: alles nur im Arbeitsspeicher | `src/demo/demoSpeicher.js`, `src/utils/docBlobs.js` | Vorbild für einen Modus ohne Spuren auf dem PC |
| Server-Rohbau mit Login, sieht nur verschlüsselte Daten | privates Repo `maloja-server` | Nicht angeschlossen, nicht live (siehe `BACKEND_FUER_MICH.md`) |

## 3. Geprüfte Wege

| Weg | Urteil | Grund |
|---|---|---|
| **Angaben ohne Dokumente, mehrere QR-Codes nacheinander** | ✅ **Stufe 1** (28.12.2026) | Etwa 4 Codes bei der Beispielperson, kein Server nötig |
| Alles samt Dokumenten im QR-Code | ❌ fällt weg | Rund 600 Bytes je Code gegen bis zu 50 MB |
| Direkt von Gerät zu Gerät (WebRTC) | ⚠️ unsicher | Öffentliches WLAN blockiert solche Verbindungen oft. Braucht trotzdem einen Server für den Verbindungsaufbau |
| Verschlüsselte Abholung | 🕓 Stufe 2, falls es einen Server gibt | Funktioniert auch mit Dokumenten. Der Server sieht nur verschlüsselte Daten |
| Backup-Datei manuell übertragen (Mail, USB) | ❌ ungeeignet | Die Datei bliebe auf dem PC oder in einem Postfach liegen |

## 4. Stufe 2, später: verschlüsselte Abholung

> Gilt erst, wenn Maloja einen Server hat. Bis dahin ist das eine Notiz, kein Auftrag.

### Ablauf

1. **Beratungsmodus am PC.** Die Mitarbeiterin meldet sich mit ihrem persönlichen Staff-Login an. Maloja speichert dann **nichts** auf dem PC, alles bleibt im Arbeitsspeicher (wie im Beispiel-Modus).
2. **«Aufs Handy übergeben».** Der PC verpackt alles wie ein Backup und verschlüsselt es mit einem **Zufallsschlüssel**, der nur für diese eine Übergabe gilt.
3. **Kurz ablegen.** Das verschlüsselte Paket geht auf den Server. Dafür braucht es das Staff-Login.
4. **QR-Code.** Er enthält einen Link nach diesem Muster: `https://malojaplana.ch/app/abholen/<id>#<schluessel>`. Der Teil nach dem «#» wird vom Browser **nie an den Server geschickt**. Der Server kennt also nur die ID, nie den Schlüssel.
5. **Handy scannt.** Maloja öffnet sich auf dem Handy, holt das Paket ab, entschlüsselt es und übernimmt die Daten über den bestehenden Weg zum Wiedereinlesen.
6. **Aufräumen.** Der Server löscht das Paket **sofort nach der ersten Abholung**, spätestens nach etwa 15 Minuten. Der PC beendet den Beratungsmodus und vergisst alles.

### Was der Server können muss (nur das)

- Staff-Login prüfen
- Paket ablegen: nur verschlüsselt, mit Grössengrenze
- Paket einmal abholen, danach sofort löschen
- Pakete nach Ablauf der Frist löschen

Keine Nutzerkonten für die Personen selbst, keine Inhalte im Klartext, kein Tracking.

### Staff-Zugang

- **Ein Login pro Mitarbeiterin oder Mitarbeiter**, kein gemeinsames Passwort. Wer geht, wird einzeln gesperrt.
- Das Login prüft der **Server**. Ein Passwort, das nur im Browser geprüft wird, wäre kein echter Schutz.
- Der Beratungsmodus beendet sich selbst nach einer Weile ohne Aktivität und löscht dabei alles.

## 5. Was vor Stufe 2 entschieden werden muss

- [ ] **Grundsatzentscheid Backend.** Es wäre der erste Server, mit dem die Live-App spricht. Laut `BACKEND_FUER_MICH.md` geht das nur mit bewusstem Entscheid und Sicherheits-Review.
- [ ] **Sicherheitsregel der App (CSP).** Heute erlaubt sie nur Verbindungen zur eigenen Adresse. Läuft der Server unter derselben Adresse (zum Beispiel `malojaplana.ch/api`), bleibt die Regel gleich streng.
- [ ] **Datenschutzerklärung** um die Übergabe ergänzen: was kurz auf dem Server liegt, wie lange und dass es verschlüsselt ist. Prüfen durch den `rechts-pruefer`.
- [ ] **Vereinbarung mit Planet13:** wer Zugang bekommt, dass auf ihren PCs nichts bleibt und wer bei Problemen zuständig ist.
- [ ] **Hosting:** Schweizer Hosting wie im Rohbau vorgesehen (Infomaniak/Jelastic).

## 6. Antworten zu Planet13 (Stebler Studios, 28.12.2026)

| Frage | Antwort | Folge |
|---|---|---|
| Papiere am PC einscannen, oder reicht das eigene Handy? | «ja», idealerweise mit eingebautem automatischem Scanner, «der das gleich sauber packt» | Gelesen als: das Handy reicht. Stufe 1 genügt, dazu der Scanner aus Abschnitt 7 |
| Smartphone mit Kamera dabei? | ja, meistens | Stufe 1 ist machbar |
| Teilen sich mehrere Personen ein Benutzerkonto am PC? | ja | Der Beratungsmodus ohne Spuren ist **Pflicht**, nicht Kür. Auch Verlauf, automatisches Ausfüllen und Downloads prüfen |
| Kann der Bildschirm so stehen, dass andere nicht mitlesen? | ja | Die Codes dürfen kurz am Bildschirm stehen |
| Auch der umgekehrte Weg, vom Handy auf den PC? | ja | Siehe unten |

**PCs (Stebler Studios, 28.12.2026):** wiederaufbereitete PCs mit **Linux**. Webcams gibt es, soweit bekannt («ich glaube»), nicht bestätigt.

Folgen daraus:
- Ältere Geräte: Die Codes müssen auch auf einem langsamen PC und einem einfachen Bildschirm sauber erscheinen. Probe auf einem solchen PC, nicht nur auf einem neuen.
- Welcher Browser in welcher Version läuft, ist noch offen. Unter Linux ist es oft Firefox oder Chromium; für beide testen.
- Mit Webcam geht auch der Rückweg vom Handy auf den PC. Ob die Webcams unter Linux im Browser funktionieren, zeigt erst die Probe vor Ort.

**Noch offen, vor Ort zu klären:** Browser und Version, und ob an jedem Beratungsplatz eine Webcam funktioniert.

### Der umgekehrte Weg: vom Handy auf den PC

Gleiche Technik, nur gespiegelt: Das Handy zeigt die Codes, der PC liest sie mit der Webcam. Ohne Webcam geht es nicht ohne Weiteres; ein
QR-Lesegerät am USB-Anschluss wäre ein möglicher Ersatz (nicht geprüft). Die Angaben landen am PC nur im Beratungsmodus, also im
Arbeitsspeicher. Am Ende gehen sie mit Stufe 1 wieder aufs Handy zurück.

## 7. Eingebauter Scanner am Handy (Wunsch, 28.12.2026)

**Was gemeint ist:** Handy über das Papier halten, Maloja findet den Rand, schneidet zu, richtet gerade, macht die Schrift gut lesbar und
legt mehrere Seiten als ein Dokument ab. Alles auf dem Gerät, nichts wird hochgeladen. Nützlich für alle, nicht nur bei Planet13.

**Was es schon gibt:** Im Kapitel **Finanzen** kann man ein Dokument direkt mit der Handykamera fotografieren (`src/ChapterView.jsx`,
`istFinanzen`, `capture: 'environment'`). Die anderen Kapitel haben nur «Datei auswählen», der Knopf müsste dort dazukommen. Das Foto wird so abgelegt, wie es ist: kein Zuschneiden, kein Geraderichten.

| Schritt | Was | Aufwand und Haken |
|---|---|---|
| **A · Foto aufbereiten** | Nach dem Foto die vier Ecken antippen oder verschieben, Maloja richtet gerade und macht die Schrift kontrastreich. Mehrere Seiten werden ein PDF | Läuft über das heutige Foto. Braucht **keine** Kamera-Freigabe |
| **B · Ecken automatisch finden** | Maloja schlägt die vier Ecken vor, die Person bestätigt | Fertige Bibliothek oder eigener kleiner Baustein, beides ungeprüft (siehe unten) |
| **C · Live-Scanner** | Rahmen im Kamerabild, löst von selbst aus | Braucht die Kamera-Freigabe wie Stufe 1 der Übergabe |

**Zu B, gemessen 28.12.2026:** `jscanify` (MIT) ist ausgepackt rund 30 MB gross, `@techstark/opencv-js` (Apache-2.0) rund 15 MB. Was davon
im Browser wirklich geladen würde, ist nicht gemessen. OpenCV läuft üblicherweise als WebAssembly, und die heutige Sicherheitsregel
(`script-src 'self'`) erlaubt das nicht. Die Regel dafür zu lockern, wäre ein eigener Entscheid.

**Regeln:** Das Original bleibt, bis die Person das Ergebnis bestätigt. Von Hand korrigieren geht immer. Text im Bild lesen (OCR) gehört nicht dazu.

**Vorschlag:** A zuerst, danach B, C nur wenn die Kamera ohnehin freigegeben ist.

## 8. Nächste Schritte

1. Bei Planet13 vor Ort nachsehen: Browser mit Version, funktionierende Webcam.
2. Probe Übergabe: vier Codes nacheinander am PC zeigen und mit zwei, drei verschiedenen Handys lesen.
3. Mit einem voll ausgefüllten Stand messen, wie viele Codes es werden.
4. Probe Scanner: Schritt A als kleiner Versuch mit einem echten Brief, ausserhalb der App.
5. Stufe 1 und Scanner auf Zuruf bauen, je eigener Zweig, mit Tests. Vor jedem Livegang Sicherheits-Review (`sicherheits-pruefer`) und Rechts-Review (`rechts-pruefer`).
6. Stufe 2 erst wieder aufnehmen, wenn es einen Server gibt. Dann `maloja-server` holen und nur die Funktionen aus Abschnitt 4 bauen.
