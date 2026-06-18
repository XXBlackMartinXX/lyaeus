import Hero from "../components/Hero.jsx";
import BrandIntro from "../components/BrandIntro.jsx";
import FeaturedFragrances from "../components/FeaturedFragrances.jsx";
import MythologySection from "../components/MythologySection.jsx";
import EditorialImageBlock from "../components/EditorialImageBlock.jsx";
import Craftsmanship from "../components/Craftsmanship.jsx";
import RitualStory from "../components/RitualStory.jsx";
import NewsletterInvite from "../components/NewsletterInvite.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { VineDivider } from "../components/Ornament.jsx";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <FeaturedFragrances />
      <MythologySection />

      {/* Editorial: collection-as-chapters teaser */}
      <section className="bg-ink grain py-24 sm:py-32">
        <div className="mx-auto max-w-editorial px-5 sm:px-8">
          <EditorialImageBlock
            eyebrow="The Collection · Chapters of the Revel"
            title="Six offerings, read as one myth."
            body={[
              "The house is composed as a single story told in six registers — from the green hush of the grove to the wine-dark heart of the feast, to the grey smoke that ends it.",
              "Each fragrance is a chapter. Worn together over a season, they trace the whole arc of the Bacchanal.",
            ]}
            src="/assets/painting-cherub-golden.jpg"
            canvas="canvas-dusk"
            shape="arch"
            imageAlt="A cherub crowned in flowers, gazing upward — detail from a Bacchanal"
          >
            <Link
              to="/collection"
              className="inline-block mt-6 border border-gold/50 text-goldlight eyebrow px-8 py-4 hover:bg-gold/10 transition-colors duration-500"
            >
              Walk the Collection
            </Link>
          </EditorialImageBlock>
        </div>
      </section>

      <Craftsmanship />

      {/* Visual editorial — marble / drapery detail strip */}
      <section className="bg-ink grain pb-24 sm:pb-32">
        <div className="mx-auto max-w-editorial px-5 sm:px-8">
          <EditorialImageBlock
            reverse
            eyebrow="Editorial · The Material World"
            title="Marble, drapery, and golden light."
            body={[
              "We treat the old masters as a moodboard, not a costume. The crack of aged varnish, the cool of carved stone, the blue of lapis drapery, the warmth of a single candle — these are the materials the fragrances are built to match.",
            ]}
            src="/assets/painting-marble-skin.jpg"
            canvas="canvas-marble"
            shape="medallion"
            imageAlt="Marble-cool skin and drapery, an old-master detail"
          />
        </div>
      </section>

      <RitualStory compact />

      {/* Featured single offering — Liber spotlight, full-bleed wine canvas */}
      <section className="relative canvas-wine grain vignette overflow-hidden py-40 sm:py-52 text-center">
        {/* Dark scrim for legibility */}
        <div className="absolute inset-0 bg-ink/50" />
        {/* Gold inner frame */}
        <div
          className="pointer-events-none absolute inset-[28px] sm:inset-[44px] border border-gold/20"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-2xl px-8">
          <ScrollReveal>
            <p className="eyebrow text-goldlight/70">The House Begins Here</p>
            <h2 className="display text-[4.5rem] sm:text-8xl text-gilt mt-5 tracking-[0.18em] pl-[0.18em] leading-none">
              LIBER
            </h2>
            <VineDivider className="my-8" />
            <p className="font-serif italic text-ivory/80 text-xl sm:text-2xl leading-relaxed">
              &ldquo;Poured from the krater at the hour the torches are lit.&rdquo;
            </p>
            <p className="font-serif text-ivory/60 text-lg leading-relaxed mt-5 max-w-md mx-auto">
              Black fig and vintage wine over oud and tobacco leather &mdash; the vine made flesh.
            </p>
            <Link
              to="/fragrance/liber"
              className="inline-block mt-10 bg-gold text-ink eyebrow px-10 py-4 hover:bg-goldlight transition-colors duration-500"
            >
              Discover Liber
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <NewsletterInvite />
    </>
  );
}
