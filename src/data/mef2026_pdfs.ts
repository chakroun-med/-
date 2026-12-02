export interface PdfDocumentItem {
  id: string;
  partLabel: string;
  title: string;
  titleAr: string;
  subtitle: string;
  pages: number;
  category: 'guide' | 'cours' | 'qcm' | 'examens';
  fileUrl: string;
  highlights: string[];
  linkedQuizId?: string;
}

export const MEF_2026_PDFS: PdfDocumentItem[] = [
  {
    id: 'partie01',
    partLabel: 'Partie 01',
    title: 'Présentation du Concours MEF 2026',
    titleAr: 'تقديم مباراة وزارة الاقتصاد والمالية 2026',
    subtitle: 'Concours de recrutement des Techniciens de 3ème grade — Échelle 9 (Spécialité : Développement Informatique — 21 postes / 443 total)',
    pages: 15,
    category: 'guide',
    fileUrl: '/assets/aistudio/MEF-2026-Partie01-Presentation-Concours_4c83559d.pdf',
    highlights: [
      'Fiche signalétique : Code C 44625/26, 443 postes (21 Développement Informatique)',
      'Conditions de participation, quotas réservés (25% et 7%) et dossier en ligne',
      'Déroulement des épreuves : Écrit (2h, coeff 2, seuil 12/20) et Oral/Pratique (15-30 min, coeff 2)',
      'Méthode de révision, planning hebdomadaire et FAQ candidats'
    ]
  },
  {
    id: 'partie02',
    partLabel: 'Partie 02',
    title: 'Fondamentaux de l’Informatique',
    titleAr: 'أساسيات المعلوميات وبنية الحاسوب',
    subtitle: 'Architecture d’un ordinateur, CPU, hiérarchie mémoire, systèmes de numération (bases 2, 10, 16), ASCII/Unicode/UTF-8, OS et formats de fichiers',
    pages: 15,
    category: 'cours',
    fileUrl: '/assets/aistudio/MEF-2026-Partie02-Fondamentaux-de-l-Informatique-V3_16c117e3.pdf',
    highlights: [
      'Donnée, information, traitement et modèle de Von Neumann',
      'Processeur (UAL, registres, cycle Fetch-Decode-Execute), RAM, SRAM/DRAM, cache et mémoire virtuelle',
      'Conversions binaire, décimal et hexadécimal + unités (ko, Kio, Mo, Mio, Go, Gio)',
      'Codage ASCII (7 bits), Unicode et UTF-8/16/32 + 9 exercices de synthèse corrigés'
    ],
    linkedQuizId: 'p02_p04_qcm'
  },
  {
    id: 'partie03',
    partLabel: 'Partie 03',
    title: 'Algorithmique et Programmation',
    titleAr: 'الخوارزميات والبرمجة',
    subtitle: 'Variables, types, opérateurs, conditions, boucles, tableaux, matrices, fonctions, récursivité, recherche/tri, pointeurs et complexité O()',
    pages: 30,
    category: 'cours',
    fileUrl: '/assets/aistudio/MEF-2026-Partie03-Algorithmique-et-Programmation-V1_0c294563.pdf',
    highlights: [
      'Structures de contrôle (SI/SINON, SELON, POUR, TANT QUE, RÉPÉTER...JUSQU’À)',
      'Tableaux 1D et Matrices 2D : parcours, insertion, suppression, transposée et diagonales',
      'Fonctions, procédures, passage par valeur/référence, récursivité et pointeurs C/C++',
      'Recherche séquentielle O(n), dichotomique O(log n), tris (sélection, insertion, fusion) + QCM et exercices'
    ],
    linkedQuizId: 'p02_p04_qcm'
  },
  {
    id: 'partie04',
    partLabel: 'Partie 04',
    title: 'Programmation Orientée Objet (C, C++ et Java)',
    titleAr: 'البرمجة الكائنية التوجه (C و C++ و Java)',
    subtitle: 'Du C procédural aux objets en C++ et Java : classes, constructeurs, encapsulation, héritage, polymorphisme, interfaces, exceptions, collections et JVM',
    pages: 15,
    category: 'cours',
    fileUrl: '/assets/aistudio/MEF-2026-Partie04-Programmation-Orientee-Objet-V1_cb6b2f1e.pdf',
    highlights: [
      'C procédural (struct, pointeurs) et passage par valeur, adresse et référence C++',
      'Classes C++ : constructeur, destructeur, virtual, override et polymorphisme',
      'Java : types primitifs vs références, extends, implements, abstract, surcharge vs redéfinition',
      'Exceptions (try/catch/finally, throws), Collections (List, Set, Map, Deque) et JVM/JRE/JDK + 9 QCM'
    ],
    linkedQuizId: 'p02_p04_qcm'
  },
  {
    id: 'partie05',
    partLabel: 'Partie 05',
    title: 'Bases de Données et SQL',
    titleAr: 'قواعد البيانات ولغة SQL',
    subtitle: 'SGBDR, modélisation Merise (MCD/MLD), clés et contraintes, normalisation (1FN, 2FN, 3FN), jointures SQL, sous-requêtes, agrégats, triggers et ACID',
    pages: 23,
    category: 'cours',
    fileUrl: '/assets/aistudio/MEF-2026-Partie05-Bases-de-Donnees-et-SQL-V1_8a2ea581.pdf',
    highlights: [
      'Passage du MCD au MLD : entités, associations, cardinalités (1:N, N:N, 1:1) et clés (PK, FK)',
      'Normalisation 1FN, 2FN, 3FN et élimination des dépendances partielles et transitives',
      'SQL : DDL/DML, INNER/LEFT/RIGHT/FULL/CROSS JOIN, filtrage ON vs WHERE et logique à 3 valeurs (NULL)',
      'GROUP BY / HAVING, sous-requêtes (IN, EXISTS), procédures, triggers (OLD/NEW), transactions ACID + 24 QCM'
    ],
    linkedQuizId: 'p05_sql_qcm'
  },
  {
    id: 'partie06',
    partLabel: 'Partie 06',
    title: 'Développement Web (HTML, CSS, JS, PHP, Laravel & React)',
    titleAr: 'تطوير الويب (HTML, CSS, JS, PHP, Laravel, React)',
    subtitle: 'Formulaires HTML5, CSS3 (Box model, Flexbox, Grid), JavaScript ES6+ & DOM, PHP & PDO, HTTP/HTTPS, MVC Laravel 11, React & Vite, API REST + 34 QCM',
    pages: 46,
    category: 'cours',
    fileUrl: '/assets/aistudio/MEF-2026-Partie06-Developpement-Web-V3_a01c796f.pdf',
    highlights: [
      'HTML5 sémantique, contrôles de formulaires et CSS3 (content-box vs border-box, Flexbox, Grid, Media queries)',
      'JavaScript : let/const, tableaux (map, filter, reduce, slice, splice, sort), DOM, événements et JSON/fetch',
      'PHP 8 & PDO : sessions, requêtes préparées, transactions et architecture MVC avec Laravel 11 (Artisan, Eloquent)',
      'React & Vite (useState, props, key, useEffect) et API REST (statuts HTTP 200, 201, 204, 400, 401, 403, 404, 422, 500) + 34 QCM'
    ],
    linkedQuizId: 'p06_web_qcm'
  },
  {
    id: 'partie07',
    partLabel: 'Partie 07',
    title: 'Génie Logiciel, UML, Scrum et Git',
    titleAr: 'هندسة البرمجيات و UML و Scrum و Git',
    subtitle: 'Cycle de vie logiciel, Agile & Scrum, Merise, diagrammes UML (Classes, Séquence, Cas d’utilisation), tests logiciels, Git/GitHub et gestion de projet',
    pages: 17,
    category: 'cours',
    fileUrl: '/assets/aistudio/MEF-2026-Partie07-Genie-Logiciel-et-UML-V3_1c61c159.pdf',
    highlights: [
      'Cycle de vie logiciel, Agile et Scrum (Product Owner, Scrum Master, Developers, Sprint, Review, Retrospective)',
      'Diagrammes UML : Classes (visibilité +, -, #, ~, généralisation, réalisation, composition), Séquence (alt, opt, loop) et Cas d’utilisation (include, extend)',
      'Tests logiciels (unitaire, intégration, système, acceptation, régression, boîte noire/blanche)',
      'Commandes Git & GitHub (init, clone, add, commit, diff --staged, switch, fetch, pull, merge, revert, rebase, PR) + 12 QCM'
    ],
    linkedQuizId: 'p07_p08_qcm'
  },
  {
    id: 'partie08',
    partLabel: 'Partie 08',
    title: 'Systèmes, Réseaux et Sécurité',
    titleAr: 'أنظمة التشغيل والشبكات والأمن المعلوماتي',
    subtitle: 'Commandes Linux et Windows (PowerShell/CMD), processus et threads, mémoire virtuelle, systèmes de fichiers, OSI/TCP-IP, adressage IPv4/IPv6 et sécurité (SQLi, XSS, MFA)',
    pages: 25,
    category: 'cours',
    fileUrl: '/assets/aistudio/MEF-2026-Partie08-Systemes-Reseaux-et-Securite-V2_f25468fd.pdf',
    highlights: [
      'Administration Linux (grep, chmod 640, df/du, ps, systemctl) et Windows PowerShell (Get-Process, Get-Service, Get-Content -Tail)',
      'Processus vs Threads (tas partagé, pile propre), mémoire virtuelle (table des pages, défaut de page) et NTFS/ext4/FAT32',
      'Modèles OSI (7 couches) et TCP/IP, adressage IPv4 CIDR (/24 à /29), IPv6, DNS (A, AAAA, MX), DHCP (UDP 67/68)',
      'Sécurité défensive : Authentification vs Autorisation, Argon2id + sel, Phishing, SQL Injection (requêtes préparées) et XSS (textContent) + 15 QCM'
    ],
    linkedQuizId: 'p07_p08_qcm'
  },
  {
    id: 'partie09_questions',
    partLabel: 'Partie 09 (Cahier)',
    title: '300 QCM Intensifs — Cahier de Questions',
    titleAr: '300 سؤال متعدد الاختيارات — دفتر الأسئلة',
    subtitle: '300 QCM calibrés sur les annales marocaines : SQL & Merise (96), Web/PHP/JS (70), Java/POO (38), Systèmes/Réseaux/Sécurité (34), Algo (24), Fondamentaux (18), UML (10), Scrum/Git (10)',
    pages: 54,
    category: 'qcm',
    fileUrl: '/assets/aistudio/MEF-2026-Partie09-300-QCM-Questions_fcbd92b1.pdf',
    highlights: [
      'Questions Q001 à Q096 : SQL, bases de données et Merise (32%)',
      'Questions Q097 à Q166 : Web, PHP, JavaScript, CSS, Laravel et React (23.3%)',
      'Questions Q167 à Q238 : Java/POO (38 Q) et Systèmes, réseaux & sécurité (34 Q)',
      'Questions Q239 à Q300 : Algorithmique (24 Q), Fondamentaux (18 Q), UML (10 Q), Scrum/Tests/Git (10 Q)'
    ],
    linkedQuizId: 'p09_300_qcm'
  },
  {
    id: 'partie09_corriges',
    partLabel: 'Partie 09 (Corrigés)',
    title: '300 QCM Intensifs — Corrigés Expliqués',
    titleAr: '300 سؤال متعدد الاختيارات — التصحيح المفصل مع التعليل',
    subtitle: 'Réponses exactes et explications détaillées pour les 300 QCM intensifs (Q001 à Q300)',
    pages: 54,
    category: 'qcm',
    fileUrl: '/assets/aistudio/MEF-2026-Partie09-300-QCM-Corrections_7057c009.pdf',
    highlights: [
      'Corrigé détaillé question par question de Q001 à Q300',
      'Explications des calculs (sous-réseaux IPv4, sommes algorithmiques, tailles en bits, boîtes CSS)',
      'Justification des règles SQL, Java, JavaScript, PHP, UML, Git et Scrum'
    ],
    linkedQuizId: 'p09_300_qcm'
  },
  {
    id: 'partie10',
    partLabel: 'Partie 10',
    title: 'Examens de Spécialité Corrigés (MEF 2023 & TGR 2014)',
    titleAr: 'تصحيح مباريات سابقة (وزارة المالية 2023 والخزينة العامة 2014)',
    subtitle: '56 questions techniques corrigées et expliquées : Examen 1 MEF (18 juin 2023 — Bloc B3, 16 questions) & Examen 2 TGR (28 décembre 2014 — 40 questions)',
    pages: 6,
    category: 'examens',
    fileUrl: '/assets/aistudio/MEF-2026-Partie10-Examens-corriges_abdb48f9.pdf',
    highlights: [
      'Examen 1 — Ministère de l’Économie et des Finances (18 juin 2023) : 16 questions B3-01 à B3-16 corrigées',
      'Examen 2 — Trésorerie Générale du Royaume (28 décembre 2014) : 40 questions corrigées et commentées',
      'Analyse des pièges de transcription SQL, Java, XML/DTD, réseaux et algorithmique'
    ],
    linkedQuizId: 'p10_annales'
  },
  {
    id: 'partie11',
    partLabel: 'Partie 11',
    title: 'Culture Générale Bilingue (FR / AR) + Examen Blanc 40 QCM',
    titleAr: 'الثقافة العامة (فرنسي / عربي) — بنك المراجعة واختبار تجريبي (40 سؤالاً)',
    subtitle: 'Maroc : Fêtes et histoire, institutions, finances publiques (Loi de finances 2026, PLF 2027, TVA, Cour des comptes, TGR, DGI, AMMC, BAM, HCP) — 46 fiches R01–R46 + 40 QCM bilingues',
    pages: 34,
    category: 'examens',
    fileUrl: '/assets/aistudio/MEF-2026-Partie11-Culture-generale-FR-AR_e3c84a83.pdf',
    highlights: [
      'Banque de révision bilingue FR/AR : 46 repères essentiels (R01 à R46)',
      'Fêtes nationales, dates historiques, Constitution 2011, Parlement (395 sièges)',
      'Finances publiques, indicateurs HCP/BAM 2026, projets structurants (Tanger Med 3, RSU, Génération Green)',
      'Examen blanc bilingue de 40 QCM (Q01 à Q40) avec corrigé explicatif en français et en arabe'
    ],
    linkedQuizId: 'p11_culture'
  },
  {
    id: 'partie12',
    partLabel: 'Partie 12',
    title: 'Examens Blancs Complets (Examen 1 Accessible & Examen 2 Avancé)',
    titleAr: 'امتحانات تجريبية شاملة (الامتحان 1 والامتحان 2 مع التصحيح)',
    subtitle: 'Deux examens blancs complets (2 × 36 questions = 72 QCM) calqués sur le format officiel MEF (Bloc A : 20 Q Culture générale FR/AR + Bloc B3 : 16 Q Développement informatique)',
    pages: 22,
    category: 'examens',
    fileUrl: '/assets/aistudio/MEF-2026-Partie12-Examens-blancs_10722b1d.pdf',
    highlights: [
      'Examen 1 (Niveau accessible — 60 min, /13 pts) : 20 Q Culture générale (A-01 à A-20) + 16 Q Spécialité (B3-01 à B3-16)',
      'Examen 2 (Niveau avancé — 60 min, /13 pts) : 20 Q Culture générale et calculs économiques + 16 Q Spécialité avancées',
      'Corrigés complets et barème officiel (0,25 pt par question Bloc A ; 0,50 pt par question Bloc B3)'
    ],
    linkedQuizId: 'p12_examens_blancs'
  },
  {
    id: 'sante_2014_07',
    partLabel: 'Santé N° 07 (2014)',
    title: 'Concours Ministère de la Santé (2014) — Techniques des Réseaux Informatiques',
    titleAr: 'مباراة وزارة الصحة 2014 — تقنيات الشبكات المعلوماتية (مع التصحيح)',
    subtitle: 'Concours de recrutement des Techniciens de 3ème grade (Session 2014) — Épreuve corrigée sur les réseaux TCP/IP, topologies, Linux, Windows Server & sécurité (Oussama Nazih)',
    pages: 3,
    category: 'examens',
    fileUrl: '/assets/aistudio/_7__Ministe_re_de_la_sante_-_OUSSAMA_NAZIH_ac7e5ac7.pdf',
    highlights: [
      'Adressage IPv4, masques de sous-réseau, classes IP et routage',
      'Topologies réseaux, équipements (Switch, Routeur, Hub) et couches OSI',
      'Administration systèmes Linux / Windows Server et protocoles (DNS, DHCP, FTP, SSH)'
    ],
    linkedQuizId: 'sante-2014-07'
  },
  {
    id: 'sante_2019_39',
    partLabel: 'Santé N° 39 (2019)',
    title: 'Concours Ministère de la Santé (22 Septembre 2019) — Option Informatique (60 QCM Corrigés)',
    titleAr: 'مباراة وزارة الصحة (22 شتنبر 2019) — تخصص المعلوميات (60 سؤالاً مع التصحيح المفصل)',
    subtitle: 'Épreuve officielle complète de 60 QCM avec corrigés détaillés : Développement, Bases de données SQL/Merise, Réseaux, Systèmes d’exploitation, Architecture & Culture générale (Oussama Nazih)',
    pages: 15,
    category: 'examens',
    fileUrl: '/assets/aistudio/_39_OUSSAMA_NAZIH_-_Ministe_re_de_la_Sante___2019__f0d30a0c.pdf',
    highlights: [
      '60 QCM officiels intégralement corrigés et expliqués (Q1 à Q60)',
      'SQL, Merise, Algorithmique, Programmation orientée objet & Développement Web',
      'Architecture des ordinateurs, systèmes d’exploitation Linux/Windows et réseaux TCP/IP'
    ],
    linkedQuizId: 'sante-2019-39'
  },
  {
    id: 'sante_2021_53',
    partLabel: 'Santé N° 53 (Mars 2021)',
    title: 'Concours Ministère de la Santé (28 Mars 2021) — Maintenance Informatique et Réseaux (60 QCM)',
    titleAr: 'مباراة وزارة الصحة (28 مارس 2021) — صيانة المعلوميات والشبكات (60 سؤالاً)',
    subtitle: 'Concours de recrutement des Techniciens 3ème grade (28/03/2021) — 60 QCM sur la maintenance matérielle/logicielle, réseaux, sécurité, systèmes et bases de données (Oussama Nazih)',
    pages: 12,
    category: 'examens',
    fileUrl: '/assets/aistudio/_53__Ministe_re_de_la_Sante__-_OUSSAMA_NAZIH__2021__3d4b52a8.pdf',
    highlights: [
      'Diagnostic matériel, BIOS/UEFI, mémoire RAM, disques SSD/RAID et alimentation',
      'Réseaux informatiques : VLAN, câblage RJ45/Fibre, adressage IPv4/IPv6, Wi-Fi et pare-feu',
      'Administration systèmes Windows/Linux, dépannage réseau et sécurité informatique'
    ],
    linkedQuizId: 'sante-2021-53-63'
  },
  {
    id: 'sante_2021_63',
    partLabel: 'Santé N° 63 (Nov. 2021)',
    title: 'Concours Ministère de la Santé (21 Novembre 2021) — Option Informatique (80 QCM)',
    titleAr: 'مباراة وزارة الصحة (21 نونبر 2021) — تخصص المعلوميات (80 سؤالاً)',
    subtitle: 'Concours de recrutement des Techniciens de 3ème grade (21/11/2021) — 80 QCM couvrant le système de santé marocain, le développement logiciel, les bases de données et les réseaux (Oussama Nazih)',
    pages: 12,
    category: 'examens',
    fileUrl: '/assets/aistudio/_63__Ministe_re_de_la_Sante___2021__-_OUSSAMA_NAZIH_b70fed78.pdf',
    highlights: [
      'Questions générales sur le secteur de la santé au Maroc et l’organisation hospitalière',
      'Génie logiciel, UML, Merise, SQL, Programmation orientée objet et technologies Web',
      'Systèmes d’exploitation, réseaux informatiques, virtualisation et cybersécurité'
    ],
    linkedQuizId: 'sante-2021-53-63'
  },
  {
    id: 'sante_2022_65',
    partLabel: 'Santé N° 65 (2022)',
    title: 'Concours Ministère de la Santé et de la Protection Sociale (18 Septembre 2022) — Informatique (74 QCM)',
    titleAr: 'مباراة وزارة الصحة والحماية الاجتماعية (18 شتنبر 2022) — تخصص المعلوميات (74 سؤالاً)',
    subtitle: 'Épreuve officielle du 18/09/2022 (Techniciens 3ème grade) — 74 QCM : Chantier de la protection sociale, digitalisation santé, SQL, Web, POO, Réseaux & Sécurité (Oussama Nazih)',
    pages: 15,
    category: 'examens',
    fileUrl: '/assets/aistudio/_65__Ministe_re_de_la_sante___2022__-_OUSSAMA_NAZIH_c44be81c.pdf',
    highlights: [
      'Loi-cadre 09-21 sur la protection sociale, AMO, gouvernance hospitalière et santé numérique',
      'Développement informatique : algorithmique, structures de données, SQL, PHP/JS et POO',
      'Architecture réseau, protocoles TCP/IP, administration Linux et sécurité des systèmes d’information'
    ],
    linkedQuizId: 'sante-2022-65'
  },
  {
    id: 'sante_2023_81',
    partLabel: 'Santé N° 81 (Avril 2023)',
    title: 'Concours Ministère de la Santé et de la Protection Sociale (02 Avril 2023) — Informatique (70 QCM)',
    titleAr: 'مباراة وزارة الصحة والحماية الاجتماعية (02 أبريل 2023) — تخصص المعلوميات (70 سؤالاً)',
    subtitle: 'Concours Techniciens de 3ème grade (02/04/2023) — 70 QCM : Réforme du système national de santé (Loi-cadre 06-22), génie logiciel, bases de données, développement Web et réseaux',
    pages: 11,
    category: 'examens',
    fileUrl: '/assets/aistudio/_81__Ministe_re_de_la_sante__-_02042023_40421f60.pdf',
    highlights: [
      'Loi-cadre 06-22 relative au système national de santé, GST (Groupements Sanitaires Territoriaux) et dossier médical partagé',
      'Conception UML/Merise, requêtes SQL avancées, développement Web et API REST',
      'Réseaux, adressage IP, sécurité applicative, systèmes Linux/Windows et cloud/virtualisation'
    ],
    linkedQuizId: 'sante-2023-81-98'
  },
  {
    id: 'sante_2023_98',
    partLabel: 'Santé N° 98 (Oct. 2023)',
    title: 'Concours Ministère de la Santé et de la Protection Sociale (15 Octobre 2023) — Informatique (80 QCM)',
    titleAr: 'مباراة وزارة الصحة والحماية الاجتماعية (15 أكتوبر 2023) — تخصص المعلوميات (80 سؤالاً)',
    subtitle: 'Épreuve complète du 15/10/2023 — 80 QCM : 40 QCM Partie Commune (Santé publique, Loi 06-22, institutions) + 40 QCM Spécialité Informatique (Dév, SQL, Réseaux, Sécurité)',
    pages: 15,
    category: 'examens',
    fileUrl: '/assets/aistudio/_98__Ministe_re_de_la_sante__2023_5574cacf.pdf',
    highlights: [
      'Partie 1 (40 QCM) : Culture générale, système national de santé, Loi-cadre 06-22, Haute Autorité de la Santé, AMO/RSU',
      'Partie 2 (40 QCM) : Spécialité Informatique — Algorithmique, POO, SQL, Développement Web, Réseaux TCP/IP et Cybersécurité',
      'Format officiel chronométré avec propositions multiples A, B, C, D'
    ],
    linkedQuizId: 'sante-2023-81-98'
  }
];
