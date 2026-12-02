import { QuestionItem } from '../data/questions';
import { MEF_2026_QCM_300 } from '../data/mef2026_qcm300';
import {
  MEF_2026_ALGO_POO_QCM,
  MEF_2026_ANNALES_CORRIGEES,
  MEF_2026_SQL_QCM,
  MEF_2026_UML_SYS_QCM,
  MEF_2026_WEB_QCM,
} from '../data/mef2026_modules_qcm';
import {
  MEF_2026_CULTURE_GENERALE_QCM,
  MEF_2026_EXAMEN_BLANC_1,
  MEF_2026_EXAMEN_BLANC_2,
} from '../data/mef2026_culture_examens';
import {
  SANTE_2014_CONCOURS_07,
  SANTE_2019_CONCOURS_39,
  SANTE_2021_CONCOURS_53_63,
  SANTE_2022_CONCOURS_65,
  SANTE_2023_CONCOURS_81_98,
} from '../data/sante_concours_qcm';

export type ExamYear =
  | 'partie09-300qcm'
  | 'partie12-blanc1'
  | 'partie12-blanc2'
  | 'partie11-culture'
  | 'partie10-annales'
  | 'partie05-sql'
  | 'partie06-web'
  | 'partie07-08-uml-sys'
  | 'partie03-04-algo-poo'
  | 'sante-2019-39'
  | 'sante-2023-81-98'
  | 'sante-2022-65'
  | 'sante-2021-53-63'
  | 'sante-2014-07';

export interface ExamConfig {
  year: ExamYear;
  badgeLabel: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  note?: string;
  pdfId: string;
  secondaryPdfId?: string;
  questionPrefix: 'Q';
  choiceLetters: string[];
  explanationTitle: string;
  questions: QuestionItem[];
}

