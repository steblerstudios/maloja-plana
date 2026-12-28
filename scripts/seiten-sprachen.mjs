// ─── Sprachen der öffentlichen Erklärseiten ──────────────────────────────────
//
// Die Seiten gab es bis zum 21.09.2026 nur auf Deutsch. Die App spricht fünf
// Sprachen; die Seiten davor sprachen eine. Das hier schliesst die Lücke.
//
// ─── WARUM ECHTE PFADE UND NICHT ?lang= ─────────────────────────────────────
// Die App hängt die Sprache an einen Query-Parameter (`?lang=fr`). Für die
// statischen Seiten geht das nicht: sie werden von Apache ausgeliefert, nicht
// von React — ein Query-Parameter ändert dort am ausgelieferten Byte nichts.
// Fünf Adressen mit byte-identischem Inhalt sind genau der Fehler, den das
// Audit vom 20.09. an der Sitemap gefunden hat. Darum echte Pfade:
//
//   Deutsch   /sozialhilfe/          (ohne Präfix — x-default, wie bisher)
//   Übrige    /fr/sozialhilfe/  …    (Präfix, Pfad-Slug bleibt deutsch)
//
// Der Slug bleibt bewusst deutsch. Übersetzte Slugs wären schöner, aber sie
// verdoppeln die Zahl der Adressen, die beim Umbenennen umgeleitet werden
// müssen — und eine Umleitung, die niemand pflegt, ist ein toter Link mit
// Verzögerung. Ändern kann man das später; unausgesprochen lassen nicht.
//
// ─── DIE SPERRE, DIE DIESE DATEI EIGENTLICH IST ─────────────────────────────
// 🛑 `freigegeben` steht für vier der fünf Sprachen auf `false`.
//
// Der Grund: ~2900 Wörter deutsches Original sind am 20.09. von zwei Prüfern
// gelesen worden, aber von keinem Menschen. Diese Übersetzungen sind es auch
// nicht — und sie behandeln Schweizer Sozial- und Steuerrecht in einer Sprache,
// in der niemand im Studio gegenlesen kann. Vier unfreigegebene Sprachen
// öffentlich zu stellen hiesse, den bestehenden Mangel zu vervierfachen.
//
// Solange `freigegeben: false` gilt, wird die Sprache:
//   · gebaut und ist unter ihrer Adresse erreichbar (zum Lesen und Prüfen),
//   · aber mit `noindex, follow` ausgeliefert,
//   · NICHT in die Sitemap aufgenommen,
//   · NICHT in den hreflang-Ringen der anderen Sprachen genannt.
//
// Eine Sprache geht frei, indem hier `freigegeben: true` gesetzt und `geprueft`
// auf den Monat gestellt wird, in dem ein Mensch sie gelesen hat. Nichts
// anderes ist zu tun — kein zweiter Ort, keine zweite Liste. Der Entwurfs-
// Hinweis verschwindet dann von selbst; an seine Stelle tritt `verbindlich`
// («bei Abweichungen gilt Deutsch»), und das Prüfdatum heisst bei
// Übersetzungen «gelesen», nicht «inhaltlich geprüft» (build-seiten.mjs).
//
// 05.11.2026: fr/it/en von Prüf-Agenten gegen das Deutsche gelesen
// (Fachtreue + Recht), Befunde eingearbeitet. Das ersetzt die menschliche
// Lektüre NICHT — es macht sie nur kürzer. `geprueft` bleibt null, bis sie
// stattgefunden hat.
// ─────────────────────────────────────────────────────────────────────────────

