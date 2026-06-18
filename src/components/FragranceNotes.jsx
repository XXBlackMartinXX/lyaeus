import { VineDivider } from "./Ornament.jsx";

// The note pyramid, rendered as three descending registers —
// procession (top), feast (heart), altar (base).
const tiers = [
  { key: "top", label: "The Procession · Top", w: "max-w-xs" },
  { key: "heart", label: "The Feast · Heart", w: "max-w-md" },
  { key: "base", label: "The Altar · Base", w: "max-w-2xl" },
];

export default function FragranceNotes({ notes, accent = "#B0894C" }) {
  return (
    <div className="flex flex-col items-center text-center">
      {tiers.map((t, i) => (
        <div key={t.key} className={`w-full ${t.w} py-6`}>
          <p className="eyebrow text-gold/70 mb-3" style={{ color: accent }}>
            {t.label}
          </p>
          <ul className="flex flex-wrap justify-center gap-x-2 gap-y-1">
            {notes[t.key].map((n, idx) => (
              <li key={n} className="font-serif text-ivory/85 text-lg sm:text-xl">
                {n}
                {idx < notes[t.key].length - 1 && (
                  <span className="text-gold/50 mx-2" aria-hidden="true">·</span>
                )}
              </li>
            ))}
          </ul>
          {i < tiers.length - 1 && <VineDivider className="mt-6 opacity-60" />}
        </div>
      ))}
    </div>
  );
}
