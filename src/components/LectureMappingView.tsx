import { ArrowUpLeft, BookOpen } from 'lucide-react';
import { LectureDataset } from '../data/ctLectureData';
import { CtInteractiveSimulator } from './CtInteractiveSimulator';
import { CtGenerationsSimulator } from './CtGenerationsSimulator';

interface LectureMappingViewProps {
  lecture: LectureDataset;
  onJumpToQuestion: (questionId: number) => void;
}

export function LectureMappingView({ lecture, onJumpToQuestion }: LectureMappingViewProps) {
  const { questions, slides } = lecture;

  return (
    <section className="space-y-8">
      {/* Interactive Visual Comparison Simulator for Data Show Teaching */}
      {lecture.id === 'lec-8' ? <CtGenerationsSimulator /> : <CtInteractiveSimulator />}

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            ربط شرائح {lecture.titleAr} بأسئلة الامتحانات
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            استعرض كل شريحة من ملف المحاضرة ({lecture.codeEn}) وتعرّف على الأسئلة التي جاءت منها مباشرةً في الامتحانات الثلاثة.
          </p>
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-num whitespace-nowrap shrink-0">
          {slides.length} شرائح علمية · {questions.length} سؤالاً مرتبطاً
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {slides.map((slide) => {
          const linkedQuestions = questions.filter((q) => q.lectureSlideNumber === slide.slideNumber);
          return (
            <div
              key={slide.slideNumber}
              className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              {/* Slide Header Row */}
              <div className="px-5 py-4 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span className="font-mono-num font-semibold text-[#0284C7] dark:text-sky-400" dir="ltr">
                      {slide.pageLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-latin">{slide.titleEn}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {slide.titleAr}
                  </h3>
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono-num whitespace-nowrap shrink-0">
                  {linkedQuestions.length > 0
                    ? `${linkedQuestions.length} أسئلة مرتبطة`
                    : 'محتوى تمهيدي عام'}
                </div>
              </div>

              {/* Slide Content Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-slate-200 dark:divide-slate-800">
                {/* Verbatim Lecture Excerpt + Arabic Points */}
                <div className="lg:col-span-7 p-5 space-y-4">
                  <div dir="ltr">
                    <div className="flex items-center gap-2 text-[11px] font-mono-num font-semibold text-slate-500 dark:text-slate-400 mb-2">
                      <BookOpen className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400" />
                      <span>VERBATIM LECTURE EXCERPT</span>
                    </div>
                    <p className="font-latin text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      &ldquo;{slide.verbatimText}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                    {slide.keyPointsAr.map((point, idx) => (
                      <div
                        key={idx}
                        className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <span className="font-mono-num text-[#0284C7] dark:text-sky-400 font-semibold ml-2">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {point}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Linked Exam Questions List */}
                <div className="lg:col-span-5 p-5 bg-slate-50/50 dark:bg-slate-900/40">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-3">
                    الأسئلة المستخرجة من هذه الشريحة
                  </div>

                  {linkedQuestions.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      لم يرد سؤال منفرد مباشر عن نص هذه الشريحة في الملفات الثلاثة، لكنها تشرح الخلفية العلمية للمقارنة مع التصوير المقطعي.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {linkedQuestions.map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => onJumpToQuestion(q.id)}
                          className="w-full text-right p-3.5 rounded-xl bg-white dark:bg-[#111C33] border border-slate-200 dark:border-slate-700/80 hover:border-[#0284C7] dark:hover:border-sky-400 transition-colors group cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-1.5">
                            <span>
                              {q.examLabelAr} ·{' '}
                              <span className="font-mono-num text-[#0284C7] dark:text-sky-400">
                                {q.originalQNum}
                              </span>
                            </span>
                            <ArrowUpLeft className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0284C7] dark:group-hover:text-sky-400 transition-colors shrink-0" />
                          </div>
                          <div
                            className="font-latin text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug mb-1.5"
                            dir="ltr"
                          >
                            {q.question}
                          </div>
                          <div
                            className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold font-latin"
                            dir="ltr"
                          >
                            ✓ Answer {q.correctLetter}:{' '}
                            {q.choices.find((c) => c.letter === q.correctLetter)?.text}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
