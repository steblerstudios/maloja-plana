// EL-Stelle und Anmeldeformular je Kanton (Punkt A, Plan docs/entscheide/weplus-luecken-2026-12.md).
//
// Wer die Anmeldung für Ergänzungsleistungen entgegennimmt, bestimmt der Kanton (ELG Art. 21 Abs. 2).
// Name und Telefon der Stelle: Verzeichnis «Kantonale Stellen für Ergänzungsleistungen /
// Überbrückungsleistungen» auf ahv-iv.ch, gelesen 21.12.2026. Einreichungsstelle bei den Ausnahmen
// BS, GE, ZH: Merkblatt 5.02 (Stand 1.1.2026), S. 3. Besonderheiten VD und VS: Hinweis auf der Seite
// bzw. im Formular der Stelle selbst (Belege in docs/sources/el-stellen-kantone-2026.md).
//
// Felder:
//   name      Name der Stelle, wie im Verzeichnis (Eigenname, darum nicht übersetzt)
//   telefon   Telefon laut Verzeichnis
//   seite     amtliche Seite, auf der die Anmeldung steht (immer gesetzt)
//   formular  direkter Link zum Anmeldeformular (PDF oder Online-Formular des Kantons), oder null,
//             wenn es keinen gibt, er nur über ein Skript erscheint oder sich mit curl nicht belegen
//             lässt. Dann führt `seite` hin, und das Blatt sagt: bei der Stelle nachfragen.
//             Die Online-Formulare auf finfo.zas.admin.ch (AR, GL, ZG) stehen bewusst NICHT hier:
//             Der Dienst antwortet auch auf ein erfundenes Formular mit 200 (Gegenprobe 21.12.2026),
//             ein Link dorthin lässt sich also nicht prüfen. Die Seite der Stelle verlinkt sie.
//   sprache   Sprache des Formulars ('de' | 'fr' | 'it')
//   einreichen  Wohin das ausgefüllte Formular geht (Fachprüfung 21.12.2026: vorher stand für die meisten
//             Kantone «bei der Stelle selbst», das stimmte nicht). Merkblatt 5.01, Ziffer 20: «Das Gesuch um EL
//             müssen Sie in der Regel bei der AHV-Zweigstelle am Wohnort einreichen.»
//             null          bei der Stelle selbst: BS, GE (Merkblatt 5.02, Ausnahmen), die Städte Zürich und
//                           Winterthur, dazu FR, OW, SG, SH, UR (Formular oder Seite der Stelle, 22.12.2026). Das Blatt sagt dann «direkt»
//             'zweigstelle' AHV-Zweigstelle der Wohngemeinde, ausdrücklich im Formular bzw. auf der Seite:
//                           AG, AR, BE, BL, GR, JU, LU, SO, TG, TI, VS, ZG (Wortlaut in docs/sources/el-stellen-kantone-2026.md)
//             'beides'      SZ: aktuelles Formular an «SVA Schwyz, Postfach, 6431 Schwyz» adressiert; Vollzugsverordnung
//                           SRSZ 362.211 § 26a Abs. 2 (Übergangsbestimmung, Teilrevision 10.12.2025, ohne Enddatum): auch die
//                           Zweigstellen nehmen Anmeldungen entgegen. Darum «zurzeit» im Text; vor jedem Release nachlesen
//             'agence'      VD: Agence d'assurances sociales der Wohnregion (Seite und Formular der Caisse vaudoise)
//             'agenceRegionale' NE: agence régionale AVS am Wohnort (Seite und Anleitung der Caisse AVS NE)
//             'gemeinde'    ZH ohne Stadt Zürich/Winterthur: Stelle der Wohngemeinde oder SVA Zürich (zh.ch)
//             'regel'       AI, GL: weder im Formular noch auf der Seite noch (GL) im kantonalen EL-Recht ausdrücklich
//                           gefunden (22.12.2026). NW: Bericht 2023 «direkt an die Ausgleichskasse», das heutige Formular
//                           hat aber einen Teil «Bericht der Gemeindezweigstelle» (Widerspruch, Fachprüfung 22.12.2026).
//                           Darum die Regel aus Merkblatt 5.01 mit dem Hinweis, dass das Formular den Ort nennt
//
// Prüfdatum je Kanton in EL_STELLEN_GEPRUEFT (curl: Status 200, Titel bzw. PDF gelesen; Gegenprobe
// mit erfundenem Pfad je Domain-Typ). Stand der Seiten ändert sich ohne Ankündigung: vor jedem
// Release mit `link-checker` prüfen.

