// ─── Englische Fassung der öffentlichen Erklärseiten ─────────────────────────
//
// Übersetzung des deutschen Originals in `scripts/seiten-inhalt.mjs`.
// 🛑 NICHT von einem Menschen gegengelesen — `freigegeben: false`.
//
// ─── TERMINOLOGIE ───────────────────────────────────────────────────────────
// Englisch ist KEINE Schweizer Amtssprache. Es gibt daher für viele Begriffe
// keine amtliche englische Fassung, nur verbreitete Übersetzungen. Deshalb:
// der deutsche Fachbegriff steht beim ersten Vorkommen in Klammern dabei, damit
// jemand mit dem englischen Text bei einer Amtsstelle weiterkommt. Das ist im
// deutschen Original nicht nötig und daher der einzige bewusste Zusatz.
//
//   Prämienverbilligung  → premium reduction (Prämienverbilligung)
//   Sozialhilfe          → social assistance (Sozialhilfe)
//   Ergänzungsleistungen → supplementary benefits (Ergänzungsleistungen, EL)
//   Steuerfuss           → tax multiplier (Steuerfuss) · einfache Steuer → basic tax
//   Veranlagung          → tax assessment · Verfügung → ruling
//
// 🛑 Struktur und Absatzzahl folgen dem Original eins zu eins — siehe fr.mjs.
// ─────────────────────────────────────────────────────────────────────────────

