interface CtSchematicMotifProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function CtSchematicMotif({ className = 'w-24 h-24', variant = 'light' }: CtSchematicMotifProps) {
  const ringStroke = variant === 'dark' ? '#38BDF8' : '#0284C7';
  const gridStroke = variant === 'dark' ? '#334155' : '#CBD5E1';
  const bodyStroke = variant === 'dark' ? '#94A3B8' : '#475569';
  const beamFill = variant === 'dark' ? 'rgba(56, 189, 248, 0.14)' : 'rgba(2, 132, 199, 0.10)';

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer CT Gantry Ring */}
      <circle cx="90" cy="90" r="82" stroke={gridStroke} strokeWidth="1.25" strokeDasharray="4 4" />
      <circle cx="90" cy="90" r="68" stroke={ringStroke} strokeWidth="1.75" strokeOpacity="0.65" />
      <circle cx="90" cy="90" r="54" stroke={gridStroke} strokeWidth="1" />

      {/* X-Ray Fan Beam Projection */}
      <path d="M90 24 L42 132 A66 66 0 0 0 138 132 Z" fill={beamFill} />
      <line x1="90" y1="24" x2="45" y2="128" stroke={ringStroke} strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />
      <line x1="90" y1="24" x2="135" y2="128" stroke={ringStroke} strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />

      {/* X-Ray Source Tube Housing (Top) */}
      <rect x="78" y="14" width="24" height="12" rx="3" fill={ringStroke} />
      <circle cx="90" cy="24" r="3" fill={variant === 'dark' ? '#0F172A' : '#FFFFFF'} />

      {/* Axial Cross-Sectional Slice Anatomy Schematic (Center) */}
      <ellipse cx="90" cy="92" rx="34" ry="26" stroke={bodyStroke} strokeWidth="1.5" />
      <ellipse cx="77" cy="91" rx="9" ry="13" stroke={bodyStroke} strokeWidth="1.1" strokeOpacity="0.7" />
      <ellipse cx="103" cy="91" rx="9" ry="13" stroke={bodyStroke} strokeWidth="1.1" strokeOpacity="0.7" />
      <circle cx="90" cy="103" r="4.5" stroke={ringStroke} strokeWidth="1.4" />
      <circle cx="90" cy="86" r="2.2" fill={ringStroke} />

      {/* Crosshair Axis Guides */}
      <line x1="90" y1="54" x2="90" y2="128" stroke={gridStroke} strokeWidth="0.9" strokeOpacity="0.8" />
      <line x1="52" y1="92" x2="128" y2="92" stroke={gridStroke} strokeWidth="0.9" strokeOpacity="0.8" />

      {/* Detector Array Arc (Bottom) */}
      <path
        d="M44 132 A64 64 0 0 0 136 132"
        stroke={ringStroke}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="6 4"
      />
    </svg>
  );
}
