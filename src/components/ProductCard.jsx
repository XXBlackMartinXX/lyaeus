import { Link } from "react-router-dom";
import ImageFrame from "./ImageFrame.jsx";

const from = (p) => Math.min(...p.prices.map((x) => x.price));

// Collectible product card — feels like a plate in a museum catalogue.
export default function ProductCard({ f, index = 0 }) {
  return (
    <Link
      to={`/fragrance/${f.id}`}
      className="group block"
      aria-label={`${f.name} — ${f.subtitle}`}
    >
      <div className="relative">
        <ImageFrame
          src={f.image}
          canvas={f.canvas}
          shape="arch"
          alt={`${f.name}, ${f.family}`}
          overlay="soft"
          className="aspect-[3/4] transition-transform duration-[1200ms] ease-ritual group-hover:scale-[1.015]"
        >
          <div className="flex h-full flex-col justify-between p-6">
            <span className="eyebrow self-end text-goldlight/80">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <span
                className="inline-block h-2 w-2 rounded-full mb-3"
                style={{ backgroundColor: f.accent }}
                aria-hidden="true"
              />
              <p className="font-serif text-xs uppercase tracking-wide2 text-ivory/60">{f.mood.join(" · ")}</p>
            </div>
          </div>
        </ImageFrame>
      </div>

      <div className="mt-5 text-center pb-6 border-b border-gold/0 group-hover:border-gold/25 transition-colors duration-700">
        <h3 className="display text-3xl tracking-[0.16em] text-ivory group-hover:text-goldlight transition-colors duration-500">
          {f.name}
        </h3>
        <p className="font-serif italic text-ivory/55 mt-1">{f.subtitle}</p>
        <div className="rule-gold my-3 max-w-[40%] mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <p className="eyebrow text-gold/70">{f.family}</p>
        <p className="font-serif text-ivory/65 mt-2">from ${from(f)}</p>
      </div>
    </Link>
  );
}