export const SPRACHEN = [
  {
    code: 'de',
    htmlLang: 'de',
    ogLocale: 'de_CH',
    ldLang: 'de-CH',
    praefix: '',
    freigegeben: true,
    geprueft: 'November 2026', // Fach- + Rechtsprüfung 20.09.2026; Gruppe D (Ausländerrecht, IPV, Sprache) 11.11.2026
  },
  {
    code: 'fr',
    htmlLang: 'fr',
    ogLocale: 'fr_CH',
    ldLang: 'fr-CH',
    praefix: 'fr/',
    freigegeben: false,
    geprueft: null,
  },
  {
    code: 'it',
    htmlLang: 'it',
    ogLocale: 'it_CH',
    ldLang: 'it-CH',
    praefix: 'it/',
    freigegeben: false,
    geprueft: null,
  },
  {
    code: 'en',
    htmlLang: 'en',
    ogLocale: 'en_GB',
    ldLang: 'en',
    praefix: 'en/',
    freigegeben: false,
    geprueft: null,
  },
  {
    code: 'rm',
    htmlLang: 'rm',
    ogLocale: 'rm_CH',
    ldLang: 'rm-CH',
    praefix: 'rm/',
    freigegeben: false,
    geprueft: null,
    // 🛑 Entscheid Stebler Studios, 21.09.2026: «rumantsch im oktober».
    // Damit ist rm NICHT dasselbe wie fr/it/en. Die drei warten auf eine
    // Gegenlesung, die im September noch kommen kann. Rumantsch wartet
    // bewusst auf den Oktober — dort kann im Studio niemand gegenlesen, und
    // auch kein Prüf-Agent hat eine belastbare Grundlage.
    // Nicht als Rückstand lesen: das ist ein Entscheid, keine offene Aufgabe.
    // Vgl. feedback_luecke_ist_kein_rueckstand.
    vertagtAuf: 'Oktober 2026',
  },
];

export const spracheNachCode = (code) => SPRACHEN.find((s) => s.code === code);
export const freigegebeneSprachen = () => SPRACHEN.filter((s) => s.freigegeben);

// ─── Rahmen-Texte ────────────────────────────────────────────────────────────
//
// Alles, was auf jeder Seite gleich steht: Kopf, Zwischentitel, Vorbehalte,
// Fusszeile. Stand bis zum 21.09.2026 fest im Generator und war damit deutsch
// verdrahtet.
//
// Der Ton folgt `maloja-writing-language`: ruhig, ohne Ausrufezeichen, ohne
// Werbeton, anrede-neutral wo die Sprache es zulässt. Französisch und
// Italienisch siezen (in der App dasselbe), Englisch kennt die Unterscheidung
// nicht, Rumantsch siezt.
// ─────────────────────────────────────────────────────────────────────────────

