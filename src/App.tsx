/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  Search,
  BookOpen,
  FileText,
  ExternalLink,
  Download,
  X,
  Bookmark,
  Clock,
  Play,
  Pause,
  LayoutGrid,
  ChevronRight,
  ChevronLeft,
  Columns,
  List,
  Maximize2,
  BarChart3,
} from 'lucide-react';
import { DOMAIN_META, QuestionItem, QuestionDomain } from './data/questions';
import { EXAM_CONFIGS, ExamYear } from './utils/generateHtml';
import { MEF_2026_PDFS, PdfDocumentItem } from './data/mef2026_pdfs';

const MEF_EXAM_KEYS: ExamYear[] = [
  'partie03-04-algo-poo',
  'partie05-sql',
  'partie06-web',
  'partie07-08-uml-sys',
  'partie09-300qcm',
  'partie10-annales',
  'partie11-culture',
  'partie12-blanc1',
  'partie12-blanc2',
];

const SANTE_EXAM_KEYS: ExamYear[] = [
  'sante-2014-07',
  'sante-2019-39',
  'sante-2021-53-63',
  'sante-2022-65',
  'sante-2023-81-98',
];

const EXAM_KEYS: ExamYear[] = [...MEF_EXAM_KEYS, ...SANTE_EXAM_KEYS];

const ALL_DOMAINS: QuestionDomain[] = [
  'SQL',
  'WEB',
  'POO',
  'SYS',
  'ALGO',
  'UML',
  'CG',
];

const PDF_CATEGORY_META: Record<
  PdfDocumentItem['category'],
  { label: string; labelAr: string }
> = {
  guide: { label: 'Guide & Présentation', labelAr: 'دليل وتقديم المباراة' },
  cours: { label: 'Cours & Exercices', labelAr: 'دروس وتمارين تطبيقية' },
  qcm: { label: 'Banque 300 QCM', labelAr: 'بنك 300 سؤال مكثف' },
  examens: { label: 'Annales & Examens', labelAr: 'مباريات سابقة وامتحانات' },
};

const PDF_TO_EXAM_YEAR: Record<string, ExamYear> = {
  partie02: 'partie03-04-algo-poo',
  partie03: 'partie03-04-algo-poo',
  partie04: 'partie03-04-algo-poo',
  partie05: 'partie05-sql',
  partie06: 'partie06-web',
  partie07: 'partie07-08-uml-sys',
  partie08: 'partie07-08-uml-sys',
  partie09_questions: 'partie09-300qcm',
  partie09_corriges: 'partie09-300qcm',
  partie10: 'partie10-annales',
  partie11: 'partie11-culture',
  partie12: 'partie12-blanc1',
  sante_2014_07: 'sante-2014-07',
  sante_2019_39: 'sante-2019-39',
  sante_2021_53: 'sante-2021-53-63',
  sante_2021_63: 'sante-2021-53-63',
  sante_2022_65: 'sante-2022-65',
  sante_2023_81: 'sante-2023-81-98',
  sante_2023_98: 'sante-2023-81-98',
};

const STORAGE_ANSWERS_KEY = 'concours_it_maroc_answers_v2';
const STORAGE_BOOKMARKS_KEY = 'concours_it_maroc_bookmarks_v2';

