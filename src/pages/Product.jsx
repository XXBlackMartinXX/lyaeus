import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { getFragrance, fragrances } from "../data/fragrances.js";
import { useCart } from "../context/CartContext.jsx";
import ImageFrame from "../components/ImageFrame.jsx";
import FragranceNotes from "../components/FragranceNotes.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { VineDivider, LaurelMark } from "../components/Ornament.jsx";

export default function Product() {
  const { id } = useParams();
  const f = getFragrance(id);
  const { add } = useCart();
  const [sizeIdx, setSizeIdx] = useState(f ? f.prices.length - 2 : 0);

  if (!f) return <Navigate to="/collection" replace />;

  const price = f.prices[sizeIdx];
  const related = fragrances.filter((x) => x.id !== f.id).slice(0, 3);

  const addToCart = () =>
    add({
      id: f.id,
      name: f.name,
      size: price.size,
      label: price.label,
      price: price.price,
      canvas: f.canvas,
    });

  return (
    <>
      {/* Cinematic image + buy column */}
      <section className="relative pt-28 pb-16 lg:pt-32">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 grid gap-10 lg:gap-16 lg:grid-cols-2">
          <ScrollReveal>
            <div className="lg:sticky lg:top-28">
              <ImageFrame
                src={f.image}
                canvas={f.canvas}
                shape="arch"
                alt={`${f.name} — ${f.family}`}
                overlay="soft"
                className="aspect-[3/4]"
              >
                <div className="flex h-full items-end justify-center p-8">
                  <span className="eyebrow text-ivory/70">{f.concentration}</span>
                </div>
              </ImageFrame>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="max-w-lg">
              <Link to="/collection" className="eyebrow text-ivory/50 link-quiet">← The Collection</Link>
              <div className="mt-5 flex items-center gap-3">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: f.accent }} />
                <p className="eyebrow text-gold/80">{f.mood.join(" · ")}</p>
              </div>
              <h1 className="display text-6xl sm:text-7xl text-ivory mt-3 tracking-[0.1em]">{f.name}</h1>
              <p className="font-serif italic text-ivory/60 text-xl mt-2">{f.subtitle}</p>
              <p className="eyebrow text-gold/70 mt-4">{f.family}</p>

              <p className="font-serif text-ivory/80 text-lg leading-relaxed mt-7">{f.hero}</p>

              {/* size selector */}
              <fieldset className="mt-9">
                <legend className="eyebrow text-ivory/50 mb-3">Select the vessel</legend>
                <div className="flex flex-wrap gap-3">
                  {f.prices.map((p, i) => (
                    <button
                      key={p.size}
                      onClick={() => setSizeIdx(i)}
                      className={`border px-5 py-3 text-left transition-colors duration-300 ${
                        i === sizeIdx
                          ? "border-gold bg-gold/10 text-goldlight"
                          : "border-gold/25 text-ivory/70 hover:border-gold/60"
                      }`}
                      aria-pressed={i === sizeIdx}
                    >
                      <span className="block font-serif text-lg">{p.size}</span>
                      <span className="block eyebrow text-[0.6rem] mt-1 opacity-70">{p.label} · ${p.price}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="mt-8 flex items-center gap-6">
                <span className="display text-4xl text-gilt">${price.price}</span>
                <button
                  onClick={addToCart}
                  className="flex-1 bg-gold text-ink eyebrow py-4 hover:bg-goldlight transition-colors duration-500"
                >
                  Add to the Offering
                </button>
              </div>

              <p className="font-serif text-sm text-ivory/45 mt-4 leading-relaxed">
                Complimentary shipping, hand-wrapped in parchment. A 2 ml vial of a second
                composition accompanies every order.
              </p>

              <VineDivider className="my-9" />
              <p className="font-serif text-ivory/75 leading-relaxed">{f.description}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* The myth */}
      <section className="bg-umber grain py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <ScrollReveal>
            <LaurelMark size={32} className="text-gold mx-auto mb-4" />
            <p className="eyebrow text-gold/80">The Myth</p>
            <h2 className="display text-4xl sm:text-5xl text-ivory mt-4">{f.subtitle}</h2>
            <VineDivider className="my-8" />
            <p className="font-serif text-ivory/80 text-xl leading-relaxed">{f.myth}</p>
            <p className="font-serif italic text-goldlight/90 text-lg mt-6">"{f.poem}"</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Notes pyramid */}
      <section className="bg-ink grain py-24">
        <div className="mx-auto max-w-editorial px-6">
          <ScrollReveal className="text-center mb-12">
            <p className="eyebrow text-gold/80">The Composition</p>
            <h2 className="display text-4xl sm:text-5xl text-ivory mt-3">An offering in three registers</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <FragranceNotes notes={f.notes} accent={f.accent} />
          </ScrollReveal>
        </div>
      </section>

      {/* Ritual of wearing this scent */}
      <section className="bg-umberlight grain py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <ScrollReveal>
            <p className="eyebrow text-gold/80">The Ritual of Wearing</p>
            <h2 className="display text-3xl sm:text-4xl text-ivory mt-3">How to wear {f.name}</h2>
            <div className="rule-gold mt-6 mb-6 max-w-[30%] mx-auto" />
            <p className="font-serif text-ivory/75 text-lg leading-relaxed">
              Place — do not spray — at the throat and inner wrist. Let it open for a slow
              minute before you judge it. {f.name} belongs to{" "}
              {f.mood[2]?.toLowerCase() || "the evening"} hours; wear it close, and let
              your warmth carry it.
            </p>
            <Link to="/ritual" className="inline-block eyebrow text-goldlight link-quiet mt-7">
              The full ritual guide →
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Related */}
      <section className="bg-ink grain py-24">
        <div className="mx-auto max-w-editorial px-5 sm:px-8">
          <ScrollReveal className="text-center mb-12">
            <p className="eyebrow text-gold/80">Continue the Revel</p>
            <h2 className="display text-4xl text-ivory mt-3">Other Offerings</h2>
          </ScrollReveal>
          <div className="grid gap-10 sm:gap-12 md:grid-cols-3">
            {related.map((r, i) => (
              <ScrollReveal key={r.id} delay={i * 0.1}>
                <ProductCard f={r} index={i} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
