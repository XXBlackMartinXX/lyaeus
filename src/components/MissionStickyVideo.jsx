import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const STAGES = [
  {
    id: "maceration",
    roman: "I",
    label: "Maceration",
    headline: "The cold dark wait",
    body: "Raw materials immerse in a neutral carrier. The vessel is sealed. Months pass. The extractor draws from them slowly, without heat, preserving volatiles that fire would destroy.",
    stat: "6–18 months",
    statLabel: "Cold maceration window",
  },
  {
    id: "resins",
    roman: "II",
    label: "Sacred Resins",
    headline: "Amber, labdanum, myrrh",
    body: "Resins are the deep heartwood of a fragrance — the part that does not lift away in an hour. We select only live-tapped gum, not solvent-extracted commodity.",
    stat: "5,000 years",
    statLabel: "Sacred resin tradition",
  },
  {
    id: "extrait",
    roman: "III",
    label: "Extrait de Parfum",
    headline: "The highest concentration",
    body: "LYAEUS formulates at extrait concentration: 30 to 40 percent aromatic compound by volume. No padding, no filler. A single application lasts a full day on tested skin.",
    stat: "30–40%",
    statLabel: "Aromatic concentration",
  },
  {
    id: "aging",
    roman: "IV",
    label: "Aging",
    headline: "The bottle rests before it is named",
    body: "Before bottling, the final accord sits in glass for a minimum of twelve weeks. Notes that would otherwise clash round against each other in the dark. The perfumer revisits the aging mass three times before approving a batch.",
    stat: "12 weeks +",
    statLabel: "Minimum post-blend rest",
  },
];

function StagePanel({ stage, i, stageIndex }) {
  const opacity = useTransform(
    stageIndex,
    [i - 0.4, i, i + 0.4, i + 0.9],
    [0, 1, 1, 0]
  );
  return (
    <motion.div style={{ opacity }} className="absolute inset-0 flex items-end sm:items-center">
      <div className="w-full max-w-2xl mx-auto px-8 sm:px-16 pb-20 sm:pb-0">
        <div className="flex items-start gap-6 sm:gap-10">
          <div className="flex-none">
            <span
              className="display text-gold/20"
              style={{ fontSize: "6rem", lineHeight: 1 }}
            >
              {stage.roman}
            </span>
          </div>
          <div className="flex-1 pt-2">
            <p className="eyebrow text-goldlight/50 mb-2">{stage.label}</p>
            <h3 className="display text-gilt text-3xl sm:text-4xl leading-tight mb-4">
              {stage.headline}
            </h3>
            <p className="font-serif text-ivory/65 text-lg leading-relaxed mb-6">
              {stage.body}
            </p>
            <div className="flex items-baseline gap-3">
              <span className="display text-gold text-3xl">{stage.stat}</span>
              <span className="eyebrow text-goldlight/40 text-xs">{stage.statLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StageDot({ i, stageIndex }) {
  const opacity = useTransform(
    stageIndex,
    [i - 0.5, i, i + 0.5],
    [0.25, 1, 0.25]
  );
  return (
    <motion.div
      style={{ opacity, width: "1px", height: "20px", background: "#B0894C" }}
      className="origin-center"
    />
  );
}

export default function MissionStickyVideo() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const panelScale = useTransform(scrollYProgress, [0, 0.12], [0.78, 1]);
  const panelRadius = useTransform(scrollYProgress, [0, 0.12], [28, 0]);
  const stageIndex = useTransform(scrollYProgress, [0.1, 0.9], [0, STAGES.length - 0.001]);

  return (
    <div
      ref={containerRef}
      style={{ height: `${100 * (STAGES.length + 0.8)}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={{ scale: panelScale, borderRadius: panelRadius }}
          className="absolute inset-2 sm:inset-4 canvas-dusk overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-lapisdeep/70 via-umber/40 to-ink/80" />
          <div className="pointer-events-none absolute inset-0 vignette" />

          {/* Static header */}
          <div className="absolute inset-x-0 top-0 flex flex-col items-center pt-12 px-8 text-center pointer-events-none">
            <p className="eyebrow text-goldlight/45 mb-3">The Craft</p>
            <h2 className="display text-gilt text-4xl sm:text-5xl leading-tight">
              Perfume composed as an offering
            </h2>
          </div>

          {/* Stage panels */}
          {STAGES.map((stage, i) => (
            <StagePanel key={stage.id} stage={stage} i={i} stageIndex={stageIndex} />
          ))}

          {/* Stage dots sidebar */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
            {STAGES.map((_, i) => (
              <StageDot key={i} i={i} stageIndex={stageIndex} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
