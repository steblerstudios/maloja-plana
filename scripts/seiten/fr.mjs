// ─── Französische Fassung der öffentlichen Erklärseiten ──────────────────────
//
// Übersetzung des deutschen Originals in `scripts/seiten-inhalt.mjs`.
// 🛑 NICHT von einem Menschen gegengelesen — `freigegeben: false` in
// `scripts/seiten-sprachen.mjs`. Solange das so steht: noindex, nicht in der
// Sitemap, nicht im hreflang-Ring.
//
// ─── TERMINOLOGIE ───────────────────────────────────────────────────────────
// Die Fachbegriffe sind NICHT neu übersetzt, sondern aus `src/i18n/fr.js`
// übernommen — dieselbe App, dieselben Wörter (Regel «spiegeln statt
// nachbauen»). Die wichtigsten:
//   Prämienverbilligung  → réduction individuelle des primes (RIP)
//   Sozialhilfe          → aide sociale
//   Ergänzungsleistungen → prestations complémentaires (PC)
//   SKOS                 → CSIAS
//   Veranlagung          → taxation      · Verfügung → décision
//   Steuerfuss           → coefficient d’impôt       · einfache Steuer → impôt simple
//   KVG → LAMal · DBG → LIFD
//
// 🛑 Struktur und Absatzzahl folgen dem Original eins zu eins. Wer hier einen
// Absatz ergänzt oder streicht, bricht `oeffentlicheSeiten.test.js` — der
// Wächter vergleicht die Form gegen Deutsch. Das ist Absicht: eine Sprache,
// die inhaltlich davonläuft, ist schlimmer als eine, die fehlt.
// ─────────────────────────────────────────────────────────────────────────────

