import { useState } from 'react';
import { Sliders, Zap } from 'lucide-react';

type GenerationId = '1st' | '2nd' | '3rd' | '4th' | '5th';

interface GenerationSpec {
  id: GenerationId;
  tabAr: string;
  titleEn: string;
  titleAr: string;
  motionEn: string;
  beamEn: string;
  detectorsEn: string;
  scanTimeEn: string;
  summaryAr: string;
  examNoteAr: string;
}

const GENERATIONS: GenerationSpec[] = [
  {
    id: '1st',
    tabAr: 'الجيل الأول',
    titleEn: '1st Generation · Parallel Pencil Beam',
    titleAr: 'الجيل الأول — الحزمة القلمية المتوازية',
    motionEn: 'Translate–Rotate (1° steps to 180°)',
    beamEn: 'Single Pencil Beam',
    detectorsEn: '1 Single Detector',
    scanTimeEn: '~1 min/slice (25–30 min)',
    summaryAr:
      'يتحرك المصدر والكاشف المفرد معاً خطياً عبر المريض ثم يدوران بمقدار درجة واحدة حتى 180° (مسح شريحة تلو الأخرى).',
    examNoteAr: 'يُعرف باسم Rotate–Translate Scanner، ومقتصر على فحوصات الرأس فقط.',
  },
  {
    id: '2nd',
    tabAr: 'الجيل الثاني',
    titleEn: '2nd Generation · Narrow Fan Beam',
    titleAr: 'الجيل الثاني — الحزمة المروحية وكواشف متعددة',
    motionEn: 'Translate–Rotate (Slice-by-Slice)',
    beamEn: 'Narrow Fan Beam',
    detectorsEn: '5–30 Multiple Detectors',
    scanTimeEn: '~20 s/slice (<90 s total)',
    summaryAr:
      'استبدل الحزمة القلمية بحزمة مروحية ضيقة والكاشف الواحد بـ 5–30 كاشفاً مع الإبقاء على حركة الانتقال والدوران.',
    examNoteAr: 'يعتمد مع الجيل الأول على المسح شريحة تلو الأخرى (Slice-by-Slice).',
  },
  {
    id: '3rd',
    tabAr: 'الجيل الثالث',
    titleEn: '3rd Generation · Rotate–Rotate (360°)',
    titleAr: 'الجيل الثالث — الحزمة المروحية والدوران الكامل',
    motionEn: 'Rotate–Rotate (360°, No Translation)',
    beamEn: 'Wide Fan Beam',
    detectorsEn: '500–1000 Curved Rotating Array',
    scanTimeEn: 'As little as ~1 s/slice',
    summaryAr:
      'تدور الحزمة المروحية العريضة ومصفوفة الكواشف المقوسة المقترنة ميكانيكياً بالأنبوب دورة كاملة 360° معاً.',
    examNoteAr: 'الشائبة المميزة لهذا الجيل هي شوائب الحلقة (Ring Artifacts) عند خلل أي كاشف.',
  },
  {
    id: '4th',
    tabAr: 'الجيل الرابع',
    titleEn: '4th Generation · Rotate–Stationary Ring',
    titleAr: 'الجيل الرابع — حلقة الكواشف الثابتة',
    motionEn: 'Rotate Tube · Stationary Detector Ring',
    beamEn: 'Wide Fan Beam',
    detectorsEn: '600–4800 Stationary 360° Ring',
    scanTimeEn: '~2 s (or less)',
    summaryAr:
      'يدور أنبوب الأشعة السينية والحزمة المروحية حول المركز بينما تبقى حلقة الكواشف الكاملة ثابتة حول المريض.',
    examNoteAr: 'المكون الثابت أثناء المسح هو مصفوفة الكواشف (Detector Array).',
  },
  {
    id: '5th',
    tabAr: 'الجيل الخامس (EBCT)',
    titleEn: '5th Generation · Electron Beam CT (EBCT)',
    titleAr: 'الجيل الخامس — المسح بحزمة الإلكترونات (EBCT)',
    motionEn: 'No Moving Parts (Electronic Sweep)',
    beamEn: 'Collimated Fan Beam (from Focal Track)',
    detectorsEn: 'Stationary Ring + Tungsten Target Arc',
    scanTimeEn: '<50 ms (10–20 ms cardiac)',
    summaryAr:
      'تُوجَّه حزمة إلكترونات بملفات الانحراف المغناطيسي لتَمسح قوس التنغستن نصف الدائري عند نقاط بؤرية مختلفة بلا أجزاء متحركة.',
    examNoteAr: 'مخصص لتصوير القلب النابض بسرعة فائقة ويستخدم ملفات الانحراف المغناطيسي وحزمة مروحية.',
  },
];

