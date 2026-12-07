// ─── Italienische Fassung der öffentlichen Erklärseiten ──────────────────────
//
// Übersetzung des deutschen Originals in `scripts/seiten-inhalt.mjs`.
// 🛑 NICHT von einem Menschen gegengelesen — `freigegeben: false`.
//
// ─── TERMINOLOGIE (aus `src/i18n/it.js`, nicht neu erfunden) ────────────────
//   Prämienverbilligung  → riduzione individuale dei premi (RIP)
//   Sozialhilfe          → aiuto sociale
//   Ergänzungsleistungen → prestazioni complementari (PC)
//   SKOS                 → COSAS
//   Veranlagung          → tassazione    · Verfügung → decisione
//   Steuerfuss           → moltiplicatore d’imposta · einfache Steuer → imposta semplice
//   KVG → LAMal · DBG → LIFD · UWG → LCSl · DSG → LPD
//
// 🛑 Struktur und Absatzzahl folgen dem Original eins zu eins — siehe fr.mjs.
// ─────────────────────────────────────────────────────────────────────────────

export const SEITEN = [
  // ─── Pillar ───────────────────────────────────────────────────────────────
  {
    pfad: 'was-steht-mir-zu',
    titel: 'A che cosa ho diritto? Una panoramica per la Svizzera',
    beschreibung:
      'In Svizzera il sostegno è ripartito tra Confederazione, Cantoni e Comuni — molto resta inutilizzato perché non se ne conosce l’esistenza. Una panoramica, tema per tema.',
    brotkrume: 'A che cosa ho diritto?',
    vorspann:
      'In Svizzera il sostegno non proviene da un’unica cassa, ma da molte piccole — ripartite tra Confederazione, Cantoni e Comuni. Chi ha diritto a che cosa dipende quindi fortemente dal luogo di domicilio. Il motivo più frequente per cui le prestazioni non vengono riscosse non è la mancanza di un diritto. È il non sapere che esistono.',
    abschnitte: [
      {
        titel: 'Tre livelli che non si coordinano',
        absaetze: [
          'La <strong>Confederazione</strong> fissa spesso soltanto il quadro: prescrive che una prestazione debba esistere e ne lascia in gran parte la configurazione ai Cantoni. Vale ad esempio per la riduzione dei premi.',
          'I <strong>Cantoni</strong> riempiono questo quadro — con limiti propri, moduli propri, termini propri. Due economie domestiche con cifre identiche possono essere trattate diversamente in due Cantoni. Non è un difetto del sistema, è il sistema.',
          'I <strong>Comuni</strong> eseguono in diversi ambiti quanto il Cantone decide — nell’aiuto sociale sono spesso l’interlocutore con cui si ha effettivamente a che fare.',
          'In pratica: non esiste una risposta generale alla domanda «ne ho diritto?». Esiste solo la risposta per il suo luogo di domicilio, la sua situazione e il suo anno.',
        ],
      },
      {
        titel: 'I temi nel dettaglio',
        absaetze: [
          'Tre ambiti riguardano la maggior parte delle persone, e per tutti e tre vale la pena dare un’occhiata anche quando si pensa di non essere interessati:',
        ],
        verweise: ['praemienverbilligung', 'sozialhilfe', 'steuern'],
      },
      {
        titel: 'Perché tanto rimane inutilizzato',
        absaetze: [
          'Un diritto di cui nessuno è a conoscenza non viene fatto valere. Vi si aggiungono ostacoli che con il diritto stesso non hanno nulla a che fare: moduli in una lingua che occorre prima imparare. Termini che da nessuna parte figurano insieme. Il timore di sbagliare. E l’idea diffusa che il sostegno sia una cosa per altri.',
          'Nulla di tutto ciò cambia qualcosa al diritto. Ma tutto ciò fa sì che non venga fatto valere.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Come faccio a sapere a che cosa ho diritto?',
        antwort:
          'La via più affidabile passa dal servizio che decide effettivamente — quindi dal proprio Cantone, rispettivamente dal proprio Comune. Calcolatori e panoramiche come quelli qui collegati danno un primo orientamento sull’opportunità di una domanda. Fa sempre fede soltanto la decisione del servizio competente.',
      },
      {
        frage: 'Perché è diverso a seconda del Cantone?',
        antwort:
          'Perché per molte prestazioni la Confederazione fissa deliberatamente soltanto il quadro e i Cantoni lo riempiono. Essi stabiliscono limiti di reddito, procedure e termini propri. Un trasloco oltre il confine cantonale può quindi modificare il diritto, anche se nient’altro è cambiato.',
      },
      {
        frage: 'Devo sempre presentare personalmente una domanda?',
        antwort:
          'Varia a seconda della prestazione e del Cantone. Per alcune prestazioni i servizi la contattano di propria iniziativa, per altre senza domanda non succede nulla. Nel dubbio vale: informarsi non costa nulla, e una domanda non presentata non viene mai accolta. Senza passaporto svizzero vale un’eccezione per l’aiuto sociale: riceverlo può avere conseguenze per il permesso di soggiorno; si faccia consigliare prima della domanda (maggiori dettagli alla pagina Aiuto sociale).',
      },
      {
        frage: 'Quanto costa Maloja Plana?',
        antwort:
          'Nulla. Maloja Plana è gratuito e open source. Non c’è alcun account, alcuna pubblicità e alcun tracciamento; tutti i dati restano sul proprio dispositivo.',
      },
    ],
    quellen: ['bwoKantone', 'bsvEL', 'ahvMerkblatt'],
  },

  // ─── Riduzione dei premi ──────────────────────────────────────────────────
  {
    pfad: 'praemienverbilligung',
    titel: 'Riduzione dei premi: chi ne ha diritto',
    beschreibung:
      'La riduzione individuale dei premi (RIP) è un contributo al premio della cassa malati. La Confederazione fissa il quadro, i Cantoni decidono — che cosa significa per lei.',
    brotkrume: 'Riduzione dei premi',
    vorspann:
      'La riduzione individuale dei premi — spesso abbreviata RIP — è un contributo dell’ente pubblico al premio dell’assicurazione malattie. È prevista dalla legge sull’assicurazione malattie (LAMal), ma la Confederazione non la esegue: lo fanno i Cantoni, ciascuno secondo regole proprie, nel quadro del diritto federale.',
    abschnitte: [
      {
        titel: 'Che cosa prescrive la Confederazione e che cosa decide il Cantone',
        absaetze: [
          'La Confederazione prescrive <em>che</em> una riduzione dei premi debba esistere, fissa a tal fine requisiti minimi e partecipa al suo finanziamento. Nel quadro di questi requisiti, il Cantone decide chi la riceve e in quale misura.',
          'Tre prescrizioni valgono ovunque. Per i redditi bassi e medi i Cantoni riducono i premi dei figli di almeno l’80 per cento e quelli dei giovani adulti in formazione di almeno il 50 per cento (art. 65 cpv. 1bis LAMal). Ogni Cantone stabilisce la quota massima che il premio può rappresentare rispetto al reddito disponibile (art. 65 cpv. 1ter LAMal). E una volta accertato il diritto, il versamento deve avvenire in modo che Lei non debba anticipare il premio (art. 65 cpv. 3 LAMal).',
          'Concretamente, da Cantone a Cantone differiscono: i limiti di reddito e di sostanza, il modo stesso in cui il reddito determinante viene calcolato, il fatto di dover presentare una domanda oppure di essere contattati, e i termini.',
          'Ovunque uguale è invece <strong>dove va il denaro</strong>: il Cantone versa il contributo direttamente alla cassa malati, non alla persona assicurata. Ciò figura nella LAMal e non rientra nel margine di manovra cantonale.',
          'Per questo la frase «da noi si riceve qualcosa a partire da un reddito di X» porta raramente lontano. Vale al massimo per un Cantone, e anche lì soltanto per un anno.',
        ],
      },
      {
        titel: 'Quali cifre contano',
        absaetze: [
          'Di regola i Cantoni si basano sui dati fiscali — e spesso non su quelli dell’anno in corso, bensì su una tassazione anteriore già cresciuta in giudicato. Ciò ha una conseguenza che sorprende: chi quest’anno guadagna nettamente meno in molti Cantoni non se lo vede considerare automaticamente — altri ne tengono conto soltanto con il conteggio definitivo successivo.',
          'La LAMal prescrive tuttavia che, nell’esame delle condizioni d’ottenimento, i Cantoni considerino, su richiesta particolare della persona assicurata, le circostanze economiche e familiari più recenti (art. 65 cpv. 3 LAMal). Il suo Cantone disciplina i dettagli, ad esempio condizioni, documenti, termini e decorrenza. Un diritto alla riduzione non ne deriva automaticamente. Le informazioni sono fornite dal servizio competente — per lo più la cassa cantonale di compensazione o l’istituto cantonale delle assicurazioni sociali, in singoli Cantoni però l’amministrazione delle contribuzioni o il Comune di domicilio.',
        ],
      },
      {
        titel: 'L’equivoco più frequente',
        absaetze: [
          'Molti presumono che con un reddito da attività lucrativa in linea di principio non si riceva nulla. Non è così: la riduzione dei premi non è una prestazione riservata a chi non lavora. Famiglie con figli, persone in formazione ed economie domestiche con reddito medio vi rientrano in molti Cantoni.',
          'Il secondo equivoco frequente è che una domanda respinta una volta valga per sempre. Vale per il suo anno. Se cambiano reddito, economia domestica o Cantone di domicilio, è una nuova questione.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ho diritto alla riduzione dei premi?',
        antwort:
          'Dipende dal Cantone di domicilio, dal reddito e dalla sostanza determinanti e dalla grandezza dell’economia domestica — tutti e tre ponderati diversamente a seconda del Cantone. Non esiste un limite valido ovunque. Decide in modo vincolante il servizio competente: per lo più la cassa cantonale di compensazione o l’istituto cantonale delle assicurazioni sociali, in singoli Cantoni l’amministrazione delle contribuzioni o il Comune di domicilio. Un’eccezione vale nel settore dell’asilo: con un permesso N o S il diritto è sospeso finché si riceve, in tutto o in parte, l’aiuto sociale (art. 82a cpv. 7 LAsi). Lo stesso vale con un permesso F, salvo se l’entrata risale a più di sette anni fa (art. 86 cpv. 2 LStrI, art. 5b OAsi 2). Per i rifugiati ammessi provvisoriamente possono valere altre regole; lo chiarisce il servizio cantonale.',
      },
      {
        frage: 'Devo presentare una domanda?',
        antwort:
          'In alcuni Cantoni gli aventi diritto vengono contattati d’ufficio, in altri la domanda va presentata da sé. Poiché la materia è disciplinata a livello cantonale e può cambiare, vale la pena informarsi presso il proprio servizio cantonale — anche se in un anno precedente si è già ricevuto qualcosa.',
      },
      {
        frage: 'Quale reddito viene calcolato?',
        antwort:
          'Di regola un reddito derivato dalla tassazione fiscale, spesso di un anno anteriore, e spesso con aggiunte e deduzioni cantonali. Il reddito lordo del mese in corso non è quasi mai la cifra determinante.',
      },
      {
        frage: 'E se il mio reddito è fortemente diminuito?',
        antwort:
          'Allora vale la pena informarsi in modo particolare. La LAMal prescrive che, nell’esame delle condizioni d’ottenimento, i Cantoni considerino, su richiesta particolare della persona assicurata, le circostanze economiche e familiari più recenti (art. 65 cpv. 3 LAMal). Il suo Cantone disciplina i dettagli, ad esempio condizioni, documenti, termini e decorrenza. Un diritto alla riduzione non ne deriva automaticamente. Conviene informarsi presso il servizio competente, anche se la tassazione determinante indica ancora un reddito più elevato.',
      },
    ],
    quellen: ['priminfo', 'fedlexKvgArt65'],
  },

  // ─── Aiuto sociale ────────────────────────────────────────────────────────
  {
    pfad: 'sozialhilfe',
    titel: 'L’aiuto sociale in Svizzera — un orientamento',
    beschreibung:
      'Chi decide sull’aiuto sociale, di che cosa si compone e perché le direttive COSAS non sono automaticamente legge. Un inquadramento senza cifre.',
    brotkrume: 'Aiuto sociale',
    vorspann:
      'L’aiuto sociale è il gradino più basso della rete svizzera — interviene là dove tutto il resto non basta o non basta più. Competenti non sono la Confederazione, bensì i Cantoni e, in molti di essi, i Comuni.',
    abschnitte: [
      {
        titel: 'Sussidiario significa: prima tutto il resto',
        absaetze: [
          'L’aiuto sociale è <strong>sussidiario</strong>. Prima che entri in considerazione vengono esaminati altri diritti: salario, indennità di disoccupazione, rendite, prestazioni complementari, riduzione dei premi, contributi di mantenimento, borse di studio. Viene considerata anche la sostanza propria, per la quale i Cantoni conoscono una franchigia il cui importo differisce.',
          'È il motivo per cui un’iscrizione comincia spesso con molte domande su prestazioni del tutto diverse. Non si tratta di sfiducia, bensì dell’ordine previsto dalla legge.',
          'Senza passaporto svizzero, ricevere l’aiuto sociale può avere conseguenze per il soggiorno. Con un permesso di dimora o di soggiorno di breve durata (B, L) può essere un motivo di revoca del permesso; con un permesso di domicilio (C), se l’aiuto è percepito in modo durevole e in larga misura (art. 62 cpv. 1 lett. e e art. 63 cpv. 1 lett. c LStrI). Con un permesso F può rendere più difficile una futura domanda di ricongiungimento familiare o di permesso di dimora (art. 85c cpv. 1 lett. c e art. 84 cpv. 5 LStrI). Per i cittadini di Stati UE/AELS valgono in parte altre regole. Si faccia consigliare prima da un servizio di consulenza o dal servizio sociale. Indipendentemente dallo statuto di soggiorno, in una situazione di bisogno ha diritto al minimo indispensabile per vivere (art. 12 Cost., più sotto).',
        ],
      },
      {
        titel: 'Le direttive COSAS sono raccomandazioni, non legge',
        absaetze: [
          'È il punto più spesso trascurato. Le direttive della Conferenza svizzera delle istituzioni dell’azione sociale (COSAS) sono <strong>raccomandazioni</strong>. Diventano vincolanti soltanto nella misura in cui un Cantone le recepisce nel proprio diritto — e i Cantoni lo fanno in misura diversa.',
          'In pratica significa: un calcolatore COSAS dà un buon primo orientamento, ma non è una promessa. Ciò che vale nel suo caso figura nella legislazione cantonale in materia di assistenza sociale e nella decisione del servizio competente.',
        ],
      },
      {
        titel: 'Di che cosa si compone tipicamente il sostegno',
        absaetze: [
          'Nella maggior parte dei Cantoni si tratta di tre elementi: un <strong>fabbisogno di base</strong> per il sostentamento, le <strong>spese di alloggio</strong> nei limiti usuali del luogo, e le <strong>cure mediche di base</strong>. Vi si possono aggiungere prestazioni circostanziali.',
          'Gli importi non li indichiamo qui deliberatamente: differiscono a seconda del Cantone e della grandezza dell’economia domestica e vengono adeguati regolarmente. Una cifra su una pagina come questa sarebbe errata dopo poco tempo.',
        ],
      },
      {
        titel: 'Diritto all’aiuto in situazioni di bisogno', // Randtitel BV Art. 12 (Fedlex, Fassung 3.3.2024); vorher absolut, vgl. BGE 130 I 71 E. 4.3 und 6
        absaetze: [
          'Indipendentemente da tutto quanto precede, la <strong>Costituzione federale, articolo 12</strong>, sancisce il diritto all’aiuto in situazioni di bisogno: chi è nel bisogno e non è in grado di provvedere a sé stesso ha diritto d’essere aiutato e assistito e di ricevere i mezzi indispensabili per un’esistenza dignitosa.',
          'Questo diritto spetta a ogni persona in Svizzera. Non è la stessa cosa dell’aiuto sociale e copre meno — ma è il limite inferiore al di sotto del quale non si può scendere.',
        ],
      },
    ],
    faq: [
      {
        frage: 'A quanto aiuto sociale ho diritto?',
        antwort:
          'Si misura in base al luogo di domicilio, alla grandezza dell’economia domestica, al reddito, alla sostanza e alle spese effettive di alloggio e di salute — e segue il diritto cantonale. Non esiste una cifra valida ovunque. Un orientamento provvisorio lo danno i calcolatori di aiuto sociale; fa fede la decisione del servizio competente.',
      },
      {
        frage: 'Le direttive COSAS sono legge?',
        antwort:
          'No. Sono raccomandazioni della Conferenza svizzera delle istituzioni dell’azione sociale. Sono vincolanti soltanto nella misura in cui un Cantone le ha recepite nel proprio diritto. Per questo una stessa situazione può essere valutata diversamente a seconda del Cantone.',
      },
      {
        frage: 'Devo prima esaurire la mia sostanza?',
        antwort:
          'La sostanza viene computata, ma non integralmente: i Cantoni conoscono una franchigia che non viene toccata. Il suo importo differisce a seconda del Cantone e dell’economia domestica. Il servizio competente effettua il calcolo nel singolo caso.',
      },
      {
        frage: 'Qual è la differenza rispetto alle prestazioni complementari?',
        antwort:
          'Le prestazioni complementari (PC) appartengono al primo pilastro ed entrano di regola in considerazione quando una prestazione dell’AVS o dell’AI non copre il fabbisogno vitale. Sono disciplinate dal diritto federale e non sono aiuto sociale. Un diritto alle PC prevale sull’aiuto sociale.',
      },
      {
        frage: 'L’aiuto sociale ha conseguenze sul mio permesso di soggiorno?',
        antwort:
          'Senza passaporto svizzero può averne. Con un permesso B o L riceverlo può essere un motivo di revoca del permesso, con un permesso C se percepito in modo durevole e in larga misura (art. 62 cpv. 1 lett. e e art. 63 cpv. 1 lett. c LStrI). Con un permesso F può rendere più difficile una futura domanda di ricongiungimento familiare o di permesso di dimora (art. 85c cpv. 1 lett. c e art. 84 cpv. 5 LStrI). Con un permesso N o S, e con un permesso F nei primi sette anni dopo l’entrata, inoltre, la riduzione dei premi è sospesa finché si riceve l’aiuto sociale (art. 82a cpv. 7 LAsi, art. 5b OAsi 2). Si faccia consigliare prima da un servizio di consulenza o dal servizio sociale.',
      },
      {
        frage: 'Devo restituire l’aiuto sociale?',
        antwort:
          'Se e quando, lo stabilisce il Cantone — per esempio se più tardi si aggiunge un’eredità o una sostanza più consistente. Inoltre i parenti in linea retta, per esempio genitori, figli, nonni e nipoti, possono essere tenuti all’assistenza se vivono in condizioni agiate (art. 328 cpv. 1 CC). Che cosa vale nel Suo caso, glielo dice il servizio competente.',
      },
    ],
    quellen: ['skosRechner', 'bsvEL', 'bwoKantone'],
  },

  // ─── Imposte ──────────────────────────────────────────────────────────────
  {
    pfad: 'steuern',
    titel: 'Le imposte in Svizzera: Confederazione, Cantone, Comune',
    beschreibung:
      'Perché lo stesso salario viene tassato in modo molto diverso a seconda del luogo di domicilio — i tre livelli, il moltiplicatore d’imposta e che cosa significa in pratica.',
    brotkrume: 'Imposte',
    vorspann:
      'Chi in Svizzera paga l’imposta sul reddito la paga di regola contemporaneamente in tre punti: alla Confederazione, al Cantone e al Comune. Solo il primo è uguale ovunque. Gli altri due sono il motivo per cui lo stesso salario porta, in due luoghi di domicilio, a conteggi sensibilmente diversi.',
    abschnitte: [
      {
        titel: 'L’imposta federale diretta è ovunque la stessa',
        absaetze: [
          'L’imposta federale diretta si fonda sulla legge federale sull’imposta federale diretta (LIFD) e conosce per tutta la Svizzera la stessa tariffa. Distingue secondo lo stato civile e l’economia domestica, ma non secondo il luogo di domicilio.',
          'Viene tuttavia riscossa dal Cantone — la dichiarazione d’imposta è la stessa.',
          'Diverso è il caso dell’<strong>imposta alla fonte</strong>: se lavora in Svizzera senza permesso di domicilio, per esempio con un permesso B, il datore di lavoro trattiene l’imposta direttamente dal salario (art. 83 LIFD). Se il salario lordo è inferiore a un limite legale, di regola non c’è una dichiarazione d’imposta. Altre deduzioni, per esempio per il pilastro 3a, sono allora possibili solo con una tassazione ordinaria ulteriore; va chiesta entro il 31 marzo dell’anno successivo, in caso di partenza entro la notifica di partenza (art. 89a cpv. 3 LIFD). Al di sopra, la tassazione ordinaria avviene d’ufficio (art. 89 LIFD, art. 9 OIFo).',
        ],
      },
      {
        titel: 'Cantone e Comune: tariffa per moltiplicatore',
        absaetze: [
          'A livello cantonale e comunale si combinano due grandezze. La <strong>tariffa</strong> stabilisce quanta imposta un determinato reddito imponibile genera — ne risulta la cosiddetta imposta semplice. Il <strong>moltiplicatore d’imposta</strong> è un fattore applicato a quest’ultima, per lo più indicato in percentuale, che Cantone e Comune fissano ciascuno per sé e possono adeguare ogni anno.',
          'A seconda del Cantone e della confessione, sul conteggio figurano ulteriori voci, ad esempio l’imposta di culto o un’imposta personale. Sono per lo più modeste, ma spiegano perché la somma non corrisponde esattamente a quanto indica un semplice calcolatore del reddito.',
          'Due Comuni dello stesso Cantone hanno quindi la stessa tariffa, ma ciascuno il proprio moltiplicatore — che può differire. Tra due Cantoni differiscono invece sia la tariffa sia il moltiplicatore. È questa la vera leva dietro i noti confronti intercantonali. In singoli Cantoni vi sono inoltre particolarità, ad esempio Comuni senza imposta comunale propria.',
        ],
      },
      {
        titel: 'Che cosa viene dedotto dal reddito',
        absaetze: [
          'Non viene tassato il salario, bensì il <strong>reddito imponibile</strong> — ossia ciò che resta dopo le deduzioni ammesse. Ne fanno parte, a seconda della situazione, le spese professionali, i contributi al pilastro 3a, le spese di malattia oltre una soglia, le deduzioni per figli e per la loro custodia e altre ancora.',
          'Quali deduzioni siano ammesse e in quale misura differisce tra Confederazione e Cantone e tra i Cantoni. È spesso qui che si perde denaro — non per indicazioni errate, bensì per deduzioni che nessuno ha iscritto.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Perché pago diversamente da qualcuno del Cantone vicino?',
        antwort:
          'Perché il Cantone stabilisce la tariffa e Cantone e Comune decidono ciascuno il proprio moltiplicatore d’imposta. Solo l’imposta federale diretta è uguale ovunque. Lo stesso salario può così portare a conteggi nettamente diversi a seconda del luogo di domicilio.',
      },
      {
        frage: 'Che cos’è il moltiplicatore d’imposta?',
        antwort:
          'Un fattore applicato all’imposta semplice, per lo più indicato in percentuale, che Cantone e Comune decidono ciascuno per sé. La tariffa dice quanto ammonta l’imposta semplice; il moltiplicatore dice con quale fattore essa viene riscossa. I due insieme danno l’imposta cantonale e comunale.',
      },
      {
        frage: 'Quali deduzioni posso fare?',
        antwort:
          'Dipende dalla situazione e dal Cantone — frequenti sono le spese professionali, i contributi al pilastro 3a, le spese di malattia e infortunio oltre una soglia nonché le deduzioni per figli e per la loro custodia. Importi e presupposti differiscono tra Confederazione e Cantone; fanno fede le istruzioni del proprio Cantone.',
      },
      {
        frage: 'Dove posso calcolare in modo vincolante?',
        antwort:
          'Fa fede da ultimo la tassazione dell’amministrazione cantonale delle contribuzioni. Per un calcolo previsionale attendibile l’Amministrazione federale delle contribuzioni mette a disposizione un calcolatore che tiene conto di Confederazione, Cantone e Comune.',
      },
    ],
    quellen: ['estvRechner'],
  },

  // ─── Prestazioni complementari (14.11.2026) ───────────────────────────────
  // Termini da src/i18n/it.js e dal promemoria 5.01 in italiano: PC, organo PC, spese
  // riconosciute, redditi computabili, spese di malattia e d’invalidità.
  // LPC = ELG · OPC = ELV · LStrI = AIG.
  {
    pfad: 'ergaenzungsleistungen',
    titel: 'Le prestazioni complementari all’AVS e all’AI',
    beschreibung:
      'Quando entrano in considerazione le prestazioni complementari (PC), come vengono calcolate e perché non sono aiuto sociale. Un inquadramento senza cifre.',
    brotkrume: 'Prestazioni complementari',
    vorspann:
      'Le prestazioni complementari, in breve PC, aiutano là dove una rendita dell’AVS o dell’AI e gli altri redditi non bastano per il minimo vitale. Sono disciplinate nella legge federale sulle prestazioni complementari (LPC) e sono un diritto legale, non una concessione. Vengono versate dai Cantoni.',
    abschnitte: [
      {
        titel: 'Senza una prestazione dell’AVS o dell’AI non ci sono PC',
        absaetze: [
          'Le PC presuppongono una prestazione dell’AVS o dell’AI: una rendita di vecchiaia o per superstiti dell’AVS, anche anticipata, una rendita dell’AI, un assegno per grandi invalidi dell’AI o un’indennità giornaliera dell’AI versata ininterrottamente da almeno sei mesi. A ciò si aggiungono il domicilio e la dimora abituale in Svizzera (art. 4 LPC).',
          'Per le straniere e gli stranieri vale inoltre una durata minima di soggiorno: di regola dieci anni ininterrotti in Svizzera, cinque anni per i rifugiati e gli apolidi (art. 5 LPC). Per i cittadini di uno Stato dell’UE o dell’AELS non vale.',
          'Chi non ha una rendita solo perché mancano anni di contribuzione può, a determinate condizioni, ricevere comunque le PC (art. 4 LPC). Chi si trova nel bisogno senza alcuna prestazione dell’AVS o dell’AI si rivolge all’aiuto sociale del Comune di domicilio.',
        ],
      },
      {
        titel: 'Il divario tra spese e redditi',
        absaetze: [
          'La PC annua corrisponde alla quota delle <strong>spese riconosciute</strong> che supera i <strong>redditi computabili</strong> (art. 9 LPC). Tra le spese figurano ad esempio un importo per il fabbisogno generale vitale, la pigione fino a un importo massimo e un importo per il premio della cassa malati (art. 10 LPC). Tra i redditi figurano le rendite, una parte del reddito da attività lucrativa e una parte della sostanza (art. 11 LPC).',
          'Ha diritto solo chi possiede una sostanza inferiore a una soglia legale; un immobile abitato dal proprietario non viene considerato per questa soglia (art. 9a LPC). La sostanza alla quale una persona ha rinunciato senza controprestazione, ad esempio con una donazione, viene computata (art. 11a LPC).',
          'La Confederazione stabilisce gli importi per il fabbisogno vitale e gli importi massimi della pigione, graduati secondo tre regioni (art. 10 LPC). Qui non li citiamo di proposito: vengono adeguati regolarmente, e una cifra su una pagina come questa sarebbe presto sbagliata. Per chi vive in un istituto il calcolo segue regole proprie; i Cantoni possono limitare le spese riconosciute per l’istituto.',
        ],
      },
      {
        titel: 'Si aggiungono le spese di malattia e d’invalidità',
        absaetze: [
          'Oltre alla PC annua, il Cantone rimborsa le spese di malattia e d’invalidità comprovate, ad esempio per il dentista, per l’aiuto, la cura e l’assistenza a domicilio, per il trasporto verso il luogo di cura, per i mezzi ausiliari nonché la franchigia e l’aliquota percentuale della cassa malati (art. 14 LPC). Quali spese esattamente e fino a quale importo lo stabilisce il Cantone.',
          'Anche chi non riceve una PC annua perché i suoi redditi sono un po’ troppo alti può ottenere il rimborso di tali spese, nella misura in cui superano l’eccedenza di reddito.',
          'Conservi fatture e giustificativi: viene rimborsato solo ciò che è comprovato, e solo se lo fa valere entro un termine legale dalla fatturazione (art. 15 LPC).',
        ],
      },
      {
        titel: 'Annunciarsi: presso il Cantone di domicilio, e presto',
        absaetze: [
          'È competente il Cantone in cui ha il domicilio. È lui a stabilire quale organo riceve la richiesta; di solito è la cassa cantonale di compensazione o l’istituto delle assicurazioni sociali, spesso tramite l’agenzia AVS del Comune di domicilio (art. 21 LPC).',
          'Il diritto nasce di regola nel mese in cui è presentata la richiesta (art. 12 LPC). Può iniziare prima solo in determinati casi, ad esempio se la richiesta è presentata entro sei mesi da una decisione di rendita o dall’entrata in un istituto o in ospedale (art. 12 cpv. 2 LPC, art. 22 OPC). Chi aspetta può quindi perdere dei mesi.',
          'Se non è sicuro che valga la pena annunciarsi, chieda all’organo PC. Esamina il diritto e motiva la sua decisione per iscritto.',
        ],
      },
      {
        titel: 'Le PC non sono aiuto sociale',
        absaetze: [
          'Le PC vengono spesso confuse con l’aiuto sociale. Sono un’altra cosa: un diritto secondo il diritto federale, calcolato secondo regole valide in tutta la Svizzera. Un diritto alle PC ha la precedenza sull’aiuto sociale.',
          'Finché è in vita, non deve restituire le PC percepite legalmente. Dopo il decesso vengono restituite dall’eredità, ma solo dalla parte che supera una franchigia legale; per i coniugi solo dall’eredità della persona deceduta per seconda (art. 16a LPC).',
          'Senza passaporto svizzero e senza la cittadinanza di uno Stato dell’UE o dell’AELS, il ricongiungimento familiare di regola non è autorizzato se riceve PC annue o se le riceverebbe a causa del ricongiungimento (art. 43 cpv. 1 lett. e e art. 44 cpv. 1 lett. e LStrI). In tal caso si faccia consigliare prima.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ho diritto alle prestazioni complementari?',
        antwort:
          'Dipende da se riceve una prestazione dell’AVS o dell’AI, da dove abita e da come sono i suoi redditi, le sue spese e la sua sostanza. Un limite valido per tutti non esiste, perché contano anche la pigione, il premio e l’economia domestica. Un primo orientamento lo dà il calcolatore PC dell’AVS/AI; fa stato la decisione dell’organo PC del suo Cantone.',
      },
      {
        frage: 'Ci sono PC anche prima dell’età di pensionamento?',
        antwort:
          'Sì. Chi riceve una rendita dell’AI, una rendita per vedove, vedovi o orfani può ricevere le PC anche prima dell’età di pensionamento. Anche chi anticipa la rendita AVS soddisfa la condizione di una rendita (art. 4 LPC); la rendita ridotta conta allora come reddito (art. 11 LPC). Chi esaurisce il diritto all’indennità di disoccupazione a partire dai sessant’anni può, a determinate condizioni, ricevere prestazioni transitorie; anche queste si chiedono all’organo PC.',
      },
      {
        frage: 'La mia casa o il mio appartamento contano?',
        antwort:
          'Per la soglia di sostanza un immobile abitato dal proprietario non viene considerato (art. 9a LPC). Nel calcolo stesso il suo valore viene considerato, ma con una franchigia (art. 11 LPC). Che cosa ne risulta nel suo caso lo calcola l’organo PC.',
      },
      {
        frage: 'Che cosa vale se devo entrare in un istituto?',
        antwort:
          'Allora la PC viene calcolata secondo regole proprie: al posto del fabbisogno vitale e della pigione contano la tassa giornaliera dell’istituto, per la quale il Cantone può fissare un importo massimo, e un importo per le spese personali stabilito dal Cantone (art. 10 cpv. 2 LPC). Si annunci entro sei mesi dall’entrata; il diritto può allora nascere già dal mese dell’entrata, se le altre condizioni sono adempiute (art. 12 cpv. 2 LPC).',
      },
      {
        frage: 'Devo comunicare i cambiamenti?',
        antwort:
          'Sì. Ogni cambiamento della situazione personale e ogni cambiamento rilevante della situazione economica va comunicato subito all’organo PC, ad esempio un trasloco, una nuova pigione, un’eredità o l’entrata in un istituto (art. 24 OPC). Le prestazioni percepite indebitamente devono essere restituite.',
      },
      {
        frage: 'Che cos’altro comporta una PC?',
        antwort:
          'Chi riceve PC annue all’AVS o all’AI è esentato dal canone radiotelevisivo; l’esenzione si chiede all’organo di riscossione con la conferma dell’organo PC. L’importo per il premio della cassa malati che entra nel calcolo viene versato direttamente alla cassa malati. In caso di dubbio chieda all’organo PC.',
      },
    ],
    quellen: ['ahvMerkblattEL', 'bsvEL'],
  },

  // ─── Disoccupazione (16.11.2026) ──────────────────────────────────────────
  // LADI = AVIG · OADI = AVIV · LPTD = ÜLG · LAINF = UVG · LAVS = AHVG · LC = AVG ·
  // LPP = BVG · LIFD = DBG · URC = RAV · indennità giornaliera = Taggeld.
  {
    pfad: 'arbeitslosigkeit',
    titel: 'Disoccupati: che cosa versa l’assicurazione',
    beschreibung:
      'Chi ha diritto all’indennità di disoccupazione, perché l’iscrizione all’URC conta fin dall’inizio e che cosa viene dopo l’esaurimento del diritto. Senza cifre.',
    brotkrume: 'Disoccupazione',
    vorspann:
      'L’assicurazione contro la disoccupazione (AD) è obbligatoria per i salariati: chi lavora paga contributi sul salario, e chi perde il posto riceve, a determinate condizioni, un’indennità giornaliera che sostituisce una parte del salario. È disciplinata nella legge sull’assicurazione contro la disoccupazione (LADI) e vale allo stesso modo in tutta la Svizzera. I Cantoni gestiscono gli uffici regionali di collocamento (URC).',
    abschnitte: [
      {
        titel: 'Chi ha diritto alle indennità',
        absaetze: [
          'Ha diritto all’indennità di disoccupazione, tra l’altro, chi è disoccupato totalmente o parzialmente, ha subito una perdita di lavoro computabile, risiede in Svizzera, non ha ancora raggiunto l’età di riferimento e non riceve una rendita di vecchiaia dell’AVS, ha adempiuto il periodo di contribuzione o ne è esonerato, è idoneo al collocamento e soddisfa le prescrizioni sul controllo (art. 8 LADI). Chi anticipa la rendita AVS perde quindi il diritto.',
          'Periodo di contribuzione significa: in un determinato periodo prima della disoccupazione ha lavorato abbastanza a lungo come salariata o salariato e pagato contributi (art. 13 LADI). Chi in questo periodo non era salariato per formazione, malattia, infortunio o maternità, o chi deve cercare un posto dopo una separazione, un divorzio o il decesso del coniuge, anche in unione domestica registrata, può essere esonerato dall’adempimento del periodo di contribuzione (art. 14 LADI).',
          'I lavoratori indipendenti non sono assicurati contro la disoccupazione per la loro attività indipendente; l’attività indipendente non conta come periodo di contribuzione. Senza passaporto svizzero, l’idoneità al collocamento presuppone che sia autorizzato a lavorare in Svizzera (art. 15 LADI). Per domande sul permesso si faccia consigliare.',
        ],
      },
      {
        titel: 'Iscriversi all’URC, e presto',
        absaetze: [
          'L’indennità è versata al più presto dal giorno dell’iscrizione, non retroattivamente. Si iscriva quindi al più tardi il primo giorno per cui chiede l’indennità presso l’ufficio regionale di collocamento (URC) competente, online su arbeit.swiss o di persona (art. 10 e 17 LADI).',
          'Già durante il termine di disdetta deve cercare un nuovo posto e documentare le ricerche. Se mancano o sono insufficienti, ci sono giorni di sospensione, cioè giorni senza indennità (art. 17 e 30 LADI).',
          'Dopo l’iscrizione l’indennità inizia di regola solo dopo alcuni giorni di attesa; quanti dipende dal reddito precedente e dagli obblighi di mantenimento verso figli. Per chi è esonerato dal periodo di contribuzione può valere un termine d’attesa particolare (art. 18 LADI).',
        ],
      },
      {
        titel: 'L’indennità sostituisce una parte del salario',
        absaetze: [
          'L’indennità si basa sul <strong>guadagno assicurato</strong>, cioè il salario precedente fino a un importo massimo legale (art. 23 LADI). Ne viene versata una parte; la quota è più alta se ha obblighi di mantenimento verso figli, aveva un salario basso o riceve una rendita dell’AI a partire da un determinato grado d’invalidità (art. 22 LADI).',
          'Il numero massimo di indennità dipende dal periodo di contribuzione e dall’età; sono versate entro un termine quadro (art. 9 e 27 LADI). Qui non citiamo di proposito né le aliquote né i numeri massimi. La sua cassa di disoccupazione li calcola in modo vincolante.',
          'Come sul salario, sull’indennità vengono dedotti contributi, ad esempio per l’AVS (art. 22a LADI). È un reddito sostitutivo ed è tassata come il salario (art. 23 lett. a LIFD).',
        ],
      },
      {
        titel: 'Guadagno intermedio e lavoro adeguato',
        absaetze: [
          'Se durante la disoccupazione guadagna qualcosa, si tratta di un guadagno intermedio. Se è inferiore al suo guadagno assicurato, la cassa di disoccupazione compensa una parte della differenza; così riceve di solito più dell’indennità da sola. Come salario conta almeno quello usuale nel luogo per questo lavoro (art. 24 LADI).',
          'In linea di principio deve accettare qualsiasi lavoro adeguato. Un posto non è adeguato ad esempio se non rispetta le condizioni usuali del luogo e della professione, non è adatto alla sua età, alla sua situazione personale o al suo stato di salute, o richiede un tragitto molto lungo (art. 16 LADI).',
          'Chi rifiuta un posto adeguato o disdice il proprio impiego senza motivo imperativo viene sospeso: secondo la colpa, per un certo periodo non c’è indennità (art. 30 LADI). Si faccia consigliare prima di disdire lei stessa o lui stesso.',
        ],
      },
      {
        titel: 'Quando le indennità sono esaurite',
        absaetze: [
          'Ha esaurito il diritto chi ha ricevuto tutte le indennità o il cui termine quadro è scaduto senza che se ne possa aprire uno nuovo. Il servizio pubblico di collocamento resta aperto e gratuito (art. 26 e 27 LC). Chi accumula di nuovo un periodo di contribuzione sufficiente può acquisire un nuovo diritto (art. 9 e 13 LADI).',
          'In seguito possono entrare in considerazione l’aiuto sociale e la riduzione dei premi. Chi esaurisce il diritto a partire dai sessant’anni può, a ulteriori condizioni, ricevere prestazioni transitorie; si chiedono all’organo PC del Cantone di domicilio (art. 3, 5 e 19 LPTD).',
          'Con l’ultima indennità termina, dopo una breve proroga, anche l’assicurazione contro gli infortuni tramite l’assicurazione contro la disoccupazione. Comunichi per tempo alla cassa malati che deve di nuovo coprire gli infortuni; paga allora come in caso di malattia, con franchigia e aliquota percentuale (art. 3 cpv. 2 LAINF, art. 8 e 10 LAMal). Chiarisca con la cassa di compensazione AVS se deve versare contributi come persona senza attività lucrativa, per evitare una lacuna contributiva (art. 10 LAVS).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ricevo l’indennità se ho dato io la disdetta?',
        antwort:
          'Sì, ma per lo più dopo una sospensione: chi dà la disdetta senza avere la garanzia di un nuovo posto per un certo periodo non riceve indennità. Di regola conta come colpa grave, il grado più alto, con 31-60 giorni di sospensione. Fa eccezione chi non poteva ragionevolmente restare al posto (art. 30 LADI, art. 44 e 45 OADI). Si faccia consigliare prima.',
      },
      {
        frage: 'Posso iscrivermi già prima della fine dell’impiego?',
        antwort:
          'Sì, ed è opportuno. Deve iscriversi al più tardi il primo giorno per cui chiede l’indennità (art. 17 LADI). Le ricerche di lavoro sono richieste già per il periodo del termine di disdetta.',
      },
      {
        frage: 'Sono assicurato contro gli infortuni durante la disoccupazione?',
        antwort:
          'Sì, finché riceve l’indennità è assicurato contro gli infortuni tramite l’assicurazione contro la disoccupazione (art. 1a LAINF). In seguito questa copertura termina dopo una breve proroga. Comunichi alla cassa malati che deve di nuovo coprire gli infortuni; paga allora come in caso di malattia, con franchigia e aliquota percentuale.',
      },
      {
        frage: 'Che cosa succede con la mia cassa pensioni?',
        antwort:
          'All’uscita deve comunicare alla cassa pensioni su quale conto di libero passaggio deve andare l’avere finché non ha un nuovo posto (art. 4 LFLP). Finché riceve l’indennità resta di regola assicurato nella previdenza professionale per i rischi di decesso e invalidità (art. 2 cpv. 3 LPP); per la vecchiaia in questo periodo di regola non risparmia. Chi perde il posto dopo il cinquantottesimo compleanno può, a determinate condizioni, restare nella sua cassa pensioni (art. 47a LPP).',
      },
      {
        frage: 'Posso andare in vacanza durante la disoccupazione?',
        antwort:
          'Sì, in misura limitata: ha diritto a giorni esenti da controllo, che deve annunciare prima all’URC (art. 27 OADI). Quanti gliene spettano glielo dice il suo URC.',
      },
    ],
    quellen: ['arbeitSwiss'],
  },

  // ─── AVS e pensionamento (16.11.2026) ─────────────────────────────────────
  // LAVS = AHVG · OAVS = AHVV · Cost. = BV · LPP = BVG · OPP 3 = BVV 3 · LADI = AVIG ·
  // LPTD = ÜLG · età di riferimento = Referenzalter · conto individuale (CI) = IK.
  {
    pfad: 'ahv-pensionierung',
    titel: 'AVS e pensionamento — un orientamento',
    beschreibung:
      'Come interagiscono i tre pilastri, che cosa determina la rendita AVS, perché bisogna richiederla e che cosa significano anticipo e rinvio. Senza cifre.',
    brotkrume: 'AVS e pensionamento',
    vorspann:
      'L’assicurazione per la vecchiaia e per i superstiti (AVS) è il primo pilastro della previdenza per la vecchiaia svizzera ed è obbligatoria per tutte le persone che vivono o lavorano qui. L’importo della rendita si decide nel corso di molti anni: in base agli anni di contribuzione, ai redditi e agli accrediti per compiti educativi e assistenziali. E non arriva da sola: bisogna richiederla.',
    abschnitte: [
      {
        titel: 'Tre pilastri con compiti diversi',
        absaetze: [
          'La previdenza per la vecchiaia si fonda su tre pilastri (art. 111 Cost.). L’<strong>AVS</strong> è il primo: le sue rendite devono coprire adeguatamente il fabbisogno vitale (art. 112 Cost.). Se non bastano, si aggiungono le prestazioni complementari (art. 112a Cost.).',
          'La <strong>cassa pensioni</strong>, la previdenza professionale, è obbligatoria per i salariati a partire da un salario minimo. Insieme all’AVS deve consentire di mantenere in modo adeguato il tenore di vita abituale (art. 113 Cost.).',
          'Il <strong>terzo pilastro</strong> è facoltativo. I versamenti nel pilastro 3a possono essere dedotti dal reddito imponibile; può versare però solo chi ha un reddito da attività lucrativa (art. 7 OPP 3).',
        ],
      },
      {
        titel: 'Che cosa determina la rendita, e perché le lacune contano',
        absaetze: [
          'L’importo della rendita AVS dipende dagli <strong>anni di contribuzione</strong> computabili, dai <strong>redditi da attività lucrativa</strong> e dagli <strong>accrediti per compiti educativi e assistenziali</strong> (art. 29bis LAVS). Riceve una rendita completa chi ha sempre adempiuto l’obbligo contributivo dall’anno successivo al ventesimo compleanno fino all’anno precedente l’età di riferimento. Se manca un anno di contribuzione, la rendita di regola viene ridotta, e per tutta la vita (art. 29ter e 38 LAVS).',
          'Sono soggette all’obbligo contributivo anche le persone senza attività lucrativa, ad esempio durante gli studi, dopo l’esaurimento del diritto alle indennità di disoccupazione o in caso di pensionamento anticipato (art. 10 LAVS). Per le persone coniugate senza reddito da attività lucrativa i contributi sono considerati pagati se il coniuge versa almeno il doppio del contributo minimo (art. 3 cpv. 3 LAVS). I contributi mancanti possono essere recuperati solo per un periodo limitato a ritroso (art. 16 LAVS).',
          'Se ha delle lacune lo mostra un estratto del suo conto individuale (CI), che può chiedere alla sua cassa di compensazione (art. 141 OAVS). Le lacune più vecchie non possono più essere colmate (art. 16 LAVS).',
        ],
      },
      {
        titel: 'La rendita non arriva da sola',
        absaetze: [
          'La rendita AVS deve richiederla personalmente, preferibilmente alcuni mesi prima dell’età di riferimento. È competente la cassa di compensazione che ha riscosso gli ultimi contributi; se non ha versato contributi, la cassa cantonale di compensazione del suo Cantone di domicilio (promemoria 3.01).',
          'Il diritto nasce il primo giorno del mese successivo al raggiungimento dell’età di riferimento e si estingue con il decesso (art. 21 cpv. 2 LAVS). L’età di riferimento è la stessa per donne e uomini; per le donne della generazione di transizione valgono regole transitorie.',
          'Chi in dicembre riceve una rendita di vecchiaia riceve in più una tredicesima rendita di vecchiaia pari a un dodicesimo della rendita di vecchiaia annua. Le rendite per superstiti, d’invalidità e per figli continuano a essere versate solo dodici volte (promemoria 3.01).',
        ],
      },
      {
        titel: 'Riscuotere prima o dopo',
        absaetze: [
          'La rendita può essere <strong>anticipata</strong> in tutto o in parte, al più presto dal sessantatreesimo compleanno, prima per le donne della generazione di transizione. La parte anticipata viene ridotta per tutta la vita, anche oltre l’età di riferimento (art. 40 e 40a LAVS). Durante l’anticipo non ci sono rendite per figli. L’anticipo va richiesto al più tardi nel mese precedente l’inizio desiderato; non è possibile retroattivamente (promemoria 3.04).',
          'Può anche <strong>rinviare</strong> la rendita in tutto o in parte, di almeno un anno e al massimo cinque anni; viene allora aumentata per tutta la vita (art. 39 LAVS). Il rinvio va dichiarato al più tardi un anno dopo il raggiungimento dell’età di riferimento, altrimenti la rendita è versata senza aumento (art. 55quater OAVS).',
          'Un anticipo può avere conseguenze che non si vedono subito: chi è disoccupato perde con l’anticipo il diritto alle indennità, e chi riceve prestazioni transitorie pure (art. 8 LADI, art. 5 cpv. 3 LPTD). Si faccia consigliare prima dalla sua cassa di compensazione.',
        ],
      },
      {
        titel: 'Che cos’altro spetta in età avanzata',
        absaetze: [
          'Se rendite e sostanza non bastano per il minimo vitale, entrano in considerazione le <strong>prestazioni complementari</strong>. Sono un diritto legale e non aiuto sociale.',
          'Chi riceve l’intera rendita di vecchiaia o prestazioni complementari, vive in Svizzera e nella vita quotidiana dipende in modo permanente dall’aiuto di altri, ad esempio per vestirsi, per l’igiene personale o per mangiare, può ricevere un <strong>assegno per grandi invalidi</strong> dell’AVS se la grande invalidità dura ininterrottamente da almeno sei mesi e non esiste un diritto a un assegno per grandi invalidi dell’assicurazione contro gli infortuni o dell’assicurazione militare. Non dipende né dal reddito né dalla sostanza (art. 43bis LAVS, promemoria 3.01).',
          'Per la <strong>cassa pensioni</strong> sceglie tra rendita e capitale. Per legge può chiedere un quarto sotto forma di capitale, di più solo se il regolamento lo prevede; per le persone coniugate serve il consenso scritto (art. 37 e 37a LPP). Entro quando scegliere lo stabilisce il regolamento; una volta versato il capitale non si torna indietro. Si faccia consigliare per tempo.',
        ],
      },
    ],
    faq: [
      {
        frage: 'A quanto ammonterà la mia rendita AVS?',
        antwort:
          'Dipende dai suoi anni di contribuzione, dai suoi redditi e dai suoi accrediti. Di regola la rendita può essere calcolata in modo vincolante solo al raggiungimento dell’età di riferimento (promemoria 3.01). Può chiedere un calcolo anticipato alla sua cassa di compensazione.',
      },
      {
        frage: 'Che cosa vale per i coniugi?',
        antwort:
          'I redditi degli anni di matrimonio vengono ripartiti e accreditati per metà a ciascuno, tra l’altro non appena entrambi hanno diritto a una rendita e in caso di divorzio. Le due rendite di una coppia sposata sono complessivamente plafonate; il plafonamento decade tra l’altro se la comunione domestica è stata sciolta da un tribunale (promemoria 3.01).',
      },
      {
        frage: 'Ho lavorato anche all’estero. E ora?',
        antwort:
          'I periodi all’estero mancano di regola nell’AVS svizzera, ma possono dare diritto a una rendita nell’altro Stato. Con periodi assicurativi in uno Stato dell’UE o dell’AELS, un’unica domanda nel Paese di domicilio avvia la procedura in tutti gli Stati interessati (promemoria 3.01).',
      },
      {
        frage: 'Come partner non sposato ricevo una rendita per superstiti?',
        antwort:
          'Una rendita vedovile dell’AVS esiste solo dopo un matrimonio o un’unione domestica registrata e solo a ulteriori condizioni. Per le coppie senza matrimonio né unione domestica registrata l’AVS non prevede una rendita per superstiti. I figli possono ricevere una rendita per orfani (art. 23 e 25 LAVS). Nella cassa pensioni il regolamento può prevedere una prestazione a favore dei partner.',
      },
      {
        frage: 'Devo ancora pagare contributi AVS dopo il pensionamento?',
        antwort:
          'Chi continua a lavorare dopo l’età di riferimento continua a versare contributi. A determinate condizioni la rendita può allora essere ricalcolata. Chi anticipa la rendita e non lavora più resta soggetto all’obbligo contributivo fino all’età di riferimento come persona senza attività lucrativa (art. 10 LAVS).',
      },
    ],
    quellen: ['ahvMerkblatt', 'ahvMerkblattFlex'],
  },

  // ─── Debiti, diffida ed esecuzione (06.12.2026) ───────────────────────────
  // LEF = SchKG · CO = OR · LAMal = KVG · LIFD = DBG · CP = StGB · CPC = ZPO ·
  // precetto esecutivo = Zahlungsbefehl · opposizione = Rechtsvorschlag ·
  // attestato di carenza di beni = Verlustschein · sollecito = Mahnung (come in src/i18n/it.js).
  {
    pfad: 'schulden',
    titel: 'Debiti, sollecito, esecuzione: che cosa significano le tappe',
    beschreibung:
      'Che cosa significa un sollecito, che cos’è un precetto esecutivo, quale termine conta, che cosa resta in caso di pignoramento e dove trovare aiuto. Un inquadramento pacato senza importi.',
    brotkrume: 'Debiti ed esecuzione',
    vorspann:
      'In Svizzera una fattura scoperta non finisce in tribunale da un giorno all’altro. Ci sono delle tappe: di solito prima la fattura e un sollecito, solo dopo forse un’esecuzione presso l’ufficio d’esecuzione. A ogni tappa ci sono delle vie, e la maggior parte resta aperta se si reagisce. La materia è disciplinata dal Codice delle obbligazioni (CO) e dalla legge federale sulla esecuzione e sul fallimento (LEF); entrambi valgono in tutta la Svizzera.',
    quellenHinweis:
      'Maloja Plana non ha alcun legame con questi enti. Il collegamento non significa né collaborazione né approvazione. Non tutti sono autorità: K-Tipp e SRF sono media, Consulenza debiti Svizzera è un’associazione di servizi specializzati. Le loro valutazioni non sono informazioni ufficiali.',
    abschnitte: [
      {
        titel: 'Il sollecito: un promemoria, non ancora un’esecuzione',
        absaetze: [
          'Un sollecito è un promemoria e costituisce in mora, ma non è ancora un’esecuzione. Un’esecuzione inizia solo con il precetto esecutivo dell’ufficio d’esecuzione (art. 38 cpv. 2 LEF).',
          'Se una fattura è scaduta, il sollecito la costituisce in mora; se era stato convenuto un giorno di pagamento preciso, è in mora già allo scadere di quel giorno (art. 102 CO). Da quel momento la parte creditrice può chiedere l’interesse di mora (art. 104 CO). Il termine di pagamento indicato nel sollecito lo fissa la parte creditrice, non la legge. Chi si fa vivo entro questo termine mantiene aperte la maggior parte delle vie.',
          'Verifichi importo, numero della fattura e prestazione. Se ha già pagato, invii la ricevuta; se qualcosa non è corretto, contesti il credito per scritto. Del resto, prima di un’esecuzione un sollecito non è prescritto: la domanda d’esecuzione richiede solo le indicazioni previste dalla legge (art. 67 LEF). La cassa malati deve però prima inviare un sollecito (art. 64a cpv. 1 e 2 LAMal).',
        ],
      },
      {
        titel: 'Che cosa può aggiungersi e che cosa no',
        absaetze: [
          'È ammesso l’interesse di mora, ma non l’interesse di mora sugli interessi di mora (art. 104, 105 cpv. 3 CO). Il Codice delle obbligazioni non prevede spese di sollecito; di regola sono dovute solo se sono state convenute in precedenza.',
          'Secondo K-Tipp e SRF Kassensturz, le spese di sollecito e d’incasso sono di regola dovute solo se sono state convenute in precedenza. Un ulteriore danno dovrebbe essere provato dalla parte creditrice (art. 106 CO); in caso di controversia decide un tribunale. Se si fa vivo un’agenzia d’incasso, conviene chiedere la procura o la cessione. Le spese della sua rappresentanza davanti all’ufficio d’esecuzione non possono esserle addossate (art. 27 cpv. 2 LEF).',
          'I crediti privati si prescrivono per lo più in dieci anni, le pigioni come pure le fatture di artigiani e di medici in cinque (art. 127, 128 CO). La prescrizione deve eccepirla lei stessa o lui stesso (art. 142 CO). Un pagamento d’acconto, un riconoscimento o un’esecuzione la fanno ricominciare (art. 135 CO); dopo un riconoscimento di debito scritto il nuovo termine è sempre di dieci anni (art. 137 cpv. 2 CO). Le imposte e gli arretrati presso la cassa malati seguono regole proprie.',
        ],
      },
      {
        titel: 'Pigione, cassa malati, imposte, multe: qui valgono regole fisse',
        absaetze: [
          'Per pigione, cassa malati, imposte e multe la legge stabilisce termini e conseguenze propri. Conviene quindi guardare prima queste fatture.',
          'Pigione: se la pigione è in arretrato, il locatore può fissare per scritto un termine di pagamento e minacciare la disdetta; per locali d’abitazione e commerciali il termine è di almeno trenta giorni (art. 257d CO). Cassa malati: dopo il sollecito e la diffida di pagamento con termine supplementare, la cassa deve avviare l’esecuzione. Finché vi sono arretrati non saldati, di regola non può cambiare cassa (art. 64a LAMal).',
          'Imposte: per l’imposta federale diretta, in caso di rigore considerevole l’autorità di riscossione può concedere più tempo o pagamenti rateali. Una domanda di condono è trattata solo se è presentata prima della notificazione di un precetto esecutivo (art. 166, 167 LIFD). Per le imposte cantonali e comunali vale il diritto cantonale. Multe: l’autorità può disporre pagamenti rateali e, su richiesta, concedere più tempo; su richiesta è possibile anche il lavoro di pubblica utilità. Se una multa non è pagata per colpa, al suo posto subentra una pena detentiva sostitutiva (art. 35, 79a, 106 CP). Per le multe disciplinari valgono regole proprie.',
        ],
      },
      {
        titel: 'Il precetto esecutivo: dieci giorni per l’opposizione',
        absaetze: [
          'Un precetto esecutivo non è ancora una sentenza né un’iscrizione nel casellario giudiziale. Senza opposizione entro dieci giorni, però, la parte creditrice può chiedere la continuazione dell’esecuzione, al più presto venti giorni dopo la notificazione, di solito il pignoramento (art. 74, 88 LEF). Se è incerta o incerto, si rivolga entro i dieci giorni a una consulenza in materia di debiti.',
          'L’opposizione si fa all’ufficio d’esecuzione, oralmente o per scritto, entro dieci giorni dalla notificazione (art. 74 cpv. 1 LEF). Non deve essere motivata (art. 75 cpv. 1). Si può fare anche subito presso la persona che consegna il precetto esecutivo. Se contesta solo una parte, indichi l’importo contestato (art. 74 cpv. 2). Le ferie esecutive non sospendono il termine; se la sua scadenza cade durante le ferie, è prorogato fino al terzo giorno successivo, senza contare sabati, domeniche e giorni festivi (art. 56, 63). Per i debiti cambiari valgono regole proprie, più brevi. Muoversi prima non è mai sbagliato.',
          'Dopo un’opposizione, per proseguire la parte creditrice deve rivolgersi a un tribunale oppure, nel caso di autorità e della cassa malati, emanare una decisione (art. 79–82). Se alla fine il credito è fondato, lei sopporta le spese d’esecuzione e in più eventualmente le spese processuali (art. 68, art. 106 CPC).',
        ],
      },
      {
        titel: 'Nel registro: chi vede l’esecuzione e per quanto tempo',
        absaetze: [
          'Un’esecuzione figura nel registro delle esecuzioni, non nel casellario giudiziale. Può consultarlo solo chi rende verosimile un interesse, ad esempio prima della conclusione di un contratto di locazione (art. 8a cpv. 1 e 2 LEF).',
          'I terzi vedono un’esecuzione fino a cinque anni dopo la chiusura della procedura (art. 8a cpv. 4). Non viene resa nota se è nulla o è stata annullata, se lei ha vinto un’azione di ripetizione dell’indebito o se la parte creditrice l’ha ritirata (art. 8a cpv. 3 lett. a–c). Chi paga può chiedere il ritiro; se ritirarla lo decide la parte creditrice.',
          'Se ha fatto opposizione, può chiedere al più presto tre mesi dopo la notificazione che i terzi non vedano più l’esecuzione. L’ufficio assegna allora alla parte creditrice venti giorni per provare di aver avviato una procedura di rigetto dell’opposizione; se fornisce la prova, l’esecuzione resta visibile, e torna visibile se la prova arriva più tardi o se l’esecuzione prosegue (art. 8a cpv. 3 lett. d). Il Parlamento ha approvato un’informazione sulle esecuzioni a livello svizzero; non è ancora in vigore.',
        ],
      },
      {
        titel: 'Pignoramento e minimo esistenziale: che cosa le resta',
        absaetze: [
          'In caso di pignoramento del salario resta ciò di cui lei e la sua famiglia avete assolutamente bisogno: il minimo esistenziale secondo il diritto esecutivo (art. 93 cpv. 1 LEF). I risparmi possono però essere pignorati.',
          'Sono impignorabili tra l’altro gli oggetti d’uso personale indispensabili, le prestazioni dell’aiuto sociale, le rendite dell’AVS e dell’AI e le prestazioni complementari (art. 92 LEF). Il minimo esistenziale lo stabilisce l’ufficio d’esecuzione; non è la stessa cifra del fabbisogno di base dell’aiuto sociale.',
          'Il salario è pignorato al massimo per un anno (art. 93 cpv. 2). Su sua richiesta, durante il pignoramento l’ufficio fa inoltre versare dal salario l’importo per i premi correnti e le partecipazioni ai costi dell’assicurazione obbligatoria delle cure medico-sanitarie e paga direttamente la cassa malati, nella misura in cui fanno parte del minimo esistenziale (art. 93 cpv. 4).',
        ],
      },
      {
        titel: 'L’attestato di carenza di beni, e come si prosegue',
        absaetze: [
          'Se i beni pignorati non bastano, la parte creditrice riceve un attestato di carenza di beni. Il credito che ne risulta si prescrive in vent’anni dal rilascio, e su di esso non sono dovuti interessi (art. 149 cpv. 4, 149a cpv. 1 LEF). Anche un fallimento personale non cancella i debiti (art. 265 cpv. 2). Prima di ogni passo si faccia consigliare da una consulenza in materia di debiti.',
          'Se non c’era nulla di pignorabile, il verbale di pignoramento stesso vale come attestato di carenza di beni; se semplicemente non bastava, vale come attestato provvisorio (art. 115). Se il credito è pagato all’ufficio d’esecuzione che ha rilasciato l’attestato di carenza di beni, l’iscrizione viene cancellata (art. 149a cpv. 2 e 3).',
          'Oltre alla consulenza ci sono due vie con il tribunale: la composizione bonale dei debiti presso il giudice del concordato (art. 333) e la dichiarazione d’insolvenza, il fallimento personale. Il tribunale lo dichiara solo se non vi è alcuna prospettiva di una composizione dei debiti, e può esigere un anticipo delle spese (art. 191, 194 cpv. 1, 169). Un fallimento personale non cancella i debiti: in base agli attestati di carenza di beni si può di nuovo procedere in via esecutiva non appena vi sono nuovi beni (art. 265 cpv. 2). Il Parlamento ha approvato una procedura di risanamento per le persone private; non è ancora in vigore. Prima di ognuno di questi passi si faccia consigliare da una consulenza in materia di debiti.',
        ],
      },
      {
        titel: 'Se qualcuno le deve dei soldi',
        absaetze: [
          'Se qualcuno le deve dei soldi, un sollecito costituisce in mora la persona, purché il credito sia scaduto (art. 102 cpv. 1 CO). Cominci in modo cortese, fissi un termine chiaro e invii il sollecito in modo da poterne provare l’invio.',
          'Un’esecuzione la chiede con la domanda d’esecuzione all’ufficio d’esecuzione del domicilio della persona debitrice, per scritto o oralmente (art. 46 cpv. 1, 67 LEF). Le spese le anticipa lei; se il credito è fondato, alla fine le sopporta la persona debitrice (art. 68 cpv. 1). L’ufficio competente lo trova tramite lo sportello esecuzioni dell’Ufficio federale di giustizia.',
          'Se l’altra parte fa opposizione, per proseguire occorre un rigetto dell’opposizione da parte del tribunale o un’azione (art. 79–82). Un’esecuzione pesa anche sull’altra persona; spesso conviene prima un colloquio.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Un’esecuzione figura nel casellario giudiziale?',
        antwort:
          'No. Figura nel registro delle esecuzioni. I terzi la vedono solo se rendono verosimile un interesse, e al massimo fino a cinque anni dopo la chiusura della procedura; i tribunali e le autorità amministrative possono chiedere estratti anche dopo (art. 8a LEF).',
      },
      {
        frage: 'Devo pagare spese di sollecito?',
        antwort:
          'Il Codice delle obbligazioni non prevede spese di sollecito. Secondo K-Tipp e SRF Kassensturz, le spese sono di regola dovute solo se sono state convenute in precedenza. Un ulteriore danno dovrebbe essere provato dalla parte creditrice (art. 106 CO). In caso di controversia decide un tribunale.',
      },
      {
        frage: 'Ho lasciato scadere i dieci giorni. È tutto perduto?',
        antwort:
          'Non necessariamente, ma ora il tempo conta: la parte creditrice può chiedere la continuazione dell’esecuzione. Una restituzione del termine è possibile solo in caso di impedimento non colpevole, con domanda motivata all’autorità di vigilanza o al tribunale, entro un termine uguale a quello scaduto dalla cessazione dell’impedimento (art. 33 cpv. 4 LEF). Restano altre vie: l’annullamento o la sospensione da parte del tribunale, se prova con documenti che il debito, compresi interessi e spese, è stato pagato o dilazionato (art. 85), l’azione di accertamento (art. 85a) e la ripetizione di un indebito pagato entro un anno (art. 86). Si informi rapidamente presso una consulenza in materia di debiti.',
      },
      {
        frage: 'Mi può essere pignorato l’intero salario?',
        antwort:
          'No. Viene pignorato solo ciò che supera il minimo esistenziale stabilito dall’ufficio d’esecuzione, e ogni pignoramento del salario dura al massimo un anno (art. 93 cpv. 1 e 2 LEF). Una nuova esecuzione può portare a un nuovo pignoramento.',
      },
      {
        frage: 'Qualcuno può avviare un’esecuzione contro di me anche se non devo nulla?',
        antwort:
          'Chiunque può chiedere un’esecuzione. Deve indicare all’ufficio d’esecuzione il titolo del credito o la causa del credito (art. 67 cpv. 1 n. 4 LEF). Se il credito esiste lo decide solo un tribunale oppure, nel caso di autorità e della cassa malati, una decisione, se lei fa opposizione (art. 79–84). Per questo l’opposizione entro dieci giorni è importante. In seguito può, a determinate condizioni, chiedere che i terzi non vedano più l’esecuzione (art. 8a cpv. 3 lett. d). Contro i provvedimenti dell’ufficio d’esecuzione è dato ricorso all’autorità di vigilanza entro dieci giorni (art. 17 cpv. 2). Un’esecuzione nulla è accertata dall’autorità di vigilanza anche senza ricorso (art. 22 cpv. 1).',
      },
      {
        frage: 'Dove trovo una consulenza in materia di debiti, e quanto costa?',
        antwort:
          'I servizi specializzati della sua regione li indica Consulenza debiti Svizzera, l’associazione dei servizi specializzati. Quanto costa una consulenza lo dice il servizio stesso. Il Parlamento ha deciso che in futuro i Cantoni provvederanno affinché le persone insolventi possano farsi consigliare gratuitamente quando si tratta di una procedura di risanamento o di composizione dei debiti; questa regola del nuovo art. 25 LEF non è ancora in vigore.',
      },
    ],
    quellen: ['fedlexSchkg', 'fedlexOr', 'betreibungsschalter', 'schuldenFachstellen', 'ktippMahngebuehren', 'srfInkasso'],
  },
];

export const SONDERSEITEN = [
  {
    pfad: 'rechtliches',
    titel: 'Impressum, protezione dei dati ed esclusione di responsabilità',
    beschreibung:
      'Chi sta dietro Maloja Plana, quali dati vengono raccolti alla consultazione di queste pagine e di che cosa i calcolatori espressamente non rispondono.',
    brotkrume: 'Note legali',
    vorspann:
      'Questa pagina vale per malojaplana.ch e per le pagine esplicative pubbliche. Per l’applicazione stessa vale inoltre l’informativa dettagliata sulla protezione dei dati, che figura nell’applicazione sotto «Privacy & Note legali» — anch’essa senza codice d’accesso. Fanno fede le versioni pubblicate: questa pagina per malojaplana.ch e le pagine esplicative, il testo nell’applicazione per l’applicazione. Le versioni di lavoro nel codice sorgente pubblico (docs/legal) sono bozze e prova della provenienza, non la versione vincolante. In caso di divergenze tra le versioni linguistiche fa fede unicamente la versione tedesca.',
    abschnitte: [
      {
        titel: 'Fornitrice',
        absaetze: [
          'Sophie Stebler / Stebler Studios<br>Basilea, Svizzera<br>E-mail: <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a>',
          'Maloja Plana — raccoglitore di vita svizzero. Un progetto open source sotto AGPL-3.0. L’utilizzo dell’applicazione è gratuito; per il white label e altri usi commerciali è disponibile su richiesta una licenza separata.',
          'Sull’indirizzo di contatto: l’<a href="https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/it#art_3" rel="noopener">art. 3 cpv. 1 lett. s n. 1 LCSl</a> esige indicazioni sull’identità e sull’indirizzo di contatto «incluso il suo indirizzo di posta elettronica». Nome, luogo ed e-mail sono indicati; se sia dovuto in aggiunta un indirizzo postale è in fase di chiarimento. Tramite e-mail siamo raggiungibili per ogni richiesta, anche giuridica.',
        ],
      },
      {
        titel: 'Esclusione di responsabilità',
        absaetze: [
          'Maloja Plana è uno <strong>strumento di orientamento</strong>. I calcolatori e le panoramiche si basano su fonti giuridiche accessibili al pubblico e servono esclusivamente all’informazione personale.',
          '<strong>Maloja Plana non sostituisce alcuna consulenza giuridica, fiscale, assicurativa o finanziaria.</strong>',
          'La fornitrice non assume alcuna garanzia per l’esattezza, la completezza o l’attualità dei calcoli, per l’idoneità dei risultati a decisioni individuali, né per i danni derivanti dal loro utilizzo. Resta riservata la responsabilità per danni causati intenzionalmente o per negligenza grave. Fanno fede esclusivamente le leggi vigenti e le autorità competenti.',
        ],
      },
      {
        titel: 'Protezione dei dati su queste pagine',
        absaetze: [
          'Le pagine esplicative sono HTML statico. Non caricano <strong>alcun cookie e alcuna risorsa di terzi</strong>; i caratteri si trovano sullo stesso server. La pagina iniziale carica inoltre piccoli script propri dallo stesso server: uno reindirizza i vecchi indirizzi dell’applicazione verso /app/, l’altro anima le immagini del percorso. Chi in passato usava l’applicazione all’indirizzo principale ne riceve una volta un terzo alla visita successiva di una di queste pagine: svuota la vecchia memoria cache dell’applicazione nel browser, si disattiva e ricarica la pagina una volta; non tocca i dati sul Suo dispositivo. Anche le pagine animate sulla cassa malati (sotto /krankenkasse/bewegt/) caricano script dallo stesso server; disegnano le figure animate. Questi script non impostano cookie e non inviano dati. Non vi è alcun tracciamento, alcuna analisi e alcuna pubblicità.',
          'Alla consultazione vengono comunque raccolti dati tecnici presso l’hoster — <strong>Infomaniak Network SA</strong>, Rue Eugène-Marziano 25, 1227 Les Acacias / Ginevra, con centri dati in Svizzera: indirizzo IP nei registri del server, tipo di browser, sistema operativo e momento dell’accesso. Ciò è tecnicamente necessario per la fornitura e per la sicurezza dell’esercizio. Infomaniak agisce in tal senso quale responsabile del trattamento (art. 9 nLPD). Secondo le indicazioni del fornitore, i registri di accesso e di errore vengono conservati almeno 7 giorni (FAQ di supporto Infomaniak 1926, consultata il 23 settembre 2026).',
          'Non vi sono altri destinatari: nessun servizio di analisi, nessuna integrazione di social media, nessuna trasmissione e nessuna vendita di dati.',
        ],
      },
      {
        titel: 'Contatto via e-mail',
        absaetze: [
          'Se scrive a <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a>, trattiamo il suo indirizzo, il contenuto del messaggio ed eventuali allegati per poter rispondere. La casella di posta si trova presso Infomaniak in Svizzera. La corrispondenza resta finché la richiesta e le consuete domande di chiarimento lo richiedono, poi viene cancellata. Non viene trasmessa a terzi, salvo obbligo di legge.',
          '<strong>Lista d’attesa:</strong> Se ci scrive per entrare nella lista d’attesa, conserviamo il suo messaggio e il suo indirizzo e-mail solo a questo scopo. Le scriviamo al massimo due volte: quando termina la beta e, se ciò avverrà, quando Maloja Plana sarà disponibile nell’App Store. In seguito cancelliamo messaggio e indirizzo, al più tardi il 31 dicembre 2027, anche se fino ad allora non esiste una versione per l’App Store. Su richiesta li cancelliamo senza indugio; basta una risposta con «cancellami» (o «abmelden»). Non usiamo l’indirizzo per nessun altro scopo, nemmeno per una newsletter.',
        ],
      },
      {
        titel: 'Dati nell’applicazione',
        absaetze: [
          'Quanto lei registra in Maloja Plana resta <strong>sul suo dispositivo</strong> (localStorage, IndexedDB e, per i file condivisi, la cache del browser). Non vi è alcun account, alcuna registrazione e alcuna trasmissione alla fornitrice o a terzi. Chi vuole cancellare i dati li cancella sul dispositivo — non esiste una seconda copia altrove.',
          'Anche i dati degni di particolare protezione (salute, aiuto sociale, convinzioni) vengono memorizzati dall’applicazione solo localmente. Le copie di sicurezza automatiche nel browser non sono cifrate.',
          'Poiché nulla viene trasmesso, la fornitrice non può nemmeno fornire informazioni sulle sue immissioni: non le ha mai viste. La versione dettagliata con tutti i diritti secondo la LPD figura nell’applicazione sotto «Privacy & Note legali».',
        ],
      },
      {
        titel: 'Proprietà intellettuale',
        absaetze: [
          'Il codice è sotto <a href="https://www.gnu.org/licenses/agpl-3.0.html" rel="noopener">AGPL-3.0</a>, consultabile su <a href="https://github.com/steblerstudios/maloja-plana" rel="noopener">GitHub</a>. «Maloja Plana» è una denominazione di progetto di Sophie Stebler. Per l’uso commerciale esiste un doppio regime di licenza — richieste all’indirizzo sopra indicato.',
        ],
      },
      {
        titel: 'Diritto applicabile',
        absaetze: [
          'Si applica il diritto svizzero. Il foro competente è Basilea Città, Svizzera.',
        ],
      },
    ],
    faq: [],
    quellen: [],
  },
];
