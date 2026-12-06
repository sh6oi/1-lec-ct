import { type FormEvent, useEffect, useMemo, useState } from 'react';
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
  Presentation,
  Sun,
  Moon,
  Search,
  X,
  Bookmark,
  Type,
  BookOpen,
  ArrowRight,
  Lock,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  ChoiceLetter,
  DESIGNER_INSTAGRAM_HANDLE,
  DESIGNER_INSTAGRAM_URL,
  ExamSourceId,
  FOOTER_CREDITS,
  HUB_HEADING_AR,
  LECTURE_DATASETS,
  LECTURE_METADATA,
  LECTURES_CATALOG,
  LectureId,
} from './data/ctLectureData';
import { LandscapeSlideCard, TextScale } from './components/LandscapeSlideCard';
import { LectureMappingView } from './components/LectureMappingView';
import { DataShowPresenter } from './components/DataShowPresenter';
import { CtSchematicMotif } from './components/CtSchematicMotif';
import { generateLandscapeStudyPdf } from './utils/landscapePdfGenerator';

type ActiveSection = 'studio' | 'all-pages' | 'mapping' | 'sources';
type FilterMode = 'all' | 'direct' | 'bookmarked' | ExamSourceId;
type StudyMode = 'solution' | 'practice';

const STORAGE_BOOKMARKS = 'ct_lec7_bookmarks_v1';
const STORAGE_THEME = 'ct_lec7_theme_v1';

const LECTURE_PASSCODES: Partial<Record<LectureId, string>> = {
  'lec-8': '5454',
};

