import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Eye,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Sun,
  Moon,
  Crosshair,
  Grid2x2,
  Maximize2,
  Minimize2,
  Type,
  Bookmark,
} from 'lucide-react';
import { ChoiceLetter, ExtractedQuestion } from '../data/ctLectureData';
import { LandscapeSlideCard, TextScale } from './LandscapeSlideCard';

interface DataShowPresenterProps {
  questions: ExtractedQuestion[];
  currentIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  textScale: TextScale;
  onChangeTextScale: (scale: TextScale) => void;
  bookmarks: number[];
  onToggleBookmark: (id: number) => void;
  lectureShortCode?: string;
  lectureSourceFile?: string;
  lectureTitleAr?: string;
}

export function DataShowPresenter({
  questions,
  currentIndex,
  onChangeIndex,
  onClose,
  isDark,
  onToggleTheme,
  textScale,
  onChangeTextScale,
  bookmarks,
  onToggleBookmark,
  lectureShortCode,
  lectureSourceFile,
  lectureTitleAr,
}: DataShowPresenterProps) {
  // Progressive reveal: 0 = Question & Choices only, 1 = Reveal Correct Answer, 2 = Reveal Lecture Proof too
  const [revealStage, setRevealStage] = useState<0 | 1 | 2>(0);
  const [selectedChoice, setSelectedChoice] = useState<ChoiceLetter | undefined>(undefined);
  const [laserEnabled, setLaserEnabled] = useState(false);
  const [laserPos, setLaserPos] = useState<{ x: number; y: number } | null>(null);
  const [showJumpGrid, setShowJumpGrid] = useState(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);

  // Classroom discussion countdown timer (30s default)
  const [timerDuration, setTimerDuration] = useState<number>(30);
  const [secondsLeft, setSecondsLeft] = useState<number>(30);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const activeQuestion = questions[currentIndex] ?? questions[0];

  // Reset reveal state & timer when changing slide
  useEffect(() => {
    setRevealStage(0);
    setSelectedChoice(undefined);
    setTimerRunning(false);
    setSecondsLeft(timerDuration);
  }, [currentIndex, timerDuration]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Track native fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsNativeFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleNativeFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageRef.current?.requestFullscreen) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Gracefully ignore in sandboxed iframes where Fullscreen API is restricted
    }
  };

  // Presenter Keyboard Shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showJumpGrid) {
          setShowJumpGrid(false);
        } else {
          if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          }
          onClose();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex(Math.min(currentIndex + 1, questions.length - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex(Math.max(currentIndex - 1, 0));
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setRevealStage((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : 0));
      } else if (e.key.toLowerCase() === 'l') {
        setLaserEnabled((prev) => !prev);
      } else if (e.key.toLowerCase() === 'd') {
        onToggleTheme();
      } else if (e.key.toLowerCase() === 'g') {
        setShowJumpGrid((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, questions.length, onChangeIndex, onClose, onToggleTheme, showJumpGrid]);

  const cycleTextScale = () => {
    const order: TextScale[] = ['normal', 'large', 'xl'];
    const next = order[(order.indexOf(textScale) + 1) % order.length];
    onChangeTextScale(next);
  };

  const revealLabel =
    revealStage === 0
      ? 'كشف الإجابة الصحيحة (Space)'
      : revealStage === 1
        ? 'كشف نص المحاضرة (Space)'
        : 'إخفاء الحل للشرح مجدداً';

  const timerPct = timerDuration > 0 ? Math.round((secondsLeft / timerDuration) * 100) : 0;

  if (!activeQuestion) return null;

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => {
        if (laserEnabled) {
          setLaserPos({ x: e.clientX, y: e.clientY });
        }
      }}
      onMouseLeave={() => setLaserPos(null)}
      className={`fixed inset-0 z-50 flex flex-col bg-[#F1F5F9] dark:bg-[#050A14] text-slate-900 dark:text-slate-50 select-none ${
        laserEnabled ? 'cursor-none' : ''
      }`}
    >
      {/* Top Minimal Presenter Status Bar */}
      <div className="px-4 sm:px-6 h-14 bg-white dark:bg-[#0B1324] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">
            وضع العرض على الداتا شو
          </span>
          <span className="hidden sm:inline text-slate-400" aria-hidden="true">·</span>
          <span className="hidden sm:inline text-xs text-slate-600 dark:text-slate-300 truncate">
            {activeQuestion.topicAr}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Classroom Countdown Timer Controls */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700">
            <Timer
              className={`w-4 h-4 ${
                secondsLeft <= 5 && secondsLeft > 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-[#0284C7] dark:text-sky-400'
              }`}
            />
            <span
              className={`font-mono-num text-sm font-bold w-10 text-center ${
                secondsLeft === 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-900 dark:text-white'
              }`}
              dir="ltr"
            >
              00:{String(secondsLeft).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) setSecondsLeft(timerDuration);
                setTimerRunning((r) => !r);
              }}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
              title={timerRunning ? 'إيقاف المؤقت' : 'بدء مؤقت الطلبة'}
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                const nextDur = timerDuration === 30 ? 60 : 30;
                setTimerDuration(nextDur);
                setSecondsLeft(nextDur);
              }}
              className="text-[11px] font-mono-num font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white px-1 cursor-pointer"
              title="تبديل مدة المؤقت 30/60 ثانية"
            >
              {timerDuration}s
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(timerDuration);
              }}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
              title="إعادة المؤقت"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Laser Pointer Toggle */}
          <button
            type="button"
            onClick={() => setLaserEnabled((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              laserEnabled
                ? 'bg-rose-600 border-rose-600 text-white'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
            title="مؤشر الليزر (اختصار L)"
          >
            <Crosshair className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">مؤشر الليزر</span>
          </button>

          {/* Font Scale Booster */}
          <button
            type="button"
            onClick={cycleTextScale}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
            title="تكبير الخط للداتا شو"
          >
            <Type className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400" />
            <span>{textScale === 'normal' ? 'خط عادي' : textScale === 'large' ? 'خط كبير' : 'خط عملاق'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
            title="تبديل الإضاءة (اختصار D)"
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
            <span className="hidden lg:inline">{isDark ? 'نهاري' : 'داكن'}</span>
          </button>

          {/* Native Fullscreen */}
          <button
            type="button"
            onClick={toggleNativeFullscreen}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
            title="ملء الشاشة"
          >
            {isNativeFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Exit Presenter */}
          <button
            type="button"
            onClick={() => {
              if (document.fullscreenElement && document.exitFullscreen) {
                document.exitFullscreen().catch(() => {});
              }
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-700 text-white text-xs font-semibold hover:bg-slate-800 dark:hover:bg-slate-600 whitespace-nowrap cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>خروج</span>
          </button>
        </div>
      </div>

      {/* Subtle Countdown Progress Hairline */}
      {(timerRunning || secondsLeft < timerDuration) && (
        <div className="h-1 w-full bg-slate-200 dark:bg-slate-800 shrink-0">
          <div
            className={`h-full transition-all duration-500 ${
              secondsLeft <= 5 ? 'bg-rose-500' : 'bg-[#0284C7]'
            }`}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      )}

      {/* Main Projector Canvas Stage */}
      <div className="flex-1 min-h-0 p-3 sm:p-5 lg:p-6 flex items-center justify-center overflow-y-auto">
        <div className="w-full max-w-[1440px]">
          <LandscapeSlideCard
            question={activeQuestion}
            slideIndex={currentIndex}
            totalSlides={questions.length}
            studyMode={revealStage === 0 && !selectedChoice ? 'practice' : 'solution'}
            revealStage={revealStage}
            selectedChoice={selectedChoice}
            onSelectChoice={(letter) => {
              setSelectedChoice(letter);
              setRevealStage(2);
            }}
            onRevealAnswer={() => setRevealStage((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : 2))}
            textScale={textScale}
            isBookmarked={bookmarks.includes(activeQuestion.id)}
            onToggleBookmark={() => onToggleBookmark(activeQuestion.id)}
            projectorMode
            lectureShortCode={lectureShortCode}
            lectureSourceFile={lectureSourceFile}
            lectureTitleAr={lectureTitleAr}
          />
        </div>
      </div>

      {/* Bottom Presenter Control Dock */}
      <div className="px-4 sm:px-6 py-3 bg-white dark:bg-[#0B1324] border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Previous Button */}
        <button
          type="button"
          onClick={() => onChangeIndex(Math.max(currentIndex - 1, 0))}
          disabled={currentIndex === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer whitespace-nowrap"
        >
          <ChevronRight className="w-4 h-4" />
          <span>السؤال السابق</span>
        </button>

        {/* Center: Progressive Step Reveal + Jump Grid */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowJumpGrid((v) => !v)}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-mono-num font-bold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap"
            title="فهرس الشرائح السريع (G)"
          >
            <Grid2x2 className="w-4 h-4 text-[#0284C7] dark:text-sky-400" />
            <span>
              {String(currentIndex + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setRevealStage((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : 0))}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              revealStage === 2
                ? 'bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-700'
                : 'bg-[#0284C7] text-white hover:bg-[#0369A1]'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>{revealLabel}</span>
          </button>
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={() => onChangeIndex(Math.min(currentIndex + 1, questions.length - 1))}
          disabled={currentIndex === questions.length - 1}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 text-xs sm:text-sm font-bold hover:bg-slate-800 dark:hover:bg-sky-400 disabled:opacity-40 cursor-pointer whitespace-nowrap"
        >
          <span>السؤال التالي</span>
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Slide Jump Overlay Grid */}
      {showJumpGrid && (
        <div className="fixed inset-0 z-60 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 rounded-2xl max-w-4xl w-full max-h-[82vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                الانتقال السريع بين الشرائح ({questions.length})
              </h3>
              <button
                type="button"
                onClick={() => setShowJumpGrid(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 overflow-y-auto">
              {questions.map((q, idx) => {
                const isActive = idx === currentIndex;
                const isStarred = bookmarks.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      onChangeIndex(idx);
                      setShowJumpGrid(false);
                    }}
                    className={`text-right p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-sky-50 dark:bg-sky-950/50 border-[#0284C7]'
                        : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-sky-400'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-mono-num font-bold text-[#0284C7] dark:text-sky-400">
                        {String(idx + 1).padStart(2, '0')} · {q.originalQNum}
                      </span>
                      {isStarred && <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />}
                    </div>
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                      {q.topicAr}
                    </div>
                    <div className="text-[11px] font-latin text-slate-500 dark:text-slate-400 line-clamp-1 mt-1" dir="ltr">
                      {q.question}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Virtual Classroom Laser Pointer Dot */}
      {laserEnabled && laserPos && (
        <div
          className="pointer-events-none fixed z-[70] -translate-x-1/2 -translate-y-1/2"
          style={{ left: laserPos.x, top: laserPos.y }}
        >
          <div className="w-5 h-5 rounded-full bg-rose-500/85 ring-4 ring-rose-500/30 shadow-[0_0_24px_rgba(244,63,94,0.95)]" />
        </div>
      )}
    </div>
  );
}
