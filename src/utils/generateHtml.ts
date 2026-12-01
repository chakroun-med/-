import { QUESTIONS, DOMAIN_META, QuestionItem } from '../data/questions';
import { QUESTIONS_2021 } from '../data/questions2021';
import { QUESTIONS_2022_IKHTISASAT } from '../data/questions2022_ikhtisasat';
import { QUESTIONS_2023_IQTISAD } from '../data/questions2023_iqtisad';
import { QUESTIONS_2023_IKHTISASAT } from '../data/questions2023_ikhtisasat';
import { QUESTIONS_2024_OCT } from '../data/questions2024_oct';
import { QUESTIONS_2024_IKHTISASAT } from '../data/questions2024_ikhtisasat';
import { QUESTIONS_200_IKHTISASAT } from '../data/questions200_ikhtisasat';

export type ExamYear =
  | '2021'
  | '2022'
  | '2022_ikhtisasat'
  | '2023_iqtisad'
  | '2023_ikhtisasat'
  | '2024_oct'
  | '2024_ikhtisasat'
  | '200_ikhtisasat';

export interface ExamConfig {
  year: ExamYear;
  badgeLabel: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  note?: string;
  filename: string;
  questionPrefix: 'Q' | 'السؤال ';
  choiceLetters: string[];
  explanationTitle: string;
  questions: QuestionItem[];
}

