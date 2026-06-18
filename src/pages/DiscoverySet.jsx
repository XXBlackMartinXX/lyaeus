import { Link } from "react-router-dom";
import { discoverySet } from "../data/fragrances.js";
import { useCart } from "../context/CartContext.jsx";
import ImageFrame from "../components/ImageFrame.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { VineDivider } from "../components/Ornament.jsx";

export default function DiscoverySet() {
  const { add } = useCart();
  const addSet = () =>
    add({
      id: discoverySet.id,
      name: "The Six Offerings",
      size: "6 × 2 ml",
      label: "Discovery Set",
      price: discoverySet.price,
      canvas: "canvas-bacchanal",
    });

  return (
    <section className="relative pt-28 pb-24">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 grid gap-12 lg:gap-16 lg:grid-cols-2 items-center">
        <ScrollReveal>
          <ImageFrame
            src={discoverySet.image}
            canvas="canvas-bacchanal"
            shape="arch"
            alt="The Six Offerings discovery set, altar vials in a parchment-lined case"
            overlay="soft"
            className="aspect-[4/5]"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="max-w-lg">
            <p className="eyebrow text-gold/80">An Invitation</p>
            <h1 className="display text-5xl sm:text-7xl text-gilt mt-3">The Six Offerings</h1>
            <p className="font-serif italic text-ivory/60 text-xl mt-2">Discovery Set</p>
            <VineDivider className="my-7" />
            <p className="font-serif text-ivory/80 text-lg leading-relaxed">{discoverySet.description}</p>

            <ul className="mt-8 divide-y divide-gold/10 border-y border-gold/10">
              {discoverySet.contents.map((c) => (
                <li key={c.id} className="flex items-baseline justify-between py-3">
                  <Link to={`/fragrance/${c.id}`} className="display text-2xl text-ivory hover:text-goldlight tracking-wide">
                    {c.name}
                  </Link>
                  <span className="font-serif italic text-ivory/50 text-sm text-right">{c.subtitle}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-6">
              <span className="display text-4xl text-gilt">${discoverySet.price}</span>
              <button
                onClick={addSet}
                className="flex-1 bg-gold text-ink eyebrow py-4 hover:bg-goldlight transition-colors duration-500"
              >
                Add the Set
              </button>
            </div>
            <p className="font-serif text-sm text-ivory/45 mt-4 leading-relaxed">
              Your ${discoverySet.appliedCredit} is credited in full toward any full bottle.
              Presented in a parchment-lined case with the ritual of each composition.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
