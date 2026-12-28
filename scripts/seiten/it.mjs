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
    quellen: ['arbeitSwiss', 'fedlexAvig', 'fedlexAviv'],
  },

  // ─── Borse di studio (10.12.2026) ─────────────────────────────────────────
  // Konkordat = concordato sulle borse di studio (CDPE) · Stipendium = borsa di studio · Darlehen = prestito di
  // studio · Ausbildungszulage = assegno di formazione (LAFam) · AHVV = OAVS · KVG = LAMal.
  // Senza importi in franchi: figurano solo nell’originale tedesco (`zahlen`).
  {
    pfad: 'stipendien',
    titel: 'Borse di studio: soldi per la formazione',
    karteTitel: 'Nell’app, due domande mostrano se una richiesta può valere la pena.',
    beschreibung:
      'Chi può ottenere una borsa di studio, quale Cantone è competente e cosa distingue borsa e prestito. Con le regole minime comuni ai Cantoni.',
    brotkrume: 'Borse di studio',
    vorspann:
      'Se i soldi della famiglia non bastano per una formazione, i Cantoni aiutano con sussidi all’istruzione: con <strong>borse di studio</strong>, che non si restituiscono, e con <strong>prestiti</strong>, che si restituiscono. Ogni Cantone ha una propria legge. Ventidue Cantoni si sono accordati su regole minime comuni in un concordato della Conferenza delle direttrici e dei direttori cantonali della pubblica educazione (CDPE); <strong>Appenzello Interno, Nidvaldo, Soletta e Svitto</strong> non ne fanno parte. Le regole di questa pagina valgono quindi per i Cantoni concordatari; secondo la CDPE anche gli altri ne applicano molte.',
    abschnitte: [
      {
        titel: 'Chi può ottenere una borsa di studio',
        absaetze: [
          'Le borse di studio sono concesse quando i mezzi della persona in formazione, dei suoi genitori e delle altre persone tenute per legge a contribuire non bastano (art. 3 del concordato). Possono presentare una domanda le cittadine e i cittadini svizzeri domiciliati in Svizzera, le straniere e gli stranieri con permesso di domicilio (C), i rifugiati e gli apolidi riconosciuti domiciliati in Svizzera, nonché i cittadini dell’UE e dell’AELS nella misura in cui sono equiparati agli svizzeri in virtù degli accordi con l’UE e l’AELS. Anche le cittadine e i cittadini svizzeri i cui genitori vivono all’estero possono, a determinate condizioni, presentare una domanda per una formazione in Svizzera. Con un permesso di dimora (B) può presentare una domanda solo se ha il diritto di soggiornare in Svizzera da cinque anni (art. 5 cpv. 1 del concordato).',
          'Chi soggiorna in Svizzera solo per la formazione non ottiene una borsa di studio cantonale (art. 5 cpv. 2 del concordato).',
        ],
      },
      {
        titel: 'Quale Cantone è competente',
        absaetze: [
          'La domanda va presentata al Cantone del <strong>domicilio determinante per le borse di studio</strong> (art. 5 cpv. 3 del concordato). Di regola è il Cantone in cui vivono i genitori, non quello in cui si studia (art. 6 cpv. 1 lett. a del concordato).',
          'Se dopo una prima formazione che abilita a una professione ha abitato almeno due anni in un Cantone vivendo del proprio lavoro, è competente questo Cantone (art. 6 cpv. 1 lett. d del concordato). Quattro anni di indipendenza finanziaria grazie al proprio lavoro equivalgono a una prima formazione conclusa; valgono come lavoro anche la gestione di un’economia domestica con figli o persone bisognose di cure, il servizio militare e civile e la disoccupazione (art. 7 del concordato).',
          'Se i genitori di cittadine e cittadini svizzeri vivono all’estero, è competente il Cantone di attinenza; per i rifugiati e gli apolidi riconosciuti i cui genitori vivono all’estero vale il loro domicilio (art. 6 cpv. 1 lett. b e c del concordato). Se i genitori vivono in Cantoni diversi, decide di regola chi ha l’autorità parentale o presso chi si vive principalmente (art. 6 cpv. 2 del concordato). La CDPE elenca gli uffici delle borse di studio di tutti i Cantoni.',
        ],
      },
      {
        titel: 'Quali formazioni contano',
        absaetze: [
          'Come regola minima, i Cantoni concordatari sostengono la prima formazione riconosciuta del livello secondario II, cioè tirocinio, liceo o scuola specializzata, e del livello terziario, cioè scuola universitaria o formazione professionale superiore, oltre alle passerelle e alle offerte transitorie (art. 8 cpv. 1, art. 9 e art. 10 cpv. 1 del concordato). Nel livello terziario il diritto arriva almeno fino al bachelor o a un master consecutivo; conta anche uno studio dopo un diploma della formazione professionale superiore (art. 8 cpv. 2 e 3 del concordato).',
          'Per una seconda formazione o un perfezionamento i Cantoni <strong>possono</strong> concedere borse di studio, ma non sono obbligati (art. 10 cpv. 2 del concordato). Un Cantone può sostenere anche altre formazioni (art. 9 cpv. 3 del concordato).',
          'Le borse di studio non premiano i bei voti: occorre soddisfare le condizioni di ammissione e di promozione della propria formazione (art. 11 del concordato). Indirizzo e luogo di studio si scelgono liberamente; se la formazione scelta non è la meno cara, il Cantone può ridurre adeguatamente il contributo (art. 14 cpv. 1 e 3 del concordato).',
        ],
      },
      {
        titel: 'Borsa o prestito, quanto, per quanto tempo',
        absaetze: [
          'Una <strong>borsa di studio</strong> non va restituita, un <strong>prestito</strong> sì (art. 12 cpv. 1 del concordato). Per uno studio una parte del contributo può essere versata come prestito; la borsa deve però costituire almeno due terzi (art. 15 cpv. 4 del concordato).',
          'Il Cantone calcola l’importo con un budget: spese di formazione e di sostentamento, meno quanto lei e i suoi genitori potete ragionevolmente contribuire; un salario di apprendista può essere computato (art. 17 e 18 cpv. 1 del concordato). Il concordato stabilisce una soglia per il limite massimo: ogni Cantone concordatario deve poter concedere almeno fino a un determinato importo, con un supplemento per ogni figlio a carico (art. 15 cpv. 1 e 2 del concordato). Sono regole minime per la legge cantonale, non importi che si ricevono automaticamente.',
          'Le borse di studio sono versate per tutta la durata della formazione, per le formazioni pluriennali fino a due semestri oltre la durata prevista. Chi cambia formazione una volta non perde il diritto (art. 13 del concordato). Se deve studiare a tempo parziale per motivi sociali, familiari o di salute, la durata si prolunga (art. 16 cpv. 2 del concordato).',
        ],
      },
      {
        titel: 'Durante il tirocinio: salario, assegno, borsa, premio',
        absaetze: [
          'Durante il tirocinio i genitori ricevono al posto dell’assegno per i figli un <strong>assegno di formazione</strong>, fino alla fine della formazione, al più tardi fino alla fine del mese in cui si compiono venticinque anni (art. 3 cpv. 1 lett. b LAFam). La Confederazione fissa l’importo minimo (art. 5 cpv. 2 LAFam), i Cantoni possono prevedere di più (art. 3 cpv. 2 LAFam); l’atlante dei Cantoni mostra l’importo del suo Cantone. Se il suo reddito lavorativo mensile medio supera la rendita di vecchiaia mensile completa massima dell’AVS, non si è più considerati in formazione e l’assegno decade (art. 49bis cpv. 3 OAVS, art. 1 OAFami).',
          'Se i soldi non bastano comunque, può chiedere una borsa di studio; il salario di apprendista può essere computato nel budget (art. 18 cpv. 1 lett. a del concordato).',
          'Per i redditi bassi e medi il Cantone riduce il premio della cassa malati: per i figli di almeno quattro quinti, per i giovani adulti in formazione di almeno la metà (art. 65 cpv. 1bis LAMal).',
        ],
      },
      {
        titel: 'Se il Cantone rifiuta',
        absaetze: [
          'Legga prima perché il Cantone ha rifiutato ed entro quando può opporsi. Lo stabilisce il Cantone e il termine può essere breve. Guardi alla fine della decisione; se non c’è scritto nulla, chieda subito all’ufficio delle borse di studio.',
          'Fondazioni e fondi privati possono completare; molti uffici delle borse di studio conoscono tali indirizzi. Nell’app c’è un elenco di repertori, gratuiti e a pagamento separati.',
          'L’aiuto sociale integra altri diritti come le borse di studio. Se adesso i soldi non bastano per vivere, non aspetti la decisione sulla borsa di studio e si rivolga subito al servizio sociale del suo Comune. La pagina sull’aiuto sociale spiega come è strutturato.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Devo restituire una borsa di studio?',
        antwort:
          'Una borsa di studio no, un prestito sì (art. 12 cpv. 1 del concordato). Se il suo Cantone prevede eccezioni, lo dice la sua legge; l’ufficio delle borse di studio la informa.',
      },
      {
        frage: 'Ho più di trent’anni. È troppo tardi?',
        antwort:
          'Non per forza. Nei Cantoni concordatari il limite d’età per le borse di studio non può essere inferiore a 35 anni all’inizio della formazione; per i prestiti i Cantoni lo fissano liberamente (art. 12 cpv. 2 e 3 del concordato). Ad Appenzello Interno, Nidvaldo, Soletta e Svitto questa regola minima non si applica; si informi presso l’ufficio delle borse di studio.',
      },
      {
        frage: 'Il reddito dei miei genitori conta anche se non abito più con loro?',
        antwort:
          'Di regola sì. Il Cantone può rinunciarvi in parte se ha venticinque anni, ha concluso una prima formazione e prima della nuova formazione ha vissuto due anni del proprio lavoro (art. 19 del concordato).',
      },
      {
        frage: 'Posso lavorare parallelamente agli studi?',
        antwort:
          'Sì. Un certo reddito è possibile senza riduzione. Una riduzione a causa di un guadagno accessorio è possibile se la borsa e le altre entrate superano le spese riconosciute; il Cantone può in ogni caso computare un piccolo contributo proprio (art. 18 cpv. 1 lett. a e cpv. 3 del concordato).',
      },
      {
        frage: 'Ho cambiato formazione. E adesso?',
        antwort:
          'Un cambiamento unico non fa perdere il diritto. Per quanto tempo riceve ancora borse di studio dipende dalla nuova formazione; il Cantone può dedurre la durata della prima (art. 13 cpv. 2 del concordato).',
      },
      {
        frage: 'Ci sono borse di studio per una formazione all’estero?',
        antwort:
          'È possibile. Occorre che lei soddisfi in linea di principio anche le condizioni di ammissione per una formazione equivalente in Svizzera (art. 14 cpv. 2 del concordato).',
      },
    ],
    quellen: ['edkKonkordat', 'edkStipendien', 'edkKurzinfo', 'fedlexFamzg', 'fedlexFamzv', 'fedlexAhvvArt49bis', 'fedlexKvgArt65'],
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
          'Per la <strong>cassa pensioni</strong> sceglie tra rendita e capitale. Per legge può chiedere un quarto sotto forma di capitale, di più solo se il regolamento lo prevede; per le persone coniugate serve il consenso scritto (art. 37 e 37a LPP). Entro quando scegliere lo stabilisce il regolamento; una volta versato il capitale non si torna indietro. Si rivolga per tempo alla Sua cassa pensioni; per le imposte La informa l’amministrazione delle contribuzioni del Suo Cantone.',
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

  // ─── Previdenza: i tre pilastri (07.12.2026) ──────────────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. Cost. = BV · LPP = BVG · LFLP = FZG · OLP = FZV ·
  // OPP 2 = BVV 2 · OPP 3 = BVV 3 · OPPA = WEFV · LIFD = DBG · LAID = StHG · CC = ZGB ·
  // Ufficio centrale del 2° pilastro = Zentralstelle 2. Säule · istituto collettore = Auffangeinrichtung.
  {
    pfad: 'drei-saeulen',
    titel: 'Previdenza: i tre pilastri',
    beschreibung:
      'Come interagiscono AVS, cassa pensioni e pilastro 3a, che cosa succede al denaro quando si cambia lavoro e che cosa deve fare personalmente. Senza importi.',
    brotkrume: 'I tre pilastri',
    vorspann:
      'Accanto all’AVS, il primo pilastro, ve ne sono altri due: la cassa pensioni come secondo pilastro e il pilastro 3a facoltativo come terzo. In entrambi si accumula nel corso degli anni denaro al quale ha diritto. Può però rimanere fermo o essere dimenticato, per esempio dopo un cambiamento di lavoro. Questa pagina mostra come interagiscono i tre pilastri e in quali momenti deve agire personalmente.',
    abschnitte: [
      {
        titel: 'Tre pilastri, tre compiti',
        absaetze: [
          'La previdenza per la vecchiaia, i superstiti e l’invalidità si fonda su tre pilastri (art. 111 cpv. 1 Cost.). L’<strong>AVS</strong> deve coprire adeguatamente il fabbisogno vitale, cioè lo stretto necessario per vivere (art. 112 cpv. 2 lett. b Cost.). La <strong>cassa pensioni</strong> deve consentire, insieme all’AVS, di mantenere in modo adeguato il tenore di vita abituale (art. 113 cpv. 2 lett. a Cost.). Il <strong>terzo pilastro</strong> è facoltativo; la Confederazione e i Cantoni promuovono questo risparmio personale tramite le imposte (art. 111 cpv. 4 Cost.). A beneficiare di agevolazioni fiscali è il pilastro 3a.',
          'Come nasce la rendita AVS, perché le lacune contributive contano e come si richiede la rendita, lo trova nella pagina AVS e pensionamento. Lì è spiegato anche che cos’è l’<strong>età di riferimento</strong>: l’età a partire dalla quale la rendita AVS inizia senza riduzione. Questa pagina prosegue con la cassa pensioni e il pilastro 3a.',
        ],
      },
      {
        titel: 'Chi è nella cassa pensioni, e che cosa dice il certificato di previdenza',
        absaetze: [
          'Nella cassa pensioni sono assicurate obbligatoriamente le persone salariate il cui salario presso uno stesso datore di lavoro supera la <strong>soglia d’entrata</strong> (art. 2 cpv. 1 LPP). I rischi di decesso e invalidità sono assicurati dal 1° gennaio successivo al diciassettesimo compleanno, la vecchiaia dal 1° gennaio successivo al ventiquattresimo compleanno (art. 7 cpv. 1 LPP). Sono esclusi tra l’altro gli impieghi di breve durata e un’attività accessoria accanto a un’attività principale assicurata (art. 1j OPP 2).',
          'Non è assicurato l’intero salario, ma il <strong>salario coordinato</strong>: la parte del salario che la legge chiede di assicurare come minimo (art. 8 LPP). Molte casse pensioni assicurano di più; che cosa vale per Lei lo trova nel regolamento della Sua cassa.',
          'Chi in più impieghi guadagna in ciascuno meno della soglia può, a determinate condizioni, assicurarsi facoltativamente (art. 46 LPP). Chi esercita un’attività indipendente non è assicurato obbligatoriamente, ma può assicurarsi facoltativamente (art. 4 e 44 LPP).',
          'La cassa deve informarLa ogni anno, tra l’altro sulle Sue prestazioni, sul salario coordinato, sull’aliquota di contribuzione e sull’avere di vecchiaia (art. 86b cpv. 1 lett. a LPP). Questo documento si chiama di solito <strong>certificato di previdenza</strong>. Vi vede per esempio a quanto ammonta il Suo avere di vecchiaia e spesso anche se è possibile un riscatto.',
        ],
      },
      {
        titel: 'Cambiamento o perdita del lavoro: che cosa succede al denaro',
        absaetze: [
          'Se lascia una cassa pensioni, riceve una <strong>prestazione d’uscita</strong>, cioè l’avere che ha risparmiato (art. 2 cpv. 1 LFLP). Se entra in una nuova cassa pensioni, viene trasferita lì (art. 3 cpv. 1 LFLP).',
          'Se non c’è una nuova cassa, deve comunicare alla vecchia dove deve andare il denaro (art. 4 cpv. 1 LFLP): su un <strong>conto di libero passaggio</strong>, un conto di risparmio solo per questo denaro, o in una polizza di libero passaggio (art. 10 cpv. 1 OLP). Senza una Sua comunicazione, la cassa versa il denaro al più presto sei mesi e al più tardi due anni dopo l’uscita all’<strong>istituto collettore</strong>, la Fondazione istituto collettore LPP (art. 4 cpv. 2 LFLP). Se più tardi entra di nuovo in una cassa pensioni, deve comunicarlo, affinché i Suoi averi di libero passaggio vi siano trasferiti (art. 4 cpv. 2bis LFLP).',
          'Chi è disoccupato e riceve indennità giornaliere è assicurato tramite l’istituto collettore contro i rischi di decesso e invalidità, purché il salario giornaliero assicurato superi una soglia legale (art. 2 cpv. 3 e art. 60 cpv. 2 lett. e LPP; ordinanza sulla previdenza professionale obbligatoria dei disoccupati, art. 1 cpv. 1). Per la vecchiaia in questo periodo non viene accreditato nulla; l’avere accumulato finora resta sul conto di libero passaggio e frutta interessi. La previdenza per la vecchiaia può essere proseguita facoltativamente (art. 47 cpv. 1 LPP).',
          'Chi esce dalla cassa pensioni dopo il cinquantottesimo compleanno perché il datore di lavoro ha disdetto il rapporto di lavoro può chiedere di restare assicurato presso la cassa attuale. Il regolamento può consentirlo già dal cinquantacinquesimo compleanno (art. 47a cpv. 1 e 7 LPP).',
          'Se ha perso la visione d’insieme dei vecchi conti, La aiuta l’<strong>Ufficio centrale del 2° pilastro</strong>. Raccoglie le notifiche delle casse pensioni e degli istituti di libero passaggio e Le fornisce informazioni su richiesta (art. 24a e 24d cpv. 4 LFLP).',
        ],
      },
      {
        titel: 'Riscatto nella cassa pensioni e proprietà d’abitazioni',
        absaetze: [
          'Se Le manca qualcosa per le prestazioni complete secondo il regolamento, può effettuare un <strong>riscatto</strong> nella cassa pensioni (art. 9 cpv. 2 LFLP, art. 79b cpv. 1 LPP). I riscatti possono essere dedotti dal reddito imponibile (art. 33 cpv. 1 lett. d LIFD, art. 9 cpv. 2 lett. d LAID). Ciò che ha riscattato non può essere prelevato sotto forma di capitale nei tre anni successivi (art. 79b cpv. 3 LPP).',
          'Per un’<strong>abitazione ad uso proprio</strong> può prelevare anticipatamente o costituire in pegno denaro della cassa pensioni (art. 30b e 30c LPP). Il prelievo anticipato è possibile fino a tre anni prima del diritto alle prestazioni di vecchiaia (art. 30c cpv. 1 LPP) e al massimo ogni cinque anni (art. 5 cpv. 3 OPPA). Per le persone coniugate o in unione domestica registrata occorre il consenso scritto dell’altra persona (art. 30c cpv. 5 LPP).',
          'Un prelievo anticipato riduce le prestazioni future e viene tassato; la cassa deve informarLa al riguardo (art. 11 OPPA). Offre o procura un’assicurazione complementare per invalidità e decesso (art. 30c cpv. 4 LPP); i costi sono a Suo carico (art. 17 OPPA).',
          'Se ha prelevato denaro per la proprietà d’abitazioni, può effettuare di nuovo riscatti facoltativi solo dopo aver rimborsato il prelievo anticipato (art. 79b cpv. 3 LPP). Eccezioni: se un rimborso non è più ammesso e il regolamento consente il riscatto (art. 60d OPP 2), e se riscatta ciò che è stato trasferito in caso di divorzio (art. 79b cpv. 4 LPP).',
        ],
      },
      {
        titel: 'Il pilastro 3a: chi può versare, e quando può disporre del denaro',
        absaetze: [
          'Nel pilastro 3a possono versare le persone salariate e indipendenti con un reddito da attività lucrativa (art. 7 cpv. 1 OPP 3). Chi ha una cassa pensioni può versare ogni anno fino a un importo massimo fisso. Chi non ce l’ha può di regola versare di più, ma al massimo una parte del reddito da attività lucrativa; con un reddito basso può essere meno (art. 7 cpv. 1 lett. a e b OPP 3). Gli importi massimi vengono adeguati di tanto in tanto; quelli attuali li indica l’Ufficio federale delle assicurazioni sociali. I versamenti possono essere dedotti dal reddito imponibile (art. 33 cpv. 1 lett. e LIFD, art. 9 cpv. 2 lett. e LAID).',
          'Chi continua a lavorare dopo l’età di riferimento può versare ancora per al massimo cinque anni (art. 7 cpv. 3 OPP 3).',
          'Se in un anno non ha versato l’intero importo, può recuperarlo a determinate condizioni. Si può risalire fino a dieci anni, ma solo per anni in cui aveva un reddito da attività lucrativa e avrebbe potuto versare. Deve versare l’intero importo nell’anno in corso e presentare una domanda scritta. Se ha già riscosso la prestazione di vecchiaia del pilastro 3a, non è più possibile (art. 7a e 7b OPP 3). Si possono recuperare solo le lacune a partire dall’anno duemilaventicinque (disposizione transitoria dell’OPP 3 relativa a questa modifica).',
          'Il denaro viene versato al più presto cinque anni prima dell’età di riferimento. Diventa esigibile all’età di riferimento, oppure fino a cinque anni dopo se continua a esercitare un’attività lucrativa (art. 3 cpv. 1 OPP 3).',
          'Prima è possibile solo per uno di questi motivi. Primo: riceve una rendita intera d’invalidità dell’AI e non ha assicurato il rischio d’invalidità. Secondo: lascia definitivamente la Svizzera. Terzo: avvia un’attività indipendente e l’assicurazione obbligatoria non si applica più. Quarto: il Suo avere è molto esiguo. Quinto: passa a un’altra attività indipendente. Sesto: ha bisogno del denaro per un’abitazione ad uso proprio, anche per rimborsare un’ipoteca; ciò è possibile al massimo ogni cinque anni (art. 3 cpv. 2–4 OPP 3). Per le persone coniugate un prelievo anticipato richiede il consenso scritto (art. 3 cpv. 6 OPP 3). Per un riscatto nella cassa pensioni può trasferirvi il denaro (art. 3a cpv. 1 lett. a OPP 3).',
        ],
      },
      {
        titel: 'Rendita o capitale, prima o dopo, e che cosa ne fa l’imposta',
        absaetze: [
          'Le rendite della cassa pensioni e del pilastro 3a sono reddito. Vengono tassate insieme al resto del reddito (art. 22 cpv. 1 LIFD, art. 7 cpv. 1 LAID).',
          'Il capitale viene tassato separatamente dal resto del reddito, per l’anno del versamento; a livello federale a un quinto della tariffa ordinaria (art. 38 LIFD). Anche i Cantoni lo tassano separatamente (art. 11 cpv. 3 LAID); in quale misura lo stabilisce ogni Cantone (art. 1 cpv. 3 LAID).',
          'Presso la cassa pensioni può chiedere un quarto dell’avere di vecchiaia sotto forma di capitale; di più solo se il regolamento lo prevede (art. 37 cpv. 2 e 4 lett. a LPP). Il regolamento può fissare un termine entro il quale deve annunciare il prelievo del capitale (art. 37 cpv. 4 lett. b LPP). Per le persone coniugate o in unione domestica registrata occorre il consenso scritto dell’altra persona (art. 37a cpv. 1 LPP). Il capitale può essere prelevato in tre fasi al massimo (art. 13a cpv. 2 LPP).',
          'Secondo la legge può anticipare la prestazione di vecchiaia della cassa pensioni dal sessantatreesimo compleanno e rinviarla fino al settantesimo (art. 13 cpv. 2 LPP); il regolamento può prevedere una riscossione di regola dal cinquantottesimo compleanno (art. 1i OPP 2). Il denaro su un conto di libero passaggio viene versato al più presto cinque anni prima dell’età di riferimento (art. 16 cpv. 1 OLP). Una volta versato il capitale, non si può più tornare indietro. Chieda per tempo alla Sua cassa pensioni entro quando deve decidere; per le imposte La informa l’amministrazione delle contribuzioni del Suo Cantone.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Come trovo denaro dimenticato di una cassa pensioni precedente?',
        antwort:
          'Si informi presso l’Ufficio centrale del 2° pilastro. Fa parte del Fondo di garanzia LPP e Le dice presso quali casse pensioni o istituti di libero passaggio sono notificati averi a Suo nome (art. 24d cpv. 4 LFLP). Fa poi valere il Suo diritto presso questo istituto; l’Ufficio centrale stesso non amministra denaro. Il link si trova più in basso, tra le fonti.',
      },
      {
        frage: 'Esercito un’attività indipendente. Ho una cassa pensioni?',
        antwort:
          'No, non obbligatoriamente. Può però assicurarsi facoltativamente: presso l’istituto di previdenza della Sua professione o del Suo personale, e se non è possibile, presso l’istituto collettore (art. 4 cpv. 1 e 44 LPP). Se non ha una cassa pensioni, per il pilastro 3a vale un limite proprio: una parte del Suo reddito da attività lucrativa, fino a un importo massimo più elevato. Con un reddito basso può essere meno che per le persone salariate con cassa pensioni (art. 7 cpv. 1 lett. b OPP 3).',
      },
      {
        frage: 'Che cosa succede alla cassa pensioni in caso di divorzio?',
        antwort:
          'Ciò che entrambi hanno risparmiato nella previdenza professionale durante il matrimonio fino all’avvio della procedura di divorzio viene di principio diviso a metà, compresi gli averi su conti di libero passaggio e i prelievi anticipati per la proprietà d’abitazioni (art. 122 e 123 cpv. 1 CC). Vi sono eccezioni, e a determinate condizioni i coniugi o il tribunale possono derogarvi (art. 123 cpv. 2 e 124b CC). Se qualcuno riceve già una rendita di vecchiaia o d’invalidità, valgono altre regole (art. 124 e 124a CC). Il pilastro 3a non viene diviso in questo modo; viene considerato nella divisione dei beni secondo il regime dei beni, e il tribunale può trasferire averi (art. 4 cpv. 3 OPP 3).',
      },
      {
        frage: 'Mi trasferisco all’estero. Posso portare con me il denaro?',
        antwort:
          'Chi lascia definitivamente la Svizzera può farsi versare la prestazione d’uscita in contanti; per le persone coniugate occorre il consenso scritto (art. 5 cpv. 1 lett. a e cpv. 2 LFLP). Se si trasferisce in uno Stato dell’UE o dell’AELS e lì l’assicurazione obbligatoria continua ad applicarsi a Lei, non può prelevare in contanti la parte minima legale del Suo avere di vecchiaia; resta su un conto di libero passaggio in Svizzera. Per il Liechtenstein basta già il domicilio lì (art. 25f LFLP). Il pilastro 3a può prelevarlo in caso di partenza definitiva, per le persone coniugate con il consenso scritto (art. 3 cpv. 2 lett. d e cpv. 6 OPP 3).',
      },
      {
        frage: 'Che cosa succede al denaro se muoio?',
        antwort:
          'La cassa pensioni versa prestazioni ai superstiti, per esempio al coniuge e ai figli (art. 18–22 LPP). Le conviventi e i conviventi ricevono qualcosa solo se il regolamento lo prevede (art. 20a LPP). Per il pilastro 3a la legge stabilisce chi riceve il denaro e in quale ordine. Può modificarlo entro certi limiti (art. 2 OPP 3).',
      },
    ],
    quellen: ['bsvBvg', 'bsvSaeule3a', 'zentralstelle2Saeule', 'auffangeinrichtung'],
  },

  // ─── Malattia o infortunio (06.12.2026) ───────────────────────────────────
  // LAINF = UVG · OAINF = UVV · LAMal = KVG · OAMal = KVV · LAI = IVG · LPGA = ATSG ·
  // CO = OR · LPP = BVG · LAM = MVG · LCA = VVG.
  {
    pfad: 'krank-oder-verunfallt',
    titel: 'Malattia o infortunio: chi paga che cosa',
    beschreibung:
      'Quando paga l’assicurazione contro gli infortuni e quando la cassa malati, che cosa succede con il salario e che cosa fa l’AI quando la situazione si prolunga.',
    brotkrume: 'Malattia o infortunio',
    vorspann:
      'Che qualcosa sia un infortunio o una malattia sembra una questione formale. In Svizzera decide quale assicurazione paga, se una parte resta a suo carico e che cosa succede con il salario. L’assicurazione contro gli infortuni è disciplinata nella legge sull’assicurazione contro gli infortuni (LAINF), la cassa malati nella legge sull’assicurazione malattie (LAMal), l’assicurazione per l’invalidità nella LAI. I concetti comuni si trovano nella parte generale del diritto delle assicurazioni sociali (LPGA). Queste leggi federali valgono allo stesso modo in tutta la Svizzera.',
    abschnitte: [
      {
        titel: 'Infortunio o malattia: la differenza conta',
        absaetze: [
          'In caso di infortunio paga di regola l’assicurazione contro gli infortuni, in caso di malattia la cassa malati. Per questo vale la pena sapere che cosa conta come infortunio.',
          'Un <strong>infortunio</strong> è un influsso dannoso, improvviso e involontario, apportato al corpo da un fattore esterno straordinario, che compromette la salute o provoca la morte (art. 4 LPGA). Se qualcosa fosse «straordinario» è spesso proprio la questione su cui si discute.',
          'Una <strong>malattia</strong> è ogni danno alla salute fisica, mentale o psichica che non è la conseguenza di un infortunio e che richiede un esame o una cura medica oppure provoca un’incapacità al lavoro (art. 3 cpv. 1 LPGA). Un’eccezione è la <strong>malattia professionale</strong>: chi si ammala a causa del lavoro, ad esempio per sostanze con cui lavora, è spesso protetto dall’assicurazione contro gli infortuni come in caso di infortunio. La prova è rigorosa: se le sostanze o i lavori figurano nell’elenco del Consiglio federale, la malattia deve essere stata causata prevalentemente da essi; per altre malattie deve essere stata causata in misura nettamente preponderante dal lavoro (art. 9 cpv. 1, 2 e 3 LAINF).',
          'In mezzo c’è un elenco che sorprende molti: fratture, lussazioni di articolazioni, lacerazioni del menisco, lacerazioni muscolari, stiramenti muscolari, lacerazioni dei tendini, lesioni dei legamenti e lesioni del timpano sono pagate dall’assicurazione contro gli infortuni anche senza un infortunio in senso stretto, purché non siano dovute prevalentemente all’usura o a una malattia (art. 6 cpv. 2 LAINF).',
          'La cassa malati paga in caso di malattia, di maternità e di infortunio, nella misura in cui non se ne fa carico nessuna assicurazione contro gli infortuni (art. 1a cpv. 2 LAMal).',
        ],
      },
      {
        titel: 'In caso di infortunio: chi è assicurato',
        absaetze: [
          'Chi è impiegato è assicurato contro gli infortuni tramite il posto di lavoro. Chi non è impiegato o lo è solo per poche ore, tramite la cassa malati.',
          'Le persone impiegate sono assicurate obbligatoriamente contro gli infortuni (art. 1a cpv. 1 lett. a LAINF). Se lavora presso lo stesso datore o la stessa datrice di lavoro almeno 8 ore alla settimana, questo vale anche nel tempo libero (art. 13 cpv. 1 OAINF). Al di sotto, gli infortuni nel tempo libero non sono assicurati tramite il posto di lavoro, ma il tragitto per recarsi al lavoro conta allora come infortunio professionale (art. 7 cpv. 2 e 8 cpv. 2 LAINF; art. 13 cpv. 2 OAINF).',
          'Chi riceve l’indennità di disoccupazione o ne adempie le condizioni è assicurato contro gli infortuni, di regola presso la Suva (art. 1a cpv. 1 lett. b e 66 cpv. 3bis LAINF). Chi presta servizio militare, di protezione civile o civile è assicurato tramite l’assicurazione militare, per malattia e infortunio (art. 1a cpv. 1 lett. a e n LAM); l’assicurazione contro gli infortuni tramite il posto di lavoro è sospesa in questo periodo (art. 3 cpv. 4 LAINF).',
          'Chi non ha un impiego, ad esempio durante l’infanzia, a scuola, durante gli studi senza impiego, lavorando in proprio o dopo il pensionamento, ha la copertura contro gli infortuni tramite la cassa malati (art. 1a cpv. 2 lett. b LAMal). In tal caso, come in caso di malattia, una parte dei costi la paga lei (art. 64 cpv. 1 e 2 LAMal); per i bambini questa parte è più piccola (art. 64 cpv. 4 LAMal). Chi lavora in proprio può assicurarsi facoltativamente secondo la LAINF (art. 4 cpv. 1 LAINF).',
          'Se un infortunio richiede una cura medica o provoca un’incapacità al lavoro, lo annunci subito al datore o alla datrice di lavoro oppure direttamente all’assicuratore; la parte datoriale lo trasmette (art. 45 cpv. 1 e 2 LAINF). Le persone disoccupate lo annunciano alla cassa di disoccupazione o all’assicuratore (art. 45 cpv. 2bis LAINF). Per un infortunio riconosciuto secondo la LAINF non ci sono franchigia né aliquota percentuale come con la cassa malati: ha diritto alla cura appropriata delle conseguenze dell’infortunio, in ospedale nel reparto comune (art. 10 cpv. 1 LAINF). Una camera singola quindi non è coperta dall’assicurazione obbligatoria contro gli infortuni; un’assicurazione complementare può coprirla.',
          'Se una lesione si ripresenta più tardi o mostra conseguenze tardive, l’assicurazione contro gli infortuni paga anche in questo caso, purché il nesso con l’infortunio sia accertato; per chi riceve già una rendita d’invalidità valgono regole più restrittive (art. 11 OAINF). Il nostro consiglio: conservi la notifica d’infortunio e i rapporti medici anche dopo la guarigione.',
        ],
      },
      {
        titel: 'In caso di malattia: che cosa paga la cassa malati',
        absaetze: [
          'L’assicurazione di base paga ciò che è efficace, appropriato ed economico, e le prestazioni sono le stesse presso tutte le casse. Una parte la paga lei; come funzionano franchigia e aliquota percentuale è spiegato nella pagina sulla cassa malati.',
          'L’assicurazione di base assume le prestazioni che servono a diagnosticare o a curare una malattia e i suoi postumi (art. 25 cpv. 1 LAMal), se sono efficaci, appropriate ed economiche (art. 32 cpv. 1 LAMal). Altre prestazioni non può assumerle (art. 34 cpv. 1 LAMal). Quali siano esattamente è stabilito in un’ordinanza federale sulle prestazioni.',
          'Le cure dentarie sono pagate dall’assicurazione di base solo in casi limitati, ad esempio in caso di malattia grave e non evitabile dell’apparato masticatorio, a causa di una grave malattia sistemica o dopo un infortunio per cui non paga nessuna assicurazione contro gli infortuni (art. 31 LAMal).',
          'Ciò che va oltre, ad esempio una camera singola in ospedale, è coperto al massimo da un’assicurazione complementare facoltativa. Lì deve rispondere alle domande sulla salute in modo sincero e completo prima della conclusione del contratto, e l’assicurazione decide su questa base se e a quali condizioni la accetta (art. 4 cpv. 1 e 2 LCA).',
          'Salvo diverso accordo, la fattura del medico la deve lei e si fa poi rimborsare dalla cassa. Se la cassa e lo studio medico hanno convenuto che la cassa paghi direttamente, riceve spontaneamente una copia della fattura, che può verificare (art. 42 cpv. 1, 2 e 3 LAMal). In caso di degenza in ospedale la cassa paga sempre direttamente la sua quota (art. 42 cpv. 2 LAMal). Per questo le fatture hanno un aspetto diverso.',
        ],
      },
      {
        titel: 'Se non può lavorare: il salario',
        absaetze: [
          'Per un certo periodo il datore o la datrice di lavoro continua a pagare il salario, in seguito un’indennità giornaliera, se ce n’è una.',
          '<strong>In caso di malattia:</strong> se il rapporto di lavoro è durato più di tre mesi o è stato concluso per più di tre mesi, la parte datoriale continua a pagare il salario per un tempo limitato: nel primo anno di servizio tre settimane, in seguito per un periodo adeguatamente più lungo (art. 324a cpv. 1 e 2 CO). Quanto sia lungo non lo dice la legge; dipende dalla prassi dei tribunali, dal contratto di lavoro o da un contratto collettivo di lavoro. Mediante accordo scritto o contratto collettivo di lavoro può valere al suo posto un’assicurazione d’indennità giornaliera per malattia, se è almeno equivalente (art. 324a cpv. 4 CO). La legge non prescrive un’assicurazione di questo tipo (art. 1a cpv. 1 e 67 cpv. 1 LAMal). Se ne ha una lo trova nel contratto di lavoro o nel contratto collettivo di lavoro.',
          '<strong>In caso di infortunio:</strong> l’assicurazione contro gli infortuni paga un’indennità giornaliera dal terzo giorno successivo a quello dell’infortunio (art. 16 cpv. 2 LAINF): in caso di incapacità al lavoro totale, una percentuale del guadagno assicurato fissata dalla legge; in caso di incapacità parziale, proporzionalmente meno (art. 17 cpv. 1 LAINF). Determinante è l’ultimo salario prima dell’infortunio, fino a un limite massimo fissato dalla legge (art. 15 cpv. 2 e 3 LAINF). Le persone disoccupate ricevono tanto quanto dalla cassa di disoccupazione (art. 17 cpv. 2 LAINF). Per il periodo di attesa fino all’indennità giornaliera la parte datoriale paga almeno quattro quinti del salario (art. 324b cpv. 3 CO). Se l’indennità giornaliera è inferiore a quattro quinti del salario, ad esempio a causa del limite massimo, paga la differenza per lo stesso tempo limitato che in caso di malattia (art. 324b cpv. 1 e 2 CO).',
          'Se suo figlio o sua figlia, la sua o il suo partner o un altro familiare si ammala, può assentarsi dal lavoro per l’assistenza necessaria con il salario pieno: fino a tre giorni per caso e al massimo dieci giorni all’anno (art. 329h CO).',
          'Se a causa di malattia o infortunio, senza propria colpa, non può lavorare in tutto o in parte, terminato il periodo di prova la parte datoriale non può disdire il rapporto di lavoro per un certo tempo: nel primo anno di servizio 30 giorni, dal secondo al quinto anno 90 giorni, dal sesto anno 180 giorni. Una disdetta data in questo periodo non è valida; se è stata data prima, il termine di disdetta è sospeso e riprende a decorrere dopo (art. 336c cpv. 1 lett. b e 2 CO). In questo caso si faccia consigliare.',
          'È considerato incapace al lavoro chi nella professione svolta finora non può più fornire, in tutto o in parte, un lavoro ragionevolmente esigibile. Se l’incapacità dura a lungo, conta anche ciò che sarebbe esigibile in un’altra professione (art. 6 LPGA). Da quando le serve un certificato medico lo stabiliscono il contratto di lavoro, il regolamento del personale o il contratto collettivo di lavoro.',
        ],
      },
      {
        titel: 'Se la situazione si prolunga: l’AI',
        absaetze: [
          'Presenti presto una richiesta all’AI. Cerca prima di mantenerla nella vita lavorativa ed esamina una rendita solo in seguito.',
          'Chi è incapace al lavoro o rischia di esserlo a lungo può segnalarsi all’AI o esservi segnalato (art. 3abis cpv. 2 LAI), anche da familiari che vivono nella stessa economia domestica, dalla parte datoriale, dal medico o dalla medica, dall’assicurazione d’indennità giornaliera per malattia o dall’assicurazione contro gli infortuni (art. 3b cpv. 2 LAI). Chi la segnala deve informarla prima (art. 3b cpv. 3 LAI). <strong>Questa segnalazione non sostituisce la richiesta:</strong> le prestazioni dell’AI, anche una rendita, ci sono solo se presenta una richiesta all’ufficio AI con il modulo, e una rendita inizia al più presto sei mesi dopo questa richiesta (art. 29 cpv. 1 LPGA; art. 29 cpv. 1 LAI). Se l’ufficio AI la invita a presentare la richiesta e lei non lo fa subito, le prestazioni possono inoltre essere ridotte o rifiutate (art. 3c cpv. 6 e 7b cpv. 2 lett. a LAI).',
          'Prima vengono i provvedimenti che le permettono di ripristinare, mantenere o migliorare la sua capacità al guadagno (art. 8 cpv. 1 LAI). Una rendita c’è solo se questo non basta, se per un anno, senza interruzioni notevoli, c’è stata in media un’incapacità al lavoro in una misura minima fissata dalla legge e in seguito sussiste un’invalidità in una misura minima fissata dalla legge (art. 28 cpv. 1 LAI), e al più presto sei mesi dopo la richiesta, non dopo la segnalazione (art. 29 cpv. 1 LAI).',
          'L’importo segue il grado d’invalidità: da un certo grado la rendita è intera, al di sotto è versata in frazione (art. 28 cpv. 1 lett. c e 28b cpv. 2, 3 e 4 LAI).',
          'Prima di decidere, l’AI invia un preavviso. Se non è d’accordo, presenti le sue obiezioni entro 30 giorni (art. 57a cpv. 3 LAI). Contro la decisione non c’è opposizione: entro 30 giorni presenti direttamente ricorso al tribunale cantonale delle assicurazioni (art. 69 cpv. 1 lett. a LAI; art. 60 cpv. 1 LPGA). La procedura davanti al tribunale costa una tassa; chi dispone di pochi mezzi può chiedere il gratuito patrocinio (art. 69 cpv. 1bis LAI; art. 61 LPGA).',
          'Accanto a questo possono entrare in gioco altre prestazioni. Dopo un infortunio l’assicurazione contro gli infortuni può versare una propria rendita d’invalidità, a partire da un grado d’invalidità fissato dalla legge, se l’infortunio è avvenuto prima dell’età di riferimento (art. 18 cpv. 1 LAINF). Se aveva la copertura di una cassa pensioni, questa versa prestazioni d’invalidità se ai sensi dell’AI sussiste un’invalidità in una misura minima fissata dalla legge e se all’inizio dell’incapacità al lavoro aveva già la copertura di quella cassa (art. 23 lett. a LPP). Se il reddito non basta, entrano in considerazione le prestazioni complementari all’AI, la riduzione dei premi e l’aiuto sociale. Sono diritti, non favori.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Facendo jogging ho preso una storta al ginocchio, senza cadere. Paga l’assicurazione contro gli infortuni?',
        antwort:
          'Forse sì. Le lacerazioni del menisco, dei legamenti e dei tendini figurano nell’elenco dell’art. 6 cpv. 2 LAINF, che l’assicurazione contro gli infortuni assume anche senza caduta, purché la lesione non sia dovuta prevalentemente all’usura o a una malattia. La annunci come un infortunio; deciderà l’assicurazione.',
      },
      {
        frage: 'La cassa malati e l’assicurazione contro gli infortuni si rimpallano la fattura. Chi paga nel frattempo?',
        antwort:
          'Se è controverso se debba pagare l’assicurazione malattie, contro gli infortuni, militare o per l’invalidità, può chiedere che la cassa malati paghi provvisoriamente le cure, e un’indennità giornaliera se presso la cassa ha un’assicurazione d’indennità giornaliera secondo la LAMal (art. 70 cpv. 1 e 2 lett. a LPGA). Per questo si annunci a tutte le assicurazioni che entrano in considerazione (art. 70 cpv. 3 LPGA).',
      },
      {
        frage: 'Lavoro meno di 8 ore alla settimana. Il tempo libero è coperto?',
        antwort:
          'Non tramite il posto di lavoro (art. 13 cpv. 1 OAINF), ma tramite la cassa malati (art. 1a cpv. 2 lett. b LAMal). Può sospendere la copertura infortuni presso la cassa solo chi dimostra di essere interamente assicurato secondo la LAINF (art. 8 cpv. 1 LAMal). La lasci quindi inclusa.',
      },
      {
        frage: 'Che cosa succede con l’assicurazione contro gli infortuni se perdo il posto di lavoro?',
        antwort:
          'Non termina l’ultimo giorno di lavoro, ma con il 31° giorno dopo quello in cui cessa il diritto ad almeno metà del salario (art. 3 cpv. 2 LAINF). Con un accordo particolare può essere prolungata fino a sei mesi (art. 3 cpv. 3 LAINF). Se in seguito riceve l’indennità di disoccupazione, la assicura la Suva. Altrimenti la cassa malati copre di nuovo automaticamente gli infortuni (art. 8 cpv. 2 LAMal). Deve comunque comunicarglielo; a chi non lo fa, la cassa può chiedere a posteriori la parte di premio con gli interessi di mora (art. 10 cpv. 1 e 2 LAMal).',
      },
      {
        frage: 'Che cosa paga l’assicurazione di base se mi ammalo all’estero?',
        antwort:
          'Se durante un soggiorno temporaneo all’estero diventa necessaria una cura e il rientro non è appropriato, l’assicurazione di base la assume, ma al massimo fino al doppio di ciò che pagherebbe in Svizzera (art. 34 cpv. 2 LAMal; art. 36 cpv. 2 e 4 OAMal). Per gli Stati dell’UE e dell’AELS valgono inoltre regole particolari tra gli Stati (art. 36 cpv. 5 OAMal). Franchigia e aliquota percentuale valgono anche all’estero. Proprio nei Paesi con tariffe mediche elevate può non bastare; il resto può coprirlo un’assicurazione di viaggio. Chi si reca all’estero per farsi curare non si trova in una situazione d’urgenza.',
      },
      {
        frage: 'L’infortunio l’ha causato un’altra persona. Devo vedermela io con la controparte?',
        antwort:
          'Per ciò che paga la sua assicurazione, no. Paga comunque e poi si fa rimborsare essa stessa dalla persona responsabile o dalla sua assicurazione; fino a concorrenza delle sue prestazioni, i suoi diritti passano all’assicurazione (art. 72 cpv. 1 LPGA). Ciò che va oltre, ad esempio la sua partecipazione ai costi, un danno materiale o una riparazione morale, deve farlo valere lei; si faccia consigliare.',
      },
      {
        frage: 'Nel tempo libero ho avuto un infortunio per imprudenza. L’assicurazione contro gli infortuni paga comunque?',
        antwort:
          'La cura la paga. Se ha causato un infortunio nel tempo libero per negligenza grave, riduce le indennità giornaliere dei primi due anni; chi ha familiari a carico perde al massimo la metà (art. 37 cpv. 2 LAINF). In caso di atto temerario, cioè se si espone a un pericolo particolarmente grande senza prendere precauzioni ragionevoli, riduce della metà le prestazioni in contanti come indennità giornaliera e rendita e, nei casi particolarmente gravi, le rifiuta (art. 39 LAINF; art. 50 OAINF). Il salvataggio di persone ne è escluso. In caso di dubbio chieda all’assicurazione.',
      },
      {
        frage: 'Chi mi aiuta nella procedura AI?',
        antwort:
          'L’ufficio AI del suo Cantone di domicilio fornisce informazioni. Anche i servizi di consulenza per persone con disabilità, ad esempio Pro Infirmis, offrono consulenza; chieda lì quali sono i costi e se aiutano a scrivere le obiezioni.',
      },
    ],
    quellen: ['ahvMerkblattUvg', 'ahvMerkblattIvRente', 'bsvIV'],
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

  // ─── Figli e denaro (07.12.2026) ──────────────────────────────────────────
  // LIPG = EOG · OIPG = EOV · LAFam = FamZG · CC = ZGB · CO = OR · LAMal = KVG · LIFD = DBG ·
  // LPGA = ATSG · OAdoz = AdoV · LPAM = Fortpflanzungsmedizingesetz · IPG = Erwerbsersatz.
  // Senza importi: il tedesco cita i minimi della LAFam (campo `betraege`), qui solo «un importo minimo».
  {
    pfad: 'familie',
    titel: 'Figli e denaro: che cosa spetta alle famiglie',
    beschreibung:
      'Quali assegni e indennità esistono intorno a un figlio, chi li richiede e che cosa vale se il mantenimento non viene pagato.',
    brotkrume: 'Figli e denaro',
    vorspann:
      'Un figlio porta con sé diritti che non arrivano da soli. Alcune cose la Confederazione le disciplina allo stesso modo per tutti, ad esempio l’indennità di perdita di guadagno dopo la nascita. Altre le stabiliscono i Cantoni, ad esempio l’importo degli assegni familiari e se anticipano gli alimenti. Questa pagina mette in ordine che cosa esiste e chi deve avviarlo.',
    abschnitte: [
      {
        titel: 'Dopo la nascita: congedo e indennità di perdita di guadagno',
        absaetze: [
          'Dopo la nascita le madri hanno diritto a 14 settimane di congedo di maternità (art. 329f CO) e ricevono per 98 giorni un’indennità giornaliera dell’indennità di perdita di guadagno (IPG). Ammonta all’80 per cento del reddito medio prima della nascita, fino a un importo massimo (art. 16c, 16e e 16f LIPG). Presupposto è che nei nove mesi prima della nascita la madre sia stata assicurata obbligatoriamente all’AVS, di cui almeno cinque mesi con un’attività lucrativa, e che alla nascita sia salariata o indipendente o collabori nell’azienda del coniuge ricevendo un salario in contanti (art. 16b LIPG). Anche una madre disoccupata alla nascita può avere diritto (art. 29 OIPG).',
          'L’altro genitore ha diritto a due settimane di congedo e al massimo a 14 indennità giornaliere, da riscuotere entro sei mesi dalla nascita (art. 329g CO; art. 16i, 16j e 16k LIPG). Questo vale per il padre, anche se riconosce il figlio solo entro sei mesi dalla nascita, e per la moglie della madre se alla nascita è giuridicamente genitore; lo è se il figlio è stato concepito mediante una donazione di sperma secondo la legge sulla medicina della procreazione (LPAM) (art. 255a CC).',
          'Durante la gravidanza e nelle 16 settimane dopo la nascita il datore di lavoro non può disdire il rapporto di lavoro, ma solo dopo la fine del periodo di prova (art. 336c CO). La domanda di indennità di perdita di guadagno la presenta alla cassa di compensazione, di regola tramite il datore di lavoro.',
        ],
      },
      {
        titel: 'Assegni familiari: per ogni figlio, tramite il datore di lavoro',
        absaetze: [
          'Per ogni figlio c’è un assegno per i figli, dal mese di nascita fino alla fine del mese in cui il figlio compie 16 anni. Segue l’assegno di formazione, finché è in formazione, al più tardi fino alla fine del mese in cui compie 25 anni (art. 3 LAFam). La Confederazione fissa un importo minimo mensile per l’assegno per i figli e per l’assegno di formazione; i Cantoni possono versare di più e prevedere in aggiunta assegni di nascita e di adozione (art. 3 e 5 LAFam). Quanto versa il suo Cantone lo mostra l’atlante dei Cantoni.',
          'Hanno diritto i salariati e gli indipendenti; per i salariati di regola è il datore di lavoro a versare l’assegno insieme al salario (art. 13 e 15 LAFam). Chi guadagna poco, ad esempio con un piccolo grado d’occupazione a tempo parziale, è considerato senza attività lucrativa (art. 13 cpv. 3 e art. 19 LAFam). Anche le persone senza attività lucrativa hanno diritto se il loro reddito imponibile non supera un limite e non ricevono prestazioni complementari (art. 19 LAFam).',
          'Per lo stesso figlio c’è un solo assegno dello stesso genere. Se entrambi i genitori hanno diritto, la legge stabilisce chi lo riceve, in primo luogo la persona che esercita un’attività lucrativa (art. 6 e 7 LAFam). Gli assegni non riscossi possono essere richiesti retroattivamente fino a cinque anni (art. 24 LPGA).',
        ],
      },
      {
        titel: 'Assicurare il figlio, dedurre la custodia',
        absaetze: [
          'Annunci il figlio a una cassa malati entro tre mesi dalla nascita; la copertura vale allora dalla nascita. Chi lo annuncia più tardi è assicurato solo dal momento dell’annuncio, e in caso di ritardo senza motivo scusabile i genitori devono un supplemento di premio (art. 3 e 5 LAMal).',
          'Per i figli i Cantoni riducono i premi in modo particolarmente marcato per i redditi bassi e medi; maggiori informazioni nella pagina sulla riduzione dei premi.',
          'Nelle imposte c’è una deduzione per ogni figlio (art. 35 LIFD). Si possono inoltre dedurre le spese quando un figlio di età inferiore a 14 anni è custodito da terzi, ad esempio in un asilo nido o in una famiglia diurna, e la custodia è necessaria per lavoro, formazione o incapacità al guadagno; il figlio deve vivere nella stessa economia domestica (art. 33 cpv. 3 LIFD). I Cantoni hanno deduzioni proprie; l’importo della deduzione per la custodia lo mostra l’atlante dei Cantoni.',
        ],
      },
      {
        titel: 'Adottare un figlio',
        absaetze: [
          'Chi accoglie in vista d’adozione un bambino di età inferiore a quattro anni ed esercita un’attività lucrativa ha diritto a due settimane di congedo di adozione e al massimo a 14 indennità giornaliere dell’IPG, all’80 per cento del reddito come dopo una nascita. Le condizioni relative all’assicurazione e all’attività lucrativa sono le stesse; il congedo si riscuote entro un anno dall’accoglienza. Se una coppia adotta congiuntamente, il diritto esiste una sola volta; i due possono ripartirlo, ma non riscuoterlo contemporaneamente (art. 329j CO; art. 16t, 16u, 16v e 16w LIPG). Per l’adozione del figlio della o del partner non c’è alcuna indennità (art. 16t cpv. 5 LIPG).',
          'Possono adottare congiuntamente i coniugi che vivono in comunione domestica da almeno tre anni e hanno entrambi almeno 28 anni; può adottare da solo chi ha almeno 28 anni (art. 264a e 264b CC). Le coppie non sposate possono adottare solo il figlio della o del partner (art. 264c CC).',
          'Prima di accogliere un bambino in vista d’adozione serve un’autorizzazione dell’autorità cantonale, e prima dell’adozione deve aver provveduto al bambino per almeno un anno (art. 4 OAdoz; art. 264 CC). Il primo punto di contatto è l’autorità centrale in materia di adozione del suo Cantone.',
        ],
      },
      {
        titel: 'Mantenimento, quando i genitori vivono separati',
        absaetze: [
          'Entrambi i genitori provvedono secondo le proprie forze al mantenimento del figlio, con denaro ma anche con cura ed educazione (art. 276 CC). Quanto paga un genitore dipende dai bisogni del figlio e da ciò che i genitori possono dare (art. 285 CC). Il mantenimento spetta al figlio (art. 289 CC).',
          'Diventa vincolante con un contratto di mantenimento approvato dall’autorità di protezione dei minori, o tramite il tribunale, ad esempio nelle misure a tutela dell’unione coniugale (art. 176 e 287 CC).',
          'Se il mantenimento non viene pagato, un servizio specializzato del Cantone aiuta gratuitamente, su richiesta, a incassarlo (art. 290 CC). Se e quanto il Cantone anticipa lo disciplina ogni Cantone per conto proprio (art. 293 CC); l’importo massimo dell’anticipo lo mostra l’atlante dei Cantoni. Nelle imposte il genitore che riceve gli alimenti per un figlio minorenne sotto la sua autorità parentale li dichiara come reddito, e chi li paga li deduce (art. 23 lett. f e art. 33 cpv. 1 lett. c LIFD).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Non siamo sposati. Il padre riceve comunque le due settimane?',
        antwort:
          'Sì, se riconosce il figlio alla nascita o entro sei mesi dopo e soddisfa le altre condizioni (art. 16i LIPG; art. 260 CC). I sei mesi per la riscossione decorrono però dalla nascita, non dal riconoscimento: chi riconosce tardi ha meno tempo (art. 16j LIPG).',
      },
      {
        frage: 'Chi riceve l’assegno per i figli se entrambi i genitori lavorano?',
        antwort:
          'Una sola persona; l’ordine è stabilito dalla legge (art. 6 e 7 LAFam). Se i genitori lavorano in Cantoni diversi e il Cantone della seconda persona prescrive un importo minimo più alto, questa riceve la differenza (art. 7 cpv. 2 LAFam).',
      },
      {
        frage: 'L’indennità di maternità termina se riprendo a lavorare prima?',
        antwort:
          'Sì. Se la madre riprende l’attività lucrativa prima della fine dei 98 giorni, il diritto si estingue (art. 16d LIPG).',
      },
      {
        frage: 'Che cosa vale se il neonato resta a lungo in ospedale?',
        antwort:
          'Se il bambino resta in ospedale ininterrottamente per almeno due settimane subito dopo la nascita, l’indennità è prolungata della durata della degenza, al massimo di 56 giorni. La madre deve dimostrare che al momento della nascita aveva già deciso di riprendere in seguito a lavorare (art. 16c cpv. 3 LIPG).',
      },
      {
        frage: 'Riceviamo assegni familiari se nessuno di noi lavora?',
        antwort:
          'A determinate condizioni sì: se il reddito imponibile non supera un limite e non vengono riscosse prestazioni complementari. È competente la cassa di compensazione del Cantone di domicilio (art. 19 LAFam).',
      },
    ],
    quellen: ['merkblattMutterschaft', 'merkblattAndererElternteil', 'merkblattAdoption', 'merkblattFamilienzulagen'],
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
        app: [{ ansicht: 'wohnunggekuendigt', text: 'Calcolare il termine: disdetta dell’appartamento' }, { ansicht: 'mietesteigt', text: 'Calcolare il termine: la pigione aumenta' }],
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
        app: { ansicht: 'wohnunggekuendigt', text: 'Al percorso «Disdetta dell’appartamento»' },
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
        app: { ansicht: 'mietesteigt', text: 'Al percorso «La pigione aumenta»' },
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
        app: { ansicht: 'mietzins', text: 'Verificare i contributi alla pigione per il suo Cantone' },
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