export const EXAM_CONFIGS: Record<ExamYear, ExamConfig> = {
  '2021': {
    year: '2021',
    badgeLabel: 'نموذج امتحان سنة 2021 (دورة دجنبر)',
    tabLabel: 'نماذج امتحان 2021 (دجنبر — 75 سؤالاً)',
    title: 'التصحيح الشامل والتعليل القانوني والمحاسباتي (الأسئلة 1 إلى 75) — دورة دجنبر 2021',
    subtitle: 'مباراة توظيف ملحقي الاقتصاد والإدارة — دورة دجنبر 2021 | موضوع: التدبير المادي والمالي والمحاسباتي لمؤسسات التربية والتعليم العمومي',
    filename: 'tashih_molhaqi_iqtisad_dec2021_Q1_Q75',
    questionPrefix: 'السؤال ',
    choiceLetters: ['أ', 'ب', 'ج', 'د'],
    explanationTitle: 'التعليل القانوني والمحاسباتي:',
    questions: QUESTIONS_2021,
  },
  '2022': {
    year: '2022',
    badgeLabel: 'نموذج امتحان سنة 2022 — الاختبار الأول',
    tabLabel: 'امتحان 2022 — التخصص والمالية (80 سؤالاً)',
    title: 'التصحيح الشامل والمنسق — مباراة توظيف ملحقي الاقتصاد والإدارة (دورة 2022)',
    subtitle: 'الاختبار الأول: التدبير المادي والمالي والمحاسباتي لمؤسسات التربية والتعليم العمومي (الأسئلة من Q1 إلى Q80 مع التعليل)',
    filename: 'tashih_molhaqi_iqtisad_2022_Q1_Q80',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'التعليل:',
    questions: QUESTIONS,
  },
  '2022_ikhtisasat': {
    year: '2022_ikhtisasat',
    badgeLabel: 'نموذج امتحان نونبر 2022 — الاختبار الثاني',
    tabLabel: 'امتحان نونبر 2022 — الاختصاصات والمهام (60 سؤالاً)',
    title: 'مباراة توظيف ملحقي الاقتصاد والإدارة — دورة نونبر 2022',
    subtitle: 'تصحيح وتعليل الاختبار الثاني: موضوع حول الاختصاصات أو المهام المرتبطة بالوظيفة المطلوب شغلها (من Q1 إلى Q60)',
    filename: 'tashih_ikhtisasat_molhaqi_iqtisad_nov2022_Q1_Q60',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'التعليل:',
    questions: QUESTIONS_2022_IKHTISASAT,
  },
  '2023_iqtisad': {
    year: '2023_iqtisad',
    badgeLabel: 'نموذج امتحان دورة 2023 — الاختبار الأول',
    tabLabel: 'امتحان 2023 — التخصص والمالية (Q1–Q60)',
    title: 'تصحيح امتحان مختصي الاقتصاد والإدارة (دورة 2023) — التدبير المادي والمالي والمحاسباتي',
    subtitle: 'مباراة توظيف مختصي الاقتصاد والإدارة — دورة 2023 | موضوع: التدبير المادي والمالي والمحاسباتي لمؤسسات التربية والتعليم العمومي (من Q1 إلى Q60)',
    filename: 'tashih_imtihan_iqtisad_idara_2023',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'التعليل:',
    questions: QUESTIONS_2023_IQTISAD,
  },
  '2023_ikhtisasat': {
    year: '2023_ikhtisasat',
    badgeLabel: 'نموذج امتحان دورة 2023 — الاختبار الثاني',
    tabLabel: 'امتحان 2023 — الاختصاصات والمهام (60 سؤالاً)',
    title: 'تصحيح امتحان مختصي الاقتصاد والإدارة (دورة 2023)',
    subtitle: 'موضوع حول الاختصاصات أو المهام المرتبطة بالوظيفة المطلوب شغلها — مع التعليل والمرجعيات القانونية (من Q1 إلى Q60)',
    filename: 'tashih_imtihan_ikhtisasat_2023',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'التعليل:',
    questions: QUESTIONS_2023_IKHTISASAT,
  },
  '2024_oct': {
    year: '2024_oct',
    badgeLabel: 'نموذج امتحان دورة أكتوبر 2024 — الاختبار الأول',
    tabLabel: 'امتحان أكتوبر 2024 — التخصص والمالية (Q1–Q80)',
    title: 'التصحيح الشامل والمعلل لمباراة ولوج مسلك تكوين مختصي الاقتصاد والإدارة',
    subtitle: 'دورة أكتوبر 2024 — اختبار التدبير المادي والمالي والمحاسباتي لمؤسسات التربية والتعليم العمومي',
    note: 'يشمل هذا الملف جميع الأسئلة الواردة في نسخة الامتحان المرفقة (مع الإشارة إلى أن الأسئلة Q6–Q9 و Q55–Q58 و Q65–Q68 و Q73–Q76 ساقطة من النسخة الأصلية المرفوعة).',
    filename: 'tashih_mokhtasi_iqtisad_oct2024',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D', 'E'],
    explanationTitle: 'التعليل:',
    questions: QUESTIONS_2024_OCT,
  },
  '2024_ikhtisasat': {
    year: '2024_ikhtisasat',
    badgeLabel: 'نموذج امتحان دورة أكتوبر 2024 — الاختبار الثاني',
    tabLabel: 'امتحان أكتوبر 2024 — الاختصاصات والمهام (Q1–Q60)',
    title: 'التصحيح الكامل مع التعليل — مباراة مختصي الاقتصاد والإدارة (دورة أكتوبر 2024)',
    subtitle: 'الموضوع: الاختصاصات أو المهام المرتبطة بالوظيفة المطلوب شغلها (من Q1 إلى Q60)',
    note: 'يتضمن هذا الملف الأسئلة الواردة في النسخة المصورة من الاختبار (مع الإشارة إلى أن السؤالين Q39 و Q50 غير مصورين في الأصل، والسؤال Q45 مقسم إلى شطرين Q45 (1) و Q45 (2)).',
    filename: 'tashih_imtihan_ikhtisasat_octobre_2024',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D', 'E'],
    explanationTitle: 'التعليل:',
    questions: QUESTIONS_2024_IKHTISASAT,
  },
  '200_ikhtisasat': {
    year: '200_ikhtisasat',
    badgeLabel: 'سلسلة شاملة — 200 سؤال في الاختصاصات والمهام',
    tabLabel: 'سلسلة 200 سؤال — اختصاصات ومهام مختص الاقتصاد والإدارة',
    title: 'سلسلة 200 سؤال في اختصاصات ومهام مختص الاقتصاد والإدارة (من Q1 إلى Q200)',
    subtitle: 'تشمل الإطار النظامي (مرسوم 2.24.140 ومرسوم 2.02.376)، التدبير المالي والمحاسباتي (المذكرة 1008)، الجرد والممتلكات، الجمعيات المدرسية، الصفقات وسندات الطلب، والوضعيات التطبيقية مع التعليل القانوني والتنظيمي',
    filename: 'silsilat_200_soual_ikhtisasat_mokhtas_iqtisad',
    questionPrefix: 'Q',
    choiceLetters: ['A', 'B', 'C', 'D'],
    explanationTitle: 'التعليل القانوني والتنظيمي:',
    questions: QUESTIONS_200_IKHTISASAT,
  },
};

