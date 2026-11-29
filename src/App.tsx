import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  RotateCcw,
  FileText,
  CheckCircle2,
  Loader2,
  Layers,
  GraduationCap,
} from 'lucide-react';
import {
  ChoiceLetter,
  ExamSourceId,
  EXTRACTED_QUESTIONS,
  LECTURE_METADATA,
} from './data/ctLectureData';
import { LandscapeSlideCard } from './components/LandscapeSlideCard';
import { LectureMappingView } from './components/LectureMappingView';
import { CtSchematicMotif } from './components/CtSchematicMotif';
import { generateLandscapeStudyPdf } from './utils/landscapePdfGenerator';

type ActiveSection = 'studio' | 'all-pages' | 'mapping' | 'sources';
type FilterMode = 'all' | 'direct' | ExamSourceId;
type StudyMode = 'solution' | 'practice';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('studio');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [studyMode, setStudyMode] = useState<StudyMode>('solution');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, ChoiceLetter>>({});
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number } | null>(null);
  const [exportStatusMsg, setExportStatusMsg] = useState<string | null>(null);

  const filteredQuestions = useMemo(() => {
    if (filterMode === 'all') return EXTRACTED_QUESTIONS;
    if (filterMode === 'direct') {
      return EXTRACTED_QUESTIONS.filter((q) => q.matchType === 'direct');
    }
    return EXTRACTED_QUESTIONS.filter((q) => q.examSource === filterMode);
  }, [filterMode]);

  const filterLabelAr = useMemo(() => {
    switch (filterMode) {
      case 'all':
        return 'جميع الأسئلة المرتبطة بالمحاضرة السابعة';
      case 'direct':
        return 'الأسئلة ذات المطابقة النصية المباشرة فقط';
      case '23-24-1st':
        return 'امتحان 2023–2024 · الدور الأول';
      case '23-24-2nd':
        return 'امتحان 2023–2024 · الدور الثاني';
      case '24-25-1st':
        return 'امتحان 2024–2025 · الدور الأول';
    }
  }, [filterMode]);

  // Keep slide index within bounds when filter changes
  useEffect(() => {
    if (currentIndex >= filteredQuestions.length) {
      setCurrentIndex(0);
    }
  }, [filteredQuestions.length, currentIndex]);

  // Keyboard navigation in slide studio
  useEffect(() => {
    if (activeSection !== 'studio') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.min(prev + 1, filteredQuestions.length - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, filteredQuestions.length]);

  const activeQuestion = filteredQuestions[currentIndex] ?? filteredQuestions[0];

  const practiceStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of filteredQuestions) {
      const picked = answers[q.id];
      if (picked) {
        answered += 1;
        if (picked === q.correctLetter) correct += 1;
      }
    }
    return { answered, correct, total: filteredQuestions.length };
  }, [answers, filteredQuestions]);

  const handleSelectChoice = (questionId: number, letter: ChoiceLetter) => {
    setAnswers((prev) => ({ ...prev, [questionId]: letter }));
  };

  const handleRevealOne = (questionId: number) => {
    setRevealedIds((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleResetPractice = () => {
    setAnswers({});
    setRevealedIds({});
  };

  const handleJumpToQuestion = (questionId: number) => {
    setFilterMode('all');
    const idx = EXTRACTED_QUESTIONS.findIndex((q) => q.id === questionId);
    if (idx !== -1) {
      setCurrentIndex(idx);
      setActiveSection('studio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDownloadPdf = async () => {
    if (isExportingPdf || filteredQuestions.length === 0) return;
    setIsExportingPdf(true);
    setExportStatusMsg(null);
    try {
      await generateLandscapeStudyPdf(filteredQuestions, filterLabelAr, (current, total) => {
        setPdfProgress({ current, total });
      });
      setExportStatusMsg(
        `تم إنشاء وتحميل ملف PDF بالعرض بنجاح (${filteredQuestions.length + 1} صفحة · A4 Landscape).`
      );
    } catch {
      setExportStatusMsg('تعذّر تصدير ملف PDF مباشرة — يمكنك استخدام خيار الطباعة كـ PDF بالعرض.');
    } finally {
      setIsExportingPdf(false);
      setPdfProgress(null);
    }
  };

  const handlePrintLandscape = () => {
    window.print();
  };

  const directTotal = EXTRACTED_QUESTIONS.filter((q) => q.matchType === 'direct').length;
  const countByExam = {
    '23-24-1st': EXTRACTED_QUESTIONS.filter((q) => q.examSource === '23-24-1st').length,
    '23-24-2nd': EXTRACTED_QUESTIONS.filter((q) => q.examSource === '23-24-2nd').length,
    '24-25-1st': EXTRACTED_QUESTIONS.filter((q) => q.examSource === '24-25-1st').length,
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* =====================================================================
          TOP BAR — Strict 3-Zone Contract (Single Row, Clean Nav, 1 Primary CTA)
      ===================================================================== */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveSection('studio')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            أطلس التصوير المقطعي
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setActiveSection('studio')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'studio'
                  ? 'border-[#0284C7] text-slate-950 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              معاينة شرائح PDF
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('all-pages')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'all-pages'
                  ? 'border-[#0284C7] text-slate-950 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              عرض كافة الصفحات
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('mapping')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'mapping'
                  ? 'border-[#0284C7] text-slate-950 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              الربط بالمحاضرة
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('sources')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'sources'
                  ? 'border-[#0284C7] text-slate-950 font-semibold'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              ملخص المصادر
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA Button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isExportingPdf}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs sm:text-sm font-semibold hover:bg-[#0369A1] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isExportingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>
                    {pdfProgress
                      ? `جاري التجهيز (${pdfProgress.current}/${pdfProgress.total})`
                      : 'جاري التجهيز...'}
                  </span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>تحميل PDF بالعرض</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Strip (only visible < md) */}
      <div className="no-print md:hidden bg-white border-b border-slate-200 px-4 py-2 overflow-x-auto">
        <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
          {(
            [
              ['studio', 'شرائح PDF'],
              ['all-pages', 'كافة الصفحات'],
              ['mapping', 'الربط بالمحاضرة'],
              ['sources', 'المصادر'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveSection(id)}
              className={`pb-1 border-b-2 whitespace-nowrap shrink-0 ${
                activeSection === id
                  ? 'border-[#0284C7] text-slate-950 font-semibold'
                  : 'border-transparent'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* =====================================================================
          MAIN INTERACTIVE WORKSPACE
      ===================================================================== */}
      <main className="no-print flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Compact Academic Context Strip */}
        <section className="bg-white rounded-xl border border-slate-200 px-5 py-5 sm:px-6 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{LECTURE_METADATA.universityAr}</span>
              <span aria-hidden="true">·</span>
              <span>{LECTURE_METADATA.collegeAr}</span>
              <span aria-hidden="true">·</span>
              <span>{LECTURE_METADATA.lecturerAr}</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-slate-950 leading-snug text-balance">
              أسئلة التصوير المقطعي المحوسب — المحاضرة السابعة (CT-Scan Lec. 7)
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              تم فحص <span className="font-mono-num font-semibold text-slate-900">319</span> سؤالاً عبر
              ملفات الامتحانات الثلاثة واستخراج{' '}
              <span className="font-mono-num font-semibold text-[#0284C7]">
                {EXTRACTED_QUESTIONS.length}
              </span>{' '}
              سؤالاً مرتبطاً بالمحاضرة السابعة (منها{' '}
              <span className="font-mono-num font-semibold text-emerald-700">{directTotal}</span>{' '}
              مطابقة نصية مباشرة)، مجهّزة بصفحات أفقية (A4 Landscape) جاهزة للطباعة والتحميل.
            </p>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <div className="hidden sm:block">
              <CtSchematicMotif className="w-20 h-20" variant="light" />
            </div>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handlePrintLandscape}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-600" />
                <span>طباعة / حفظ PDF متجهي</span>
              </button>
              <div className="text-[11px] text-slate-500 text-center font-mono-num">
                A4 Landscape · 297 × 210 mm
              </div>
            </div>
          </div>
        </section>

        {/* Export Feedback Notification */}
        {exportStatusMsg && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm text-emerald-900">
            <div className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>{exportStatusMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setExportStatusMsg(null)}
              className="text-xs font-semibold text-emerald-800 hover:underline whitespace-nowrap cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        )}

        {/* Workspace Controls Bar (Filters + Interactive Study Mode Switch) */}
        {(activeSection === 'studio' || activeSection === 'all-pages') && (
          <section className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* Filter Segmented Bar */}
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto">
              {(
                [
                  { id: 'all', label: `الكل (${EXTRACTED_QUESTIONS.length})` },
                  { id: 'direct', label: `مطابقة مباشرة (${directTotal})` },
                  { id: '23-24-1st', label: `23–24 الدور الأول (${countByExam['23-24-1st']})` },
                  { id: '23-24-2nd', label: `23–24 الدور الثاني (${countByExam['23-24-2nd']})` },
                  { id: '24-25-1st', label: `24–25 الدور الأول (${countByExam['24-25-1st']})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilterMode(tab.id);
                    setCurrentIndex(0);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterMode === tab.id
                      ? 'bg-white text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Study Mode Toggle + Practice Score */}
            <div className="flex flex-wrap items-center justify-between xl:justify-end gap-3">
              {studyMode === 'practice' && (
                <div className="flex items-center gap-3 text-xs text-slate-600 px-2">
                  <span>
                    النتيجة:{' '}
                    <strong className="font-mono-num text-emerald-700">
                      {practiceStats.correct}
                    </strong>{' '}
                    / <span className="font-mono-num">{practiceStats.answered}</span> مجاب عليها
                  </span>
                  {practiceStats.answered > 0 && (
                    <button
                      type="button"
                      onClick={handleResetPractice}
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>إعادة</span>
                    </button>
                  )}
                </div>
              )}

              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                <button
                  type="button"
                  onClick={() => setStudyMode('solution')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    studyMode === 'solution'
                      ? 'bg-white text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>عرض الحلول (مطابق للـ PDF)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudyMode('practice')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    studyMode === 'practice'
                      ? 'bg-white text-slate-950 font-semibold shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                  <span>اختبر نفسك تفاعلياً</span>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ===================================================================
            VIEW 1: LANDSCAPE PDF SLIDE STUDIO (Interactive Single-Page Preview)
        =================================================================== */}
        {activeSection === 'studio' && activeQuestion && (
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Main Landscape Slide Canvas (9 cols) */}
            <div className="xl:col-span-9 space-y-4">
              <LandscapeSlideCard
                question={activeQuestion}
                slideIndex={currentIndex}
                totalSlides={filteredQuestions.length}
                studyMode={
                  studyMode === 'practice' && !revealedIds[activeQuestion.id]
                    ? 'practice'
                    : 'solution'
                }
                selectedChoice={answers[activeQuestion.id]}
                onSelectChoice={(letter) => handleSelectChoice(activeQuestion.id, letter)}
                onRevealAnswer={() => handleRevealOne(activeQuestion.id)}
              />

              {/* Slide Navigation Footer */}
              <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>السؤال السابق</span>
                </button>

                <div className="text-xs text-slate-500 text-center">
                  <span className="font-mono-num font-semibold text-slate-900">
                    {currentIndex + 1} / {filteredQuestions.length}
                  </span>
                  <span className="hidden sm:inline"> · استخدم أسهم لوحة المفاتيح للتنقل السريع</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => Math.min(prev + 1, filteredQuestions.length - 1))
                  }
                  disabled={currentIndex === filteredQuestions.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>السؤال التالي</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Sidebar: Compact Question Index (3 cols) */}
            <aside className="xl:col-span-3 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col xl:max-h-[720px]">
              <div className="px-4 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">فهرس صفحات الـ PDF</span>
                <span className="text-xs font-mono-num text-slate-500">
                  {filteredQuestions.length} صفحة
                </span>
              </div>
              <div className="divide-y divide-slate-100 overflow-y-auto">
                {filteredQuestions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const picked = answers[q.id];
                  const isRight = picked === q.correctLetter;

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-full text-right px-4 py-3 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                        isCurrent ? 'bg-sky-50/80' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span
                            className={`font-mono-num font-bold ${
                              isCurrent ? 'text-[#0284C7]' : 'text-slate-700'
                            }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num">{q.originalQNum}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{q.examLabelEn}</span>
                        </div>
                        <div
                          className={`text-xs mt-1 line-clamp-2 leading-snug ${
                            isCurrent ? 'font-bold text-slate-950' : 'font-medium text-slate-700'
                          }`}
                        >
                          {q.topicAr}
                        </div>
                      </div>

                      {picked && (
                        <span
                          className={`text-[11px] font-mono-num font-bold shrink-0 mt-0.5 ${
                            isRight ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {isRight ? '✓' : '✕'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>
          </section>
        )}

        {/* ===================================================================
            VIEW 2: ALL LANDSCAPE PDF PAGES (Vertical Document Sheet Preview)
        =================================================================== */}
        {activeSection === 'all-pages' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  معاينة جميع صفحات ملف الـ PDF بالعرض ({filteredQuestions.length + 1} صفحة)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  صفحة غلاف أفقية متبوعة بصفحة مستقلة لكل سؤال تحتوي على السؤال، الاختيارات مع توضيح الإجابة الصحيحة، والنص المرجعي من المحاضرة.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isExportingPdf}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold hover:bg-[#0369A1] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>تحميل هذا العرض كـ PDF بالعرض</span>
              </button>
            </div>

            {/* Cover Page Preview Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:aspect-[297/210]">
              <div className="lg:col-span-5 bg-[#0F172A] text-white p-8 flex flex-col items-center justify-center text-center gap-5">
                <CtSchematicMotif className="w-44 h-44" variant="dark" />
                <div className="space-y-1.5" dir="ltr">
                  <div className="text-xs font-mono-num text-sky-400 tracking-wider">
                    COMPUTED TOMOGRAPHY · LEC. 7
                  </div>
                  <div className="text-lg font-latin font-bold">{LECTURE_METADATA.universityEn}</div>
                  <div className="text-xs font-latin text-slate-400">
                    {LECTURE_METADATA.collegeEn}
                  </div>
                  <div className="text-xs font-latin text-slate-300 pt-2">
                    Lecturer: {LECTURE_METADATA.lecturerEn}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#0284C7]">
                    {LECTURE_METADATA.universityAr} · {LECTURE_METADATA.collegeAr}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 leading-tight">
                    بنك أسئلة التصوير المقطعي المحوسب المرتبطة بالمحاضرة السابعة
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    مجموعة منقّحة وموثّقة من ملفات الامتحانات الثلاثة ({filterLabelAr})، مصممة بصفحات
                    أفقية (A4 Landscape) لتسهيل المراجعة السريعة وربط كل سؤال بالنص الحرفي من
                    المحاضرة.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-y border-slate-200 py-5">
                  <div>
                    <div className="text-xs text-slate-500">عدد الأسئلة</div>
                    <div className="text-2xl font-mono-num font-bold text-[#0284C7] mt-1">
                      {filteredQuestions.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">صفحات الملف</div>
                    <div className="text-2xl font-mono-num font-bold text-slate-900 mt-1">
                      {filteredQuestions.length + 1}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">اتجاه الصفحات</div>
                    <div className="text-base font-bold text-emerald-700 mt-2">بالعرض (Landscape)</div>
                  </div>
                </div>

                <div className="text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
                  <span>صفحة الغلاف · 01 / {filteredQuestions.length + 1}</span>
                  <span className="font-mono-num" dir="ltr">
                    A4 Landscape · 297 × 210 mm
                  </span>
                </div>
              </div>
            </div>

            {/* Every Question Landscape Page */}
            <div className="space-y-6">
              {filteredQuestions.map((q, idx) => (
                <LandscapeSlideCard
                  key={q.id}
                  question={q}
                  slideIndex={idx}
                  totalSlides={filteredQuestions.length}
                  studyMode={studyMode === 'practice' && !revealedIds[q.id] ? 'practice' : 'solution'}
                  selectedChoice={answers[q.id]}
                  onSelectChoice={(letter) => handleSelectChoice(q.id, letter)}
                  onRevealAnswer={() => handleRevealOne(q.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* ===================================================================
            VIEW 3: LECTURE-TO-EXAM MAPPING MATRIX
        =================================================================== */}
        {activeSection === 'mapping' && (
          <LectureMappingView
            questions={EXTRACTED_QUESTIONS}
            onJumpToQuestion={handleJumpToQuestion}
          />
        )}

        {/* ===================================================================
            VIEW 4: AUDIT SUMMARY OF THE 4 ATTACHED FILES
        =================================================================== */}
        {activeSection === 'sources' && (
          <section className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                تقرير فحص الملفات الأربعة ومطابقة الأسئلة
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                ملخص دقيق لنتائج فرز أسئلة الامتحانات الثلاثة مقابل محتوى ملف المحاضرة السابعة (lec_7._CT-Scan).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {LECTURE_METADATA.examFiles.map((file) => {
                const matched = EXTRACTED_QUESTIONS.filter((q) => q.examSource === file.id);
                const direct = matched.filter((q) => q.matchType === 'direct').length;
                const related = matched.filter((q) => q.matchType === 'related').length;

                return (
                  <div
                    key={file.id}
                    className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-1.5">
                      <div className="text-xs font-mono-num text-[#0284C7]" dir="ltr">
                        {file.fileName}
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{file.labelAr}</h3>
                      <div className="text-xs text-slate-500">
                        إجمالي أسئلة الملف: <span className="font-mono-num">{file.totalInFile}</span> سؤالاً
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
                      <div>
                        <div className="text-[11px] text-slate-500">المستخرجة</div>
                        <div className="text-xl font-mono-num font-bold text-slate-950">
                          {matched.length}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500">مباشرة</div>
                        <div className="text-xl font-mono-num font-bold text-emerald-700">
                          {direct}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500">مرتبطة</div>
                        <div className="text-xl font-mono-num font-bold text-[#0284C7]">
                          {related}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setFilterMode(file.id);
                        setCurrentIndex(0);
                        setActiveSection('studio');
                      }}
                      className="w-full py-2 px-3 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      استعراض أسئلة هذا الملف ({matched.length})
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Detailed Audit Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Layers className="w-4 h-4 text-[#0284C7]" />
                  <span>الجدول الكامل للأسئلة المستخرجة ({EXTRACTED_QUESTIONS.length} سؤالاً)</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs sm:text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
                    <tr>
                      <th className="py-3 px-4 font-semibold">#</th>
                      <th className="py-3 px-4 font-semibold">ملف الامتحان</th>
                      <th className="py-3 px-4 font-semibold">رقم السؤال</th>
                      <th className="py-3 px-4 font-semibold">السؤال</th>
                      <th className="py-3 px-4 font-semibold">الإجابة</th>
                      <th className="py-3 px-4 font-semibold">موقع النص في المحاضرة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {EXTRACTED_QUESTIONS.map((q, idx) => (
                      <tr
                        key={q.id}
                        onClick={() => handleJumpToQuestion(q.id)}
                        className="hover:bg-sky-50/50 transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-4 font-mono-num text-slate-500">
                          {String(idx + 1).padStart(2, '0')}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-slate-700">
                          {q.examLabelAr}
                        </td>
                        <td className="py-3 px-4 font-mono-num font-semibold text-[#0284C7]" dir="ltr">
                          {q.originalQNum}
                        </td>
                        <td className="py-3 px-4 font-latin text-slate-900 max-w-md" dir="ltr">
                          {q.question}
                        </td>
                        <td className="py-3 px-4 font-mono-num font-bold text-emerald-700 whitespace-nowrap">
                          {q.correctLetter}
                        </td>
                        <td className="py-3 px-4 font-mono-num text-xs text-slate-600 whitespace-nowrap" dir="ltr">
                          {q.lectureSlideRef}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Quiet Academic Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            {LECTURE_METADATA.universityAr} · {LECTURE_METADATA.courseAr} · {LECTURE_METADATA.lecturerAr}
          </span>
          <span className="font-mono-num" dir="ltr">
            {EXTRACTED_QUESTIONS.length} Questions Extracted · A4 Landscape PDF Ready
          </span>
        </div>
      </footer>

      {/* =====================================================================
          HIDDEN PRINT-ONLY A4 LANDSCAPE DECK (for native vector window.print())
      ===================================================================== */}
      <div className="print-only-deck">
        {/* Printable Landscape Cover Slide */}
        <div className="print-landscape-page bg-white grid grid-cols-12 overflow-hidden">
          <div className="col-span-5 bg-[#0F172A] text-white p-10 flex flex-col items-center justify-center text-center gap-6">
            <CtSchematicMotif className="w-48 h-48" variant="dark" />
            <div className="space-y-2" dir="ltr">
              <div className="text-xs font-mono-num text-sky-400 tracking-wider">
                COMPUTED TOMOGRAPHY · LEC. 7
              </div>
              <div className="text-xl font-latin font-bold">{LECTURE_METADATA.universityEn}</div>
              <div className="text-xs font-latin text-slate-400">{LECTURE_METADATA.collegeEn}</div>
              <div className="text-sm font-latin text-slate-200 pt-2">
                Lecturer: {LECTURE_METADATA.lecturerEn}
              </div>
            </div>
          </div>

          <div className="col-span-7 p-12 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-sm font-semibold text-[#0284C7]">
                {LECTURE_METADATA.universityAr} · {LECTURE_METADATA.collegeAr}
              </div>
              <h1 className="text-4xl font-bold text-slate-950 leading-tight">
                بنك أسئلة التصوير المقطعي المحوسب — المحاضرة السابعة
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                تجميع منسّق لأسئلة الامتحانات الثلاثة ({filterLabelAr}) مع الاختيارات، توضيح الإجابة
                الصحيحة ضمن الاختيارات، والنص الحرفي الكامل من داخل المحاضرة السابعة.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 border-y border-slate-200 py-6">
              <div>
                <div className="text-xs text-slate-500">إجمالي الأسئلة</div>
                <div className="text-3xl font-mono-num font-bold text-[#0284C7] mt-1">
                  {filteredQuestions.length}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">عدد الصفحات</div>
                <div className="text-3xl font-mono-num font-bold text-slate-900 mt-1">
                  {filteredQuestions.length + 1}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">اتجاه الصفحات</div>
                <div className="text-lg font-bold text-emerald-700 mt-2">A4 Landscape</div>
              </div>
            </div>

            <div className="text-xs text-slate-500 flex items-center justify-between">
              <span>صفحة الغلاف · 01 / {filteredQuestions.length + 1}</span>
              <span className="font-mono-num" dir="ltr">
                297 × 210 mm · Landscape Edition
              </span>
            </div>
          </div>
        </div>

        {/* Printable Landscape Question Slides */}
        {filteredQuestions.map((q, idx) => (
          <LandscapeSlideCard
            key={`print-${q.id}`}
            question={q}
            slideIndex={idx}
            totalSlides={filteredQuestions.length}
            studyMode="solution"
            printMode
          />
        ))}
      </div>
    </div>
  );
}
