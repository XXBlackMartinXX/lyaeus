import { useRef } from "react";
import { motion } from "framer-motion";

const CHAPTERS = [
  {
    id: "dawn",
    roman: "I",
    title: "Before the Revel",
    body: "The god wakes in the grove. Dew on laurel. The scent of green things and cold earth before any fire is lit.",
    canvas: "canvas-grove",
    accent: "#D9BC7E",
  },
  {
    id: "altar",
    roman: "II",
    title: "The Offering",
    body: "Frankincense burns on the altar. A thread of smoke rises in still air. The boundary between the sacred and the common dissolves.",
    canvas: "canvas-dusk",
    accent: "#B0894C",
  },
  {
    id: "feast",
    roman: "III",
    title: "The First Cup",
    body: "The krater is filled. Black fig, wine-dark and heavy. The god lifts the cup and the feast begins — slowly at first, then without caution.",
    canvas: "canvas-wine",
    accent: "#B0894C",
  },
  {
    id: "revel",
    roman: "IV",
    title: "The Dance",
    body: "The thyrsus strikes earth and the wild begins. Ivy and pine. Leather on warm skin. The god abandons his crown and moves among them.",
    canvas: "canvas-grove",
    accent: "#D9BC7E",
  },
  {
    id: "crown",
    roman: "V",
    title: "The Apotheosis",
    body: "She is lifted from the shore. Saffron and sea salt. The crown placed among the stars. Ariadne, abandoned and then raised above grief.",
    canvas: "canvas-lapis",
    accent: "#D9BC7E",
  },
  {
    id: "honey",
    roman: "VI",
    title: "After the Feast",
    body: "The golden hour. Beeswax and tonka on warm skin. The revel is over. What remains is sweeter than the revel itself.",
    canvas: "canvas-dusk",
    accent: "#D9BC7E",
  },
];

function ChapterCard({ chapter, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="flex-none relative overflow-hidden"
      style={{ width: "320px", height: "460px", scrollSnapAlign: "start" }}
    >
      <div className={`absolute inset-0 ${chapter.canvas}`} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/90" />
      <div className="pointer-events-none absolute inset-0 vignette" />

      <div className="absolute inset-0 p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span
            className="display text-5xl leading-none"
            style={{ color: chapter.accent, opacity: 0.35 }}
          >
            {chapter.roman}
          </span>
          <span className="eyebrow text-ivory/30" style={{ fontSize: "0.56rem", letterSpacing: "0.3em" }}>
            Chapter {chapter.roman}
          </span>
        </div>

        <div>
          <div
            className="mb-4"
            style={{
              height: "1px",
              width: "40px",
              background: `linear-gradient(90deg, ${chapter.accent}, transparent)`,
            }}
          />
          <h3 className="display text-gilt text-3xl leading-tight mb-4">
            {chapter.title}
          </h3>
          <p className="font-serif italic text-ivory/60 text-base leading-relaxed">
            {chapter.body}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function HorizontalVideoStoryRail() {
  return (
    <section className="relative bg-ink py-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-umber/10 via-transparent to-transparent" />

      <div className="mb-12 px-6 sm:px-12">
        <p className="eyebrow text-goldlight/50 mb-4">The Bacchanal</p>
        <h2 className="display text-gilt text-5xl sm:text-6xl leading-tight max-w-2xl">
          Six chapters of the revel
        </h2>
      </div>

      <div
        className="flex gap-4 overflow-x-auto px-6 sm:px-12 pb-6"
        style={{
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {CHAPTERS.map((chapter, i) => (
          <ChapterCard key={chapter.id} chapter={chapter} index={i} />
        ))}
        <div className="flex-none w-6 sm:w-12" aria-hidden="true" />
      </div>

      <div className="flex items-center gap-3 px-6 sm:px-12 mt-6" aria-hidden="true">
        <div className="flex gap-1.5">
          {CHAPTERS.map((c) => (
            <div key={c.id} className="w-1.5 h-1.5 rounded-full bg-ivory/20" />
          ))}
        </div>
        <span className="eyebrow text-ivory/25 text-xs">Scroll to explore</span>
        <span className="text-ivory/20 text-sm">&#8594;</span>
      </div>
    </section>
  );
}
