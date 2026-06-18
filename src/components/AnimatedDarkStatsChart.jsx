import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const METRICS = [
  {
    id: "concentration",
    label: "Aromatic Concentration",
    description: "Percentage of raw aromatic compound by final volume — extrait grade",
    value: 38,
    unit: "%",
    accent: "#D9BC7E",
  },
  {
    id: "base_longevity",
    label: "Base Note Longevity",
    description: "Residual skin presence at 12 hours on inner wrist, tested by panel",
    value: 88,
    unit: "% retention",
    accent: "#B0894C",
  },
  {
    id: "resin_content",
    label: "Resinous Heart Content",
    description: "Proportion of frankincense, labdanum, myrrh, and benzoin in the heart accord",
    value: 42,
    unit: "% of heart",
    accent: "#D9BC7E",
  },
  {
    id: "aging",
    label: "Post-Blend Rest Period",
    description: "Weeks the finished accord ages in glass before the perfumer approves bottling",
    value: 72,
    unit: "days minimum",
    accent: "#B0894C",
  },
];

const NOTE_PYRAMID = [
  {
    tier: "Top",
    latin: "Prima Volata",
    duration: "0–30 min",
    notes: ["Fig Leaf", "Bitter Orange", "Saffron", "Ivy Leaf"],
    width: "40%",
    accent: "#D9BC7E",
  },
  {
    tier: "Heart",
    latin: "Cor Accordii",
    duration: "30 min – 4 hr",
    notes: ["Turkish Rose", "Frankincense", "Dark Rose", "Pine Resin"],
    width: "65%",
    accent: "#B0894C",
  },
  {
    tier: "Base",
    latin: "Fundamentum",
    duration: "4–24+ hr",
    notes: ["Oud", "Labdanum", "Vetiver", "White Amber", "Beeswax"],
    width: "100%",
    accent: "#8a6a38",
  },
];

function MetricBar({ metric, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="mb-8"
    >
      <div className="flex justify-between items-baseline mb-2">
        <div className="flex-1 pr-4">
          <p className="eyebrow text-goldlight/70 text-xs mb-0.5">{metric.label}</p>
          <p className="font-serif text-ivory/40 text-sm">{metric.description}</p>
        </div>
        <div className="flex-none text-right">
          <span className="display text-3xl" style={{ color: metric.accent }}>
            {metric.value}
          </span>
          <span className="eyebrow text-ivory/35 text-xs ml-1">{metric.unit}</span>
        </div>
      </div>
      <div className="relative h-px bg-ivory/8 rounded-full overflow-visible">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: index * 0.12 + 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-y-0 left-0 origin-left rounded-full"
          style={{
            width: `${metric.value}%`,
            height: "1px",
            background: `linear-gradient(90deg, ${metric.accent}88, ${metric.accent})`,
          }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: index * 0.12 + 1.4 }}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
          style={{ left: `${metric.value}%`, background: metric.accent }}
        />
      </div>
    </motion.div>
  );
}

function PyramidTier({ tier, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scaleX: 0.5 }}
      animate={inView ? { opacity: 1, scaleX: 1 } : {}}
      transition={{ duration: 0.9, delay: index * 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto mb-1"
      style={{ width: tier.width }}
    >
      <div
        className="relative px-4 py-3"
        style={{ background: `${tier.accent}22`, borderLeft: `2px solid ${tier.accent}66` }}
      >
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <span className="eyebrow text-xs" style={{ color: tier.accent }}>{tier.tier}</span>
            <span className="font-serif italic text-ivory/30 text-xs ml-2">{tier.latin}</span>
          </div>
          <span className="eyebrow text-ivory/30 text-xs">{tier.duration}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-1.5">
          {tier.notes.map((note) => (
            <span key={note} className="eyebrow text-ivory/55 text-xs">
              {note}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function AnimatedDarkStatsChart() {
  return (
    <section className="relative bg-ink py-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-umber/15 via-transparent to-transparent" />

      <div className="max-w-editorial mx-auto px-6 sm:px-12">
        <div className="text-center mb-16">
          <p className="eyebrow text-goldlight/50 mb-4">Formula</p>
          <h2 className="display text-gilt text-5xl sm:text-6xl leading-tight">
            The numbers behind the offering
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="eyebrow text-goldlight/40 mb-10 text-xs">Craft Metrics</p>
            {METRICS.map((m, i) => (
              <MetricBar key={m.id} metric={m} index={i} />
            ))}
          </div>

          <div>
            <p className="eyebrow text-goldlight/40 mb-10 text-xs">Note Evolution Pyramid</p>
            <div className="flex flex-col items-stretch gap-0">
              {NOTE_PYRAMID.map((tier, i) => (
                <PyramidTier key={tier.tier} tier={tier} index={i} />
              ))}
            </div>
            <p className="font-serif italic text-ivory/30 text-sm mt-6 text-center">
              Notes shown represent the archetypal accord across the six fragrances.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
