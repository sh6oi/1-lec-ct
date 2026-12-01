import { useState } from 'react';
import { RotateCw, Layers, Sliders } from 'lucide-react';

type ModalityView = 'radiography' | 'ct';

export function CtInteractiveSimulator() {
  const [modality, setModality] = useState<ModalityView>('radiography');
  const [sliceDepth, setSliceDepth] = useState<number>(2); // 1: Circle (anterior), 2: Triangle (middle - Tumor), 3: Square (posterior)
  const [contrastGain, setContrastGain] = useState<number>(65); // CT digital postprocessing contrast %

  const depthLabels: Record<number, { en: string; ar: string; hasTumor: boolean }> = {
    1: { en: 'Anterior Plane · Circle', ar: 'المستوى الأمامي (الدائرة)', hasTumor: false },
    2: { en: 'Middle Plane · Triangle (Tumor Located)', ar: 'المستوى الأوسط (المثلث — موقع الورم)', hasTumor: true },
    3: { en: 'Posterior Plane · Square', ar: 'المستوى الخلفي (المربع)', hasTumor: false },
  };

  const currentPlane = depthLabels[sliceDepth];
  const tumorOpacity = modality === 'radiography' ? 0.28 : Math.min(1, 0.4 + (contrastGain / 100) * 0.6);

  return (
    <section className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 sm:px-6 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono-num font-semibold text-[#0284C7] dark:text-sky-400" dir="ltr">
            INTERACTIVE VISUAL LAB · LECTURE 7 (FIG. 1 &amp; SLIDES 4–9)
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 mt-0.5">
            محاكاة تفاعلية للداتا شو: التراكب الشعاعي مقابل الشريحة المقطعية (CT)
          </h3>
        </div>

        {/* Modality Segmented Control */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-800 rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => setModality('radiography')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              modality === 'radiography'
                ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>الأشعة التقليدية (2D تراكب)</span>
          </button>
          <button
            type="button"
            onClick={() => setModality('ct')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              modality === 'ct'
                ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400" />
            <span>التصوير المقطعي (CT Slice)</span>
          </button>
        </div>
      </div>

      {/* Two-Zone Educational Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-slate-200 dark:divide-slate-800">
        {/* Left / Stage Visual (7 cols) */}
        <div className="lg:col-span-7 p-6 bg-[#0B1324] text-white flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between text-xs" dir="ltr">
            <span className="font-mono-num text-sky-400 font-semibold">
              {modality === 'radiography'
                ? 'CONVENTIONAL FILM · 2D SUPERIMPOSITION'
                : `CT CROSS-SECTION · 1,000 PROFILES / 360°`}
            </span>
            <span className="font-mono-num text-slate-400">
              {modality === 'radiography' ? 'SENSITIVITY: 5%–10%' : 'SENSITIVITY: ≥10× HIGHER'}
            </span>
          </div>

          {/* Interactive SVG Comparison Diagram */}
          <div className="w-full flex items-center justify-center py-2">
            {modality === 'radiography' ? (
              <svg viewBox="0 0 540 220" className="w-full max-w-[540px] h-auto" role="img" aria-label="2D Radiography Superimposition Diagram">
                {/* X-Ray Beam Source Left */}
                <rect x="14" y="88" width="38" height="44" rx="6" fill="#0284C7" />
                <text x="33" y="114" fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  X-RAY
                </text>

                {/* Beam Rays */}
                <polygon points="52,110 340,32 340,188" fill="rgba(56,189,248,0.09)" />
                <line x1="52" y1="110" x2="340" y2="32" stroke="#38BDF8" strokeDasharray="4 4" strokeWidth="1" strokeOpacity="0.6" />
                <line x1="52" y1="110" x2="340" y2="188" stroke="#38BDF8" strokeDasharray="4 4" strokeWidth="1" strokeOpacity="0.6" />

                {/* 3 Anatomical Planes in Sequence (Circle, Triangle+Tumor, Square) */}
                <g>
                  <line x1="125" y1="44" x2="125" y2="176" stroke="#334155" strokeWidth="1.5" strokeDasharray="3 3" />
                  <circle cx="125" cy="110" r="28" stroke="#38BDF8" strokeWidth="2.2" fill="rgba(56,189,248,0.12)" />
                  <text x="125" y="196" fill="#94A3B8" fontSize="11" textAnchor="middle">Circle (1)</text>
                </g>
                <g>
                  <line x1="205" y1="44" x2="205" y2="176" stroke="#334155" strokeWidth="1.5" strokeDasharray="3 3" />
                  <polygon points="205,78 175,134 235,134" stroke="#FBBF24" strokeWidth="2.2" fill="rgba(251,191,36,0.12)" />
                  {/* Hidden soft-tissue tumor */}
                  <circle cx="205" cy="112" r="10" fill="#EF4444" fillOpacity="0.85" />
                  <text x="205" y="196" fill="#FCD34D" fontSize="11" textAnchor="middle">Triangle + Tumor (2)</text>
                </g>
                <g>
                  <line x1="285" y1="44" x2="285" y2="176" stroke="#334155" strokeWidth="1.5" strokeDasharray="3 3" />
                  <rect x="261" y="86" width="48" height="48" stroke="#34D399" strokeWidth="2.2" fill="rgba(52,211,153,0.12)" />
                  <text x="285" y="196" fill="#94A3B8" fontSize="11" textAnchor="middle">Square (3)</text>
                </g>

                {/* Resulting 2D Film with ALL 3 Superimposed */}
                <rect x="364" y="28" width="160" height="164" rx="10" fill="#111827" stroke="#475569" strokeWidth="2" />
                <text x="444" y="48" fill="#CBD5E1" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  2D FILM (SUPERIMPOSED)
                </text>
                <rect x="412" y="76" width="64" height="64" stroke="#94A3B8" strokeWidth="2" fill="rgba(148,163,184,0.12)" />
                <circle cx="444" cy="108" r="34" stroke="#94A3B8" strokeWidth="2" fill="rgba(148,163,184,0.10)" />
                <polygon points="444,68 408,136 480,136" stroke="#94A3B8" strokeWidth="2" fill="rgba(148,163,184,0.12)" />
                <circle cx="444" cy="110" r="11" fill="#F87171" fillOpacity={tumorOpacity} />
                <text x="444" y="172" fill="#FCA5A5" fontSize="11" fontWeight="600" textAnchor="middle">
                  Where is the tumor?
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 540 220" className="w-full max-w-[540px] h-auto" role="img" aria-label="CT Axial Cross-Sectional Slice Diagram">
                {/* Rotating CT Gantry Left */}
                <circle cx="145" cy="110" r="82" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />
                <circle cx="145" cy="110" r="66" stroke="#38BDF8" strokeWidth="2.2" fill="none" strokeOpacity="0.8" />
                <path d="M145 46 L94 152 A64 64 0 0 0 196 152 Z" fill="rgba(56,189,248,0.14)" />
                <rect x="131" y="38" width="28" height="12" rx="3" fill="#38BDF8" />
                <path d="M96 152 A64 64 0 0 0 194 152" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" strokeDasharray="7 5" fill="none" />

                {/* Active Slice Highlight inside Gantry */}
                <ellipse cx="145" cy="112" rx="34" ry="26" stroke="#94A3B8" strokeWidth="1.8" fill="rgba(15,23,42,0.8)" />
                {sliceDepth === 1 && <circle cx="145" cy="112" r="15" stroke="#38BDF8" strokeWidth="2.4" fill="rgba(56,189,248,0.18)" />}
                {sliceDepth === 2 && (
                  <>
                    <polygon points="145,94 126,126 164,126" stroke="#FBBF24" strokeWidth="2.4" fill="rgba(251,191,36,0.18)" />
                    <circle cx="145" cy="114" r="6.5" fill="#EF4444" fillOpacity={tumorOpacity} />
                  </>
                )}
                {sliceDepth === 3 && <rect x="131" y="98" width="28" height="28" stroke="#34D399" strokeWidth="2.4" fill="rgba(52,211,153,0.18)" />}

                <text x="145" y="210" fill="#38BDF8" fontSize="11" fontWeight="600" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  GANTRY 360° ROTATION
                </text>

                {/* Arrow */}
                <line x1="250" y1="110" x2="320" y2="110" stroke="#38BDF8" strokeWidth="2" />
                <polygon points="320,104 334,110 320,116" fill="#38BDF8" />
                <text x="290" y="96" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  COMPUTER
                </text>

                {/* Reconstructed Isolated CT Axial Slice */}
                <rect x="352" y="24" width="174" height="172" rx="12" fill="#020617" stroke="#0284C7" strokeWidth="2.2" />
                <text x="439" y="44" fill="#38BDF8" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                  CT SLICE #{sliceDepth} · NO OVERLAP
                </text>

                {sliceDepth === 1 && (
                  <circle cx="439" cy="110" r="36" stroke="#38BDF8" strokeWidth="3" fill="rgba(56,189,248,0.15)" />
                )}
                {sliceDepth === 2 && (
                  <>
                    <polygon points="439,66 396,142 482,142" stroke="#FBBF24" strokeWidth="3" fill="rgba(251,191,36,0.14)" />
                    <circle cx="439" cy="114" r="14" fill="#EF4444" fillOpacity={tumorOpacity} stroke="#FCA5A5" strokeWidth="2" />
                  </>
                )}
                {sliceDepth === 3 && (
                  <rect x="404" y="76" width="70" height="70" stroke="#34D399" strokeWidth="3" fill="rgba(52,211,153,0.15)" />
                )}

                <text x="439" y="178" fill={currentPlane.hasTumor ? '#34D399' : '#CBD5E1'} fontSize="11" fontWeight="600" textAnchor="middle">
                  {currentPlane.hasTumor ? '✓ Tumor isolated in Triangle!' : 'Clear plane · Zero superimposition'}
                </text>
              </svg>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 border-t border-slate-800 pt-3">
            <span>
              {modality === 'radiography'
                ? 'في الفيلم التقليدي: تتراكب الدائرة والمثلث والمربع في صورة واحدة مسطحة ويصعب تحديد مكان الورم.'
                : `الشريحة المختارة: ${currentPlane.ar}`}
            </span>
            <span className="font-mono-num text-sky-300" dir="ltr">
              {modality === 'radiography' ? 'Contrast Locked on Film' : `Digital Contrast: ${contrastGain}%`}
            </span>
          </div>
        </div>

        {/* Right / Interactive Controls & Takeaways (5 cols) */}
        <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {modality === 'ct' ? (
              <>
                {/* Slice Plane Selector */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-slate-100">
                    <span>اختر مستوى الشريحة المقطعية (Slice Plane)</span>
                    <span className="font-mono-num text-[#0284C7] dark:text-sky-400" dir="ltr">
                      Slice {sliceDepth} / 3
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setSliceDepth(num)}
                        className={`py-2.5 px-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                          sliceDepth === num
                            ? 'bg-[#0284C7] border-[#0284C7] text-white'
                            : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-400'
                        }`}
                      >
                        {num === 1 ? '1. الدائرة' : num === 2 ? '2. المثلث' : '3. المربع'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Digital Postprocessing Contrast Slider */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-slate-900 dark:text-slate-100">
                      <Sliders className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400" />
                      <span>تعديل التباين الرقمي بعد التصوير</span>
                    </span>
                    <span className="font-mono-num font-bold text-emerald-700 dark:text-emerald-400">
                      {contrastGain}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={contrastGain}
                    onChange={(e) => setContrastGain(Number(e.target.value))}
                    className="w-full accent-[#0284C7] cursor-pointer"
                    aria-label="تعديل التباين الرقمي للصورة المقطعية"
                  />
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    كما ورد في الشريحة 8 من المحاضرة: يتيح CT تعديل التباين رقمياً ليناسب حاجة طبيب الأشعة بعد التقاط الصورة، وهو ما يستحيل على الفيلم التقليدي.
                  </p>
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  لماذا يفشل التصوير الشعاعي التقليدي هنا؟
                </h4>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <p>
                    <strong className="text-slate-950 dark:text-white">01. التراكب (Superimposition):</strong>{' '}
                    ضغط الجسم ثلاثي الأبعاد على فيلم ثنائي الأبعاد يُخفي موقع الورم بين الدائرة والمثلث والمربع.
                  </p>
                  <p>
                    <strong className="text-slate-950 dark:text-white">02. حساسية محدودة (5%–10%):</strong>{' '}
                    الفيلم الشعاعي لا يميّز الفروقات الدقيقة في كثافة الأنسجة الرخوة، ولا يمكن تعديل تباينه بعد التصوير.
                  </p>
                  <p>
                    <strong className="text-slate-950 dark:text-white">03. عملية نوعية وليست كمية:</strong>{' '}
                    يصعب التمييز بين جسم متجانس متغير السماكة وجسم غير متجانس (عظم، نسيج رخو، هواء).
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>مرجع المحاضرة: Slides 4, 5, 7, 8 &amp; 9</span>
            <button
              type="button"
              onClick={() => setModality(modality === 'radiography' ? 'ct' : 'radiography')}
              className="font-semibold text-[#0284C7] dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              {modality === 'radiography' ? 'شاهد الحل عبر CT ←' : 'عودة لمشكلة التراكب ←'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