export default function App() {
  const [activeMode, setActiveMode] = useState<'qcm' | 'pdfs' | 'stats'>('qcm');
  const [institutionFilter, setInstitutionFilter] = useState<'MEF' | 'SANTE'>(
    'MEF'
  );
  const [selectedYear, setSelectedYear] = useState<ExamYear>('partie09-300qcm');

  // View style: full scrollable list vs 1-by-1 focus exam card
  const [quizViewStyle, setQuizViewStyle] = useState<'list' | 'focus'>('list');
  const [focusIndex, setFocusIndex] = useState<number>(0);

  // Optional side-by-side split PDF reader
  const [splitPdfDoc, setSplitPdfDoc] = useState<PdfDocumentItem | null>(null);

  const [answersByYear, setAnswersByYear] = useState<
    Record<string, Record<number, number>>
  >(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_ANSWERS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [bookmarksByYear, setBookmarksByYear] = useState<
    Record<string, Record<number, boolean>>
  >(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_BOOKMARKS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [showAllByYear, setShowAllByYear] = useState<Record<string, boolean>>(
    {}
  );
  const [domainFilter, setDomainFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<
    'ALL' | 'UNANSWERED' | 'WRONG' | 'CORRECT' | 'BOOKMARKED'
  >('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showNavigator, setShowNavigator] = useState<boolean>(false);

  // Study timer state
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // PDF library filters
  const [pdfInstitutionFilter, setPdfInstitutionFilter] = useState<
    'ALL' | 'MEF' | 'SANTE'
  >('ALL');
  const [pdfCategoryFilter, setPdfCategoryFilter] = useState<string>('ALL');
  const [pdfSearchQuery, setPdfSearchQuery] = useState<string>('');
  const [activePdfModal, setActivePdfModal] = useState<PdfDocumentItem | null>(
    null
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_ANSWERS_KEY,
        JSON.stringify(answersByYear)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [answersByYear]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_BOOKMARKS_KEY,
        JSON.stringify(bookmarksByYear)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [bookmarksByYear]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const formatTimer = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const currentExam = EXAM_CONFIGS[selectedYear];
  const currentQuestions = currentExam.questions;
  const userAnswers = answersByYear[selectedYear] || {};
  const userBookmarks = bookmarksByYear[selectedYear] || {};
  const showAllAnswers = !!showAllByYear[selectedYear];

  const visibleExamKeys = useMemo(() => {
    return institutionFilter === 'SANTE' ? SANTE_EXAM_KEYS : MEF_EXAM_KEYS;
  }, [institutionFilter]);

  const linkedPdf = useMemo(
    () => MEF_2026_PDFS.find((p) => p.id === currentExam.pdfId) || null,
    [currentExam.pdfId]
  );

  const secondaryLinkedPdf = useMemo(
    () =>
      currentExam.secondaryPdfId
        ? MEF_2026_PDFS.find((p) => p.id === currentExam.secondaryPdfId) || null
        : null,
    [currentExam.secondaryPdfId]
  );

  const handleSelectExam = useCallback((year: ExamYear) => {
    setSelectedYear(year);
    setInstitutionFilter(year.startsWith('sante-') ? 'SANTE' : 'MEF');
    setDomainFilter('ALL');
    setStatusFilter('ALL');
    setSearchQuery('');
    setFocusIndex(0);
    setSplitPdfDoc((prev) => {
      if (!prev) return null;
      const newCfg = EXAM_CONFIGS[year];
      return MEF_2026_PDFS.find((p) => p.id === newCfg.pdfId) || null;
    });
  }, []);

  const handleSelectInstitution = (inst: 'MEF' | 'SANTE') => {
    setActiveMode('qcm');
    setInstitutionFilter(inst);
    if (inst === 'MEF' && !MEF_EXAM_KEYS.includes(selectedYear)) {
      handleSelectExam(MEF_EXAM_KEYS[0]);
    } else if (inst === 'SANTE' && !SANTE_EXAM_KEYS.includes(selectedYear)) {
      handleSelectExam(SANTE_EXAM_KEYS[0]);
    }
  };

  const handleSelectChoice = useCallback(
    (questionId: number, choiceNum: number) => {
      setAnswersByYear((prev) => ({
        ...prev,
        [selectedYear]: {
          ...(prev[selectedYear] || {}),
          [questionId]: choiceNum,
        },
      }));
    },
    [selectedYear]
  );

  const handleToggleBookmark = useCallback(
    (questionId: number) => {
      setBookmarksByYear((prev) => {
        const current = prev[selectedYear] || {};
        return {
          ...prev,
          [selectedYear]: {
            ...current,
            [questionId]: !current[questionId],
          },
        };
      });
    },
    [selectedYear]
  );

  const handleResetQuiz = () => {
    setAnswersByYear((prev) => ({
      ...prev,
      [selectedYear]: {},
    }));
    setShowAllByYear((prev) => ({
      ...prev,
      [selectedYear]: false,
    }));
  };

  const toggleShowAll = () => {
    setShowAllByYear((prev) => ({
      ...prev,
      [selectedYear]: !prev[selectedYear],
    }));
  };

  // Stats for active exam
  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    Object.entries(userAnswers).forEach(([qIdStr, choiceNum]) => {
      const q = currentQuestions.find((item) => item.id === Number(qIdStr));
      if (q) {
        if (q.answer === choiceNum) correct++;
        else wrong++;
      }
    });
    const answered = correct + wrong;
    const remaining = currentQuestions.length - answered;
    const pct =
      currentQuestions.length > 0
        ? Math.round((correct / currentQuestions.length) * 100)
        : 0;
    const accuracyPct =
      answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const score20 =
      currentQuestions.length > 0
        ? ((correct / currentQuestions.length) * 20).toFixed(1)
        : '0.0';
    const bookmarkedCount = Object.values(userBookmarks).filter(Boolean).length;
    return {
      correct,
      wrong,
      answered,
      remaining,
      pct,
      accuracyPct,
      score20,
      bookmarkedCount,
    };
  }, [userAnswers, userBookmarks, currentQuestions]);

  // Global stats across all 14 series (748 QCM)
  const globalStats = useMemo(() => {
    let totalQuestions = 0;
    let totalAnswered = 0;
    let totalCorrect = 0;
    let totalWrong = 0;

    const byDomain: Record<
      QuestionDomain,
      { total: number; answered: number; correct: number }
    > = {
      SQL: { total: 0, answered: 0, correct: 0 },
      WEB: { total: 0, answered: 0, correct: 0 },
      POO: { total: 0, answered: 0, correct: 0 },
      SYS: { total: 0, answered: 0, correct: 0 },
      ALGO: { total: 0, answered: 0, correct: 0 },
      UML: { total: 0, answered: 0, correct: 0 },
      CG: { total: 0, answered: 0, correct: 0 },
    };

    EXAM_KEYS.forEach((yr) => {
      const qs = EXAM_CONFIGS[yr].questions;
      const ansMap = answersByYear[yr] || {};
      qs.forEach((q) => {
        totalQuestions++;
        byDomain[q.domain].total++;
        const userChoice = ansMap[q.id];
        if (userChoice !== undefined) {
          totalAnswered++;
          byDomain[q.domain].answered++;
          if (userChoice === q.answer) {
            totalCorrect++;
            byDomain[q.domain].correct++;
          } else {
            totalWrong++;
          }
        }
      });
    });

    return {
      totalQuestions,
      totalAnswered,
      totalCorrect,
      totalWrong,
      byDomain,
    };
  }, [answersByYear]);

  // Domain counts for active exam
  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: currentQuestions.length };
    ALL_DOMAINS.forEach((d) => {
      counts[d] = 0;
    });
    currentQuestions.forEach((q) => {
      counts[q.domain] = (counts[q.domain] || 0) + 1;
    });
    return counts;
  }, [currentQuestions]);

  const availableDomains = useMemo(
    () => ALL_DOMAINS.filter((d) => (domainCounts[d] || 0) > 0),
    [domainCounts]
  );

  // Filtered questions
  const filteredQuestions = useMemo(() => {
    return currentQuestions.filter((q) => {
      if (domainFilter !== 'ALL' && q.domain !== domainFilter) return false;

      const userAns = userAnswers[q.id];
      if (statusFilter === 'UNANSWERED' && userAns !== undefined) return false;
      if (statusFilter === 'CORRECT' && userAns !== q.answer) return false;
      if (
        statusFilter === 'WRONG' &&
        (userAns === undefined || userAns === q.answer)
      )
        return false;
      if (statusFilter === 'BOOKMARKED' && !userBookmarks[q.id]) return false;

      if (searchQuery.trim() !== '') {
        const query = searchQuery.trim().toLowerCase();
        const inText = q.text.toLowerCase().includes(query);
        const inChoices = q.choices.some((c) =>
          c.toLowerCase().includes(query)
        );
        const inExp = q.explanation.toLowerCase().includes(query);
        const inId =
          `q${q.id}`.includes(query) ||
          (q.displayId && q.displayId.toLowerCase().includes(query));
        if (!inText && !inChoices && !inExp && !inId) return false;
      }
      return true;
    });
  }, [
    domainFilter,
    statusFilter,
    searchQuery,
    userAnswers,
    userBookmarks,
    currentQuestions,
  ]);

  useEffect(() => {
    if (focusIndex >= filteredQuestions.length) {
      setFocusIndex(0);
    }
  }, [filteredQuestions.length, focusIndex]);

  const filteredPdfs = useMemo(() => {
    return MEF_2026_PDFS.filter((p) => {
      const isSante = p.id.startsWith('sante_');
      if (pdfInstitutionFilter === 'MEF' && isSante) return false;
      if (pdfInstitutionFilter === 'SANTE' && !isSante) return false;
      if (pdfCategoryFilter !== 'ALL' && p.category !== pdfCategoryFilter)
        return false;
      if (pdfSearchQuery.trim() !== '') {
        const q = pdfSearchQuery.trim().toLowerCase();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchAr = p.titleAr.toLowerCase().includes(q);
        const matchSub = p.subtitle.toLowerCase().includes(q);
        const matchHighlights = p.highlights.some((h) =>
          h.toLowerCase().includes(q)
        );
        if (!matchTitle && !matchAr && !matchSub && !matchHighlights)
          return false;
      }
      return true;
    });
  }, [pdfInstitutionFilter, pdfCategoryFilter, pdfSearchQuery]);

  const jumpToQuestion = (qId: number, idxInFiltered: number) => {
    if (quizViewStyle === 'focus') {
      setFocusIndex(idxInFiltered);
    } else {
      const el = document.getElementById(`question-card-${qId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const activeFocusQuestion = filteredQuestions[focusIndex] || null;

  return (
    <div
      dir="ltr"
      className="min-h-screen bg-white text-slate-900 flex flex-col"
    >
      {/* 3-ZONE TOP BAR CONTRACT */}
      <header className="bg-gradient-to-r from-amber-100/85 via-amber-50/70 to-emerald-100/75 border-b border-amber-200/80 px-4 md:px-6 py-2.5">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-2">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleSelectInstitution('MEF')}
            className="text-sm sm:text-base font-extrabold tracking-tight text-stone-900 hover:text-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            Concours IT Maroc — MEF & Santé
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2.5 text-xs font-semibold text-stone-700">
            <button
              type="button"
              onClick={() => handleSelectInstitution('MEF')}
              className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeMode === 'qcm' && institutionFilter === 'MEF'
                  ? 'bg-amber-700/15 text-amber-950 border-amber-700 font-bold'
                  : 'border-transparent hover:bg-white/70 hover:text-stone-900'
              }`}
            >
              MEF Finances (568 Q)
            </button>
            <button
              type="button"
              onClick={() => handleSelectInstitution('SANTE')}
              className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeMode === 'qcm' && institutionFilter === 'SANTE'
                  ? 'bg-emerald-800/15 text-emerald-950 border-emerald-700 font-bold'
                  : 'border-transparent hover:bg-white/70 hover:text-stone-900'
              }`}
            >
              Ministère Santé (180 Q)
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('pdfs')}
              className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeMode === 'pdfs'
                  ? 'bg-amber-700/15 text-amber-950 border-amber-700 font-bold'
                  : 'border-transparent hover:bg-white/70 hover:text-stone-900'
              }`}
            >
              Bibliothèque PDF (20)
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('stats')}
              className={`px-2.5 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeMode === 'stats'
                  ? 'bg-amber-700/15 text-amber-950 border-amber-700 font-bold'
                  : 'border-transparent hover:bg-white/70 hover:text-stone-900'
              }`}
            >
              Bilan ({globalStats.totalAnswered}/748)
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setActiveMode(activeMode === 'pdfs' ? 'qcm' : 'pdfs')
              }
              className="px-3 py-1.5 text-xs font-bold text-white bg-amber-700 rounded-md hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
            >
              {activeMode === 'pdfs' ? 'Retour QCM (748)' : 'Cours PDF (20)'}
            </button>
          </div>
        </div>
      </header>

      {/* SLIM, COMPACT MINISTRY & SERIES BAR */}
      {activeMode === 'qcm' && (
        <div className="bg-stone-100/80 border-b border-stone-200 px-4 md:px-6 py-2.5">
          <div className="max-w-[1200px] mx-auto flex flex-col gap-2">
            {/* Row 1: Single Compact Control Row (Ministry Switcher Left · View Mode & Timer Right) */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              {/* Left: Compact Ministry Switcher */}
              <div className="inline-flex items-center gap-1 p-0.5 bg-stone-200/80 rounded-md">
                <button
                  type="button"
                  onClick={() => handleSelectInstitution('MEF')}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    institutionFilter === 'MEF'
                      ? 'bg-amber-700 text-white shadow-2xs'
                      : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  MEF Finances (9 séries · 568 Q)
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectInstitution('SANTE')}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    institutionFilter === 'SANTE'
                      ? 'bg-emerald-800 text-white shadow-2xs'
                      : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  Ministère Santé (5 séries · 180 Q)
                </button>
              </div>

              {/* Right: Compact View Toggle + Chrono */}
              <div className="flex flex-wrap items-center gap-1.5">
                <div className="inline-flex items-center gap-0.5 p-0.5 bg-white border border-stone-200 rounded-md">
                  <button
                    type="button"
                    onClick={() => setQuizViewStyle('list')}
                    className={`px-2 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0 ${
                      quizViewStyle === 'list'
                        ? 'bg-stone-800 text-white'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <List className="w-3 h-3" />
                    <span>Mode Liste</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuizViewStyle('focus')}
                    className={`px-2 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0 ${
                      quizViewStyle === 'focus'
                        ? 'bg-stone-800 text-white'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Question par question</span>
                  </button>
                </div>

                {linkedPdf && (
                  <button
                    type="button"
                    onClick={() =>
                      setSplitPdfDoc((prev) => (prev ? null : linkedPdf))
                    }
                    className={`hidden xl:inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      splitPdfDoc
                        ? 'bg-amber-700 text-white border-amber-700'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <Columns className="w-3 h-3" />
                    <span>{splitPdfDoc ? 'Fermer PDF' : 'PDF côte-à-côte'}</span>
                  </button>
                )}

                <div className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-md px-2 py-1 text-[11px]">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span className="font-mono font-semibold text-slate-800 tabular-nums">
                    {formatTimer(timerSeconds)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="px-1.5 py-0.2 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="w-2.5 h-2.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-2.5 h-2.5" />
                        <span>Chrono</span>
                      </>
                    )}
                  </button>
                  {timerSeconds > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setTimerSeconds(0);
                      }}
                      className="text-slate-400 hover:text-slate-700 px-0.5 cursor-pointer"
                      title="Réinitialiser le chronomètre"
                    >
                      <RotateCcw className="w-2.5 h-2.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Row 2: Slim 1-Line Series Frames in a Compact 3-Column Grid (sm:grid-cols-3) */}
            <div
              className={`grid gap-1.5 ${
                institutionFilter === 'SANTE'
                  ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                  : 'grid-cols-1 sm:grid-cols-3'
              }`}
            >
              {visibleExamKeys.map((yr) => {
                const cfg = EXAM_CONFIGS[yr];
                const isSelected = selectedYear === yr;
                const isSanteTab = yr.startsWith('sante-');
                const answeredInTab = Object.keys(
                  answersByYear[yr] || {}
                ).length;
                const totalInTab = cfg.questions.length;
                const cleanTitle = cfg.tabLabel.replace(/\s*\(\d+\s*Q\)$/i, '');
                const colonIdx = cleanTitle.indexOf(':');
                const partBadge =
                  colonIdx !== -1
                    ? cleanTitle
                        .slice(0, colonIdx)
                        .trim()
                        .replace(/^Parties?\s+/i, 'P.')
                        .replace(/^Santé\s+/i, '')
                    : cleanTitle;
                const partSubject =
                  colonIdx !== -1
                    ? cleanTitle.slice(colonIdx + 1).trim()
                    : cleanTitle;

                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => handleSelectExam(yr)}
                    className={`w-full px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer border flex items-center justify-between gap-1.5 text-left ${
                      isSelected
                        ? isSanteTab
                          ? 'bg-emerald-800 text-white border-emerald-800'
                          : 'bg-amber-700 text-white border-amber-700'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={`px-1.5 py-0.2 rounded text-[10px] font-mono font-bold shrink-0 ${
                          isSelected
                            ? 'bg-black/20 text-white'
                            : isSanteTab
                              ? 'bg-emerald-50 text-emerald-800'
                              : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {partBadge}
                      </span>
                      <span className="font-bold truncate">{partSubject}</span>
                    </div>

                    <span
                      className={`font-mono text-[10px] font-bold tabular-nums px-1.5 py-0.2 rounded shrink-0 ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : answeredInTab > 0
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {answeredInTab > 0
                        ? `${answeredInTab}/${totalInTab}`
                        : `${totalInTab} Q`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODE 1: INTERACTIVE QCM & EXAMS */}
      {activeMode === 'qcm' ? (
        <>
          {/* COMPACT SERIES HEADER & DOMAIN FILTERS */}
          <section className="bg-white text-slate-900 py-4 px-4 md:px-8 border-b border-slate-200">
            <div className="max-w-[1200px] mx-auto">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-700 mb-1">
                    <span>{currentExam.badgeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-slate-600">
                      {currentQuestions.length} questions
                    </span>
                  </div>
                  <h1 className="text-lg md:text-xl font-extrabold text-slate-900 leading-snug">
                    {currentExam.title}
                  </h1>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {currentExam.subtitle}
                  </p>
                </div>

                {/* Source PDF Quick Readers */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {linkedPdf && (
                    <button
                      type="button"
                      onClick={() => setActivePdfModal(linkedPdf)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300/80 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-3.5 h-3.5 text-amber-700" />
                      <span>
                        Lire le PDF ({linkedPdf.partLabel} · {linkedPdf.pages}{' '}
                        p.)
                      </span>
                    </button>
                  )}
                  {secondaryLinkedPdf && (
                    <button
                      type="button"
                      onClick={() => setActivePdfModal(secondaryLinkedPdf)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <FileText className="w-3.5 h-3.5 text-slate-600" />
                      <span>
                        2e PDF ({secondaryLinkedPdf.partLabel} ·{' '}
                        {secondaryLinkedPdf.pages} p.)
                      </span>
                    </button>
                  )}
                </div>
              </div>

              {/* Domain Filter Bar */}
              <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-500 mr-1">
                  Thèmes :
                </span>
                <button
                  type="button"
                  onClick={() => setDomainFilter('ALL')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer border whitespace-nowrap shrink-0 tabular-nums ${
                    domainFilter === 'ALL'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  Tous ({currentQuestions.length})
                </button>
                {availableDomains.map((key) => {
                  const meta = DOMAIN_META[key];
                  const active = domainFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setDomainFilter(active ? 'ALL' : key)}
                      className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer border whitespace-nowrap shrink-0 tabular-nums ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {meta.label} ({domainCounts[key]})
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* STICKY SCORE, SEARCH & PROGRESS BAR */}
          <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-4 md:px-8 py-2">
            <div className="max-w-[1200px] mx-auto flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {/* Interactive Status Filters */}
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold tabular-nums">
                  <button
                    type="button"
                    onClick={() => setStatusFilter('ALL')}
                    className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      statusFilter === 'ALL'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    Total : {currentQuestions.length}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setStatusFilter(
                        statusFilter === 'CORRECT' ? 'ALL' : 'CORRECT'
                      )
                    }
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      statusFilter === 'CORRECT'
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-emerald-50/70 text-emerald-800 border-emerald-200 hover:bg-emerald-100/70'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Correct : {stats.correct}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setStatusFilter(
                        statusFilter === 'WRONG' ? 'ALL' : 'WRONG'
                      )
                    }
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      statusFilter === 'WRONG'
                        ? 'bg-rose-700 text-white border-rose-700'
                        : 'bg-rose-50/70 text-rose-800 border-rose-200 hover:bg-rose-100/70'
                    }`}
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Incorrect : {stats.wrong}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setStatusFilter(
                        statusFilter === 'UNANSWERED' ? 'ALL' : 'UNANSWERED'
                      )
                    }
                    className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      statusFilter === 'UNANSWERED'
                        ? 'bg-slate-700 text-white border-slate-700'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    Restant : {stats.remaining}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setStatusFilter(
                        statusFilter === 'BOOKMARKED' ? 'ALL' : 'BOOKMARKED'
                      )
                    }
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      statusFilter === 'BOOKMARKED'
                        ? 'bg-amber-700 text-white border-amber-700'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-amber-400'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5 text-amber-600" />
                    <span>À revoir ({stats.bookmarkedCount})</span>
                  </button>

                  <div className="hidden xl:flex items-center gap-2 pl-2 text-xs text-slate-600 font-mono tabular-nums">
                    <span>Note :</span>
                    <span className="font-extrabold text-slate-900">
                      {stats.score20} / 20
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Précision : {stats.accuracyPct}%</span>
                  </div>
                </div>

                {/* Search + Action Controls */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <div className="relative w-44 sm:w-56">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Rechercher (SQL, VLAN...)"
                      className="w-full bg-slate-50 border border-slate-200 rounded-md pl-8 pr-2.5 py-1 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:bg-white focus:border-slate-900"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowNavigator((v) => !v)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      showNavigator
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Grille (Q1–Q{currentQuestions.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleShowAll}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      showAllAnswers
                        ? 'bg-amber-50 text-amber-900 border-amber-400'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{showAllAnswers ? 'Masquer' : 'Corrigés'}</span>
                  </button>

                  {stats.answered > 0 && (
                    <button
                      type="button"
                      onClick={handleResetQuiz}
                      className="flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold bg-white text-rose-700 border border-rose-200 hover:bg-rose-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      title="Réinitialiser cette série"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Thin visual progress bar */}
              <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden flex">
                <div
                  className="bg-emerald-600 h-full transition-opacity"
                  style={{
                    width: `${
                      currentQuestions.length > 0
                        ? (stats.correct / currentQuestions.length) * 100
                        : 0
                    }%`,
                  }}
                />
                <div
                  className="bg-rose-500 h-full transition-opacity"
                  style={{
                    width: `${
                      currentQuestions.length > 0
                        ? (stats.wrong / currentQuestions.length) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>

              {/* Collapsible Quick Question Navigator Grid */}
              {showNavigator && (
                <div className="pt-2 pb-1 border-t border-slate-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-700">
                      Accès direct aux {filteredQuestions.length} questions —
                      cliquez sur un numéro :
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowNavigator(false)}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      Fermer
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto pr-1">
                    {filteredQuestions.map((q, idx) => {
                      const ans = userAnswers[q.id];
                      const isBookmarked = !!userBookmarks[q.id];
                      const isCurrentFocus =
                        quizViewStyle === 'focus' && idx === focusIndex;
                      let btnClass =
                        'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400';
                      if (ans !== undefined) {
                        btnClass =
                          ans === q.answer
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-rose-600 text-white border-rose-600';
                      } else if (isBookmarked) {
                        btnClass =
                          'bg-amber-100 text-amber-900 border-amber-400';
                      }
                      if (isCurrentFocus) {
                        btnClass += ' ring-2 ring-slate-900';
                      }
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => jumpToQuestion(q.id, idx)}
                          className={`w-8 h-7 rounded text-[11px] font-mono font-bold tabular-nums border transition-colors cursor-pointer flex items-center justify-center ${btnClass}`}
                          title={q.displayId || `Q${q.id}`}
                        >
                          {q.id}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* MAIN WORKSPACE: SINGLE-COLUMN OR SPLIT PDF + QCM */}
          <main
            className={`${
              splitPdfDoc ? 'max-w-[1400px]' : 'max-w-[1040px]'
            } w-full mx-auto px-4 md:px-8 pt-5 pb-16 flex-1`}
          >
            <div
              className={
                splitPdfDoc
                  ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
                  : ''
              }
            >
              {/* LEFT SIDE: EMBEDDED SPLIT PDF READER (WHEN ACTIVE) */}
              {splitPdfDoc && (
                <div className="lg:col-span-6 sticky top-16 bg-white border border-slate-200 rounded-xl overflow-hidden h-[80vh] flex flex-col">
                  <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 text-xs">
                      <span className="font-bold text-amber-700 shrink-0">
                        {splitPdfDoc.partLabel}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="font-bold text-slate-900 truncate">
                        {splitPdfDoc.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {secondaryLinkedPdf && (
                        <button
                          type="button"
                          onClick={() =>
                            setSplitPdfDoc((prev) =>
                              prev?.id === secondaryLinkedPdf.id
                                ? linkedPdf
                                : secondaryLinkedPdf
                            )
                          }
                          className="px-2 py-1 rounded text-[11px] font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                        >
                          Changer PDF
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setActivePdfModal(splitPdfDoc)}
                        className="px-2 py-1 rounded text-[11px] font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
                        title="Plein écran"
                      >
                        Plein écran
                      </button>
                      <button
                        type="button"
                        onClick={() => setSplitPdfDoc(null)}
                        className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-200 cursor-pointer"
                        title="Fermer la vue côte-à-côte"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <iframe
                    src={splitPdfDoc.fileUrl}
                    title={splitPdfDoc.title}
                    className="w-full flex-1 border-0"
                  />
                </div>
              )}

              {/* RIGHT / MAIN SIDE: QUESTIONS (LIST OR FOCUS MODE) */}
              <div className={splitPdfDoc ? 'lg:col-span-6' : ''}>
                {filteredQuestions.length === 0 ? (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-10 text-center">
                    <p className="text-sm font-bold text-slate-700 mb-2">
                      Aucune question ne correspond aux filtres sélectionnés
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDomainFilter('ALL');
                        setStatusFilter('ALL');
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg cursor-pointer hover:bg-slate-800"
                    >
                      Afficher toutes les questions ({currentQuestions.length})
                    </button>
                  </div>
                ) : quizViewStyle === 'focus' && activeFocusQuestion ? (
                  /* FOCUS MODE: QUESTION PAR QUESTION */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
                      <button
                        type="button"
                        disabled={focusIndex === 0}
                        onClick={() =>
                          setFocusIndex((i) => Math.max(0, i - 1))
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 disabled:opacity-40 cursor-pointer whitespace-nowrap"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Question précédente</span>
                      </button>

                      <div className="text-xs font-mono font-bold text-slate-700 tabular-nums">
                        Question {focusIndex + 1} sur{' '}
                        {filteredQuestions.length}
                      </div>

                      <button
                        type="button"
                        disabled={focusIndex >= filteredQuestions.length - 1}
                        onClick={() =>
                          setFocusIndex((i) =>
                            Math.min(filteredQuestions.length - 1, i + 1)
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 cursor-pointer whitespace-nowrap"
                      >
                        <span>Question suivante</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <QuestionCard
                      key={`${selectedYear}-${activeFocusQuestion.id}`}
                      question={activeFocusQuestion}
                      choiceLetters={currentExam.choiceLetters}
                      explanationTitle={currentExam.explanationTitle}
                      selectedChoice={userAnswers[activeFocusQuestion.id]}
                      isBookmarked={!!userBookmarks[activeFocusQuestion.id]}
                      forceShowAnswer={showAllAnswers}
                      onSelectChoice={(choiceNum) =>
                        handleSelectChoice(activeFocusQuestion.id, choiceNum)
                      }
                      onToggleBookmark={() =>
                        handleToggleBookmark(activeFocusQuestion.id)
                      }
                    />

                    {/* Quick Mini-Number Bar under Focus Card */}
                    <div className="bg-white border border-slate-200 rounded-xl p-4">
                      <div className="text-xs font-bold text-slate-600 mb-2">
                        Navigation rapide ({filteredQuestions.length} questions)
                        :
                      </div>
                      <div className="flex flex-wrap gap-1 max-h-28 overflow-y-auto">
                        {filteredQuestions.map((q, idx) => {
                          const ans = userAnswers[q.id];
                          const isCurrent = idx === focusIndex;
                          let cls =
                            'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400';
                          if (ans !== undefined) {
                            cls =
                              ans === q.answer
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-rose-600 text-white border-rose-600';
                          }
                          if (isCurrent) {
                            cls += ' ring-2 ring-slate-900 font-extrabold';
                          }
                          return (
                            <button
                              key={q.id}
                              type="button"
                              onClick={() => setFocusIndex(idx)}
                              className={`w-8 h-7 rounded text-[11px] font-mono font-bold tabular-nums border transition-colors cursor-pointer flex items-center justify-center ${cls}`}
                            >
                              {q.id}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* LIST MODE: ALL FILTERED QUESTIONS */
                  <div className="space-y-4">
                    {filteredQuestions.map((q) => (
                      <QuestionCard
                        key={`${selectedYear}-${q.id}`}
                        question={q}
                        choiceLetters={currentExam.choiceLetters}
                        explanationTitle={currentExam.explanationTitle}
                        selectedChoice={userAnswers[q.id]}
                        isBookmarked={!!userBookmarks[q.id]}
                        forceShowAnswer={showAllAnswers}
                        onSelectChoice={(choiceNum) =>
                          handleSelectChoice(q.id, choiceNum)
                        }
                        onToggleBookmark={() => handleToggleBookmark(q.id)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </main>
        </>
      ) : activeMode === 'stats' ? (
        /* MODE 3: GLOBAL ANALYTICS & DOMAIN MASTERY BREAKDOWN */
        <main className="max-w-[1040px] w-full mx-auto px-4 md:px-8 pt-6 pb-16 flex-1">
          <div className="bg-white border border-slate-200 rounded-xl p-6 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
              <div>
                <div className="text-xs font-bold text-amber-700 mb-1">
                  TABLEAU DE BORD & PROGRESSION GLOBALE · إحصائيات المراجعة
                </div>
                <h1 className="text-lg md:text-xl font-extrabold text-slate-900">
                  Bilan par Thème et par Concours (748 QCM Interactifs)
                </h1>
                <p className="text-xs text-slate-600 mt-0.5">
                  Vos réponses et questions marquées « À revoir » sont
                  sauvegardées automatiquement dans votre navigateur.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveMode('qcm')}
                className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                Continuer l’entraînement
              </button>
            </div>

            {/* 4 Summary Metric Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-slate-500 mb-1">
                  Questions traitées
                </div>
                <div className="text-2xl font-mono font-extrabold text-slate-900 tabular-nums">
                  {globalStats.totalAnswered} / {globalStats.totalQuestions}
                </div>
              </div>
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-emerald-800 mb-1">
                  Réponses correctes
                </div>
                <div className="text-2xl font-mono font-extrabold text-emerald-700 tabular-nums">
                  {globalStats.totalCorrect}
                </div>
              </div>
              <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-rose-800 mb-1">
                  Réponses incorrectes
                </div>
                <div className="text-2xl font-mono font-extrabold text-rose-700 tabular-nums">
                  {globalStats.totalWrong}
                </div>
              </div>
              <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4">
                <div className="text-xs font-semibold text-amber-900 mb-1">
                  Taux de réussite global
                </div>
                <div className="text-2xl font-mono font-extrabold text-amber-800 tabular-nums">
                  {globalStats.totalAnswered > 0
                    ? Math.round(
                        (globalStats.totalCorrect /
                          globalStats.totalAnswered) *
                          100
                      )
                    : 0}
                  %
                </div>
              </div>
            </div>

            {/* Mastery by Domain */}
            <h2 className="text-sm font-extrabold text-slate-900 mb-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-amber-700" />
              <span>Performance par Axe Technique & Culture Générale</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
              {ALL_DOMAINS.map((dom) => {
                const meta = DOMAIN_META[dom];
                const dStat = globalStats.byDomain[dom];
                const pct =
                  dStat.answered > 0
                    ? Math.round((dStat.correct / dStat.answered) * 100)
                    : 0;
                return (
                  <div
                    key={dom}
                    className="border border-slate-200 rounded-lg p-3.5 bg-white"
                  >
                    <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                      <span style={{ color: meta.color }}>{meta.label}</span>
                      <span className="font-mono text-slate-600 tabular-nums">
                        {dStat.correct}/{dStat.answered} correct ({pct}%) ·
                        Total {dStat.total} Q
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-opacity"
                        style={{
                          width: `${
                            dStat.total > 0
                              ? (dStat.correct / dStat.total) * 100
                              : 0
                          }%`,
                          backgroundColor: meta.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Breakdown by Series */}
            <h2 className="text-sm font-extrabold text-slate-900 mb-3">
              Détail des 14 Séries (MEF 2026 & Ministère de la Santé)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {EXAM_KEYS.map((yr) => {
                const cfg = EXAM_CONFIGS[yr];
                const ansMap = answersByYear[yr] || {};
                const countAns = Object.keys(ansMap).length;
                let countCorr = 0;
                cfg.questions.forEach((q) => {
                  if (ansMap[q.id] === q.answer) countCorr++;
                });
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      handleSelectExam(yr);
                      setActiveMode('qcm');
                    }}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-slate-400 bg-white text-left transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 pr-3">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        {cfg.tabLabel}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {cfg.title}
                      </div>
                    </div>
                    <div className="text-xs font-mono font-bold text-slate-700 tabular-nums shrink-0">
                      {countCorr}/{countAns} ({cfg.questions.length} Q)
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </main>
      ) : (
        /* MODE 2: PDF LIBRARY & EMBEDDED COURSES (20 FILES) */
        <main className="max-w-[1200px] w-full mx-auto px-4 md:px-8 pt-6 pb-16 flex-1">
          <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <div className="text-xs font-bold text-amber-700 mb-1">
                  BIBLIOTHÈQUE NUMÉRIQUE · 20 FICHIERS PDF OFFICIELS (439 PAGES)
                </div>
                <h1 className="text-lg md:text-xl font-extrabold text-slate-900">
                  Supports de Cours MEF 2026 (Parties 01–12) & Annales Ministère
                  de la Santé (2014–2023)
                </h1>
                <p className="text-xs text-slate-600 mt-1">
                  Consultez chaque document dans la liseuse intégrée, ouvrez-le
                  côte-à-côte avec son QCM interactif, ou téléchargez le PDF.
                </p>
              </div>
            </div>

            {/* PDF FILTERS & SEARCH */}
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between pt-3 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'ALL', label: 'Tous (20)' },
                    { id: 'MEF', label: 'MEF Finances 2026 (13)' },
                    { id: 'SANTE', label: 'Ministère Santé 2014–2023 (7)' },
                  ] as const
                ).map((inst) => (
                  <button
                    key={inst.id}
                    type="button"
                    onClick={() => setPdfInstitutionFilter(inst.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      pdfInstitutionFilter === inst.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {inst.label}
                  </button>
                ))}

                <span
                  aria-hidden="true"
                  className="text-slate-300 px-1 hidden sm:inline"
                >
                  |
                </span>

                {(
                  [
                    { id: 'ALL', label: 'Toutes catégories' },
                    { id: 'cours', label: 'Cours (7)' },
                    { id: 'qcm', label: '300 QCM (2)' },
                    { id: 'examens', label: 'Annales & Examens (10)' },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setPdfCategoryFilter(cat.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      pdfCategoryFilter === cat.id
                        ? 'bg-amber-700 text-white border-amber-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="relative min-w-[220px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={pdfSearchQuery}
                  onChange={(e) => setPdfSearchQuery(e.target.value)}
                  placeholder="Filtrer un PDF (ex. SQL, 2019, Laravel)..."
                  className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPdfs.map((pdf) => {
              const catMeta = PDF_CATEGORY_META[pdf.category];
              const mappedExamYear = PDF_TO_EXAM_YEAR[pdf.id];
              return (
                <div
                  key={pdf.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div>
                    {/* Quiet unboxed metadata line (Zero-Pill Discipline) */}
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-2 tabular-nums">
                      <span className="text-amber-700">{pdf.partLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{catMeta.label}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pdf.pages} pages</span>
                    </div>

                    <h2 className="text-sm md:text-base font-extrabold text-slate-900 mb-1 leading-snug">
                      {pdf.title}
                    </h2>
                    <div
                      dir="rtl"
                      className="text-xs font-bold text-slate-700 mb-2"
                    >
                      {pdf.titleAr}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3.5">
                      {pdf.subtitle}
                    </p>

                    <ul className="space-y-1 mb-4 border-t border-slate-100 pt-2.5">
                      {pdf.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="text-xs text-slate-600 leading-snug flex items-start gap-1.5"
                        >
                          <span
                            aria-hidden="true"
                            className="text-slate-400 select-none"
                          >
                            –
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setActivePdfModal(pdf)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                      <span>Lire le PDF</span>
                    </button>

                    {mappedExamYear && (
                      <button
                        type="button"
                        onClick={() => {
                          handleSelectExam(mappedExamYear);
                          setSplitPdfDoc(pdf);
                          setActiveMode('qcm');
                        }}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300/80 hover:bg-amber-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        title="Ouvrir le PDF et son QCM interactif côte-à-côte"
                      >
                        <Columns className="w-3.5 h-3.5" />
                        <span>PDF + QCM</span>
                      </button>
                    )}

                    <a
                      href={pdf.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                      title="Ouvrir dans un nouvel onglet"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={pdf.fileUrl}
                      download
                      className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                      title="Télécharger le PDF"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {/* EMBEDDED PDF READER MODAL */}
      {activePdfModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-2 md:p-6">
          <div className="bg-white w-full max-w-5xl h-[90vh] rounded-xl shadow-xl border border-slate-200 flex flex-col overflow-hidden">
            <div className="px-4 py-3 bg-white border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0 text-xs md:text-sm">
                <span className="font-bold text-amber-700 shrink-0">
                  {activePdfModal.partLabel}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <h3 className="font-extrabold text-slate-900 truncate">
                  {activePdfModal.title} ({activePdfModal.pages} pages)
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {PDF_TO_EXAM_YEAR[activePdfModal.id] && (
                  <button
                    type="button"
                    onClick={() => {
                      const targetYear = PDF_TO_EXAM_YEAR[activePdfModal.id];
                      const doc = activePdfModal;
                      setActivePdfModal(null);
                      handleSelectExam(targetYear);
                      setSplitPdfDoc(doc);
                      setActiveMode('qcm');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Columns className="w-3.5 h-3.5" />
                    <span>Étudier PDF + QCM côte-à-côte</span>
                  </button>
                )}
                <a
                  href={activePdfModal.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Nouvel onglet</span>
                </a>
                <a
                  href={activePdfModal.fileUrl}
                  download
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Télécharger</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActivePdfModal(null)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-50">
              <iframe
                src={activePdfModal.fileUrl}
                title={activePdfModal.title}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="text-center py-6 px-4 text-xs text-slate-500 border-t border-slate-200 bg-white">
        Plateforme de Préparation aux Concours Technicien de 3e Grade
        (Informatique) · MEF 2026 (Parties 01 à 12) & Ministère de la Santé
        (Sessions 2014 à 2023) · 748 QCM & 20 Fichiers PDF
      </footer>
    </div>
  );
}

interface QuestionCardProps {
  question: QuestionItem;
  choiceLetters: string[];
  explanationTitle: string;
  selectedChoice?: number;
  isBookmarked: boolean;
  forceShowAnswer: boolean;
  onSelectChoice: (choiceNum: number) => void;
  onToggleBookmark: () => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  choiceLetters,
  explanationTitle,
  selectedChoice,
  isBookmarked,
  forceShowAnswer,
  onSelectChoice,
  onToggleBookmark,
}) => {
  const meta = DOMAIN_META[question.domain];
  const isAnswered = selectedChoice !== undefined;
  const showCorrection = isAnswered || forceShowAnswer;

  const badgeText = question.displayId || `Q${question.id}`;

  let cardBorder = 'border-slate-200 hover:border-slate-300';
  if (isAnswered) {
    cardBorder =
      selectedChoice === question.answer
        ? 'border-emerald-300'
        : 'border-rose-300';
  }

  return (
    <article
      id={`question-card-${question.id}`}
      className={`bg-white rounded-xl p-5 md:p-6 border transition-colors ${cardBorder}`}
    >
      {/* Question Header: Clean unboxed metadata with · separators */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-2.5 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono font-extrabold text-slate-900 tabular-nums">
            {badgeText}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="font-bold" style={{ color: meta.color }}>
            {meta.label}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isAnswered && (
            <span
              className={`text-xs font-bold flex items-center gap-1 ${
                selectedChoice === question.answer
                  ? 'text-emerald-700'
                  : 'text-rose-700'
              }`}
            >
              {selectedChoice === question.answer ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Bonne réponse</span>
                </>
              ) : (
                <>
                  <XCircle className="w-3.5 h-3.5" />
                  <span>
                    Incorrect (Corrigé : {choiceLetters[question.answer - 1]})
                  </span>
                </>
              )}
            </span>
          )}

          <button
            type="button"
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors cursor-pointer ${
              isBookmarked
                ? 'text-amber-700 font-bold'
                : 'text-slate-400 hover:text-slate-700'
            }`}
            title={
              isBookmarked
                ? 'Retirer des questions à revoir'
                : 'Marquer cette question à revoir'
            }
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${
                isBookmarked ? 'fill-amber-500 text-amber-600' : ''
              }`}
            />
            <span>{isBookmarked ? 'À revoir' : 'Marquer'}</span>
          </button>
        </div>
      </div>

      {/* Question Text */}
      <p className="text-sm md:text-[15px] font-bold text-slate-900 leading-relaxed mb-4">
        {question.text}
      </p>

      {/* Choices Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {question.choices.map((choiceText, idx) => {
          const choiceNum = idx + 1;
          const isCorrectChoice = choiceNum === question.answer;
          const isUserSelected = selectedChoice === choiceNum;

          let choiceStyle =
            'bg-white border-slate-200 text-slate-800 hover:border-slate-400 hover:bg-slate-50/60';
          let letterStyle = 'bg-slate-100 text-slate-700';

          if (showCorrection) {
            if (isCorrectChoice) {
              choiceStyle =
                'bg-emerald-50/80 border-emerald-600 text-emerald-950 font-bold';
              letterStyle = 'bg-emerald-700 text-white';
            } else if (isUserSelected && !isCorrectChoice) {
              choiceStyle =
                'bg-rose-50/80 border-rose-600 text-rose-950 font-semibold line-through';
              letterStyle = 'bg-rose-700 text-white';
            }
          }

          return (
            <button
              key={choiceNum}
              type="button"
              onClick={() => onSelectChoice(choiceNum)}
              className={`flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg text-xs md:text-[13px] border text-left transition-colors cursor-pointer ${choiceStyle}`}
            >
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-mono font-bold shrink-0 mt-0.5 ${letterStyle}`}
              >
                {choiceLetters[idx] || choiceNum}
              </span>
              <span className="flex-1 leading-snug">{choiceText}</span>
              {showCorrection && isCorrectChoice && (
                <span className="text-emerald-700 font-bold text-xs ml-auto shrink-0">
                  ✓ Corrigé
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Box */}
      {showCorrection && (
        <div className="mt-3.5 bg-amber-50/60 border border-amber-200/90 rounded-lg px-3.5 py-2.5 text-xs text-slate-800 leading-relaxed">
          <strong className="font-bold text-amber-950">
            {explanationTitle} :{' '}
          </strong>
          {question.explanation}
        </div>
      )}
    </article>
  );
};