export const RAHMEN = {
  de: {
    // Erklärseiten mit drei Schichten (Mieten, 27.12.2026): Text am Aufklapper und Name der Wege-Leiste.
    ausfuehrlich: 'Ausführlich lesen',
    weiterVon: 'Weiter von:',
    krumeLabel: 'Sie sind hier',
    start: 'Start',
    faqTitel: 'Häufige Fragen',
    quellenTitel: 'Quellen und Rechner',
    weiterlesenTitel: 'Weiterlesen',
    kurzhinweis:
      'Orientierung, keine Rechts- oder Finanzberatung — massgebend ist die zuständige Stelle. ' +
      'Diese Seite nennt bewusst keine Beträge und Fristen.',
    // Seiten, die nur Bundesrecht erklären (bundesrecht: true, E3 16.11.2026): dort gibt es Fristen und
    // Altersgrenzen, die überall gleich gelten. Der allgemeine Satz «keine Fristen» würde dort nicht stimmen.
    kurzhinweisBund:
      'Orientierung, keine Rechts- oder Finanzberatung — massgebend ist die zuständige Stelle. Diese Seite nennt bewusst keine Beträge; Fristen nur, wo das Bundesrecht sie für alle gleich festlegt.',
    vorbehaltBund:
      'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechts- oder Finanzberatung</strong>. Sie nennt bewusst keine Beträge, Sätze oder Einkommensgrenzen: die ändern regelmässig. Fristen und Altersgrenzen nennt sie nur, wo das Bundesrecht sie für die ganze Schweiz gleich festlegt. Massgebend ist immer die Auskunft beziehungsweise die Verfügung der zuständigen Stelle.',
    // Seiten mit benannten Beträgen (`betraege`, Entscheid Stebler Studios 07.12.2026): nur im deutschen Original.
    kurzhinweisBetraege:
      'Orientierung, keine Rechts- oder Finanzberatung — massgebend ist die zuständige Stelle. Beträge nennt diese Seite nur, wo das Bundesrecht einen Mindestbetrag für alle festlegt, und dann mit Stand.',
    vorbehaltBetraege:
      'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechts- oder Finanzberatung</strong>. Beträge nennt sie nur, wo das Bundesrecht einen Mindestbetrag für die ganze Schweiz festlegt, mit dem Stand darüber; was Ihr Kanton zahlt, kann höher sein. Fristen und feste Sätze nennt sie, wo das Bundesrecht sie für alle gleich festlegt. Massgebend ist immer die Auskunft beziehungsweise die Verfügung der zuständigen Stelle.',
    betraegeStandLabel: 'Stand der Beträge',
    // Bundesrecht-Seiten, die feste Sätze aus dem Gesetz nennen (`saetze` im deutschen Original,
    // Entscheid Stebler Studios 06.12.2026 «Prozente, auch bei Arbeitslosigkeit»). Nur Deutsch: die
    // Übersetzungen nennen die Sätze nicht und tragen weiter kurzhinweisBund / vorbehaltBund.
    kurzhinweisSaetze:
      'Orientierung, keine Rechts- oder Finanzberatung — massgebend ist die zuständige Stelle. Diese Seite nennt bewusst keine Frankenbeträge; feste Sätze, Anzahlen und Fristen nur, wo das Bundesrecht sie für alle gleich festlegt.',
    vorbehaltSaetze:
      'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechts- oder Finanzberatung</strong>. Sie nennt bewusst keine Frankenbeträge oder Einkommensgrenzen: die ändern regelmässig. Feste Sätze, Anzahlen, Fristen und Altersgrenzen nennt sie nur, wo das Bundesrecht sie für die ganze Schweiz gleich festlegt. Auch diese können sich mit einer Gesetzesänderung ändern; welchen Stand sie haben, steht oben. Massgebend ist immer die Auskunft beziehungsweise die Verfügung der zuständigen Stelle, beim Taggeld die Verfügung Ihrer Arbeitslosenkasse.',
    saetzeStandLabel: 'Stand der Sätze',
    // Kantonale Seiten mit festen Zahlen aus einem Konkordat (`zahlen` im deutschen Original, Entscheid Stebler
    // Studios 07.12. und 10.12.2026 für /stipendien/: «Zahlen und Franken, aber mit Wartungsterminen»). Nur
    // Deutsch: die Übersetzungen nennen die Beträge nicht und tragen den allgemeinen Hinweis.
    kurzhinweisZahlen:
      'Orientierung, keine Rechts- oder Finanzberatung — massgebend ist die zuständige Stelle. Diese Seite nennt Mindestregeln, die mehrere Kantone gemeinsam festgelegt haben, und einzelne Regeln des Bundes; Beträge nur dort, wo sie fest im Text der gemeinsamen Regeln stehen, mit dem Datum der nächsten Prüfung.',
    vorbehaltZahlen:
      'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechts- oder Finanzberatung</strong>. Sie nennt keine Einkommensgrenzen und keine Beträge, die jemand erhält: Die legt jeder Kanton selbst fest. Die Beträge auf dieser Seite sind Mindestregeln aus dem Stipendien-Konkordat und gelten nur in den Kantonen, die ihm beigetreten sind. Auch sie können sich ändern; welchen Stand sie haben und wann wir sie wieder prüfen, steht oben. Massgebend ist immer die Auskunft beziehungsweise die Verfügung der zuständigen Stelle, bei Stipendien der Stipendienstelle Ihres Kantons.',
    zahlenStandLabel: 'Stand der Zahlen',
    karteTitel: 'Mit Ihren Angaben lässt sich das in der App durchrechnen.',
    karteText:
      'Ein Schweizer Lebensordner — Steuern, Prämienverbilligung, Sozialhilfe, Mindestlohn, ' +
      'Vorsorge und Notfallkarte an einem Ort. Alle Angaben bleiben auf Ihrem Gerät: kein Konto, ' +
      'keine Übermittlung an einen Server, kein Tracking. Kostenlos und quelloffen.',
    karteBeta:
      'Die App ist zurzeit in einer <strong>geschlossenen Beta</strong> und braucht einen ' +
      'Zugangscode. <strong>Ohne Code lässt sich ein Beispiel ansehen</strong> — mit erfundenen ' +
      'Daten, es wird nichts gespeichert.',
    karteKnopf: 'Beispiel ansehen — ohne Zugangscode',
    quellenLeise:
      'Maloja Plana steht mit diesen Stellen in keiner Verbindung. Die Verlinkung bedeutet keine ' +
      'Zusammenarbeit und keine Billigung. Nicht alle davon sind Behörden — die SKOS etwa ist ein ' +
      'Fachverband, ihre Richtlinien sind Empfehlungen.',
    // Gruppe D K (11.11.2026): ohne SKOS-Quelle auf der Seite ohne den SKOS-Satz.
    quellenLeiseOhneSkos:
      'Maloja Plana steht mit diesen Stellen in keiner Verbindung. Die Verlinkung bedeutet keine ' +
      'Zusammenarbeit und keine Billigung.',
    nurDeutsch: 'nur auf Deutsch verfügbar',
    vorbehalt:
      'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — ' +
      'keine Rechts- oder Finanzberatung</strong>. Sie nennt bewusst keine Beträge, Fristen oder ' +
      'Einkommensgrenzen: die sind kantonal verschieden und ändern regelmässig. Massgebend ist ' +
      'immer die Auskunft beziehungsweise die Verfügung der zuständigen Stelle.',
    geprueftLabel: 'Inhaltlich geprüft',
    rechtlichesLink: 'Impressum, Datenschutz und Haftungsausschluss',
    meldenLink: 'Problem melden',
    fussProjekt: 'Ein unabhängiges Angebot von Stebler Studios',
    sprungLabel: 'Zum Inhalt springen',
    fussQuelloffen: 'Quelloffen unter',
    fussQuellcode: 'Quellcode auf GitHub',
    fussOhneCode: 'ohne Zugangscode lesbar.',
    spracheLabel: 'Sprache',
    // Deutsch ist das Original: kein Entwurfs-, kein Verbindlichkeits-Hinweis.
    entwurfBanner: null,
  },

  fr: {
    // Erklärseiten mit drei Schichten (Mieten, 27.12.2026): Text am Aufklapper und Name der Wege-Leiste.
    ausfuehrlich: 'Lire en détail',
    weiterVon: 'Pour continuer depuis :',
    krumeLabel: 'Vous êtes ici',
    start: 'Accueil',
    faqTitel: 'Questions fréquentes',
    quellenTitel: 'Sources et calculateurs',
    weiterlesenTitel: 'À lire également',
    kurzhinweis:
      'Une orientation, et non un conseil juridique ou financier — seul l’organe compétent fait foi. ' +
      'Cette page ne mentionne volontairement ni montants ni délais.',
    // Seiten, die nur Bundesrecht erklären (bundesrecht: true, E3 16.11.2026): dort gibt es Fristen und
    // Altersgrenzen, die überall gleich gelten. Der allgemeine Satz «keine Fristen» würde dort nicht stimmen.
    kurzhinweisBund:
      'Une orientation, et non un conseil juridique ou financier — seul l’organe compétent fait foi. Cette page ne mentionne volontairement aucun montant ; des délais seulement là où le droit fédéral les fixe de la même manière pour tous.',
    vorbehaltBund:
      'Cette page est une <strong>aide à l’orientation fondée sur des informations publiques — ni conseil juridique ni conseil financier</strong>. Elle ne mentionne volontairement ni montants, ni taux, ni limites de revenu : ceux-ci changent régulièrement. Elle ne cite des délais et des limites d’âge que là où le droit fédéral les fixe de la même manière pour toute la Suisse. Seuls le renseignement ou la décision de l’organe compétent font foi.',
    karteTitel: 'Maloja Plana fait le calcul pour votre situation.',
    karteText:
      'Un classeur de vie suisse — impôts, réduction des primes, aide sociale, salaire minimum, ' +
      'prévoyance et carte d’urgence au même endroit. Toutes les données restent sur votre appareil : ' +
      'pas de compte, aucune transmission à un serveur, aucun traçage. Gratuit et à code source ouvert.',
    karteBeta:
      'L’application est actuellement en <strong>bêta fermée</strong> et nécessite un code d’accès. ' +
      '<strong>Un exemple est consultable sans code</strong> — avec des données fictives, rien n’est ' +
      'enregistré.',
    karteKnopf: 'Voir l’exemple — sans code d’accès',
    quellenLeise:
      'Maloja Plana n’a aucun lien avec ces organismes. Le lien hypertexte n’implique ni collaboration ' +
      'ni approbation. Tous ne sont pas des autorités — la CSIAS, par exemple, est une association ' +
      'professionnelle ; ses normes sont des recommandations.',
    nurDeutsch: 'disponible uniquement en allemand',
    vorbehalt:
      'Cette page est une <strong>aide à l’orientation fondée sur des informations publiques — ni ' +
      'conseil juridique ni conseil financier</strong>. Elle ne mentionne volontairement ni montants, ' +
      'ni délais, ni limites de revenu : ceux-ci varient d’un canton à l’autre et changent ' +
      'régulièrement. Seuls le renseignement ou la décision de l’organe compétent font foi.',
    // Übersetzung: «geprüft» heisst hier «von einem Menschen gelesen», NICHT
    // Fach- und Rechtsprüfung — die galt dem deutschen Text (Rechtsprüfung 05.11.).
    geprueftLabel: 'Traduction relue',
    originalGeprueft: 'Le contenu suit la version allemande, vérifiée sur le fond et sur le plan juridique.',
    rechtlichesLink: 'Mentions légales, protection des données et clause de non-responsabilité',
    meldenLink: 'Signaler un problème',
    fussProjekt: 'Une offre indépendante de Stebler Studios',
    sprungLabel: 'Aller au contenu',
    fussQuelloffen: 'Code source ouvert sous',
    fussQuellcode: 'Code source sur GitHub',
    fussOhneCode: 'consultable sans code d’accès.',
    spracheLabel: 'Langue',
    entwurfBanner:
      'Cette traduction n’a pas encore été relue par une personne. Le texte allemand fait foi.',
    // Ersetzt den Entwurfs-Hinweis, sobald die Sprache freigegeben ist.
    verbindlich: 'Traduction de l’allemand. En cas de divergence, seule la version allemande fait foi.',
  },

  it: {
    // Erklärseiten mit drei Schichten (Mieten, 27.12.2026): Text am Aufklapper und Name der Wege-Leiste.
    ausfuehrlich: 'Leggere in dettaglio',
    weiterVon: 'Per continuare da:',
    krumeLabel: 'Si trova qui',
    start: 'Inizio',
    faqTitel: 'Domande frequenti',
    quellenTitel: 'Fonti e calcolatori',
    weiterlesenTitel: 'Da leggere anche',
    kurzhinweis:
      'Un orientamento, non una consulenza giuridica o finanziaria — fa fede il servizio competente. ' +
      'Questa pagina non indica deliberatamente né importi né termini.',
    // Seiten, die nur Bundesrecht erklären (bundesrecht: true, E3 16.11.2026): dort gibt es Fristen und
    // Altersgrenzen, die überall gleich gelten. Der allgemeine Satz «keine Fristen» würde dort nicht stimmen.
    kurzhinweisBund:
      'Un orientamento, non una consulenza giuridica o finanziaria — fa fede il servizio competente. Questa pagina non indica deliberatamente importi; termini solo dove il diritto federale li fissa allo stesso modo per tutti.',
    vorbehaltBund:
      'Questa pagina è un <strong>ausilio all’orientamento basato su informazioni pubbliche — non è una consulenza giuridica né finanziaria</strong>. Non indica deliberatamente importi, aliquote o limiti di reddito: cambiano regolarmente. Cita termini e limiti d’età solo dove il diritto federale li fissa allo stesso modo per tutta la Svizzera. Fanno fede sempre l’informazione o la decisione del servizio competente.',
    karteTitel: 'Maloja Plana esegue il calcolo per la sua situazione.',
    karteText:
      'Un raccoglitore di vita svizzero — imposte, riduzione dei premi, aiuto sociale, salario minimo, ' +
      'previdenza e scheda d’emergenza in un unico posto. Tutti i dati restano sul suo dispositivo: ' +
      'nessun account, nessuna trasmissione a un server, nessun tracciamento. Gratuito e open source.',
    karteBeta:
      'L’applicazione è attualmente in <strong>beta chiusa</strong> e richiede un codice d’accesso. ' +
      '<strong>Senza codice è possibile consultare un esempio</strong> — con dati fittizi, non viene ' +
      'salvato nulla.',
    karteKnopf: 'Guardare l’esempio — senza codice d’accesso',
    quellenLeise:
      'Maloja Plana non ha alcun legame con questi enti. Il collegamento non implica collaborazione ' +
      'né approvazione. Non tutti sono autorità — la COSAS, ad esempio, è un’associazione di settore; ' +
      'le sue direttive sono raccomandazioni.',
    nurDeutsch: 'disponibile solo in tedesco',
    vorbehalt:
      'Questa pagina è un <strong>ausilio all’orientamento basato su informazioni pubbliche — non è ' +
      'una consulenza giuridica né finanziaria</strong>. Non indica deliberatamente importi, termini ' +
      'o limiti di reddito: variano da cantone a cantone e cambiano regolarmente. Fanno fede sempre ' +
      'l’informazione o la decisione del servizio competente.',
    geprueftLabel: 'Traduzione riletta',
    originalGeprueft: 'Il contenuto segue la versione tedesca, verificata nel merito e sul piano giuridico.',
    rechtlichesLink: 'Impressum, protezione dei dati ed esclusione di responsabilità',
    meldenLink: 'Segnalare un problema',
    fussProjekt: 'Un’offerta indipendente di Stebler Studios',
    sprungLabel: 'Vai al contenuto',
    fussQuelloffen: 'Open source con licenza',
    fussQuellcode: 'Codice sorgente su GitHub',
    fussOhneCode: 'consultabile senza codice d’accesso.',
    spracheLabel: 'Lingua',
    entwurfBanner:
      'Questa traduzione non è ancora stata riletta da una persona. Fa fede il testo tedesco.',
    verbindlich: 'Traduzione dal tedesco. In caso di divergenze fa fede unicamente la versione tedesca.',
  },

  en: {
    // Erklärseiten mit drei Schichten (Mieten, 27.12.2026): Text am Aufklapper und Name der Wege-Leiste.
    ausfuehrlich: 'Read in full',
    weiterVon: 'Continue from:',
    krumeLabel: 'You are here',
    start: 'Home',
    faqTitel: 'Frequently asked questions',
    quellenTitel: 'Sources and calculators',
    weiterlesenTitel: 'Further reading',
    kurzhinweis:
      'Orientation, not legal or financial advice — the competent authority is what counts. ' +
      'This page deliberately gives no amounts and no deadlines.',
    // Seiten, die nur Bundesrecht erklären (bundesrecht: true, E3 16.11.2026): dort gibt es Fristen und
    // Altersgrenzen, die überall gleich gelten. Der allgemeine Satz «keine Fristen» würde dort nicht stimmen.
    kurzhinweisBund:
      'Orientation, not legal or financial advice — the competent authority is what counts. This page deliberately gives no amounts; deadlines only where federal law sets them the same for everyone.',
    vorbehaltBund:
      'This page is <strong>orientation based on public information — not legal or financial advice</strong>. It deliberately gives no amounts, rates or income limits: these change regularly. It mentions deadlines and age limits only where federal law sets them the same for all of Switzerland. What counts is always the information or the ruling of the competent authority.',
    karteTitel: 'Maloja Plana works this out for your situation.',
    karteText:
      'A Swiss life folder — taxes, premium reduction, social assistance, minimum wage, pension ' +
      'provision and emergency card in one place. Everything stays on your device: no account, ' +
      'nothing sent to a server, no tracking. Free and open source.',
    karteBeta:
      'The app is currently in a <strong>closed beta</strong> and needs an access code. ' +
      '<strong>An example can be viewed without a code</strong> — with invented data; nothing is saved.',
    karteKnopf: 'View the example — no access code',
    quellenLeise:
      'Maloja Plana has no connection with these organisations. Linking to them implies neither ' +
      'cooperation nor endorsement. Not all of them are authorities — SKOS, for instance, is a ' +
      'professional association, and its guidelines are recommendations.',
    nurDeutsch: 'available in German only',
    vorbehalt:
      'This page is <strong>orientation based on public information — not legal or financial ' +
      'advice</strong>. It deliberately gives no amounts, deadlines or income limits: these differ ' +
      'from canton to canton and change regularly. What counts is always the information or the ' +
      'ruling of the competent authority.',
    geprueftLabel: 'Translation proofread',
    originalGeprueft: 'The content follows the German version, which has been reviewed for substance and legal accuracy.',
    rechtlichesLink: 'Legal notice, data protection and disclaimer',
    meldenLink: 'Report a problem',
    fussProjekt: 'An independent offering by Stebler Studios',
    sprungLabel: 'Skip to content',
    fussQuelloffen: 'Open source under',
    fussQuellcode: 'Source code on GitHub',
    fussOhneCode: 'readable without an access code.',
    spracheLabel: 'Language',
    entwurfBanner:
      'This translation has not yet been read by a person. The German text is authoritative.',
    verbindlich: 'Translated from German. Where versions differ, only the German version is binding.',
  },

  rm: {
    // Erklärseiten mit drei Schichten (Mieten, 27.12.2026): Text am Aufklapper und Name der Wege-Leiste.
    ausfuehrlich: 'Leger en detagl',
    weiterVon: 'Per cuntinuar da:',
    krumeLabel: 'Vus essas qua',
    start: 'Entrada',
    faqTitel: 'Dumondas frequentas',
    quellenTitel: 'Funtaunas e calculaturs',
    weiterlesenTitel: 'Leger vinavant',
    kurzhinweis:
      'In’orientaziun, betg ina cussegliaziun giuridica u finanziala — decisiv è il post cumpetent. ' +
      'Questa pagina numna a posta nagins imports e nagins termins.',
    // Seiten, die nur Bundesrecht erklären (bundesrecht: true, E3 16.11.2026): dort gibt es Fristen und
    // Altersgrenzen, die überall gleich gelten. Der allgemeine Satz «keine Fristen» würde dort nicht stimmen.
    kurzhinweisBund:
      'In’orientaziun, betg ina cussegliaziun giuridica u finanziala — decisiv è il post cumpetent. Questa pagina numna a posta nagins imports; termins mo là, nua ch’il dretg federal als fixescha per tuts en il medem moda.',
    vorbehaltBund:
      'Questa pagina è in <strong>agid d’orientaziun sin fundament d’infurmaziuns publicas — betg ina cussegliaziun giuridica u finanziala</strong>. Ella numna a posta nagins imports, naginas quotas e nagins limits d’entrada: quels midan regularmain. Termins e limits da vegliadetgna numna ella mo là, nua ch’il dretg federal als fixescha per tut la Svizra en il medem moda. Decisiv è adina l’infurmaziun respectivamain la disposiziun dal post cumpetent.',
    karteTitel: 'Cun Vossas indicaziuns sa lascha quai calcular en l’applicaziun.',
    karteText:
      'In classeur da vita svizzer — taglias, reducziun da premi, agid social, salari minimal, ' +
      'prevenziun e carta d’urgenza en in lieu. Tut las indicaziuns restan sin Voss apparat: nagin ' +
      'conto, nagina transmissiun ad in server, nagin tracking. Gratuit e da funtauna averta.',
    karteBeta:
      'L’applicaziun è actualmain en ina <strong>beta serrada</strong> e dovra in code d’access. ' +
      '<strong>Senza code sa laschar guardar in exempel</strong> — cun datas inventadas, i na vegn ' +
      'memorisà nagut.',
    karteKnopf: 'Guardar l’exempel — senza code d’access',
    quellenLeise:
      'Maloja Plana n’ha nagina relaziun cun quests posts. Il link na munta ni collavuraziun ni ' +
      'approvaziun. Betg tuts èn autoritads — la SKOS per exempel è ina associaziun professiunala, ' +
      'sias directivas èn recumandaziuns.',
    nurDeutsch: 'disponibel mo per tudestg',
    vorbehalt:
      'Questa pagina è in <strong>agid d’orientaziun sin fundament d’infurmaziuns publicas — betg ' +
      'ina cussegliaziun giuridica u finanziala</strong>. Ella numna a posta nagins imports, nagins ' +
      'termins e nagins limits d’entrada: quels differeschan da chantun a chantun e midan ' +
      'regularmain. Decisiv è adina l’infurmaziun respectivamain la disposiziun dal post cumpetent.',
    geprueftLabel: 'Cuntegn verifitgà',
    rechtlichesLink: 'Impressum, protecziun da datas e exclusiun da responsabladad',
    meldenLink: 'Annunziar in problem',
    fussProjekt: 'Ina purschida independenta da Stebler Studios', // TODO(rm): Absender gegenlesen (29.11.2026, «purschida»/«independent» aus src/i18n/rm.js)
    sprungLabel: 'Siglir al cuntegn',
    fussQuelloffen: 'Da funtauna averta sut',
    fussQuellcode: 'Code da funtauna sin GitHub',
    fussOhneCode: 'legibel senza code d’access.',
    spracheLabel: 'Lingua',
    entwurfBanner:
      'Questa translaziun n’è anc betg vegnida legida d’ina persuna. Decisiv è il text tudestg.',
    // Gruppe E, S10: ohne diesen Satz fiele bei der Freigabe «Deutsch gilt» ganz weg. Nur aus Wörtern des
    // Banners gebaut; vor der Freigabe muttersprachlich lesen lassen wie den ganzen rm-Rahmen.
    verbindlich: 'Translaziun. Decisiv è il text tudestg.',
  },
};

// Eigenbezeichnung für den Sprachumschalter — immer in der eigenen Sprache,
// nie übersetzt («Deutsch», nicht «allemand»).
export const SPRACHNAME = {
  de: 'Deutsch',
  fr: 'Français',
  it: 'Italiano',
  en: 'English',
  rm: 'Rumantsch',
};
