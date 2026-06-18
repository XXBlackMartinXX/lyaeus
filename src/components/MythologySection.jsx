import { Link } from "react-router-dom";
import ImageFrame from "./ImageFrame.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import { LaurelMark, VineDivider } from "./Ornament.jsx";

const pillars = [
  { word: "The Grove", text: "Nysa — the hidden wood that raised the god. Cool shade, old resin, growing things." },
  { word: "The Wine", text: "Poured on warm stone as an offering. The vine made flesh; the loosening of the careful self." },
  { word: "The Smoke", text: "Frankincense and myrrh rising from the altar — the visible shape of a prayer." },
];

// Full-bleed dark mythology section over a painterly Bacchanal ground.
export default function MythologySection() {
  return (
    <section className="relative isolate overflow-hidden py-28 sm:py-40">
      <div className="absolute inset-0 -z-10">
        <ImageFrame
          src="/assets/painting-bacchanal-wide.jpg"
          canvas="canvas-bacchanal"
          alt="A sacred grove at dusk, the revel gathering"
          overlay="strong"
          className="h-full w-full !rounded-none"
        />
        <div className="absolute inset-0 bg-ink/55" />
      </div>

      <div className="mx-auto max-w-4xl px-6 text-center">
        <ScrollReveal>
          <LaurelMark size={36} className="text-gold mx-auto mb-5" />
          <p className="eyebrow text-goldlight/90">The World of the House</p>
          <h2 className="display text-4xl sm:text-7xl text-ivory mt-4 leading-tight">
            We compose in the register of myth.
          </h2>
          <VineDivider className="my-10" />
          <p className="font-serif text-ivory/80 text-lg sm:text-2xl leading-relaxed">
            The Bacchanal was never mere excess. It was a rite — a sanctioned hour when
            mortals stepped close to the divine through wine, music, and the dark. Each
            LYÆUS fragrance is a relic of that hour, carried out of the grove and onto the skin.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid gap-px sm:grid-cols-3 border border-gold/15 bg-gold/10">
          {pillars.map((p, i) => (
            <ScrollReveal key={p.word} delay={i * 0.12}>
              <div className="bg-ink/70 p-8 sm:p-10 h-full">
                <span className="eyebrow text-gold/35">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display text-3xl text-goldlight mt-3">{p.word}</h3>
                <div className="rule-gold mt-4 mb-4 max-w-[40%]" />
                <p className="font-serif text-ivory/70 leading-relaxed">{p.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <Link
            to="/about"
            className="inline-block mt-14 border border-gold/50 text-goldlight eyebrow px-9 py-4 hover:bg-gold/10 transition-colors duration-500"
          >
            Read the Mythology
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
