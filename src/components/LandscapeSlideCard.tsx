import { useState } from 'react';
import { Check, X, BookOpen, CheckCircle2, Eye, Bookmark, Copy } from 'lucide-react';
import {
  ChoiceLetter,
  DESIGNER_INSTAGRAM_HANDLE,
  DESIGNER_INSTAGRAM_URL,
  ExtractedQuestion,
  FOOTER_CREDITS,
} from '../data/ctLectureData';
import { CtSchematicMotif } from './CtSchematicMotif';

export type TextScale = 'normal' | 'large' | 'xl';

interface LandscapeSlideCardProps {
  question: ExtractedQuestion;
  slideIndex: number;
  totalSlides: number;
  studyMode: 'solution' | 'practice';
  revealStage?: 0 | 1 | 2;
  selectedChoice?: ChoiceLetter;
  onSelectChoice?: (letter: ChoiceLetter) => void;
  onRevealAnswer?: () => void;
  textScale?: TextScale;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
  projectorMode?: boolean;
  printMode?: boolean;
  lectureShortCode?: string;
  lectureSourceFile?: string;
  lectureTitleAr?: string;
}

export function renderHighlightedText(text: string, highlightPhrase: string) {
  if (!highlightPhrase.trim()) return text;
  const idx = text.toLowerCase().indexOf(highlightPhrase.toLowerCase());
  if (idx === -1) return text;

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlightPhrase.length);
  const after = text.slice(idx + highlightPhrase.length);

  return (
    <>
      {before}
      <mark className="bg-sky-100 dark:bg-sky-500/25 text-sky-950 dark:text-sky-200 font-semibold px-1 py-0.5 rounded">
        {match}
      </mark>
      {after}
    </>
  );
}