export function generateStandaloneHTML(
  examYear: ExamYear = '2022',
  mode: 'interactive' | 'solved' = 'interactive'
): string {
  const config = EXAM_CONFIGS[examYear];
  const questionsJson = JSON.stringify(config.questions, null, 2);
  const domainMetaJson = JSON.stringify(DOMAIN_META, null, 2);
  const lettersJson = JSON.stringify(config.choiceLetters);

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${config.title}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=IBM+Plex+Mono:wght@400;600;700&display=swap');

  :root {
    --bg: #ffffff;
    --surface: #ffffff;
    --surface-sub: #f8fafc;
    --border: #e2e8f0;
    --accent: #b45309;
    --accent2: #2563eb;
    --correct: #16a34a;
    --wrong: #dc2626;
    --text: #0f172a;
    --muted: #64748b;
    --mono: 'IBM Plex Mono', monospace;
    --sans: 'Cairo', sans-serif;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    min-height: 100vh;
    padding: 0;
    direction: rtl;
  }

  /* HEADER */
  header {
    background: var(--surface);
    border-bottom: 2px solid var(--accent);
    padding: 18px 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 100;
    gap: 16px;
    flex-wrap: wrap;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04);
  }

  .logo {
    font-family: var(--sans);
    font-size: 16px;
    font-weight: 800;
    color: #92400e;
    line-height: 1.4;
  }

  .logo span {
    display: block;
    color: var(--muted);
    font-weight: 600;
    font-size: 12px;
    margin-top: 2px;
  }

  .score-bar {
    display: flex;
    gap: 24px;
    align-items: center;
    font-family: var(--mono);
    font-size: 13px;
  }

  .stat { display: flex; flex-direction: column; align-items: center; gap: 2px; }
  .stat-val { font-size: 22px; font-weight: 700; line-height: 1; }
  .stat-lbl { font-family: var(--sans); font-size: 11px; font-weight: 600; color: var(--muted); }
  .stat.correct .stat-val { color: var(--correct); }
  .stat.wrong .stat-val { color: var(--wrong); }
  .stat.total .stat-val { color: var(--accent); }
  .stat.remain .stat-val { color: var(--accent2); }

  /* PROGRESS */
  .progress-wrap {
    height: 3px;
    background: var(--border);
    position: sticky;
    top: 84px;
    z-index: 99;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    transition: width 0.4s ease;
  }

  /* FILTER BAR */
  .filter-bar {
    display: flex;
    gap: 8px;
    padding: 14px 32px;
    background: var(--surface-sub);
    border-bottom: 1px solid var(--border);
    flex-wrap: wrap;
    align-items: center;
  }

  .filter-lbl {
    font-family: var(--sans);
    font-size: 12px;
    font-weight: 700;
    color: #475569;
    margin-left: 8px;
  }

  .filter-btn {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    color: #475569;
    padding: 6px 14px;
    font-family: var(--sans);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s;
    border-radius: 3px;
  }

  .filter-btn:hover, .filter-btn.active {
    border-color: var(--accent);
    color: #92400e;
    background: #fef3c7;
  }

  .actions-group {
    margin-right: auto;
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .show-all-btn {
    background: #eff6ff;
    border: 1px solid rgba(37,99,235,0.4);
    color: #1d4ed8;
    padding: 6px 14px;
    font-family: var(--sans);
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    border-radius: 3px;
    transition: all 0.15s;
  }
  .show-all-btn:hover { background: #dbeafe; }

  .reset-btn {
    background: #fef2f2;
    border: 1px solid rgba(220,38,38,0.4);
    color: #dc2626;
    padding: 6px 16px;
    font-family: var(--sans);
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    border-radius: 3px;
    transition: all 0.15s;
  }
  .reset-btn:hover { background: #fee2e2; }

  /* MAIN */
  main {
    max-width: 900px;
    margin: 0 auto;
    padding: 32px 24px 80px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  /* QUESTION CARD */
  .q-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 6px;
    overflow: hidden;
    transition: border-color 0.2s;
    box-shadow: 0 1px 2px rgba(0,0,0,0.03);
  }

  .q-card.answered-correct { border-color: rgba(22,163,74,0.6); }
  .q-card.answered-wrong { border-color: rgba(220,38,38,0.5); }

  .q-header {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 18px 20px;
    border-bottom: 1px solid var(--border);
    background: rgba(248,250,252,0.6);
  }

  .q-num {
    font-family: var(--sans);
    font-size: 12px;
    font-weight: 700;
    color: #92400e;
    background: #fef3c7;
    border: 1px solid rgba(245,158,11,0.4);
    padding: 4px 10px;
    border-radius: 3px;
    min-width: 48px;
    text-align: center;
    flex-shrink: 0;
    margin-top: 2px;
    white-space: nowrap;
  }

  .q-domain {
    font-family: var(--sans);
    font-size: 11px;
    font-weight: 700;
    color: var(--accent2);
    margin-bottom: 4px;
  }

  .q-text {
    font-size: 16px;
    font-weight: 700;
    line-height: 1.6;
    color: var(--text);
  }

  .q-body { padding: 16px 20px; display: flex; flex-direction: column; gap: 9px; background: #ffffff; }

  /* CHOICE */
  .choice {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 16px;
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.15s;
    background: #ffffff;
    text-align: right;
    width: 100%;
    color: #1e293b;
    font-family: var(--sans);
    font-size: 14.5px;
    font-weight: 600;
    line-height: 1.5;
  }

  .choice:hover:not(:disabled) {
    border-color: var(--accent);
    background: #fffbeb;
  }

  .choice-num {
    font-family: var(--sans);
    font-size: 13px;
    font-weight: 700;
    color: var(--muted);
    flex-shrink: 0;
    min-width: 24px;
  }

  .choice-badge {
    margin-right: auto;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 3px;
    background: var(--correct);
    color: #ffffff;
    display: none;
  }

  .choice.selected { border-color: var(--accent2); background: #eff6ff; }
  .choice.selected .choice-num { color: var(--accent2); }

  .choice.correct-ans {
    border-color: var(--correct);
    background: #f0fdf4;
  }
  .choice.correct-ans .choice-num { color: var(--correct); }
  .choice.correct-ans .choice-badge { display: inline-block; }

  .choice.wrong-ans {
    border-color: var(--wrong);
    background: #fef2f2;
  }
  .choice.wrong-ans .choice-num { color: var(--wrong); }

  .choice:disabled { cursor: default; }

  .q-result {
    display: none;
    padding: 14px 20px;
    font-family: var(--sans);
    font-size: 13.5px;
    line-height: 1.65;
    border-top: 1px solid var(--border);
    background: var(--surface-sub);
  }

  .q-result.show { display: block; }
  .q-result-status {
    font-weight: 800;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
  }
  .q-result.ok .q-result-status { color: var(--correct); }
  .q-result.ko .q-result-status { color: var(--wrong); }

  .q-explanation {
    color: #334155;
    border-right: 3px solid var(--accent2);
    padding-right: 12px;
    margin-top: 6px;
  }
  .q-explanation strong { color: #1d4ed8; }

  /* DOMAIN BADGE */
  .domain-edu { color: #7c3aed; }
  .domain-fin { color: #059669; }
  .domain-acc { color: #2563eb; }
  .domain-mgt { color: #ea580c; }
  .domain-stat { color: #db2777; }

  /* HIDDEN */
  .q-card.hidden { display: none; }

  @media(max-width:650px){
    header { flex-direction: column; align-items: flex-start; padding: 14px 16px; }
    .score-bar { width: 100%; justify-content: space-between; }
    .filter-bar { padding: 12px 16px; }
    .actions-group { width: 100%; margin-top: 6px; justify-content: flex-end; }
    main { padding: 16px 12px 60px; }
    .q-header { padding: 14px 14px; }
    .q-body { padding: 12px 14px; }
  }
</style>
</head>
<body>

<header>
  <div class="logo">
    ${config.title}
    <span>${config.subtitle}</span>
  </div>
  <div class="score-bar">
    <div class="stat total"><span class="stat-val" id="s-total">0</span><span class="stat-lbl">المجاب عنها</span></div>
    <div class="stat correct"><span class="stat-val" id="s-correct">0</span><span class="stat-lbl">صحيحة</span></div>
    <div class="stat wrong"><span class="stat-val" id="s-wrong">0</span><span class="stat-lbl">خاطئة</span></div>
    <div class="stat remain"><span class="stat-val" id="s-score">—</span><span class="stat-lbl">النتيجة</span></div>
  </div>
</header>

<div class="progress-wrap"><div class="progress-fill" id="progress-fill" style="width:0%"></div></div>

<div class="filter-bar">
  <span class="filter-lbl">المجال :</span>
  <button class="filter-btn active" onclick="filterDomain('all',this)">الكل (${config.questions.length})</button>
  <button class="filter-btn" onclick="filterDomain('EDU',this)">التدبير التربوي والإداري</button>
  <button class="filter-btn" onclick="filterDomain('FIN',this)">المالية العمومية والصفقات</button>
  <button class="filter-btn" onclick="filterDomain('ACC',this)">المحاسبة العامة والمادية</button>
  <button class="filter-btn" onclick="filterDomain('MGT',this)">التدبير والموارد البشرية</button>
  <button class="filter-btn" onclick="filterDomain('STAT',this)">الإحصاء والتوثيق</button>
  <div class="actions-group">
    <button class="show-all-btn" onclick="revealAll()">إظهار جميع الأجوبة والتعليل</button>
    <button class="reset-btn" onclick="resetAll()">إعادة الضبط</button>
  </div>
</div>

${config.note ? `<div style="max-width:900px;margin:24px auto 0;padding:0 24px;"><div style="background:#fffbeb;border:1px solid rgba(245,158,11,0.4);border-right:4px solid #d97706;border-radius:5px;padding:12px 16px;font-size:13px;color:#78350f;line-height:1.6;font-weight:600;">${config.note}</div></div>` : ''}

<main id="main-container">
<!-- Questions injected by JS -->
</main>

<script>
const questions = ${questionsJson};
const domainMeta = ${domainMetaJson};
const letters = ${lettersJson};
const questionPrefix = "${config.questionPrefix}";
const explanationTitle = "${config.explanationTitle}";
const separator = "${examYear === '2021' ? ' -' : '.'}";

let answered = {};
let currentFilter = 'all';

${mode === 'solved' ? `
questions.forEach(q => {
  answered[q.id] = q.answer;
});
` : ''}

function buildCards() {
  const container = document.getElementById('main-container');
  container.innerHTML = '';
  questions.forEach(q => {
    const card = document.createElement('div');
    card.className = 'q-card';
    card.dataset.id = q.id;
    card.dataset.domain = q.domain;

    const correctIdx = q.answer;

    const choicesHTML = q.choices.map((c, i) => {
      const num = i + 1;
      const letter = letters[i];
      return \`<button class="choice" data-q="\${q.id}" data-c="\${num}" onclick="selectAnswer(\${q.id}, \${num}, \${correctIdx})" \${answered[q.id]!==undefined?'disabled':''}>
        <span class="choice-num">\${letter}\${separator}</span>
        <span>\${c}</span>
        <span class="choice-badge">✓ الجواب الصحيح</span>
      </button>\`;
    }).join('');

    const dm = domainMeta[q.domain];
    card.innerHTML = \`
      <div class="q-header">
        <div class="q-num">\${questionPrefix}\${q.displayId || q.id}</div>
        <div>
          <div class="q-domain \${dm.cls}">\${dm.label}</div>
          <div class="q-text">\${q.text}</div>
        </div>
      </div>
      <div class="q-body">\${choicesHTML}</div>
      <div class="q-result" id="res-\${q.id}"></div>
    \`;

    if (answered[q.id] !== undefined) {
      restoreCardState(card, q, answered[q.id], correctIdx);
    }

    container.appendChild(card);
  });
  applyFilter(currentFilter);
}

function selectAnswer(qId, chosen, correct) {
  if (answered[qId] !== undefined) return;
  answered[qId] = chosen;

  const q = questions.find(item => item.id === qId);
  const card = document.querySelector(\`.q-card[data-id="\${qId}"]\`);
  const allChoices = card.querySelectorAll('.choice');
  allChoices.forEach(btn => { btn.disabled = true; });

  restoreCardState(card, q, chosen, correct);
  updateStats();
}

function restoreCardState(card, q, chosen, correct) {
  const allChoices = card.querySelectorAll('.choice');
  allChoices.forEach(btn => {
    btn.disabled = true;
    const c = parseInt(btn.dataset.c);
    if (c === correct) btn.classList.add('correct-ans');
    if (c === chosen && chosen !== correct) btn.classList.add('wrong-ans');
    if (c === chosen && chosen === correct) btn.classList.add('selected');
  });

  const resDiv = card.querySelector('.q-result');
  const correctLetter = letters[correct - 1];
  if (chosen === correct) {
    resDiv.className = 'q-result show ok';
    resDiv.innerHTML = \`
      <div class="q-result-status">✓ جواب صحيح (\${correctLetter})</div>
      <div class="q-explanation"><strong>\${explanationTitle}</strong> \${q.explanation}</div>
    \`;
    card.classList.add('answered-correct');
  } else {
    resDiv.className = 'q-result show ko';
    resDiv.innerHTML = \`
      <div class="q-result-status">✗ جواب خاطئ — الجواب الصحيح هو : \${correctLetter}</div>
      <div class="q-explanation"><strong>\${explanationTitle}</strong> \${q.explanation}</div>
    \`;
    card.classList.add('answered-wrong');
  }
}

function updateStats() {
  const total = Object.keys(answered).length;
  let correct = 0;
  questions.forEach(q => {
    if (answered[q.id] !== undefined && answered[q.id] === q.answer) correct++;
  });
  const wrong = total - correct;
  document.getElementById('s-total').textContent = total;
  document.getElementById('s-correct').textContent = correct;
  document.getElementById('s-wrong').textContent = wrong;
  document.getElementById('s-score').textContent = total > 0 ? Math.round(correct/total*100)+'%' : '—';

  const fill = document.getElementById('progress-fill');
  fill.style.width = (total / questions.length * 100) + '%';
}

function filterDomain(domain, btn) {
  currentFilter = domain;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilter(domain);
}

function applyFilter(domain) {
  document.querySelectorAll('.q-card').forEach(card => {
    if (domain === 'all' || card.dataset.domain === domain) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

function revealAll() {
  questions.forEach(q => {
    if (answered[q.id] === undefined) {
      answered[q.id] = q.answer;
    }
  });
  updateStats();
  buildCards();
}

function resetAll() {
  answered = {};
  updateStats();
  buildCards();
}

buildCards();
updateStats();
</script>
</body>
</html>`;
}
