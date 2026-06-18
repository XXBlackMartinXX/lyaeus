import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { fragrances } from "../data/fragrances.js";
import GeneratedBottle from "./GeneratedBottle.jsx";

const ITEMS = fragrances;
const N = ITEMS.length;

function getOrbitProps(index, active, total) {
  const delta = ((index - active + total) % total);
  const normalized = delta <= total / 2 ? delta : delta - total;
  const angle = (normalized / total) * Math.PI * 2;
  const Rx = 280;
  const z = Math.cos(angle);
  const x = Math.sin(angle) * Rx;
  const scale = 0.52 + 0.48 * ((1 + z) / 2);
  const opacity = 0.28 + 0.72 * ((1 + z) / 2);
  const isActive = index === active;
  return { x, z, scale, opacity, isActive };
}

export default function BottleOrbitCarousel() {
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartX = useRef(0);
  const containerRef = useRef(null);

  const prev = useCallback(() => setActive(a => (a - 1 + N) % N), []);
  const next = useCallback(() => setActive(a => (a + 1) % N), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  const current = ITEMS[active];

  const sortedIndices = [...Array(N).keys()].sort((a, b) => {
    const az = getOrbitProps(a, active, N).z;
    const bz = getOrbitProps(b, active, N).z;
    return az - bz;
  });

  return (
    <section className="relative bg-ink py-24 overflow-hidden" aria-label="Fragrance collection carousel">
      <div className="absolute inset-0 canvas-bacchanal opacity-10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink" />

      <div className="relative z-10 text-center mb-10 px-6">
        <p className="eyebrow text-goldlight/50 mb-3">The Collection</p>
        <h2 className="display text-gilt text-5xl sm:text-6xl">Six Offerings</h2>
      </div>

      {/* Desktop orbital stage */}
      <div
        ref={containerRef}
        className="relative hidden sm:flex items-center justify-center"
        style={{ height: "420px" }}
        onMouseDown={(e) => { setDragging(true); dragStartX.current = e.clientX; }}
        onMouseUp={(e) => {
          if (!dragging) return;
          setDragging(false);
          const dx = e.clientX - dragStartX.current;
          if (Math.abs(dx) > 40) dx < 0 ? next() : prev();
        }}
        onMouseLeave={() => setDragging(false)}
      >
        {sortedIndices.map((i) => {
          const { x, scale, opacity, isActive } = getOrbitProps(i, active, N);
          const item = ITEMS[i];
          return (
            <motion.div
              key={item.id}
              animate={{ x, scale, opacity }}
              transition={{ type: "spring", stiffness: 180, damping: 28 }}
              className="absolute cursor-pointer select-none"
              style={{ zIndex: isActive ? 20 : Math.round(opacity * 10) }}
              onClick={() => !dragging && setActive(i)}
            >
              <GeneratedBottle
                fragrance={item}
                size={isActive ? 160 : 100}
                className="drop-shadow-2xl"
              />
              {isActive && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center eyebrow text-goldlight/70 mt-2"
                  style={{ fontSize: "0.6rem", letterSpacing: "0.3em" }}
                >
                  {item.name}
                </motion.p>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Info panel */}
      <div className="relative z-10 text-center px-6 mt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45 }}
            className="hidden sm:block"
          >
            <h3 className="display text-gilt text-4xl mb-1">{current.name}</h3>
            <p className="font-serif italic text-ivory/55 text-lg mb-1">{current.subtitle}</p>
            <p className="eyebrow text-goldlight/40 mb-6">{current.family} &middot; {current.concentration}</p>
            <Link
              to={`/fragrance/${current.id}`}
              className="eyebrow border border-gold/40 text-goldlight px-8 py-3 hover:bg-gold/10 transition-colors duration-400"
            >
              Discover {current.name}
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop nav arrows */}
      <div className="hidden sm:flex absolute inset-y-0 left-0 items-center pl-6 z-20">
        <button
          onClick={prev}
          aria-label="Previous fragrance"
          className="text-goldlight/50 hover:text-goldlight transition-colors duration-300 text-3xl"
        >
          &#8592;
        </button>
      </div>
      <div className="hidden sm:flex absolute inset-y-0 right-0 items-center pr-6 z-20">
        <button
          onClick={next}
          aria-label="Next fragrance"
          className="text-goldlight/50 hover:text-goldlight transition-colors duration-300 text-3xl"
        >
          &#8594;
        </button>
      </div>

      {/* Mobile swipe rail */}
      <div
        className="sm:hidden flex gap-6 overflow-x-auto px-6 pb-4"
        style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
      >
        {ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex-none flex flex-col items-center gap-3"
            style={{ width: "160px", scrollSnapAlign: "center" }}
          >
            <GeneratedBottle fragrance={item} size={120} />
            <div className="text-center">
              <p className="display text-gilt text-xl">{item.name}</p>
              <p className="font-serif italic text-ivory/50 text-sm">{item.subtitle}</p>
            </div>
            <Link
              to={`/fragrance/${item.id}`}
              className="eyebrow text-goldlight/60 border border-gold/30 px-4 py-2 text-xs hover:bg-gold/10 transition-colors"
            >
              Discover
            </Link>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6 z-10 relative">
        {ITEMS.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setActive(i)}
            aria-label={`Select ${item.name}`}
            className="transition-all duration-300"
            style={{
              width: i === active ? "24px" : "6px",
              height: "6px",
              borderRadius: "3px",
              background: i === active ? "#B0894C" : "rgba(176,137,76,0.3)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