export function LandscapeSlideCard({
  question,
  slideIndex,
  totalSlides,
  studyMode,
  revealStage,
  selectedChoice,
  onSelectChoice,
  onRevealAnswer,
  textScale = 'normal',
  isBookmarked = false,
  onToggleBookmark,
  projectorMode = false,
  printMode = false,
  lectureShortCode = 'CT-SCAN LEC. 7',
  lectureSourceFile = 'lec_7._CT-Scan.pdf',
  lectureTitleAr = 'المحاضرة السابعة',
}: LandscapeSlideCardProps) {
  const [copied, setCopied] = useState(false);

  // Determine progressive visibility for Answer Box and Lecture Proof Box
  const showAnswer =
    printMode ||
    (revealStage !== undefined ? revealStage >= 1 : studyMode === 'solution' || Boolean(selectedChoice));
  const showLectureProof =
    printMode ||
    (revealStage !== undefined ? revealStage >= 2 : studyMode === 'solution' || Boolean(selectedChoice));

  const correctChoiceObj = question.choices.find((c) => c.letter === question.correctLetter)!;
  const isUserCorrect = selectedChoice === question.correctLetter;

  // Projector-ready responsive text sizing
  const questionTextSize =
    textScale === 'xl'
      ? 'text-xl sm:text-2xl lg:text-[26px]'
      : textScale === 'large'
        ? 'text-lg sm:text-xl lg:text-[22px]'
        : 'text-base sm:text-lg lg:text-[18.5px]';

  const choiceTextSize =
    textScale === 'xl'
      ? 'text-base sm:text-lg lg:text-[18px]'
      : textScale === 'large'
        ? 'text-sm sm:text-base lg:text-[16px]'
        : 'text-xs sm:text-sm';

  const explanationTextSize =
    textScale === 'xl'
      ? 'text-base sm:text-[17px]'
      : textScale === 'large'
        ? 'text-sm sm:text-[15px]'
        : 'text-xs sm:text-[13.5px]';

  const excerptTextSize =
    textScale === 'xl'
      ? 'text-base sm:text-[17px]'
      : textScale === 'large'
        ? 'text-sm sm:text-[15.5px]'
        : 'text-xs sm:text-[13.5px]';

  const handleCopySlide = async () => {
    const lines = [
      `${question.originalQNum}. ${question.question}`,
      ...question.choices.map((c) => `${c.letter}. ${c.text}${c.letter === question.correctLetter ? '  [✓]' : ''}`),
      '',
      `Correct Answer: ${correctChoiceObj.letter}. ${correctChoiceObj.text}`,
      `التوضيح: ${question.explanationAr}`,
      `Lecture Reference (${question.lectureSlideRef}): "${question.lectureExcerpt}"`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <article
      className={`bg-[#F8FAFC] dark:bg-[#0B1324] text-[#0F172A] dark:text-slate-50 flex flex-col overflow-hidden transition-colors ${
        printMode
          ? 'print-landscape-page border-0 bg-[#F8FAFC] text-[#0F172A]'
          : projectorMode
            ? 'rounded-2xl border border-slate-300 dark:border-slate-700 shadow-xl min-h-[72vh]'
            : 'rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm lg:min-h-[590px]'
      }`}
    >
      {/* Top Landscape Slide Header */}
      <div className="bg-[#0F172A] dark:bg-[#060B16] text-white px-5 py-3.5 sm:px-6 sm:py-4 border-b-2 border-[#0284C7] flex flex-wrap items-center justify-between gap-4 shrink-0">
        {/* Arabic Topic & Source Metadata */}
        <div className="min-w-0 flex-1">
          <div
            className={`font-bold text-white leading-snug truncate ${
              textScale === 'xl' ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
            }`}
          >
            {question.topicAr}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mt-0.5">
            <span>{question.examLabelAr}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num text-sky-300 font-semibold">{question.originalQNum}</span>
            <span aria-hidden="true">·</span>
            <span>
              {question.matchType === 'direct' ? 'مطابقة نصية مباشرة' : 'موضوع مرتبط بالمحاضرة'}
            </span>
          </div>
        </div>

        {/* Controls + English Reference + Slide Counter */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0" dir="ltr">
          {!printMode && (
            <div className="flex items-center gap-1.5">
              {onToggleBookmark && (
                <button
                  type="button"
                  onClick={onToggleBookmark}
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-amber-500/20 border-amber-400/60 text-amber-300'
                      : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white hover:border-slate-500'
                  }`}
                  title={isBookmarked ? 'إزالة من المفضلة' : 'حفظ السؤال للمراجعة'}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
                </button>
              )}
              <button
                type="button"
                onClick={handleCopySlide}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-700 bg-slate-800/80 text-xs font-arabic text-slate-200 hover:text-white hover:border-slate-500 transition-colors cursor-pointer whitespace-nowrap"
                title="نسخ السؤال والإجابة والنص المرجعي"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{copied ? 'تم النسخ' : 'نسخ'}</span>
              </button>
            </div>
          )}

          <div className="hidden md:block text-right">
            <div className="text-[11px] font-mono-num font-semibold text-sky-300 tracking-wide">
              {lectureShortCode} · {question.examLabelEn.toUpperCase()}
            </div>
            <div className="text-xs font-latin text-slate-300">{question.topicEn}</div>
          </div>

          <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 font-mono-num text-xs sm:text-sm font-semibold text-sky-300 whitespace-nowrap">
            {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Landscape 2-Column Body */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 p-4 sm:p-5 lg:p-6 min-h-0">
        {/* Column 1 (7/12): Question + Choices (LTR Academic Exam Content) */}
        <div className="lg:col-span-7 flex flex-col gap-3.5 min-h-0" dir="ltr">
          {/* Question Container */}
          <div className="bg-white dark:bg-[#111C33] rounded-xl border border-slate-200 dark:border-slate-700/80 px-4 py-4 sm:px-5 sm:py-5 shrink-0">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-mono-num font-semibold text-[#0284C7] dark:text-sky-400 tracking-wide">
                QUESTION · {question.originalQNum}
              </span>
              <span className="text-xs font-arabic font-semibold text-[#0284C7] dark:text-sky-400" dir="rtl">
                السؤال
              </span>
            </div>
            <h2
              className={`font-latin font-bold text-slate-950 dark:text-white leading-snug ${questionTextSize}`}
            >
              {question.question}
            </h2>
          </div>

          {/* Choices Section Label */}
          <div className="flex items-center justify-between px-1 shrink-0">
            <span className="text-[11px] font-mono-num font-semibold text-slate-500 dark:text-slate-400">
              {showAnswer ? 'OPTIONS · CORRECT ANSWER HIGHLIGHTED' : 'SELECT AN OPTION OR REVEAL ANSWER'}
            </span>
            <span className="text-xs font-arabic font-semibold text-slate-600 dark:text-slate-300" dir="rtl">
              {showAnswer ? 'الاختيارات (الإجابة الصحيحة مميّزة)' : 'الاختيارات — اختر الإجابة الصحيحة'}
            </span>
          </div>

          {/* Choices A - E */}
          <div className="flex-1 flex flex-col justify-between gap-2.5 min-h-0">
            {question.choices.map((choice) => {
              const isCorrectChoice = choice.letter === question.correctLetter;
              const isPicked = selectedChoice === choice.letter;
              const showAsCorrect = showAnswer && isCorrectChoice;
              const showAsWrong = showAnswer && isPicked && !isCorrectChoice;

              const containerClass = showAsCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/55 border-emerald-600 dark:border-emerald-400 ring-1 ring-emerald-600/25 dark:ring-emerald-400/25'
                : showAsWrong
                  ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 dark:border-rose-400'
                  : 'bg-white dark:bg-[#111C33] border-slate-200 dark:border-slate-700/80 hover:border-sky-400 dark:hover:border-sky-500 hover:bg-sky-50/30 dark:hover:bg-slate-800/80';

              const badgeClass = showAsCorrect
                ? 'bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950'
                : showAsWrong
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200';

              const canClick = !printMode && !showAnswer && Boolean(onSelectChoice);

              return (
                <button
                  key={choice.letter}
                  type="button"
                  disabled={!canClick}
                  onClick={canClick ? () => onSelectChoice?.(choice.letter) : undefined}
                  className={`w-full text-left rounded-xl border px-3.5 py-3 flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] disabled:cursor-default ${
                    canClick ? 'cursor-pointer' : ''
                  } ${containerClass}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-lg font-mono-num text-sm sm:text-base font-bold flex items-center justify-center shrink-0 transition-colors ${badgeClass}`}
                    >
                      {choice.letter}
                    </span>
                    <span
                      className={`font-latin leading-snug ${choiceTextSize} ${
                        showAsCorrect
                          ? 'font-bold text-emerald-950 dark:text-emerald-100'
                          : showAsWrong
                            ? 'font-semibold text-rose-950 dark:text-rose-200'
                            : 'font-medium text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {choice.text}
                    </span>
                  </div>

                  {showAsCorrect && (
                    <span
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 text-white dark:text-slate-950 text-xs font-arabic font-bold whitespace-nowrap shrink-0"
                      dir="rtl"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>الإجابة الصحيحة</span>
                    </span>
                  )}

                  {showAsWrong && (
                    <span
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-arabic font-bold whitespace-nowrap shrink-0"
                      dir="rtl"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>إجابتك</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Column 2 (5/12): Correct Answer Explanation + Verbatim Lecture Excerpt */}
        <div className="lg:col-span-5 flex flex-col gap-3.5 min-h-0">
          {showAnswer ? (
            <>
              {/* Panel 1: Correct Answer Box */}
              <div className="bg-emerald-50/85 dark:bg-emerald-950/35 rounded-xl border border-emerald-200 dark:border-emerald-800/80 p-4 sm:p-5 shrink-0">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 text-emerald-900 dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                    <span className="text-sm font-bold">الإجابة الصحيحة والتوضيح</span>
                  </div>
                  <span
                    className="text-[11px] font-mono-num font-bold text-emerald-700 dark:text-emerald-400"
                    dir="ltr"
                  >
                    ANSWER: {question.correctLetter}
                  </span>
                </div>

                {selectedChoice && (
                  <div
                    className={`mb-2.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                      isUserCorrect
                        ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-100'
                        : 'bg-rose-100 dark:bg-rose-900/50 text-rose-900 dark:text-rose-100'
                    }`}
                  >
                    {isUserCorrect
                      ? 'أحسنت! إجابتك مطابقة تماماً لنص المحاضرة.'
                      : `إجابتك (${selectedChoice}) غير صحيحة — راجع الإجابة الصحيحة أدناه.`}
                  </div>
                )}

                <div
                  className={`bg-white dark:bg-[#0D1A2D] rounded-lg border border-emerald-200 dark:border-emerald-800/80 px-3.5 py-2.5 font-latin font-bold text-emerald-950 dark:text-emerald-200 mb-3 ${choiceTextSize}`}
                  dir="ltr"
                >
                  {correctChoiceObj.letter}. {correctChoiceObj.text}
                </div>

                <p className={`text-slate-800 dark:text-slate-200 leading-relaxed ${explanationTextSize}`}>
                  {question.explanationAr}
                </p>
              </div>

              {/* Panel 2: Verbatim Lecture Source Excerpt (or Stage 1 Reveal Prompt) */}
              {showLectureProof ? (
                <div className="flex-1 bg-white dark:bg-[#111C33] rounded-xl border border-slate-200 dark:border-slate-700/80 overflow-hidden flex flex-col min-h-0 relative">
                  <div className="bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-700/80 px-4 py-3 flex items-center justify-between gap-2 shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <BookOpen className="w-4 h-4 text-[#0284C7] dark:text-sky-400 shrink-0" />
                      <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                        النص المرجعي من داخل المحاضرة
                      </span>
                    </div>
                    <span
                      className="text-[11px] font-mono-num font-semibold text-[#0284C7] dark:text-sky-400 whitespace-nowrap shrink-0"
                      dir="ltr"
                    >
                      {question.lectureSlideRef}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 relative z-10 overflow-y-auto">
                    <div dir="ltr">
                      <div className="text-xs font-latin font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        {question.lectureSectionTitle}
                      </div>
                      <blockquote
                        className={`font-latin text-slate-900 dark:text-slate-100 leading-relaxed ${excerptTextSize}`}
                      >
                        &ldquo;{renderHighlightedText(question.lectureExcerpt, question.highlightPhrase)}&rdquo;
                      </blockquote>
                    </div>

                    <div
                      className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400"
                      dir="ltr"
                    >
                      <span className="font-mono-num">Source: {lectureSourceFile}</span>
                      <span className="font-mono-num">{question.lectureSlideRef}</span>
                    </div>
                  </div>

                  {/* Subtle CT Axial Schematic in Corner */}
                  <div className="pointer-events-none absolute bottom-2 right-2 opacity-20 dark:opacity-15">
                    <CtSchematicMotif className="w-20 h-20" variant="light" />
                  </div>
                </div>
              ) : (
                <div className="flex-1 bg-white dark:bg-[#111C33] rounded-xl border border-slate-200 dark:border-slate-700/80 p-6 flex flex-col items-center justify-center text-center gap-3">
                  <BookOpen className="w-8 h-8 text-[#0284C7] dark:text-sky-400" />
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      الخطوة التالية: النص الحرفي من المحاضرة
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      اضغط Space أو الزر أدناه لعرض النص المرجعي ورقم الشريحة من {lectureTitleAr}.
                    </p>
                  </div>
                  {onRevealAnswer && (
                    <button
                      type="button"
                      onClick={onRevealAnswer}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold hover:bg-[#0369A1] transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>إظهار نص المحاضرة</span>
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            /* Hidden Proof State before answering or revealing on Data Show */
            <div className="flex-1 bg-white dark:bg-[#111C33] rounded-xl border border-slate-200 dark:border-slate-700/80 p-6 flex flex-col items-center justify-center text-center gap-4">
              <CtSchematicMotif className="w-28 h-28 opacity-85" variant="light" />
              <div className="max-w-xs space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {projectorMode ? 'مناقشة السؤال مع الطلبة' : 'اختبر معلوماتك أولاً'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {projectorMode
                    ? 'اطلب من الطلبة اختيار الإجابة الصحيحة أولاً، ثم اضغط مسافة (Space) لكشف الإجابة والنص الحرفي من المحاضرة.'
                    : `اختر إحدى الإجابات من القائمة المقابلة لتظهر لك الإجابة الصحيحة مع النص الحرفي من داخل ${lectureTitleAr}.`}
                </p>
              </div>
              {onRevealAnswer && (
                <button
                  type="button"
                  onClick={onRevealAnswer}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="w-4 h-4 text-[#0284C7] dark:text-sky-400" />
                  <span>إظهار الإجابة والنص المرجعي</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Subtle Footer Strip matching Landscape PDF */}
      <div className="px-5 py-2.5 bg-white dark:bg-[#060B16] border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
        <span className="truncate font-latin" dir="ltr">
          {FOOTER_CREDITS.join(' · ')}
        </span>
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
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
          <span aria-hidden="true">·</span>
          <span className="font-mono-num" dir="ltr">
            Page {slideIndex + 2} / {totalSlides + 1}
          </span>
        </div>
      </div>
    </article>
  );
}