export const EXAM_CONFIGS: Record<ExamYear, ExamConfig> = {
  'partie09-300qcm': {
    year: 'partie09-300qcm',
    badgeLabel: 'PARTIE 09 · 300 QCM INTENSIFS (QUESTIONS + CORRIGÉS EXPLIQUÉS)',
    tabLabel: 'Partie 09 : 300 QCM Intensifs',
    title: '300 QCM Intensifs — Spécialité Développement Informatique',
    subtitle:
      'SQL & Merise (96) · Web, PHP & JS (70) · Java & POO (38) · Systèmes, Réseaux & Sécurité (34) · Algorithmique (24) · Fondamentaux (18) · UML, Scrum & Git (20)',
    note: 'Entraînement intensif complet de 300 questions originales inspirées des sujets MEF 2023, TGR 2014, Équipement 2019 et FSJES Oujda 2023.',
    pdfId: 'partie09_questions',
    secondaryPdfId: 'partie09_corriges',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: MEF_2026_QCM_300,
  },
  'partie12-blanc1': {
    year: 'partie12-blanc1',
    badgeLabel: 'PARTIE 12 · EXAMEN BLANC 1 — NIVEAU ACCESSIBLE (36 QCM)',
    tabLabel: 'Partie 12 : Examen Blanc 1 (36 Q)',
    title: 'Examen Blanc n° 1 — Niveau Accessible (Bloc A + Bloc B3)',
    subtitle:
      'Bloc A : 20 QCM Culture Générale bilingue FR/AR (0,25 pt) · Bloc B3 : 16 QCM Spécialité Développement Informatique (0,50 pt)',
    note: 'Calibré sur le format du concours MEF (Durée conseillée : 60 min · Note sur 13 pour la partie QCM).',
    pdfId: 'partie12',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: MEF_2026_EXAMEN_BLANC_1,
  },
  'partie12-blanc2': {
    year: 'partie12-blanc2',
    badgeLabel: 'PARTIE 12 · EXAMEN BLANC 2 — NIVEAU AVANCÉ (36 QCM)',
    tabLabel: 'Partie 12 : Examen Blanc 2 (36 Q)',
    title: 'Examen Blanc n° 2 — Niveau Avancé (Bloc A + Bloc B3)',
    subtitle:
      'Bloc A : 20 QCM Culture Générale & Calculs Budgétaires FR/AR · Bloc B3 : 16 QCM Avancés SQL, Java, JS, CSS, HTTP & Algorithmique',
    note: 'Sujet d’approfondissement avec cas limites SQL (NULL, LEFT JOIN, HAVING), surcharge Java, mutation JS et calculs économiques.',
    pdfId: 'partie12',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: MEF_2026_EXAMEN_BLANC_2,
  },
  'partie11-culture': {
    year: 'partie11-culture',
    badgeLabel: 'PARTIE 11 · CULTURE GÉNÉRALE FR / AR — الثقافة العامة (40 QCM)',
    tabLabel: 'Partie 11 : Culture Générale FR/AR (40 Q)',
    title: 'Culture Générale Bilingue (Français / العربية) — Examen Blanc 40 QCM',
    subtitle:
      'Institutions & Constitution 2011 · Finances publiques & PLF 2027 · Indicateurs HCP, BAM & CGI 2026 · Histoire nationale & Actualités du Maroc',
    note: 'Toutes les questions, propositions et explications sont présentées en version bilingue Français / Arabe.',
    pdfId: 'partie11',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé / التصحيح',
    questions: MEF_2026_CULTURE_GENERALE_QCM,
  },
  'partie10-annales': {
    year: 'partie10-annales',
    badgeLabel: 'PARTIE 10 · EXAMENS DE SPÉCIALITÉ CORRIGÉS (MEF 2023 + TGR 2014)',
    tabLabel: 'Partie 10 : Annales MEF 2023 & TGR 2014 (56 Q)',
    title: 'Examens Officiels Corrigés — MEF (18 juin 2023) & TGR (28 décembre 2014)',
    subtitle:
      '16 questions du concours MEF 2023 (Bloc B3) + 40 questions du concours TGR 2014 (SQL, Merise, Java, Web, Réseaux, Sécurité & Algo)',
    note: 'Corrigé pédagogique détaillé des 56 questions techniques issues des deux sessions officielles.',
    pdfId: 'partie10',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Analyse',
    questions: MEF_2026_ANNALES_CORRIGEES,
  },
  'partie05-sql': {
    year: 'partie05-sql',
    badgeLabel: 'PARTIE 05 · BASES DE DONNÉES, MERISE & SQL (24 QCM)',
    tabLabel: 'Partie 05 : SQL & BDD (24 Q)',
    title: 'Bases de Données Relationnelles, Merise (MCD/MLD) & SQL',
    subtitle:
      'Clés primaires & étrangères · Formes normales (1FN, 2FN, 3FN) · Jointures (LEFT/CROSS) · Logique ternaire NULL · GROUP BY / HAVING · Triggers & Transactions ACID',
    pdfId: 'partie05',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: MEF_2026_SQL_QCM,
  },
  'partie06-web': {
    year: 'partie06-web',
    badgeLabel: 'PARTIE 06 · DÉVELOPPEMENT WEB FULL-STACK (34 QCM)',
    tabLabel: 'Partie 06 : Dév. Web (34 Q)',
    title: 'Développement Web — HTML5, CSS3, JavaScript, PHP/PDO, Laravel & React',
    subtitle:
      'Formulaires HTML · Box-model, Flexbox & Grid · DOM, Événements & Tableaux JS · Sessions PHP & PDO · Commandes Artisan Laravel & React/Vite',
    pdfId: 'partie06',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: MEF_2026_WEB_QCM,
  },
  'partie07-08-uml-sys': {
    year: 'partie07-08-uml-sys',
    badgeLabel: 'PARTIES 07 & 08 · GÉNIE LOGICIEL, UML, GIT, SYSTÈMES, RÉSEAUX & SÉCURITÉ (27 QCM)',
    tabLabel: 'Parties 07–08 : UML, Git, Réseaux & Sécurité (27 Q)',
    title: 'Génie Logiciel, UML 2.5, Scrum, Git, Systèmes (Linux/OS), Réseaux IP & Cybersécurité',
    subtitle:
      'Partie 07 (12 QCM : Scrum, Diagrammes UML, Tests & Commandes Git) + Partie 08 (15 QCM : Processus/Threads, Droits Linux, OSI, CIDR, DNS/DHCP & Sécurité OWASP)',
    pdfId: 'partie07',
    secondaryPdfId: 'partie08',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: MEF_2026_UML_SYS_QCM,
  },
  'partie03-04-algo-poo': {
    year: 'partie03-04-algo-poo',
    badgeLabel: 'PARTIES 03 & 04 · ALGORITHMIQUE, C, C++ & JAVA POO (15 QCM)',
    tabLabel: 'Parties 03–04 : Algo & POO Java/C++ (15 Q)',
    title: 'Algorithmique, Complexité, Pointeurs C/C++ et Programmation Orientée Objet Java',
    subtitle:
      'Partie 03 (6 QCM : Tableaux, Modulo, Dichotomie, Complexité Big-O, Récursivité & Pointeurs) + Partie 04 (9 QCM : Passage par valeur/adresse, virtual C++, Références Java, Interfaces, Exceptions & HashMap)',
    pdfId: 'partie03',
    secondaryPdfId: 'partie04',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: MEF_2026_ALGO_POO_QCM,
  },
  'sante-2019-39': {
    year: 'sante-2019-39',
    badgeLabel: 'CONCOURS MINISTÈRE DE LA SANTÉ N° 39 · 22 SEPTEMBRE 2019 (60 QCM CORRIGÉS)',
    tabLabel: 'Santé 2019 [N°39] (60 Q)',
    title: 'Concours Ministère de la Santé (22 Septembre 2019) — Technicien 3e Grade Informatique',
    subtitle:
      'Épreuve officielle intégrale (Q1 à Q60) : Architecture & OS · Réseaux TCP/IP · Bases de Données SQL/Merise · Algorithmique & Programmation · Développement Web · Culture Santé',
    note: 'Sujet officiel complet de 60 QCM du concours du Ministère de la Santé (session du 22/09/2019 — recueil Oussama Nazih) avec corrigé détaillé.',
    pdfId: 'sante_2019_39',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: SANTE_2019_CONCOURS_39,
  },
  'sante-2023-81-98': {
    year: 'sante-2023-81-98',
    badgeLabel: 'CONCOURS MINISTÈRE DE LA SANTÉ N° 81 & N° 98 · SESSIONS AVRIL & OCTOBRE 2023 (34 QCM)',
    tabLabel: 'Santé 2023 [N°81 & N°98] (34 Q)',
    title: 'Concours Ministère de la Santé et de la Protection Sociale — Sessions 02 Avril & 15 Octobre 2023',
    subtitle:
      'Loi-cadre 06-22 & Système National de Santé · GST & AMO · Génie Logiciel & UML · SQL & SGBDR · Développement Web & API · Réseaux & Cybersécurité',
    note: 'Sélection corrigée des questions clés issues des concours N° 81 (02/04/2023) et N° 98 (15/10/2023) — Partie Commune Santé + Spécialité Informatique.',
    pdfId: 'sante_2023_98',
    secondaryPdfId: 'sante_2023_81',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: SANTE_2023_CONCOURS_81_98,
  },
  'sante-2022-65': {
    year: 'sante-2022-65',
    badgeLabel: 'CONCOURS MINISTÈRE DE LA SANTÉ N° 65 · 18 SEPTEMBRE 2022 (32 QCM)',
    tabLabel: 'Santé 2022 [N°65] (32 Q)',
    title: 'Concours Ministère de la Santé et de la Protection Sociale (18 Septembre 2022) — Option Informatique',
    subtitle:
      'Loi-cadre 09-21 (Protection sociale) · Digitalisation hospitalière · SQL & Merise · Programmation POO & Web · Réseaux TCP/IP, Linux & Sécurité',
    note: 'Questions représentatives corrigées et expliquées de la session du 18 septembre 2022 (Concours N° 65 — Techniciens 3ème grade).',
    pdfId: 'sante_2022_65',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: SANTE_2022_CONCOURS_65,
  },
  'sante-2021-53-63': {
    year: 'sante-2021-53-63',
    badgeLabel: 'CONCOURS MINISTÈRE DE LA SANTÉ N° 53 & N° 63 · SESSIONS MARS & NOVEMBRE 2021 (39 QCM)',
    tabLabel: 'Santé 2021 [N°53 & N°63] (39 Q)',
    title: 'Concours Ministère de la Santé (28 Mars & 21 Novembre 2021) — Maintenance, Réseaux & Informatique',
    subtitle:
      'Concours N° 53 (Maintenance informatique et réseaux) + Concours N° 63 (Option Informatique) : Matériel, RAID, VLAN, Adressage IP, Linux, SQL, UML, POO & Web',
    note: 'Synthèse interactive corrigée des deux concours 2021 du Ministère de la Santé (recueils N° 53 et N° 63 — Oussama Nazih).',
    pdfId: 'sante_2021_53',
    secondaryPdfId: 'sante_2021_63',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: SANTE_2021_CONCOURS_53_63,
  },
  'sante-2014-07': {
    year: 'sante-2014-07',
    badgeLabel: 'CONCOURS MINISTÈRE DE LA SANTÉ N° 07 · SESSION 2014 — RÉSEAUX INFORMATIQUES (15 QCM)',
    tabLabel: 'Santé 2014 [N°07] (15 Q)',
    title: 'Concours Ministère de la Santé (2014) — Spécialité : Techniques des Réseaux Informatiques',
    subtitle:
      'Modèle OSI & TCP/IP · Adressage IPv4 & Sous-réseaux · Équipements (Switch, Routeur) · Services DNS, DHCP, SSH, FTP · Commandes réseau & Sécurité',
    note: 'QCM corrigés issus du concours N° 07 (Ministère de la Santé 2014 — Techniques des Réseaux Informatiques, recueil Oussama Nazih).',
    pdfId: 'sante_2014_07',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'Corrigé & Explication',
    questions: SANTE_2014_CONCOURS_07,
  },
};
