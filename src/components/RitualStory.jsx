import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal.jsx";
import { ritualSteps } from "../data/site.js";
import { LaurelMark } from "./Ornament.jsx";

// Collection-as-chapters / ritual storytelling. Numbered Roman steps
// in alternating editorial rhythm.
export default function RitualStory({ compact = false }) {
  const steps = compact ? ritualSteps.slice(0, 4) : ritualSteps;
  return (
    <section className="relative bg-ivory text-umber py-24 sm:py-32">
      <div className="mx-auto max-w-editorial px-5 sm:px-8">
        <ScrollReveal className="text-center mb-16">
          <LaurelMark size={34} className="text-wine mx-auto mb-4" />
          <p className="eyebrow text-wine/80">The Ritual of Wearing</p>
          <h2 className="display text-4xl sm:text-6xl text-umber mt-4">
            An extrait is not worn. It is offered.
          </h2>
        </ScrollReveal>

        <div className="grid gap-px sm:grid-cols-2 bg-umber/20 border border-umber/20">
          {steps.map((s, i) => (
            <ScrollReveal key={s.n} delay={i * 0.08}>
              <div className="bg-ivory h-full p-8 sm:p-10 md:p-12">
                <div className="flex items-baseline gap-4 mb-1">
                  <span className="display text-6xl text-wine/50 leading-none">{s.n}</span>
                  <h3 className="display text-3xl text-umber leading-tight">{s.title}</h3>
                </div>
                <div
                  className="mt-4 mb-4 max-w-[45%]"
                  style={{
                    height: "1px",
                    background: "linear-gradient(90deg, rgba(94,26,28,0.35), transparent)",
                  }}
                />
                <p className="font-serif text-umber/72 text-lg leading-relaxed">{s.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {compact && (
          <ScrollReveal className="text-center mt-12">
            <Link to="/ritual" className="eyebrow text-wine link-quiet">
              The full ritual & notes guide →
            </Link>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
