// LYÆUS — ornamental SVG system: a vine/laurel divider, a thyrsus mark,
// and the house monogram (Λ inside a circle — lambda for LYÆUS, a vessel
// for the grove). Kept as crisp gold linework; never decorative clutter.

export function Monogram({ size = 40, className = "" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="LYÆUS monogram"
    >
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
      {/* Lambda / chalice */}
      <path d="M34 70 L50 30 L66 70" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M42 56 L58 56" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* grape/seed dot */}
      <circle cx="50" cy="24" r="2.4" fill="currentColor" />
    </svg>
  );
}

// Vine divider — a slow horizontal flourish for section breaks.
export function VineDivider({ className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="rule-gold w-16 sm:w-28" />
      <svg viewBox="0 0 120 24" width="120" height="24" className="text-gold">
        <path
          d="M2 12 C 20 12, 24 4, 40 12 C 56 20, 64 4, 80 12 C 96 20, 100 12, 118 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.9"
        />
        <circle cx="40" cy="12" r="2" fill="currentColor" />
        <circle cx="80" cy="12" r="2" fill="currentColor" />
        <path d="M60 12 l-4 -7 M60 12 l4 -7 M60 12 l0 -8" stroke="currentColor" strokeWidth="0.9" />
      </svg>
      <span className="rule-gold w-16 sm:w-28" />
    </div>
  );
}

// A small laurel sprig used as a list/section marker.
export function LaurelMark({ size = 28, className = "" }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} aria-hidden="true">
      <path d="M20 36 L20 8" stroke="currentColor" strokeWidth="1" />
      {[10, 16, 22, 28].map((y, i) => (
        <g key={i}>
          <path d={`M20 ${y} q -8 -3 -11 -9`} fill="none" stroke="currentColor" strokeWidth="1" />
          <path d={`M20 ${y} q 8 -3 11 -9`} fill="none" stroke="currentColor" strokeWidth="1" />
        </g>
      ))}
      <circle cx="20" cy="6" r="2" fill="currentColor" />
    </svg>
  );
}
