import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import ImageFrame from "./ImageFrame.jsx";
import { VineDivider } from "./Ornament.jsx";

// Running text items for the hero marquee strip
const STRIP = [
  "LIBER", "·", "ARIADNE", "·", "THYRSUS", "·", "NYSA", "·", "ORACVLVM", "·", "MELISSA",
  "·", "Wine-dark, golden, immortal", "·", "Perfume composed as an offering", "·",
  "Enter the grove", "·", "The vine made flesh", "·", "The loosener", "·",
  "Six offerings, one myth", "·", "Maison de Parfum · MMXXV", "·",
];

export default function Hero() {
  const { scrollY } = useScroll();
  const groundY = useTransform(scrollY, [0, 600], [0, 120]);
  const textY   = useTransform(scrollY, [0, 600], [0, 55]);
  const fade    = useTransform(scrollY, [0, 440], [1, 0]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative h-[100svh] min-h-[660px] w-full overflow-hidden">

      {/* Parallax painterly ground / image slot */}
      <motion.div style={{ y: groundY }} className="absolute inset-0 scale-110">
        <ImageFrame
          src="/assets/painting-bacchanal-hero.jpg"
          canvas="canvas-bacchanal"
          shape="rect"
          alt="A Bacchanalian feast at dusk — satyrs, nymphs, wine and torchlight"
          overlay="strong"
          className="h-full w-full !rounded-none"
        />
      </motion.div>

      {/* Candlelight glow */}
      <div className="candle pointer-events-none absolute inset-0 bg-[radial-gradient(62%_52%_at_50%_26%,rgba(217,188,126,0.22),transparent_72%)]" />

      {/* Bottom fade into page background */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

      {/* Left vertical annotation */}
      <div
        className="pointer-events-none absolute left-5 sm:left-8 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-3"
        aria-hidden="true"
      >
        <span
          className="eyebrow text-ivory/20 vertical-rl"
          style={{ letterSpacing: "0.34em", fontSize: "0.6rem" }}
        >
          MMXXV
        </span>
        <span
          style={{
            width: "1px",
            height: "56px",
            background: "linear-gradient(180deg, transparent, rgba(176,137,76,0.35), transparent)",
          }}
        />
      </div>

      {/* Right vertical annotation */}
      <div
        className="pointer-events-none absolute right-5 sm:right-8 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-3"
        aria-hidden="true"
      >
        <span
          className="eyebrow text-ivory/20 vertical-lr"
          style={{ letterSpacing: "0.34em", fontSize: "0.6rem" }}
        >
          MAISON DE PARFUM
        </span>
        <span
          style={{
            width: "1px",
            height: "56px",
            background: "linear-gradient(180deg, transparent, rgba(176,137,76,0.35), transparent)",
          }}
        />
      </div>

      {/* Main content — parallax + opacity fade out on scroll */}
      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="eyebrow text-goldlight/65"
        >
          Maison de Parfum · The Sacred Revel
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="display text-gilt mt-5 text-[5rem] sm:text-[8rem] lg:text-[11rem] tracking-[0.22em] pl-[0.22em] leading-none"
        >
          LYÆUS
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 1.4, delay: 0.85 }}
          className="w-full max-w-sm"
        >
          <VineDivider className="my-6" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.05 }}
          className="font-serif italic text-xl sm:text-2xl text-ivory/75 max-w-lg"
        >
          Born from the shadowed groves of ancient revels —{" "}
          <br className="hidden sm:block" />
          wine-dark, golden, and immortal.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.25 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            to="/collection"
            className="bg-gold text-ink eyebrow px-10 py-4 hover:bg-goldlight transition-colors duration-500"
          >
            Enter the Collection
          </Link>
          <Link
            to="/discovery"
            className="border border-gold/50 text-goldlight eyebrow px-10 py-4 hover:bg-gold/10 transition-colors duration-500"
          >
            The Discovery Set
          </Link>
        </motion.div>
      </motion.div>

      {/* Running marquee strip — collection names and taglines */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ delay: 2.1, duration: 1.4 }}
        className="absolute bottom-0 inset-x-0 z-10 pb-5"
        aria-hidden="true"
      >
        <div className="rule-gold mb-2.5" />
        <div className="marquee py-1">
          <div className="marquee-inner">
            {[...STRIP, ...STRIP].map((item, i) => (
              <span
                key={i}
                className={`eyebrow px-4 ${
                  item === "·" ? "text-gold/50" : "text-ivory/30"
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="rule-gold mt-2.5" />
      </motion.div>
    </section>
  );
}
