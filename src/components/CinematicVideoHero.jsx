import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import ImageFrame from "./ImageFrame.jsx";
import { VineDivider } from "./Ornament.jsx";

const STRIP = [
  "LIBER","·","ARIADNE","·","THYRSUS","·","NYSA","·","ORACVLVM","·","MELISSA",
  "·","Wine-dark, golden, immortal","·","Perfume composed as an offering","·",
  "Enter the grove","·","The vine made flesh","·","Six offerings, one myth","·",
  "Maison de Parfum · MMXXV","·",
];

function AlembicStill({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 320"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="#B0894C"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="90" cy="226" rx="72" ry="70" strokeWidth="1.2" opacity="0.7" />
      <ellipse cx="90" cy="226" rx="54" ry="52" strokeWidth="0.4" opacity="0.22" />
      <path d="M72,156 Q78,128 84,108 Q88,98 92,90" strokeWidth="1.1" opacity="0.65" />
      <path d="M108,156 Q102,128 96,108 Q92,98 92,90" strokeWidth="1.1" opacity="0.65" />
      <path d="M74,92 Q80,62 92,52 Q104,62 110,92 Z" strokeWidth="1.1" opacity="0.7" />
      <path d="M108,74 Q118,60 132,58" strokeWidth="1.0" opacity="0.65" />
      <path
        d="M132,58 C152,56 168,68 175,90 C182,112 178,150 172,178 C168,196 164,218 162,238"
        strokeWidth="1.0"
        opacity="0.60"
      />
      <path
        d="M140,60 C162,62 180,76 187,100 C194,124 190,160 184,188 C180,206 175,226 173,240"
        strokeWidth="0.6"
        opacity="0.28"
      />
      <ellipse cx="167" cy="256" rx="26" ry="26" strokeWidth="1.1" opacity="0.68" />
      <path d="M158,230 Q162,222 167,220 Q172,222 176,230" strokeWidth="1.0" opacity="0.6" />
      <path
        d="M163,228 C160,214 165,200 159,186"
        strokeWidth="0.8"
        opacity="0.45"
        className="vapor-wisp"
        style={{ animationDelay: "0s" }}
      />
      <path
        d="M168,226 C172,212 167,198 174,184"
        strokeWidth="0.7"
        opacity="0.35"
        className="vapor-wisp"
        style={{ animationDelay: "0.9s" }}
      />
      <path
        d="M160,230 C155,215 161,200 154,186"
        strokeWidth="0.6"
        opacity="0.30"
        className="vapor-wisp"
        style={{ animationDelay: "1.8s" }}
      />
      <ellipse cx="90" cy="296" rx="58" ry="8" strokeWidth="0.8" opacity="0.35" />
      <line x1="50"  y1="295" x2="50"  y2="260" strokeWidth="0.7" opacity="0.30" />
      <line x1="130" y1="295" x2="130" y2="260" strokeWidth="0.7" opacity="0.30" />
      <path d="M50,260 Q90,252 130,260" strokeWidth="0.7" opacity="0.28" />
      <path d="M28,240 Q20,232 14,220" strokeWidth="0.8" opacity="0.30" />
      <path d="M22,238 Q15,228 9,218" strokeWidth="0.8" opacity="0.25" />
    </svg>
  );
}

export default function CinematicVideoHero() {
  const { scrollY } = useScroll();
  const groundY = useTransform(scrollY, [0, 700], [0, 140]);
  const textY   = useTransform(scrollY, [0, 700], [0, 60]);
  const stillY  = useTransform(scrollY, [0, 700], [0, 80]);
  const fade    = useTransform(scrollY, [0, 480], [1, 0]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative h-[100svh] min-h-[680px] w-full overflow-hidden">
      <motion.div style={{ y: groundY }} className="absolute inset-0 scale-110">
        <ImageFrame
          src="/assets/painting-bacchanal-hero.jpg"
          canvas="canvas-bacchanal"
          shape="rect"
          alt="A Bacchanalian feast at dusk"
          overlay="strong"
          className="h-full w-full !rounded-none"
        />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(27,43,69,0.82) 0%, rgba(27,43,69,0.44) 28%, rgba(43,64,97,0.12) 55%, transparent 75%)",
        }}
      />

      <div
        className="candle pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 52% at 50% 72%, rgba(217,188,126,0.18), transparent 72%)",
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

      <div
        className="pointer-events-none absolute left-5 sm:left-8 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-3"
        aria-hidden="true"
      >
        <span className="eyebrow text-ivory/18 vertical-rl" style={{ letterSpacing: "0.34em", fontSize: "0.58rem" }}>
          MMXXV
        </span>
        <span style={{ width: "1px", height: "52px", background: "linear-gradient(180deg,transparent,rgba(176,137,76,0.32),transparent)" }} />
      </div>

      <div
        className="pointer-events-none absolute right-5 sm:right-8 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center gap-3"
        aria-hidden="true"
      >
        <span className="eyebrow text-ivory/18 vertical-lr" style={{ letterSpacing: "0.34em", fontSize: "0.58rem" }}>
          MAISON DE PARFUM
        </span>
        <span style={{ width: "1px", height: "52px", background: "linear-gradient(180deg,transparent,rgba(176,137,76,0.32),transparent)" }} />
      </div>

      <motion.div
        style={{ y: stillY }}
        className="pointer-events-none absolute right-0 bottom-24 w-[340px] sm:w-[400px] lg:w-[480px] opacity-0 sm:opacity-100"
        aria-hidden="true"
      >
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={mounted ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 1.6 }}
        >
          <AlembicStill className="w-full h-auto" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="eyebrow text-goldlight/60"
        >
          Maison de Parfum &middot; The Sacred Revel
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          className="display text-gilt mt-5 text-[5rem] sm:text-[8rem] lg:text-[11rem] tracking-[0.22em] pl-[0.22em] leading-none"
        >
          LY&AElig;US
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ duration: 1.4, delay: 0.9 }}
          className="w-full max-w-sm"
        >
          <VineDivider className="my-6" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.1 }}
          className="font-serif italic text-xl sm:text-2xl text-ivory/72 max-w-lg"
        >
          Born from the shadowed groves of ancient revels &mdash;{" "}
          <br className="hidden sm:block" />
          wine-dark, golden, and immortal.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 1.3 }}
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

      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : {}}
        transition={{ delay: 2.2, duration: 1.4 }}
        className="absolute bottom-0 inset-x-0 z-10 pb-5"
        aria-hidden="true"
      >
        <div className="rule-gold mb-2.5" />
        <div className="marquee py-1">
          <div className="marquee-inner">
            {[...STRIP, ...STRIP].map((item, i) => (
              <span
                key={i}
                className={`eyebrow px-4 ${item === "·" ? "text-gold/45" : "text-ivory/28"}`}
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
