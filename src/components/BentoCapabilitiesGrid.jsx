import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CELLS = [
  {
    id: "extrait",
    size: "tall",
    eyebrow: "Concentration",
    headline: "30–40%",
    body: "Extrait de Parfum — the highest concentration category. No alcohol expansion. Every spray carries the full accord.",
    canvas: "canvas-dusk",
    accent: "#B0894C",
  },
  {
    id: "sourcing",
    size: "wide",
    eyebrow: "Provenance",
    headline: "Single-origin materials",
    body: "Orris from Florence. Oud from Assam. Turkish rose from Isparta. We do not blend origins to reduce cost.",
    canvas: "canvas-marble",
    accent: "#D9BC7E",
  },
  {
    id: "mythology",
    size: "square",
    eyebrow: "Narrative",
    headline: "Every fragrance is a rite",
    body: "Six fragrances, one myth. The collection follows the arc of the Bacchanalian calendar from grove to harvest.",
    canvas: "canvas-lapis",
    accent: "#B0894C",
  },
  {
    id: "batch",
    size: "square",
    eyebrow: "Production",
    headline: "Small-batch, numbered",
    body: "Each batch is numbered. Production is capped at the quantity that can be aged correctly. No reissues without re-testing.",
    canvas: "canvas-wine",
    accent: "#D9BC7E",
  },
  {
    id: "aging",
    size: "wide",
    eyebrow: "Post-blend aging",
    headline: "Minimum 12 weeks in glass",
    body: "The accord is sealed and rested before bottling. Volatiles equilibrate. The perfumer revisits three times before approval.",
    canvas: "canvas-grove",
    accent: "#B0894C",
  },
  {
    id: "bottle",
    size: "tall",
    eyebrow: "Vessel",
    headline: "Heavy glass, oxidized brass",
    body: "The bottle is a weight in the hand. 8mm base glass, oxidized brass collar, no plastic components. Made to survive a lifetime.",
    canvas: "canvas-marble",
    accent: "#D9BC7E",
  },
];

const MARQUEE_ITEMS = [
  "Frankincense","·","Turkish Rose","·","Orris Root","·","Aged Oud","·",
  "Live-tapped Benzoin","·","Black Fig","·","Labdanum","·","Saffron","·",
  "Raw Beeswax","·","Vetiver","·","Myrrh","·","Pine Resin","·",
  "Bitter Orange","·","Ivy Leaf","·","Leather","·","White Amber","·",
];

const sizeClasses = {
  tall:   "col-span-1 row-span-2",
  wide:   "col-span-2 row-span-1",
  square: "col-span-1 row-span-1",
};

function BentoCell({ cell, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden ${sizeClasses[cell.size]}`}
    >
      <div className={`absolute inset-0 ${cell.canvas} opacity-30`} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-umber/85 via-umber/50 to-transparent" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${cell.accent}44, transparent)` }}
      />

      <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between min-h-[180px]">
        <div>
          <p className="eyebrow mb-3" style={{ color: cell.accent, opacity: 0.7, fontSize: "0.58rem" }}>
            {cell.eyebrow}
          </p>
          <h3 className="display text-gilt text-3xl sm:text-4xl leading-tight mb-4">
            {cell.headline}
          </h3>
        </div>
        <p className="font-serif text-ivory/60 text-base leading-relaxed">
          {cell.body}
        </p>
      </div>
    </motion.div>
  );
}

export default function BentoCapabilitiesGrid() {
  return (
    <section className="relative bg-ink py-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-umber/20 via-transparent to-transparent" />

      <div className="max-w-editorial mx-auto px-6 sm:px-12">
        <div className="text-center mb-14">
          <p className="eyebrow text-goldlight/50 mb-4">The House</p>
          <h2 className="display text-gilt text-5xl sm:text-6xl leading-tight max-w-2xl mx-auto">
            Principles of the craft
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 auto-rows-[180px] sm:auto-rows-[220px]">
          {CELLS.map((cell, i) => (
            <BentoCell key={cell.id} cell={cell} index={i} />
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/about"
            className="eyebrow border border-gold/40 text-goldlight px-10 py-4 hover:bg-gold/10 transition-colors duration-400"
          >
            The Atelier
          </Link>
        </div>
      </div>

      <div className="mt-20">
        <div className="rule-gold mb-3" />
        <div className="marquee py-2">
          <div className="marquee-inner" style={{ animationDuration: "60s" }}>
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={i}
                className={`eyebrow px-5 ${item === "·" ? "text-gold/35" : "text-ivory/25"}`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="rule-gold mt-3" />
      </div>
    </section>
  );
}
