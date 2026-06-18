import EditorialImageBlock from "../components/EditorialImageBlock.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { VineDivider, Monogram } from "../components/Ornament.jsx";
import { manifesto } from "../data/site.js";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <header className="relative pt-36 pb-20 text-center grain canvas-bacchanal vignette overflow-hidden">
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <Monogram size={52} className="text-gold mx-auto" />
            <p className="eyebrow text-goldlight/90 mt-5">The Mythology of the House</p>
            <h1 className="display text-5xl sm:text-7xl text-gilt mt-4">Enter the Grove</h1>
            <VineDivider className="my-8" />
            <p className="font-serif italic text-ivory/85 text-2xl leading-relaxed">
              "{manifesto.body[0]}"
            </p>
          </ScrollReveal>
        </div>
      </header>

      <section className="bg-ink grain py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          {manifesto.body.slice(1).map((p, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <p className="font-serif text-ivory/80 text-xl leading-relaxed mb-6">{p}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-umber grain py-20">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-24">
          <EditorialImageBlock
            eyebrow="On the Name"
            title="LYÆUS — the loosener."
            body={[
              "Among the many names of the god of the vine, Lyaeus was the gentlest and the most dangerous: he who unbinds. Not the god of drunkenness, but of release — the falling-away of the careful, guarded self, and the stepping-forward of the true one.",
              "It is the exact register a perfume should work in. Worn well, a fragrance does not announce; it loosens. It lets something truer rise to the surface.",
            ]}
            src="/assets/painting-cherub-golden.jpg"
            canvas="canvas-dusk"
            shape="medallion"
            imageAlt="A flower-crowned figure gazing upward"
          />
          <EditorialImageBlock
            reverse
            eyebrow="On the Bacchanal"
            title="A rite, not a riot."
            body={[
              "To the ancient world, the Bacchanal was sacred theatre: a sanctioned hour when the ordinary order was suspended and mortals stepped briefly into the company of the god. Satyrs and nymphs, marble and torchlight, wine poured on warm stone.",
              "We take that hour as our entire subject. Every composition is a relic of it, carried out of the grove and made wearable.",
            ]}
            src="/assets/painting-satyr-revel.jpg"
            canvas="canvas-grove"
            shape="arch"
            imageAlt="Satyrs and figures at the revel"
          />
        </div>
      </section>

      <section className="bg-ink grain py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <ScrollReveal>
            <p className="eyebrow text-gold/80">The House Promise</p>
            <h2 className="display text-4xl sm:text-5xl text-ivory mt-4">
              That pleasure, taken seriously, is a form of devotion.
            </h2>
            <VineDivider className="my-8" />
            <Link to="/collection" className="inline-block bg-gold text-ink eyebrow px-9 py-4 hover:bg-goldlight transition-colors duration-500">
              Enter the Collection
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
