import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ritualRegisters } from "../data/ritualShowcase.js";
import ImageFrame from "./ImageFrame.jsx";

export default function PinnedTabbedShowcase() {
  const [active, setActive] = useState(0);
  const register = ritualRegisters[active];

  return (
    <section className="relative bg-umber py-0 overflow-hidden">
      {/* Sticky tab rail */}
      <div className="sticky top-0 z-20 bg-umber/95 border-b border-gold/15 backdrop-blur-sm">
        <div
          className="flex overflow-x-auto"
          style={{ WebkitOverflowScrolling: "touch", scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {ritualRegisters.map((reg, i) => (
            <button
              key={reg.id}
              onClick={() => setActive(i)}
              className={`flex-none px-6 sm:px-8 py-5 flex items-center gap-3 transition-colors duration-400 border-b-2 ${
                i === active
                  ? "border-gold text-goldlight"
                  : "border-transparent text-ivory/35 hover:text-ivory/65"
              }`}
            >
              <span
                className="display text-2xl leading-none"
                style={{ color: i === active ? reg.accent : undefined }}
              >
                {reg.roman}
              </span>
              <span className="eyebrow whitespace-nowrap hidden sm:inline">{reg.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Panel content */}
      <div className="relative min-h-[80vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={register.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className={`absolute inset-0 ${register.canvas} opacity-25`} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-umber/90 via-umber/60 to-umber/95" />

            <div className="relative z-10 max-w-editorial mx-auto px-6 sm:px-12 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p
                  className="eyebrow mb-4"
                  style={{ color: register.accent, opacity: 0.8 }}
                >
                  Register {register.roman}
                </p>
                <h2 className="display text-gilt text-5xl sm:text-6xl leading-tight mb-3">
                  {register.label}
                </h2>
                <p className="font-serif italic text-ivory/50 text-xl mb-8">
                  {register.tagline}
                </p>
                <div
                  className="mb-8"
                  style={{
                    height: "1px",
                    width: "80px",
                    background: `linear-gradient(90deg, ${register.accent}, transparent)`,
                  }}
                />
                <p className="font-serif text-ivory/70 text-xl leading-relaxed mb-10">
                  {register.body}
                </p>

                <div className="mb-10">
                  <p className="eyebrow text-goldlight/45 mb-4">Key Notes</p>
                  <div className="flex flex-wrap gap-2">
                    {register.notes.map((note) => (
                      <span
                        key={note}
                        className="eyebrow text-xs px-3 py-1.5 border"
                        style={{
                          borderColor: `${register.accent}55`,
                          color: register.accent,
                        }}
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/fragrance/${register.fragranceId}`}
                  className="eyebrow border border-gold/40 text-goldlight px-8 py-4 inline-block hover:bg-gold/10 transition-colors duration-400"
                >
                  Discover the Fragrance
                </Link>
              </div>

              <div className="flex justify-center lg:justify-end">
                <div className="relative w-full max-w-sm">
                  <div
                    className="absolute -inset-4 opacity-20 blur-2xl"
                    style={{ background: register.accent }}
                  />
                  <ImageFrame
                    src={register.image}
                    canvas={register.canvas}
                    shape="portrait"
                    alt={register.label}
                    overlay="light"
                    className="relative z-10"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
