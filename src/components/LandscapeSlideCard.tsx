import { Check, X, BookOpen, CheckCircle2, Eye } from 'lucide-react';
import { ChoiceLetter, ExtractedQuestion, LECTURE_METADATA } from '../data/ctLectureData';
import { CtSchematicMotif } from './CtSchematicMotif';

interface LandscapeSlideCardProps {
  question: ExtractedQuestion;
  slideIndex: number;
  totalSlides: number;
  studyMode: 'solution' | 'practice';
  selectedChoice?: ChoiceLetter;
  onSelectChoice?: (letter: ChoiceLetter) => void;
  onRevealAnswer?: () => void;
  printMode?: boolean;
}

function renderHighlightedText(text: string, highlightPhrase: string) {
  if (!highlightPhrase.trim()) return text;
  const idx = text.toLowerCase().indexOf(highlightPhrase.toLowerCase());
  if (idx === -1) return text;

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlightPhrase.length);
  const after = text.slice(idx + highlightPhrase.length);

  return (
    <>
      {before}
      <mark className="bg-sky-100 text-sky-950 font-semibold px-1 py-0.5 rounded">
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
  selectedChoice,
  onSelectChoice,
  onRevealAnswer,
  printMode = false,
}: LandscapeSlideCardProps) {
  const isRevealed = printMode || studyMode === 'solution' || Boolean(selectedChoice);
  const correctChoiceObj = question.choices.find((c) => c.letter === question.correctLetter)!;
  const isUserCorrect = selectedChoice === question.correctLetter;

  return (
    <article
      className={`bg-[#F8FAFC] text-[#0F172A] flex flex-col overflow-hidden ${
        printMode
          ? 'print-landscape-page border-0'
          : 'rounded-xl border border-slate-200 shadow-sm lg:aspect-[297/210]'
      }`}
    >
      {/* Top Landscape Slide Header */}
      <div className="bg-[#0F172A] text-white px-5 py-3.5 sm:px-6 sm:py-4 border-b-2 border-[#0284C7] flex flex-wrap items-center justify-between gap-4 shrink-0">
        {/* Arabic Topic & Source Metadata (Right in RTL) */}
        <div className="min-w-0">
          <div className="text-sm sm:text-base font-bold text-white leading-snug truncate">
            {question.topicAr}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mt-0.5">
            <span>{question.examLabelAr}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num text-sky-300">{question.originalQNum}</span>
            <span aria-hidden="true">·</span>
            <span>
              {question.matchType === 'direct' ? 'مطابقة نصية مباشرة' : 'موضوع مرتبط بالمحاضرة'}
            </span>
          </div>
        </div>

        {/* English Course Reference & Page Counter (Left in RTL) */}
        <div className="flex items-center gap-4 shrink-0" dir="ltr">
          <div className="hidden sm:block text-right">
            <div className="text-[11px] font-mono-num font-semibold text-sky-300 tracking-wide">
              CT-SCAN LEC. 7 · {question.examLabelEn.toUpperCase()}
            </div>
            <div className="text-xs font-latin text-slate-300">{question.topicEn}</div>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 font-mono-num text-xs sm:text-sm font-semibold text-sky-300 whitespace-nowrap">
            {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Landscape 2-Column Body */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-5 lg:p-6 min-h-0">
        {/* Column 1 (7/12): Question + Choices (LTR Academic Exam Content) */}
        <div className="lg:col-span-7 flex flex-col gap-3 min-h-0" dir="ltr">
          {/* Question Container */}
          <div className="bg-white rounded-xl border border-slate-200 px-4 py-3.5 sm:px-5 sm:py-4 shrink-0">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-mono-num font-semibold text-[#0284C7] tracking-wide">
                QUESTION · {question.originalQNum}
              </span>
              <span className="text-xs font-arabic font-semibold text-[#0284C7]" dir="rtl">
                السؤال
              </span>
            </div>
            <h2 className="font-latin text-base sm:text-lg lg:text-[18px] font-bold text-slate-900 leading-snug">
              {question.question}
            </h2>
          </div>

          {/* Choices Section Label */}
          <div className="flex items-center justify-between px-1 shrink-0">
            <span className="text-[11px] font-mono-num font-semibold text-slate-500">
              {isRevealed ? 'OPTIONS · CORRECT ANSWER HIGHLIGHTED' : 'SELECT AN OPTION TO TEST YOURSELF'}
            </span>
            <span className="text-xs font-arabic font-semibold text-slate-600" dir="rtl">
              {isRevealed ? 'الاختيارات (الإجابة الصحيحة مميّزة)' : 'اختر الإجابة الصحيحة للتحقق'}
            </span>
          </div>

          {/* Choices A - E */}
          <div className="flex-1 flex flex-col justify-between gap-2 min-h-0">
            {question.choices.map((choice) => {
              const isCorrectChoice = choice.letter === question.correctLetter;
              const isPicked = selectedChoice === choice.letter;
              const showAsCorrect = isRevealed && isCorrectChoice;
              const showAsWrong = isRevealed && isPicked && !isCorrectChoice;

              const containerClass = showAsCorrect
                ? 'bg-emerald-50 border-emerald-600 ring-1 ring-emerald-600/20'
                : showAsWrong
                  ? 'bg-rose-50 border-rose-500'
                  : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/30';

              const badgeClass = showAsCorrect
                ? 'bg-emerald-600 text-white'
                : showAsWrong
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-700';

              const interactiveProps =
                !printMode && studyMode === 'practice' && !selectedChoice
                  ? {
                      onClick: () => onSelectChoice?.(choice.letter),
                      role: 'button' as const,
                      tabIndex: 0,
                    }
                  : {};

              return (
                <button
                  key={choice.letter}
                  type="button"
                  disabled={printMode || studyMode === 'solution' || Boolean(selectedChoice)}
                  onClick={interactiveProps.onClick}
                  className={`w-full text-left rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] disabled:cursor-default ${
                    !printMode && studyMode === 'practice' && !selectedChoice ? 'cursor-pointer' : ''
                  } ${containerClass}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-lg font-mono-num text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${badgeClass}`}
                    >
                      {choice.letter}
                    </span>
                    <span
                      className={`font-latin text-xs sm:text-sm leading-snug ${
                        showAsCorrect
                          ? 'font-bold text-emerald-950'
                          : showAsWrong
                            ? 'font-semibold text-rose-950'
                            : 'font-medium text-slate-800'
                      }`}
                    >
                      {choice.text}
                    </span>
                  </div>

                  {showAsCorrect && (
                    <span
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-arabic font-semibold whitespace-nowrap shrink-0"
                      dir="rtl"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>الإجابة الصحيحة</span>
                    </span>
                  )}

                  {showAsWrong && (
                    <span
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-arabic font-semibold whitespace-nowrap shrink-0"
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
          {isRevealed ? (
            <>
              {/* Panel 1: Correct Answer Box */}
              <div className="bg-emerald-50/75 rounded-xl border border-emerald-200 p-4 shrink-0">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="text-sm font-bold">الإجابة الصحيحة والتوضيح</span>
                  </div>
                  <span className="text-[11px] font-mono-num font-semibold text-emerald-700" dir="ltr">
                    ANSWER: {question.correctLetter}
                  </span>
                </div>

                {selectedChoice && studyMode === 'practice' && (
                  <div
                    className={`mb-2.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                      isUserCorrect
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-rose-100 text-rose-900'
                    }`}
                  >
                    {isUserCorrect
                      ? 'أحسنت! إجابتك مطابقة تماماً لنص المحاضرة.'
                      : `إجابتك (${selectedChoice}) غير صحيحة — راجع الإجابة الصحيحة أدناه.`}
                  </div>
                )}

                <div
                  className="bg-white rounded-lg border border-emerald-200 px-3.5 py-2.5 font-latin text-xs sm:text-sm font-bold text-emerald-950 mb-2.5"
                  dir="ltr"
                >
                  {correctChoiceObj.letter}. {correctChoiceObj.text}
                </div>

                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                  {question.explanationAr}
                </p>
              </div>

              {/* Panel 2: Verbatim Lecture Source Excerpt */}
              <div className="flex-1 bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col min-h-0 relative">
                <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <BookOpen className="w-4 h-4 text-[#0284C7] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                      النص المرجعي من داخل المحاضرة
                    </span>
                  </div>
                  <span
                    className="text-[11px] font-mono-num font-semibold text-[#0284C7] whitespace-nowrap shrink-0"
                    dir="ltr"
                  >
                    {question.lectureSlideRef}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3 relative z-10 overflow-y-auto">
                  <div dir="ltr">
                    <div className="text-xs font-latin font-semibold text-slate-500 mb-2">
                      {question.lectureSectionTitle}
                    </div>
                    <blockquote className="font-latin text-xs sm:text-[13.5px] text-slate-800 leading-relaxed">
                      &ldquo;{renderHighlightedText(question.lectureExcerpt, question.highlightPhrase)}&rdquo;
                    </blockquote>
                  </div>

                  <div
                    className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500"
                    dir="ltr"
                  >
                    <span className="font-mono-num">Source: lec_7._CT-Scan.pdf</span>
                    <span className="font-mono-num">{question.lectureSlideRef}</span>
                  </div>
                </div>

                {/* Subtle CT Axial Schematic in Corner */}
                <div className="pointer-events-none absolute bottom-2 right-2 opacity-20">
                  <CtSchematicMotif className="w-20 h-20" variant="light" />
                </div>
              </div>
            </>
          ) : (
            /* Hidden Proof State in Interactive Self-Test Mode before answering */
            <div className="flex-1 bg-white rounded-xl border border-slate-200 p-6 flex flex-col items-center justify-center text-center gap-4">
              <CtSchematicMotif className="w-24 h-24 opacity-80" variant="light" />
              <div className="max-w-xs space-y-2">
                <h3 className="text-base font-bold text-slate-900">اختبر معلوماتك أولاً</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  اختر إحدى الإجابات من القائمة المقابلة لتظهر لك الإجابة الصحيحة مع النص الحرفي من
                  داخل المحاضرة السابعة.
                </p>
              </div>
              {onRevealAnswer && (
                <button
                  type="button"
                  onClick={onRevealAnswer}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="w-4 h-4 text-[#0284C7]" />
                  <span>إظهار الإجابة والنص المرجعي</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Subtle Footer Strip matching Landscape PDF */}
      <div className="px-5 py-2 bg-white border-t border-slate-200 flex items-center justify-between gap-4 text-[11px] text-slate-500 shrink-0">
        <span className="truncate">
          {LECTURE_METADATA.universityAr} · {LECTURE_METADATA.lecturerAr} · المحاضرة السابعة (CT-Scan)
        </span>
        <span className="font-mono-num whitespace-nowrap shrink-0" dir="ltr">
          A4 Landscape · Page {slideIndex + 2} / {totalSlides + 1}
        </span>
      </div>
    </article>
  );
}
