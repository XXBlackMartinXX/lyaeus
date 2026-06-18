import { Link } from "react-router-dom";
import { featured } from "../data/fragrances.js";
import ProductCard from "./ProductCard.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import { VineDivider } from "./Ornament.jsx";

export default function FeaturedFragrances() {
  return (
    <section className="relative bg-umber grain py-24 sm:py-32">
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="eyebrow text-gold/80">The Opening Triad</p>
          <h2 className="display text-4xl sm:text-6xl text-ivory mt-4">
            LIBER · ARIADNE · THYRSUS
          </h2>
          <VineDivider className="my-7" />
          <p className="font-serif italic text-ivory/60 max-w-xl mx-auto">
            The vine, the crowned bride, and the wild dance — where the house begins.
          </p>
        </ScrollReveal>

        <div className="grid gap-10 sm:gap-12 md:grid-cols-3">
          {featured.map((f, i) => (
            <ScrollReveal key={f.id} delay={i * 0.12}>
              <ProductCard f={f} index={i} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-16">
          <Link to="/collection" className="eyebrow text-goldlight link-quiet">
            See all six compositions →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
