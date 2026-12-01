/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import {
  Download,
  Eye,
  Code2,
  RotateCcw,
  CheckCircle2,
  Search,
  Copy,
  Check,
  BookOpen,
} from 'lucide-react';
import { DOMAIN_META, QuestionItem } from './data/questions';
import {
  generateStandaloneHTML,
  EXAM_CONFIGS,
  ExamYear,
} from './utils/generateHtml';

const EXAM_KEYS: ExamYear[] = [
  '2021',
  '2022',
  '2022_ikhtisasat',
  '2023_iqtisad',
  '2023_ikhtisasat',
  '2024_oct',
  '2024_ikhtisasat',
  '200_ikhtisasat',
];

export default function App() {
  const [selectedYear, setSelectedYear] = useState<ExamYear>('200_ikhtisasat');
  const [answeredByYear, setAnsweredByYear] = useState<
    Record<ExamYear, Record<number, number>>
  >({
    '2021': {},
    '2022': {},
    '2022_ikhtisasat': {},
    '2023_iqtisad': {},
    '2023_ikhtisasat': {},
    '2024_oct': {},
    '2024_ikhtisasat': {},
    '200_ikhtisasat': {},
  });
  const [currentFilter, setCurrentFilter] = useState<'all' | QuestionItem['domain']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewTab, setViewTab] = useState<'interactive' | 'code'>('interactive');
  const [copied, setCopied] = useState(false);

  const activeExam = EXAM_CONFIGS[selectedYear];
  const activeQuestions = activeExam.questions;
  const answered = answeredByYear[selectedYear];
  const letters = activeExam.choiceLetters;
  const separator = selectedYear === '2021' ? ' -' : '.';

  const stats = useMemo(() => {
    const total = Object.keys(answered).length;
    let correct = 0;
    activeQuestions.forEach((q) => {
      if (answered[q.id] !== undefined && answered[q.id] === q.answer) {
        correct++;
      }
    });
    const wrong = total - correct;
    const score = total > 0 ? `${Math.round((correct / total) * 100)}%` : '—';
    const progress = (total / activeQuestions.length) * 100;
    return { total, correct, wrong, score, progress };
  }, [answered, activeQuestions]);

  const filteredQuestions = useMemo(() => {
    return activeQuestions.filter((q) => {
      const matchesDomain = currentFilter === 'all' || q.domain === currentFilter;
      const displayNum = q.displayId ?? q.id;
      const qStr = `${activeExam.questionPrefix}${displayNum} Q${displayNum} ${q.text} ${q.choices.join(
        ' '
      )} ${q.explanation}`.toLowerCase();
      const matchesSearch =
        !searchQuery.trim() || qStr.includes(searchQuery.trim().toLowerCase());
      return matchesDomain && matchesSearch;
    });
  }, [activeQuestions, activeExam.questionPrefix, currentFilter, searchQuery]);

  const handleSelectAnswer = (qId: number, chosenIdx: number) => {
    if (answered[qId] !== undefined) return;
    setAnsweredByYear((prev) => ({
      ...prev,
      [selectedYear]: {
        ...prev[selectedYear],
        [qId]: chosenIdx,
      },
    }));
  };

  const handleRevealAll = () => {
    const allSolved: Record<number, number> = {};
    activeQuestions.forEach((q) => {
      allSolved[q.id] = answered[q.id] !== undefined ? answered[q.id] : q.answer;
    });
    setAnsweredByYear((prev) => ({
      ...prev,
      [selectedYear]: allSolved,
    }));
  };

  const handleResetAll = () => {
    setAnsweredByYear((prev) => ({
      ...prev,
      [selectedYear]: {},
    }));
  };

  const handleDownloadHTML = (mode: 'interactive' | 'solved') => {
    const htmlContent = generateStandaloneHTML(selectedYear, mode);
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      mode === 'solved'
        ? `${activeExam.filename}_solved.html`
        : `${activeExam.filename}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyHTML = () => {
    const htmlContent = generateStandaloneHTML(selectedYear, 'interactive');
    navigator.clipboard.writeText(htmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const switchExamYear = (year: ExamYear) => {
    setSelectedYear(year);
    setCurrentFilter('all');
    setSearchQuery('');
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-white text-[#1e293b]"
      style={{ fontFamily: "'Cairo', sans-serif" }}
    >
      {/* TOP EXAM MODELS & EXPORT BAR */}
      <div className="bg-[#f8fafc] border-b border-[#e2e8f0] px-4 md:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* EXAM YEAR SELECTOR */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#475569] ml-1">
            <BookOpen className="w-4 h-4 text-[#b45309]" />
            <span>نماذج الامتحانات :</span>
          </div>

          {EXAM_KEYS.map((examKey) => {
            const cfg = EXAM_CONFIGS[examKey];
            const isSelected = selectedYear === examKey;
            return (
              <button
                key={examKey}
                onClick={() => switchExamYear(examKey)}
                className={`px-3 py-1.5 rounded text-xs font-extrabold transition cursor-pointer flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-[#b45309] text-white border-[#b45309] shadow-sm'
                    : 'bg-white text-[#475569] border-[#cbd5e1] hover:border-[#b45309] hover:text-[#1e293b]'
                }`}
              >
                <span>{cfg.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* EXPORT & VIEW CONTROLS */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded overflow-hidden border border-[#cbd5e1] bg-white">
            <button
              onClick={() => setViewTab('interactive')}
              className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                viewTab === 'interactive'
                  ? 'bg-[#2563eb] text-white'
                  : 'text-[#64748b] hover:text-[#1e293b]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>المعاينة التفاعلية</span>
            </button>
            <button
              onClick={() => setViewTab('code')}
              className={`px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                viewTab === 'code'
                  ? 'bg-[#2563eb] text-white'
                  : 'text-[#64748b] hover:text-[#1e293b]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>كود HTML</span>
            </button>
          </div>

          <button
            onClick={() => handleDownloadHTML('interactive')}
            className="bg-[#b45309] hover:bg-[#92400e] text-white font-bold text-xs px-3.5 py-1.5 rounded flex items-center gap-1.5 transition cursor-pointer shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>تحميل HTML (تفاعلي)</span>
          </button>

          <button
            onClick={() => handleDownloadHTML('solved')}
            className="bg-[#ecfdf5] hover:bg-[#d1fae5] text-[#15803d] border border-[#16a34a]/40 font-bold text-xs px-3.5 py-1.5 rounded flex items-center gap-1.5 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>تحميل HTML (محلول)</span>
          </button>
        </div>
      </div>

      {/* STICKY HEADER */}
      <header className="bg-white border-b-2 border-[#b45309] px-4 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-50 shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#fef3c7] border border-[#f59e0b]/40 text-[#92400e] text-[11px] font-extrabold mb-1">
            <span>{activeExam.badgeLabel}</span>
            <span>•</span>
            <span>{activeQuestions.length} سؤالاً مع التعليل</span>
          </div>
          <h1 className="text-base md:text-lg font-extrabold text-[#92400e] leading-snug">
            {activeExam.title}
          </h1>
          <p className="text-xs text-[#64748b] font-semibold mt-0.5">
            {activeExam.subtitle}
          </p>
        </div>

        <div
          className="flex items-center gap-6 text-sm"
          style={{ fontFamily: "'IBM Plex Mono', monospace" }}
        >
          <div className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-bold text-[#b45309] leading-none">
              {stats.total}
            </span>
            <span
              className="text-[11px] text-[#64748b] font-semibold mt-1"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              المجاب عنها
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-bold text-[#16a34a] leading-none">
              {stats.correct}
            </span>
            <span
              className="text-[11px] text-[#64748b] font-semibold mt-1"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              صحيحة
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-bold text-[#dc2626] leading-none">
              {stats.wrong}
            </span>
            <span
              className="text-[11px] text-[#64748b] font-semibold mt-1"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              خاطئة
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl md:text-2xl font-bold text-[#2563eb] leading-none">
              {stats.score}
            </span>
            <span
              className="text-[11px] text-[#64748b] font-semibold mt-1"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              النتيجة
            </span>
          </div>
        </div>
      </header>

      {/* PROGRESS BAR */}
      <div className="h-[3px] bg-[#e2e8f0] sticky top-[98px] z-40">
        <div
          className="h-full transition-all duration-300"
          style={{
            width: `${stats.progress}%`,
            background: 'linear-gradient(90deg, #b45309, #2563eb)',
          }}
        />
      </div>

      {viewTab === 'code' ? (
        <div className="max-w-4xl mx-auto p-4 md:p-8">
          <div className="bg-white border border-[#cbd5e1] rounded-md overflow-hidden shadow-xs">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#e2e8f0] bg-[#f8fafc]">
              <span className="text-xs font-bold text-[#92400e]">
                {activeExam.filename}.html (ملف HTML كامل ومستقل لدورة {selectedYear})
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyHTML}
                  className="bg-white hover:bg-[#f1f5f9] border border-[#cbd5e1] text-[#334155] text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1.5 transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#16a34a]" />
                      <span className="text-[#16a34a]">تم النسخ!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ الكود</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => handleDownloadHTML('interactive')}
                  className="bg-[#b45309] hover:bg-[#92400e] text-white text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>تنزيل الملف</span>
                </button>
              </div>
            </div>
            <pre
              dir="ltr"
              className="p-4 text-xs text-[#334155] bg-[#f8fafc] overflow-x-auto max-h-[75vh] leading-relaxed"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {generateStandaloneHTML(selectedYear, 'interactive')}
            </pre>
          </div>
        </div>
      ) : (
        <>
          {/* FILTER BAR */}
          <div className="bg-[#f8fafc] border-b border-[#e2e8f0] px-4 md:px-8 py-3.5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#475569] ml-2">المجال :</span>
            <button
              onClick={() => setCurrentFilter('all')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-[3px] border transition cursor-pointer ${
                currentFilter === 'all'
                  ? 'border-[#b45309] text-[#92400e] bg-[#fef3c7]'
                  : 'border-[#cbd5e1] bg-white text-[#475569] hover:border-[#b45309] hover:text-[#92400e]'
              }`}
            >
              الكل ({activeQuestions.length})
            </button>

            {(Object.keys(DOMAIN_META) as Array<QuestionItem['domain']>).map((domKey) => {
              const meta = DOMAIN_META[domKey];
              const count = activeQuestions.filter((q) => q.domain === domKey).length;
              return (
                <button
                  key={domKey}
                  onClick={() => setCurrentFilter(domKey)}
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-[3px] border transition cursor-pointer ${
                    currentFilter === domKey
                      ? 'border-[#b45309] text-[#92400e] bg-[#fef3c7]'
                      : 'border-[#cbd5e1] bg-white text-[#475569] hover:border-[#b45309] hover:text-[#92400e]'
                  }`}
                >
                  {meta.label} ({count})
                </button>
              );
            })}

            <div className="mr-auto flex flex-wrap items-center gap-2 mt-2 sm:mt-0">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#64748b] absolute right-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث في الأسئلة..."
                  className="bg-white border border-[#cbd5e1] focus:border-[#b45309] outline-none text-xs text-[#1e293b] pr-8 pl-3 py-1.5 rounded-[3px] w-44 md:w-56"
                />
              </div>

              <button
                onClick={handleRevealAll}
                className="bg-[#eff6ff] hover:bg-[#dbeafe] border border-[#2563eb]/40 text-[#1d4ed8] px-3 py-1.5 text-xs font-bold rounded-[3px] flex items-center gap-1.5 transition cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>إظهار جميع الأجوبة</span>
              </button>

              <button
                onClick={handleResetAll}
                className="bg-[#fef2f2] hover:bg-[#fee2e2] border border-[#dc2626]/40 text-[#dc2626] px-3 py-1.5 text-xs font-bold rounded-[3px] flex items-center gap-1.5 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة الضبط</span>
              </button>
            </div>
          </div>

          {/* QUESTIONS LIST */}
          <main className="max-w-[880px] mx-auto px-4 md:px-6 pt-8 pb-20 flex flex-col gap-5">
            {activeExam.note && (
              <div className="bg-[#fffbeb] border border-[#f59e0b]/40 border-r-[3px] border-r-[#d97706] rounded-[4px] px-4 py-3 text-xs md:text-sm text-[#78350f] leading-relaxed">
                <strong className="text-[#b45309] ml-1.5">تنبيه منهجي:</strong>
                {activeExam.note}
              </div>
            )}
            {filteredQuestions.map((q) => {
              const userChoice = answered[q.id];
              const isAnswered = userChoice !== undefined;
              const isCorrect = isAnswered && userChoice === q.answer;
              const domainInfo = DOMAIN_META[q.domain];

              return (
                <div
                  key={`${selectedYear}-${q.id}`}
                  className={`bg-white border rounded-[5px] overflow-hidden transition-colors shadow-2xs ${
                    !isAnswered
                      ? 'border-[#e2e8f0]'
                      : isCorrect
                      ? 'border-[#16a34a]/60'
                      : 'border-[#dc2626]/50'
                  }`}
                >
                  {/* Card Header */}
                  <div className="flex items-start gap-4 p-4 md:p-5 border-b border-[#e2e8f0] bg-[#f8fafc]/60">
                    <div className="text-xs font-bold text-[#92400e] bg-[#fef3c7] border border-[#f59e0b]/40 px-2.5 py-1 rounded-[3px] min-w-[48px] text-center shrink-0 mt-0.5 whitespace-nowrap">
                      {activeExam.questionPrefix}
                      {q.displayId ?? q.id}
                    </div>
                    <div className="flex-1">
                      <div
                        className="text-[11px] font-bold mb-1"
                        style={{ color: domainInfo.color }}
                      >
                        {domainInfo.label}
                      </div>
                      <div className="text-[15px] md:text-base font-bold text-[#0f172a] leading-relaxed">
                        {q.text}
                      </div>
                    </div>
                  </div>

                  {/* Choices */}
                  <div className="p-4 md:p-5 flex flex-col gap-2.5 bg-white">
                    {q.choices.map((choiceText, idx) => {
                      const choiceNum = idx + 1;
                      const letter = letters[idx];
                      const isThisCorrect = choiceNum === q.answer;
                      const isThisChosen = userChoice === choiceNum;

                      let btnStyle =
                        'border-[#cbd5e1] bg-white hover:border-[#b45309] hover:bg-[#fffbeb] text-[#1e293b]';
                      let numColor = 'text-[#64748b]';

                      if (isAnswered) {
                        if (isThisCorrect) {
                          btnStyle = 'border-[#16a34a] bg-[#f0fdf4] text-[#0f172a]';
                          numColor = 'text-[#16a34a]';
                        } else if (isThisChosen && !isThisCorrect) {
                          btnStyle = 'border-[#dc2626] bg-[#fef2f2] text-[#0f172a]';
                          numColor = 'text-[#dc2626]';
                        } else {
                          btnStyle = 'border-[#e2e8f0] bg-[#f8fafc] text-[#64748b] opacity-80';
                        }
                      }

                      return (
                        <button
                          key={choiceNum}
                          disabled={isAnswered}
                          onClick={() => handleSelectAnswer(q.id, choiceNum)}
                          className={`flex items-center gap-3 px-4 py-2.5 border rounded-[4px] text-right w-full text-sm font-semibold leading-relaxed transition ${btnStyle} ${
                            isAnswered ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span className={`text-xs font-bold shrink-0 min-w-[22px] ${numColor}`}>
                            {letter}
                            {separator}
                          </span>
                          <span className="flex-1">{choiceText}</span>
                          {isAnswered && isThisCorrect && (
                            <span className="mr-auto text-[11px] font-extrabold px-2.5 py-0.5 rounded bg-[#16a34a] text-white shrink-0">
                              ✓ الجواب الصحيح
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Result & Explanation */}
                  {isAnswered && (
                    <div className="px-5 py-3.5 border-t border-[#e2e8f0] bg-[#f8fafc] text-[13.5px] leading-relaxed">
                      <div
                        className={`font-extrabold text-xs mb-1.5 flex items-center gap-2 ${
                          isCorrect ? 'text-[#16a34a]' : 'text-[#dc2626]'
                        }`}
                      >
                        {isCorrect ? (
                          <span>✓ جواب صحيح ({letters[q.answer - 1]})</span>
                        ) : (
                          <span>
                            ✗ جواب خاطئ — الجواب الصحيح هو : {letters[q.answer - 1]}
                          </span>
                        )}
                      </div>
                      <div className="text-[#334155] border-r-[3px] border-[#2563eb] pr-3 mt-1">
                        <strong className="text-[#1d4ed8]">{activeExam.explanationTitle} </strong>
                        {q.explanation}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </main>
        </>
      )}
    </div>
  );
}
