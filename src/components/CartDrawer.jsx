import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { VineDivider } from "./Ornament.jsx";

const money = (n) => `$${n.toLocaleString("en-US")}`;

export default function CartDrawer() {
  const { open, closeCart, lines, subtotal, remove, setQty } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-umber border-l border-gold/25 grain"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between px-6 py-6 border-b border-gold/15">
              <h2 className="eyebrow text-goldlight">Your Offering</h2>
              <button onClick={closeCart} className="eyebrow text-ivory/70 hover:text-goldlight" aria-label="Close cart">
                Close ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center gap-4 py-20">
                  <VineDivider className="w-full" />
                  <p className="font-serif text-ivory/70 italic">
                    The altar is empty.
                  </p>
                  <Link to="/collection" onClick={closeCart} className="eyebrow text-goldlight link-quiet">
                    Enter the collection
                  </Link>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-gold/10">
                  {lines.map((l) => (
                    <li key={l.key} className="flex gap-4 py-5">
                      <div className={`h-20 w-16 shrink-0 rounded-sm grain vignette ${l.canvas || "canvas-wine"}`} />
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <span className="display text-xl text-ivory tracking-wider">{l.name}</span>
                          <span className="font-serif text-goldlight">{money(l.price)}</span>
                        </div>
                        <span className="eyebrow text-ivory/50 mt-1">{l.size} · {l.label}</span>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-3 border border-gold/25 rounded-full px-3 py-1">
                            <button onClick={() => setQty(l.key, l.qty - 1)} className="text-gold" aria-label="Decrease">–</button>
                            <span className="font-serif text-ivory w-4 text-center">{l.qty}</span>
                            <button onClick={() => setQty(l.key, l.qty + 1)} className="text-gold" aria-label="Increase">+</button>
                          </div>
                          <button onClick={() => remove(l.key)} className="eyebrow text-ivory/40 hover:text-wine">Remove</button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-gold/15 px-6 py-6">
              <div className="flex items-center justify-between mb-4">
                <span className="eyebrow text-ivory/60">Subtotal</span>
                <span className="display text-2xl text-gilt">{money(subtotal)}</span>
              </div>
              <p className="font-serif text-xs text-ivory/45 mb-4 leading-relaxed">
                Complimentary shipping, hand-wrapped in parchment. Samples of a second
                composition included with every order.
              </p>
              <button
                disabled={lines.length === 0}
                className="w-full bg-gold text-ink eyebrow py-4 hover:bg-goldlight transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Proceed to the Rite — Checkout
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