export const SEITEN = [
  // ─── Pillar ───────────────────────────────────────────────────────────────
  {
    pfad: 'was-steht-mir-zu',
    titel: 'What am I entitled to? An overview for Switzerland',
    beschreibung:
      'In Switzerland, support is spread across the federal government, the cantons and the municipalities — much goes unclaimed simply because people do not know it exists. An overview, topic by topic.',
    brotkrume: 'What am I entitled to?',
    vorspann:
      'In Switzerland, support does not come from one pot but from many small ones — spread across the federal government, the cantons and the municipalities. Who is entitled to what therefore depends heavily on where you live. The most common reason why benefits go unclaimed is not the absence of an entitlement. It is not knowing that they exist.',
    abschnitte: [
      {
        titel: 'Three levels that do not coordinate',
        absaetze: [
          'For many benefits, the <strong>federal government</strong> only sets the framework: it requires that something must exist and leaves most of the design to the cantons. This applies to premium reduction, for example.',
          'The <strong>cantons</strong> fill in that framework — with their own limits, their own forms, their own deadlines. Two households with identical figures can be treated differently in two cantons. That is not a flaw in the system; that is the system.',
          'In several areas the <strong>municipalities</strong> carry out what the canton decides — in social assistance they are often the office you actually deal with.',
          'In practice this means: there is no general answer to “am I entitled to this?”. There is only the answer for your place of residence, your situation and your year.',
        ],
      },
      {
        titel: 'The topics in detail',
        absaetze: [
          'Three areas affect most people, and with all three it is worth looking even if you believe they do not apply to you:',
        ],
        verweise: ['praemienverbilligung', 'sozialhilfe', 'steuern'],
      },
      {
        titel: 'Why so much goes unclaimed',
        absaetze: [
          'An entitlement nobody knows about is not claimed. On top of that come obstacles that have nothing to do with the entitlement itself: forms in a language you first have to learn. Deadlines that are nowhere listed together. The worry of doing something wrong. And the widespread assumption that support is something for other people.',
          'None of this changes the entitlement. But all of it means it is not claimed.',
        ],
      },
    ],
    faq: [
      {
        frage: 'How do I find out what I am entitled to?',
        antwort:
          'The most reliable route is through the office that actually decides — that is, your own canton or your own municipality. Calculators and overviews such as those linked here give a first indication of whether an application is worthwhile. Only the ruling (Verfügung) of the competent office is binding.',
      },
      {
        frage: 'Why is it different depending on the canton?',
        antwort:
          'Because for many benefits the federal government deliberately sets only the framework and the cantons fill it in. They set their own income limits, procedures and deadlines. Moving across a cantonal border can therefore change your entitlement, even if nothing else has changed.',
      },
      {
        frage: 'Do I have to apply everywhere myself?',
        antwort:
          'That varies by benefit and by canton. For some benefits the offices get in touch on their own; for others nothing happens without an application. When in doubt: asking costs nothing, and an application that is never made is never approved. Without a Swiss passport, there is one exception for social assistance: receiving it can affect your residence permit; get advice before applying (more on the Social assistance page).',
      },
      {
        frage: 'What does Maloja Plana cost?',
        antwort:
          'Nothing. Maloja Plana is free and open source. There is no account, no advertising and no tracking; all entries stay on your own device.',
      },
    ],
    quellen: ['bwoKantone', 'bsvEL', 'ahvMerkblatt'],
  },

  // ─── Premium reduction ────────────────────────────────────────────────────
  {
    pfad: 'praemienverbilligung',
    titel: 'Premium reduction: who is entitled',
    beschreibung:
      'Premium reduction (Prämienverbilligung, IPV) is a contribution towards your health insurance premium. The federal government sets the framework, the cantons decide — what that means for you.',
    brotkrume: 'Premium reduction',
    vorspann:
      'Individual premium reduction — in German usually shortened to IPV — is a contribution by the public authorities towards the health insurance premium. It is provided for in the Health Insurance Act (KVG), but the federal government does not administer it: the cantons do, each according to its own rules, within federal law.',
    abschnitte: [
      {
        titel: 'What the federal government prescribes and what the canton decides',
        absaetze: [
          'The federal government prescribes <em>that</em> there must be a premium reduction, sets minimum requirements for it and contributes to its funding. Within these requirements, the canton decides who receives it and how much.',
          'Three requirements apply everywhere. For lower and middle incomes, the cantons reduce children’s premiums by at least 80 percent and those of young adults in education by at least 50 percent (Art. 65 para. 1bis KVG). Each canton sets the maximum share of disposable income that the premium may make up (Art. 65 para. 1ter KVG). And once entitlement is established, payment must be made so that you do not have to advance the premium (Art. 65 para. 3 KVG).',
          'Specifically, these differ from canton to canton: the income and asset limits, how the relevant income is calculated in the first place, whether you have to apply or are contacted, and the deadlines.',
          'By contrast, what is the same everywhere is <strong>where the money goes</strong>. The canton pays the contribution directly to the health insurer, not to the insured person. This is set out in the Health Insurance Act and is not within cantonal discretion.',
          'That is why the sentence “here you get it from an income of X” rarely helps. At best it is true for one canton, and there only for one year.',
        ],
      },
      {
        titel: 'Which figures count',
        absaetze: [
          'As a rule the cantons rely on tax data — and often not on that of the current year but on an earlier tax assessment (Veranlagung) that has already become legally binding. This has a consequence that surprises people: someone earning considerably less this year will not see that reflected automatically in many cantons — others only take it into account with the later final settlement.',
          'However, the KVG requires the cantons, when reviewing eligibility, to take the most recent income and family circumstances into account, in particular upon request (Art. 65 para. 3 KVG). Your canton sets the details, for example conditions, evidence, deadlines and when it takes effect. This does not automatically give you a right to a reduction. The competent office can tell you — usually the cantonal social insurance institution (Sozialversicherungsanstalt, SVA) or the compensation office (Ausgleichskasse), but in some cantons the tax administration or the municipality of residence.',
        ],
      },
      {
        titel: 'The most common misconception',
        absaetze: [
          'Many people assume that with an earned income you are not entitled to anything. That is not the case: premium reduction is not a benefit only for people without work. Families with children, people in education and middle-income households can qualify in many cantons.',
          'The second common misconception is that a refusal, once given, applies forever. It applies only to its year. If income, household or canton of residence change, it is a new question.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Am I entitled to premium reduction?',
        antwort:
          'That depends on your canton of residence, on the relevant income and assets and on the size of your household — all three are weighted differently from canton to canton. There is no limit that applies everywhere. The competent office decides bindingly: usually the cantonal social insurance institution or the compensation office, in some cantons the tax administration or the municipality of residence. An exception applies in the asylum field: with an N or S permit, the entitlement is suspended while social assistance is received in full or in part (Art. 82a para. 7 AsylG). The same applies with an F permit, unless entry was more than seven years ago (Art. 86 para. 2 AIG, Art. 5b AsylV 2). Different rules may apply to provisionally admitted refugees; the cantonal office will clarify this.',
      },
      {
        frage: 'Do I have to apply?',
        antwort:
          'In some cantons those entitled are contacted automatically; in others you have to submit the application yourself. Because this is governed cantonally and can change, it is worth asking your own cantonal office — even if you already received something in an earlier year.',
      },
      {
        frage: 'Which income is counted?',
        antwort:
          'As a rule an income derived from the tax assessment, often from an earlier year, and often with cantonal adjustments (additions and subtractions). The gross income of the current month is almost never the relevant figure.',
      },
      {
        frage: 'What if my income has fallen sharply?',
        antwort:
          'Then it is particularly worth asking. The KVG requires the cantons, when reviewing eligibility, to take the most recent income and family circumstances into account, in particular upon request (Art. 65 para. 3 KVG). Your canton sets the details, for example conditions, evidence, deadlines and when it takes effect. This does not automatically give you a right to a reduction. Ask the competent office, even if the relevant assessment still shows a higher income.',
      },
    ],
    quellen: ['priminfo', 'fedlexKvgArt65'],
  },

  // ─── Social assistance ────────────────────────────────────────────────────
  {
    pfad: 'sozialhilfe',
    titel: 'Social assistance in Switzerland — an orientation',
    beschreibung:
      'Who decides on social assistance, what it is made up of, and why the SKOS guidelines are not automatically law. An orientation without figures.',
    brotkrume: 'Social assistance',
    vorspann:
      'Social assistance (Sozialhilfe) is the lowest tier of the Swiss safety net — it applies where everything else does not suffice, or no longer does. Responsibility lies not with the federal government but with the cantons and, in many of them, the municipalities.',
    abschnitte: [
      {
        titel: 'Subsidiary means: everything else first',
        absaetze: [
          'Social assistance is <strong>subsidiary</strong>. Before it comes into question, other entitlements are examined: wages, unemployment benefits, pensions, supplementary benefits (Ergänzungsleistungen, EL), premium reduction, maintenance payments, education grants (Stipendien). Your own assets are also taken into account, although the cantons allow an exempt amount whose level differs.',
          'That is why an application often begins with many questions about quite different benefits. It is not about mistrust, but about the order laid down by law.',
          'Without a Swiss passport, receiving social assistance can affect your residence. With a residence or short-term permit (B, L), it can be grounds for revoking the permit; with a settlement permit (C), if assistance is received long-term and to a considerable extent (Art. 62 para. 1 let. e and Art. 63 para. 1 let. c AIG). With an F permit, it can make a later application for family reunification or a residence permit more difficult (Art. 85c para. 1 let. c and Art. 84 para. 5 AIG). Partly different rules apply to nationals of EU/EFTA states. Get advice beforehand from a counselling service or the social services office. Whatever your residence status, in an emergency you are entitled to the bare necessities of life (Art. 12 Federal Constitution, further down).',
        ],
      },
      {
        titel: 'The SKOS guidelines are recommendations, not law',
        absaetze: [
          'This is the most overlooked point. The guidelines of the Swiss Conference for Social Welfare (SKOS) are <strong>recommendations</strong>. They become binding only in so far as a canton adopts them into its own law — and the cantons do so to varying degrees.',
          'In practice this means: a SKOS calculator gives a good first indication, but it is not a promise. What applies in your case is set out in the cantonal social assistance act and in the ruling (Verfügung) of the competent office.',
        ],
      },
      {
        titel: 'What the support typically consists of',
        absaetze: [
          'In most cantons there are three components: a <strong>basic needs allowance</strong> (Grundbedarf) for living costs, <strong>housing costs</strong> within what is locally customary, and <strong>basic medical care</strong>. Situation-related benefits may be added.',
          'We deliberately do not give the amounts here: they differ by canton and household size and are adjusted regularly. A figure on a page like this one would be wrong before long.',
        ],
      },
      {
        titel: 'Right to assistance when in need', // Randtitel BV Art. 12 (Fedlex, Fassung 3.3.2024); vorher absolut, vgl. BGE 130 I 71 E. 4.3 und 6
        absaetze: [
          'Independently of all of the above, <strong>Article 12 of the Federal Constitution</strong> lays down the right to assistance when in need: “Persons in need and unable to provide for themselves have the right to assistance and care, and to the financial means required for a decent standard of living.” (English translation on Fedlex, for information only. Only the German, French and Italian texts are legally binding.)',
          'This right belongs to everyone in Switzerland. It is not the same as social assistance and covers less — but it is the floor below which nobody may fall.',
        ],
      },
    ],
    faq: [
      {
        frage: 'How much social assistance am I entitled to?',
        antwort:
          'That is measured by place of residence, household size, income, assets and the actual housing and health costs — and it follows cantonal law. There is no figure that applies everywhere. Social assistance calculators give a provisional indication; the ruling of the competent office is what is binding.',
      },
      {
        frage: 'Are the SKOS guidelines law?',
        antwort:
          'No. They are recommendations of the Swiss Conference for Social Welfare. They are binding only in so far as a canton has adopted them into its own law. That is why the same situation can be assessed differently from canton to canton.',
      },
      {
        frage: 'Do I have to use up my assets first?',
        antwort:
          'Assets are taken into account, but not in full: the cantons allow an exempt amount that is not touched. How high it is differs by canton and household. The competent office calculates this in the individual case.',
      },
      {
        frage: 'What is the difference from supplementary benefits?',
        antwort:
          'Supplementary benefits (Ergänzungsleistungen, EL) belong to the first pillar and generally come into question when a benefit from old-age or disability insurance (AHV/IV) does not cover subsistence needs. They are governed by federal law and are not social assistance. An entitlement to supplementary benefits takes precedence over social assistance.',
      },
      {
        frage: 'Does social assistance affect my residence permit?',
        antwort:
          'Without a Swiss passport, it can. With a B or L permit, receiving it can be grounds for revoking the permit, with a C permit if it is received long-term and to a considerable extent (Art. 62 para. 1 let. e and Art. 63 para. 1 let. c AIG). With an F permit, it can make a later application for family reunification or a residence permit more difficult (Art. 85c para. 1 let. c and Art. 84 para. 5 AIG). With an N or S permit, and with an F permit in the first seven years after entry, premium reduction is also suspended while social assistance is received (Art. 82a para. 7 AsylG, Art. 5b AsylV 2). Get advice beforehand from a counselling service or the social services office.',
      },
      {
        frage: 'Do I have to repay social assistance?',
        antwort:
          'Whether and when is regulated by the canton — for example if an inheritance or larger assets come later. In addition, relatives in direct line, such as parents, children, grandparents and grandchildren, can be obliged to provide support if they live in comfortable circumstances (Art. 328 para. 1 Civil Code). The responsible office will tell you what applies in your case.',
      },
    ],
    quellen: ['skosRechner', 'bsvEL', 'bwoKantone'],
  },

  // ─── Taxes ────────────────────────────────────────────────────────────────
  {
    pfad: 'steuern',
    titel: 'Taxes in Switzerland: federal, cantonal, municipal',
    beschreibung:
      'Why the same salary is taxed very differently depending on where you live — the three levels, the tax multiplier and what that means in practice.',
    brotkrume: 'Taxes',
    vorspann:
      'Anyone paying income tax in Switzerland generally pays it in three places at once: to the federal government, to the canton and to the municipality. Only the first is the same everywhere. The other two are the reason why the same salary leads to noticeably different bills in two places of residence.',
    abschnitte: [
      {
        titel: 'Direct federal tax is the same everywhere',
        absaetze: [
          'Direct federal tax is governed by the Federal Act on Direct Federal Taxation (DBG) and applies the same rate schedule throughout Switzerland. It distinguishes by marital status and household, but not by place of residence.',
          'It is nevertheless levied by the canton — you file one tax return for both.',
          'It is different with <strong>tax at source</strong>: if you work in Switzerland without a settlement permit, for example with a B permit, your employer deducts the tax directly from your wages (Art. 83 DBG). If your gross wage is below a statutory threshold, there is usually no tax return. Further deductions, for example for pillar 3a, are then only possible through a subsequent ordinary assessment; it must be requested by 31 March of the following year, or by deregistration if you leave (Art. 89a para. 3 DBG). Above it, an ordinary assessment is carried out automatically (Art. 89 DBG, Art. 9 QStV).',
        ],
      },
      {
        titel: 'Canton and municipality: rate schedule times multiplier',
        absaetze: [
          'At cantonal and municipal level two quantities come together. The <strong>rate schedule</strong> determines how much tax a given taxable income triggers — this gives what is known as the basic tax (einfache Steuer). The <strong>tax multiplier</strong> (Steuerfuss) is a factor applied to it, usually expressed as a percentage, which the canton and the municipality each set for themselves and can adjust annually.',
          'Depending on canton and denomination, the bill contains further items, for example church tax or a personal tax (Personalsteuer). They are usually small, but they explain why the total does not exactly match what a plain income calculator produces.',
          'Two municipalities in the same canton therefore have the same rate schedule but each their own multiplier — which can differ. Two cantons differ in both. That is the real lever behind the well-known cantonal comparisons. Some cantons also have particularities, for example municipalities without a municipal tax of their own.',
        ],
      },
      {
        titel: 'What is deducted from income',
        absaetze: [
          'What is taxed is not the salary but the <strong>taxable income</strong> — that is, what remains after the permitted deductions. Depending on the situation these include work-related expenses, contributions to pillar 3a, medical costs above a threshold, deductions for children and childcare, and others.',
          'Which deductions are permitted, and at what level, differs between the federal government and the canton, and between the cantons. This is often where money is lost — not through wrong entries, but through deductions nobody entered.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Why do I pay differently from someone in the neighbouring canton?',
        antwort:
          'Because the canton sets the rate schedule and the canton and municipality each decide their own tax multiplier. Only direct federal tax is the same everywhere. The same salary can therefore lead to markedly different bills depending on where you live.',
      },
      {
        frage: 'What is the tax multiplier?',
        antwort:
          'A factor applied to the basic tax, usually expressed as a percentage, which the canton and the municipality each decide for themselves. The rate schedule says how high the basic tax is; the multiplier says with what factor it is levied. The two together give the cantonal and municipal tax.',
      },
      {
        frage: 'Which deductions can I claim?',
        antwort:
          'That depends on your situation and on the canton — common ones are work-related expenses, contributions to pillar 3a, illness and accident costs above a threshold, and deductions for children and childcare. Amounts and conditions differ between the federal government and the canton; the guidance notes of your own canton are what is binding.',
      },
      {
        frage: 'Where can I get a binding calculation?',
        antwort:
          'In the end it is the tax assessment (Veranlagung) by the cantonal tax administration that is binding. For a dependable advance calculation, the Federal Tax Administration provides a calculator that takes the federal government, the canton and the municipality into account.',
      },
    ],
    quellen: ['estvRechner'],
  },

  // ─── Supplementary benefits (14.11.2026) ──────────────────────────────────
  // German terms in brackets where the reader will meet them on forms, as on the
  // other English pages. ELG/ELV/AIG cited by their German abbreviation, like KVG.
  {
    pfad: 'ergaenzungsleistungen',
    titel: 'Supplementary benefits to the AHV and IV',
    beschreibung:
      'When supplementary benefits (Ergänzungsleistungen, EL) come into question, how they are calculated and why they are not social assistance. An overview without figures.',
    brotkrume: 'Supplementary benefits',
    vorspann:
      'Supplementary benefits (Ergänzungsleistungen, EL) help where a pension from the AHV or IV and other income are not enough to cover the bare necessities of life. They are governed by the Federal Act on Supplementary Benefits (ELG) and are a legal entitlement, not a favour. They are paid out by the cantons.',
    abschnitte: [
      {
        titel: 'No AHV or IV benefit, no EL',
        absaetze: [
          'EL require a benefit from the AHV or IV: an AHV old-age or survivors’ pension, including an early one, an IV pension, an IV helplessness allowance or an IV daily allowance that has been paid without interruption for at least six months. In addition, you must be domiciled and habitually resident in Switzerland (Art. 4 ELG).',
          'Foreign nationals must also meet a minimum period of residence: as a rule ten years without interruption in Switzerland, five years for refugees and stateless persons (Art. 5 ELG). It does not apply to nationals of an EU or EFTA state.',
          'Anyone who has no pension only because too few contribution years were reached may still receive EL under certain conditions (Art. 4 ELG). Anyone in need without any AHV or IV benefit turns to the social assistance office of their municipality of residence.',
        ],
      },
      {
        titel: 'The gap between expenses and income',
        absaetze: [
          'The annual EL equals the amount by which <strong>recognised expenses</strong> exceed <strong>countable income</strong> (Art. 9 ELG). Expenses include, for example, an amount for general living costs, rent up to a ceiling and an amount for the health insurance premium (Art. 10 ELG). Income includes pensions, part of earned income and part of assets (Art. 11 ELG).',
          'Only people whose assets are below a statutory threshold are entitled; a home lived in by its owner does not count towards this threshold (Art. 9a ELG). Assets someone gave up without anything in return, for example through a gift, are counted (Art. 11a ELG).',
          'The Confederation sets the amounts for living costs and the rent ceilings, graded by three regions (Art. 10 ELG). We deliberately do not state them here: they are adjusted regularly, and a figure on a page like this would soon be wrong. For people living in a care home, the calculation follows its own rules; the cantons may limit the recognised care home costs.',
        ],
      },
      {
        titel: 'Costs of illness and disability come on top',
        absaetze: [
          'In addition to the annual EL, the canton reimburses documented costs of illness and disability, for example for the dentist, for help, care and support at home, for transport to treatment, for aids, and for the deductible and co-payment of health insurance (Art. 14 ELG). The canton decides which costs exactly and up to what amount.',
          'Even people who receive no annual EL because their income is slightly too high can have such costs reimbursed, to the extent that they exceed the income surplus.',
          'Keep invoices and receipts: only documented costs are reimbursed, and only if you claim them within a statutory period after the invoice date (Art. 15 ELG).',
        ],
      },
      {
        titel: 'Applying: to your canton of residence, and early',
        absaetze: [
          'The canton where you are domiciled is responsible. It decides which office receives the application; usually the cantonal compensation fund or social insurance institution, often via the AHV branch office of your municipality (Art. 21 ELG).',
          'Entitlement generally begins in the month in which the application is submitted (Art. 12 ELG). It can begin earlier only in certain cases, for example if the application is made within six months of a pension ruling or of entering a care home or hospital (Art. 12 para. 2 ELG, Art. 22 ELV). Waiting can therefore cost months.',
          'If you are unsure whether applying is worthwhile, ask the EL office. It examines the entitlement and gives reasons for its decision in a written ruling.',
        ],
      },
      {
        titel: 'EL are not social assistance',
        absaetze: [
          'EL are often confused with social assistance. They are something else: an entitlement under federal law, calculated by rules that apply throughout Switzerland. An entitlement to EL takes precedence over social assistance.',
          'During your lifetime you do not have to repay EL received lawfully. After death they are repaid from the estate, but only from the part that exceeds a statutory allowance; for married couples only from the estate of the second spouse to die (Art. 16a ELG).',
          'Without a Swiss passport and without the nationality of an EU or EFTA state, family reunification is as a rule not approved if you receive annual EL or would receive them because of the reunification (Art. 43 para. 1 let. e and Art. 44 para. 1 let. e AIG). In that case, seek advice beforehand.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Am I entitled to supplementary benefits?',
        antwort:
          'That depends on whether you receive an AHV or IV benefit, where you live, and what your income, expenses and assets look like. There is no limit that applies to everyone, because rent, premium and household also count. The EL calculator of the AHV/IV gives a first orientation; the ruling of the EL office of your canton is binding.',
      },
      {
        frage: 'Are there EL before retirement age?',
        antwort:
          'Yes. Anyone receiving an IV pension or a widow’s, widower’s or orphan’s pension can receive EL before retirement age too. Anyone drawing the AHV pension early also meets the pension requirement (Art. 4 ELG); the reduced pension then counts as income (Art. 11 ELG). Anyone whose unemployment benefits run out at sixty or later may, under certain conditions, receive bridging benefits (Überbrückungsleistungen); these too are applied for at the EL office.',
      },
      {
        frage: 'Does my house or flat count?',
        antwort:
          'For the asset threshold, a home lived in by its owner does not count (Art. 9a ELG). In the calculation itself, its value is taken into account, but with an allowance (Art. 11 ELG). The EL office works out what that means in your case.',
      },
      {
        frage: 'What applies if I have to move into a care home?',
        antwort:
          'Then EL are calculated by their own rules: instead of living costs and rent, the daily care home rate, which the canton may cap, and an amount for personal expenses set by the canton are counted (Art. 10 para. 2 ELG). Apply within six months of moving in; entitlement can then begin from the month of entry, if the other conditions are met (Art. 12 para. 2 ELG).',
      },
      {
        frage: 'Do I have to report changes?',
        antwort:
          'Yes. Every change in personal circumstances and every significant change in financial circumstances must be reported to the EL office immediately, for example a move, a new rent, an inheritance or entering a care home (Art. 24 ELV). Benefits received unlawfully must be repaid.',
      },
      {
        frage: 'What else do EL bring?',
        antwort:
          'People receiving annual EL to the AHV or IV are exempt from the radio and television fee; the exemption is requested from the collection agency with the confirmation from the EL office. The amount for the health insurance premium included in the calculation goes directly to the health insurer. If in doubt, ask the EL office.',
      },
    ],
    quellen: ['ahvMerkblattEL', 'bsvEL'],
  },

  // ─── Unemployment (16.11.2026) ────────────────────────────────────────────
  // German abbreviations as on the other English pages; RAV kept with its English gloss.
  {
    pfad: 'arbeitslosigkeit',
    titel: 'Unemployed: what unemployment insurance pays',
    beschreibung:
      'Who is entitled to unemployment benefits, why registering with the RAV early matters, and what comes after benefits run out. An overview without figures.',
    brotkrume: 'Unemployment',
    vorspann:
      'Unemployment insurance (Arbeitslosenversicherung, ALV) is compulsory for employees: anyone who works pays contributions on their salary, and anyone who loses their job receives, under certain conditions, a daily allowance that replaces part of the salary. It is governed by the Unemployment Insurance Act (AVIG) and applies in the same way throughout Switzerland. The cantons run the regional employment centres (RAV).',
    abschnitte: [
      {
        titel: 'Who is entitled to benefits',
        absaetze: [
          'You are entitled to unemployment benefits if, among other things, you are fully or partly unemployed, have suffered a loss of work that counts, live in Switzerland, have not yet reached reference age and do not receive an AHV old-age pension, have enough contribution time or are exempt from it, are available for placement and meet the control requirements (Art. 8 AVIG). Drawing the AHV pension early therefore ends the entitlement.',
          'Contribution time means: during a certain period before unemployment, you worked long enough as an employee and paid contributions (Art. 13 AVIG). Anyone who was not employed during that period because of education, illness, accident or maternity, or who has to look for work after a separation, divorce or the death of their spouse or registered partner, may be exempt from the contribution requirement (Art. 14 AVIG).',
          'Self-employed people are not insured against unemployment for their self-employed activity; self-employment does not count as contribution time. Without a Swiss passport, being available for placement includes being allowed to work in Switzerland (Art. 15 AVIG). Seek advice on questions about your permit.',
        ],
      },
      {
        titel: 'Register with the RAV, and early',
        absaetze: [
          'Benefits are paid at the earliest from the day you register, not retroactively. Register therefore at the latest on the first day for which you claim benefits with the responsible regional employment centre (RAV), online at arbeit.swiss or in person (Art. 10 and 17 AVIG).',
          'Already during the notice period you must look for a new job and record your efforts. If they are missing or insufficient, there are suspension days, that is, days without benefits (Art. 17 and 30 AVIG).',
          'After registering, benefits generally start only after a few waiting days; how many depends on your previous income and on maintenance obligations towards children. A special waiting period may apply to people exempt from the contribution requirement (Art. 18 AVIG).',
        ],
      },
      {
        titel: 'The daily allowance replaces part of the salary',
        absaetze: [
          'The daily allowance is based on the <strong>insured earnings</strong>, that is, your previous salary up to a statutory ceiling (Art. 23 AVIG). Part of it is paid out; the share is higher if you have maintenance obligations towards children, had a low salary or receive an IV pension above a certain degree of disability (Art. 22 AVIG).',
          'The maximum number of daily allowances depends on contribution time and age; they are paid within a framework period (Art. 9 and 27 AVIG). We deliberately do not state rates or maximum numbers here. Your unemployment fund calculates them bindingly.',
          'As with a salary, contributions are deducted from the allowance, for example for the AHV (Art. 22a AVIG). It is replacement income and is taxed like a salary (Art. 23 let. a DBG).',
        ],
      },
      {
        titel: 'Interim earnings and suitable work',
        absaetze: [
          'If you earn something while unemployed, it counts as interim earnings. If they are lower than your insured earnings, the unemployment fund makes up part of the difference; together you usually receive more than the allowance alone. At least the usual local pay for this work is counted as salary (Art. 24 AVIG).',
          'In principle you must accept any suitable work. A job is not suitable, for example, if it does not meet the usual local and professional conditions, is not appropriate to your age, personal circumstances or health, or requires a very long commute (Art. 16 AVIG).',
          'Anyone who refuses a suitable job or quits their own job without a compelling reason is suspended: depending on the degree of fault, there are no benefits for a period of time (Art. 30 AVIG). Seek advice before quitting yourself.',
        ],
      },
      {
        titel: 'When the benefits run out',
        absaetze: [
          'Your benefits have run out (Aussteuerung) when you have drawn all daily allowances or your framework period has expired without a new one being opened. The public employment service remains open and free of charge (Art. 26 and 27 AVG). Anyone who builds up enough contribution time again can acquire a new entitlement (Art. 9 and 13 AVIG).',
          'After that, social assistance and premium reduction may come into question. Anyone whose benefits run out at sixty or later may, under further conditions, receive bridging benefits; they are applied for at the EL office of the canton of residence (Art. 3, 5 and 19 ÜLG).',
          'With the last allowance, accident insurance through unemployment insurance also ends, after a short extension. Tell your health insurer in good time that it must cover accidents again; it then pays as for illness, with deductible and co-payment (Art. 3 para. 2 UVG, Art. 8 and 10 KVG). Check with the AHV compensation fund whether you must pay contributions as a non-employed person so that no contribution gap arises (Art. 10 AHVG).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Do I get benefits if I quit my job myself?',
        antwort:
          'Yes, but usually only after a suspension: anyone who quits without being assured of a new job receives no benefits for a period of time. This usually counts as serious fault, the most serious level, with 31 to 60 days of suspension. The exception is if staying in the job could not reasonably be expected (Art. 30 AVIG, Art. 44 and 45 AVIV). Seek advice beforehand.',
      },
      {
        frage: 'Can I register before my job ends?',
        antwort:
          'Yes, and it makes sense. You must register at the latest on the first day for which you claim benefits (Art. 17 AVIG). Job search efforts are already required for the notice period.',
      },
      {
        frage: 'Am I insured against accidents while unemployed?',
        antwort:
          'Yes, as long as you receive benefits you are insured against accidents through unemployment insurance (Art. 1a UVG). After that, this cover ends following a short extension. Tell your health insurer that it must cover accidents again; it then pays as for illness, with deductible and co-payment.',
      },
      {
        frage: 'What happens to my pension fund?',
        antwort:
          'When you leave, you must tell the pension fund which vested benefits account the assets should go to until you have a new job (Art. 4 FZG). While you receive benefits, you usually remain covered in occupational pension provision for the risks of death and disability (Art. 2 para. 3 BVG); as a rule you do not save for old age during this time. Anyone who loses their job after their fifty-eighth birthday may, under certain conditions, stay in their pension fund (Art. 47a BVG).',
      },
      {
        frage: 'May I go on holiday while unemployed?',
        antwort:
          'Yes, to a limited extent: you are entitled to control-free days, which you must report to the RAV in advance (Art. 27 AVIV). Your RAV will tell you how many you have.',
      },
    ],
    quellen: ['arbeitSwiss', 'fedlexAvig', 'fedlexAviv'],
  },

  // ─── Scholarships (10.12.2026) ────────────────────────────────────────────
  // Konkordat = scholarship concordat (EDK) · Stipendium = scholarship (grant) · Darlehen = study loan ·
  // Ausbildungszulage = education allowance (FamZG) · AHVV · KVG as in the original.
  // No franc amounts: they appear only in the German original (`zahlen`).
  {
    pfad: 'stipendien',
    titel: 'Scholarships: money for education and training',
    karteTitel: 'In the app, two questions show whether an application may be worthwhile.',
    beschreibung:
      'Who can get a scholarship, which canton is responsible and how a scholarship differs from a loan. With the minimum rules the cantons agreed on.',
    brotkrume: 'Scholarships',
    vorspann:
      'If the family’s money is not enough for an education or training, the cantons help with education grants: <strong>scholarships</strong>, which you do not pay back, and <strong>loans</strong>, which you do. Every canton has its own law. Twenty-two cantons have agreed on common minimum rules in a concordat of the Swiss Conference of Cantonal Ministers of Education (EDK); <strong>Appenzell Innerrhoden, Nidwalden, Solothurn and Schwyz</strong> are not part of it. The rules on this page therefore apply to the concordat cantons; according to the EDK, the others also apply many of them.',
    abschnitte: [
      {
        titel: 'Who can get a scholarship',
        absaetze: [
          'Scholarships are granted when the means of the person in training, their parents and others legally required to contribute are not enough (concordat Art. 3). The following can apply: Swiss citizens living in Switzerland; foreign nationals with a settlement permit (C); recognised refugees and stateless persons living in Switzerland; and EU or EFTA citizens insofar as they are treated like Swiss citizens under the agreements with the EU and EFTA. Swiss citizens whose parents live abroad can also apply for a programme in Switzerland, subject to conditions. With a residence permit (B), you can apply only once you have been entitled to stay in Switzerland for five years (concordat Art. 5 para. 1).',
          'If you are in Switzerland only for your education, you do not receive a cantonal scholarship (concordat Art. 5 para. 2).',
        ],
      },
      {
        titel: 'Which canton is responsible',
        absaetze: [
          'You apply to the canton of your <strong>domicile for scholarship purposes</strong> (concordat Art. 5 para. 3). As a rule, this is the canton where your parents live, not the canton where you study (concordat Art. 6 para. 1 lit. a).',
          'If, after a first vocational qualification, you lived in a canton for at least two years and supported yourself from your own work, that canton is responsible (concordat Art. 6 para. 1 lit. d). Four years of financial independence through your own work count like a completed first qualification; running a household with children or people needing care, military and civilian service, and unemployment also count as work (concordat Art. 7).',
          'If the parents of Swiss citizens live abroad, the canton of origin is responsible; for recognised refugees and stateless persons whose parents live abroad, their own domicile counts (concordat Art. 6 para. 1 lit. b and c). If the parents live in different cantons, what usually decides is who has parental responsibility or with whom you mainly live (concordat Art. 6 para. 2). The EDK lists the scholarship offices of all cantons.',
        ],
      },
      {
        titel: 'Which programmes count',
        absaetze: [
          'As a minimum rule, the concordat cantons support the first recognised programme at upper-secondary level, that is an apprenticeship, Gymnasium or specialised upper-secondary school, and at tertiary level, that is a university or higher vocational education, as well as bridging programmes (concordat Art. 8 para. 1, Art. 9, Art. 10 para. 1). At tertiary level, entitlement extends at least to the bachelor’s degree or a consecutive master’s; studies after a higher vocational qualification also count (concordat Art. 8 paras. 2 and 3).',
          'For a second programme or further training, the cantons <strong>may</strong> grant scholarships but do not have to (concordat Art. 10 para. 2). A canton may also support other programmes (concordat Art. 9 para. 3).',
          'Scholarships are not a reward for good grades: you need to meet the admission and progression requirements of your programme (concordat Art. 11). You choose your field and place of study freely; if the programme you choose is not the cheapest, the canton may reduce the grant appropriately (concordat Art. 14 paras. 1 and 3).',
        ],
      },
      {
        titel: 'Scholarship or loan, how much, how long',
        absaetze: [
          'You do not have to pay back a <strong>scholarship</strong>; you do have to pay back a <strong>loan</strong> (concordat Art. 12 para. 1). For studies, part of the grant may be paid as a loan, but the scholarship should make up at least two thirds (concordat Art. 15 para. 4).',
          'The canton works out the amount from a budget: costs of education and living, minus what you and your parents can reasonably contribute; an apprentice’s wage may be counted (concordat Art. 17, Art. 18 para. 1). The concordat sets a lowest permitted maximum amount that every concordat canton must be able to grant, with an extra amount for each child the person in training supports (concordat Art. 15 paras. 1 and 2). These are minimum rules for cantonal law, not amounts anyone receives automatically.',
          'Scholarships are paid for the whole programme, for programmes lasting several years up to two semesters beyond the standard duration. Changing programme once does not cost you the entitlement (concordat Art. 13). If you have to study part-time for social, family or health reasons, the period is extended (concordat Art. 16 para. 2).',
        ],
      },
      {
        titel: 'During an apprenticeship: wage, allowance, scholarship, premium',
        absaetze: [
          'During the apprenticeship, your parents receive an <strong>education allowance</strong> instead of the child allowance, until the end of the training, at the latest until the end of the month in which you turn twenty-five (FamZG Art. 3 para. 1 lit. b). The Confederation sets the minimum (FamZG Art. 5 para. 2), and the cantons may provide for more (FamZG Art. 3 para. 2); the cantonal atlas shows the amount in your canton. If your own average monthly earnings are higher than the maximum full monthly AHV old-age pension, you no longer count as being in education and the allowance stops (AHVV Art. 49bis para. 3, FamZV Art. 1).',
          'If the money is still not enough, you can apply for a scholarship; the apprentice’s wage may be counted in the budget (concordat Art. 18 para. 1 lit. a).',
          'For lower and middle incomes, the canton reduces the health insurance premium: for children by at least four fifths, for young adults in education by at least half (KVG Art. 65 para. 1bis).',
        ],
      },
      {
        titel: 'If the canton says no',
        absaetze: [
          'First read why the canton refused and by when you can challenge the decision. This is set by the canton, and the deadline can be short. Look at the end of the decision; if it says nothing, ask the scholarship office straight away.',
          'Private foundations and funds can help further; many scholarship offices know such addresses. The app contains a list of directories, free and paid ones shown separately.',
          'Social assistance supplements other entitlements such as scholarships. If you do not have enough to live on now, do not wait for the scholarship decision; contact the social services of your commune straight away. The page on social assistance explains how it works.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Do I have to pay back a scholarship?',
        antwort:
          'A scholarship no, a loan yes (concordat Art. 12 para. 1). Whether your canton has exceptions is set out in its law; the scholarship office can tell you.',
      },
      {
        frage: 'I am over thirty. Am I too old?',
        antwort:
          'Not necessarily. In the concordat cantons, the age limit for scholarships may not be lower than 35 at the start of the programme; for loans, the cantons set it freely (concordat Art. 12 paras. 2 and 3). In Appenzell Innerrhoden, Nidwalden, Solothurn and Schwyz this minimum rule does not apply; ask the scholarship office there.',
      },
      {
        frage: 'Does my parents’ income count even if I have moved out?',
        antwort:
          'As a rule, yes. The canton may partly disregard it if you are twenty-five, have completed a first qualification and supported yourself from your own work for two years before the new programme (concordat Art. 19).',
      },
      {
        frage: 'May I work alongside my studies?',
        antwort:
          'Yes. A certain income is possible without a reduction. The grant may be reduced because of extra earnings if the scholarship and other income exceed the recognised costs; the canton may in any case count a small own contribution (concordat Art. 18 para. 1 lit. a and para. 3).',
      },
      {
        frage: 'I changed programme. What now?',
        antwort:
          'Changing once does not cost you the entitlement. How long you continue to receive scholarships depends on the new programme; the canton may deduct the time spent on the first one (concordat Art. 13 para. 2).',
      },
      {
        frage: 'Are there scholarships for studying abroad?',
        antwort:
          'That is possible. You must in principle also meet the admission requirements for an equivalent programme in Switzerland (concordat Art. 14 para. 2).',
      },
    ],
    quellen: ['edkKonkordat', 'edkStipendien', 'edkKurzinfo', 'fedlexFamzg', 'fedlexFamzv', 'fedlexAhvvArt49bis', 'fedlexKvgArt65'],
  },
  // ─── AHV and retirement (16.11.2026) ──────────────────────────────────────
  // German abbreviations as on the other English pages; terms follow leaflet 3.04 in English
  // (“reference age”, “early withdrawal”, “deferral”).
  {
    pfad: 'ahv-pensionierung',
    titel: 'AHV and retirement — an orientation',
    beschreibung:
      'How the three pillars fit together, what determines the AHV pension, why you have to apply for it, and what early withdrawal and deferral mean. No figures.',
    brotkrume: 'AHV and retirement',
    vorspann:
      'Old-age and survivors’ insurance (AHV) is the first pillar of Swiss retirement provision and compulsory for everyone who lives or works here. How high the pension will be is decided over many years: by contribution years, earnings, and credits for raising children and caring for relatives. And it does not come by itself: you have to apply for it.',
    abschnitte: [
      {
        titel: 'Three pillars with different tasks',
        absaetze: [
          'Retirement provision rests on three pillars (Art. 111 BV). The <strong>AHV</strong> is the first: its pensions are meant to cover basic living needs appropriately (Art. 112 BV). If they are not enough, supplementary benefits are added (Art. 112a BV).',
          'The <strong>pension fund</strong>, occupational pension provision, is compulsory for employees above a minimum salary. Together with the AHV, it is meant to allow you to maintain your previous standard of living in an appropriate way (Art. 113 BV).',
          'The <strong>third pillar</strong> is voluntary. Payments into pillar 3a can be deducted from taxable income; but only people with earned income can pay in (Art. 7 BVV 3).',
        ],
      },
      {
        titel: 'What determines the pension, and why gaps matter',
        absaetze: [
          'The amount of the AHV pension depends on the countable <strong>contribution years</strong>, <strong>earned income</strong> and <strong>credits for child-raising and care</strong> (Art. 29bis AHVG). You receive a full pension if you always met the contribution obligation from the year after your twentieth birthday until the year before reference age. If a contribution year is missing, the pension is usually reduced, for life (Art. 29ter and 38 AHVG).',
          'People without earned income must also pay contributions, for example while studying, after unemployment benefits have run out or in early retirement (Art. 10 AHVG). For married people without earned income, contributions count as paid if the spouse pays at least twice the minimum contribution (Art. 3 para. 3 AHVG). Missing contributions can only be paid in arrears for a limited period (Art. 16 AHVG).',
          'An extract from your individual account (IK), which you can request from your compensation fund, shows whether you have gaps (Art. 141 AHVV). Older gaps can no longer be closed (Art. 16 AHVG).',
        ],
      },
      {
        titel: 'The pension does not come by itself',
        absaetze: [
          'You must apply for the AHV pension yourself, ideally a few months before reference age. The responsible office is the compensation fund that last received your contributions; if you paid none, the cantonal compensation fund of your canton of residence (leaflet 3.01).',
          'Entitlement begins on the first day of the month after you reach reference age and ends on the person’s death (Art. 21 para. 2 AHVG). The reference age is the same for women and men; transitional rules apply to women of the transitional generation.',
          'Anyone receiving an old-age pension in December also receives a thirteenth old-age pension equal to one twelfth of the annual old-age pension. Survivors’, disability and children’s pensions are still paid only twelve times (leaflet 3.01).',
        ],
      },
      {
        titel: 'Drawing earlier or later',
        absaetze: [
          'The pension can be drawn <strong>early</strong>, in full or in part, at the earliest from your sixty-third birthday, earlier for women of the transitional generation. The early part is reduced for life, including beyond reference age (Art. 40 and 40a AHVG). There are no children’s pensions during early withdrawal. You must apply for early withdrawal at the latest in the month before the desired start; it cannot be done retroactively (leaflet 3.04).',
          'You can also <strong>defer</strong> the pension, in full or in part, by at least one and at most five years; it is then increased for life (Art. 39 AHVG). You declare the deferral at the latest one year after reaching reference age, otherwise the pension is paid without an increase (Art. 55quater AHVV).',
          'Early withdrawal can have consequences that are not obvious: anyone who is unemployed loses entitlement to unemployment benefits by drawing early, and so does anyone receiving bridging benefits (Art. 8 AVIG, Art. 5 para. 3 ÜLG). Seek advice from your compensation fund beforehand.',
        ],
      },
      {
        titel: 'What else you may be entitled to in old age',
        absaetze: [
          'If pensions and assets are not enough for the bare necessities, <strong>supplementary benefits</strong> come into question. They are a legal entitlement, not social assistance.',
          'Anyone who draws the full old-age pension or receives supplementary benefits, lives in Switzerland and permanently depends on other people’s help in daily life, for example to dress, wash or eat, can receive a <strong>helplessness allowance</strong> from the AHV if the helplessness has lasted without interruption for at least six months and there is no entitlement to a helplessness allowance from accident or military insurance. It does not depend on income or assets (Art. 43bis AHVG, leaflet 3.01).',
          'With the <strong>pension fund</strong>, you choose between a pension and a lump sum. By law you can take a quarter as a lump sum, more only if the fund’s regulations allow it; married people need written consent (Art. 37 and 37a BVG). The deadline for choosing is in the regulations; once the lump sum has been paid out, it cannot be undone. Ask your pension fund early; for tax questions, your canton’s tax administration can help.',
        ],
      },
    ],
    faq: [
      {
        frage: 'How high will my AHV pension be?',
        antwort:
          'That depends on your contribution years, your earnings and your credits. As a rule, the pension can only be calculated bindingly when you reach reference age (leaflet 3.01). You can request an advance calculation from your compensation fund.',
      },
      {
        frage: 'What applies to married couples?',
        antwort:
          'Income from the years of marriage is split and credited half to each spouse, among other cases as soon as both are entitled to a pension and on divorce. The two pensions of a married couple are capped together; the cap no longer applies, among other cases, if the joint household was dissolved by a court (leaflet 3.01).',
      },
      {
        frage: 'I have also worked abroad. What now?',
        antwort:
          'Periods abroad are usually missing in the Swiss AHV, but they can lead to a pension in the other country. With insurance periods in an EU or EFTA state, a single application in your country of residence starts the procedure in all states involved (leaflet 3.01).',
      },
      {
        frage: 'Do I get a survivor’s pension as an unmarried partner?',
        antwort:
          'An AHV widow’s or widower’s pension exists only after a marriage or registered partnership and only under further conditions. For couples without marriage or registered partnership, the AHV provides no survivor’s pension. Children may receive an orphan’s pension (Art. 23 and 25 AHVG). At the pension fund, the regulations may provide a benefit for partners.',
      },
      {
        frage: 'Do I still have to pay AHV contributions after retiring?',
        antwort:
          'Anyone who keeps working after reference age keeps paying contributions. Under certain conditions, the pension can then be recalculated. Anyone who draws the pension early and no longer works remains liable to contribute as a non-employed person until reference age (Art. 10 AHVG).',
      },
    ],
    quellen: ['ahvMerkblatt', 'ahvMerkblattFlex'],
  },

  // ─── Pension provision: the three pillars (07.12.2026) ────────────────────
  // 🛑 Mit Sorgfalt gebaut, nicht geprüft. German abbreviations as on the other English pages
  // (BV, BVG, FZG, FZV, BVV 2, BVV 3, WEFV, DBG, StHG); ZGB as “Civil Code” like elsewhere here.
  {
    pfad: 'drei-saeulen',
    titel: 'Pension provision: the three pillars',
    beschreibung:
      'How the AHV, the pension fund and pillar 3a fit together, what happens to the money when you change jobs and what you have to do yourself. No amounts.',
    brotkrume: 'The three pillars',
    vorspann:
      'Besides the AHV, the first pillar, there are two more: the pension fund as the second pillar and the voluntary pillar 3a as the third. In both, money you are entitled to builds up over the years. But it can be left lying or forgotten, for example after a change of job. This page shows how the three pillars fit together and at which points you need to act yourself.',
    abschnitte: [
      {
        titel: 'Three pillars, three tasks',
        absaetze: [
          'Old-age, survivors’ and disability provision rests on three pillars (Art. 111 para. 1 BV). The <strong>AHV</strong> is meant to cover basic living needs appropriately, that is, the bare necessities (Art. 112 para. 2 let. b BV). Together with the AHV, the <strong>pension fund</strong> is meant to allow you to maintain your previous standard of living in an appropriate way (Art. 113 para. 2 let. a BV). The <strong>third pillar</strong> is voluntary; the Confederation and the cantons encourage this personal saving through taxes (Art. 111 para. 4 BV). It is pillar 3a that receives tax advantages.',
          'How the AHV pension comes about, why contribution gaps matter and how to apply for the pension is explained on the page AHV and retirement. It also explains what the <strong>reference age</strong> is: the age from which the AHV pension starts without reduction. This page goes on to the pension fund and pillar 3a.',
        ],
      },
      {
        titel: 'Who is in a pension fund, and what the pension certificate tells you',
        absaetze: [
          'Employees whose salary with one employer is above the <strong>entry threshold</strong> are compulsorily insured in a pension fund (Art. 2 para. 1 BVG). Death and disability are insured from 1 January after the seventeenth birthday, old age from 1 January after the twenty-fourth birthday (Art. 7 para. 1 BVG). Exceptions include short fixed-term jobs and a side job alongside an insured main occupation (Art. 1j BVV 2).',
          'It is not your whole salary that is insured, but the <strong>coordinated salary</strong>: the part of the salary that the law requires to be insured as a minimum (Art. 8 BVG). Many pension funds insure more; what applies to you is set out in your fund’s regulations.',
          'If you have several jobs and earn below the threshold in each, you may be able to insure yourself voluntarily (Art. 46 BVG). Self-employed people are not compulsorily insured but can insure themselves voluntarily (Art. 4 and 44 BVG).',
          'The fund must inform you every year, among other things about your benefit entitlements, the coordinated salary, the contribution rate and your retirement assets (Art. 86b para. 1 let. a BVG). This document is usually called the <strong>pension certificate</strong>. It shows you, for example, how much your retirement assets are and often also whether a buy-in is possible.',
        ],
      },
      {
        titel: 'Changing or losing your job: what happens to the money',
        absaetze: [
          'If you leave a pension fund, you receive a <strong>vested benefit</strong>, that is, the assets you have saved (Art. 2 para. 1 FZG). If you join a new pension fund, it is transferred there (Art. 3 para. 1 FZG).',
          'If there is no new fund, you must tell the old one where the money should go (Art. 4 para. 1 FZG): to a <strong>vested benefits account</strong>, a savings account only for this money, or into a vested benefits policy (Art. 10 para. 1 FZV). Without your notice, the fund transfers the money no earlier than six months and no later than two years after you leave to the <strong>Substitute Pension Fund</strong>, the Stiftung Auffangeinrichtung BVG (Art. 4 para. 2 FZG). If you later join a pension fund again, you must report this so that your vested benefits are transferred there (Art. 4 para. 2bis FZG).',
          'If you are unemployed and receive daily allowances, you are insured against death and disability through the Substitute Pension Fund, provided the insured daily wage is above a statutory threshold (Art. 2 para. 3 and Art. 60 para. 2 let. e BVG; Ordinance on Compulsory Occupational Pension Provision for Unemployed Persons, Art. 1 para. 1). Nothing is credited for old age during this time; your existing assets stay in the vested benefits account and earn interest. Retirement provision can be continued voluntarily (Art. 47 para. 1 BVG).',
          'If you leave the pension fund after your fifty-eighth birthday because your employer terminated your employment, you can ask to remain insured with your previous fund. The regulations may allow this from your fifty-fifth birthday (Art. 47a paras. 1 and 7 BVG).',
          'If you have lost track of old accounts, the <strong>Central Office 2nd Pillar</strong> can help. It collects reports from pension funds and vested benefits institutions and gives you information on request (Art. 24a and 24d para. 4 FZG).',
        ],
      },
      {
        titel: 'Buying into the pension fund, and home ownership',
        absaetze: [
          'If you are short of the full benefits under the regulations, you can make a <strong>buy-in</strong> to the pension fund (Art. 9 para. 2 FZG, Art. 79b para. 1 BVG). Buy-ins can be deducted from taxable income (Art. 33 para. 1 let. d DBG, Art. 9 para. 2 let. d StHG). What you have bought in may not be withdrawn as a lump sum for the following three years (Art. 79b para. 3 BVG).',
          'For an <strong>owner-occupied home</strong>, you can withdraw money from the pension fund early or pledge it (Art. 30b and 30c BVG). An early withdrawal is possible up to three years before entitlement to retirement benefits (Art. 30c para. 1 BVG) and at most every five years (Art. 5 para. 3 WEFV). If you are married or in a registered partnership, your spouse’s or partner’s written consent is required (Art. 30c para. 5 BVG).',
          'An early withdrawal reduces later benefits and is taxed; the fund must point this out to you (Art. 11 WEFV). It offers or arranges supplementary insurance for disability and death (Art. 30c para. 4 BVG); you bear the costs (Art. 17 WEFV).',
          'If you have withdrawn money for home ownership, you can only make voluntary buy-ins again once you have repaid the early withdrawal (Art. 79b para. 3 BVG). Exceptions: if repayment is no longer permitted and the regulations allow the buy-in (Art. 60d BVV 2), and if you buy back what was transferred in a divorce (Art. 79b para. 4 BVG).',
        ],
      },
      {
        titel: 'Pillar 3a: who can pay in, and when you can access the money',
        absaetze: [
          'Employees and self-employed people with earned income can pay into pillar 3a (Art. 7 para. 1 BVV 3). If you have a pension fund, you can pay in up to a fixed maximum amount each year. If you do not, you can usually pay in more, but at most a share of your earned income; with a small income this can be less (Art. 7 para. 1 let. a and b BVV 3). The maximum amounts are adjusted from time to time; the Federal Social Insurance Office publishes the current ones. Payments can be deducted from taxable income (Art. 33 para. 1 let. e DBG, Art. 9 para. 2 let. e StHG).',
          'If you keep working after reference age, you can continue paying in for at most five more years (Art. 7 para. 3 BVV 3).',
          'If you did not pay in the full amount in a given year, you can make up for it under certain conditions. This goes back up to ten years, but only for years in which you had earned income and could have paid in. You must pay the full amount in the current year and submit a written application. If you have already drawn the pillar 3a retirement benefit, it is no longer possible (Art. 7a and 7b BVV 3). Only gaps from the year two thousand and twenty-five onwards can be made up (transitional provision of the BVV 3 for this amendment).',
          'The money is paid out no earlier than five years before reference age. It becomes due at reference age, or up to five years later if you are still in gainful employment (Art. 3 para. 1 BVV 3).',
          'Earlier withdrawal is only possible for one of these reasons. First: you receive a full disability pension from the IV and have not insured the disability risk. Second: you leave Switzerland for good. Third: you become self-employed and are no longer compulsorily insured. Fourth: your assets are very small. Fifth: you switch to a different self-employed activity. Sixth: you need the money for an owner-occupied home, including to repay a mortgage; this is possible at most every five years (Art. 3 paras. 2–4 BVV 3). For married people, an early withdrawal requires written consent (Art. 3 para. 6 BVV 3). For a buy-in to the pension fund, you can transfer the money there (Art. 3a para. 1 let. a BVV 3).',
        ],
      },
      {
        titel: 'Pension or lump sum, earlier or later, and what tax makes of it',
        absaetze: [
          'Pensions from the pension fund and pillar 3a are income. They are taxed together with your other income (Art. 22 para. 1 DBG, Art. 7 para. 1 StHG).',
          'A lump sum is taxed separately from other income, for the year of payment; at federal level at one fifth of the ordinary rate (Art. 38 DBG). The cantons also tax it on its own (Art. 11 para. 3 StHG); each canton decides how much (Art. 1 para. 3 StHG).',
          'With the pension fund, you can ask for a quarter of your retirement assets as a lump sum; more only if the regulations provide for it (Art. 37 para. 2 and para. 4 let. a BVG). The regulations may set a deadline by which you must give notice of a lump-sum withdrawal (Art. 37 para. 4 let. b BVG). If you are married or in a registered partnership, your spouse’s or partner’s written consent is required (Art. 37a para. 1 BVG). A lump sum can be drawn in at most three steps (Art. 13a para. 2 BVG).',
          'By law, you can draw the pension fund’s retirement benefit early from your sixty-third birthday and defer it until your seventieth (Art. 13 para. 2 BVG); the regulations can usually allow it from your fifty-eighth birthday (Art. 1i BVV 2). Money in a vested benefits account is paid out no earlier than five years before reference age (Art. 16 para. 1 FZV). Once a lump sum has been paid out, it cannot be undone. Ask your pension fund early by when you have to decide; for tax questions, your canton’s tax administration can help.',
        ],
      },
    ],
    faq: [
      {
        frage: 'How do I find forgotten money from a former pension fund?',
        antwort:
          'Ask the Central Office 2nd Pillar. It is part of the BVG Guarantee Fund and tells you with which pension funds or vested benefits institutions assets are registered in your name (Art. 24d para. 4 FZG). You then claim the money from that institution; the Central Office itself does not manage any money. The link is below under sources.',
      },
      {
        frage: 'I am self-employed. Do I have a pension fund?',
        antwort:
          'No, not compulsorily. But you can insure yourself voluntarily: with the pension institution of your profession or of your employees, and if that is not possible, with the Substitute Pension Fund (Art. 4 para. 1 and 44 BVG). If you have no pension fund, a separate limit applies for pillar 3a: a share of your earned income, up to a higher maximum amount. With a small income this can be less than for employees with a pension fund (Art. 7 para. 1 let. b BVV 3).',
      },
      {
        frage: 'What happens to the pension fund in a divorce?',
        antwort:
          'What both spouses saved in occupational pension provision during the marriage up to the start of divorce proceedings is in principle split in half, including assets in vested benefits accounts and early withdrawals for home ownership (Art. 122 and 123 para. 1 Civil Code). There are exceptions, and under certain conditions the spouses or the court may depart from this (Art. 123 para. 2 and 124b Civil Code). If someone is already receiving an old-age or disability pension, other rules apply (Art. 124 and 124a Civil Code). Pillar 3a is not split this way; depending on the marital property regime it is taken into account when the assets are divided, and the court can transfer assets (Art. 4 para. 3 BVV 3).',
      },
      {
        frage: 'I am moving abroad. Can I take the money with me?',
        antwort:
          'If you leave Switzerland for good, you can have the vested benefit paid out in cash; married people need written consent (Art. 5 para. 1 let. a and para. 2 FZG). If you move to an EU or EFTA state and remain compulsorily insured there, you cannot withdraw the statutory minimum part of your retirement assets in cash; it stays in a vested benefits account in Switzerland. For Liechtenstein, living there is already enough (Art. 25f FZG). You can withdraw pillar 3a when you leave for good, with written consent if you are married (Art. 3 para. 2 let. d and para. 6 BVV 3).',
      },
      {
        frage: 'What happens to the money when I die?',
        antwort:
          'The pension fund pays benefits to survivors, such as a spouse and children (Art. 18–22 BVG). Unmarried partners only receive something if the regulations provide for it (Art. 20a BVG). For pillar 3a, the law sets out who receives the money and in what order. You can adjust this within limits (Art. 2 BVV 3).',
      },
    ],
    quellen: ['bsvBvg', 'bsvSaeule3a', 'zentralstelle2Saeule', 'auffangeinrichtung'],
  },

  // ─── Ill or injured (06.12.2026) ──────────────────────────────────────────
  // German abbreviations as on the other English pages; no rates or amounts, as for unemployment.
  {
    pfad: 'krank-oder-verunfallt',
    titel: 'Ill or injured: who pays for what',
    beschreibung:
      'When accident insurance pays and when health insurance pays, what happens to your salary, and what disability insurance (IV) does if it takes longer.',
    brotkrume: 'Ill or injured',
    vorspann:
      'Whether something is an accident or an illness sounds like a formality. In Switzerland it decides which insurance pays, whether you bear part of the costs yourself and what happens to your salary. Accident insurance is governed by the Accident Insurance Act (UVG), health insurance by the Health Insurance Act (KVG), and disability insurance (Invalidenversicherung, IV) by the IVG. Shared terms are defined in the General Part of Social Insurance Law (ATSG). These federal acts apply in the same way throughout Switzerland.',
    abschnitte: [
      {
        titel: 'Accident or illness: the difference matters',
        absaetze: [
          'For an accident, accident insurance usually pays; for an illness, your health insurer. That is why it helps to know what counts as an accident.',
          'An <strong>accident</strong> is a sudden, unintended harmful effect of an unusual external factor on the body that impairs health or leads to death (Art. 4 ATSG). Whether something was “unusual” is often exactly the point that is disputed.',
          'An <strong>illness</strong> is any impairment of physical, mental or psychological health that is not the result of an accident and that requires examination or treatment or makes you unable to work (Art. 3 para. 1 ATSG). One exception is an <strong>occupational disease</strong>: anyone who becomes ill through their work, for example through substances they work with, is often protected by accident insurance as for an accident. The proof required is strict: if the substances or types of work are on the Federal Council’s list, the illness must have been caused mainly by them; for other illnesses it must have been caused overwhelmingly by the work (Art. 9 para. 1 to 3 UVG).',
          'In between there is a list that surprises many people: accident insurance pays for bone fractures, dislocated joints, meniscus tears, muscle tears, pulled muscles, tendon tears, ligament injuries and eardrum injuries even without an accident in the narrow sense, provided they are not mainly due to wear and tear or illness (Art. 6 para. 2 UVG).',
          'Health insurance pays for illness, for maternity and for an accident if no accident insurance covers it (Art. 1a para. 2 KVG).',
        ],
      },
      {
        titel: 'After an accident: who is insured',
        absaetze: [
          'If you are employed, you are insured against accidents through your job. If you are not employed, or only for a few hours, you are insured through your health insurer.',
          'Employees are compulsorily insured against accidents (Art. 1a para. 1 let. a UVG). If you work for the same employer for at least 8 hours a week, this also applies in your free time (Art. 13 para. 1 UVV). Below that, accidents in your free time are not insured through your job, but the commute to work then counts as an occupational accident (Art. 7 para. 2 and 8 para. 2 UVG; Art. 13 para. 2 UVV).',
          'Anyone who receives unemployment benefits or meets the conditions for them is insured against accidents, usually with Suva, the public accident insurer (Art. 1a para. 1 let. b and 66 para. 3bis UVG). Anyone doing military service, civil protection service or civilian service is insured through military insurance, for illness and accident (Art. 1a para. 1 let. a and n MVG); accident insurance through the job is suspended during this time (Art. 3 para. 4 UVG).',
          'Anyone who is not employed, for example as a child, at school, as a student without a job, as a self-employed person or after retirement, is insured against accidents through their health insurer (Art. 1a para. 2 let. b KVG). You then bear part of the costs yourself, as for illness (Art. 64 para. 1 and 2 KVG); for children this share is smaller (Art. 64 para. 4 KVG). Self-employed people can take out voluntary insurance under the UVG (Art. 4 para. 1 UVG).',
          'If an accident needs medical treatment or makes you unable to work, report it immediately to your employer or directly to the insurer; your employer passes the report on (Art. 45 para. 1 and 2 UVG). If you are unemployed, report it to the unemployment insurance fund or to the insurer (Art. 45 para. 2bis UVG). For an accident recognised under the UVG there is no deductible and no co-payment as with health insurance: you are entitled to appropriate treatment of the consequences of the accident, in hospital in the general ward (Art. 10 para. 1 UVG). So a single room is not covered by compulsory accident insurance; supplementary insurance can cover it.',
          'If an injury comes back later or shows late effects, accident insurance pays in that case too, provided the link to the accident is established; stricter rules apply to anyone who already receives a disability pension (Art. 11 UVV). Our advice: keep the accident report and the medical reports even after you have recovered.',
        ],
      },
      {
        titel: 'For an illness: what health insurance pays',
        absaetze: [
          'Basic insurance pays for what is effective, appropriate and cost-effective, and the benefits are the same at every health insurer. You bear part of the costs yourself; how the deductible and co-payment work is explained on the page about health insurance.',
          'Basic insurance covers the services used to diagnose or treat an illness and its consequences (Art. 25 para. 1 KVG), if they are effective, appropriate and cost-effective (Art. 32 para. 1 KVG). It may not cover other services (Art. 34 para. 1 KVG). Which services these are exactly is set out in the federal Health Care Benefits Ordinance (Krankenpflege-Leistungsverordnung).',
          'Basic insurance pays for dental treatment only in narrow cases, for example for a serious, unavoidable disease of the masticatory system, because of a serious general illness, or after an accident for which no accident insurance pays (Art. 31 KVG).',
          'Anything beyond that, such as a single room in hospital, is covered at most by a voluntary supplementary insurance. There you must answer the health questions honestly and completely before signing up, and the insurer then decides whether and on what terms it accepts you (Art. 4 para. 1 and 2 VVG).',
          'Unless agreed otherwise, you owe the doctor’s bill yourself and claim the money back from your health insurer. If the insurer and the practice have agreed that the insurer pays directly, you receive a copy of the bill without having to ask, so that you can check it (Art. 42 para. 1 to 3 KVG). For a hospital stay, the insurer always pays its share directly (Art. 42 para. 2 KVG). That is why bills look different.',
        ],
      },
      {
        titel: 'If you cannot work: your salary',
        absaetze: [
          'For a while your employer keeps paying your salary, and after that a daily allowance, if there is one.',
          '<strong>For an illness:</strong> If the employment has lasted more than three months or was entered into for more than three months, your employer keeps paying your salary for a limited time: three weeks in the first year of service, and an appropriately longer time after that (Art. 324a para. 1 and 2 OR). How long that is is not set by law; it depends on court practice, the employment contract or a collective labour agreement. By written agreement or collective labour agreement, a daily sickness allowance insurance can apply instead, if it is at least equivalent (Art. 324a para. 4 OR). The law does not require such insurance (Art. 1a para. 1 and 67 para. 1 KVG). Whether you have one is stated in your employment contract or the collective labour agreement.',
          '<strong>After an accident:</strong> Accident insurance pays a daily allowance from the third day after the day of the accident (Art. 16 para. 2 UVG): if you are fully unable to work, a percentage of your insured earnings set by law; if you are partly unable to work, correspondingly less (Art. 17 para. 1 UVG). What counts is your last salary before the accident, up to a legal ceiling (Art. 15 para. 2 and 3 UVG). If you are unemployed, you receive as much as from the unemployment insurance fund (Art. 17 para. 2 UVG). For the waiting period until the daily allowance starts, your employer pays at least four fifths of your salary (Art. 324b para. 3 OR). If the daily allowance is less than four fifths of your salary, for example because of the ceiling, your employer pays the difference for the same limited time as for illness (Art. 324b para. 1 and 2 OR).',
          'If your child, your partner or another family member is ill, you may stay away from work on full pay to provide the necessary care: up to three days per case and at most ten days a year (Art. 329h OR).',
          'If you are fully or partly unable to work because of illness or accident through no fault of your own, your employer may not give you notice for a certain time after the probation period: 30 days in the first year of service, 90 days from the second to the fifth year, 180 days from the sixth year. Notice given during this time is not valid; if it was given before, the notice period is suspended and continues afterwards (Art. 336c para. 1 let. b and 2 OR). In this case, seek advice.',
          'You count as unable to work if you can no longer, fully or partly, do work that can reasonably be expected of you in your previous occupation. If it lasts a long time, what could reasonably be expected in another occupation also counts (Art. 6 ATSG). When you need a medical certificate is set by your employment contract, staff regulations or collective labour agreement.',
        ],
      },
      {
        titel: 'If it takes longer: disability insurance (IV)',
        absaetze: [
          'Register with the IV early. It first tries to keep you in working life and only then examines a pension.',
          'Anyone who is unable to work, or at risk of becoming so for a longer time, can report to the IV or be reported to it (Art. 3abis para. 2 IVG), including by relatives in the same household, the employer, the doctor, or the daily sickness allowance or accident insurer (Art. 3b para. 2 IVG). Whoever reports you must inform you beforehand (Art. 3b para. 3 IVG). <strong>This report does not replace registration:</strong> IV benefits, including a pension, are only paid once you register with the IV office using the form, and a pension starts six months after this registration at the earliest (Art. 29 para. 1 ATSG; Art. 29 para. 1 IVG). If the IV office asks you to register and you do not do so immediately, benefits can also be reduced or refused (Art. 3c para. 6 and 7b para. 2 let. a IVG).',
          'First come measures to help you restore, maintain or improve your ability to earn a living (Art. 8 para. 1 IVG). There is a pension only if that is not enough, if you were unable to work for one year without significant interruption, on average to at least a minimum degree set by law, and are afterwards disabled to at least a minimum degree set by law (Art. 28 para. 1 IVG), and at the earliest six months after registering, not after being reported (Art. 29 para. 1 IVG).',
          'The amount follows the degree of disability: above a certain degree the pension is full, below it a fraction is paid (Art. 28 para. 1 let. c and 28b para. 2 to 4 IVG).',
          'Before the IV decides, it sends you a preliminary decision. If you disagree, put forward your objections within 30 days (Art. 57a para. 3 IVG). There is no objection procedure against the ruling: you appeal directly to the cantonal insurance court within 30 days (Art. 69 para. 1 let. a IVG; Art. 60 para. 1 ATSG). Court proceedings cost a fee; if you have little money, you can apply for free legal representation (Art. 69 para. 1bis IVG; Art. 61 ATSG).',
          'Other benefits can run alongside. After an accident, accident insurance can pay its own disability pension, from a certain degree of disability, if the accident happened before reference age (Art. 18 para. 1 UVG). If you were insured with a pension fund, it pays disability benefits if you are disabled within the meaning of the IV to at least a minimum degree set by law and were insured with it when your inability to work began (Art. 23 let. a BVG). If your income is not enough, supplementary benefits to the IV, premium reduction and social assistance may come into question. These are entitlements, not favours.',
        ],
      },
    ],
    faq: [
      {
        frage: 'I twisted my knee while jogging, without falling. Does accident insurance pay?',
        antwort:
          'Possibly, yes. Meniscus, ligament and tendon tears are on the list in Art. 6 para. 2 UVG that accident insurance covers even without a fall, provided the injury is not mainly due to wear and tear or illness. Report it as an accident; the insurer will decide.',
      },
      {
        frage: 'My health insurer and the accident insurer are passing the bill back and forth. Who pays in the meantime?',
        antwort:
          'If it is disputed whether health, accident, military or disability insurance has to pay, you can ask your health insurer to pay provisionally for the treatment, and for a daily allowance if you have daily allowance insurance under the KVG with that insurer (Art. 70 para. 1 and 2 let. a ATSG). To do so, register with all the insurers that may be responsible (Art. 70 para. 3 ATSG).',
      },
      {
        frage: 'I work less than 8 hours a week. Am I insured in my free time?',
        antwort:
          'Not through your job (Art. 13 para. 1 UVV), but through your health insurer (Art. 1a para. 2 let. b KVG). Only someone who can show they are fully insured under the UVG can suspend accident cover with the health insurer (Art. 8 para. 1 KVG). So keep it included.',
      },
      {
        frage: 'What happens to my accident insurance if I lose my job?',
        antwort:
          'It does not end on your last working day, but at the end of the 31st day after the day on which your entitlement to at least half your salary ends (Art. 3 para. 2 UVG). With a special agreement it can be extended by up to six months (Art. 3 para. 3 UVG). If you then receive unemployment benefits, you are insured with Suva. Otherwise, your health insurer automatically covers accidents again (Art. 8 para. 2 KVG). You still have to tell it; if you do not, it can claim the premium share afterwards, plus default interest (Art. 10 para. 1 and 2 KVG).',
      },
      {
        frage: 'What does basic insurance pay if I fall ill abroad?',
        antwort:
          'If treatment becomes necessary during a temporary stay abroad and returning home is not reasonable, basic insurance covers it, but at most up to twice what it would pay in Switzerland (Art. 34 para. 2 KVG; Art. 36 para. 2 and 4 KVV). For EU and EFTA countries, special rules between countries also apply (Art. 36 para. 5 KVV). The deductible and co-payment also apply abroad. In countries with high medical prices in particular, that may not be enough; travel insurance can cover the rest. If you travel abroad in order to be treated, that is not an emergency.',
      },
      {
        frage: 'Someone else caused the accident. Do I have to deal with the other side myself?',
        antwort:
          'Not for what your insurance pays. It pays anyway and then claims the money back itself from the person responsible or their insurer; up to the amount of its benefits, your claims pass to it (Art. 72 para. 1 ATSG). Anything beyond that, such as your own share of the costs, damage to property or compensation for pain and suffering, you must claim yourself; seek advice on this.',
      },
      {
        frage: 'I injured myself recklessly in my free time. Does accident insurance still pay?',
        antwort:
          'It pays for the treatment. If you caused an accident in your free time through gross negligence, it reduces the daily allowances for the first two years; anyone who supports relatives loses at most half (Art. 37 para. 2 UVG). For a risky venture, meaning that you expose yourself to a particularly great danger without reasonable precautions, it reduces cash benefits such as the daily allowance and the pension by half and refuses them in particularly serious cases (Art. 39 UVG; Art. 50 UVV). Rescuing people is exempt from this. If in doubt, ask your insurer.',
      },
      {
        frage: 'Who can help me with the IV procedure?',
        antwort:
          'The IV office of your canton of residence can give you information. Advice centres for people with disabilities, such as Pro Infirmis, can also advise you; ask them about costs and whether they help with writing objections.',
      },
    ],
    quellen: ['ahvMerkblattUvg', 'ahvMerkblattIvRente', 'bsvIV'],
  },

  // ─── Debt, reminders and debt collection (06.12.2026) ─────────────────────
  // German abbreviations as on the other English pages (SchKG, OR, KVG, DBG, StGB, ZPO); the German
  // term stands in brackets where someone will meet it at the debt collection office.
  {
    pfad: 'schulden',
    titel: 'Debt, reminders, debt collection: what the stages mean',
    beschreibung:
      'What a reminder means, what a payment order is, which deadline counts, what remains after a seizure and where to find help. A calm orientation without amounts.',
    brotkrume: 'Debt and debt collection',
    vorspann:
      'In Switzerland, an unpaid bill does not end up in court overnight. There are stages: usually the bill and a reminder first, and only after that, perhaps, debt collection proceedings (Betreibung) at the debt collection office (Betreibungsamt). At every stage there are ways forward, and most of them stay open if you respond. This is governed by the Code of Obligations (OR) and the Federal Act on Debt Enforcement and Bankruptcy (SchKG); both apply throughout Switzerland.',
    quellenHinweis:
      'Maloja Plana has no connection with these bodies. The links do not imply any cooperation or endorsement. Not all of them are authorities: K-Tipp and SRF are media, Schuldenberatung Schweiz is an association of specialist counselling services. Their assessments are not official information.',
    abschnitte: [
      {
        titel: 'The reminder: a prompt, not yet debt collection',
        absaetze: [
          'A reminder is a prompt and puts you in default, but it is not yet debt collection proceedings. Debt collection proceedings only begin with the payment order (Zahlungsbefehl) from the debt collection office (Art. 38 para. 2 SchKG).',
          'If a bill is due, the reminder puts you in default (Verzug); if a fixed payment date was agreed, you are in default as soon as that day has passed (Art. 102 OR). From then on, the creditor may charge default interest (Art. 104 OR). The payment deadline on the reminder is set by the creditor, not by the law. If you get in touch within that deadline, you keep most options open.',
          'Check the amount, the invoice number and the service. If you have already paid, send the receipt; if something is wrong, dispute the claim in writing. Incidentally, a reminder is not required before debt collection proceedings: the request for debt collection only needs the information set out in the law (Art. 67 SchKG). The health insurer, however, must send a reminder first (Art. 64a para. 1 and 2 KVG).',
        ],
      },
      {
        titel: 'What may be added and what may not',
        absaetze: [
          'Default interest is allowed, but no default interest on default interest (Art. 104, 105 para. 3 OR). The Code of Obligations does not provide for a reminder fee; as a rule it is only owed if it was agreed in advance.',
          'According to K-Tipp and SRF Kassensturz, reminder and collection fees are as a rule only owed if they were agreed in advance. The creditor would have to prove any further damage (Art. 106 OR); in a dispute, a court decides. If a collection agency contacts you, it is worth asking for its power of attorney or the assignment of the claim. The costs of its representation before the debt collection office may not be passed on to you (Art. 27 para. 2 SchKG).',
          'Private claims usually become time-barred after ten years, rent as well as tradespeople’s and doctors’ bills after five (Art. 127, 128 OR). You must invoke the limitation period yourself (Art. 142 OR). A part payment, an acknowledgement or debt collection proceedings make it start again (Art. 135 OR); after a written acknowledgement of debt, the new period is always ten years (Art. 137 para. 2 OR). Taxes and arrears with the health insurer follow their own rules.',
        ],
      },
      {
        titel: 'Rent, health insurance, taxes, fines: fixed rules apply here',
        absaetze: [
          'For rent, health insurance, taxes and fines, the law sets its own deadlines and consequences. It is therefore worth looking at these bills first.',
          'Rent: if rent is in arrears, the landlord can set a payment deadline in writing and threaten termination; for residential and business premises, the deadline is at least thirty days (Art. 257d OR). Health insurance: after a reminder and a demand for payment with a grace period, the insurer must initiate debt collection proceedings. As long as arrears are outstanding, you can as a rule not change insurer (Art. 64a KVG).',
          'Taxes: for the direct federal tax, the collection authority can grant more time or instalments in cases of considerable hardship. A request for remission is only considered if it is submitted before a payment order is served (Art. 166, 167 DBG). Cantonal law applies to cantonal and municipal taxes. Fines: the authority can order instalments and grant more time on request; community service is also possible on request. If a fine is culpably not paid, a custodial sentence in lieu of payment takes its place (Art. 35, 79a, 106 StGB). Separate rules apply to fixed penalty fines (Ordnungsbussen).',
        ],
      },
      {
        titel: 'The payment order: ten days for the objection',
        absaetze: [
          'A payment order is not yet a judgment and not an entry in the criminal record. But without an objection (Rechtsvorschlag) within ten days, the creditor can request continuation of the proceedings at the earliest twenty days after service, usually seizure (Pfändung) (Art. 74, 88 SchKG). If you are unsure, ask a debt counselling service (Schuldenberatung) within the ten days.',
          'You lodge the objection with the debt collection office, orally or in writing, within ten days of service (Art. 74 para. 1 SchKG). It needs no grounds (Art. 75 para. 1). You can also lodge it immediately with the person who delivers the payment order. If you dispute only part, state the disputed amount (Art. 74 para. 2). The debt collection holidays (Betreibungsferien) do not stop the deadline; if it ends during them, it is extended to the third day afterwards, not counting Saturdays, Sundays and public holidays (Art. 56, 63). Separate, shorter rules apply to bill of exchange debts. Earlier is never wrong.',
          'After an objection, the creditor must go to court or, in the case of authorities and the health insurer, issue a ruling in order to continue (Art. 79 to 82). If the claim turns out to be valid, you bear the debt collection costs and possibly court costs in addition (Art. 68, Art. 106 ZPO).',
        ],
      },
      {
        titel: 'In the register: who sees the debt collection and for how long',
        absaetze: [
          'Debt collection proceedings are recorded in the debt collection register (Betreibungsregister), not in the criminal record. Only someone who credibly shows an interest can inspect it, for example before concluding a tenancy agreement (Art. 8a para. 1 and 2 SchKG).',
          'Third parties can see debt collection proceedings until five years after the proceedings have ended (Art. 8a para. 4). They are not shown if they are null and void or have been set aside, if you have won an action for recovery, or if the creditor has withdrawn them (Art. 8a para. 3 let. a to c). Anyone who pays can ask for a withdrawal; whether to withdraw is up to the creditor.',
          'If you have lodged an objection, you can request at the earliest three months after service that third parties no longer see the debt collection proceedings. The office then gives the creditor twenty days to prove that it has initiated proceedings to set aside the objection; if it does, the debt collection proceedings remain visible, and they become visible again if the proof comes later or the debt collection continues (Art. 8a para. 3 let. d). Parliament has adopted a Switzerland-wide debt collection information service; it is not yet in force.',
        ],
      },
      {
        titel: 'Seizure and the subsistence minimum: what you keep',
        absaetze: [
          'In a garnishment of wages, you keep what you and your family absolutely need: the subsistence minimum under debt enforcement law (betreibungsrechtliches Existenzminimum) (Art. 93 para. 1 SchKG). Savings, however, can be seized.',
          'Exempt from seizure are, among other things, indispensable items for personal use, social assistance benefits, AHV and IV pensions and supplementary benefits (Art. 92 SchKG). The subsistence minimum is set by the debt collection office; it is not the same figure as the basic needs allowance of social assistance.',
          'Wages are garnished for one year at most (Art. 93 para. 2). At your request, during the seizure the office additionally has the amount for the current premiums and cost-sharing of basic health insurance transferred from your wages and pays the health insurer directly, insofar as they form part of the subsistence minimum (Art. 93 para. 4).',
        ],
      },
      {
        titel: 'The certificate of loss, and what happens next',
        absaetze: [
          'If what was seized is not enough, the creditor receives a certificate of loss (Verlustschein). The claim based on it becomes time-barred twenty years after it is issued, and no interest is owed on it (Art. 149 para. 4, 149a para. 1 SchKG). Personal bankruptcy does not erase the debts either (Art. 265 para. 2). Seek advice from a debt counselling service before any step.',
          'If nothing at all could be seized, the record of seizure itself counts as a certificate of loss; if it was merely not enough, it counts as a provisional one (Art. 115). If the claim is paid at the debt collection office that issued the certificate of loss, the entry is deleted (Art. 149a para. 2 and 3).',
          'Besides counselling, there are two routes through the court: the amicable private debt settlement at the composition court (Nachlassgericht) (Art. 333) and the declaration of insolvency (Insolvenzerklärung), personal bankruptcy. The court only opens it if there is no prospect of a debt settlement, and it can require an advance on costs (Art. 191, 194 para. 1, 169). Personal bankruptcy does not erase the debts: debt collection can be started again on the certificates of loss as soon as new assets are available (Art. 265 para. 2). Parliament has adopted a debt restructuring procedure for private individuals; it is not yet in force. Seek advice from a debt counselling service before any of these steps.',
        ],
      },
      {
        titel: 'If someone owes you money',
        absaetze: [
          'If someone owes you money, a reminder puts that person in default, provided the claim is due (Art. 102 para. 1 OR). Start in a friendly way, set a clear deadline and send the reminder in a way that lets you prove it was sent.',
          'You request debt collection proceedings with a request for debt collection at the debt collection office at the debtor’s place of residence, in writing or orally (Art. 46 para. 1, 67 SchKG). You pay the costs in advance; if the claim is valid, the debtor bears them in the end (Art. 68 para. 1). You can find the responsible office via the debt collection portal (Betreibungsschalter) of the Federal Office of Justice.',
          'If the other side lodges an objection, continuing requires the setting aside of the objection (Rechtsöffnung) by the court or a lawsuit (Art. 79 to 82). Debt collection proceedings are also a burden for the other person; a conversation beforehand is often worthwhile.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Does debt collection appear in the criminal record?',
        antwort:
          'No. It is recorded in the debt collection register. Third parties only see it if they credibly show an interest, and at most until five years after the proceedings have ended; courts and administrative authorities can still request extracts after that (Art. 8a SchKG).',
      },
      {
        frage: 'Do I have to pay reminder fees?',
        antwort:
          'The Code of Obligations does not provide for a reminder fee. According to K-Tipp and SRF Kassensturz, fees are as a rule only owed if they were agreed in advance. The creditor would have to prove any further damage (Art. 106 OR). In a dispute, a court decides.',
      },
      {
        frage: 'I missed the ten days. Is everything lost?',
        antwort:
          'Not necessarily, but now time counts: the creditor can request continuation. The deadline can only be restored if you were prevented through no fault of your own, with a reasoned request to the supervisory authority (Aufsichtsbehörde) or the court, within the same period after the obstacle has ceased (Art. 33 para. 4 SchKG). Other routes remain: cancellation or suspension by the court if you prove with documents that the debt, including interest and costs, has been paid or deferred (Art. 85), an action for a declaratory judgment (Art. 85a) and recovery of a payment that was not owed within one year (Art. 86). Contact a debt counselling service quickly.',
      },
      {
        frage: 'Can my entire wages be garnished?',
        antwort:
          'No. Only what exceeds the subsistence minimum set by the debt collection office is garnished, and each garnishment of wages lasts one year at most (Art. 93 para. 1 and 2 SchKG). New debt collection proceedings can lead to a new seizure.',
      },
      {
        frage: 'Can someone start debt collection proceedings against me even though I owe nothing?',
        antwort:
          'Anyone can request debt collection proceedings. They must state the document of claim or the basis of the claim to the debt collection office (Art. 67 para. 1 no. 4 SchKG). Whether the claim exists is only decided by a court or, in the case of authorities and the health insurer, by a ruling, if you lodge an objection (Art. 79 to 84). That is why the objection within ten days is important. Afterwards, you may under certain circumstances request that third parties no longer see the debt collection proceedings (Art. 8a para. 3 let. d). Against rulings of the debt collection office, you can lodge a complaint with the supervisory authority within ten days (Art. 17 para. 2). The supervisory authority determines that debt collection proceedings are null and void even without a complaint (Art. 22 para. 1).',
      },
      {
        frage: 'Where can I find debt counselling, and what does it cost?',
        antwort:
          'Schuldenberatung Schweiz, the association of specialist services, lists the services in your region. The service itself will tell you what counselling costs. Parliament has decided that in future the cantons will ensure that insolvent persons can obtain counselling free of charge when it concerns a debt restructuring or debt settlement procedure; this rule in the new Art. 25 SchKG is not yet in force.',
      },
    ],
    quellen: ['fedlexSchkg', 'fedlexOr', 'betreibungsschalter', 'schuldenFachstellen', 'ktippMahngebuehren', 'srfInkasso'],
  },

  // ─── Children and money (07.12.2026) ──────────────────────────────────────
  // German abbreviations as on the other English pages. The minimum amounts of the family allowances
  // (German `betraege`) are deliberately left out here: only the German original carries them.
  {
    pfad: 'familie',
    titel: 'Children and money: what families are entitled to',
    beschreibung:
      'Which allowances and compensation exist around a child, who applies for them, and what applies if maintenance is not paid.',
    brotkrume: 'Children and money',
    vorspann:
      'A child brings entitlements with it that do not come by themselves. Some are regulated by the Confederation in the same way for everyone, such as income compensation after the birth. Others are set by the cantons, such as how high family allowances are and whether they advance child maintenance. This page sets out what exists and who has to set it in motion.',
    abschnitte: [
      {
        titel: 'After the birth: leave and income compensation',
        absaetze: [
          'After the birth, mothers are entitled to 14 weeks of maternity leave (Art. 329f OR) and receive a daily allowance from the income compensation scheme (EO) for 98 days. It amounts to 80 percent of the average income before the birth, up to a maximum amount (Art. 16c, 16e and 16f EOG). The condition is that the mother was compulsorily insured under the AHV in the nine months before the birth, worked for at least five of those months, and at the birth is employed or self-employed or works for a cash wage in her spouse’s business (Art. 16b EOG). A mother who is unemployed at the birth may also be entitled (Art. 29 EOV).',
          'The other parent is entitled to two weeks of leave and at most 14 daily allowances, to be taken within six months of the birth (Art. 329g OR; Art. 16i, 16j and 16k EOG). This applies to the father, even if he acknowledges the child only within six months after the birth, and to the mother’s wife if she is the legal parent at the birth; she is if the child was conceived through a sperm donation under the Reproductive Medicine Act (Art. 255a ZGB).',
          'During pregnancy and in the 16 weeks after the birth, the employer may not give notice, but only once the probation period is over (Art. 336c OR). You apply for income compensation at the compensation office, usually through your employer.',
        ],
      },
      {
        titel: 'Family allowances: per child, through the employer',
        absaetze: [
          'For each child there is a child allowance, from the month of birth until the end of the month in which the child turns 16. After that comes the education allowance, as long as the child is in education, at the latest until the end of the month in which they turn 25 (Art. 3 FamZG). The Confederation sets a minimum monthly amount for the child allowance and for the education allowance; the cantons may pay more and also provide birth and adoption allowances (Art. 3 and 5 FamZG). The canton atlas shows what your canton pays.',
          'Employees and self-employed people are entitled; for employees, the employer usually pays the allowance with the salary (Art. 13 and 15 FamZG). Anyone who earns only a little, for example with a small part-time job, counts as non-employed for this purpose (Art. 13 para. 3 and Art. 19 FamZG). Non-employed people are also entitled if their taxable income does not exceed a limit and they do not receive supplementary benefits (Art. 19 FamZG).',
          'For the same child there is only one allowance of the same kind. If both parents are entitled, the law determines who receives it, the person in work first (Art. 6 and 7 FamZG). Missed allowances can be claimed back for up to five years (Art. 24 ATSG).',
        ],
      },
      {
        titel: 'Insuring the child, deducting childcare',
        absaetze: [
          'Register the child with a health insurer within three months of the birth; cover then applies from the birth. Anyone who registers later is insured only from registration, and if the delay has no excusable reason, the parents owe a premium surcharge (Art. 3 and 5 KVG).',
          'For children, the cantons reduce premiums particularly strongly for lower and middle incomes; more on this on the page about premium reduction.',
          'For taxes there is a deduction for each child (Art. 35 DBG). In addition, costs can be deducted when third parties look after a child under 14, such as a daycare centre or a day family, and the care is needed because of work, training or inability to work; the child must live in the same household (Art. 33 para. 3 DBG). The cantons have their own deductions; the canton atlas shows how high the childcare deduction is.',
        ],
      },
      {
        titel: 'Adopting a child',
        absaetze: [
          'If you take in a child under four for adoption and are in paid work, you are entitled to two weeks of adoption leave and at most 14 daily allowances from the EO, at 80 percent of income as after a birth. The conditions on insurance and work are the same; the leave is taken within one year of taking in the child. If a couple adopts jointly, there is only one entitlement; they can split it but not draw it at the same time (Art. 329j OR; Art. 16t, 16u, 16v and 16w EOG). There is no compensation for adopting the child of your partner (Art. 16t para. 5 EOG).',
          'Married couples who have lived in a joint household for at least three years and are both at least 28 years old can adopt jointly; anyone who is at least 28 can adopt alone (Art. 264a and 264b ZGB). Couples who are not married can only adopt the child of their partner (Art. 264c ZGB).',
          'Before a child is taken in for adoption, an authorisation from the cantonal authority is needed, and before the adoption you must have cared for the child for at least one year (Art. 4 AdoV; Art. 264 ZGB). The first point of contact is the central adoption authority of your canton.',
        ],
      },
      {
        titel: 'Maintenance when the parents live apart',
        absaetze: [
          'Both parents provide for the child’s maintenance according to their means, with money but also with care and upbringing (Art. 276 ZGB). How much a parent pays depends on the child’s needs and on what the parents are able to provide (Art. 285 ZGB). The maintenance belongs to the child (Art. 289 ZGB).',
          'It becomes binding through a maintenance agreement approved by the child protection authority, or through the court, for example in marriage protection proceedings (Art. 176 and 287 ZGB).',
          'If maintenance is not paid, a specialist office of the canton helps with collecting it, on request and free of charge (Art. 290 ZGB). Whether and how much the canton advances is regulated by each canton itself (Art. 293 ZGB); the canton atlas shows the maximum advance. For taxes, the parent who receives maintenance for a minor child under their parental authority pays tax on it, and the paying parent deducts it (Art. 23 let. f and Art. 33 para. 1 let. c DBG).',
        ],
      },
    ],
    faq: [
      {
        frage: 'We are not married. Does the father still get the two weeks?',
        antwort:
          'Yes, if he acknowledges the child at the birth or within six months after it and meets the other conditions (Art. 16i EOG; Art. 260 ZGB). But the six months for taking the leave run from the birth, not from the acknowledgement: anyone who acknowledges late has less time (Art. 16j EOG).',
      },
      {
        frage: 'Who gets the child allowance if both parents work?',
        antwort:
          'Only one person; the order is set out in the law (Art. 6 and 7 FamZG). If the parents work in different cantons and the canton of the second person prescribes a higher minimum amount, that person receives the difference (Art. 7 para. 2 FamZG).',
      },
      {
        frage: 'Does maternity compensation end if I go back to work earlier?',
        antwort:
          'Yes. If the mother resumes work before the end of the 98 days, the entitlement ends (Art. 16d EOG).',
      },
      {
        frage: 'What applies if the newborn stays in hospital for a long time?',
        antwort:
          'If the child stays in hospital without interruption for at least two weeks immediately after the birth, the compensation is extended by the length of the hospital stay, by at most 56 days. The mother must show that she had already decided at the birth to return to work afterwards (Art. 16c para. 3 EOG).',
      },
      {
        frage: 'Do we get family allowances if neither of us works?',
        antwort:
          'Possibly yes: if your taxable income does not exceed a limit and you do not receive supplementary benefits. The compensation office of your canton of residence is responsible (Art. 19 FamZG).',
      },
    ],
    quellen: ['merkblattMutterschaft', 'merkblattAndererElternteil', 'merkblattAdoption', 'merkblattFamilienzulagen'],
  },

  // ─── Renting ──────────────────────────────────────────────────────────────
  // Acts: CO = Code of Obligations (OR), CPC = Civil Procedure Code (ZPO); VMWG and ELG keep their
  // German abbreviations, as on the other English pages. Terms follow the app (src/i18n/en.js).
  {
    pfad: 'mieten',
    titel: 'Renting: notice of termination, rent increase and rent subsidies',
    beschreibung:
      'What applies when you receive a notice of termination or a rent increase, why the 30-day deadline matters and where there is help towards the rent. An overview without amounts.',
    brotkrume: 'Renting',
    vorspann:
      'Tenancy law is set out in the Code of Obligations (Obligationenrecht, OR; cited here as CO: Art. 253–273c CO). It is federal law and applies throughout Switzerland; the forms and individual procedures are determined by the canton. It protects tenants against abusive rents and abusive notices of termination. Anyone who wants to have a notice of termination or an increase checked turns to the conciliation authority (Schlichtungsbehörde), as a rule within 30 days. Rent subsidies (Mietbeiträge), by contrast, are a matter for the cantons and municipalities and exist only in some places.',
    kurzhinweis:
      'Orientation, not legal or financial advice — the competent office is authoritative. This page states no amounts. The deadlines in tenancy law are strict: if in doubt, ask the conciliation authority before the deadline expires.',
    vorbehalt:
      'This page is an <strong>orientation aid based on public information — not legal or financial advice</strong>; Maloja Plana does not examine individual cases. It deliberately states no amounts and no reference interest rate: these change regularly. It states deadlines where the law sets them. These deadlines are strict; a missed deadline can as a rule not be made up for. If in doubt, ask the conciliation authority before the deadline expires; it gives advice in tenancy matters. What is authoritative is the law, the conciliation authority and the court; for rent subsidies, the information from the competent office of the canton or municipality.',
    schichten: true,
    abschnitte: [
      {
        id: 'frist',
        bild: `<ol class="zeit kern" role="list" aria-label="The path after a letter from the landlord">
          <li><span class="jahr">Letter</span><span class="was">Notice of termination or increase arrives, often by registered mail</span></li>
          <li><span class="jahr">30 days</span><span class="was">Time to challenge it before the conciliation authority</span></li>
          <li><span class="jahr">Hearing</span><span class="was">Agreement, proposal by the authority or the route to court</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: [{ ansicht: 'wohnunggekuendigt', text: 'Work out the deadline: flat notice received' }, { ansicht: 'mietesteigt', text: 'Work out the deadline: rent going up' }],
        titel: 'The one deadline: as a rule 30 days from receipt',
        absaetze: [
          'Anyone who wants to challenge a notice of termination or a rent increase files the request with the conciliation authority, as a rule within 30 days of receipt. You do not need to know yet whether you are in the right: meeting the deadline is enough to start. A missed deadline can as a rule not be made up for.',
          'For a notice of termination, the deadline applies to the challenge and to the request for an extension of the tenancy (Erstreckung), that is, for more time to move out (Art. 273 para. 1 and para. 2 let. a CO). For a fixed-term lease, the extension is requested no later than 60 days before the lease term expires (Art. 273 para. 2 let. b CO).',
          'For an increase, the 30 days apply to the challenge, and likewise when the landlord introduces new service charges or reduces or removes existing services (Art. 270b CO).',
          'The day on which a letter counts as received is not always the same. According to the Federal Supreme Court, a notice of termination sent by registered mail counts as received, as a rule, on the day after the collection notice, even during holidays (BGE 143 III 15). For an increase sent by registered mail, the deadline can end a few days later (BGE 137 III 208, 140 III 244). The cautious approach is to count from the day on which the letter or the collection notice was in the letterbox.',
        ],
      },
      {
        id: 'form',
        bild: `<div class="kern">
          <p class="unter" id="form-chips">What the landlord must comply with:</p>
          <ul class="chips" role="list" aria-labelledby="form-chips">
            <li>in writing</li><li>the canton’s form, except for stepped rent</li><li>for the family home: to both separately</li><li>for an increase: with reasons</li>
          </ul>
        </div>`,
        kurzAbsatz: 2,
        titel: 'The form is strict — the deadline applies all the same',
        absaetze: [
          'A notice of termination by the landlord must come in writing and on a form approved by the canton. If the flat is the family home, it must be sent separately to both spouses or registered partners. If one of these is missing, the notice is void (Art. 266l, 266n, 266o CO).',
          'An increase must come on the form and with reasons. It is void if the form or the reasons are missing, or if the landlord threatens to terminate or gives notice of termination at the same time (Art. 269d para. 2 CO). It must be notified at least ten days before the notice period starts (Art. 269d para. 1 CO); if it arrives too late, it only takes effect from the next termination date (BGE 107 II 189). For a stepped rent (Staffelmiete), written form is sufficient (Art. 269d para. 5 CO).',
          'Whether a notice of termination or an increase is void is clarified by the conciliation authority. The 30 days apply all the same: anyone who relies on a formal defect and does nothing risks missing the deadline.',
          'Anyone who thinks an increase is wrong can challenge it. Simply paying less can lead to arrears, and anyone who is in arrears with rent or service charges can be sent a reminder and given notice of termination (Art. 257d CO).',
        ],
      },
      {
        id: 'kuendigung',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Misconception: </span>A notice of termination without reasons is not valid.</span><span class="richtig"><span class="sr-only">Correct: </span>The landlord must give reasons on request. A notice that breaches good faith can be challenged.</span></li>
          <li><span class="falsch"><span class="sr-only">Misconception: </span>After a notice of termination you have to move out immediately.</span><span class="richtig"><span class="sr-only">Correct: </span>The termination date applies, and an extension can give more time.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        app: { ansicht: 'wohnunggekuendigt', text: 'To the steps “Flat notice received”' },
        titel: 'When a notice of termination can be challenged — and more time to move out',
        absaetze: [
          'A notice of termination can be challenged if it breaches good faith; on request, reasons must be given for it (Art. 271 CO). The law gives examples, such as a notice given because you assert claims under the tenancy in good faith, or during conciliation or court proceedings concerning the tenancy (Art. 271a CO).',
          'Up to three years after such proceedings, a notice of termination can likewise be challenged if the landlord’s side lost to a significant extent, withdrew its claim or significantly reduced it, refrained from going to court or reached an agreement with you. These bars do not apply, among other cases, in the event of urgent own use or payment arrears (Art. 271a para. 3 CO).',
          'If the notice of termination means a hardship for you or your family that cannot be justified by the landlord’s interests, you can request an extension, that is, more time until you move out (Art. 272, 272b CO). It is excluded, among other cases, after a notice given because of payment arrears, a serious breach of duty or the bankruptcy of the tenant (Art. 272a CO).',
        ],
      },
      {
        id: 'erhoehung',
        bild: `<ol class="zeit kern" role="list" aria-label="Reference interest rate and rent">
          <li><span class="jahr">Rate rises</span><span class="was">an increase can be justified, with an upper limit</span></li>
          <li><span class="jahr">Rate falls</span><span class="was">you can request a reduction, in writing</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: { ansicht: 'mietesteigt', text: 'To the steps “Rent going up”' },
        titel: 'When a rent increase is abusive — and when you can request a reduction',
        absaetze: [
          'A rent is abusive if it gives the landlord an excessive return or is based on a clearly excessive purchase price (Art. 269 CO). As a rule it is not abusive if, for example, it is within the range of the rents customary in the locality or neighbourhood, is justified by increased costs or additional services, or only compensates for inflation (Art. 269a CO).',
          'Two common reasons have upper limits: a change in the reference interest rate (Referenzzinssatz) and inflation (Art. 13, 16 VMWG). The Confederation publishes the current reference interest rate every quarter (Art. 12a VMWG); it can be found at the Federal Office for Housing. We do not state it here because it changes.',
          'If costs fall significantly, for example because the reference interest rate falls, you can request a reduction as of the next termination date. The request first goes to the landlord in writing; the landlord has 30 days to reply. If the landlord refuses, reduces the rent only in part or does not reply, you can apply to the conciliation authority within 30 days (Art. 270a CO).',
          'With a stepped rent, the lease states by what amount the rent rises and when; in that case only the rent at the time of moving in can be challenged. With an index-linked rent (Indexmiete), the rent follows the Swiss consumer price index (Art. 269b, 269c, 270c, 270d CO). The rent at the time of moving in can also be challenged within 30 days of taking over the flat, but only in two cases: in the event of personal or family hardship or a housing shortage in the locality, or if it has risen significantly compared with the previous rent (Art. 270 para. 1 CO).',
          'You owe service charges only if they are specifically agreed in the lease; what is charged is the actual expenditure, and you may inspect the supporting documents (Art. 257a, 257b CO). If you pay on account, a statement comes at least once a year (Art. 4 VMWG). Anyone who disputes a statement is best advised to do so in writing and to pay the undisputed amounts.',
          'The rules on the level of the rent do not apply to every home: excluded are luxury flats and single-family houses with six or more living rooms, the kitchen not being counted, as well as flats that are subsidised by the public sector and whose rents are controlled by an authority (Art. 253b CO, Art. 2 VMWG). Protection against termination and the extension apply there too.',
        ],
      },
      {
        id: 'schlichtung',
        bild: `<ol class="zeit kern" role="list" aria-label="The proceedings before the conciliation authority">
          <li><span class="jahr">Request</span><span class="was">signed on paper or orally, not by ordinary email</span></li>
          <li><span class="jahr">Hearing</span><span class="was">attend in person</span></li>
          <li><span class="jahr">Afterwards</span><span class="was">agreement, proposal by the authority (20 days) or authorisation to proceed (30 days)</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'The conciliation authority: no court costs, with deadlines afterwards',
        absaetze: [
          'The competent body is the conciliation authority at the place where the flat is located (Art. 33 of the Civil Procedure Code, Zivilprozessordnung, ZPO; cited here as CPC); it is named on the form. It is made up of representatives of both sides and, in tenancy matters, is also a legal advice office (Art. 200, 201 CPC). In conciliation proceedings concerning residential tenancies, no court costs are charged; you do, however, pay for your own lawyer yourself (Art. 113 CPC).',
          'File the request signed on paper, electronically only with a qualified electronic signature, or give it orally for the record; an ordinary email is not enough (Art. 130, 202 CPC). Attend the hearing: if the person who filed the request does not come, the request is deemed to have been withdrawn (Art. 206 CPC).',
          'The authority may make a proposed decision (Entscheidvorschlag). It applies if nobody rejects it within 20 days. Whoever rejects it receives the authorisation to proceed (Klagebewilligung) and must go to court within 30 days; otherwise the proposal applies after all, including in the case of an increase (Art. 210, 211 CPC).',
          'If no agreement is reached and the authority makes no proposal, the landlord receives the authorisation to proceed in the case of an increase; otherwise the party that filed the request does. Whoever receives it and wants to pursue the matter files a claim with the court within 30 days (Art. 209 CPC). Costs can arise before the court; ask beforehand (Art. 95, 106, 114 CPC).',
          'During the proceedings, the existing lease continues to apply unchanged (Art. 270e CO).',
        ],
      },
      {
        id: 'mietbeitraege',
        bild: `<div class="kern">
          <p class="unter" id="beitraege-chips">Cantonal programmes recorded in Maloja exist in:</p>
          <ul class="chips" role="list" aria-labelledby="beitraege-chips">
            <li>Basel-Stadt</li><li>Basel-Landschaft, only with children</li><li>Geneva, for certain flats</li><li>Zug, for subsidised flats</li>
          </ul>
          <p class="unter">Elsewhere, ask the municipality or the canton: municipalities can have their own programmes.</p>
        </div>`,
        kurzAbsatz: 0,
        app: { ansicht: 'mietzins', text: 'Check rent subsidies for your canton' },
        wege: ['sozialhilfe', 'ergaenzungsleistungen'],
        titel: 'When the rent becomes too heavy: rent subsidies',
        absaetze: [
          'Rent subsidies are regulated by the cantons and municipalities themselves. Unlike premium reduction (Prämienverbilligung), federal law does not require them of all cantons; they exist only in individual cantons and municipalities.',
          'Four cantonal programmes are recorded in Maloja Plana: Basel-Stadt, Basel-Landschaft (only for households with children), Geneva (only for certain flats recognised by the canton) and Zug (only for flats that are subsidised under the cantonal housing promotion act). If your canton is missing from this list, that does not mean there is nothing: ask the municipality or the canton. Whether you receive anything is always decided by the competent office.',
          'If the money is still not enough, the social services of your municipality give advice. For anyone who receives a pension from the AHV or IV and lives at home, supplementary benefits (Ergänzungsleistungen, EL) count the rent including service charges up to a maximum amount (Art. 10 ELG).',
        ],
      },
    ],
    faq: [
      {
        frage: 'May I pay less if I think the increase is wrong?',
        antwort:
          'Without a challenge, the increase applies from the effective date, and anyone who pays less falls into arrears (Art. 257d CO). Anyone who challenges it within 30 days keeps paying the existing rent during the proceedings (Art. 270e CO). Setting the difference aside is the cautious approach in case the increase is confirmed.',
      },
      {
        frage: 'Do I have to move out immediately after a notice of termination?',
        antwort:
          'As a rule, no: the tenancy ends on the date for which notice was given; a notice given with too short a period takes effect on the next termination date (Art. 266a para. 2 CO). With an extension it can last longer (Art. 272 CO). After a notice given because of payment arrears, the period is short and an extension is excluded (Art. 257d para. 2, 272a CO).',
      },
      {
        frage: 'What do the proceedings before the conciliation authority cost?',
        antwort:
          'For residential tenancies, no court costs are charged in conciliation proceedings. You pay for your own lawyer yourself (Art. 113 CPC). Costs can arise before the court.',
      },
      {
        frage: 'Two of us are on the lease. What applies?',
        antwort:
          'You challenge an increase jointly, and everyone signs; if only one person challenges it, the increase can become valid all the same (BGE 136 III 431). A notice of termination may also be challenged by one person alone, if that person brings the other co-tenants into the proceedings (BGE 140 III 598).',
      },
      {
        frage: 'I want to give notice myself. What applies?',
        antwort:
          'For flats, notice is given in writing with a period of three months to a customary local date, unless the lease provides for a longer period or another date; for the family home, the express consent of the spouse or registered partner is required (Art. 266a, 266c, 266l, 266m CO). Handing back the flat and the deposit belong to the topic of moving.',
      },
      {
        frage: 'Does this also apply to my single-family house?',
        antwort:
          'The exception for luxury flats and large single-family houses concerns only the level of the rent (Art. 253b CO, Art. 2 VMWG). Protection against termination and the extension apply there too. If in doubt, meet the 30-day deadline and ask the conciliation authority.',
      },
      {
        frage: 'Who can help me?',
        antwort:
          'The conciliation authority gives advice in tenancy matters (Art. 201 CPC). The tenants’ association (Mieterinnen- und Mieterverband) is an interest group for tenants; it gives advice, in part only to members. If you have money worries, the social services of your municipality give advice.',
      },
    ],
    quellen: ['fedlexOrMiete', 'fedlexVmwg', 'fedlexZpo', 'bwoReferenzzins', 'bwoSchlichtung', 'bwoKantone'],
    hintergrund: ['kantonsatlas', 'kantone-im-vergleich'],
  },
];

export const SONDERSEITEN = [
  {
    pfad: 'rechtliches',
    titel: 'Legal notice, data protection and disclaimer',
    beschreibung:
      'Who is behind Maloja Plana, what data arises when these pages are accessed, and what the calculators expressly do not answer for.',
    brotkrume: 'Legal notice',
    vorspann:
      'This page applies to malojaplana.ch and the public explanatory pages. For the application itself, the detailed data protection statement additionally applies, which is in the app under “Privacy & Legal” — also without an access code. The published versions are the binding ones: this page for malojaplana.ch and the explanatory pages, the text in the app for the application. The working copies in the public source code (docs/legal) are drafts and a record of provenance, not the binding version. Where language versions differ, only the German version is binding.',
    abschnitte: [
      {
        titel: 'Provider',
        absaetze: [
          'Sophie Stebler / Stebler Studios<br>Basel, Switzerland<br>Email: <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a>',
          'Maloja Plana — Swiss life folder. An open-source project under AGPL-3.0. The app is free to use; for white-label and other commercial use, a separate licence is available on request.',
          'On the contact address: <a href="https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/de#art_3" rel="noopener">Art. 3 para. 1 lit. s no. 1 UWG</a> requires details of identity and of the contact address «including that of electronic mail». Name, place and email are given; whether a postal address is also required is being clarified. We can be reached by email for any matter, including legal ones.',
        ],
      },
      {
        titel: 'Disclaimer',
        absaetze: [
          'Maloja Plana is an <strong>orientation tool</strong>. The calculators and overviews are based on publicly accessible legal sources and are intended solely for personal information.',
          '<strong>Maloja Plana does not replace legal, tax, insurance or financial advice.</strong>',
          'The provider accepts no warranty for the accuracy, completeness or currency of the calculations, for the suitability of the results for individual decisions, or for damage arising from their use. Liability for damage caused intentionally or through gross negligence remains reserved. Only the applicable laws and the competent authorities are decisive.',
        ],
      },
      {
        titel: 'Data protection on these pages',
        absaetze: [
          'The explanatory pages are static HTML. They load <strong>no cookies and no third-party resources</strong>; the fonts are on the same server. The home page also loads small scripts of its own from the same server: one redirects old app addresses to /app/, one animates the images of the journey. Anyone who used the app at the main address before receives a third one, once, on their next visit to one of these pages: it empties the app’s old cache in the browser, unregisters itself and reloads the page once; it does not touch your data on the device. The animated health insurance pages (under /krankenkasse/bewegt/) also load scripts from the same server; they draw the moving figures. These scripts set no cookies and send no data. There is no tracking, no analytics and no advertising.',
          'When the pages are accessed, technical data nevertheless arises at the host — <strong>Infomaniak Network SA</strong>, Rue Eugène-Marziano 25, 1227 Les Acacias / Geneva, with data centres in Switzerland: IP address in the server logs, browser type, operating system and time of access. This is technically necessary for delivery and operational security. Infomaniak acts as a processor in doing so (Art. 9 nDSG). According to Infomaniak’s own information, access and error logs are kept for at least 7 days (Infomaniak support FAQ 1926, retrieved on 23 September 2026).',
          'There are no further recipients: no analytics services, no social media embeds, no passing on and no sale of data.',
        ],
      },
      {
        titel: 'Contact by email',
        absaetze: [
          'If you write to <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a>, we process your address, the content of your message and any attachments in order to reply. The mailbox is hosted by Infomaniak in Switzerland. The correspondence is kept for as long as the enquiry and the usual follow-up questions require, then deleted. It is not passed on to third parties unless required by law.',
          '<strong>Waiting list:</strong> If you write to us to join the waiting list, we keep your message and your email address for that purpose only. We will write to you at most twice: when the beta ends and, if it happens, when Maloja Plana appears in the App Store. After that we delete the message and the address, at the latest on 31 December 2027, even if there is no App Store version by then. On request we delete them without delay; a reply saying “unsubscribe” (or “abmelden”) is enough. We do not use the address for anything else, including a newsletter.',
        ],
      },
      {
        titel: 'Data in the application',
        absaetze: [
          'What you enter in Maloja Plana stays <strong>on your device</strong> (localStorage, IndexedDB and, for shared files, the browser cache). There is no account, no login and no transmission to the provider or to third parties. Anyone wanting to delete the data deletes it on the device — there is no second copy anywhere else.',
          'Particularly sensitive information (health, social assistance, beliefs) is likewise stored only locally by the app. The automatic backup copies in the browser are not encrypted.',
          'Because nothing is transmitted, the provider also cannot give information about your entries: it has never seen them. The detailed version with all rights under the Swiss Data Protection Act is in the app under “Privacy & Legal”.',
        ],
      },
      {
        titel: 'Intellectual property',
        absaetze: [
          'The code is under <a href="https://www.gnu.org/licenses/agpl-3.0.html" rel="noopener">AGPL-3.0</a> and can be viewed on <a href="https://github.com/steblerstudios/maloja-plana" rel="noopener">GitHub</a>. “Maloja Plana” is a project designation of Sophie Stebler. Dual licensing is available for commercial use — enquiries to the address given above.',
        ],
      },
      {
        titel: 'Applicable law',
        absaetze: [
          'Swiss law applies. The place of jurisdiction is Basel-Stadt, Switzerland.',
        ],
      },
    ],
    faq: [],
    quellen: [],
  },
];
