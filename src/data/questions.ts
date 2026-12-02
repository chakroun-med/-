export type QuestionDomain =
  | 'SQL'
  | 'WEB'
  | 'POO'
  | 'SYS'
  | 'ALGO'
  | 'UML'
  | 'CG';

export interface QuestionItem {
  id: number;
  displayId?: string;
  domain: QuestionDomain;
  text: string;
  choices: string[]; // A, B, C, D
  answer: number; // 1=A, 2=B, 3=C, 4=D
  explanation: string;
}

export const DOMAIN_META: Record<
  QuestionDomain,
  { label: string; color: string; cls: string }
> = {
  SQL: {
    label: 'SQL, Bases de données & Merise',
    color: '#059669',
    cls: 'domain-fin',
  },
  WEB: {
    label: 'Web, PHP, JS, Laravel & React',
    color: '#2563eb',
    cls: 'domain-acc',
  },
  POO: {
    label: 'Java, C/C++ & POO',
    color: '#7c3aed',
    cls: 'domain-edu',
  },
  SYS: {
    label: 'Systèmes, Réseaux & Sécurité',
    color: '#ea580c',
    cls: 'domain-mgt',
  },
  ALGO: {
    label: 'Algorithmique & Fondamentaux',
    color: '#0284c7',
    cls: 'domain-acc',
  },
  UML: {
    label: 'Génie Logiciel, UML, Scrum & Git',
    color: '#db2777',
    cls: 'domain-stat',
  },
  CG: {
    label: 'Culture Générale (FR / AR) · الثقافة العامة',
    color: '#b45309',
    cls: 'domain-mgt',
  },
};
