import { Link } from "react-router-dom";
import { nav } from "../data/site.js";
import { Monogram, VineDivider } from "./Ornament.jsx";

function ConstellationOverlay() {
  const stars = [
    { cx: 18,  cy: 22,  r: 1.4, delay: "0s"   },
    { cx: 30,  cy: 12,  r: 1.0, delay: "0.6s" },
    { cx: 44,  cy: 18,  r: 1.6, delay: "1.1s" },
    { cx: 56,  cy: 10,  r: 0.9, delay: "0.3s" },
    { cx: 68,  cy: 20,  r: 1.2, delay: "1.8s" },
    { cx: 78,  cy: 8,   r: 1.1, delay: "0.9s" },
    { cx: 88,  cy: 16,  r: 1.5, delay: "1.4s" },
    { cx: 52,  cy: 30,  r: 0.8, delay: "2.1s" },
    { cx: 35,  cy: 38,  r: 1.0, delay: "0.5s" },
    { cx: 65,  cy: 35,  r: 1.3, delay: "1.6s" },
    { cx: 14,  cy: 48,  r: 0.9, delay: "0.8s" },
    { cx: 82,  cy: 44,  r: 1.1, delay: "2.4s" },
  ];
  const lines = [[0,2],[2,4],[4,6],[6,1],[1,3],[3,5]];

  return (
    <svg
      viewBox="0 0 100 60"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      {lines.map(([a, b], i) => (
        <line
          key={i}
          x1={stars[a].cx} y1={stars[a].cy}
          x2={stars[b].cx} y2={stars[b].cy}
          stroke="rgba(176,137,76,0.12)"
          strokeWidth="0.4"
        />
      ))}
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.cx}
          cy={s.cy}
          r={s.r}
          fill="#D9BC7E"
          className="star-pulse"
          style={{ animationDelay: s.delay }}
        />
      ))}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative parchment-warm border-t border-gold/15 grain overflow-hidden">
      <ConstellationOverlay />

      <div className="relative z-10 mx-auto max-w-editorial px-5 sm:px-8 py-16">
        <div className="flex flex-col items-center text-center">
          <Monogram size={48} className="text-gold" />
          <p className="display text-gilt text-4xl tracking-[0.3em] pl-[0.3em] mt-3">LY&AElig;US</p>
          <p className="font-serif italic text-ivory/55 mt-2">Perfume composed as an offering.</p>
          <VineDivider className="my-8 w-full max-w-md" />
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 text-center sm:text-left">
          <div>
            <h3 className="eyebrow text-goldlight mb-4">The House</h3>
            <ul className="space-y-2 font-serif text-ivory/65">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="link-quiet hover:text-goldlight">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-goldlight mb-4">Care</h3>
            <ul className="space-y-2 font-serif text-ivory/65">
              <li><Link to="/ritual" className="link-quiet hover:text-goldlight">The Ritual of Wearing</Link></li>
              <li><Link to="/contact" className="link-quiet hover:text-goldlight">Private Consultation</Link></li>
              <li><Link to="/contact" className="link-quiet hover:text-goldlight">Shipping &amp; Returns</Link></li>
              <li><Link to="/contact" className="link-quiet hover:text-goldlight">Refill Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-goldlight mb-4">The Salon</h3>
            <ul className="space-y-2 font-serif text-ivory/65">
              <li>
                <a href="#" className="link-quiet hover:text-goldlight" aria-label="Instagram">Instagram</a>
              </li>
              <li><Link to="/" className="link-quiet hover:text-goldlight">The Private List</Link></li>
              <li><Link to="/contact" className="link-quiet hover:text-goldlight">Ateliers &amp; Stockists</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-goldlight mb-4">The House Word</h3>
            <p className="font-serif text-ivory/60 leading-relaxed text-sm">
              LY&AElig;US &mdash; &ldquo;the loosener.&rdquo; An epithet of the god of the vine,
              for the moment the careful self lets go.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 border-t border-gold/10 pt-6 sm:flex-row sm:justify-between">
          <p className="eyebrow text-ivory/35">&copy; MMXXV LY&AElig;US &middot; Maison de Parfum</p>
          <p className="eyebrow text-ivory/35">Wine-dark &middot; Golden &middot; Immortal</p>
        </div>
      </div>
    </footer>
  );
}
