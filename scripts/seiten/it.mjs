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

  // ─── Locazione ────────────────────────────────────────────────────────────
  // OR → CO · VMWG → OLAL · ZPO → CPC · ELG → LPC · BGE → DTF.
  // Schlichtungsbehörde = autorità di conciliazione · Kündigung = disdetta · Mietzins = pigione ·
  // Erstreckung = protrazione · Vermieterschaft = parte locatrice · Referenzzinssatz = tasso di riferimento ·
  // Mietbeiträge = contributi alla pigione (alle aus `src/i18n/it.js`).
  // Entscheidvorschlag = proposta di decisione (Wortlaut CPC; die App schreibt «proposta di decisione»).
  // Das Zitat aus der VMWG (Art. 2) ist hier bewusst umschrieben, nicht als wörtliches Zitat gesetzt.
  {
    pfad: 'mieten',
    titel: 'Locazione: disdetta, aumento della pigione e contributi alla pigione',
    beschreibung:
      'Che cosa vale in caso di disdetta o di aumento della pigione, perché conta il termine di 30 giorni e dove esiste un aiuto per la pigione. Un orientamento senza importi.',
    brotkrume: 'Locazione',
    vorspann:
      'Il diritto della locazione si trova nel Codice delle obbligazioni (art. 253–273c CO). È diritto federale e vale in tutta la Svizzera; i moduli e singole procedure sono stabiliti dal Cantone. Protegge le conduttrici e i conduttori da pigioni e disdette abusive. Chi vuole far esaminare una disdetta o un aumento si rivolge all’autorità di conciliazione, e di regola entro 30 giorni. I contributi alla pigione, invece, sono di competenza dei Cantoni e dei Comuni ed esistono soltanto in singoli luoghi.',
    kurzhinweis:
      'Orientamento, non consulenza giuridica o finanziaria — fa stato il servizio competente. Questa pagina non indica importi. I termini nel diritto della locazione sono rigorosi: nel dubbio chieda all’autorità di conciliazione prima della scadenza del termine.',
    vorbehalt:
      'Questa pagina è un <strong>aiuto all’orientamento basato su informazioni pubbliche — non una consulenza giuridica o finanziaria</strong>; Maloja Plana non esamina alcun caso singolo. Volutamente non indica importi né il tasso di riferimento: cambiano regolarmente. Indica i termini là dove la legge li fissa. Questi termini sono rigorosi; un termine mancato di regola non si può recuperare. Nel dubbio chieda all’autorità di conciliazione prima della scadenza del termine; essa presta consulenza in materia di locazione. Fanno stato la legge, l’autorità di conciliazione e il tribunale, per i contributi alla pigione l’informazione del servizio competente del Cantone o del Comune.',
    schichten: true,
    abschnitte: [
      {
        id: 'frist',
        bild: `<ol class="zeit kern" role="list" aria-label="Il percorso dopo una lettera della parte locatrice">
          <li><span class="jahr">Lettera</span><span class="was">Arriva la disdetta o l’aumento, spesso per raccomandata</span></li>
          <li><span class="jahr">30 giorni</span><span class="was">Tempo per contestare presso l’autorità di conciliazione</span></li>
          <li><span class="jahr">Udienza</span><span class="was">Accordo, proposta dell’autorità o via al tribunale</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: [['wohnunggekuendigt', 'Calcolare il termine: disdetta dell’appartamento'], ['mietesteigt', 'Calcolare il termine: la pigione aumenta']],
        titel: 'L’unico termine: di regola 30 giorni dalla ricezione',
        absaetze: [
          'Chi vuole contestare una disdetta o un aumento della pigione presenta la domanda all’autorità di conciliazione di regola entro 30 giorni dalla ricezione. Per farlo non deve ancora sapere se ha ragione: rispettare il termine basta per cominciare. Un termine mancato di regola non si può recuperare.',
          'In caso di disdetta il termine vale per la contestazione e per la domanda di protrazione, cioè di più tempo per lasciare l’abitazione (art. 273 cpv. 1 e cpv. 2 lett. a CO). Per un contratto di durata determinata la protrazione va chiesta al più tardi 60 giorni prima della scadenza del contratto (art. 273 cpv. 2 lett. b CO).',
          'In caso di aumento i 30 giorni valgono per la contestazione, e così pure quando la parte locatrice introduce nuove spese accessorie oppure riduce o sopprime prestazioni finora fornite (art. 270b CO).',
          'Il giorno in cui una lettera è considerata ricevuta non è sempre lo stesso. Secondo il Tribunale federale una disdetta per raccomandata è considerata ricevuta di regola il giorno successivo all’avviso di ritiro, anche durante le vacanze (DTF 143 III 15). Per un aumento, in caso di raccomandata il termine può terminare qualche giorno più tardi (DTF 137 III 208, 140 III 244). È prudente contare dal giorno in cui la lettera o l’avviso di ritiro si trovava nella bucalettere.',
        ],
      },
      {
        id: 'form',
        bild: `<div class="kern">
          <p class="unter" id="form-chips">Che cosa deve rispettare la parte locatrice:</p>
          <ul class="chips" role="list" aria-labelledby="form-chips">
            <li>per iscritto</li><li>modulo del Cantone, tranne per la pigione scalare</li><li>per l’abitazione familiare: a entrambi separatamente</li><li>per l’aumento: con motivazione</li>
          </ul>
        </div>`,
        kurzAbsatz: 2,
        titel: 'La forma è rigorosa — il termine vale comunque',
        absaetze: [
          'Una disdetta data dalla parte locatrice deve arrivare per iscritto e con un modulo approvato dal Cantone. Se l’abitazione è l’abitazione familiare, deve essere notificata separatamente a entrambi i coniugi o partner registrati. Se manca uno di questi elementi, la disdetta è nulla (art. 266l, 266n, 266o CO).',
          'Un aumento deve arrivare sul modulo e con una motivazione. È nullo se manca il modulo o la motivazione, oppure se la parte locatrice nel contempo minaccia la disdetta o la dà (art. 269d cpv. 2 CO). Deve essere comunicato almeno dieci giorni prima dell’inizio del termine di preavviso (art. 269d cpv. 1 CO); se arriva troppo tardi, vale soltanto per la scadenza successiva (DTF 107 II 189). Per una pigione scalare basta la forma scritta (art. 269d cpv. 5 CO).',
          'Se una disdetta o un aumento è nullo lo chiarisce l’autorità di conciliazione. I 30 giorni valgono comunque: chi fa affidamento su un vizio di forma e non intraprende nulla rischia di lasciar scadere il termine.',
          'Chi ritiene sbagliato un aumento può contestarlo. Pagare semplicemente di meno può portare a un arretrato, e chi è in mora con la pigione o con le spese accessorie può ricevere una diffida e la disdetta (art. 257d CO).',
        ],
      },
      {
        id: 'kuendigung',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Errore: </span>Una disdetta senza motivazione non è valida.</span><span class="richtig"><span class="sr-only">Corretto: </span>La parte locatrice deve motivarla su richiesta. È contestabile una disdetta contraria alle regole della buona fede.</span></li>
          <li><span class="falsch"><span class="sr-only">Errore: </span>Dopo una disdetta bisogna lasciare subito l’abitazione.</span><span class="richtig"><span class="sr-only">Corretto: </span>Vale la scadenza di disdetta, e una protrazione può dare più tempo.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        app: [['wohnunggekuendigt', 'Al percorso «Disdetta dell’appartamento»']],
        titel: 'Quando una disdetta è contestabile — e più tempo per lasciare l’abitazione',
        absaetze: [
          'Una disdetta è contestabile se è contraria alle regole della buona fede; su richiesta deve essere motivata (art. 271 CO). La legge cita esempi, come una disdetta data perché lei fa valere in buona fede pretese derivanti dalla locazione, o durante una procedura di conciliazione o giudiziaria relativa alla locazione (art. 271a CO).',
          'Fino a tre anni dopo una tale procedura una disdetta è ugualmente contestabile se la parte locatrice è rimasta in ampia misura soccombente, ha ritirato o ridotto considerevolmente la sua pretesa, ha rinunciato ad adire il tribunale o ha raggiunto un accordo con lei. Queste protezioni non valgono, tra l’altro, in caso di urgente bisogno proprio o di mora nel pagamento (art. 271a cpv. 3 CO).',
          'Se la disdetta comporta per lei o per la sua famiglia effetti gravosi che gli interessi della parte locatrice non giustificano, può chiedere una protrazione, cioè più tempo fino alla partenza (art. 272, 272b CO). È esclusa, tra l’altro, dopo una disdetta per mora nel pagamento, grave violazione degli obblighi o fallimento della conduttrice o del conduttore (art. 272a CO).',
        ],
      },
      {
        id: 'erhoehung',
        bild: `<ol class="zeit kern" role="list" aria-label="Tasso di riferimento e pigione">
          <li><span class="jahr">Il tasso sale</span><span class="was">un aumento può essere giustificato, con un limite massimo</span></li>
          <li><span class="jahr">Il tasso scende</span><span class="was">può chiedere una riduzione, per iscritto</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: [['mietesteigt', 'Al percorso «La pigione aumenta»']],
        titel: 'Quando un aumento della pigione è abusivo — e quando si può chiedere una riduzione',
        absaetze: [
          'È abusiva una pigione che procura alla parte locatrice un reddito sproporzionato o che si fonda su un prezzo d’acquisto manifestamente eccessivo (art. 269 CO). Di regola non è abusiva se, per esempio, rientra nei limiti delle pigioni in uso nella località o nel quartiere, è giustificata da un aumento dei costi o da prestazioni supplementari, oppure compensa soltanto il rincaro (art. 269a CO).',
          'Due motivi frequenti hanno limiti massimi: la variazione del tasso di riferimento e il rincaro (art. 13, 16 OLAL). La Confederazione rende noto ogni trimestre il tasso di riferimento attuale (art. 12a OLAL); si trova presso l’Ufficio federale delle abitazioni. Qui non lo indichiamo, perché cambia.',
          'Se i costi diminuiscono notevolmente, per esempio perché scende il tasso di riferimento, può chiedere una riduzione per la prossima scadenza di disdetta. La domanda va dapprima presentata per iscritto alla parte locatrice, che ha 30 giorni per rispondere. Se rifiuta, riduce solo in parte o non risponde, può adire l’autorità di conciliazione entro 30 giorni (art. 270a CO).',
          'Con una pigione scalare il contratto indica di quale importo e quando aumenta la pigione; si può allora contestare soltanto la pigione iniziale. Con una pigione indicizzata la pigione segue l’indice nazionale dei prezzi al consumo (art. 269b, 269c, 270c, 270d CO). Anche la pigione iniziale può essere contestata entro 30 giorni dalla consegna dell’abitazione, ma solo in due casi: in caso di necessità personale o familiare o di penuria di abitazioni nella località, oppure se è stata aumentata in modo rilevante rispetto alla pigione precedente (art. 270 cpv. 1 CO).',
          'Deve pagare spese accessorie soltanto se sono state specialmente pattuite nel contratto; sono conteggiate le spese effettive, e lei può consultare i giustificativi (art. 257a, 257b CO). Se paga acconti, riceve un conteggio almeno una volta all’anno (art. 4 OLAL). Chi contesta un conteggio fa bene a farlo per iscritto e a pagare gli importi non contestati.',
          'Le regole sull’ammontare della pigione non valgono per ogni abitazione: ne sono esclusi gli appartamenti e le case unifamiliari di lusso con sei o più locali, cucina non compresa, come pure le abitazioni promosse dall’ente pubblico le cui pigioni sono controllate da un’autorità (art. 253b CO, art. 2 OLAL). La protezione dalla disdetta e la protrazione valgono anche in questi casi.',
        ],
      },
      {
        id: 'schlichtung',
        bild: `<ol class="zeit kern" role="list" aria-label="La procedura presso l’autorità di conciliazione">
          <li><span class="jahr">Istanza</span><span class="was">firmata su carta oppure oralmente, non per semplice e-mail</span></li>
          <li><span class="jahr">Udienza</span><span class="was">comparire di persona</span></li>
          <li><span class="jahr">Dopo</span><span class="was">accordo, proposta dell’autorità (20 giorni) o autorizzazione ad agire (30 giorni)</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'L’autorità di conciliazione: senza spese processuali, con termini dopo',
        absaetze: [
          'È competente l’autorità di conciliazione del luogo dell’abitazione (art. 33 CPC); è indicata sul modulo. È composta da rappresentanti di entrambe le parti e, in materia di locazione, è anche servizio di consulenza giuridica (art. 200, 201 CPC). Nella procedura di conciliazione, per le locazioni di abitazioni non sono riscosse spese processuali; un’avvocata o un avvocato proprio resta però a suo carico (art. 113 CPC).',
          'Presenti l’istanza firmata su carta, per via elettronica solo con una firma elettronica qualificata, oppure la faccia mettere a verbale oralmente; una semplice e-mail non basta (art. 130, 202 CPC). Si presenti all’udienza: se chi ha presentato l’istanza non compare, l’istanza è considerata ritirata (art. 206 CPC).',
          'L’autorità può formulare una proposta di decisione. Essa vale se nessuno la rifiuta entro 20 giorni. Chi la rifiuta riceve l’autorizzazione ad agire e deve adire il tribunale entro 30 giorni, altrimenti la proposta vale comunque, anche in caso di aumento (art. 210, 211 CPC).',
          'Se non si giunge a un accordo e l’autorità non formula una proposta, in caso di aumento l’autorizzazione ad agire è rilasciata alla parte locatrice, negli altri casi alla parte che ha presentato l’istanza. Chi la riceve e vuole mantenere la propria richiesta promuove l’azione davanti al tribunale entro 30 giorni (art. 209 CPC). Davanti al tribunale possono sorgere spese; si informi prima (art. 95, 106, 114 CPC).',
          'Durante la procedura il contratto di locazione in vigore continua a valere invariato (art. 270e CO).',
        ],
      },
      {
        id: 'mietbeitraege',
        bild: `<div class="kern">
          <p class="unter" id="beitraege-chips">In Maloja sono registrati programmi cantonali in:</p>
          <ul class="chips" role="list" aria-labelledby="beitraege-chips">
            <li>Basilea Città</li><li>Basilea Campagna, solo con figli</li><li>Ginevra, per determinate abitazioni</li><li>Zugo, per abitazioni promosse</li>
          </ul>
          <p class="unter">Altrove chiedere al Comune o al Cantone: i Comuni possono avere programmi propri.</p>
        </div>`,
        kurzAbsatz: 0,
        app: [['mietzins', 'Verificare i contributi alla pigione per il suo Cantone']],
        wege: ['sozialhilfe', 'ergaenzungsleistungen'],
        titel: 'Quando la pigione diventa troppo pesante: contributi alla pigione',
        absaetze: [
          'I contributi alla pigione sono disciplinati autonomamente dai Cantoni e dai Comuni. A differenza della riduzione dei premi, il diritto federale non li impone a tutti i Cantoni; esistono soltanto in singoli Cantoni e Comuni.',
          'In Maloja Plana sono registrati quattro programmi cantonali: Basilea Città, Basilea Campagna (solo per le economie domestiche con figli), Ginevra (solo per determinate abitazioni riconosciute dal Cantone) e Zugo (solo per le abitazioni promosse secondo la legge cantonale sulla promozione dell’alloggio). Se il suo Cantone manca in questo elenco, non significa che non esista nulla: chieda al Comune o al Cantone. Se lei riceve qualcosa lo decide sempre il servizio competente.',
          'Se il denaro non basta comunque, il servizio sociale del Comune offre consulenza. A chi percepisce una rendita dell’AVS o dell’AI e vive a casa, le prestazioni complementari computano la pigione, spese accessorie comprese, fino a un importo massimo (art. 10 LPC).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Posso pagare di meno se ritengo sbagliato l’aumento?',
        antwort:
          'Senza contestazione l’aumento vale a partire dalla scadenza, e chi paga di meno cade in mora (art. 257d CO). Chi contesta entro 30 giorni continua a pagare la pigione attuale durante la procedura (art. 270e CO). Mettere da parte la differenza è prudente, nel caso l’aumento venga confermato.',
      },
      {
        frage: 'Dopo una disdetta devo lasciare subito l’abitazione?',
        antwort:
          'Di regola no: la locazione termina alla scadenza per la quale è stata data la disdetta; una disdetta data con un termine troppo breve vale per la scadenza successiva (art. 266a cpv. 2 CO). Con una protrazione può durare più a lungo (art. 272 CO). Dopo una disdetta per mora nel pagamento il termine è breve, e una protrazione è esclusa (art. 257d cpv. 2, 272a CO).',
      },
      {
        frage: 'Quanto costa la procedura presso l’autorità di conciliazione?',
        antwort:
          'Per le locazioni di abitazioni, nella procedura di conciliazione non sono riscosse spese processuali. Un’avvocata o un avvocato proprio resta a suo carico (art. 113 CPC). Davanti al tribunale possono sorgere spese.',
      },
      {
        frage: 'Siamo in due nel contratto di locazione. Che cosa vale?',
        antwort:
          'Un aumento lo contestate insieme, e firmano tutti; se contesta una sola persona, l’aumento può comunque diventare valido (DTF 136 III 431). Una disdetta può essere contestata anche da una persona sola, se coinvolge nella procedura le altre persone che figurano nel contratto (DTF 140 III 598).',
      },
      {
        frage: 'Voglio dare io la disdetta. Che cosa vale?',
        antwort:
          'Per le abitazioni vale, per iscritto, un termine di tre mesi per una scadenza secondo l’uso locale, salvo che il contratto preveda un termine più lungo o un’altra scadenza; per l’abitazione familiare occorre il consenso espresso del coniuge o della o del partner registrato (art. 266a, 266c, 266l, 266m CO). La riconsegna dell’abitazione e il deposito di garanzia fanno parte del trasloco.',
      },
      {
        frage: 'Vale anche per la mia casa unifamiliare?',
        antwort:
          'L’eccezione per gli appartamenti di lusso e le grandi case unifamiliari riguarda soltanto l’ammontare della pigione (art. 253b CO, art. 2 OLAL). La protezione dalla disdetta e la protrazione valgono anche in questi casi. Nel dubbio rispetti i 30 giorni e chieda all’autorità di conciliazione.',
      },
      {
        frage: 'Chi mi aiuta?',
        antwort:
          'L’autorità di conciliazione presta consulenza in materia di locazione (art. 201 CPC). L’associazione degli inquilini (ASI) è un’associazione che difende gli interessi delle conduttrici e dei conduttori; offre consulenza, in parte solo ai membri. In caso di preoccupazioni finanziarie offre consulenza il servizio sociale del Comune.',
      },
    ],
    quellen: ['fedlexOrMiete', 'fedlexVmwg', 'fedlexZpo', 'bwoReferenzzins', 'bwoSchlichtung', 'bwoKantone'],
    hintergrund: ['kantonsatlas', 'kantone-im-vergleich'],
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