export const SEITEN = [
  // ─── Pillar ───────────────────────────────────────────────────────────────
  {
    pfad: 'was-steht-mir-zu',
    titel: 'À quoi ai-je droit ? Vue d’ensemble pour la Suisse',
    beschreibung:
      'En Suisse, le soutien est réparti entre la Confédération, les cantons et les communes — beaucoup reste inutilisé faute d’être connu. Un aperçu, thème par thème.',
    brotkrume: 'À quoi ai-je droit ?',
    vorspann:
      'En Suisse, le soutien ne vient pas d’une seule caisse, mais de beaucoup de petites — réparties entre la Confédération, les cantons et les communes. Qui a droit à quoi dépend donc fortement du lieu de domicile. La raison la plus fréquente pour laquelle des prestations ne sont pas perçues n’est pas l’absence de droit. C’est de ne pas savoir qu’elles existent.',
    abschnitte: [
      {
        titel: 'Trois niveaux qui ne se concertent pas',
        absaetze: [
          'La <strong>Confédération</strong> ne fixe souvent que le cadre : elle prescrit qu’une prestation doit exister et en laisse largement l’aménagement aux cantons. C’est le cas par exemple de la réduction des primes.',
          'Les <strong>cantons</strong> remplissent ce cadre — avec leurs propres limites, leurs propres formulaires, leurs propres délais. Deux ménages aux chiffres identiques peuvent être traités différemment dans deux cantons. Ce n’est pas un défaut du système, c’est le système.',
          'Les <strong>communes</strong> exécutent dans plusieurs domaines ce que le canton décide — en matière d’aide sociale, elles sont souvent l’interlocuteur réel.',
          'Concrètement : il n’existe pas de réponse générale à « est-ce que j’y ai droit ? ». Il n’existe que la réponse pour votre lieu de domicile, votre situation et votre année.',
        ],
      },
      {
        titel: 'Les thèmes en détail',
        absaetze: [
          'Trois domaines concernent la plupart des gens, et pour les trois le coup d’œil vaut la peine même lorsqu’on pense ne pas être concerné :',
        ],
        verweise: ['praemienverbilligung', 'sozialhilfe', 'steuern'],
      },
      {
        titel: 'Pourquoi tant de choses restent en plan',
        absaetze: [
          'Un droit dont personne n’a connaissance n’est pas exercé. S’y ajoutent des obstacles qui n’ont rien à voir avec le droit lui-même : des formulaires dans une langue qu’il faut d’abord apprendre. Des délais qui ne figurent nulle part ensemble. La crainte de mal faire. Et l’idée répandue que le soutien est une affaire pour les autres.',
          'Rien de tout cela ne change quoi que ce soit au droit. Mais tout cela fait qu’on ne le fait pas valoir.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Comment savoir à quoi j’ai droit ?',
        antwort:
          'La voie la plus sûre passe par l’organe qui décide effectivement — donc par son propre canton, respectivement sa propre commune. Les calculateurs et aperçus comme ceux auxquels cette page renvoie donnent une première orientation sur l’opportunité d’une demande. Seule la décision de l’organe compétent fait foi.',
      },
      {
        frage: 'Pourquoi est-ce différent selon le canton ?',
        antwort:
          'Parce que, pour beaucoup de prestations, la Confédération ne fixe délibérément que le cadre et que les cantons le remplissent. Ils déterminent leurs propres limites de revenu, procédures et délais. Un déménagement au-delà de la frontière cantonale peut donc modifier le droit, même si rien d’autre n’a changé.',
      },
      {
        frage: 'Dois-je faire une demande partout moi-même ?',
        antwort:
          'Cela varie selon la prestation et le canton. Pour certaines prestations, les organes prennent contact d’office ; pour d’autres, rien ne se passe sans demande. En cas de doute : se renseigner ne coûte rien, et une demande qui n’est pas déposée n’est jamais accordée. Sans passeport suisse, une exception s’applique pour l’aide sociale : la percevoir peut avoir des conséquences sur l’autorisation de séjour ; faites-vous conseiller avant la demande (plus de détails sur la page Aide sociale).',
      },
      {
        frage: 'Combien coûte Maloja Plana ?',
        antwort:
          'Rien. Maloja Plana est gratuit et à code source ouvert. Il n’y a pas de compte, pas de publicité et pas de traçage ; toutes les données restent sur l’appareil.',
      },
    ],
    quellen: ['bwoKantone', 'bsvEL', 'ahvMerkblatt'],
  },

  // ─── Réduction des primes ─────────────────────────────────────────────────
  {
    pfad: 'praemienverbilligung',
    titel: 'Réduction des primes : qui y a droit',
    beschreibung:
      'La réduction individuelle des primes (RIP) est une contribution à la prime d’assurance-maladie. La Confédération fixe le cadre, les cantons décident — ce que cela signifie pour vous.',
    brotkrume: 'Réduction des primes',
    vorspann:
      'La réduction individuelle des primes — souvent abrégée RIP — est une contribution des pouvoirs publics à la prime d’assurance-maladie. Elle est prévue par la loi fédérale sur l’assurance-maladie (LAMal), mais la Confédération ne l’exécute pas : ce sont les cantons qui le font, chacun selon ses propres règles, dans le cadre du droit fédéral.',
    abschnitte: [
      {
        titel: 'Ce que prescrit la Confédération et ce que décide le canton',
        absaetze: [
          'La Confédération prescrit <em>qu’il doit y avoir</em> une réduction des primes, fixe pour cela des exigences minimales et participe à son financement. Dans le cadre de ces exigences, le canton décide qui la reçoit et pour quel montant.',
          'Trois exigences s’appliquent partout. Pour les revenus bas et moyens, les cantons réduisent les primes des enfants d’au moins 80 pour cent et celles des jeunes adultes en formation d’au moins 50 pour cent (art. 65, al. 1bis, LAMal). Chaque canton fixe la part maximale que la prime peut représenter dans le revenu disponible (art. 65, al. 1ter, LAMal). Et une fois le droit établi, le versement doit être organisé de manière à ce que vous n’ayez pas à avancer la prime (art. 65, al. 3, LAMal).',
          'Concrètement, ce qui diffère d’un canton à l’autre : les limites de revenu et de fortune, la manière même dont le revenu déterminant est calculé, le fait de devoir déposer une demande ou d’être contacté, et les délais.',
          'Est en revanche partout identique : <strong>où va l’argent</strong>. Le canton verse la contribution directement à la caisse-maladie, et non à la personne assurée. Cela figure dans la LAMal et ne relève pas de la marge de manœuvre cantonale.',
          'C’est pourquoi la phrase « chez nous, on y a droit à partir d’un revenu de X » mène rarement loin. Elle vaut au mieux pour un canton, et là encore pour une seule année.',
        ],
      },
      {
        titel: 'Quels chiffres comptent',
        absaetze: [
          'Les cantons se fondent en règle générale sur les données fiscales — et souvent non pas sur celles de l’année en cours, mais sur une taxation antérieure déjà entrée en force. Cela a une conséquence qui surprend : une personne qui gagne nettement moins cette année ne voit pas cette baisse prise en compte d’office dans de nombreux cantons — d’autres en tiennent compte seulement lors du décompte définitif ultérieur.',
          'La LAMal exige toutefois que, lors de l’examen des conditions d’octroi, les cantons prennent en considération les circonstances économiques et familiales les plus récentes, notamment à la demande de la personne assurée (art. 65, al. 3, LAMal). Votre canton règle les détails, par exemple les conditions, les justificatifs, les délais et la date d’effet. Un droit à la réduction n’en découle pas automatiquement. L’organe compétent vous renseigne — le plus souvent la caisse cantonale de compensation ou l’établissement cantonal d’assurances sociales, mais dans certains cantons l’administration fiscale ou la commune de domicile.',
        ],
      },
      {
        titel: 'L’erreur la plus fréquente',
        absaetze: [
          'Beaucoup partent du principe qu’avec un revenu d’activité lucrative on n’a en principe droit à rien. C’est inexact : la réduction des primes n’est pas une prestation réservée aux personnes sans emploi. Les familles avec enfants, les personnes en formation et les ménages à revenu moyen peuvent y avoir droit dans de nombreux cantons.',
          'La deuxième erreur fréquente est de croire qu’une demande refusée une fois vaut pour toujours. Elle vaut pour son année. Si le revenu, le ménage ou le canton de domicile changent, c’est une nouvelle question.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ai-je droit à la réduction des primes ?',
        antwort:
          'Cela dépend du canton de domicile, du revenu et de la fortune déterminants et de la taille du ménage — les trois étant pondérés différemment selon le canton. Il n’existe pas de limite valable partout. Seul l’organe compétent décide de manière contraignante : le plus souvent la caisse cantonale de compensation ou l’établissement cantonal d’assurances sociales, dans certains cantons l’administration fiscale ou la commune de domicile. Une exception s’applique dans le domaine de l’asile : avec un permis N ou S, le droit est suspendu tant que l’aide sociale est perçue en tout ou en partie (art. 82a, al. 7, LAsi). Il en va de même avec un permis F, sauf si l’entrée remonte à plus de sept ans (art. 86, al. 2, LEI, art. 5b OA 2). Pour les réfugiés admis à titre provisoire, d’autres règles peuvent s’appliquer ; le service cantonal le clarifie.',
      },
      {
        frage: 'Dois-je déposer une demande ?',
        antwort:
          'Dans certains cantons, les ayants droit sont contactés d’office ; dans d’autres, il faut déposer soi-même la demande. Comme cela relève du droit cantonal et peut changer, il vaut la peine de se renseigner auprès de l’organe cantonal — même si l’on a déjà reçu quelque chose une année antérieure.',
      },
      {
        frage: 'Quel revenu est pris en compte ?',
        antwort:
          'En règle générale un revenu dérivé de la taxation fiscale, souvent d’une année antérieure, et souvent avec des ajouts et des déductions cantonaux. Le revenu brut du mois en cours n’est presque jamais le chiffre déterminant.',
      },
      {
        frage: 'Et si mon revenu a fortement baissé ?',
        antwort:
          'Alors il vaut particulièrement la peine de se renseigner. La LAMal exige que, lors de l’examen des conditions d’octroi, les cantons prennent en considération les circonstances économiques et familiales les plus récentes, notamment à la demande de la personne assurée (art. 65, al. 3, LAMal). Votre canton règle les détails, par exemple les conditions, les justificatifs, les délais et la date d’effet. Un droit à la réduction n’en découle pas automatiquement. Renseignez-vous auprès de l’organe compétent, même si la taxation déterminante indique encore un revenu plus élevé.',
      },
    ],
    quellen: ['priminfo', 'fedlexKvgArt65'],
  },

  // ─── Aide sociale ─────────────────────────────────────────────────────────
  {
    pfad: 'sozialhilfe',
    titel: 'L’aide sociale en Suisse — une orientation',
    beschreibung:
      'Qui décide de l’aide sociale, de quoi elle se compose et pourquoi les normes CSIAS ne sont pas automatiquement du droit. Un cadrage sans chiffres.',
    brotkrume: 'Aide sociale',
    vorspann:
      'L’aide sociale est le dernier échelon du filet social suisse — elle intervient là où tout le reste ne suffit pas ou ne suffit plus. La compétence n’appartient pas à la Confédération, mais aux cantons et, dans beaucoup d’entre eux, aux communes.',
    abschnitte: [
      {
        titel: 'Subsidiaire signifie : d’abord tout le reste',
        absaetze: [
          'L’aide sociale est <strong>subsidiaire</strong>. Avant qu’elle entre en ligne de compte, d’autres droits sont examinés : salaire, indemnités de chômage, rentes, prestations complémentaires, réduction des primes, contributions d’entretien, bourses d’études. La fortune propre est également prise en compte, les cantons connaissant une franchise dont le montant diffère.',
          'C’est la raison pour laquelle une demande commence souvent par beaucoup de questions portant sur de tout autres prestations. Il ne s’agit pas de méfiance, mais de l’ordre prévu par la loi.',
          'Sans passeport suisse, percevoir l’aide sociale peut avoir des conséquences sur le séjour. Avec une autorisation de séjour ou de courte durée (B, L), cela peut être un motif de révocation de l’autorisation ; avec une autorisation d’établissement (C), si l’aide est perçue durablement et dans une large mesure (art. 62, al. 1, let. e, et art. 63, al. 1, let. c, LEI). Avec un permis F, cela peut compliquer une future demande de regroupement familial ou d’autorisation de séjour (art. 85c, al. 1, let. c, et art. 84, al. 5, LEI). Pour les ressortissants des États de l’UE/AELE, d’autres règles s’appliquent en partie. Faites-vous conseiller au préalable par un service de conseil ou par le service social. Quel que soit votre statut de séjour, vous avez droit, en situation de détresse, au minimum vital (art. 12 Cst., plus bas).',
        ],
      },
      {
        titel: 'Les normes CSIAS sont des recommandations, pas une loi',
        absaetze: [
          'C’est le point le plus souvent négligé. Les normes de la Conférence suisse des institutions d’action sociale (CSIAS) sont des <strong>recommandations</strong>. Elles ne deviennent contraignantes que dans la mesure où un canton les reprend dans son propre droit — et les cantons le font dans une mesure variable.',
          'Concrètement : un calculateur CSIAS donne une bonne première orientation, mais il ne constitue pas une promesse. Ce qui vaut dans votre cas figure dans la loi cantonale sur l’aide sociale et dans la décision de l’organe compétent.',
        ],
      },
      {
        titel: 'De quoi se compose typiquement le soutien',
        absaetze: [
          'Dans la plupart des cantons, il s’agit de trois éléments : un <strong>forfait pour l’entretien</strong>, les <strong>frais de logement</strong> dans les limites usuelles du lieu, et les <strong>soins médicaux de base</strong>. S’y ajoutent le cas échéant des prestations circonstancielles.',
          'Nous ne mentionnons volontairement pas les montants ici : ils diffèrent selon le canton et la taille du ménage et sont adaptés régulièrement. Un chiffre sur une page comme celle-ci serait faux après peu de temps.',
        ],
      },
      {
        titel: 'Droit d’obtenir de l’aide dans des situations de détresse', // Randtitel BV Art. 12 (Fedlex, Fassung 3.3.2024); vorher absolut, vgl. BGE 130 I 71 E. 4.3 und 6
        absaetze: [
          'Indépendamment de tout ce qui précède, la <strong>Constitution fédérale, article 12</strong>, consacre le droit d’obtenir de l’aide dans des situations de détresse : quiconque est dans une situation de détresse et n’est pas en mesure de subvenir à son entretien a le droit d’être aidé et assisté et de recevoir les moyens indispensables pour mener une existence conforme à la dignité humaine.',
          'Ce droit appartient à toute personne en Suisse. Il n’est pas la même chose que l’aide sociale et couvre moins — mais il est la limite inférieure en deçà de laquelle on ne doit pas descendre.',
        ],
      },
    ],
    faq: [
      {
        frage: 'À combien d’aide sociale ai-je droit ?',
        antwort:
          'Cela se mesure au lieu de domicile, à la taille du ménage, au revenu, à la fortune et aux frais effectifs de logement et de santé — et cela relève du droit cantonal. Il n’existe pas de chiffre valable partout. Les calculateurs d’aide sociale donnent une orientation provisoire ; seule la décision de l’organe compétent fait foi.',
      },
      {
        frage: 'Les normes CSIAS sont-elles une loi ?',
        antwort:
          'Non. Ce sont des recommandations de la Conférence suisse des institutions d’action sociale. Elles ne sont contraignantes que dans la mesure où un canton les a reprises dans son propre droit. C’est pourquoi une même situation peut être appréciée différemment selon le canton.',
      },
      {
        frage: 'Dois-je d’abord épuiser ma fortune ?',
        antwort:
          'La fortune est prise en compte, mais pas entièrement : les cantons connaissent une franchise à laquelle il n’est pas touché. Son montant diffère selon le canton et le ménage. L’organe compétent effectue le calcul au cas par cas.',
      },
      {
        frage: 'Quelle est la différence avec les prestations complémentaires ?',
        antwort:
          'Les prestations complémentaires (PC) relèvent du premier pilier et entrent en règle générale en ligne de compte lorsqu’une prestation de l’AVS ou de l’AI ne couvre pas les besoins vitaux. Elles sont réglées par le droit fédéral et ne sont pas de l’aide sociale. Un droit aux PC prime l’aide sociale.',
      },
      {
        frage: 'L’aide sociale a-t-elle des conséquences sur mon autorisation de séjour ?',
        antwort:
          'Sans passeport suisse, cela peut être le cas. Avec un permis B ou L, la perception peut être un motif de révocation de l’autorisation, avec un permis C en cas de perception durable et dans une large mesure (art. 62, al. 1, let. e, et art. 63, al. 1, let. c, LEI). Avec un permis F, elle peut compliquer une future demande de regroupement familial ou d’autorisation de séjour (art. 85c, al. 1, let. c, et art. 84, al. 5, LEI). Avec un permis N ou S, et avec un permis F durant les sept premières années après l’entrée, la réduction des primes est en outre suspendue tant que l’aide sociale est perçue (art. 82a, al. 7, LAsi, art. 5b OA 2). Faites-vous conseiller au préalable par un service de conseil ou par le service social.',
      },
      {
        frage: 'Dois-je rembourser l’aide sociale ?',
        antwort:
          'C’est le canton qui règle si et quand — par exemple lorsqu’un héritage ou une fortune plus importante s’ajoute plus tard. En outre, les parents en ligne directe, par exemple les parents, les enfants, les grands-parents et les petits-enfants, peuvent être tenus de fournir une aide s’ils vivent dans l’aisance (art. 328, al. 1, CC). Ce qui s’applique dans votre cas, le service compétent vous le dira.',
      },
    ],
    quellen: ['skosRechner', 'bsvEL', 'bwoKantone'],
  },

  // ─── Impôts ───────────────────────────────────────────────────────────────
  {
    pfad: 'steuern',
    titel: 'Les impôts en Suisse : Confédération, canton, commune',
    beschreibung:
      'Pourquoi un même salaire est imposé très différemment selon le lieu de domicile — les trois niveaux, le coefficient d’impôt et ce que cela signifie en pratique.',
    brotkrume: 'Impôts',
    vorspann:
      'Qui paie l’impôt sur le revenu en Suisse le paie en règle générale à trois endroits à la fois : à la Confédération, au canton et à la commune. Seul le premier est identique partout. Les deux autres sont la raison pour laquelle un même salaire conduit, à deux lieux de domicile, à des bordereaux d’impôt sensiblement différents.',
    abschnitte: [
      {
        titel: 'L’impôt fédéral direct est partout le même',
        absaetze: [
          'L’impôt fédéral direct se fonde sur la loi fédérale sur l’impôt fédéral direct (LIFD) et connaît le même barème pour toute la Suisse. Il distingue selon l’état civil et le ménage, mais pas selon le lieu de domicile.',
          'Il est néanmoins perçu par le canton — la déclaration d’impôt est la même.',
          'Il en va autrement de l’<strong>impôt à la source</strong> : si vous travaillez en Suisse sans autorisation d’établissement, par exemple avec un permis B, l’employeur déduit l’impôt directement du salaire (art. 83 LIFD). Si le salaire brut est inférieur à une limite légale, il n’y a en règle générale pas de déclaration d’impôt. D’autres déductions, par exemple pour le pilier 3a, ne sont alors possibles que par une taxation ordinaire ultérieure ; elle doit être demandée jusqu’au 31 mars de l’année suivante, en cas de départ jusqu’au départ (art. 89a, al. 3, LIFD). Au-delà, la taxation ordinaire a lieu d’office (art. 89 LIFD, art. 9 OIS).',
        ],
      },
      {
        titel: 'Canton et commune : barème multiplié par le coefficient',
        absaetze: [
          'Aux niveaux cantonal et communal, deux grandeurs se combinent. Le <strong>barème</strong> détermine l’impôt qu’un revenu imposable donné déclenche — cela donne ce qu’on appelle l’impôt simple. Le <strong>coefficient d’impôt</strong> est un facteur appliqué à celui-ci, généralement exprimé en pourcentage, que le canton et la commune fixent chacun pour soi et peuvent adapter chaque année.',
          'Selon le canton et la confession, la facture comporte encore d’autres postes, par exemple l’impôt ecclésiastique ou un impôt personnel. Ils sont le plus souvent modestes, mais ils expliquent pourquoi le total ne correspond pas exactement à ce qu’un simple calculateur de revenu indique.',
          'Deux communes d’un même canton ont donc le même barème, mais chacune son propre coefficient — qui peut différer. Deux cantons ont les deux différents. C’est là le véritable levier derrière les comparaisons intercantonales connues. Dans certains cantons s’ajoutent des particularités, par exemple des communes sans impôt communal propre.',
        ],
      },
      {
        titel: 'Ce qui est déduit du revenu',
        absaetze: [
          'Ce n’est pas le salaire qui est imposé, mais le <strong>revenu imposable</strong> — donc ce qui reste après les déductions admises. En font partie, selon la situation, les frais professionnels, les cotisations au pilier 3a, les frais de maladie au-delà d’un seuil, les déductions pour enfants et pour leur garde, et d’autres encore.',
          'Quelles déductions sont admises et dans quelle mesure, cela diffère entre la Confédération et le canton, et entre les cantons. C’est souvent là que de l’argent se perd — non pas par de fausses indications, mais par des déductions que personne n’a inscrites.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Pourquoi est-ce que je paie autrement que quelqu’un du canton voisin ?',
        antwort:
          'Parce que le canton fixe le barème et que le canton et la commune décident chacun de leur propre coefficient d’impôt. Seul l’impôt fédéral direct est identique partout. Un même salaire peut ainsi conduire à des bordereaux d’impôt nettement différents selon le lieu de domicile.',
      },
      {
        frage: 'Qu’est-ce que le coefficient d’impôt ?',
        antwort:
          'Un facteur appliqué à l’impôt simple, généralement exprimé en pourcentage, que le canton et la commune décident chacun pour soi. Le barème dit quel est le montant de l’impôt simple ; le coefficient dit avec quel facteur il est perçu. Les deux ensemble donnent l’impôt cantonal et communal.',
      },
      {
        frage: 'Quelles déductions puis-je faire ?',
        antwort:
          'Cela dépend de la situation et du canton — fréquents sont les frais professionnels, les cotisations au pilier 3a, les frais de maladie et d’accident au-delà d’un seuil ainsi que les déductions pour enfants et pour leur garde. Les montants et les conditions diffèrent entre la Confédération et le canton ; seules les instructions de son propre canton font foi.',
      },
      {
        frage: 'Où obtenir un calcul qui fait foi ?',
        antwort:
          'Seule la taxation de l’administration fiscale cantonale fait foi en fin de compte. Pour un calcul prévisionnel fiable, l’Administration fédérale des contributions met à disposition un calculateur qui tient compte de la Confédération, du canton et de la commune.',
      },
    ],
    quellen: ['estvRechner'],
  },

  // ─── Prestations complémentaires (14.11.2026) ─────────────────────────────
  // Termes repris de src/i18n/fr.js et du mémento 5.01 en français : PC, organe PC,
  // dépenses reconnues, revenus déterminants, frais de maladie et d’invalidité.
  // LPC = ELG · OPC = ELV · LEI = AIG.
  {
    pfad: 'ergaenzungsleistungen',
    titel: 'Les prestations complémentaires à l’AVS et à l’AI',
    beschreibung:
      'Quand les prestations complémentaires (PC) entrent en ligne de compte, comment elles sont calculées et pourquoi elles ne sont pas de l’aide sociale. Un cadrage sans chiffres.',
    brotkrume: 'Prestations complémentaires',
    vorspann:
      'Les prestations complémentaires, ou PC, interviennent là où une rente de l’AVS ou de l’AI et les autres revenus ne suffisent pas à couvrir le minimum vital. Elles sont réglées dans la loi fédérale sur les prestations complémentaires (LPC) et constituent un droit légal, pas une faveur. Elles sont versées par les cantons.',
    abschnitte: [
      {
        titel: 'Sans prestation de l’AVS ou de l’AI, pas de PC',
        absaetze: [
          'Les PC supposent une prestation de l’AVS ou de l’AI : une rente de vieillesse ou de survivant de l’AVS, y compris une rente anticipée, une rente de l’AI, une allocation pour impotent de l’AI ou des indemnités journalières de l’AI versées sans interruption depuis au moins six mois. S’y ajoutent le domicile et la résidence habituelle en Suisse (art. 4 LPC).',
          'Pour les étrangères et les étrangers s’applique en outre une durée minimale de séjour : en règle générale dix ans sans interruption en Suisse, cinq ans pour les réfugiés et les apatrides (art. 5 LPC). Elle ne s’applique pas aux ressortissants d’un État de l’UE ou de l’AELE.',
          'Qui n’a pas de rente uniquement parce que les années de cotisation sont insuffisantes peut, à certaines conditions, tout de même toucher des PC (art. 4 LPC). Qui se trouve dans le besoin sans aucune prestation de l’AVS ou de l’AI s’adresse à l’aide sociale de sa commune de domicile.',
        ],
      },
      {
        titel: 'L’écart entre dépenses et revenus',
        absaetze: [
          'La PC annuelle correspond à la part des <strong>dépenses reconnues</strong> qui excède les <strong>revenus déterminants</strong> (art. 9 LPC). Les dépenses comprennent par exemple un montant pour les besoins vitaux, le loyer jusqu’à un plafond et un montant pour la prime d’assurance-maladie (art. 10 LPC). Les revenus comprennent les rentes, une partie du revenu de l’activité lucrative et une partie de la fortune (art. 11 LPC).',
          'N’a droit aux PC que la personne dont la fortune est inférieure à un seuil légal ; un logement habité par son propriétaire n’est pas pris en compte pour ce seuil (art. 9a LPC). La fortune à laquelle une personne a renoncé sans contrepartie, par exemple par une donation, est prise en compte (art. 11a LPC).',
          'La Confédération fixe les montants pour les besoins vitaux, et les plafonds de loyer échelonnés selon trois régions (art. 10 LPC). Nous ne les citons volontairement pas ici : ils sont adaptés régulièrement, et un chiffre sur une page comme celle-ci serait bientôt faux. Pour les personnes vivant en home, le calcul suit ses propres règles ; les cantons peuvent limiter les frais de home reconnus.',
        ],
      },
      {
        titel: 'Les frais de maladie et d’invalidité s’y ajoutent',
        absaetze: [
          'En plus de la PC annuelle, le canton rembourse les frais de maladie et d’invalidité dûment établis, par exemple pour le dentiste, l’aide, les soins et l’assistance à domicile, le transport vers le lieu de traitement, les moyens auxiliaires ainsi que la franchise et la quote-part de l’assurance-maladie (art. 14 LPC). Le canton détermine quels frais exactement et jusqu’à quel montant.',
          'Même qui ne touche pas de PC annuelle parce que ses revenus sont un peu trop élevés peut obtenir le remboursement de tels frais, dans la mesure où ils dépassent l’excédent de revenus.',
          'Conservez factures et justificatifs : seul ce qui est établi est remboursé, et seulement si vous le faites valoir dans un délai légal après la facturation (art. 15 LPC).',
        ],
      },
      {
        titel: 'S’annoncer : auprès du canton de domicile, et tôt',
        absaetze: [
          'Le canton de votre domicile est compétent. Il désigne l’organe qui reçoit la demande ; c’est le plus souvent la caisse cantonale de compensation ou l’office des assurances sociales, souvent par l’intermédiaire de l’agence AVS de la commune de domicile (art. 21 LPC).',
          'Le droit naît en règle générale le mois au cours duquel la demande est déposée (art. 12 LPC). Il ne peut commencer plus tôt que dans certains cas, par exemple si la demande est déposée dans les six mois suivant une décision de rente ou une entrée en home ou à l’hôpital (art. 12, al. 2, LPC, art. 22 OPC). Qui attend peut donc perdre des mois.',
          'Si vous ne savez pas si une demande en vaut la peine, renseignez-vous auprès de l’organe PC. Il examine le droit et motive sa décision par écrit.',
        ],
      },
      {
        titel: 'Les PC ne sont pas de l’aide sociale',
        absaetze: [
          'Les PC sont souvent confondues avec l’aide sociale. Elles sont autre chose : un droit fondé sur le droit fédéral, calculé selon des règles valables dans toute la Suisse. Un droit aux PC prime l’aide sociale.',
          'De votre vivant, vous ne devez pas rembourser des PC perçues légalement. Après le décès, elles sont remboursées sur la succession, mais seulement sur la part qui dépasse une franchise légale ; pour les couples mariés, seulement sur la succession de la personne décédée en second (art. 16a LPC).',
          'Sans passeport suisse et sans nationalité d’un État de l’UE ou de l’AELE, le regroupement familial n’est en règle générale pas autorisé si vous percevez des PC annuelles ou si vous en percevriez en raison du regroupement (art. 43, al. 1, let. e, et art. 44, al. 1, let. e, LEI). Faites-vous conseiller au préalable dans ce cas.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ai-je droit aux prestations complémentaires ?',
        antwort:
          'Cela dépend de si vous touchez une prestation de l’AVS ou de l’AI, de votre lieu de domicile, de vos revenus, de vos dépenses et de votre fortune. Il n’existe pas de limite valable pour tous, car le loyer, la prime et le ménage comptent aussi. Le calculateur PC de l’AVS/AI donne une première orientation ; seule la décision de l’organe PC de votre canton fait foi.',
      },
      {
        frage: 'Y a-t-il des PC avant l’âge de la retraite ?',
        antwort:
          'Oui. Qui touche une rente de l’AI, une rente de veuve, de veuf ou d’orphelin peut aussi obtenir des PC avant l’âge de la retraite. Qui anticipe sa rente AVS remplit également la condition d’une rente (art. 4 LPC) ; la rente réduite compte alors comme revenu (art. 11 LPC). Qui arrive en fin de droit dans l’assurance-chômage à partir de soixante ans peut, selon les cas, toucher des prestations transitoires ; elles aussi se demandent auprès de l’organe PC.',
      },
      {
        frage: 'Ma maison ou mon appartement compte-t-il ?',
        antwort:
          'Pour le seuil de fortune, un logement habité par son propriétaire n’est pas pris en compte (art. 9a LPC). Dans le calcul lui-même, sa valeur est prise en compte, mais avec une franchise (art. 11 LPC). Ce que cela donne dans votre cas, l’organe PC le calcule.',
      },
      {
        frage: 'Qu’en est-il si je dois entrer en home ?',
        antwort:
          'La PC est alors calculée selon ses propres règles : au lieu des besoins vitaux et du loyer, on compte la taxe journalière du home, que le canton peut plafonner, et un montant pour les dépenses personnelles fixé par le canton (art. 10, al. 2, LPC). Annoncez-vous dans les six mois suivant l’entrée ; le droit peut alors naître dès le mois de l’entrée, si les autres conditions sont remplies (art. 12, al. 2, LPC).',
      },
      {
        frage: 'Dois-je annoncer les changements ?',
        antwort:
          'Oui. Toute modification de la situation personnelle et toute modification importante de la situation économique doit être annoncée sans délai à l’organe PC, par exemple un déménagement, un nouveau loyer, un héritage ou une entrée en home (art. 24 OPC). Les prestations perçues indûment doivent être restituées.',
      },
      {
        frage: 'Que m’apporte encore une PC ?',
        antwort:
          'Les bénéficiaires de PC annuelles à l’AVS ou à l’AI sont exonérés de la redevance de radio-télévision ; l’exonération se demande auprès de l’organe de perception avec l’attestation de l’organe PC. Le montant pour la prime d’assurance-maladie qui entre dans le calcul est versé directement à la caisse-maladie. En cas de doute, renseignez-vous auprès de l’organe PC.',
      },
    ],
    quellen: ['ahvMerkblattEL', 'bsvEL'],
  },

  // ─── Chômage (16.11.2026) ─────────────────────────────────────────────────
  // LACI = AVIG · OACI = AVIV · LPtra = ÜLG · LAA = UVG · LAVS = AHVG · LSE = AVG ·
  // LPP = BVG · LIFD = DBG · ORP = RAV · indemnité journalière = Taggeld.
  {
    pfad: 'arbeitslosigkeit',
    titel: 'Au chômage : ce que verse l’assurance-chômage',
    beschreibung:
      'Qui a droit à l’indemnité de chômage, pourquoi l’inscription à l’ORP compte dès le début et ce qui vient après la fin de droit. Un cadrage sans chiffres.',
    brotkrume: 'Chômage',
    vorspann:
      'L’assurance-chômage (AC) est obligatoire pour les salariés : qui travaille paie des cotisations sur son salaire, et qui perd son emploi reçoit, à certaines conditions, une indemnité journalière qui remplace une partie du salaire. Elle est réglée dans la loi sur l’assurance-chômage (LACI) et s’applique de la même manière dans toute la Suisse. Les cantons gèrent les offices régionaux de placement (ORP).',
    abschnitte: [
      {
        titel: 'Qui a droit aux indemnités',
        absaetze: [
          'A droit à l’indemnité de chômage, entre autres, la personne qui est sans emploi ou partiellement sans emploi, subit une perte de travail à prendre en considération, est domiciliée en Suisse, n’a pas encore atteint l’âge de référence et ne touche pas de rente de vieillesse de l’AVS, remplit les conditions relatives à la période de cotisation ou en est libérée, est apte au placement et satisfait aux exigences du contrôle (art. 8 LACI). Qui anticipe sa rente AVS perd donc le droit.',
          'Période de cotisation signifie : durant une période déterminée avant le chômage, vous avez travaillé assez longtemps comme salariée ou salarié et payé des cotisations (art. 13 LACI). Qui n’était pas salarié durant cette période pour cause de formation, de maladie, d’accident ou de maternité, ou qui doit chercher un emploi après une séparation, un divorce ou le décès de son conjoint, y compris en partenariat enregistré, peut être libéré des conditions relatives à la période de cotisation (art. 14 LACI).',
          'Les indépendants ne sont pas assurés contre le chômage pour leur activité indépendante ; l’activité indépendante ne compte pas comme période de cotisation. Sans passeport suisse, l’aptitude au placement suppose que vous soyez autorisé à travailler en Suisse (art. 15 LACI). Faites-vous conseiller pour les questions d’autorisation.',
        ],
      },
      {
        titel: 'S’inscrire à l’ORP, et tôt',
        absaetze: [
          'L’indemnité est versée au plus tôt dès le jour de l’inscription, pas rétroactivement. Inscrivez-vous donc au plus tard le premier jour pour lequel vous demandez l’indemnité auprès de l’office régional de placement (ORP) compétent, en ligne sur arbeit.swiss ou en personne (art. 10 et 17 LACI).',
          'Pendant le délai de congé déjà, vous devez chercher un nouvel emploi et consigner vos recherches. Si elles manquent ou sont insuffisantes, il y a des jours de suspension, c’est-à-dire des jours sans indemnité (art. 17 et 30 LACI).',
          'Après l’inscription, l’indemnité ne commence en règle générale qu’après quelques jours d’attente ; leur nombre dépend du revenu antérieur et des obligations d’entretien envers des enfants. Pour les personnes libérées des conditions relatives à la période de cotisation, un délai d’attente spécial peut s’appliquer (art. 18 LACI).',
        ],
      },
      {
        titel: 'L’indemnité remplace une partie du salaire',
        absaetze: [
          'L’indemnité se calcule sur le <strong>gain assuré</strong>, c’est-à-dire le salaire antérieur jusqu’à un plafond légal (art. 23 LACI). Une partie en est versée ; elle est plus élevée si vous avez une obligation d’entretien envers des enfants, aviez un salaire bas ou touchez une rente de l’AI à partir d’un certain taux d’invalidité (art. 22 LACI).',
          'Le nombre maximal d’indemnités dépend de la période de cotisation et de l’âge ; elles sont versées dans un délai-cadre (art. 9 et 27 LACI). Nous ne citons volontairement ni les taux ni les nombres maximaux. Votre caisse de chômage les calcule de manière contraignante.',
          'Comme sur le salaire, des cotisations sont prélevées sur l’indemnité, par exemple pour l’AVS (art. 22a LACI). Elle constitue un revenu de remplacement et est imposée comme le salaire (art. 23, let. a, LIFD).',
        ],
      },
      {
        titel: 'Gain intermédiaire et travail convenable',
        absaetze: [
          'Si vous gagnez quelque chose pendant le chômage, cela constitue un gain intermédiaire. S’il est inférieur à votre gain assuré, la caisse de chômage compense une partie de la différence ; vous recevez ainsi généralement davantage que l’indemnité seule. Est pris en compte au moins le salaire usuel du lieu pour ce travail (art. 24 LACI).',
          'En principe, vous devez accepter tout travail convenable. Un emploi n’est pas convenable notamment s’il ne respecte pas les conditions usuelles du lieu et de la profession, ne tient pas compte de votre âge, de votre situation personnelle ou de votre état de santé, ou impose un trajet très long (art. 16 LACI).',
          'Qui refuse un emploi convenable ou résilie lui-même son emploi sans raison impérieuse est suspendu : selon la faute, il n’y a pas d’indemnité pendant un certain temps (art. 30 LACI). Faites-vous conseiller avant de résilier vous-même.',
        ],
      },
      {
        titel: 'Quand les indemnités sont épuisées',
        absaetze: [
          'Arrive en fin de droit qui a touché toutes les indemnités ou dont le délai-cadre a expiré sans qu’un nouveau puisse être ouvert. Le service public de l’emploi reste ouvert et gratuit (art. 26 et 27 LSE). Qui accumule à nouveau une période de cotisation suffisante peut acquérir un nouveau droit (art. 9 et 13 LACI).',
          'L’aide sociale et la réduction des primes peuvent ensuite entrer en ligne de compte. Qui arrive en fin de droit à partir de soixante ans peut, à d’autres conditions, toucher des prestations transitoires ; elles se demandent auprès de l’organe PC du canton de domicile (art. 3, 5 et 19 LPtra).',
          'Avec la dernière indemnité prend fin aussi, après une brève prolongation, l’assurance-accidents par l’assurance-chômage. Annoncez à temps à votre caisse-maladie qu’elle doit à nouveau couvrir les accidents ; elle paie alors comme en cas de maladie, avec franchise et quote-part (art. 3, al. 2, LAA, art. 8 et 10 LAMal). Clarifiez auprès de la caisse de compensation AVS si vous devez cotiser en tant que personne sans activité lucrative, afin d’éviter une lacune de cotisations (art. 10 LAVS).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ai-je droit aux indemnités si j’ai démissionné ?',
        antwort:
          'Oui, mais le plus souvent après une suspension : qui démissionne sans avoir l’assurance d’un nouvel emploi ne reçoit pas d’indemnité pendant un certain temps. Cela compte en règle générale comme une faute grave, le degré le plus élevé, avec 31 à 60 jours de suspension. Sauf si l’on ne pouvait pas exiger de lui qu’il reste à son poste (art. 30 LACI, art. 44 et 45 OACI). Faites-vous conseiller au préalable.',
      },
      {
        frage: 'Puis-je m’inscrire avant la fin de mon emploi ?',
        antwort:
          'Oui, et c’est judicieux. Vous devez vous inscrire au plus tard le premier jour pour lequel vous demandez l’indemnité (art. 17 LACI). Des recherches d’emploi sont déjà exigées pour la durée du délai de congé.',
      },
      {
        frage: 'Suis-je assuré contre les accidents pendant le chômage ?',
        antwort:
          'Oui, tant que vous touchez l’indemnité, vous êtes assuré contre les accidents par l’assurance-chômage (art. 1a LAA). Cette couverture prend fin ensuite après une brève prolongation. Annoncez à la caisse-maladie qu’elle doit à nouveau couvrir les accidents ; elle paie alors comme en cas de maladie, avec franchise et quote-part.',
      },
      {
        frage: 'Qu’advient-il de ma caisse de pension ?',
        antwort:
          'À la sortie, vous devez indiquer à la caisse de pension sur quel compte de libre passage l’avoir doit être versé jusqu’à ce que vous ayez un nouvel emploi (art. 4 LFLP). Tant que vous touchez l’indemnité, vous restez en règle générale assuré dans la prévoyance professionnelle pour les risques de décès et d’invalidité (art. 2, al. 3, LPP) ; en règle générale, vous n’épargnez pas pour la vieillesse pendant cette période. Qui perd son emploi après son cinquante-huitième anniversaire peut, selon les cas, rester dans sa caisse de pension (art. 47a LPP).',
      },
      {
        frage: 'Puis-je partir en vacances pendant le chômage ?',
        antwort:
          'Oui, dans une mesure limitée : vous avez droit à des jours sans contrôle, que vous devez annoncer à l’avance à l’ORP (art. 27 OACI). Votre ORP vous dit combien vous en avez.',
      },
    ],
    quellen: ['arbeitSwiss', 'fedlexAvig', 'fedlexAviv'],
  },

  // ─── Bourses d’études (10.12.2026) ────────────────────────────────────────
  // Konkordat = concordat sur les bourses d’études (CDIP) · Stipendium = bourse d’études · Darlehen = prêt
  // d’études · Ausbildungszulage = allocation de formation professionnelle (LAFam) · AHVV = RAVS · KVG = LAMal.
  // Sans montants en francs : ils figurent seulement dans l’original allemand (`zahlen`).
  {
    pfad: 'stipendien',
    titel: 'Bourses d’études : de l’argent pour la formation',
    karteTitel: 'Dans l’app, deux questions indiquent si une demande peut valoir la peine.',
    beschreibung:
      'Qui peut obtenir une bourse d’études, quel canton est compétent et ce qui distingue bourse et prêt. Avec les règles minimales communes aux cantons.',
    brotkrume: 'Bourses d’études',
    vorspann:
      'Si l’argent de la famille ne suffit pas pour une formation, les cantons aident avec des aides à la formation : des <strong>bourses</strong>, que l’on ne rembourse pas, et des <strong>prêts</strong>, que l’on rembourse. Chaque canton a sa propre loi. Vingt-deux cantons se sont mis d’accord sur des règles minimales communes dans un concordat de la Conférence des directrices et directeurs cantonaux de l’instruction publique (CDIP) ; <strong>Appenzell Rhodes-Intérieures, Nidwald, Soleure et Schwytz</strong> n’en font pas partie. Les règles de cette page valent donc pour les cantons concordataires ; selon la CDIP, les autres en appliquent aussi beaucoup.',
    abschnitte: [
      {
        titel: 'Qui peut obtenir une bourse',
        absaetze: [
          'Des bourses sont accordées lorsque les moyens de la personne en formation, de ses parents et des autres personnes tenues légalement de contribuer ne suffisent pas (art. 3 du concordat). Peuvent déposer une demande les Suissesses et les Suisses domiciliés en Suisse, les étrangères et les étrangers titulaires d’une autorisation d’établissement (C), les réfugiés et les apatrides reconnus domiciliés en Suisse, ainsi que les ressortissants de l’UE et de l’AELE dans la mesure où ils sont assimilés aux Suisses en vertu des accords avec l’UE et l’AELE. Les Suissesses et les Suisses dont les parents vivent à l’étranger peuvent aussi, à certaines conditions, déposer une demande pour une formation en Suisse. Avec une autorisation de séjour (B), vous ne pouvez déposer une demande que si vous avez le droit de séjourner en Suisse depuis cinq ans (art. 5, al. 1, du concordat).',
          'Qui séjourne en Suisse uniquement pour sa formation n’obtient pas de bourse cantonale (art. 5, al. 2, du concordat).',
        ],
      },
      {
        titel: 'Quel canton est compétent',
        absaetze: [
          'La demande est adressée au canton du <strong>domicile déterminant en matière de bourses</strong> (art. 5, al. 3, du concordat). En règle générale, c’est le canton où vivent les parents, et non celui où vous étudiez (art. 6, al. 1, let. a, du concordat).',
          'Si, après une première formation qualifiante, vous avez habité au moins deux ans dans un canton en vivant de votre propre travail, c’est ce canton qui est compétent (art. 6, al. 1, let. d, du concordat). Quatre ans d’indépendance financière par votre propre travail équivalent à une première formation achevée ; comptent aussi comme travail la tenue d’un ménage avec des enfants ou des personnes nécessitant des soins, le service militaire et civil ainsi que le chômage (art. 7 du concordat).',
          'Si les parents de Suissesses et de Suisses vivent à l’étranger, le canton d’origine est compétent ; pour les réfugiés et les apatrides reconnus dont les parents vivent à l’étranger, c’est leur propre domicile qui compte (art. 6, al. 1, let. b et c, du concordat). Si les parents vivent dans des cantons différents, est déterminant en règle générale celui qui a l’autorité parentale ou chez qui vous vivez principalement (art. 6, al. 2, du concordat). La CDIP recense les services des bourses de tous les cantons.',
        ],
      },
      {
        titel: 'Quelles formations comptent',
        absaetze: [
          'Comme règle minimale, les cantons concordataires soutiennent la première formation reconnue du degré secondaire II, c’est-à-dire apprentissage, gymnase ou école de culture générale, et du degré tertiaire, c’est-à-dire haute école ou formation professionnelle supérieure, ainsi que les passerelles et les offres transitoires (art. 8, al. 1, art. 9 et art. 10, al. 1, du concordat). Au degré tertiaire, le droit va au moins jusqu’au bachelor ou à un master consécutif ; des études après un diplôme de la formation professionnelle supérieure comptent également (art. 8, al. 2 et 3, du concordat).',
          'Pour une deuxième formation ou une formation continue, les cantons <strong>peuvent</strong> accorder des bourses, mais n’y sont pas tenus (art. 10, al. 2, du concordat). Un canton peut aussi soutenir d’autres formations (art. 9, al. 3, du concordat).',
          'Les bourses ne récompensent pas de bonnes notes : il faut remplir les conditions d’admission et de promotion de sa formation (art. 11 du concordat). Vous choisissez librement l’orientation et le lieu d’études ; si la formation choisie n’est pas la moins chère, le canton peut réduire la contribution de manière appropriée (art. 14, al. 1 et 3, du concordat).',
        ],
      },
      {
        titel: 'Bourse ou prêt, combien, combien de temps',
        absaetze: [
          'Vous ne devez pas rembourser une <strong>bourse</strong> ; un <strong>prêt</strong>, en revanche, oui (art. 12, al. 1, du concordat). Pour des études, une partie de la contribution peut être versée sous forme de prêt ; la bourse doit toutefois représenter au moins deux tiers (art. 15, al. 4, du concordat).',
          'Le canton calcule le montant à l’aide d’un budget : frais de formation et d’entretien, moins ce que vous-même et vos parents pouvez raisonnablement apporter ; un salaire d’apprenti peut être pris en compte (art. 17 et 18, al. 1, du concordat). Le concordat fixe un seuil pour le plafond : chaque canton concordataire doit pouvoir accorder au moins jusqu’à un certain montant, avec un supplément par enfant à charge (art. 15, al. 1 et 2, du concordat). Ce sont des règles minimales pour la loi cantonale, pas des montants que l’on reçoit automatiquement.',
          'Les bourses sont versées pendant toute la durée de la formation, pour les formations de plusieurs années jusqu’à deux semestres au-delà de la durée prévue. Qui change une fois de formation ne perd pas son droit (art. 13 du concordat). Si vous devez étudier à temps partiel pour des raisons sociales, familiales ou de santé, la durée est prolongée (art. 16, al. 2, du concordat).',
        ],
      },
      {
        titel: 'En apprentissage : salaire, allocation, bourse, prime',
        absaetze: [
          'Pendant l’apprentissage, les parents reçoivent à la place de l’allocation pour enfant une <strong>allocation de formation professionnelle</strong>, jusqu’à la fin de la formation, au plus tard jusqu’à la fin du mois de vos vingt-cinq ans (art. 3, al. 1, let. b, LAFam). La Confédération fixe le montant minimal (art. 5, al. 2, LAFam), les cantons peuvent prévoir davantage (art. 3, al. 2, LAFam) ; l’atlas des cantons montre le montant de votre canton. Si le revenu mensuel moyen de votre activité lucrative dépasse la rente de vieillesse mensuelle complète maximale de l’AVS, votre situation n’est plus considérée comme une formation et l’allocation n’est plus versée (art. 49bis, al. 3, RAVS, art. 1 OAFam).',
          'Si l’argent ne suffit toujours pas, vous pouvez demander une bourse ; le salaire d’apprenti peut être pris en compte dans le budget (art. 18, al. 1, let. a, du concordat).',
          'Pour les revenus bas et moyens, le canton réduit la prime d’assurance-maladie : pour les enfants de quatre cinquièmes au moins, pour les jeunes adultes en formation de moitié au moins (art. 65, al. 1bis, LAMal).',
        ],
      },
      {
        titel: 'Si le canton refuse',
        absaetze: [
          'Lisez d’abord pourquoi le canton a refusé et jusqu’à quand vous pouvez contester la décision. C’est le canton qui le règle, et le délai peut être court. Regardez à la fin de la décision ; si rien n’y figure, demandez tout de suite au service des bourses.',
          'Des fondations et fonds privés peuvent compléter ; de nombreux services des bourses connaissent de telles adresses. L’application contient une liste de répertoires, gratuits et payants séparés.',
          'L’aide sociale complète d’autres droits comme les bourses. Si l’argent ne suffit pas pour vivre maintenant, n’attendez pas la décision sur la bourse et adressez-vous tout de suite au service social de votre commune. La page sur l’aide sociale explique comment elle est conçue.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Dois-je rembourser une bourse ?',
        antwort:
          'Une bourse non, un prêt oui (art. 12, al. 1, du concordat). Si votre canton connaît des exceptions, c’est sa loi qui le dit ; le service des bourses vous renseigne.',
      },
      {
        frage: 'J’ai plus de trente ans. Est-ce trop tard ?',
        antwort:
          'Pas forcément. Dans les cantons concordataires, la limite d’âge pour les bourses ne peut pas être inférieure à 35 ans au début de la formation ; pour les prêts, les cantons la fixent librement (art. 12, al. 2 et 3, du concordat). À Appenzell Rhodes-Intérieures, Nidwald, Soleure et Schwytz, cette règle minimale ne s’applique pas ; renseignez-vous auprès du service des bourses.',
      },
      {
        frage: 'Le revenu de mes parents compte-t-il aussi si j’ai quitté la maison ?',
        antwort:
          'En règle générale, oui. Le canton peut y renoncer en partie si vous avez vingt-cinq ans, avez achevé une première formation et avez vécu deux ans de votre propre travail avant la nouvelle formation (art. 19 du concordat).',
      },
      {
        frage: 'Puis-je travailler à côté de mes études ?',
        antwort:
          'Oui. Un certain revenu est possible sans réduction. Une réduction en raison d’un gain accessoire est possible si la bourse et les autres revenus dépassent les frais reconnus ; le canton peut de toute façon prendre en compte une petite contribution personnelle (art. 18, al. 1, let. a, et al. 3, du concordat).',
      },
      {
        frage: 'J’ai changé de formation. Et maintenant ?',
        antwort:
          'Un changement unique ne fait pas perdre le droit. La durée pendant laquelle vous recevez encore des bourses dépend de la nouvelle formation ; le canton peut déduire la durée de la première (art. 13, al. 2, du concordat).',
      },
      {
        frage: 'Existe-t-il des bourses pour une formation à l’étranger ?',
        antwort:
          'C’est possible. Il faut que vous remplissiez en principe aussi les conditions d’admission pour une formation équivalente en Suisse (art. 14, al. 2, du concordat).',
      },
    ],
    quellen: ['edkKonkordat', 'edkStipendien', 'edkKurzinfo', 'fedlexFamzg', 'fedlexFamzv', 'fedlexAhvvArt49bis', 'fedlexKvgArt65'],
  },
  // ─── AVS et retraite (16.11.2026) ─────────────────────────────────────────
  // LAVS = AHVG · RAVS = AHVV · Cst. = BV · LPP = BVG · OPP 3 = BVV 3 · LACI = AVIG ·
  // LPtra = ÜLG · âge de référence = Referenzalter · compte individuel (CI) = IK.
  {
    pfad: 'ahv-pensionierung',
    titel: 'AVS et retraite — une orientation',
    beschreibung:
      'Comment les trois piliers s’articulent, ce qui détermine la rente AVS, pourquoi il faut la demander et ce que signifient anticipation et ajournement. Sans chiffres.',
    brotkrume: 'AVS et retraite',
    vorspann:
      'L’assurance-vieillesse et survivants (AVS) est le premier pilier de la prévoyance vieillesse suisse et obligatoire pour toutes les personnes qui vivent ou travaillent ici. Le montant de la rente se décide sur de nombreuses années : selon les années de cotisation, les revenus et les bonifications pour enfants et pour tâches d’assistance. Et elle ne vient pas d’elle-même : il faut la demander.',
    abschnitte: [
      {
        titel: 'Trois piliers aux tâches différentes',
        absaetze: [
          'La prévoyance vieillesse repose sur trois piliers (art. 111 Cst.). L’<strong>AVS</strong> est le premier : ses rentes doivent couvrir les besoins vitaux de manière appropriée (art. 112 Cst.). Si elles n’y suffisent pas, des prestations complémentaires s’y ajoutent (art. 112a Cst.).',
          'La <strong>caisse de pension</strong>, la prévoyance professionnelle, est obligatoire pour les salariés à partir d’un salaire minimal. Avec l’AVS, elle doit permettre de maintenir de manière appropriée le niveau de vie antérieur (art. 113 Cst.).',
          'Le <strong>troisième pilier</strong> est facultatif. Les versements au pilier 3a peuvent être déduits du revenu imposable ; mais seule une personne ayant un revenu d’activité lucrative peut y verser (art. 7 OPP 3).',
        ],
      },
      {
        titel: 'Ce qui détermine la rente, et pourquoi les lacunes comptent',
        absaetze: [
          'Le montant de la rente AVS dépend des <strong>années de cotisation</strong> prises en compte, des <strong>revenus d’activité lucrative</strong> et des <strong>bonifications pour tâches éducatives et d’assistance</strong> (art. 29bis LAVS). Reçoit une rente complète la personne qui a toujours rempli l’obligation de cotiser de l’année suivant son vingtième anniversaire jusqu’à l’année précédant l’âge de référence. S’il manque une année de cotisation, la rente est en règle générale réduite, et ce à vie (art. 29ter et 38 LAVS).',
          'Les personnes sans activité lucrative cotisent aussi, par exemple pendant les études, après une fin de droit au chômage ou en cas de retraite anticipée (art. 10 LAVS). Pour les personnes mariées sans revenu d’activité, les cotisations sont réputées payées si l’épouse ou l’époux verse au moins le double de la cotisation minimale (art. 3, al. 3, LAVS). Les cotisations manquantes ne peuvent être rattrapées que pour une période limitée dans le passé (art. 16 LAVS).',
          'Un extrait de votre compte individuel (CI), que vous pouvez demander à votre caisse de compensation, montre si vous avez des lacunes (art. 141 RAVS). Les lacunes plus anciennes ne peuvent plus être comblées (art. 16 LAVS).',
        ],
      },
      {
        titel: 'La rente ne vient pas d’elle-même',
        absaetze: [
          'Vous devez demander vous-même la rente AVS, de préférence quelques mois avant l’âge de référence. La caisse de compensation compétente est celle qui a perçu vos dernières cotisations ; si vous n’avez pas cotisé, la caisse cantonale de compensation de votre canton de domicile (mémento 3.01).',
          'Le droit naît le premier jour du mois qui suit l’âge de référence et s’éteint au décès (art. 21, al. 2, LAVS). L’âge de référence est le même pour les femmes et les hommes ; des règles transitoires s’appliquent aux femmes de la génération transitoire.',
          'Qui touche une rente de vieillesse en décembre reçoit en plus une treizième rente de vieillesse égale à un douzième de la rente de vieillesse annuelle. Les rentes de survivants, d’invalidité et pour enfant continuent d’être versées douze fois seulement (mémento 3.01).',
        ],
      },
      {
        titel: 'Percevoir plus tôt ou plus tard',
        absaetze: [
          'La rente peut être <strong>anticipée</strong> en tout ou en partie, au plus tôt dès le soixante-troisième anniversaire, plus tôt pour les femmes de la génération transitoire. La part anticipée est réduite à vie, y compris au-delà de l’âge de référence (art. 40 et 40a LAVS). Pendant l’anticipation, il n’y a pas de rentes pour enfant. Vous devez demander l’anticipation au plus tard le mois précédant le début souhaité ; elle n’est pas possible rétroactivement (mémento 3.04).',
          'Vous pouvez aussi <strong>ajourner</strong> la rente en tout ou en partie, d’un an au moins et de cinq ans au plus ; elle est alors augmentée à vie (art. 39 LAVS). Vous déclarez l’ajournement au plus tard un an après avoir atteint l’âge de référence, sinon la rente est versée sans augmentation (art. 55quater RAVS).',
          'Une anticipation peut avoir des conséquences qu’on ne voit pas tout de suite : qui est au chômage perd avec l’anticipation le droit aux indemnités, et qui touche des prestations transitoires également (art. 8 LACI, art. 5, al. 3, LPtra). Faites-vous conseiller au préalable par votre caisse de compensation.',
        ],
      },
      {
        titel: 'Ce à quoi l’on a encore droit à l’âge de la retraite',
        absaetze: [
          'Si les rentes et la fortune ne suffisent pas pour le minimum vital, des <strong>prestations complémentaires</strong> entrent en ligne de compte. Elles sont un droit légal et non de l’aide sociale.',
          'Qui touche la totalité de sa rente de vieillesse ou des prestations complémentaires, vit en Suisse et dépend en permanence de l’aide d’autrui au quotidien, par exemple pour s’habiller, pour l’hygiène corporelle ou pour manger, peut recevoir une <strong>allocation pour impotent</strong> de l’AVS si l’impotence dure sans interruption depuis au moins six mois et qu’il n’existe pas de droit à une allocation pour impotent de l’assurance-accidents ou de l’assurance militaire. Elle ne dépend ni du revenu ni de la fortune (art. 43bis LAVS, mémento 3.01).',
          'Pour la <strong>caisse de pension</strong>, vous choisissez entre rente et capital. Vous pouvez légalement exiger un quart sous forme de capital, davantage seulement si le règlement le prévoit ; pour les personnes mariées, le consentement écrit est nécessaire (art. 37 et 37a LPP). Le délai pour choisir figure dans le règlement ; une fois le capital versé, on ne peut plus revenir en arrière. Adressez-vous tôt à votre caisse de pension ; pour l’impôt, l’administration fiscale de votre canton vous renseigne.',
        ],
      },
    ],
    faq: [
      {
        frage: 'À combien s’élèvera ma rente AVS ?',
        antwort:
          'Cela dépend de vos années de cotisation, de vos revenus et de vos bonifications. La rente ne peut en règle générale être calculée de manière contraignante qu’à l’âge de référence (mémento 3.01). Vous pouvez demander un calcul anticipé à votre caisse de compensation.',
      },
      {
        frage: 'Qu’en est-il pour les couples mariés ?',
        antwort:
          'Les revenus des années de mariage sont partagés et attribués pour moitié à chacun, entre autres dès que les deux ont droit à une rente et en cas de divorce. Les deux rentes d’un couple marié sont ensemble plafonnées ; ce plafonnement tombe entre autres si la vie commune a été suspendue par un tribunal (mémento 3.01).',
      },
      {
        frage: 'J’ai aussi travaillé à l’étranger. Et maintenant ?',
        antwort:
          'Les périodes à l’étranger manquent en règle générale dans l’AVS suisse, mais elles peuvent donner droit à une rente dans l’autre État. Avec des périodes d’assurance dans un État de l’UE ou de l’AELE, une seule demande dans le pays de domicile déclenche la procédure dans tous les États concernés (mémento 3.01).',
      },
      {
        frage: 'Ai-je droit à une rente de survivant en tant que partenaire non marié ?',
        antwort:
          'Une rente de veuve ou de veuf de l’AVS n’existe qu’après un mariage ou un partenariat enregistré et seulement à d’autres conditions. Pour les couples sans mariage ni partenariat enregistré, l’AVS ne prévoit pas de rente de survivant. Les enfants peuvent recevoir une rente d’orphelin (art. 23 et 25 LAVS). Pour la caisse de pension, le règlement peut prévoir une prestation en faveur des partenaires.',
      },
      {
        frage: 'Dois-je encore payer des cotisations AVS après la retraite ?',
        antwort:
          'Qui continue de travailler après l’âge de référence continue de cotiser. À certaines conditions, la rente peut alors être recalculée. Qui anticipe sa rente et ne travaille plus reste tenu de cotiser jusqu’à l’âge de référence en tant que personne sans activité lucrative (art. 10 LAVS).',
      },
    ],
    quellen: ['ahvMerkblatt', 'ahvMerkblattFlex'],
  },

  // ─── Prévoyance : les trois piliers (07.12.2026) ──────────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. Cst. = BV · LPP = BVG · LFLP = FZG · OLP = FZV ·
  // OPP 2 = BVV 2 · OPP 3 = BVV 3 · OEPL = WEFV · LIFD = DBG · LHID = StHG · CC = ZGB ·
  // Centrale du 2e pilier = Zentralstelle 2. Säule · institution supplétive = Auffangeinrichtung.
  {
    pfad: 'drei-saeulen',
    titel: 'Prévoyance : les trois piliers',
    beschreibung:
      'Comment l’AVS, la caisse de pension et le pilier 3a s’articulent, ce qu’il advient de l’argent lors d’un changement d’emploi et ce que vous devez faire vous-même. Sans montants.',
    brotkrume: 'Les trois piliers',
    vorspann:
      'À côté de l’AVS, le premier pilier, il en existe deux autres : la caisse de pension comme deuxième pilier et le pilier 3a facultatif comme troisième. Dans les deux s’accumule au fil des années de l’argent auquel vous avez droit. Mais il peut rester en suspens ou être oublié, par exemple après un changement d’emploi. Cette page montre comment les trois piliers s’articulent et à quels moments vous devez agir vous-même.',
    abschnitte: [
      {
        titel: 'Trois piliers, trois tâches',
        absaetze: [
          'La prévoyance vieillesse, survivants et invalidité repose sur trois piliers (art. 111, al. 1, Cst.). L’<strong>AVS</strong> doit couvrir les besoins vitaux de manière appropriée, c’est-à-dire le strict nécessaire pour vivre (art. 112, al. 2, let. b, Cst.). La <strong>caisse de pension</strong> doit permettre, avec l’AVS, de maintenir de manière appropriée le niveau de vie antérieur (art. 113, al. 2, let. a, Cst.). Le <strong>troisième pilier</strong> est facultatif ; la Confédération et les cantons encouragent cette épargne personnelle par la fiscalité (art. 111, al. 4, Cst.). C’est le pilier 3a qui bénéficie d’avantages fiscaux.',
          'Comment naît la rente AVS, pourquoi les lacunes de cotisation comptent et comment demander la rente : tout cela figure sur la page AVS et retraite. Vous y trouverez aussi ce qu’est l’<strong>âge de référence</strong> : l’âge à partir duquel la rente AVS commence sans réduction. Cette page va plus loin, vers la caisse de pension et le pilier 3a.',
        ],
      },
      {
        titel: 'Qui est assuré à la caisse de pension, et ce que dit le certificat de prévoyance',
        absaetze: [
          'Sont obligatoirement assurées à la caisse de pension les personnes salariées dont le salaire auprès d’un même employeur dépasse le <strong>seuil d’entrée</strong> (art. 2, al. 1, LPP). Les risques de décès et d’invalidité sont assurés dès le 1er janvier qui suit le dix-septième anniversaire, la vieillesse dès le 1er janvier qui suit le vingt-quatrième anniversaire (art. 7, al. 1, LPP). Sont notamment exclus les emplois de courte durée et une activité accessoire exercée à côté d’une activité principale assurée (art. 1j OPP 2).',
          'Ce n’est pas tout le salaire qui est assuré, mais le <strong>salaire coordonné</strong> : la part du salaire que la loi exige au minimum d’assurer (art. 8 LPP). Beaucoup de caisses de pension assurent davantage ; ce qui s’applique à vous figure dans le règlement de votre caisse.',
          'Qui gagne moins que le seuil dans chacun de plusieurs emplois peut, selon les cas, s’assurer à titre facultatif (art. 46 LPP). Les personnes indépendantes ne sont pas assurées obligatoirement, mais peuvent s’assurer à titre facultatif (art. 4 et 44 LPP).',
          'La caisse doit vous informer chaque année, entre autres sur vos droits aux prestations, le salaire coordonné, le taux de cotisation et l’avoir de vieillesse (art. 86b, al. 1, let. a, LPP). Ce document s’appelle le plus souvent <strong>certificat de prévoyance</strong>. Vous y voyez par exemple le montant de votre avoir de vieillesse et souvent aussi si un rachat est possible.',
        ],
      },
      {
        titel: 'Changement ou perte d’emploi : ce qu’il advient de l’argent',
        absaetze: [
          'Si vous quittez une caisse de pension, vous recevez une <strong>prestation de sortie</strong>, c’est-à-dire l’avoir que vous avez épargné (art. 2, al. 1, LFLP). Si vous entrez dans une nouvelle caisse de pension, elle y est transférée (art. 3, al. 1, LFLP).',
          'S’il n’y a pas de nouvelle caisse, vous devez indiquer à l’ancienne où l’argent doit aller (art. 4, al. 1, LFLP) : sur un <strong>compte de libre passage</strong>, un compte d’épargne réservé à cet argent, ou dans une police de libre passage (art. 10, al. 1, OLP). Sans communication de votre part, la caisse verse l’argent au plus tôt six mois et au plus tard deux ans après la sortie à l’<strong>institution supplétive</strong>, la Fondation institution supplétive LPP (art. 4, al. 2, LFLP). Si vous entrez plus tard à nouveau dans une caisse de pension, vous devez le signaler afin que vos avoirs de libre passage y soient transférés (art. 4, al. 2bis, LFLP).',
          'Qui est au chômage et touche des indemnités journalières est assuré contre les risques de décès et d’invalidité auprès de l’institution supplétive, pour autant que le salaire journalier assuré dépasse un seuil légal (art. 2, al. 3, et 60, al. 2, let. e, LPP ; ordonnance sur la prévoyance professionnelle obligatoire des chômeurs, art. 1, al. 1). Pour la vieillesse, rien n’est crédité pendant cette période ; l’avoir accumulé jusque-là reste sur le compte de libre passage et porte intérêt. La prévoyance vieillesse peut être maintenue à titre facultatif (art. 47, al. 1, LPP).',
          'Qui quitte la caisse de pension après son cinquante-huitième anniversaire parce que l’employeur a résilié les rapports de travail peut demander à rester assuré auprès de la caisse actuelle. Le règlement peut le permettre dès le cinquante-cinquième anniversaire (art. 47a, al. 1 et 7, LPP).',
          'Si vous avez perdu la vue d’ensemble de vos anciens comptes, la <strong>Centrale du 2e pilier</strong> vous aide. Elle rassemble les annonces des caisses de pension et des institutions de libre passage et vous renseigne sur demande (art. 24a et 24d, al. 4, LFLP).',
        ],
      },
      {
        titel: 'Rachat dans la caisse de pension et propriété du logement',
        absaetze: [
          'S’il vous manque quelque chose pour atteindre les prestations complètes selon le règlement, vous pouvez effectuer un <strong>rachat</strong> dans la caisse de pension (art. 9, al. 2, LFLP, art. 79b, al. 1, LPP). Les rachats peuvent être déduits du revenu imposable (art. 33, al. 1, let. d, LIFD, art. 9, al. 2, let. d, LHID). Ce que vous avez racheté ne peut pas être retiré sous forme de capital pendant les trois années suivantes (art. 79b, al. 3, LPP).',
          'Pour un <strong>logement à usage propre</strong>, vous pouvez retirer de manière anticipée ou mettre en gage de l’argent de la caisse de pension (art. 30b et 30c LPP). Le versement anticipé est possible jusqu’à trois ans avant le droit aux prestations de vieillesse (art. 30c, al. 1, LPP) et au plus tous les cinq ans (art. 5, al. 3, OEPL). Pour les personnes mariées ou liées par un partenariat enregistré, le consentement écrit de l’autre personne est nécessaire (art. 30c, al. 5, LPP).',
          'Un versement anticipé réduit les prestations futures et est imposé ; la caisse doit vous en informer (art. 11 OEPL). Elle propose ou procure une assurance complémentaire pour l’invalidité et le décès (art. 30c, al. 4, LPP) ; les coûts sont à votre charge (art. 17 OEPL).',
          'Si vous avez retiré de l’argent pour la propriété du logement, vous ne pouvez à nouveau effectuer des rachats facultatifs qu’après avoir remboursé ce versement anticipé (art. 79b, al. 3, LPP). Exceptions : lorsqu’un remboursement n’est plus admis et que le règlement autorise le rachat (art. 60d OPP 2), et lorsque vous rachetez ce qui a été transféré lors d’un divorce (art. 79b, al. 4, LPP).',
        ],
      },
      {
        titel: 'Le pilier 3a : qui peut y verser, et quand vous pouvez disposer de l’argent',
        absaetze: [
          'Peuvent verser au pilier 3a les personnes salariées et indépendantes ayant un revenu d’activité lucrative (art. 7, al. 1, OPP 3). Qui a une caisse de pension peut verser chaque année jusqu’à un montant maximal fixe. Qui n’en a pas peut en règle générale verser davantage, mais au plus une part du revenu d’activité lucrative ; avec un petit revenu, cela peut être moins (art. 7, al. 1, let. a et b, OPP 3). Les montants maximaux sont adaptés de temps à autre ; l’Office fédéral des assurances sociales indique les montants actuels. Les versements peuvent être déduits du revenu imposable (art. 33, al. 1, let. e, LIFD, art. 9, al. 2, let. e, LHID).',
          'Qui continue de travailler après l’âge de référence peut encore verser pendant cinq ans au plus (art. 7, al. 3, OPP 3).',
          'Si vous n’avez pas versé le montant complet une année, vous pouvez le rattraper à certaines conditions. Le rattrapage remonte jusqu’à dix ans, mais seulement pour des années où vous aviez un revenu d’activité lucrative et auriez pu verser. Vous devez verser le montant complet l’année en cours et présenter une demande écrite. Si vous avez déjà perçu la prestation de vieillesse du pilier 3a, ce n’est plus possible (art. 7a et 7b OPP 3). Seules les lacunes à partir de l’année deux mille vingt-cinq peuvent être rattrapées (disposition transitoire de l’OPP 3 relative à cette modification).',
          'L’argent est versé au plus tôt cinq ans avant l’âge de référence. Il devient exigible à l’âge de référence, ou jusqu’à cinq ans plus tard si vous continuez d’exercer une activité lucrative (art. 3, al. 1, OPP 3).',
          'Plus tôt, ce n’est possible que pour l’un de ces motifs. Premièrement : vous touchez une rente entière d’invalidité de l’AI et n’avez pas assuré le risque d’invalidité. Deuxièmement : vous quittez définitivement la Suisse. Troisièmement : vous vous établissez à votre compte et n’êtes plus soumis à l’assurance obligatoire. Quatrièmement : votre avoir est très petit. Cinquièmement : vous passez à une autre activité indépendante. Sixièmement : vous avez besoin de l’argent pour un logement à usage propre, aussi pour rembourser une hypothèque ; c’est possible au plus tous les cinq ans (art. 3, al. 2 à 4, OPP 3). Pour les personnes mariées, un retrait anticipé nécessite le consentement écrit (art. 3, al. 6, OPP 3). Pour un rachat dans la caisse de pension, vous pouvez y transférer l’argent (art. 3a, al. 1, let. a, OPP 3).',
        ],
      },
      {
        titel: 'Rente ou capital, plus tôt ou plus tard, et ce que l’impôt en fait',
        absaetze: [
          'Les rentes de la caisse de pension et du pilier 3a sont un revenu. Elles sont imposées avec le reste du revenu (art. 22, al. 1, LIFD, art. 7, al. 1, LHID).',
          'Le capital est imposé séparément du reste du revenu, pour l’année du versement ; pour la Confédération, au cinquième du barème ordinaire (art. 38 LIFD). Les cantons l’imposent aussi séparément (art. 11, al. 3, LHID) ; chaque canton fixe lui-même à quel niveau (art. 1, al. 3, LHID).',
          'Auprès de la caisse de pension, vous pouvez demander un quart de l’avoir de vieillesse sous forme de capital ; davantage seulement si le règlement le prévoit (art. 37, al. 2 et 4, let. a, LPP). Le règlement peut fixer un délai pour annoncer le retrait en capital (art. 37, al. 4, let. b, LPP). Pour les personnes mariées ou liées par un partenariat enregistré, le consentement écrit de l’autre personne est nécessaire (art. 37a, al. 1, LPP). Le capital peut être retiré en trois étapes au plus (art. 13a, al. 2, LPP).',
          'Selon la loi, vous pouvez anticiper la prestation de vieillesse de la caisse de pension dès le soixante-troisième anniversaire et l’ajourner jusqu’au soixante-dixième (art. 13, al. 2, LPP) ; le règlement peut prévoir une perception en règle générale dès le cinquante-huitième anniversaire (art. 1i OPP 2). L’argent d’un compte de libre passage est versé au plus tôt cinq ans avant l’âge de référence (art. 16, al. 1, OLP). Une fois le capital versé, on ne peut plus revenir en arrière. Demandez tôt à votre caisse de pension jusqu’à quand vous devez vous décider ; pour l’impôt, l’administration fiscale de votre canton vous renseigne.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Comment retrouver de l’argent oublié d’une ancienne caisse de pension ?',
        antwort:
          'Renseignez-vous auprès de la Centrale du 2e pilier. Elle fait partie du Fonds de garantie LPP et vous indique auprès de quelles caisses de pension ou institutions de libre passage des avoirs sont annoncés à votre nom (art. 24d, al. 4, LFLP). Vous faites ensuite valoir votre droit auprès de cette institution ; la Centrale elle-même ne gère pas d’argent. Le lien figure plus bas, dans les sources.',
      },
      {
        frage: 'J’exerce une activité indépendante. Ai-je une caisse de pension ?',
        antwort:
          'Non, pas obligatoirement. Vous pouvez toutefois vous assurer à titre facultatif : auprès de l’institution de prévoyance de votre profession ou de celle de votre personnel, et si ce n’est pas possible, auprès de l’institution supplétive (art. 4, al. 1, et 44 LPP). Si vous n’avez pas de caisse de pension, une limite propre s’applique au pilier 3a : une part de votre revenu d’activité lucrative, jusqu’à un montant maximal plus élevé. Avec un petit revenu, cela peut être moins que pour les personnes salariées ayant une caisse de pension (art. 7, al. 1, let. b, OPP 3).',
      },
      {
        frage: 'Qu’advient-il de la caisse de pension en cas de divorce ?',
        antwort:
          'Ce que les deux ont épargné dans la prévoyance professionnelle pendant le mariage jusqu’à l’introduction de la procédure de divorce est en principe partagé par moitié, y compris les avoirs sur des comptes de libre passage et les versements anticipés pour la propriété du logement (art. 122 et 123, al. 1, CC). Il existe des exceptions, et à certaines conditions les époux ou le tribunal peuvent s’en écarter (art. 123, al. 2, et 124b CC). Si une personne touche déjà une rente de vieillesse ou d’invalidité, d’autres règles s’appliquent (art. 124 et 124a CC). Le pilier 3a n’est pas partagé de cette manière ; il est pris en compte selon le régime matrimonial lors du partage des biens, et le tribunal peut transférer des avoirs (art. 4, al. 3, OPP 3).',
      },
      {
        frage: 'Je pars à l’étranger. Puis-je emporter l’argent ?',
        antwort:
          'Qui quitte définitivement la Suisse peut se faire verser la prestation de sortie en espèces ; pour les personnes mariées, le consentement écrit est nécessaire (art. 5, al. 1, let. a, et al. 2, LFLP). Si vous partez dans un État de l’UE ou de l’AELE et y restez soumis à l’assurance obligatoire, vous ne pouvez pas retirer en espèces la part minimale légale de votre avoir de vieillesse ; elle reste sur un compte de libre passage en Suisse. Pour le Liechtenstein, le domicile là-bas suffit déjà (art. 25f LFLP). Vous pouvez retirer le pilier 3a en cas de départ définitif, pour les personnes mariées avec consentement écrit (art. 3, al. 2, let. d, et al. 6, OPP 3).',
      },
      {
        frage: 'Qu’advient-il de l’argent à mon décès ?',
        antwort:
          'La caisse de pension verse des prestations aux survivants, par exemple à l’épouse ou l’époux et aux enfants (art. 18 à 22 LPP). Les partenaires non mariés ne reçoivent quelque chose que si le règlement le prévoit (art. 20a LPP). Pour le pilier 3a, la loi fixe qui reçoit l’argent et dans quel ordre. Vous pouvez l’adapter dans certaines limites (art. 2 OPP 3).',
      },
    ],
    quellen: ['bsvBvg', 'bsvSaeule3a', 'zentralstelle2Saeule', 'auffangeinrichtung'],
  },

  // ─── Malade ou accidenté (06.12.2026) ─────────────────────────────────────
  // LAA = UVG · OLAA = UVV · LAMal = KVG · OAMal = KVV · LAI = IVG · LPGA = ATSG ·
  // CO = OR · LPP = BVG · LAM = MVG · LCA = VVG · indemnité journalière = Taggeld.
  {
    pfad: 'krank-oder-verunfallt',
    titel: 'Malade ou accidenté : qui paie quoi',
    beschreibung:
      'Quand l’assurance-accidents paie et quand c’est la caisse-maladie, ce qu’il advient du salaire et ce que fait l’AI quand cela dure plus longtemps.',
    brotkrume: 'Malade ou accidenté',
    vorspann:
      'Savoir si quelque chose est un accident ou une maladie ressemble à une simple formalité. En Suisse, cela décide quelle assurance paie, si vous prenez une part des frais à votre charge et ce qu’il advient de votre salaire. L’assurance-accidents est réglée dans la loi sur l’assurance-accidents (LAA), la caisse-maladie dans la loi sur l’assurance-maladie (LAMal), l’assurance-invalidité dans la LAI. Les notions communes figurent dans la loi sur la partie générale du droit des assurances sociales (LPGA). Ces lois fédérales s’appliquent de la même manière dans toute la Suisse.',
    abschnitte: [
      {
        titel: 'Accident ou maladie : la différence compte',
        absaetze: [
          'En cas d’accident, c’est en règle générale l’assurance-accidents qui paie, en cas de maladie la caisse-maladie. Il vaut donc la peine de savoir ce qui compte comme accident.',
          'Est réputée <strong>accident</strong> toute atteinte dommageable, soudaine et involontaire, portée au corps humain par une cause extérieure extraordinaire, qui compromet la santé ou entraîne la mort (art. 4 LPGA). Savoir si quelque chose était « extraordinaire » est souvent justement la question disputée.',
          'Est réputée <strong>maladie</strong> toute atteinte à la santé physique, mentale ou psychique qui n’est pas due à un accident et qui exige un examen ou un traitement médical ou provoque une incapacité de travail (art. 3, al. 1, LPGA). Une exception est la <strong>maladie professionnelle</strong> : qui tombe malade à cause de son travail, par exemple à cause de substances avec lesquelles il ou elle travaille, est souvent protégé par l’assurance-accidents comme en cas d’accident. La preuve est stricte : si les substances ou les travaux figurent sur la liste du Conseil fédéral, la maladie doit être due de manière prépondérante à ceux-ci ; pour d’autres maladies, elle doit être due de manière nettement prépondérante au travail (art. 9, al. 1 à 3, LAA).',
          'Entre les deux, il existe une liste qui en surprend beaucoup : les fractures, les déboîtements d’articulations, les déchirures du ménisque, les déchirures musculaires, les élongations musculaires, les déchirures de tendons, les lésions de ligaments et les lésions du tympan sont prises en charge par l’assurance-accidents même sans accident au sens strict, pour autant qu’elles ne soient pas dues de manière prépondérante à l’usure ou à une maladie (art. 6, al. 2, LAA).',
          'La caisse-maladie paie en cas de maladie, de maternité et d’accident, dans la mesure où aucune assurance-accidents ne le prend en charge (art. 1a, al. 2, LAMal).',
        ],
      },
      {
        titel: 'En cas d’accident : qui est assuré',
        absaetze: [
          'Qui est salarié est assuré contre les accidents par son emploi. Qui ne l’est pas, ou seulement peu, l’est par la caisse-maladie.',
          'Les salariés sont obligatoirement assurés contre les accidents (art. 1a, al. 1, let. a, LAA). Si vous travaillez au moins 8 heures par semaine chez la même employeuse ou le même employeur, cela vaut aussi pendant les loisirs (art. 13, al. 1, OLAA). En dessous, les accidents pendant les loisirs ne sont pas assurés par l’emploi, mais le trajet pour vous rendre au travail compte alors comme accident professionnel (art. 7, al. 2, et 8, al. 2, LAA ; art. 13, al. 2, OLAA).',
          'Qui touche l’indemnité de chômage ou en remplit les conditions est assuré contre les accidents, en règle générale auprès de la Suva (art. 1a, al. 1, let. b, et 66, al. 3bis, LAA). Qui accomplit un service militaire, de protection civile ou civil est assuré par l’assurance militaire, en cas de maladie et d’accident (art. 1a, al. 1, let. a et n, LAM) ; l’assurance-accidents par l’emploi est suspendue pendant ce temps (art. 3, al. 4, LAA).',
          'Qui n’a pas d’emploi salarié, par exemple pendant l’enfance, à l’école, pendant des études sans emploi, en tant qu’indépendante ou indépendant ou à la retraite, est assuré contre les accidents par la caisse-maladie (art. 1a, al. 2, let. b, LAMal). Vous prenez alors à votre charge, comme en cas de maladie, une partie des coûts (art. 64, al. 1 et 2, LAMal) ; pour les enfants, cette part est plus petite (art. 64, al. 4, LAMal). Les indépendants peuvent s’assurer à titre facultatif selon la LAA (art. 4, al. 1, LAA).',
          'Si un accident doit être traité par un médecin ou entraîne une incapacité de travail, annoncez-le immédiatement à votre employeuse ou employeur ou directement à l’assureur ; l’employeur le transmet (art. 45, al. 1 et 2, LAA). Les personnes au chômage l’annoncent à la caisse de chômage ou à l’assureur (art. 45, al. 2bis, LAA). Pour un accident reconnu selon la LAA, il n’y a ni franchise ni quote-part comme auprès de la caisse-maladie : vous avez droit au traitement approprié des suites de l’accident, à l’hôpital en division commune (art. 10, al. 1, LAA). Une chambre individuelle n’est donc pas couverte par l’assurance-accidents obligatoire ; une assurance complémentaire peut la couvrir.',
          'Si une blessure revient plus tard ou laisse des séquelles tardives, l’assurance-accidents paie dans ce cas aussi, pour autant que le lien avec l’accident soit établi ; pour les personnes qui touchent déjà une rente d’invalidité, des règles plus strictes s’appliquent (art. 11 OLAA). Notre conseil : conservez la déclaration d’accident et les rapports médicaux même après la guérison.',
        ],
      },
      {
        titel: 'En cas de maladie : ce que paie la caisse-maladie',
        absaetze: [
          'L’assurance de base paie ce qui est efficace, approprié et économique, et les prestations sont les mêmes dans toutes les caisses. Vous en prenez une partie à votre charge ; le fonctionnement de la franchise et de la quote-part est expliqué sur la page consacrée à la caisse-maladie.',
          'L’assurance de base prend en charge les prestations qui servent à diagnostiquer ou à traiter une maladie et ses suites (art. 25, al. 1, LAMal), si elles sont efficaces, appropriées et économiques (art. 32, al. 1, LAMal). Elle ne peut pas prendre en charge d’autres prestations (art. 34, al. 1, LAMal). Lesquelles exactement, l’ordonnance fédérale sur les prestations de l’assurance des soins le précise.',
          'L’assurance de base ne paie les soins dentaires que dans des cas restreints, par exemple en cas de maladie grave et non évitable du système de la mastication, en raison d’une maladie systémique grave ou après un accident pour lequel aucune assurance-accidents ne paie (art. 31 LAMal).',
          'Ce qui va au-delà, par exemple une chambre individuelle à l’hôpital, n’est couvert tout au plus que par une assurance complémentaire facultative. Là, vous devez répondre honnêtement et de manière complète aux questions sur votre santé avant la conclusion du contrat, et l’assurance décide sur cette base si et à quelles conditions elle vous accepte (art. 4, al. 1 et 2, LCA).',
          'Sauf autre convention, vous devez vous-même la facture du médecin et vous vous faites rembourser par la caisse. Si la caisse et le cabinet ont convenu que la caisse paie directement, vous recevez spontanément une copie de la facture, que vous pouvez vérifier (art. 42, al. 1 à 3, LAMal). En cas de séjour à l’hôpital, la caisse paie toujours directement sa part (art. 42, al. 2, LAMal). C’est pourquoi les factures se présentent différemment.',
        ],
      },
      {
        titel: 'Quand vous ne pouvez pas travailler : le salaire',
        absaetze: [
          'Pendant un certain temps, l’employeuse ou l’employeur continue de verser le salaire, ensuite une indemnité journalière, s’il y en a une.',
          '<strong>En cas de maladie :</strong> si les rapports de travail ont duré plus de trois mois ou ont été conclus pour plus de trois mois, l’employeur continue de verser le salaire pour un temps limité : trois semaines pendant la première année de service, ensuite pour une période plus longue fixée équitablement (art. 324a, al. 1 et 2, CO). Combien de temps, la loi ne le dit pas ; cela dépend de la pratique des tribunaux, du contrat de travail ou d’une convention collective de travail. Par accord écrit ou par convention collective de travail, une assurance d’indemnités journalières en cas de maladie peut s’appliquer à la place, si elle est au moins équivalente (art. 324a, al. 4, CO). La loi ne prescrit pas une telle assurance (art. 1a, al. 1, et 67, al. 1, LAMal). Votre contrat de travail ou la convention collective de travail indique si vous en avez une.',
          '<strong>En cas d’accident :</strong> l’assurance-accidents verse une indemnité journalière à partir du troisième jour qui suit celui de l’accident (art. 16, al. 2, LAA) : en cas d’incapacité de travail totale, un pourcentage du gain assuré fixé par la loi ; en cas d’incapacité partielle, un montant réduit en conséquence (art. 17, al. 1, LAA). Le salaire déterminant est le dernier salaire avant l’accident, jusqu’à un plafond légal (art. 15, al. 2 et 3, LAA). Les personnes au chômage reçoivent autant que de la caisse de chômage (art. 17, al. 2, LAA). Pour le délai d’attente jusqu’à l’indemnité journalière, l’employeur verse au moins quatre cinquièmes du salaire (art. 324b, al. 3, CO). Si l’indemnité journalière est inférieure à quatre cinquièmes du salaire, par exemple en raison du plafond, il verse la différence pour le même temps limité qu’en cas de maladie (art. 324b, al. 1 et 2, CO).',
          'Si votre enfant, votre partenaire ou un autre membre de la famille est malade, vous pouvez vous absenter du travail pour la prise en charge nécessaire, avec plein salaire : jusqu’à trois jours par cas et au maximum dix jours par an (art. 329h CO).',
          'Si vous ne pouvez pas travailler, totalement ou partiellement, pour cause de maladie ou d’accident sans faute de votre part, l’employeur ne peut pas résilier le contrat pendant un certain temps après la période d’essai : 30 jours pendant la première année de service, 90 jours de la deuxième à la cinquième année, 180 jours à partir de la sixième. Une résiliation donnée pendant cette période n’est pas valable ; si elle a été donnée avant, le délai de congé est suspendu et continue de courir ensuite (art. 336c, al. 1, let. b, et 2, CO). Dans ce cas, faites-vous conseiller.',
          'Est en incapacité de travail qui ne peut plus accomplir, totalement ou partiellement, un travail raisonnablement exigible dans sa profession actuelle. Si cela dure longtemps, ce qui serait exigible dans une autre profession compte aussi (art. 6 LPGA). Le contrat de travail, le règlement du personnel ou la convention collective de travail règlent à partir de quand vous avez besoin d’un certificat médical.',
        ],
      },
      {
        titel: 'Quand cela dure plus longtemps : l’AI',
        absaetze: [
          'Déposez tôt une demande auprès de l’AI. Elle essaie d’abord de vous maintenir dans la vie active et n’examine une rente qu’ensuite.',
          'Qui est en incapacité de travail ou risque de l’être durablement peut s’annoncer à l’AI ou y être annoncé (art. 3abis, al. 2, LAI), aussi par des proches faisant ménage commun, l’employeur, votre médecin, l’assurance d’indemnités journalières en cas de maladie ou l’assurance-accidents (art. 3b, al. 2, LAI). Qui vous annonce doit vous en informer au préalable (art. 3b, al. 3, LAI). <strong>Cette annonce ne remplace pas la demande :</strong> les prestations de l’AI, y compris une rente, ne sont versées que si vous déposez une demande auprès de l’office AI au moyen du formulaire, et une rente prend naissance au plus tôt six mois après cette demande (art. 29, al. 1, LPGA ; art. 29, al. 1, LAI). Si l’office AI vous invite à déposer une demande et que vous ne le faites pas immédiatement, les prestations peuvent en outre être réduites ou refusées (art. 3c, al. 6, et 7b, al. 2, let. a, LAI).',
          'Viennent d’abord des mesures destinées à rétablir, maintenir ou améliorer votre capacité de gain (art. 8, al. 1, LAI). Une rente n’est versée que si cela ne suffit pas, si vous avez présenté pendant une année, sans interruption notable, une incapacité de travail moyenne dans une mesure minimale fixée par la loi et si, au terme de cette année, vous êtes invalide dans une mesure minimale fixée par la loi (art. 28, al. 1, LAI), et au plus tôt six mois après le dépôt de la demande, et non après l’annonce (art. 29, al. 1, LAI).',
          'Le montant suit le taux d’invalidité : à partir d’un certain taux, la rente est entière ; en dessous, elle est versée en fraction (art. 28, al. 1, let. c, et 28b, al. 2 à 4, LAI).',
          'Avant de décider, l’AI envoie un préavis. Si vous n’êtes pas d’accord, faites valoir vos objections dans les 30 jours (art. 57a, al. 3, LAI). Il n’y a pas d’opposition contre la décision : vous déposez directement un recours dans les 30 jours auprès du tribunal cantonal des assurances (art. 69, al. 1, let. a, LAI ; art. 60, al. 1, LPGA). La procédure devant le tribunal est soumise à un émolument ; les personnes qui ont peu de moyens peuvent demander une représentation gratuite (art. 69, al. 1bis, LAI ; art. 61 LPGA).',
          'D’autres prestations peuvent s’y ajouter. Après un accident, l’assurance-accidents peut verser sa propre rente d’invalidité, à partir d’un certain taux d’invalidité, si l’accident est survenu avant l’âge de référence (art. 18, al. 1, LAA). Si vous étiez assuré dans une caisse de pension, celle-ci verse des prestations d’invalidité si vous êtes invalide au sens de l’AI dans une mesure minimale fixée par la loi et que vous y étiez assuré lors de la survenance de l’incapacité de travail (art. 23, let. a, LPP). Si le revenu ne suffit pas, les prestations complémentaires à l’AI, la réduction des primes et l’aide sociale entrent en ligne de compte. Ce sont des droits, pas des faveurs.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Je me suis tordu le genou en faisant du jogging, sans tomber. L’assurance-accidents paie-t-elle ?',
        antwort:
          'Peut-être que oui. Les déchirures du ménisque, de ligaments et de tendons figurent sur la liste de l’art. 6, al. 2, LAA, que l’assurance-accidents prend en charge même sans chute, pour autant que la lésion ne soit pas due de manière prépondérante à l’usure ou à une maladie. Annoncez-la comme un accident ; c’est l’assurance qui décidera.',
      },
      {
        frage: 'La caisse-maladie et l’assurance-accidents se renvoient la facture. Qui paie en attendant ?',
        antwort:
          'S’il est contesté que ce soit l’assurance-maladie, l’assurance-accidents, l’assurance militaire ou l’assurance-invalidité qui doive payer, vous pouvez demander que la caisse-maladie prenne provisoirement en charge le traitement, ainsi qu’une indemnité journalière si vous avez auprès de la caisse une assurance d’indemnités journalières selon la LAMal (art. 70, al. 1 et 2, let. a, LPGA). Pour cela, annoncez-vous auprès de toutes les assurances qui entrent en ligne de compte (art. 70, al. 3, LPGA).',
      },
      {
        frage: 'Je travaille moins de 8 heures par semaine. Suis-je assuré pendant mes loisirs ?',
        antwort:
          'Pas par votre emploi (art. 13, al. 1, OLAA), mais par la caisse-maladie (art. 1a, al. 2, let. b, LAMal). Seule une personne qui prouve être entièrement assurée selon la LAA peut faire suspendre la couverture accidents auprès de la caisse (art. 8, al. 1, LAMal). Laissez-la donc incluse.',
      },
      {
        frage: 'Qu’advient-il de l’assurance-accidents si je perds mon emploi ?',
        antwort:
          'Elle ne prend pas fin le dernier jour de travail, mais à la fin du 31e jour qui suit celui où cesse le droit à au moins la moitié du salaire (art. 3, al. 2, LAA). Par une convention particulière, elle peut être prolongée de six mois au plus (art. 3, al. 3, LAA). Si vous touchez ensuite l’indemnité de chômage, vous êtes assuré auprès de la Suva. Sinon, la caisse-maladie couvre de nouveau automatiquement les accidents (art. 8, al. 2, LAMal). Vous devez tout de même le lui annoncer ; si vous ne le faites pas, elle peut vous réclamer après coup la part de prime avec des intérêts moratoires (art. 10, al. 1 et 2, LAMal).',
      },
      {
        frage: 'Que paie l’assurance de base si je tombe malade à l’étranger ?',
        antwort:
          'Si un traitement devient nécessaire lors d’un séjour temporaire à l’étranger et que le retour n’est pas approprié, l’assurance de base le prend en charge, mais au plus jusqu’au double de ce qu’elle paierait en Suisse (art. 34, al. 2, LAMal ; art. 36, al. 2 et 4, OAMal). Pour les États de l’UE et de l’AELE, des règles particulières entre les États s’appliquent en plus (art. 36, al. 5, OAMal). La franchise et la quote-part s’appliquent aussi à l’étranger. Dans les pays où les frais médicaux sont élevés, cela peut ne pas suffire ; une assurance voyage peut couvrir le reste. Se rendre à l’étranger pour s’y faire soigner n’est pas une urgence.',
      },
      {
        frage: 'Quelqu’un d’autre a causé l’accident. Dois-je me disputer moi-même avec la partie adverse ?',
        antwort:
          'Pas pour ce que votre assurance paie. Elle paie malgré tout et récupère ensuite elle-même l’argent auprès de la personne responsable ou de son assurance ; jusqu’à concurrence de ses prestations, vos droits lui sont transférés (art. 72, al. 1, LPGA). Ce qui va au-delà, par exemple votre propre participation aux coûts, un dommage matériel ou une indemnité pour tort moral, vous devez le faire valoir vous-même ; faites-vous conseiller.',
      },
      {
        frage: 'Je me suis fait mal par imprudence pendant mes loisirs. L’assurance-accidents paie-t-elle quand même ?',
        antwort:
          'Elle paie le traitement. Si vous avez causé un accident non professionnel par une négligence grave, elle réduit les indemnités journalières des deux premières années ; les personnes qui ont des proches à charge perdent au plus la moitié (art. 37, al. 2, LAA). En cas d’entreprise téméraire, c’est-à-dire si vous vous exposez à un danger particulièrement grand sans prendre de précautions raisonnables, elle réduit de moitié les prestations en espèces comme l’indemnité journalière et la rente, et les refuse dans les cas particulièrement graves (art. 39 LAA ; art. 50 OLAA). Le sauvetage de personnes en est excepté. En cas de doute, demandez à l’assurance.',
      },
      {
        frage: 'Qui m’aide dans la procédure AI ?',
        antwort:
          'L’office AI de votre canton de domicile vous renseigne. Des services de conseil pour les personnes en situation de handicap, par exemple Pro Infirmis, conseillent également ; renseignez-vous auprès d’eux sur les coûts et demandez s’ils aident à rédiger des objections.',
      },
    ],
    quellen: ['ahvMerkblattUvg', 'ahvMerkblattIvRente', 'bsvIV'],
  },

  // ─── Dettes, rappel et poursuite (06.12.2026) ─────────────────────────────
  // SchKG = LP · OR = CO · KVG = LAMal · DBG = LIFD · StGB = CP · ZPO = CPC ·
  // Zahlungsbefehl = commandement de payer · Rechtsvorschlag = opposition ·
  // Verlustschein = acte de défaut de biens · Rechtsöffnung = mainlevée ·
  // Betreibungsferien = féries · Mahngebühr = frais de rappel (wie src/i18n/fr.js).
  {
    pfad: 'schulden',
    titel: 'Dettes, rappel, poursuite : ce que signifient les étapes',
    beschreibung:
      'Ce que signifie un rappel, ce qu’est un commandement de payer, quel délai compte, ce qui vous reste en cas de saisie et où trouver de l’aide. Un cadrage calme, sans montants.',
    brotkrume: 'Dettes et poursuite',
    vorspann:
      'En Suisse, une facture impayée ne se retrouve pas du jour au lendemain devant un tribunal. Il y a des étapes : le plus souvent d’abord la facture et un rappel, et seulement ensuite, peut-être, une poursuite auprès de l’office des poursuites. À chaque étape, il existe des voies, et la plupart restent ouvertes si l’on réagit. Cela est réglé dans le code des obligations (CO) et dans la loi fédérale sur la poursuite pour dettes et la faillite (LP) ; tous deux s’appliquent dans toute la Suisse.',
    quellenHinweis:
      'Maloja Plana n’a aucun lien avec ces organismes. Le lien ne signifie ni collaboration ni approbation. Tous ne sont pas des autorités : K-Tipp et SRF sont des médias, Dettes Conseils Suisse est une association de services spécialisés. Leurs appréciations ne sont pas des renseignements officiels.',
    abschnitte: [
      {
        titel: 'Le rappel : une relance, pas encore une poursuite',
        absaetze: [
          'Un rappel est une relance et met en demeure, mais ce n’est pas encore une poursuite. Une poursuite ne commence qu’avec le commandement de payer de l’office des poursuites (art. 38, al. 2, LP).',
          'Si une facture est exigible, le rappel vous met en demeure ; si un jour de paiement précis avait été convenu, vous êtes en demeure dès l’expiration de ce jour (art. 102 CO). Dès ce moment, la partie créancière peut exiger un intérêt moratoire (art. 104 CO). Le délai de paiement figurant sur le rappel est fixé par la partie créancière, non par la loi. Qui se manifeste dans ce délai garde ouvertes la plupart des voies.',
          'Vérifiez le montant, le numéro de facture et la prestation. Si vous avez déjà payé, envoyez le justificatif ; si quelque chose est faux, contestez la créance par écrit. Un rappel n’est d’ailleurs pas obligatoire avant une poursuite : la réquisition de poursuite ne requiert que les indications prévues par la loi (art. 67 LP). La caisse-maladie doit toutefois d’abord envoyer un rappel (art. 64a, al. 1 et 2, LAMal).',
        ],
      },
      {
        titel: 'Ce qui peut s’ajouter, et ce qui ne le peut pas',
        absaetze: [
          'L’intérêt moratoire est autorisé, mais pas d’intérêts moratoires sur les intérêts moratoires (art. 104 et 105, al. 3, CO). Le code des obligations ne prévoit pas de frais de rappel ; ils ne sont en règle générale dus que s’ils ont été convenus au préalable.',
          'Selon K-Tipp et SRF Kassensturz, les frais de rappel et d’encaissement ne sont en règle générale dus que s’ils ont été convenus au préalable. Un dommage supplémentaire devrait être prouvé par la partie créancière (art. 106 CO) ; en cas de litige, un tribunal tranche. Si une société de recouvrement se manifeste, il vaut la peine de demander la procuration ou la cession. Les frais de sa représentation devant l’office des poursuites ne peuvent pas être mis à votre charge (art. 27, al. 2, LP).',
          'Les créances privées se prescrivent le plus souvent par dix ans, les loyers ainsi que les factures d’artisans et de médecins par cinq ans (art. 127 et 128 CO). Vous devez invoquer vous-même la prescription (art. 142 CO). Un acompte, une reconnaissance ou une poursuite la fait recommencer à courir (art. 135 CO) ; après une reconnaissance de dette écrite, le nouveau délai est toujours de dix ans (art. 137, al. 2, CO). Les impôts et les arriérés envers la caisse-maladie suivent leurs propres règles.',
        ],
      },
      {
        titel: 'Loyer, caisse-maladie, impôts, amendes : ici, des règles fixes s’appliquent',
        absaetze: [
          'Pour le loyer, la caisse-maladie, les impôts et les amendes, la loi fixe ses propres délais et conséquences. Il vaut donc la peine d’examiner ces factures en premier.',
          'Loyer : si le loyer est en retard, la partie bailleresse peut fixer par écrit un délai de paiement et menacer de résilier le bail ; pour les habitations et les locaux commerciaux, ce délai est d’au moins trente jours (art. 257d CO). Caisse-maladie : après un rappel et une sommation avec délai supplémentaire, la caisse doit engager une poursuite. Tant que des arriérés sont ouverts, vous ne pouvez en règle générale pas changer de caisse (art. 64a LAMal).',
          'Impôts : pour l’impôt fédéral direct, l’autorité de perception peut, en cas de rigueur considérable, accorder un délai supplémentaire ou des paiements échelonnés. Une demande de remise n’est examinée que si elle est déposée avant la notification d’un commandement de payer (art. 166 et 167 LIFD). Pour les impôts cantonaux et communaux, le droit cantonal s’applique. Amendes : l’autorité peut ordonner des paiements échelonnés et, sur demande, accorder un délai supplémentaire ; sur demande, un travail d’intérêt général est aussi possible. Si une amende n’est pas payée par la faute de la personne condamnée, une peine privative de liberté de substitution la remplace (art. 35, 79a et 106 CP). Les amendes d’ordre suivent leurs propres règles.',
        ],
      },
      {
        titel: 'Le commandement de payer : dix jours pour faire opposition',
        absaetze: [
          'Un commandement de payer n’est encore ni un jugement ni une inscription au casier judiciaire. Sans opposition dans les dix jours, la partie créancière peut toutefois, au plus tôt vingt jours après la notification, requérir la continuation de la poursuite, le plus souvent la saisie (art. 74 et 88 LP). En cas de doute, adressez-vous dans les dix jours à un service de conseil en matière de dettes.',
          'Vous formez opposition auprès de l’office des poursuites, oralement ou par écrit, dans les dix jours à compter de la notification (art. 74, al. 1, LP). Elle n’a pas besoin d’être motivée (art. 75, al. 1). Elle peut aussi être formée immédiatement auprès de la personne qui remet le commandement de payer. Si vous ne contestez qu’une partie, indiquez le montant contesté (art. 74, al. 2). Les féries ne suspendent pas le délai ; si son échéance tombe pendant les féries, il est prolongé jusqu’au troisième jour qui suit leur fin, les samedis, dimanches et jours fériés n’étant pas comptés (art. 56 et 63). Pour les dettes de change, des règles propres et plus courtes s’appliquent. Agir plus tôt n’est jamais une erreur.',
          'Après une opposition, la partie créancière doit, pour continuer, s’adresser à un tribunal ou, s’il s’agit d’autorités ou de la caisse-maladie, passer par une décision (art. 79 à 82). Si la créance s’avère finalement fondée, vous supportez les frais de poursuite et, en plus, le cas échéant, les frais de procès (art. 68, art. 106 CPC).',
        ],
      },
      {
        titel: 'Au registre : qui voit la poursuite, et pendant combien de temps',
        absaetze: [
          'Une poursuite figure au registre des poursuites, pas au casier judiciaire. Seule peut le consulter une personne qui rend vraisemblable un intérêt, par exemple avant la conclusion d’un bail (art. 8a, al. 1 et 2, LP).',
          'Les tiers voient une poursuite jusqu’à cinq ans après la clôture de la procédure (art. 8a, al. 4). Elle ne leur est pas communiquée si elle est nulle ou a été annulée, si vous avez obtenu gain de cause dans une action en restitution ou si la partie créancière l’a retirée (art. 8a, al. 3, let. a à c). Qui paie peut demander le retrait ; c’est la partie créancière qui décide si elle retire la poursuite.',
          'Si vous avez formé opposition, vous pouvez demander au plus tôt trois mois après la notification que les tiers ne voient plus la poursuite. L’office impartit alors à la partie créancière un délai de vingt jours pour prouver qu’elle a engagé une procédure d’annulation de l’opposition ; si elle apporte cette preuve, la poursuite reste visible, et elle redevient visible si la preuve est apportée plus tard ou si la poursuite continue (art. 8a, al. 3, let. d). Le Parlement a adopté un renseignement sur les poursuites à l’échelle de la Suisse ; il n’est pas encore en vigueur.',
        ],
      },
      {
        titel: 'Saisie et minimum vital : ce qui vous reste',
        absaetze: [
          'En cas de saisie de salaire, il vous reste ce dont vous et votre famille avez absolument besoin : le minimum vital au sens du droit des poursuites (art. 93, al. 1, LP). L’épargne peut en revanche être saisie.',
          'Sont notamment insaisissables les objets d’usage personnel indispensables, les prestations d’assistance de l’aide sociale, les rentes de l’AVS et de l’AI ainsi que les prestations complémentaires (art. 92 LP). Le minimum vital est fixé par l’office des poursuites ; ce n’est pas le même chiffre que le forfait pour l’entretien de l’aide sociale.',
          'Le salaire est saisi pendant un an au plus (art. 93, al. 2). Sur votre demande, l’office fait en outre verser, pendant la saisie, le montant des primes courantes et des participations aux coûts de l’assurance de base prélevé sur le salaire et paie directement la caisse-maladie, dans la mesure où ces montants font partie du minimum vital (art. 93, al. 4).',
        ],
      },
      {
        titel: 'L’acte de défaut de biens, et la suite',
        absaetze: [
          'Si les biens saisis ne suffisent pas, la partie créancière reçoit un acte de défaut de biens. La créance qui en découle se prescrit par vingt ans à compter de sa délivrance, et elle ne porte pas intérêt (art. 149, al. 4, et 149a, al. 1, LP). Une faillite personnelle n’efface pas non plus les dettes (art. 265, al. 2). Avant toute étape, faites-vous conseiller par un service de conseil en matière de dettes.',
          'Si rien n’était saisissable, le procès-verbal de saisie vaut lui-même acte de défaut de biens ; si les biens ne suffisaient simplement pas, il vaut acte de défaut de biens provisoire (art. 115). Si la créance est payée à l’office des poursuites qui a délivré l’acte de défaut de biens, l’inscription est radiée (art. 149a, al. 2 et 3).',
          'Outre le conseil, il existe deux voies passant par le tribunal : le règlement amiable des dettes devant le juge du concordat (art. 333) et la déclaration d’insolvabilité, la faillite personnelle. Le tribunal ne la prononce que s’il n’existe aucune perspective de règlement amiable des dettes, et il peut exiger une avance de frais (art. 191, 194, al. 1, et 169). Une faillite personnelle n’efface pas les dettes : sur la base des actes de défaut de biens, une nouvelle poursuite est possible dès qu’il y a de nouveaux biens (art. 265, al. 2). Le Parlement a adopté une procédure d’assainissement pour les particuliers ; elle n’est pas encore en vigueur. Avant chacune de ces étapes, faites-vous conseiller par un service de conseil en matière de dettes.',
        ],
      },
      {
        titel: 'Quand quelqu’un vous doit de l’argent',
        absaetze: [
          'Si quelqu’un vous doit de l’argent, un rappel met cette personne en demeure, pour autant que la créance soit exigible (art. 102, al. 1, CO). Commencez aimablement, fixez un délai clair et envoyez le rappel de manière à pouvoir prouver l’envoi.',
          'Vous requérez une poursuite par une réquisition de poursuite auprès de l’office des poursuites du domicile de la personne débitrice, par écrit ou oralement (art. 46, al. 1, et 67 LP). Vous avancez les frais ; si la créance est fondée, ils sont finalement à la charge de la personne débitrice (art. 68, al. 1). Vous trouvez l’office compétent par le guichet des poursuites de l’Office fédéral de la justice.',
          'Si l’autre partie fait opposition, la continuation de la poursuite nécessite une mainlevée devant le tribunal ou une action en justice (art. 79 à 82). Une poursuite pèse aussi sur l’autre personne ; un entretien préalable vaut souvent la peine.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Une poursuite figure-t-elle au casier judiciaire ?',
        antwort:
          'Non. Elle figure au registre des poursuites. Les tiers ne la voient que s’ils rendent vraisemblable un intérêt, et au plus jusqu’à cinq ans après la clôture de la procédure ; les tribunaux et les autorités administratives peuvent encore demander des extraits par la suite (art. 8a LP).',
      },
      {
        frage: 'Dois-je payer des frais de rappel ?',
        antwort:
          'Le code des obligations ne prévoit pas de frais de rappel. Selon K-Tipp et SRF Kassensturz, les frais ne sont en règle générale dus que s’ils ont été convenus au préalable. Un dommage supplémentaire devrait être prouvé par la partie créancière (art. 106 CO). En cas de litige, un tribunal tranche.',
      },
      {
        frage: 'J’ai manqué les dix jours. Tout est-il perdu ?',
        antwort:
          'Pas forcément, mais le temps compte désormais : la partie créancière peut requérir la continuation de la poursuite. Une restitution du délai n’est possible qu’en cas d’empêchement non fautif, sur requête motivée adressée à l’autorité de surveillance ou au tribunal, dans un délai égal au délai échu à compter de la fin de l’empêchement (art. 33, al. 4, LP). D’autres voies restent ouvertes : l’annulation ou la suspension par le tribunal, si vous prouvez par titre que la dette, intérêts et frais compris, a été payée ou qu’un sursis a été accordé (art. 85), l’action en constatation (art. 85a) et la répétition de l’indu dans un délai d’un an (art. 86). Adressez-vous rapidement à un service de conseil en matière de dettes.',
      },
      {
        frage: 'Mon salaire peut-il être saisi en entier ?',
        antwort:
          'Non. Seul ce qui dépasse le minimum vital fixé par l’office des poursuites est saisi, et chaque saisie de salaire dure un an au plus (art. 93, al. 1 et 2, LP). Une nouvelle poursuite peut entraîner une nouvelle saisie.',
      },
      {
        frage: 'Quelqu’un peut-il me poursuivre alors que je ne dois rien ?',
        antwort:
          'Toute personne peut requérir une poursuite. Elle doit indiquer à l’office des poursuites le titre de la créance ou la cause de l’obligation (art. 67, al. 1, ch. 4, LP). Ce n’est que si vous formez opposition qu’un tribunal ou, s’il s’agit d’autorités ou de la caisse-maladie, une décision tranche si la créance existe (art. 79 à 84). C’est pourquoi l’opposition dans les dix jours est importante. Ensuite, vous pouvez, selon les circonstances, demander que les tiers ne voient plus la poursuite (art. 8a, al. 3, let. d). Contre les mesures de l’office des poursuites, une plainte à l’autorité de surveillance est possible dans les dix jours (art. 17, al. 2). L’autorité de surveillance constate la nullité d’une poursuite même sans plainte (art. 22, al. 1).',
      },
      {
        frage: 'Où trouver un service de conseil en matière de dettes, et combien cela coûte-t-il ?',
        antwort:
          'Dettes Conseils Suisse, l’association des services spécialisés, indique les services de votre région. Le coût d’un conseil vous est indiqué par le service lui-même. Le Parlement a décidé qu’à l’avenir, les cantons veilleront à ce que les personnes insolvables puissent se faire conseiller gratuitement lorsqu’il s’agit d’une procédure d’assainissement ou de règlement des dettes ; cette règle du nouvel art. 25 LP n’est pas encore en vigueur.',
      },
    ],
    quellen: ['fedlexSchkg', 'fedlexOr', 'betreibungsschalter', 'schuldenFachstellen', 'ktippMahngebuehren', 'srfInkasso'],
  },

  // ─── Enfants et argent (07.12.2026) ───────────────────────────────────────
  // APG = EO · LAPG = EOG · RAPG = EOV · LAFam = FamZG · CC = ZGB · CO = OR ·
  // LAMal = KVG · LIFD = DBG · LPGA = ATSG · OAdo = AdoV · LPMA = FMedG.
  // Ohne die Frankenbeträge des deutschen Originals (Ausnahme gilt nur für Deutsch).
  {
    pfad: 'familie',
    titel: 'Enfants et argent : ce qui revient aux familles',
    beschreibung:
      'Quelles allocations et indemnités existent autour d’un enfant, qui les demande et ce qui s’applique si l’entretien n’est pas versé.',
    brotkrume: 'Enfants et argent',
    vorspann:
      'Un enfant ouvre des droits qui ne viennent pas d’eux-mêmes. Certaines choses sont réglées par la Confédération de la même manière pour tous, par exemple l’allocation pour perte de gain après la naissance. D’autres sont fixées par les cantons, par exemple le montant des allocations familiales et la question de savoir s’ils avancent les contributions d’entretien. Cette page met en ordre ce qui existe et qui doit faire la démarche.',
    abschnitte: [
      {
        titel: 'Après la naissance : congé et allocation pour perte de gain',
        absaetze: [
          'Après la naissance, les mères ont droit à 14 semaines de congé de maternité (art. 329f CO) et reçoivent pendant 98 jours une indemnité journalière des allocations pour perte de gain (APG). Elle s’élève à 80 pour cent du revenu moyen avant la naissance, jusqu’à un montant maximal (art. 16c, 16e et 16f LAPG). Il faut que la mère ait été obligatoirement assurée à l’AVS durant les neuf mois précédant la naissance, qu’elle ait exercé une activité lucrative pendant au moins cinq mois de cette période et qu’elle soit, à la naissance, salariée ou indépendante ou travaille contre salaire en espèces dans l’entreprise de son conjoint (art. 16b LAPG). Une mère qui est au chômage à la naissance peut aussi y avoir droit (art. 29 RAPG).',
          'L’autre parent a droit à deux semaines de congé et à 14 indemnités journalières au plus, à prendre dans les six mois qui suivent la naissance (art. 329g CO, art. 16i, 16j et 16k LAPG). Cela vaut pour le père, même s’il ne reconnaît l’enfant que dans les six mois qui suivent la naissance, et pour l’épouse de la mère si elle est parent légal à la naissance ; elle l’est si l’enfant a été conçu par un don de sperme selon la loi sur la procréation médicalement assistée (LPMA ; art. 255a CC).',
          'Pendant la grossesse et durant les 16 semaines qui suivent la naissance, l’employeur ne peut pas résilier le contrat, mais seulement après la fin du temps d’essai (art. 336c CO). Vous déposez la demande d’allocation pour perte de gain auprès de la caisse de compensation, en règle générale par l’intermédiaire de l’employeur.',
        ],
      },
      {
        titel: 'Allocations familiales : par enfant, via l’employeur',
        absaetze: [
          'Pour chaque enfant, il existe une allocation pour enfant, du mois de la naissance jusqu’à la fin du mois au cours duquel l’enfant atteint 16 ans. Ensuite vient l’allocation de formation, tant qu’il est en formation, mais au plus tard jusqu’à la fin du mois au cours duquel il atteint 25 ans (art. 3 LAFam). La Confédération fixe un montant minimal pour l’allocation pour enfant et pour l’allocation de formation ; les cantons peuvent verser davantage et prévoir en plus des allocations de naissance et d’adoption (art. 3 et 5 LAFam). L’atlas des cantons montre ce que verse votre canton.',
          'Ont droit les personnes salariées et indépendantes ; pour les personnes salariées, c’est en règle générale l’employeur qui verse l’allocation avec le salaire (art. 13 et 15 LAFam). Qui gagne peu, par exemple avec un petit temps partiel, est alors considéré comme sans activité lucrative (art. 13, al. 3, et art. 19 LAFam). Les personnes sans activité lucrative ont aussi droit aux allocations si leur revenu imposable ne dépasse pas une limite et qu’elles ne touchent pas de prestations complémentaires (art. 19 LAFam).',
          'Pour un même enfant, il n’existe qu’une seule allocation du même genre. Si les deux parents y ont droit, la loi fixe qui la reçoit, en premier lieu la personne qui exerce une activité lucrative (art. 6 et 7 LAFam). Les allocations non perçues peuvent être réclamées jusqu’à cinq ans en arrière (art. 24 LPGA).',
        ],
      },
      {
        titel: 'Assurer l’enfant, déduire les frais de garde',
        absaetze: [
          'Affiliez l’enfant à une caisse-maladie dans les trois mois qui suivent la naissance ; la couverture vaut alors dès la naissance. En cas d’affiliation plus tardive, l’enfant n’est assuré qu’à partir de l’affiliation, et si le retard n’a pas de motif excusable, les parents doivent un supplément de prime (art. 3 et 5 LAMal).',
          'Pour les enfants, les cantons réduisent les primes de manière particulièrement forte lorsque les revenus sont bas ou moyens ; vous trouverez davantage d’informations sur la page consacrée à la réduction individuelle des primes.',
          'Pour les impôts, il existe une déduction pour chaque enfant (art. 35 LIFD). En outre, les frais peuvent être déduits lorsque des tiers gardent un enfant de moins de 14 ans, par exemple une crèche ou une famille de jour, et que cette garde est nécessaire en raison du travail, de la formation ou d’une incapacité de gain ; l’enfant doit vivre dans le même ménage (art. 33, al. 3, LIFD). Les cantons ont leurs propres déductions ; l’atlas des cantons montre le montant de la déduction pour frais de garde.',
        ],
      },
      {
        titel: 'Adopter un enfant',
        absaetze: [
          'Qui accueille en vue d’adoption un enfant de moins de quatre ans et exerce une activité lucrative a droit à deux semaines de congé d’adoption et à 14 indemnités journalières des APG au plus, à 80 pour cent du revenu, comme après une naissance. Les conditions d’assurance et d’activité lucrative sont les mêmes ; le congé se prend dans l’année qui suit l’accueil. Si un couple adopte conjointement, il n’existe qu’un seul droit ; les deux peuvent se le partager, mais pas le prendre en même temps (art. 329j CO, art. 16t, 16u, 16v et 16w LAPG). L’adoption de l’enfant de sa ou son partenaire ne donne droit à aucune allocation (art. 16t, al. 5, LAPG).',
          'Peuvent adopter conjointement les couples mariés qui font ménage commun depuis au moins trois ans et dont les deux membres ont au moins 28 ans ; peut adopter seule une personne âgée d’au moins 28 ans (art. 264a et 264b CC). Les couples non mariés ne peuvent adopter que l’enfant de leur partenaire (art. 264c CC).',
          'Avant d’accueillir un enfant en vue d’adoption, il faut une autorisation de l’autorité cantonale, et avant l’adoption, vous devez avoir pris soin de l’enfant pendant au moins un an (art. 4 OAdo, art. 264 CC). Le premier point de contact est l’autorité centrale en matière d’adoption de votre canton.',
        ],
      },
      {
        titel: 'L’entretien lorsque les parents vivent séparés',
        absaetze: [
          'Les deux parents contribuent selon leurs facultés à l’entretien de l’enfant, avec de l’argent, mais aussi par les soins et la prise en charge (art. 276 CC). Le montant que paie un parent dépend des besoins de l’enfant et de ce que les parents peuvent fournir (art. 285 CC). La contribution d’entretien appartient à l’enfant (art. 289 CC).',
          'Elle devient contraignante par une convention d’entretien approuvée par l’autorité de protection de l’enfant, ou par le tribunal, par exemple dans le cadre des mesures protectrices de l’union conjugale (art. 176 et 287 CC).',
          'Si la contribution d’entretien n’est pas versée, un service spécialisé du canton aide gratuitement, sur demande, à la recouvrer (art. 290 CC). Chaque canton règle lui-même s’il verse des avances et à quelle hauteur (art. 293 CC) ; l’atlas des cantons montre le montant maximal de l’avance. Pour les impôts, le parent qui reçoit les contributions d’entretien pour un enfant mineur placé sous son autorité parentale les déclare comme revenu, et celui qui les verse les déduit (art. 23, let. f, et art. 33, al. 1, let. c, LIFD).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Nous ne sommes pas mariés. Le père a-t-il quand même droit aux deux semaines ?',
        antwort:
          'Oui, s’il reconnaît l’enfant à la naissance ou dans les six mois qui suivent et remplit les autres conditions (art. 16i LAPG, art. 260 CC). Les six mois pour prendre le congé courent toutefois dès la naissance, et non dès la reconnaissance : qui reconnaît l’enfant tard a moins de temps (art. 16j LAPG).',
      },
      {
        frage: 'Qui reçoit l’allocation pour enfant lorsque les deux parents travaillent ?',
        antwort:
          'Une seule personne ; l’ordre est fixé dans la loi (art. 6 et 7 LAFam). Si les parents travaillent dans des cantons différents et que le canton de la deuxième personne prescrit un montant minimal plus élevé, celle-ci reçoit la différence (art. 7, al. 2, LAFam).',
      },
      {
        frage: 'L’allocation de maternité prend-elle fin si je reprends le travail plus tôt ?',
        antwort:
          'Oui. Si la mère reprend une activité lucrative avant la fin des 98 jours, le droit prend fin (art. 16d LAPG).',
      },
      {
        frage: 'Qu’en est-il si le nouveau-né doit rester longtemps à l’hôpital ?',
        antwort:
          'Si l’enfant reste à l’hôpital sans interruption pendant au moins deux semaines immédiatement après la naissance, l’allocation est prolongée de la durée du séjour hospitalier, de 56 jours au plus. La mère doit prouver qu’au moment de la naissance déjà, elle avait décidé de reprendre ensuite une activité lucrative (art. 16c, al. 3, LAPG).',
      },
      {
        frage: 'Recevons-nous des allocations familiales si aucun de nous ne travaille ?',
        antwort:
          'Dans certains cas, oui : si le revenu imposable ne dépasse pas une limite et que vous ne touchez pas de prestations complémentaires. La caisse de compensation compétente est celle du canton de domicile (art. 19 LAFam).',
      },
    ],
    quellen: ['merkblattMutterschaft', 'merkblattAndererElternteil', 'merkblattAdoption', 'merkblattFamilienzulagen'],
  },
  // ─── Bail à loyer ─────────────────────────────────────────────────────────
  // Terminologie aus `src/i18n/fr.js` (wohnungGekuendigt, mieteSteigt, schlichtungMiete):
  //   Schlichtungsbehörde → autorité de conciliation · Vermieterschaft → partie bailleresse
  //   Erstreckung → prolongation · Formular → formule · anfechtbar → annulable
  //   Entscheidvorschlag → proposition de décision · Klagebewilligung → autorisation de procéder
  //   Mietbeiträge → aides au loyer · Referenzzinssatz → taux (hypothécaire) de référence
  // Die Ausnahme nach OR Art. 253b / VMWG Art. 2 ist bewusst umschrieben, nicht zitiert.
  {
    pfad: 'mieten',
    titel: 'Bail à loyer : résiliation, hausse de loyer et aides au loyer',
    beschreibung:
      'Ce qui vaut en cas de résiliation ou de hausse de loyer, pourquoi le délai de 30 jours compte et où il existe une aide pour le loyer. Un cadrage sans montants.',
    brotkrume: 'Bail à loyer',
    vorspann:
      'Le droit du bail figure dans le code des obligations (art. 253 à 273c CO). C’est du droit fédéral, qui s’applique dans toute la Suisse ; les formules et certaines procédures sont fixées par le canton. Il protège les locataires contre les loyers abusifs et les résiliations abusives. Qui veut faire examiner une résiliation ou une hausse s’adresse à l’autorité de conciliation, et cela en règle générale dans les 30 jours. Les aides au loyer, en revanche, relèvent des cantons et des communes et n’existent qu’à certains endroits.',
    kurzhinweis:
      'Orientation, pas un conseil juridique ou financier — l’organe compétent fait foi. Cette page ne cite aucun montant. Les délais du droit du bail sont stricts : en cas de doute, interrogez l’autorité de conciliation avant l’expiration du délai.',
    vorbehalt:
      'Cette page est une <strong>aide à l’orientation fondée sur des informations publiques — pas un conseil juridique ou financier</strong> ; Maloja Plana n’examine aucun cas individuel. Elle ne cite volontairement aucun montant ni aucun taux de référence : ils changent régulièrement. Elle cite des délais là où la loi les fixe. Ces délais sont stricts, un délai manqué ne peut en règle générale pas être rattrapé. En cas de doute, interrogez l’autorité de conciliation avant l’expiration du délai ; elle conseille en matière de bail. Font foi la loi, l’autorité de conciliation et le tribunal, et, pour les aides au loyer, le renseignement de l’organe compétent du canton ou de la commune.',
    schichten: true,
    abschnitte: [
      {
        id: 'frist',
        bild: `<ol class="zeit kern" role="list" aria-label="Le chemin après une lettre de la partie bailleresse">
          <li><span class="jahr">Lettre</span><span class="was">la résiliation ou la hausse arrive, souvent par recommandé</span></li>
          <li><span class="jahr">30 jours</span><span class="was">le temps pour contester auprès de l’autorité de conciliation</span></li>
          <li><span class="jahr">Audience</span><span class="was">accord, proposition de l’autorité ou voie du tribunal</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: [{ ansicht: 'wohnunggekuendigt', text: 'Calculer le délai : logement résilié' }, { ansicht: 'mietesteigt', text: 'Calculer le délai : le loyer augmente' }],
        titel: 'Le délai qui compte : en règle générale 30 jours dès la réception',
        absaetze: [
          'Qui veut contester une résiliation ou une hausse de loyer dépose la requête auprès de l’autorité de conciliation, en règle générale dans les 30 jours qui suivent la réception. Vous n’avez pas besoin de savoir déjà si vous avez raison : respecter le délai suffit pour commencer. Un délai manqué ne peut en règle générale pas être rattrapé.',
          'En cas de résiliation, le délai vaut pour la contestation et pour la demande de prolongation du bail, c’est-à-dire de plus de temps pour quitter le logement (art. 273, al. 1 et al. 2, let. a, CO). Pour un bail de durée déterminée, la prolongation se demande au plus tard 60 jours avant l’expiration du contrat (art. 273, al. 2, let. b, CO).',
          'En cas de hausse, les 30 jours valent pour la contestation, de même lorsque la partie bailleresse introduit de nouveaux frais accessoires ou réduit ou supprime des prestations fournies jusque-là (art. 270b CO).',
          'Le jour où une lettre est réputée reçue n’est pas toujours le même. Selon le Tribunal fédéral, une résiliation envoyée par recommandé est en règle générale réputée reçue le lendemain du dépôt de l’avis de retrait, même pendant les vacances (ATF 143 III 15). Pour une hausse, le délai peut, en cas de recommandé, se terminer quelques jours plus tard (ATF 137 III 208, 140 III 244). Il est prudent de compter à partir du jour où la lettre ou l’avis de retrait se trouvait dans la boîte aux lettres.',
        ],
      },
      {
        id: 'form',
        bild: `<div class="kern">
          <p class="unter" id="form-chips">Ce que la partie bailleresse doit respecter&nbsp;:</p>
          <ul class="chips" role="list" aria-labelledby="form-chips">
            <li>par écrit</li><li>formule du canton, sauf pour le loyer échelonné</li><li>pour le logement de la famille : aux deux, séparément</li><li>pour la hausse : avec motivation</li>
          </ul>
        </div>`,
        kurzAbsatz: 2,
        titel: 'La forme est stricte — le délai vaut quand même',
        absaetze: [
          'Une résiliation donnée par la partie bailleresse doit être faite par écrit et au moyen d’une formule approuvée par le canton. Si le logement est le logement de la famille, elle doit être notifiée séparément aux deux conjoints ou partenaires enregistrés. Si l’un de ces éléments manque, la résiliation est nulle (art. 266l, 266n et 266o CO).',
          'Une hausse doit être notifiée au moyen de la formule et avec une motivation. Elle est nulle si la formule ou la motivation manque, ou si la partie bailleresse, par la même occasion, menace de résilier ou résilie (art. 269d, al. 2, CO). Elle doit être communiquée au moins dix jours avant le début du délai de résiliation (art. 269d, al. 1, CO) ; si elle arrive trop tard, elle ne vaut que pour le terme suivant (ATF 107 II 189). Pour un loyer échelonné, la forme écrite suffit (art. 269d, al. 5, CO).',
          'C’est l’autorité de conciliation qui clarifie si une résiliation ou une hausse est nulle. Les 30 jours valent quand même : qui se fie à un vice de forme et n’entreprend rien risque de manquer le délai.',
          'Qui estime qu’une hausse est injustifiée peut la contester. Payer simplement moins peut conduire à un arriéré, et qui est en retard dans le paiement du loyer ou des frais accessoires peut recevoir une sommation, puis une résiliation (art. 257d CO).',
        ],
      },
      {
        id: 'kuendigung',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Idée reçue : </span>Une résiliation sans motivation n’est pas valable.</span><span class="richtig"><span class="sr-only">En réalité : </span>La partie bailleresse doit motiver sur demande. Est annulable une résiliation qui contrevient aux règles de la bonne foi.</span></li>
          <li><span class="falsch"><span class="sr-only">Idée reçue : </span>Après une résiliation, il faut quitter le logement tout de suite.</span><span class="richtig"><span class="sr-only">En réalité : </span>C’est le terme de résiliation qui vaut, et une prolongation peut donner plus de temps.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        app: { ansicht: 'wohnunggekuendigt', text: 'Vers le parcours « Logement résilié »' },
        titel: 'Quand une résiliation est annulable — et plus de temps pour quitter le logement',
        absaetze: [
          'Une résiliation est annulable si elle contrevient aux règles de la bonne foi ; elle doit être motivée sur demande (art. 271 CO). La loi cite des exemples, comme une résiliation donnée parce que vous faites valoir de bonne foi des prétentions découlant du bail, ou pendant une procédure de conciliation ou une procédure judiciaire relative au bail (art. 271a CO).',
          'Jusqu’à trois ans après une telle procédure, une résiliation est également annulable si la partie bailleresse y a succombé dans une large mesure, a retiré ou considérablement réduit sa prétention, a renoncé à saisir le juge ou a conclu un accord avec vous. Ces protections ne valent pas, entre autres, en cas de besoin propre urgent ou de retard de paiement (art. 271a, al. 3, CO).',
          'Si la résiliation a pour vous ou votre famille des conséquences pénibles que les intérêts de la partie bailleresse ne justifient pas, vous pouvez demander une prolongation du bail, c’est-à-dire plus de temps jusqu’au départ (art. 272 et 272b CO). Elle est exclue, entre autres, après une résiliation pour retard de paiement, violation grave des obligations ou faillite de la ou du locataire (art. 272a CO).',
        ],
      },
      {
        id: 'erhoehung',
        bild: `<ol class="zeit kern" role="list" aria-label="Taux de référence et loyer">
          <li><span class="jahr">Le taux monte</span><span class="was">une hausse peut être justifiée, avec un plafond</span></li>
          <li><span class="jahr">Le taux baisse</span><span class="was">vous pouvez demander une baisse, par écrit</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: { ansicht: 'mietesteigt', text: 'Vers le parcours « Le loyer augmente »' },
        titel: 'Quand une hausse de loyer est abusive — et quand on peut demander une baisse',
        absaetze: [
          'Est abusif un loyer qui procure à la partie bailleresse un rendement excessif ou qui résulte d’un prix d’achat manifestement exagéré (art. 269 CO). Il n’est en règle générale pas abusif, par exemple, s’il se situe dans les limites des loyers usuels dans la localité ou le quartier, s’il est justifié par des hausses de coûts ou des prestations supplémentaires, ou s’il compense seulement le renchérissement (art. 269a CO).',
          'Deux motifs fréquents ont des plafonds : la modification du taux hypothécaire de référence et le renchérissement (art. 13 et 16 OBLF). La Confédération publie le taux de référence actuel chaque trimestre (art. 12a OBLF) ; il figure sur le site de l’Office fédéral du logement. Nous ne le citons pas ici, parce qu’il change.',
          'Si les coûts baissent de façon notable, par exemple parce que le taux de référence baisse, vous pouvez demander une baisse pour le prochain terme de résiliation. La demande est d’abord adressée par écrit à la partie bailleresse ; elle a 30 jours pour répondre. Si elle refuse, n’accorde qu’une baisse partielle ou ne répond pas, vous pouvez saisir l’autorité de conciliation dans les 30 jours (art. 270a CO).',
          'Pour un loyer échelonné, le bail indique de quel montant le loyer augmente et quand ; seul le loyer au moment de l’emménagement peut alors être contesté. Pour un loyer indexé, le loyer suit l’indice suisse des prix à la consommation (art. 269b, 269c, 270c et 270d CO). Le loyer au moment de l’emménagement peut lui aussi être contesté dans les 30 jours qui suivent la prise de possession du logement, mais seulement dans deux cas : en cas de nécessité personnelle ou familiale ou de pénurie de logements dans la localité, ou s’il a sensiblement augmenté par rapport au loyer précédent (art. 270, al. 1, CO).',
          'Vous ne devez des frais accessoires que s’ils ont été spécialement convenus dans le bail ; ce sont les dépenses effectives qui sont décomptées, et vous pouvez consulter les pièces justificatives (art. 257a et 257b CO). En cas d’acomptes, un décompte est établi au moins une fois par an (art. 4 OBLF). Qui conteste un décompte le fait de préférence par écrit et paie les montants non contestés.',
          'Les règles sur le montant du loyer ne s’appliquent pas à tous les logements : en sont exclus les appartements et maisons familiales de luxe comptant six pièces ou plus, cuisine non comprise, ainsi que les logements encouragés par les pouvoirs publics dont les loyers sont contrôlés par une autorité (art. 253b CO, art. 2 OBLF). La protection contre les résiliations et la prolongation du bail s’appliquent là aussi.',
        ],
      },
      {
        id: 'schlichtung',
        bild: `<ol class="zeit kern" role="list" aria-label="La procédure devant l’autorité de conciliation">
          <li><span class="jahr">Requête</span><span class="was">signée sur papier ou oralement, pas par simple courriel</span></li>
          <li><span class="jahr">Audience</span><span class="was">se présenter en personne</span></li>
          <li><span class="jahr">Ensuite</span><span class="was">accord, proposition de l’autorité (20 jours) ou autorisation de procéder (30 jours)</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'L’autorité de conciliation : sans frais judiciaires, avec des délais ensuite',
        absaetze: [
          'Est compétente l’autorité de conciliation du lieu du logement (art. 33 CPC) ; elle figure sur la formule. Elle est composée de représentants des deux parties et, en matière de bail, elle est aussi un office de consultation juridique (art. 200 et 201 CPC). En procédure de conciliation, aucuns frais judiciaires ne sont perçus pour les baux d’habitations ; une avocate ou un avocat reste toutefois à votre charge (art. 113 CPC).',
          'Déposez la requête signée sur papier, par voie électronique seulement avec une signature électronique qualifiée, ou dictez-la au procès-verbal ; un simple courriel ne suffit pas (art. 130 et 202 CPC). Présentez-vous à l’audience : si la partie qui a déposé la requête ne vient pas, sa requête est considérée comme retirée (art. 206 CPC).',
          'L’autorité peut faire une proposition de décision. Elle vaut si personne ne s’y oppose dans les 20 jours. La partie qui s’y oppose reçoit l’autorisation de procéder et doit saisir le tribunal dans les 30 jours, sinon la proposition vaut malgré tout, y compris en cas de hausse (art. 210 et 211 CPC).',
          'Si aucun accord n’est trouvé et que l’autorité ne fait pas de proposition, l’autorisation de procéder est délivrée à la partie bailleresse en cas de hausse, sinon à la partie qui a déposé la requête. Qui la reçoit et veut maintenir sa position dépose une demande auprès du tribunal dans les 30 jours (art. 209 CPC). Devant le tribunal, des frais peuvent être perçus ; renseignez-vous avant (art. 95, 106 et 114 CPC).',
          'Pendant la procédure, le bail en vigueur continue de s’appliquer sans changement (art. 270e CO).',
        ],
      },
      {
        id: 'mietbeitraege',
        bild: `<div class="kern">
          <p class="unter" id="beitraege-chips">Maloja recense des programmes cantonaux dans les cantons suivants&nbsp;:</p>
          <ul class="chips" role="list" aria-labelledby="beitraege-chips">
            <li>Bâle-Ville</li><li>Bâle-Campagne, seulement avec des enfants</li><li>Genève, pour certains logements</li><li>Zoug, pour des logements encouragés</li>
          </ul>
          <p class="unter">Ailleurs, renseignez-vous auprès de la commune ou du canton : les communes peuvent avoir leurs propres programmes.</p>
        </div>`,
        kurzAbsatz: 0,
        app: { ansicht: 'mietzins', text: 'Vérifier les aides au loyer pour votre canton' },
        wege: ['sozialhilfe', 'ergaenzungsleistungen'],
        titel: 'Quand le loyer devient trop lourd : les aides au loyer',
        absaetze: [
          'Les aides au loyer sont réglées par les cantons et les communes eux-mêmes. À la différence de la réduction des primes, le droit fédéral ne les impose pas à tous les cantons ; elles n’existent que dans certains cantons et certaines communes.',
          'Maloja Plana recense quatre programmes cantonaux : Bâle-Ville, Bâle-Campagne (seulement pour les ménages avec enfants), Genève (seulement pour certains logements reconnus par le canton) et Zoug (seulement pour les logements encouragés en vertu de la loi cantonale sur l’encouragement du logement). Si votre canton manque dans cette liste, cela ne veut pas dire qu’il n’existe rien : renseignez-vous auprès de la commune ou du canton. C’est toujours l’organe compétent qui décide si vous recevez quelque chose.',
          'Si l’argent ne suffit toujours pas, le service social de la commune vous conseille. Pour qui touche une rente de l’AVS ou de l’AI et vit à domicile, les prestations complémentaires prennent en compte le loyer, frais accessoires compris, jusqu’à un montant maximal (art. 10 LPC).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Puis-je payer moins si j’estime que la hausse est injustifiée ?',
        antwort:
          'Sans contestation, la hausse vaut dès le terme, et qui paie moins se retrouve en retard de paiement (art. 257d CO). Qui conteste dans les 30 jours continue de payer l’ancien loyer pendant la procédure (art. 270e CO). Il est prudent de mettre la différence de côté, au cas où la hausse serait confirmée.',
      },
      {
        frage: 'Dois-je quitter le logement tout de suite après une résiliation ?',
        antwort:
          'En règle générale non : le bail prend fin au terme pour lequel la résiliation a été donnée ; une résiliation donnée avec un délai trop court vaut pour le terme suivant (art. 266a, al. 2, CO). Avec une prolongation, cela peut durer plus longtemps (art. 272 CO). Après une résiliation pour retard de paiement, le délai est court, et une prolongation est exclue (art. 257d, al. 2, et art. 272a CO).',
      },
      {
        frage: 'Que coûte la procédure devant l’autorité de conciliation ?',
        antwort:
          'Pour les baux d’habitations, aucuns frais judiciaires ne sont perçus en procédure de conciliation. Une avocate ou un avocat reste à votre charge (art. 113 CPC). Devant le tribunal, des frais peuvent être perçus.',
      },
      {
        frage: 'Nous figurons à deux sur le bail. Qu’est-ce qui vaut ?',
        antwort:
          'Une hausse se conteste ensemble, et tous signent ; si une seule personne conteste, la hausse peut tout de même devenir valable (ATF 136 III 431). Une résiliation peut aussi être contestée par une personne seule, si elle fait participer les autres colocataires à la procédure (ATF 140 III 598).',
      },
      {
        frage: 'Je veux résilier moi-même. Qu’est-ce qui vaut ?',
        antwort:
          'Pour les logements, la résiliation se fait par écrit, avec un délai de trois mois pour un terme fixé par l’usage local, sauf si le bail prévoit un délai plus long ou un autre terme ; pour le logement de la famille, il faut le consentement exprès de la conjointe ou du conjoint, ou de la ou du partenaire enregistré (art. 266a, 266c, 266l et 266m CO). La restitution du logement et la garantie de loyer relèvent du déménagement.',
      },
      {
        frage: 'Cela vaut-il aussi pour ma maison individuelle ?',
        antwort:
          'L’exception pour les logements de luxe et les grandes maisons familiales ne concerne que le montant du loyer (art. 253b CO, art. 2 OBLF). La protection contre les résiliations et la prolongation du bail s’appliquent là aussi. En cas de doute, respectez les 30 jours et renseignez-vous auprès de l’autorité de conciliation.',
      },
      {
        frage: 'Qui peut m’aider ?',
        antwort:
          'L’autorité de conciliation conseille en matière de bail (art. 201 CPC). L’association des locataires (ASLOCA) est une association de défense des intérêts des locataires ; elle conseille, en partie seulement ses membres. En cas de soucis d’argent, le service social de la commune vous conseille.',
      },
    ],
    quellen: ['fedlexOrMiete', 'fedlexVmwg', 'fedlexZpo', 'bwoReferenzzins', 'bwoSchlichtung', 'bwoKantone'],
    hintergrund: ['kantonsatlas', 'kantone-im-vergleich'],
  },
];

export const SONDERSEITEN = [
  {
    pfad: 'rechtliches',
    titel: 'Mentions légales, protection des données et clause de non-responsabilité',
    beschreibung:
      'Qui se trouve derrière Maloja Plana, quelles données sont collectées lors de la consultation de ces pages et ce que les calculateurs ne garantissent expressément pas.',
    brotkrume: 'Mentions légales',
    vorspann:
      'Cette page vaut pour malojaplana.ch et les pages d’explication publiques. Pour l’application elle-même s’applique en outre la déclaration de protection des données détaillée, qui figure dans l’application sous « Confidentialité & Mentions légales » — elle aussi sans code d’accès. Font foi les versions publiées : cette page pour malojaplana.ch et les pages d’explication, le texte dans l’application pour l’application. Les versions de travail dans le code source public (docs/legal) sont des brouillons et une trace d’origine, non la version qui fait foi. En cas de divergence entre les versions linguistiques, seule la version allemande fait foi.',
    abschnitte: [
      {
        titel: 'Éditrice',
        absaetze: [
          'Sophie Stebler / Stebler Studios<br>Bâle, Suisse<br>Courriel : <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a>',
          'Maloja Plana — classeur de vie suisse. Un projet open source sous AGPL-3.0. L’utilisation de l’application est gratuite ; pour le white-label et tout autre usage commercial, une licence séparée est disponible sur demande.',
          'Concernant l’adresse de contact : l’<a href="https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/fr#art_3" rel="noopener">art. 3 al. 1 let. s ch. 1 LCD</a> exige des indications sur l’identité et sur l’adresse de contact « y compris pour le courrier électronique ». Le nom, le lieu et le courriel sont indiqués ; la question de savoir si une adresse postale est en outre due est en cours d’examen. Le courriel permet de nous joindre pour toute question, y compris juridique.',
        ],
      },
      {
        titel: 'Clause de non-responsabilité',
        absaetze: [
          'Maloja Plana est un <strong>outil d’orientation</strong>. Les calculateurs et les aperçus se fondent sur des bases légales accessibles au public et servent exclusivement à l’information personnelle.',
          '<strong>Maloja Plana ne remplace pas un conseil juridique, fiscal, financier ou en assurances.</strong>',
          'L’éditrice n’assume aucune garantie quant à l’exactitude, à l’exhaustivité ou à l’actualité des calculs, quant à l’adéquation des résultats à des décisions individuelles, ni pour les dommages résultant de leur utilisation. La responsabilité pour les dommages causés intentionnellement ou par négligence grave demeure réservée. Seuls les lois en vigueur et les autorités compétentes font foi.',
        ],
      },
      {
        titel: 'Protection des données sur ces pages',
        absaetze: [
          'Les pages d’explication sont du HTML statique. Elles ne chargent <strong>aucun cookie et aucune ressource de tiers</strong> ; les polices de caractères se trouvent sur le même serveur. La page d’accueil charge en plus de petits scripts propres, depuis le même serveur : l’un redirige les anciennes adresses de l’application vers /app/, l’autre anime les images du parcours. Les personnes qui utilisaient auparavant l’application à l’adresse principale en reçoivent une fois un troisième lors de leur prochaine visite de l’une de ces pages : il vide l’ancienne mémoire cache de l’application dans le navigateur, se désinscrit, puis recharge la page une fois ; il ne touche pas aux données sur votre appareil. Les pages animées sur l’assurance-maladie (sous /krankenkasse/bewegt/) chargent elles aussi des scripts depuis le même serveur ; ils dessinent les figures animées. Ces scripts ne déposent aucun cookie et n’envoient aucune donnée. Il n’y a ni traçage, ni analyse, ni publicité.',
          'Lors de la consultation, des données techniques sont néanmoins collectées chez l’hébergeur — <strong>Infomaniak Network SA</strong>, Rue Eugène-Marziano 25, 1227 Les Acacias / Genève, avec des centres de calcul en Suisse : adresse IP dans les journaux du serveur, type de navigateur, système d’exploitation et moment de l’accès. Cela est techniquement nécessaire à la livraison et à la sécurité de l’exploitation. Infomaniak agit à ce titre en qualité de sous-traitante (art. 9 nLPD). Selon les indications du prestataire, les journaux d’accès et d’erreur sont conservés au moins 7 jours (FAQ de support Infomaniak 1926, consultée le 23 septembre 2026).',
          'Il n’y a pas d’autres destinataires : aucun service d’analyse, aucune intégration de réseaux sociaux, aucune transmission et aucune vente de données.',
        ],
      },
      {
        titel: 'Contact par courriel',
        absaetze: [
          'Si vous écrivez à <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a>, nous traitons votre adresse, le contenu du message et les éventuelles pièces jointes afin d’y répondre. La boîte aux lettres est hébergée par Infomaniak en Suisse. La correspondance est conservée aussi longtemps que la demande et les questions de suivi habituelles l’exigent, puis elle est supprimée. Elle n’est pas transmise à des tiers, sauf obligation légale.',
          '<strong>Liste d’attente :</strong> Si vous nous écrivez pour figurer sur la liste d’attente, nous conservons votre message et votre adresse e-mail uniquement à cette fin. Nous vous écrivons au plus deux fois : à la fin de la bêta et, le cas échéant, lorsque Maloja Plana paraîtra dans l’App Store. Ensuite, nous supprimons le message et l’adresse, au plus tard le 31 décembre 2027, même s’il n’existe pas encore de version pour l’App Store. Sur demande, nous les supprimons sans délai ; une réponse « désinscrire » (ou « abmelden ») suffit. Nous n’utilisons l’adresse à aucune autre fin, pas non plus pour une newsletter.',
        ],
      },
      {
        titel: 'Données dans l’application',
        absaetze: [
          'Ce que vous saisissez dans Maloja Plana reste <strong>sur votre appareil</strong> (localStorage, IndexedDB et, pour les fichiers partagés, le cache du navigateur). Il n’y a pas de compte, pas de connexion et aucune transmission à l’éditrice ou à des tiers. Qui veut effacer les données les efface sur l’appareil — il n’existe pas de seconde copie ailleurs.',
          'Les données sensibles (santé, aide sociale, convictions) sont elles aussi enregistrées uniquement en local par l’application. Les copies de sauvegarde automatiques dans le navigateur ne sont pas chiffrées.',
          'Comme rien n’est transmis, l’éditrice ne peut pas non plus renseigner sur vos saisies : elle ne les a jamais vues. La version détaillée avec tous les droits selon la LPD figure dans l’application sous « Confidentialité & Mentions légales ».',
        ],
      },
      {
        titel: 'Propriété intellectuelle',
        absaetze: [
          'Le code est sous <a href="https://www.gnu.org/licenses/agpl-3.0.html" rel="noopener">AGPL-3.0</a>, consultable sur <a href="https://github.com/steblerstudios/maloja-plana" rel="noopener">GitHub</a>. « Maloja Plana » est une désignation de projet de Sophie Stebler. Pour un usage commercial, une double licence est proposée — demandes à l’adresse mentionnée ci-dessus.',
        ],
      },
      {
        titel: 'Droit applicable',
        absaetze: [
          'Le droit suisse est applicable. Le for est à Bâle-Ville, Suisse.',
        ],
      },
    ],
    faq: [],
    quellen: [],
  },
];
