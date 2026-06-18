import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function EllipticalReveal({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rx = useTransform(scrollYProgress, [0, 0.45, 0.7], ["0%", "60%", "140%"]);
  const ry = useTransform(scrollYProgress, [0, 0.45, 0.7], ["0%", "40%", "120%"]);
  const clipPath = useTransform(
    [rx, ry],
    ([rxt, ryt]) => `ellipse(${rxt} ${ryt} at 50% 50%)`
  );

  return (
    <div ref={ref} className="relative overflow-hidden">
      <motion.div style={{ clipPath }} className="will-change-[clip-path]">
        {children}
      </motion.div>
    </div>
  );
}

export function EllipticalRevealSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rx = useTransform(scrollYProgress, [0, 1], ["8%", "100%"]);
  const ry = useTransform(scrollYProgress, [0, 1], ["5%", "80%"]);
  const clipPath = useTransform(
    [rx, ry],
    ([rxt, ryt]) => `ellipse(${rxt} ${ryt} at 50% 50%)`
  );
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={ref} className="relative py-0 overflow-hidden">
      <motion.div
        style={{ clipPath, opacity }}
        className="relative canvas-grove min-h-[56vh] flex flex-col items-center justify-center px-6 text-center will-change-[clip-path]"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/70 via-umber/30 to-ink/80" />
        <div className="pointer-events-none absolute inset-0 vignette" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="eyebrow text-goldlight/55 mb-5">The Sacred Grove</p>
          <h2 className="display text-gilt text-5xl sm:text-7xl leading-tight mb-6">
            The veil opens over<br className="hidden sm:block" /> the sacred grove
          </h2>
          <div
            className="mx-auto mb-8"
            style={{
              height: "1px",
              width: "120px",
              background: "linear-gradient(90deg, transparent, rgba(176,137,76,0.5), transparent)",
            }}
          />
          <p className="font-serif italic text-xl text-ivory/65 leading-relaxed">
            Before the feast there was the grove. Cool shade, the smell of crushed laurel,
            the god sleeping among figs. LYAEUS began here &mdash; in the quiet before the revel.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
