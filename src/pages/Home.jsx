import CinematicVideoHero from "../components/CinematicVideoHero.jsx";
import BrandIntro from "../components/BrandIntro.jsx";
import { EllipticalRevealSection } from "../components/EllipticalReveal.jsx";
import BottleOrbitCarousel from "../components/BottleOrbitCarousel.jsx";
import MissionStickyVideo from "../components/MissionStickyVideo.jsx";
import PinnedTabbedShowcase from "../components/PinnedTabbedShowcase.jsx";
import BentoCapabilitiesGrid from "../components/BentoCapabilitiesGrid.jsx";
import AnimatedDarkStatsChart from "../components/AnimatedDarkStatsChart.jsx";
import HorizontalVideoStoryRail from "../components/HorizontalVideoStoryRail.jsx";
import NewsletterInvite from "../components/NewsletterInvite.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { VineDivider } from "../components/Ornament.jsx";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* 1 */}
      <CinematicVideoHero />

      {/* 2 */}
      <BrandIntro />

      {/* 3 */}
      <EllipticalRevealSection />

      {/* 4 */}
      <BottleOrbitCarousel />

      {/* 5 */}
      <MissionStickyVideo />

      {/* 6 */}
      <PinnedTabbedShowcase />

      {/* 7 */}
      <BentoCapabilitiesGrid />

      {/* 8 */}
      <AnimatedDarkStatsChart />

      {/* 9 */}
      <HorizontalVideoStoryRail />

      {/* 10 — Liber spotlight */}
      <section className="relative canvas-wine grain vignette overflow-hidden py-40 sm:py-52 text-center">
        <div className="absolute inset-0 bg-ink/50" />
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

      {/* 11 */}
      <NewsletterInvite />
    </>
  );
}