function normalizePasscodeDigits(raw: string): string {
  return raw
    .trim()
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

export default function App() {
  const [selectedLectureId, setSelectedLectureId] = useState<LectureId | null>(null);
  const [unlockedLectures, setUnlockedLectures] = useState<Partial<Record<LectureId, boolean>>>({});
  const [pendingLockLectureId, setPendingLockLectureId] = useState<LectureId | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState<string | null>(null);
  const [showPasscode, setShowPasscode] = useState(false);

  const [activeSection, setActiveSection] = useState<ActiveSection>('studio');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [studyMode, setStudyMode] = useState<StudyMode>('solution');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, ChoiceLetter>>({});
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [isDark, setIsDark] = useState(false);
  const [textScale, setTextScale] = useState<TextScale>('normal');
  const [presenterOpen, setPresenterOpen] = useState(false);

  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number } | null>(null);
  const [exportStatusMsg, setExportStatusMsg] = useState<string | null>(null);

  // Hydrate persisted bookmarks & theme safely after mount (SSR-safe)
  useEffect(() => {
    try {
      const savedBookmarks = window.localStorage.getItem(STORAGE_BOOKMARKS);
      if (savedBookmarks) {
        const parsed = JSON.parse(savedBookmarks);
        if (Array.isArray(parsed)) setBookmarks(parsed);
      }
      const savedTheme = window.localStorage.getItem(STORAGE_THEME);
      if (savedTheme === 'dark') {
        setIsDark(true);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  // Sync .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME, isDark ? 'dark' : 'light');
    } catch {
      // Ignore
    }
  }, [isDark]);

  const toggleBookmark = (id: number) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const activeLecture = selectedLectureId
    ? LECTURE_DATASETS[selectedLectureId]
    : LECTURE_DATASETS['lec-7'];
  const activeQuestions = activeLecture.questions;

  const filteredQuestions = useMemo(() => {
    let list = activeQuestions;

    if (filterMode === 'direct') {
      list = list.filter((q) => q.matchType === 'direct');
    } else if (filterMode === 'bookmarked') {
      list = list.filter((q) => bookmarks.includes(q.id));
    } else if (filterMode !== 'all') {
      list = list.filter((q) => q.examSource === filterMode);
    }

    const qStr = searchQuery.trim().toLowerCase();
    if (qStr) {
      list = list.filter(
        (q) =>
          q.question.toLowerCase().includes(qStr) ||
          q.topicAr.toLowerCase().includes(qStr) ||
          q.topicEn.toLowerCase().includes(qStr) ||
          q.explanationAr.toLowerCase().includes(qStr) ||
          q.lectureExcerpt.toLowerCase().includes(qStr) ||
          q.originalQNum.toLowerCase().includes(qStr) ||
          q.choices.some((c) => c.text.toLowerCase().includes(qStr))
      );
    }

    return list;
  }, [activeQuestions, filterMode, bookmarks, searchQuery]);

  const filterLabelAr = useMemo(() => {
    if (searchQuery.trim()) {
      return `نتائج البحث: "${searchQuery.trim()}"`;
    }
    switch (filterMode) {
      case 'all':
        return `جميع الأسئلة المرتبطة بـ${activeLecture.titleAr}`;
      case 'direct':
        return 'الأسئلة ذات المطابقة النصية المباشرة فقط';
      case 'bookmarked':
        return 'الأسئلة المحفوظة للمراجعة (المفضلة)';
      case '23-24-1st':
        return 'امتحان 2023–2024 · الدور الأول';
      case '23-24-2nd':
        return 'امتحان 2023–2024 · الدور الثاني';
      case '24-25-1st':
        return 'امتحان 2024–2025 · الدور الأول';
    }
  }, [filterMode, searchQuery, activeLecture.titleAr]);

  // Keep slide index within bounds when filter or search changes
  useEffect(() => {
    if (currentIndex >= filteredQuestions.length) {
      setCurrentIndex(0);
    }
  }, [filteredQuestions.length, currentIndex]);

  // Global keyboard shortcuts when not in presenter mode
  useEffect(() => {
    if (presenterOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key.toLowerCase() === 'd') {
        setIsDark((prev) => !prev);
        return;
      }
      if (!selectedLectureId) return;
      if (e.key === 'ArrowLeft' && activeSection === 'studio') {
        setCurrentIndex((prev) => Math.min(prev + 1, Math.max(filteredQuestions.length - 1, 0)));
      } else if (e.key === 'ArrowRight' && activeSection === 'studio') {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key.toLowerCase() === 'f' && filteredQuestions.length > 0) {
        e.preventDefault();
        setPresenterOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, filteredQuestions.length, presenterOpen, selectedLectureId]);

  // Close passcode modal on Escape
  useEffect(() => {
    if (!pendingLockLectureId) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPendingLockLectureId(null);
        setPasscodeInput('');
        setPasscodeError(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [pendingLockLectureId]);

  const openLectureUnlocked = (lectureId: LectureId) => {
    setSelectedLectureId(lectureId);
    setActiveSection('studio');
    setFilterMode('all');
    setSearchQuery('');
    setCurrentIndex(0);
    setExportStatusMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLecture = (lectureId: LectureId) => {
    const requiredCode = LECTURE_PASSCODES[lectureId];
    if (requiredCode && !unlockedLectures[lectureId]) {
      setPendingLockLectureId(lectureId);
      setPasscodeInput('');
      setPasscodeError(null);
      setShowPasscode(false);
      return;
    }
    openLectureUnlocked(lectureId);
  };

  const handleSubmitPasscode = (e: FormEvent) => {
    e.preventDefault();
    if (!pendingLockLectureId) return;
    const requiredCode = LECTURE_PASSCODES[pendingLockLectureId];
    const normalized = normalizePasscodeDigits(passcodeInput);
    if (!requiredCode || normalized === requiredCode) {
      const targetId = pendingLockLectureId;
      setUnlockedLectures((prev) => ({ ...prev, [targetId]: true }));
      setPendingLockLectureId(null);
      setPasscodeInput('');
      setPasscodeError(null);
      openLectureUnlocked(targetId);
    } else {
      setPasscodeError('الرمز السري غير صحيح، يرجى المحاولة مرة أخرى.');
    }
  };

  const handleBackToLectures = () => {
    setSelectedLectureId(null);
    setPresenterOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, correct, total: filteredQuestions.length, accuracy };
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
    setSearchQuery('');
    const idx = activeQuestions.findIndex((q) => q.id === questionId);
    if (idx !== -1) {
      setCurrentIndex(idx);
      setActiveSection('studio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const cycleTextScale = () => {
    const order: TextScale[] = ['normal', 'large', 'xl'];
    setTextScale((prev) => order[(order.indexOf(prev) + 1) % order.length]);
  };

  const handleDownloadPdf = async () => {
    if (isExportingPdf || filteredQuestions.length === 0) return;
    setIsExportingPdf(true);
    setExportStatusMsg(null);
    try {
      await generateLandscapeStudyPdf(
        filteredQuestions,
        filterLabelAr,
        activeLecture,
        (current, total) => {
          setPdfProgress({ current, total });
        }
      );
      setExportStatusMsg(
        `تم إنشاء وتحميل ملف PDF بالعرض لـ${activeLecture.titleAr} بنجاح (${filteredQuestions.length + 1} صفحة · A4 Landscape).`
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

  const directTotal = activeQuestions.filter((q) => q.matchType === 'direct').length;
  const bookmarkedInLectureCount = activeQuestions.filter((q) => bookmarks.includes(q.id)).length;
  const countByExam = {
    '23-24-1st': activeQuestions.filter((q) => q.examSource === '23-24-1st').length,
    '23-24-2nd': activeQuestions.filter((q) => q.examSource === '23-24-2nd').length,
    '24-25-1st': activeQuestions.filter((q) => q.examSource === '24-25-1st').length,
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#070D19] text-[#0F172A] dark:text-slate-50 flex flex-col transition-colors">
      {/* =====================================================================
          TOP BAR — Strict 3-Zone Contract (Single Row, Clean Nav, 1 Primary CTA)
      ===================================================================== */}
      <header className="no-print sticky top-0 z-30 bg-white/95 dark:bg-[#0B1324]/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={handleBackToLectures}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            أطلس التصوير المقطعي
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={handleBackToLectures}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedLectureId === null
                  ? 'border-[#0284C7] dark:border-sky-400 text-slate-950 dark:text-white font-semibold'
                  : 'border-transparent hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              المحاضرات
            </button>
            {selectedLectureId !== null && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveSection('studio')}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeSection === 'studio'
                      ? 'border-[#0284C7] dark:border-sky-400 text-slate-950 dark:text-white font-semibold'
                      : 'border-transparent hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  شرائح العرض
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('all-pages')}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeSection === 'all-pages'
                      ? 'border-[#0284C7] dark:border-sky-400 text-slate-950 dark:text-white font-semibold'
                      : 'border-transparent hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  كافة الصفحات
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('mapping')}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeSection === 'mapping'
                      ? 'border-[#0284C7] dark:border-sky-400 text-slate-950 dark:text-white font-semibold'
                      : 'border-transparent hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  المحاضرة والمحاكاة
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('sources')}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeSection === 'sources'
                      ? 'border-[#0284C7] dark:border-sky-400 text-slate-950 dark:text-white font-semibold'
                      : 'border-transparent hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  ملخص المصادر
                </button>
              </>
            )}
          </nav>

          {/* Zone 3: 1 Primary CTA Button */}
          <div className="shrink-0">
            {selectedLectureId === null ? (
              <button
                type="button"
                onClick={() => handleOpenLecture('lec-7')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs sm:text-sm font-semibold hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>المحاضرة السابعة</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={isExportingPdf || filteredQuestions.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs sm:text-sm font-semibold hover:bg-[#0369A1] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation Strip */}
      <div className="no-print md:hidden bg-white dark:bg-[#0B1324] border-b border-slate-200 dark:border-slate-800 px-4 py-2 overflow-x-auto">
        <div className="flex items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-300">
          <button
            type="button"
            onClick={handleBackToLectures}
            className={`pb-1 border-b-2 whitespace-nowrap shrink-0 ${
              selectedLectureId === null
                ? 'border-[#0284C7] dark:border-sky-400 text-slate-950 dark:text-white font-semibold'
                : 'border-transparent'
            }`}
          >
            المحاضرات
          </button>
          {selectedLectureId !== null &&
            (
              [
                ['studio', 'شرائح العرض'],
                ['all-pages', 'كافة الصفحات'],
                ['mapping', 'المحاضرة والمحاكاة'],
                ['sources', 'المصادر'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveSection(id)}
                className={`pb-1 border-b-2 whitespace-nowrap shrink-0 ${
                  activeSection === id
                    ? 'border-[#0284C7] dark:border-sky-400 text-slate-950 dark:text-white font-semibold'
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
      <main className="no-print flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Academic Hero & Data-Show Launch Strip */}
        <section className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 px-5 py-5 sm:px-7 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            {selectedLectureId !== null && (
              <div>
                <button
                  type="button"
                  onClick={handleBackToLectures}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-sky-400 hover:underline cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>العودة إلى قائمة المحاضرات</span>
                </button>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{LECTURE_METADATA.universityAr}</span>
              <span aria-hidden="true">·</span>
              <span>{LECTURE_METADATA.collegeAr}</span>
              <span aria-hidden="true">·</span>
              <span>{LECTURE_METADATA.lecturerAr}</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-slate-950 dark:text-white leading-snug text-balance">
              {selectedLectureId === null ? HUB_HEADING_AR : activeLecture.headingAr}
            </h1>
            {selectedLectureId === null ? (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                منصة موحّدة لتجميع الأسئلة الوزارية لمادة تقنيات أجهزة التصوير المقطعي المحوسب مع
                الإجابات الصحيحة والنصوص المرجعية. اختر المحاضرة من القائمة أدناه لاستعراض الأسئلة.
              </p>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                منصة عرض وتدريس متكاملة للقاعة والداتا شو تضم{' '}
                <span className="font-mono-num font-bold text-[#0284C7] dark:text-sky-400">
                  {activeQuestions.length}
                </span>{' '}
                سؤالاً مستخرجاً من الامتحانات الثلاثة لـ{activeLecture.titleAr} (منها{' '}
                <span className="font-mono-num font-bold text-emerald-700 dark:text-emerald-400">
                  {directTotal}
                </span>{' '}
                مطابقة نصية مباشرة)، مع الكشف التدريجي، مؤقت القاعة، المحاكاة التفاعلية، وتصدير PDF
                بالعرض.
              </p>
            )}
          </div>

          {/* Data-Show & Workspace Controls */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {selectedLectureId !== null && (
              <button
                type="button"
                onClick={() => {
                  if (filteredQuestions.length > 0) setPresenterOpen(true);
                }}
                disabled={filteredQuestions.length === 0}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 dark:bg-sky-400 text-white dark:text-slate-950 text-xs sm:text-sm font-bold hover:bg-slate-800 dark:hover:bg-sky-300 disabled:opacity-40 transition-colors whitespace-nowrap cursor-pointer"
                title="بدء عرض ملء الشاشة للداتا شو (اختصار F)"
              >
                <Presentation className="w-4 h-4" />
                <span>عرض على الداتا شو</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer"
              title="تبديل وضع القاعة المظلمة / المضيئة (اختصار D)"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>الوضع النهاري</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-600" />
                  <span>وضع الأشعة الداكن</span>
                </>
              )}
            </button>

            {selectedLectureId !== null && (
              <>
                <button
                  type="button"
                  onClick={cycleTextScale}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer"
                  title="تغيير حجم خط العرض للداتا شو"
                >
                  <Type className="w-4 h-4 text-[#0284C7] dark:text-sky-400" />
                  <span>
                    {textScale === 'normal'
                      ? 'حجم عادي'
                      : textScale === 'large'
                        ? 'خط كبير'
                        : 'خط عملاق'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintLandscape}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  <span>طباعة PDF</span>
                </button>
              </>
            )}
          </div>
        </section>

        {/* ===================================================================
            LECTURES HUB VIEW (Default view before selecting a lecture)
        =================================================================== */}
        {selectedLectureId === null && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                المحاضرات المتاحة
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                اختر المحاضرة لعرض الأسئلة الوزارية الخاصة بها
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {LECTURES_CATALOG.map((lecture) => {
                const isLocked = Boolean(
                  LECTURE_PASSCODES[lecture.id] && !unlockedLectures[lecture.id]
                );

                return (
                  <button
                    key={lecture.id}
                    type="button"
                    onClick={() => handleOpenLecture(lecture.id)}
                    className="group text-right bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-[#0284C7] dark:hover:border-sky-400 p-6 flex flex-col justify-between gap-6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono-num" dir="ltr">
                          {lecture.codeEn}
                        </span>
                        <div className="flex items-center gap-2">
                          {isLocked && (
                            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold">
                              <Lock className="w-3.5 h-3.5" />
                              <span>مقفلة</span>
                            </span>
                          )}
                          <span className="font-mono-num font-semibold text-[#0284C7] dark:text-sky-400">
                            {lecture.questionCount} سؤالاً
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                            isLocked
                              ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800'
                              : 'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800'
                          }`}
                        >
                          {isLocked ? (
                            <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                          ) : (
                            <BookOpen className="w-5 h-5 text-[#0284C7] dark:text-sky-400" />
                          )}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-sky-400 transition-colors">
                          {lecture.titleAr}
                        </h3>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lecture.descriptionAr}
                      </p>
                    </div>

                    <div
                      className={`pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs sm:text-sm font-semibold ${
                        isLocked
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-[#0284C7] dark:text-sky-400'
                      }`}
                    >
                      <span>
                        {isLocked
                          ? 'أدخل الرمز السري للفتح'
                          : `عرض الـ ${lecture.questionCount} سؤالاً`}
                      </span>
                      <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Export Feedback Notification */}
        {selectedLectureId !== null && exportStatusMsg && (
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
            <div className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>{exportStatusMsg}</span>
            </div>
            <button
              type="button"
              onClick={() => setExportStatusMsg(null)}
              className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:underline whitespace-nowrap cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        )}

        {/* Workspace Controls Bar: Search + Filters + Study Mode */}
        {selectedLectureId !== null && (activeSection === 'studio' || activeSection === 'all-pages') && (
          <section className="space-y-3">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
              {/* Filter Segmented Bar */}
              <div className="flex items-center gap-1 p-1 bg-slate-200/75 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
                {(
                  [
                    { id: 'all', label: `الكل (${activeQuestions.length})` },
                    { id: 'direct', label: `مطابقة مباشرة (${directTotal})` },
                    { id: '23-24-1st', label: `23–24 الأول (${countByExam['23-24-1st']})` },
                    { id: '23-24-2nd', label: `23–24 الثاني (${countByExam['23-24-2nd']})` },
                    { id: '24-25-1st', label: `24–25 الأول (${countByExam['24-25-1st']})` },
                    { id: 'bookmarked', label: `المفضلة (${bookmarkedInLectureCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFilterMode(tab.id);
                      setCurrentIndex(0);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filterMode === tab.id
                        ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Instant Search Input + Mode Switch */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentIndex(0);
                    }}
                    placeholder="ابحث في الأسئلة أو نص المحاضرة..."
                    className="w-full pr-9 pl-8 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F172A] text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                      aria-label="مسح البحث"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-200/75 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shrink-0">
                  <button
                    type="button"
                    onClick={() => setStudyMode('solution')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      studyMode === 'solution'
                        ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400" />
                    <span>الحلول الكاملة</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStudyMode('practice')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      studyMode === 'practice'
                        ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>اختبار تفاعلي</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Live Practice Progress Strip */}
            {studyMode === 'practice' && filteredQuestions.length > 0 && (
              <div className="bg-white dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
                  <span>
                    التقدم:{' '}
                    <strong className="font-mono-num text-slate-950 dark:text-white">
                      {practiceStats.answered} / {practiceStats.total}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    الإجابات الصحيحة:{' '}
                    <strong className="font-mono-num text-emerald-700 dark:text-emerald-400">
                      {practiceStats.correct}
                    </strong>
                  </span>
                  {practiceStats.answered > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        الدقة:{' '}
                        <strong className="font-mono-num text-[#0284C7] dark:text-sky-400">
                          {practiceStats.accuracy}%
                        </strong>
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-32 sm:w-44 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                      style={{
                        width: `${
                          practiceStats.total > 0
                            ? Math.round((practiceStats.answered / practiceStats.total) * 100)
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                  {practiceStats.answered > 0 && (
                    <button
                      type="button"
                      onClick={handleResetPractice}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>إعادة المحاولة</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Empty State for Search / Bookmarks */}
        {selectedLectureId !== null &&
          (activeSection === 'studio' || activeSection === 'all-pages') &&
          filteredQuestions.length === 0 && (
            <section className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
              <div className="text-base font-bold text-slate-900 dark:text-white">
                {filterMode === 'bookmarked'
                  ? 'لا توجد أسئلة محفوظة في المفضلة بعد'
                  : 'لم يتم العثور على أسئلة مطابقة لبحثك'}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {filterMode === 'bookmarked'
                  ? 'اضغط على أيقونة الحفظ (Bookmark) في أعلى أي شريحة لحفظ الأسئلة المهمة ومراجعتها أو تصديرها في PDF مخصص.'
                  : activeLecture.searchPlaceholderHintAr}
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilterMode('all');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold hover:bg-[#0369A1] cursor-pointer"
              >
                <span>عرض جميع الأسئلة ({activeQuestions.length})</span>
              </button>
            </section>
          )}

        {/* ===================================================================
            VIEW 1: LANDSCAPE PDF SLIDE STUDIO (Interactive Single-Page Preview)
        =================================================================== */}
        {selectedLectureId !== null && activeSection === 'studio' && activeQuestion && (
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
                textScale={textScale}
                isBookmarked={bookmarks.includes(activeQuestion.id)}
                onToggleBookmark={() => toggleBookmark(activeQuestion.id)}
                lectureShortCode={activeLecture.shortCodeEn}
                lectureSourceFile={activeLecture.sourceFileName}
                lectureTitleAr={activeLecture.titleAr}
              />

              {/* Slide Navigation Footer */}
              <div className="bg-white dark:bg-[#0F172A] rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>السؤال السابق</span>
                </button>

                <div className="text-xs text-slate-500 dark:text-slate-400 text-center">
                  <span className="font-mono-num font-bold text-slate-900 dark:text-white">
                    {currentIndex + 1} / {filteredQuestions.length}
                  </span>
                  <span className="hidden sm:inline"> · اضغط F لوضع الداتا شو أو الأسهم للتنقل</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => Math.min(prev + 1, filteredQuestions.length - 1))
                  }
                  disabled={currentIndex === filteredQuestions.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 text-xs sm:text-sm font-bold hover:bg-slate-800 dark:hover:bg-sky-400 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>السؤال التالي</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Sidebar: Compact Question Index (3 cols) */}
            <aside className="xl:col-span-3 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col xl:max-h-[700px]">
              <div className="px-4 py-3.5 bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  فهرس الشرائح ({filteredQuestions.length})
                </span>
                <span className="text-xs font-mono-num text-slate-500 dark:text-slate-400">
                  A4 Landscape
                </span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80 overflow-y-auto">
                {filteredQuestions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const picked = answers[q.id];
                  const isRight = picked === q.correctLetter;
                  const isStarred = bookmarks.includes(q.id);

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-full text-right px-4 py-3 transition-colors cursor-pointer flex items-start justify-between gap-2.5 ${
                        isCurrent
                          ? 'bg-sky-50/90 dark:bg-sky-950/50'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                          <span
                            className={`font-mono-num font-bold ${
                              isCurrent ? 'text-[#0284C7] dark:text-sky-400' : 'text-slate-700 dark:text-slate-300'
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
                            isCurrent
                              ? 'font-bold text-slate-950 dark:text-white'
                              : 'font-medium text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {q.topicAr}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                        {isStarred && <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />}
                        {picked && (
                          <span
                            className={`text-xs font-mono-num font-bold ${
                              isRight
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                            }`}
                          >
                            {isRight ? '✓' : '✕'}
                          </span>
                        )}
                      </div>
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
        {selectedLectureId !== null && activeSection === 'all-pages' && filteredQuestions.length > 0 && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  معاينة جميع صفحات ملف الـ PDF بالعرض ({filteredQuestions.length + 1} صفحة)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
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
            <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:aspect-[297/210]">
              <div className="lg:col-span-5 bg-[#0F172A] dark:bg-[#060B16] text-white p-8 flex flex-col items-center justify-center text-center gap-5">
                <CtSchematicMotif className="w-40 h-40" variant="dark" />
                <div className="space-y-1.5" dir="ltr">
                  <div className="text-xs font-mono-num text-sky-400 tracking-wider">
                    {activeLecture.pdfCoverCodeEn}
                  </div>
                  <div className="text-lg font-latin font-bold">{LECTURE_METADATA.universityEn}</div>
                  <div className="text-xs font-latin text-slate-400">
                    {LECTURE_METADATA.collegeEn}
                  </div>
                  <div className="pt-3 mt-2 border-t border-slate-700/70 space-y-0.5 text-xs font-latin font-semibold text-slate-100">
                    {FOOTER_CREDITS.map((name) => (
                      <div key={name}>{name}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#0284C7] dark:text-sky-400">
                    {LECTURE_METADATA.universityAr} · {LECTURE_METADATA.collegeAr}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white leading-tight">
                    {activeLecture.headingAr}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    مجموعة منقّحة وموثّقة من ملفات الامتحانات الثلاثة ({filterLabelAr})، مصممة بصفحات
                    أفقية (A4 Landscape) لتسهيل العرض على الداتا شو والمراجعة السريعة وربط كل سؤال بالنص
                    الحرفي من المحاضرة.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-y border-slate-200 dark:border-slate-800 py-5">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">عدد الأسئلة</div>
                    <div className="text-2xl font-mono-num font-bold text-[#0284C7] dark:text-sky-400 mt-1">
                      {filteredQuestions.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">صفحات الملف</div>
                    <div className="text-2xl font-mono-num font-bold text-slate-900 dark:text-white mt-1">
                      {filteredQuestions.length + 1}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">اتجاه الصفحات</div>
                    <div className="text-base font-bold text-emerald-700 dark:text-emerald-400 mt-2">
                      بالعرض (Landscape)
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    تم تصميم هذا الموقع من قبل{' '}
                    <a
                      href={DESIGNER_INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0284C7] dark:text-sky-400 hover:underline"
                      dir="ltr"
                    >
                      {DESIGNER_INSTAGRAM_HANDLE}
                    </a>
                  </span>
                  <span className="font-mono-num" dir="ltr">
                    01 / {filteredQuestions.length + 1} · A4 Landscape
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
                  textScale={textScale}
                  isBookmarked={bookmarks.includes(q.id)}
                  onToggleBookmark={() => toggleBookmark(q.id)}
                  lectureShortCode={activeLecture.shortCodeEn}
                  lectureSourceFile={activeLecture.sourceFileName}
                  lectureTitleAr={activeLecture.titleAr}
                />
              ))}
            </div>
          </section>
        )}

        {/* ===================================================================
            VIEW 3: LECTURE MAPPING + INTERACTIVE CT VISUAL SIMULATOR
        =================================================================== */}
        {selectedLectureId !== null && activeSection === 'mapping' && (
          <LectureMappingView
            lecture={activeLecture}
            onJumpToQuestion={handleJumpToQuestion}
          />
        )}

        {/* ===================================================================
            VIEW 4: AUDIT SUMMARY OF THE 4 ATTACHED FILES
        =================================================================== */}
        {selectedLectureId !== null && activeSection === 'sources' && (
          <section className="space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                تقرير فحص الملفات ومطابقة الأسئلة — {activeLecture.titleAr}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                ملخص دقيق لنتائج فرز أسئلة الامتحانات الثلاثة مقابل محتوى ملف {activeLecture.titleAr} ({activeLecture.sourceFileName}).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {LECTURE_METADATA.examFiles.map((file) => {
                const matched = activeQuestions.filter((q) => q.examSource === file.id);
                const direct = matched.filter((q) => q.matchType === 'direct').length;
                const related = matched.filter((q) => q.matchType === 'related').length;

                return (
                  <div
                    key={file.id}
                    className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-1.5">
                      <div className="text-xs font-mono-num text-[#0284C7] dark:text-sky-400" dir="ltr">
                        {file.fileName}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {file.labelAr}
                      </h3>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        إجمالي أسئلة الملف:{' '}
                        <span className="font-mono-num">{file.totalInFile}</span> سؤالاً
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">المستخرجة</div>
                        <div className="text-xl font-mono-num font-bold text-slate-950 dark:text-white">
                          {matched.length}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">مباشرة</div>
                        <div className="text-xl font-mono-num font-bold text-emerald-700 dark:text-emerald-400">
                          {direct}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">مرتبطة</div>
                        <div className="text-xl font-mono-num font-bold text-[#0284C7] dark:text-sky-400">
                          {related}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setFilterMode(file.id);
                        setSearchQuery('');
                        setCurrentIndex(0);
                        setActiveSection('studio');
                      }}
                      className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      استعراض أسئلة هذا الملف ({matched.length})
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Detailed Audit Table */}
            <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="px-5 py-4 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Layers className="w-4 h-4 text-[#0284C7] dark:text-sky-400" />
                  <span>الجدول الكامل للأسئلة المستخرجة ({activeQuestions.length} سؤالاً)</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs sm:text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-xs">
                    <tr>
                      <th className="py-3 px-4 font-semibold">#</th>
                      <th className="py-3 px-4 font-semibold">ملف الامتحان</th>
                      <th className="py-3 px-4 font-semibold">الرقم</th>
                      <th className="py-3 px-4 font-semibold">السؤال</th>
                      <th className="py-3 px-4 font-semibold">الإجابة</th>
                      <th className="py-3 px-4 font-semibold">موقع النص في المحاضرة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeQuestions.map((q, idx) => (
                      <tr
                        key={q.id}
                        onClick={() => handleJumpToQuestion(q.id)}
                        className="hover:bg-sky-50/60 dark:hover:bg-sky-950/30 transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-4 font-mono-num text-slate-500 dark:text-slate-400">
                          {String(idx + 1).padStart(2, '0')}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap text-slate-700 dark:text-slate-300">
                          {q.examLabelAr}
                        </td>
                        <td
                          className="py-3 px-4 font-mono-num font-semibold text-[#0284C7] dark:text-sky-400"
                          dir="ltr"
                        >
                          {q.originalQNum}
                        </td>
                        <td
                          className="py-3 px-4 font-latin text-slate-900 dark:text-slate-100 max-w-md"
                          dir="ltr"
                        >
                          {q.question}
                        </td>
                        <td className="py-3 px-4 font-mono-num font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                          {q.correctLetter}
                        </td>
                        <td
                          className="py-3 px-4 font-mono-num text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap"
                          dir="ltr"
                        >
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

      {/* Academic Footer & Credits */}
      <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1324] mt-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
            <div className="text-center sm:text-right space-y-1.5">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {LECTURE_METADATA.universityAr}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {LECTURE_METADATA.collegeAr}
              </div>
            </div>

            <div
              dir="ltr"
              className="text-center sm:text-left font-latin text-sm font-semibold text-slate-800 dark:text-slate-100 space-y-1 leading-relaxed"
            >
              {FOOTER_CREDITS.map((name) => (
                <div key={name}>{name}</div>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <span>تم تصميم هذا الموقع من قبل</span>
            <a
              href={DESIGNER_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] dark:text-sky-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span dir="ltr">{DESIGNER_INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          LECTURE PASSCODE UNLOCK MODAL
      ===================================================================== */}
      {pendingLockLectureId !== null && (
        <div
          className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => {
            setPendingLockLectureId(null);
            setPasscodeInput('');
            setPasscodeError(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="passcode-modal-title"
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h2
                    id="passcode-modal-title"
                    className="text-base sm:text-lg font-bold text-slate-950 dark:text-white"
                  >
                    {LECTURE_DATASETS[pendingLockLectureId].titleAr}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    هذه المحاضرة محمية برمز سري
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPendingLockLectureId(null);
                  setPasscodeInput('');
                  setPasscodeError(null);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitPasscode} className="p-6 space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="lecture-passcode-input"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  أدخل الرمز السري لفتح المحاضرة
                </label>
                <div className="relative">
                  <input
                    id="lecture-passcode-input"
                    type={showPasscode ? 'text' : 'password'}
                    inputMode="numeric"
                    autoFocus
                    autoComplete="off"
                    dir="ltr"
                    value={passcodeInput}
                    onChange={(e) => {
                      setPasscodeInput(e.target.value);
                      if (passcodeError) setPasscodeError(null);
                    }}
                    placeholder="••••"
                    className="w-full px-4 py-3 pl-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-center font-mono-num text-xl tracking-[0.35em] text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((prev) => !prev)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                    aria-label={showPasscode ? 'إخفاء الرمز السري' : 'إظهار الرمز السري'}
                  >
                    {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {passcodeError && (
                  <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 pt-1">
                    {passcodeError}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  فتح المحاضرة
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPendingLockLectureId(null);
                    setPasscodeInput('');
                    setPasscodeError(null);
                  }}
                  className="py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          FULLSCREEN DATA-SHOW PRESENTER OVERLAY
      ===================================================================== */}
      {selectedLectureId !== null && presenterOpen && filteredQuestions.length > 0 && (
        <DataShowPresenter
          questions={filteredQuestions}
          currentIndex={currentIndex}
          onChangeIndex={setCurrentIndex}
          onClose={() => setPresenterOpen(false)}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          textScale={textScale}
          onChangeTextScale={setTextScale}
          bookmarks={bookmarks}
          onToggleBookmark={toggleBookmark}
          lectureShortCode={activeLecture.shortCodeEn}
          lectureSourceFile={activeLecture.sourceFileName}
          lectureTitleAr={activeLecture.titleAr}
        />
      )}

      {/* =====================================================================
          HIDDEN PRINT-ONLY A4 LANDSCAPE DECK (for native vector window.print())
      ===================================================================== */}
      <div className="print-only-deck">
        {/* Printable Landscape Cover Slide */}
        <div className="print-landscape-page bg-white text-slate-900 grid grid-cols-12 overflow-hidden">
          <div className="col-span-5 bg-[#0F172A] text-white p-10 flex flex-col items-center justify-center text-center gap-5">
            <CtSchematicMotif className="w-44 h-44" variant="dark" />
            <div className="space-y-2" dir="ltr">
              <div className="text-xs font-mono-num text-sky-400 tracking-wider">
                {activeLecture.pdfCoverCodeEn}
              </div>
              <div className="text-xl font-latin font-bold">{LECTURE_METADATA.universityEn}</div>
              <div className="text-xs font-latin text-slate-400">{LECTURE_METADATA.collegeEn}</div>
              <div className="pt-3 mt-2 border-t border-slate-700/70 space-y-1 text-sm font-latin font-semibold text-slate-100">
                {FOOTER_CREDITS.map((name) => (
                  <div key={name}>{name}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-7 p-12 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-sm font-semibold text-[#0284C7]">
                {LECTURE_METADATA.universityAr} · {LECTURE_METADATA.collegeAr}
              </div>
              <h1 className="text-3xl font-bold text-slate-950 leading-tight">
                {activeLecture.headingAr}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                تجميع منسّق لأسئلة الامتحانات الثلاثة ({filterLabelAr}) مع الاختيارات، توضيح الإجابة
                الصحيحة ضمن الاختيارات، والنص الحرفي الكامل من داخل {activeLecture.titleAr}.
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

            <div className="text-xs text-slate-500 flex items-center justify-between gap-4">
              <span>
                تم تصميم هذا الموقع من قبل{' '}
                <a
                  href={DESIGNER_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0284C7]"
                  dir="ltr"
                >
                  {DESIGNER_INSTAGRAM_HANDLE}
                </a>
              </span>
              <span className="font-mono-num" dir="ltr">
                01 / {filteredQuestions.length + 1} · 297 × 210 mm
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
            lectureShortCode={activeLecture.shortCodeEn}
            lectureSourceFile={activeLecture.sourceFileName}
            lectureTitleAr={activeLecture.titleAr}
          />
        ))}
      </div>
    </div>
  );
}
