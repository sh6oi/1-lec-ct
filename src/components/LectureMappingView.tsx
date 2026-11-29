import { ArrowUpLeft, BookOpen } from 'lucide-react';
import { ExtractedQuestion, LECTURE_SLIDES } from '../data/ctLectureData';

interface LectureMappingViewProps {
  questions: ExtractedQuestion[];
  onJumpToQuestion: (questionId: number) => void;
}

export function LectureMappingView({ questions, onJumpToQuestion }: LectureMappingViewProps) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            ربط شرائح المحاضرة السابعة بأسئلة الامتحانات
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            استعرض كل شريحة من ملف المحاضرة (Lec. 7 CT-Scan) وتعرّف على الأسئلة التي جاءت منها مباشرةً في الامتحانات الثلاثة.
          </p>
        </div>
        <div className="text-xs text-slate-500 font-mono-num whitespace-nowrap shrink-0">
          {LECTURE_SLIDES.length} شرائح علمية · {questions.length} سؤالاً مرتبطاً
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {LECTURE_SLIDES.map((slide) => {
          const linkedQuestions = questions.filter((q) => q.lectureSlideNumber === slide.slideNumber);
          return (
            <div
              key={slide.slideNumber}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden"
            >
              {/* Slide Header Row */}
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                    <span className="font-mono-num font-semibold text-[#0284C7]" dir="ltr">
                      {slide.pageLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-latin">{slide.titleEn}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">{slide.titleAr}</h3>
                </div>
                <div className="text-xs font-semibold text-slate-700 font-mono-num whitespace-nowrap shrink-0">
                  {linkedQuestions.length > 0
                    ? `${linkedQuestions.length} أسئلة مرتبطة`
                    : 'محتوى تمهيدي عام'}
                </div>
              </div>

              {/* Slide Content Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-slate-200">
                {/* Verbatim Lecture Excerpt + Arabic Points */}
                <div className="lg:col-span-7 p-5 space-y-4">
                  <div dir="ltr">
                    <div className="flex items-center gap-2 text-[11px] font-mono-num font-semibold text-slate-500 mb-2">
                      <BookOpen className="w-3.5 h-3.5 text-[#0284C7]" />
                      <span>VERBATIM LECTURE EXCERPT</span>
                    </div>
                    <p className="font-latin text-sm text-slate-800 leading-relaxed">
                      &ldquo;{slide.verbatimText}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-1.5">
                    {slide.keyPointsAr.map((point, idx) => (
                      <div key={idx} className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        <span className="font-mono-num text-[#0284C7] font-semibold ml-2">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {point}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Linked Exam Questions List */}
                <div className="lg:col-span-5 p-5 bg-slate-50/50">
                  <div className="text-xs font-bold text-slate-700 mb-3">
                    الأسئلة المستخرجة من هذه الشريحة
                  </div>

                  {linkedQuestions.length === 0 ? (
                    <p className="text-xs text-slate-500 leading-relaxed">
                      لم يرد سؤال منفرد مباشر عن نص هذه الشريحة في الملفات الثلاثة، لكنها تشرح الخلفية العلمية للمقارنة مع التصوير المقطعي.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {linkedQuestions.map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => onJumpToQuestion(q.id)}
                          className="w-full text-right p-3.5 rounded-lg bg-white border border-slate-200 hover:border-[#0284C7] transition-colors group cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 mb-1.5">
                            <span>
                              {q.examLabelAr} · <span className="font-mono-num text-[#0284C7]">{q.originalQNum}</span>
                            </span>
                            <ArrowUpLeft className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0284C7] transition-colors shrink-0" />
                          </div>
                          <div
                            className="font-latin text-xs font-semibold text-slate-900 leading-snug mb-1.5"
                            dir="ltr"
                          >
                            {q.question}
                          </div>
                          <div className="text-[11px] text-emerald-700 font-semibold font-latin" dir="ltr">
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
