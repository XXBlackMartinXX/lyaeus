import ScrollReveal from "./ScrollReveal.jsx";
import { craftsmanship } from "../data/site.js";
import { VineDivider } from "./Ornament.jsx";

export default function Craftsmanship() {
  return (
    <section className="relative bg-umber grain py-24 sm:py-32">
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        <ScrollReveal className="text-center mb-14">
          <p className="eyebrow text-gold/80">The Perfumer's Ritual</p>
          <h2 className="display text-4xl sm:text-6xl text-ivory mt-4">Made slowly, in small batch.</h2>
          <VineDivider className="mt-8" />
        </ScrollReveal>
        <div className="grid gap-px md:grid-cols-3 border border-gold/10 bg-gold/[0.08]">
          {craftsmanship.map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 0.1}>
              <div className="bg-umber h-full px-8 py-10 md:px-10">
                <span className="display text-5xl text-gold/30">{String(i + 1).padStart(2, "0")}</span>
                <div className="rule-gold mt-4 mb-5 max-w-[50%]" />
                <h3 className="display text-2xl text-ivory">{c.title}</h3>
                <p className="font-serif text-ivory/65 leading-relaxed mt-4">{c.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
