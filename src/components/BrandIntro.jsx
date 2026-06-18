import ScrollReveal from "./ScrollReveal.jsx";
import { VineDivider } from "./Ornament.jsx";
import { manifesto } from "../data/site.js";

export default function BrandIntro() {
  return (
    <section className="relative bg-ink grain py-28 sm:py-36">
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-14">
          <p className="eyebrow text-gold/70">{manifesto.eyebrow}</p>
          <h2 className="display text-4xl sm:text-6xl text-ivory mt-5">{manifesto.title}</h2>
          <VineDivider className="my-8" />
        </ScrollReveal>

        {/* Three-column editorial layout */}
        <div className="grid gap-px sm:grid-cols-3 border border-gold/10 bg-gold/[0.06]">
          {manifesto.body.map((p, i) => (
            <ScrollReveal key={i} delay={0.1 * i}>
              <div className="bg-ink h-full px-7 py-9 sm:px-9">
                <span className="eyebrow text-gold/30 block mb-4">{String(i + 1).padStart(2, "0")}</span>
                <p className="font-serif text-ivory/72 text-lg leading-relaxed">{p}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