export const EL_STELLEN = {
  AG: { name: 'SVA Aargau', telefon: '062 836 81 81', seite: 'https://www.sva-aargau.ch/private/ihre-private-situation/finanzielle-unterstuetzung/ergaenzungsleistungen/jaehrliche-el-0', formular: null, sprache: 'de', einreichen: 'zweigstelle' },
  AI: { name: 'Ausgleichskasse Appenzell Innerrhoden', telefon: '071 788 18 30', seite: 'https://www.akai.ch/formulare/ergaenzungsleistungen', formular: null, sprache: 'de', einreichen: 'regel' },
  AR: { name: 'Sozialversicherungen Appenzell Ausserrhoden', telefon: '071 354 51 51', seite: 'https://www.sovar.ch/online-services/formulare/erg%C3%A4nzungsleistungen-el', formular: null, sprache: 'de', einreichen: 'zweigstelle' },
  BE: { name: 'Ausgleichskasse des Kantons Bern', telefon: '031 379 79 79', seite: 'https://www.akbern.ch/de/Versicherungen/EL/Erganzungsleistungen/Ergaenzungsleistungen.html', formular: 'https://www.akbern.ch/Htdocs/Files/v/5984.pdf', sprache: 'de', einreichen: 'zweigstelle' },
  BL: { name: 'SVA Basel-Landschaft', telefon: '061 425 25 25', seite: 'https://www.sva-bl.ch/de/ausgleichskasse/ergaenzungsleistungen-zur-ahv/iv-el/jaehrliche-ergaenzungsleistungen-el', formular: 'https://www.sva-bl.ch/fileadmin/user_upload/formulare_merkblaetter/AK/EL/EL_Anmeldung_zum_Bezug_einer_Ergaenzungsleistung_zur_AHV-_oder_IV-Rente.pdf', sprache: 'de', einreichen: 'zweigstelle' },
  BS: { name: 'Amt für Sozialbeiträge Basel-Stadt', telefon: '061 267 86 66', seite: 'https://www.bs.ch/themen/finanzielle-hilfe/leistungen/ergaenzungsleistungen/ergaenzungsleistungen-beantragen', formular: 'https://ktbs.jaxforms.com/formservice/form/KTBS-WSU-GD/ASB_antrag_ergaenzungsleistung', sprache: 'de', einreichen: null },
  FR: { name: 'Ausgleichskasse des Kantons Freiburg', telefon: '026 426 73 00', seite: 'https://www.ecasfr.ch/fr/Assurances/PC/Prestations-complementaires/Prestations-complementaires.html', formular: 'https://www.ecasfr.ch/Htdocs/Files/v/6042.pdf', sprache: 'fr', einreichen: null },
  GE: { name: 'Service des prestations complémentaires (SPC)', telefon: '022 546 16 00', seite: 'https://www.ge.ch/prestations-complementaires-avs/ai', formular: 'https://www.ge.ch/document/formulaire-demande-prestations-complementaires-avs/ai', sprache: 'fr', einreichen: null },
  GL: { name: 'Sozialversicherungen Glarus', telefon: '055 648 11 11', seite: 'https://www.svgl.ch/online-services/formulare/erg%C3%A4nzungsleistungen-el', formular: null, sprache: 'de', einreichen: 'regel' },
  GR: { name: 'Sozialversicherungsanstalt des Kantons Graubünden', telefon: '081 257 41 11', seite: 'https://www.sva.gr.ch/ergaenzungsleistungen-el.html', formular: 'https://www.sva.gr.ch/files/sva/dienstleistungen/03_el/el_hauptformular_d-r.pdf', sprache: 'de', einreichen: 'zweigstelle' },
  JU: { name: 'Etablissement cantonal des assurances sociales', telefon: '032 952 11 11', seite: 'https://www.ecasjura.ch/fr/Assurances/PC/Prestations-complementaires/Prestations-complementaires.html', formular: 'https://www.ecasjura.ch/Htdocs/Files/v/6333.pdf', sprache: 'fr', einreichen: 'zweigstelle' },
  LU: { name: 'WAS Ausgleichskasse Luzern', telefon: '041 209 00 01', seite: 'https://www.was-luzern.ch/ergaenzungsleistungen-el', formular: 'https://www.was-luzern.ch/sites/default/files/documents/AK_Anmeldung_EL_7.pdf', sprache: 'de', einreichen: 'zweigstelle' },
  // NE: Die Seite führt eine Anleitung «Préparer votre demande, pas à pas», ein Anmeldeformular liess
  // sich ohne Skript nicht finden (21.12.2026). Darum nur die Seite.
  NE: { name: 'Ausgleichskasse des Kantons Neuenburg', telefon: '032 889 65 01', seite: 'https://www.caisseavsne.ch/fr/Assurances/PC/Prestations-complementaires/Prestations-complementaires.html', formular: null, sprache: 'fr', einreichen: 'agenceRegionale' },
  NW: { name: 'Ausgleichskasse Nidwalden', telefon: '041 618 51 00', seite: 'https://www.aknw.ch/online-services/formulare/erg%C3%A4nzungsleistungen-el', formular: 'https://www.aknw.ch/uploads/PDF-Formulare-Merkbl%C3%A4tter/Leistungen/EL-Anmeldung.pdf', sprache: 'de', einreichen: 'regel' },
  OW: { name: 'Ausgleichskasse IV-Stelle Obwalden', telefon: '041 666 27 50', seite: 'https://www.akow.ch/online-services/formulare/formulare-ergaenzungsleistungen', formular: 'https://www.akow.ch/uploads/PDF-Formulare-Merkblaetter/EL/Ergaenzungsleistungen_AHV_IV_Anmeldung_mitCheckliste-2.pdf', sprache: 'de', einreichen: null },
  SG: { name: 'SVA St.Gallen', telefon: '071 282 66 33', seite: 'https://www.svasg.ch/online-schalter/formulare/produkte/el.php', formular: 'https://www.svasg.ch/online-schalter/formulare/aforms/el-anmeldung.php', sprache: 'de', einreichen: null },
  SH: { name: 'SVA Schaffhausen', telefon: '052 632 61 11', seite: 'https://www.svash.ch/el/anmeldung/', formular: 'https://svash.ch/wp-content/uploads/el01.pdf', sprache: 'de', einreichen: null },
  SO: { name: 'Ausgleichskasse des Kantons Solothurn', telefon: '032 686 22 00', seite: 'https://www.akso.ch/online-services/formulare/ergaenzungsleistungen-el', formular: 'https://www.akso.ch/uploads/PDF-Formulare-AKSO/EL/EL-Anmeldungs-und-Revisionsformular.pdf', sprache: 'de', einreichen: 'zweigstelle' },
  SZ: { name: 'SVA Schwyz', telefon: '041 819 04 25', seite: 'https://www.sva-sz.ch/online-services/formulare/erg%C3%A4nzungsleistungen-el', formular: 'https://www.sva-sz.ch/uploads/Anmeldung_Ergaenzungsleistungen_SVA.pdf', sprache: 'de', einreichen: 'beides' },
  TG: { name: 'Sozialversicherungszentrum Thurgau', telefon: '058 225 75 75', seite: 'https://www.svztg.ch/dienstleistungen/ergaenzungsleistungen-el/ergaenzungsleistung-el', formular: 'https://www.svztg.ch/files/media/downloads/EL/Anmeldung%20f%C3%BCr%20Erg%C3%A4nzungsleistungen_V_06.2026.pdf', sprache: 'de', einreichen: 'zweigstelle' },
  TI: { name: 'Istituto delle assicurazioni sociali', telefon: '091 821 91 11', seite: 'https://www4.ti.ch/dss/ias/prestazioni-e-contributi/scheda/p/s/dettaglio/prestazioni-complementari-allavs-e-allai-1/prestazioni-complementari-come-fare-richiesta', formular: 'https://www4.ti.ch/fileadmin/DSS/IAS/pdf/formulari/Richiesta_PC/Formulario_domanda_di_PC_02.pdf', sprache: 'it', einreichen: 'zweigstelle' },
  UR: { name: 'Sozialversicherungsstelle Uri', telefon: '041 874 50 10', seite: 'https://www.svsuri.ch/online-services/formulare/erg%C3%A4nzungsleistungen-el', formular: 'https://www.svsuri.ch/uploads/PDF-Formulare-Merkbl%C3%A4tter/Leistungen/Sozialversicherungsstelle_Uri_EL_Anmeldung_v3.pdf', sprache: 'de', einreichen: null },
  VD: { name: 'Caisse cantonale vaudoise de compensation', telefon: '021 964 12 11', seite: 'https://www.caisseavsvaud.ch/fr/Assurances/PC/Prestations-complementaires/Prestations-complementaires.html', formular: 'https://www.caisseavsvaud.ch/Htdocs/Files/v/6328.pdf', sprache: 'fr', einreichen: 'agence' },
  VS: { name: 'Ausgleichskasse des Kantons Wallis', telefon: '027 607 55 00', seite: 'https://www.avsvalais.ch/fr/Assurances/PC/Prestations-complementaires/Prestations-complementaires.html', formular: 'https://www.avsvalais.ch/Htdocs/Files/v/f157de10ef5e95dfc44b97fd829ce6c99e04c112f372d953803ac37208cb40b2.pdf', sprache: 'fr', einreichen: 'zweigstelle' },
  ZG: { name: 'Ausgleichskasse Zug', telefon: '041 560 47 00', seite: 'https://www.akzug.ch/online-services/formulare/ergaenzungsleistungen-el', formular: null, sprache: 'de', einreichen: 'zweigstelle' },
  // ZH: Merkblatt 5.02 nennt die «Zusatzleistungsstelle der Wohnsitzgemeinde». Genauer die Seite des Kantons
  // (gelesen 21.12.2026): «bei der Wohngemeinde oder der Sozialversicherungsanstalt des Kantons Zürich (SVA)»,
  // 40 Durchführungsstellen, mit Suche je Gemeinde. Für die zwei Städte nennt das Verzeichnis eigene Ämter;
  // für alle anderen Gemeinden führt die Seite des Kantons zur zuständigen Stelle (Rechtsprüfung 21.12.2026).
  ZH: {
    name: null, telefon: null, seite: 'https://www.zh.ch/de/soziales/ergaenzungsleistungen-ahv-iv.html', formular: null, sprache: 'de', einreichen: 'gemeinde',
    staedte: [
      { ort: 'Zürich', name: 'Amt für Zusatzleistungen zur AHV/IV der Stadt Zürich', telefon: '044 412 61 11', seite: 'https://www.stadt-zuerich.ch/azl', formular: null },
      { ort: 'Winterthur', name: 'Zusatzleistungen zur AHV/IV der Stadt Winterthur', telefon: '052 267 64 84', seite: 'https://stadt.winterthur.ch/themen/alter-gesundheit-soziales/finanzielle-und-soziale-unterstuetzung/zusatzleistungen-zur-ahv-iv', formular: 'https://stadt.winterthur.ch/download/media/10214/Neuanmeldung%20inkl.%20Merkbl%C3%A4tter%2010.2026_1.pdf' },
    ],
  },
};

