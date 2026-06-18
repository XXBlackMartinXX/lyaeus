import CollectionGrid from "../components/CollectionGrid.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { VineDivider } from "../components/Ornament.jsx";
import { Link } from "react-router-dom";

export default function Collection() {
  return (
    <>
      <header className="relative pt-36 pb-16 text-center grain canvas-dusk vignette overflow-hidden">
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <p className="eyebrow text-goldlight/90">The Pantheon · Six Offerings</p>
            <h1 className="display text-5xl sm:text-7xl text-gilt mt-4">The Collection</h1>
            <VineDivider className="my-8" />
            <p className="font-serif italic text-ivory/80 text-xl">
              Six compositions, each a relic carried out of the grove. Choose the god
              you will keep — or take all six in the Discovery Set.
            </p>
          </ScrollReveal>
        </div>
      </header>

      <section className="bg-ink grain py-20">
        <div className="mx-auto max-w-editorial px-5 sm:px-8">
          <CollectionGrid />

          <ScrollReveal className="text-center mt-20">
            <p className="font-serif italic text-ivory/60 text-lg">
              Undecided? Begin with the whole pantheon.
            </p>
            <Link
              to="/discovery"
              className="inline-block mt-5 bg-gold text-ink eyebrow px-9 py-4 hover:bg-goldlight transition-colors duration-500"
            >
              The Six Offerings — Discovery Set · $95
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
