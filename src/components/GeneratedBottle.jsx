// Procedural SVG perfume bottle — heavy-glass luxury aesthetic, color-coded per fragrance.
export default function GeneratedBottle({ fragrance, size = 180, className = "" }) {
  const { color, accent, name, id } = fragrance;
  const gradId = `btl-g-${id}`;
  const shimId = `btl-s-${id}`;
  const capId  = `btl-c-${id}`;

  return (
    <svg
      viewBox="0 0 68 160"
      width={size}
      height={Math.round(size * (160 / 68))}
      className={className}
      aria-label={`${name} perfume bottle`}
      role="img"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor={color.hex} stopOpacity="0.55" />
          <stop offset="42%"  stopColor={color.hex} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color.hex} stopOpacity="0.60" />
        </linearGradient>
        <linearGradient id={shimId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="white" stopOpacity="0.28" />
          <stop offset="20%"  stopColor="white" stopOpacity="0.06" />
          <stop offset="100%" stopColor="white" stopOpacity="0.00" />
        </linearGradient>
        <linearGradient id={capId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#E7D6AC" />
          <stop offset="100%" stopColor="#8a6a38" />
        </linearGradient>
      </defs>

      {/* Cap */}
      <rect x="18" y="6"  width="32" height="16" rx="2.5" fill={`url(#${capId})`} />
      <rect x="20" y="8"  width="28" height="12" rx="2"   fill={`url(#${capId})`} opacity="0.7" />
      <line x1="20" y1="11" x2="48" y2="11" stroke="#E7D6AC" strokeWidth="0.5" opacity="0.45" />

      {/* Neck */}
      <rect x="24" y="22" width="20" height="13" rx="1.5" fill={`url(#${gradId})`} />
      <line x1="24" y1="35" x2="44" y2="35" stroke={accent} strokeWidth="0.5" opacity="0.4" />

      {/* Body */}
      <rect x="8" y="35" width="52" height="104" rx="2.5" fill={`url(#${gradId})`} />
      <rect x="8" y="35" width="52" height="104" rx="2.5" fill={`url(#${shimId})`} />

      {/* Label band */}
      <rect x="8" y="70" width="52" height="28" fill="rgba(239,230,210,0.12)" />
      <line x1="8"  y1="70"  x2="60" y2="70"  stroke={accent} strokeWidth="0.6" opacity="0.5" />
      <line x1="8"  y1="98"  x2="60" y2="98"  stroke={accent} strokeWidth="0.6" opacity="0.5" />

      {/* Base weight */}
      <rect x="8" y="136" width="52" height="3" rx="1" fill={color.hex} opacity="0.5" />

      {/* Outer border */}
      <rect x="8" y="35" width="52" height="104" rx="2.5" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.3" />
    </svg>
  );
}