export function CtGenerationsSimulator() {
  const [gen, setGen] = useState<GenerationId>('3rd');
  const [angleDeg, setAngleDeg] = useState<number>(35);
  const [translateOffset, setTranslateOffset] = useState<number>(0);

  const active = GENERATIONS.find((g) => g.id === gen) ?? GENERATIONS[2];

  // Geometry center in SVG (viewBox 0 0 420 260)
  const cx = 210;
  const cy = 130;
  const rOuter = 94;
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const srcX = cx + rOuter * Math.cos(rad);
  const srcY = cy + rOuter * Math.sin(rad);

  // Opposite point for 1st/2nd/3rd gen detectors
  const oppX = cx - rOuter * Math.cos(rad);
  const oppY = cy - rOuter * Math.sin(rad);

  // Perpendicular unit vector for linear translation (1st & 2nd gen)
  const perpX = -Math.sin(rad);
  const perpY = Math.cos(rad);
  const shift = gen === '1st' || gen === '2nd' ? translateOffset : 0;

  const tSrcX = srcX + perpX * shift;
  const tSrcY = srcY + perpY * shift;
  const tOppX = oppX + perpX * shift;
  const tOppY = oppY + perpY * shift;

  // 5th Gen EBCT sweep point along lower semicircular tungsten arc (20°..160°)
  const ebctDeg = 20 + ((angleDeg % 360) / 360) * 140;
  const ebctRad = (ebctDeg * Math.PI) / 180;
  const ebctSpotX = cx + rOuter * Math.cos(ebctRad);
  const ebctSpotY = cy + rOuter * Math.sin(ebctRad);

  // Fan endpoints helper
  const fanSpreadRad = gen === '2nd' ? 0.17 : 0.46;
  const fanLeftRad = rad + Math.PI - fanSpreadRad;
  const fanRightRad = rad + Math.PI + fanSpreadRad;

  const fanL_X = cx + rOuter * Math.cos(fanLeftRad);
  const fanL_Y = cy + rOuter * Math.sin(fanLeftRad);
  const fanR_X = cx + rOuter * Math.cos(fanRightRad);
  const fanR_Y = cy + rOuter * Math.sin(fanRightRad);

  // EBCT upper detector ring endpoints
  const ebctDetLeftX = cx + rOuter * Math.cos((-155 * Math.PI) / 180);
  const ebctDetLeftY = cy + rOuter * Math.sin((-155 * Math.PI) / 180);
  const ebctDetRightX = cx + rOuter * Math.cos((-25 * Math.PI) / 180);
  const ebctDetRightY = cy + rOuter * Math.sin((-25 * Math.PI) / 180);

  return (
    <section className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 sm:px-6 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono-num font-semibold text-[#0284C7] dark:text-sky-400" dir="ltr">
            INTERACTIVE VISUAL LAB · LECTURE 8 (1ST–5TH GENERATIONS &amp; EBCT)
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 mt-0.5">
            محاكاة تفاعلية للداتا شو: مقارنة هندسة أجيال أجهزة التصوير المقطعي الخمسة
          </h3>
        </div>

        {/* 5-Generation Segmented Selector */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-800 rounded-lg overflow-x-auto shrink-0">
          {GENERATIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setGen(item.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                gen === item.id
                  ? 'bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {item.tabAr}
            </button>
          ))}
        </div>
      </div>

      {/* Two-Zone Educational Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-slate-200 dark:divide-slate-800">
        {/* Interactive Geometry Canvas (7 cols) */}
        <div className="lg:col-span-7 p-6 bg-[#0B1324] text-white flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-xs gap-2" dir="ltr">
            <span className="font-mono-num text-sky-400 font-semibold truncate">
              {active.titleEn.toUpperCase()}
            </span>
            <span className="font-mono-num text-emerald-400 whitespace-nowrap shrink-0">
              {active.scanTimeEn}
            </span>
          </div>

          <div className="w-full flex items-center justify-center py-1">
            <svg
              viewBox="0 0 420 260"
              className="w-full max-w-[460px] h-auto"
              role="img"
              aria-label={active.titleEn}
            >
              {/* Outer Gantry Reference Ring */}
              <circle
                cx={cx}
                cy={cy}
                r={rOuter}
                fill="none"
                stroke="#1E293B"
                strokeWidth="2"
                strokeDasharray="5 5"
              />

              {/* Patient Cross-Section Body & Spine */}
              <ellipse
                cx={cx}
                cy={cy}
                rx="46"
                ry="32"
                fill="#1E293B"
                stroke="#475569"
                strokeWidth="1.8"
              />
              <circle cx={cx} cy={cy + 8} r="7" fill="#334155" stroke="#94A3B8" strokeWidth="1.2" />
              <circle cx={cx - 18} cy={cy - 4} r="10" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.45" />
              <circle cx={cx + 18} cy={cy - 4} r="10" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.45" />

              {/* 4th Generation: Full Stationary 360° Detector Ring */}
              {gen === '4th' && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={rOuter + 12}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="7"
                  strokeDasharray="6 3"
                />
              )}

              {/* 5th Generation (EBCT): Stationary Upper Detector Arc + Lower Tungsten Target Arc */}
              {gen === '5th' && (
                <>
                  {/* Upper Stationary Detector Ring */}
                  <path
                    d={`M ${ebctDetLeftX} ${ebctDetLeftY} A ${rOuter} ${rOuter} 0 0 1 ${ebctDetRightX} ${ebctDetRightY}`}
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="7"
                    strokeDasharray="6 3"
                  />
                  {/* Lower Semicircular Tungsten Anode Target Arc */}
                  <path
                    d={`M ${cx + rOuter * Math.cos((20 * Math.PI) / 180)} ${
                      cy + rOuter * Math.sin((20 * Math.PI) / 180)
                    } A ${rOuter} ${rOuter} 0 0 1 ${cx + rOuter * Math.cos((160 * Math.PI) / 180)} ${
                      cy + rOuter * Math.sin((160 * Math.PI) / 180)
                    }`}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Collimated Fan Beam from Active Focal Spot */}
                  <polygon
                    points={`${ebctSpotX},${ebctSpotY} ${ebctDetLeftX},${ebctDetLeftY} ${ebctDetRightX},${ebctDetRightY}`}
                    fill="rgba(56,189,248,0.18)"
                    stroke="#38BDF8"
                    strokeWidth="1.2"
                  />
                  {/* Active Swept Electron Beam Focal Spot */}
                  <circle cx={ebctSpotX} cy={ebctSpotY} r="7" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="2" />
                  <text x={cx} y="246" fill="#FBBF24" fontSize="10" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                    SEMICIRCULAR TUNGSTEN ANODE (ELECTRONIC SWEEP)
                  </text>
                  <text x={cx} y="19" fill="#34D399" fontSize="10" textAnchor="middle" fontFamily="IBM Plex Mono, monospace">
                    STATIONARY DETECTOR RING
                  </text>
                </>
              )}

              {/* 1st Generation: Single Pencil Beam + Single Translating Detector */}
              {gen === '1st' && (
                <>
                  <line
                    x1={tSrcX}
                    y1={tSrcY}
                    x2={tOppX}
                    y2={tOppY}
                    stroke="#38BDF8"
                    strokeWidth="3.5"
                    strokeOpacity="0.9"
                  />
                  <circle cx={tSrcX} cy={tSrcY} r="8" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.8" />
                  <rect
                    x={tOppX - 7}
                    y={tOppY - 7}
                    width="14"
                    height="14"
                    rx="3"
                    fill="#10B981"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                </>
              )}

              {/* 2nd Generation: Narrow Fan Beam + Multiple Translating Detectors */}
              {gen === '2nd' && (
                <>
                  <polygon
                    points={`${tSrcX},${tSrcY} ${tOppX + perpX * 22},${tOppY + perpY * 22} ${
                      tOppX - perpX * 22
                    },${tOppY - perpY * 22}`}
                    fill="rgba(56,189,248,0.22)"
                    stroke="#38BDF8"
                    strokeWidth="1.3"
                  />
                  <line
                    x1={tOppX + perpX * 24}
                    y1={tOppY + perpY * 24}
                    x2={tOppX - perpX * 24}
                    y2={tOppY - perpY * 24}
                    stroke="#10B981"
                    strokeWidth="6"
                    strokeDasharray="5 2"
                  />
                  <circle cx={tSrcX} cy={tSrcY} r="8" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.8" />
                </>
              )}

              {/* 3rd Generation: Wide Fan Beam + Curved Rotating Detector Arc */}
              {gen === '3rd' && (
                <>
                  <polygon
                    points={`${srcX},${srcY} ${fanL_X},${fanL_Y} ${fanR_X},${fanR_Y}`}
                    fill="rgba(56,189,248,0.18)"
                    stroke="#38BDF8"
                    strokeWidth="1.3"
                  />
                  <path
                    d={`M ${fanL_X} ${fanL_Y} A ${rOuter} ${rOuter} 0 0 1 ${fanR_X} ${fanR_Y}`}
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="7"
                    strokeDasharray="6 3"
                  />
                  <circle cx={srcX} cy={srcY} r="8" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.8" />
                </>
              )}

              {/* 4th Generation: Rotating X-Ray Source + Wide Fan Beam onto Stationary Ring */}
              {gen === '4th' && (
                <>
                  <polygon
                    points={`${srcX},${srcY} ${cx + (rOuter + 10) * Math.cos(fanLeftRad)},${
                      cy + (rOuter + 10) * Math.sin(fanLeftRad)
                    } ${cx + (rOuter + 10) * Math.cos(fanRightRad)},${
                      cy + (rOuter + 10) * Math.sin(fanRightRad)
                    }`}
                    fill="rgba(56,189,248,0.18)"
                    stroke="#38BDF8"
                    strokeWidth="1.3"
                  />
                  <circle cx={srcX} cy={srcY} r="8" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.8" />
                </>
              )}

              {/* Center Isocenter Crosshair */}
              <circle cx={cx} cy={cy} r="2.5" fill="#F8FAFC" />
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-num text-slate-400" dir="ltr">
            <span>BLUE = X-RAY SOURCE / BEAM</span>
            <span>GREEN = DETECTORS</span>
            {gen === '5th' && <span className="text-amber-400">AMBER = TUNGSTEN TARGET ARC</span>}
          </div>
        </div>

        {/* Right Controls & Specifications Deck (5 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div>
              <h4 className="text-base font-bold text-slate-950 dark:text-white">{active.titleAr}</h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {active.summaryAr}
              </p>
            </div>

            {/* Interactive Controls */}
            <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
                    {gen === '5th' ? (
                      <Zap className="w-3.5 h-3.5 text-amber-500" />
                    ) : (
                      <Sliders className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-400" />
                    )}
                    <span>{gen === '5th' ? 'موضع مسح حزمة الإلكترونات' : 'زاوية الدوران حول المركز'}</span>
                  </span>
                  <span className="font-mono-num font-bold text-[#0284C7] dark:text-sky-400" dir="ltr">
                    {gen === '5th' ? `${Math.round(ebctDeg)}° Arc` : `${angleDeg}°`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={gen === '1st' ? 180 : 360}
                  value={Math.min(angleDeg, gen === '1st' ? 180 : 360)}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  className="w-full accent-[#0284C7] cursor-pointer"
                  aria-label="زاوية الدوران"
                />
              </div>

              {(gen === '1st' || gen === '2nd') && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      الإزاحة الخطية (Translation)
                    </span>
                    <span className="font-mono-num font-bold text-emerald-600 dark:text-emerald-400" dir="ltr">
                      {translateOffset} mm
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-40}
                    max={40}
                    value={translateOffset}
                    onChange={(e) => setTranslateOffset(Number(e.target.value))}
                    className="w-full accent-[#0284C7] cursor-pointer"
                    aria-label="الإزاحة الخطية"
                  />
                </div>
              )}
            </div>

            {/* Key Specifications Grid */}
            <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <dt className="text-slate-500 dark:text-slate-400">الحركة (Motion)</dt>
                <dd className="font-latin font-semibold text-slate-900 dark:text-slate-100 mt-0.5" dir="ltr">
                  {active.motionEn}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">نوع الحزمة (Beam)</dt>
                <dd className="font-latin font-semibold text-slate-900 dark:text-slate-100 mt-0.5" dir="ltr">
                  {active.beamEn}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">الكواشف (Detectors)</dt>
                <dd className="font-latin font-semibold text-slate-900 dark:text-slate-100 mt-0.5" dir="ltr">
                  {active.detectorsEn}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400">زمن المسح (Scan Time)</dt>
                <dd className="font-mono-num font-semibold text-[#0284C7] dark:text-sky-400 mt-0.5" dir="ltr">
                  {active.scanTimeEn}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800 px-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
            <strong className="text-[#0284C7] dark:text-sky-400">نقطة وزارية مهمّة: </strong>
            {active.examNoteAr}
          </div>
        </div>
      </div>
    </section>
  );
}
