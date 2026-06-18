import RitualStory from "../components/RitualStory.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import ImageFrame from "../components/ImageFrame.jsx";
import { VineDivider, LaurelMark } from "../components/Ornament.jsx";
import { noteFamilies } from "../data/site.js";

export default function Ritual() {
  return (
    <>
      <header className="relative pt-36 pb-20 text-center grain canvas-grove vignette overflow-hidden">
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <LaurelMark size={40} className="text-goldlight mx-auto" />
            <p className="eyebrow text-goldlight/90 mt-4">The Ritual & The Notes</p>
            <h1 className="display text-5xl sm:text-7xl text-gilt mt-4">A Guide to Wearing Myth</h1>
            <VineDivider className="my-8" />
            <p className="font-serif italic text-ivory/85 text-xl">
              How to anoint, how to wait, and how to read the notes that build each offering.
            </p>
          </ScrollReveal>
        </div>
      </header>

      <RitualStory />

      {/* Notes guide — olfactive families */}
      <section className="bg-ink grain py-24">
        <div className="mx-auto max-w-editorial px-5 sm:px-8">
          <ScrollReveal className="text-center mb-16">
            <p className="eyebrow text-gold/80">The Note Families</p>
            <h2 className="display text-4xl sm:text-6xl text-ivory mt-4">The Palette of the House</h2>
            <p className="font-serif italic text-ivory/60 mt-4 max-w-xl mx-auto">
              Four registers the whole collection is composed from — the materials of the grove,
              the feast, and the altar.
            </p>
          </ScrollReveal>

          <div className="grid gap-8 sm:grid-cols-2">
            {noteFamilies.map((fam, i) => (
              <ScrollReveal key={fam.name} delay={(i % 2) * 0.1}>
                <article className="group relative overflow-hidden border border-gold/15">
                  <ImageFrame
                    src=""
                    canvas={fam.canvas}
                    alt=""
                    overlay="strong"
                    className="absolute inset-0 !rounded-none"
                  />
                  <div className="relative p-8 sm:p-10">
                    <h3 className="display text-3xl text-goldlight">{fam.name}</h3>
                    <p className="font-serif text-ivory/75 leading-relaxed mt-3">{fam.text}</p>
                    <div className="rule-gold my-5 max-w-[60%]" />
                    <p className="eyebrow text-ivory/60">{fam.notes.join(" · ")}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
