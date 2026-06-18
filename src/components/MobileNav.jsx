import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { nav } from "../data/site.js";
import { Monogram, VineDivider } from "./Ornament.jsx";

export default function MobileNav({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute inset-0 canvas-dusk grain vignette" />
          <div className="absolute inset-0 bg-ink/70" />
          <motion.div
            className="relative flex h-full flex-col items-center justify-center gap-2 px-8 text-center"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={onClose}
              className="absolute right-6 top-6 text-goldlight eyebrow"
              aria-label="Close menu"
            >
              Close ✕
            </button>

            <Monogram size={44} className="text-gold mb-2" />
            <VineDivider className="mb-6 w-full" />

            <ul className="flex flex-col gap-5">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="display text-ivory text-4xl hover:text-goldlight transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <VineDivider className="mt-8 w-full" />
            <p className="eyebrow text-gold/70 mt-4">Wine-dark · Golden · Immortal</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