// Alle 26 Einträge am selben Tag gemessen (Tabelle in docs/sources/el-stellen-kantone-2026.md). Wer einen
// Kanton später neu prüft, setzt dessen Datum hier einzeln.
const P = '2026-12-21';
export const EL_STELLEN_GEPRUEFT = Object.fromEntries(Object.keys(EL_STELLEN).map((k) => [k, P]));

// Quelle für Zuständigkeit und Anspruchsbeginn, auf dem Blatt genannt.
export const EL_STELLEN_QUELLEN = {
  verzeichnis: 'https://www.ahv-iv.ch/de/Kontakte/Kantonale-Stellen-f%C3%BCr-Erg%C3%A4nzungsleistungen-%C3%9Cberbr%C3%BCckungsleistungen',
  merkblatt502: 'https://www.ahv-iv.ch/p/5.02.d',
};

const klein = (s) => String(s || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Die Stelle für einen Wohnort. Für ZH: die Stadt, wenn der eingetragene Ort genau «Zürich» oder
// «Winterthur» heisst; sonst die Gemeinde-Regel (kein Raten über die Postleitzahl).
export function elStelleFuer(canton, ort) {
  const k = EL_STELLEN[canton];
  if (!k) return null;
  if (!k.staedte) return { kanton: canton, ...k, gemeinde: false };
  const stadt = k.staedte.find((s) => klein(s.ort) === klein(ort));
  if (stadt) return { kanton: canton, sprache: k.sprache, einreichen: null, ...stadt, gemeinde: false };
  return { kanton: canton, ...k, gemeinde: true };
}
