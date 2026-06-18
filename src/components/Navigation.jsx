import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "../data/site.js";
import { useCart } from "../context/CartContext.jsx";
import { Monogram } from "./Ornament.jsx";
import MobileNav from "./MobileNav.jsx";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, openCart } = useCart();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ease-ritual ${
          scrolled
            ? "bg-ink/85 backdrop-blur-md border-b border-gold/20 py-3"
            : "bg-gradient-to-b from-ink/70 to-transparent py-5"
        }`}
      >
        <nav className="mx-auto flex max-w-editorial items-center justify-between px-5 sm:px-8">
          {/* Left: desktop nav */}
          <ul className="hidden flex-1 items-center gap-7 lg:flex">
            {nav.slice(0, 3).map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `eyebrow link-quiet text-ivory/80 hover:text-goldlight transition-colors ${
                      isActive ? "text-goldlight" : ""
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Center: wordmark */}
          <Link
            to="/"
            className="group flex flex-col items-center gap-1"
            aria-label="LYÆUS home"
          >
            <Monogram size={scrolled ? 30 : 36} className="text-gold transition-all duration-700" />
            <span className="display text-gilt text-2xl sm:text-3xl tracking-[0.3em] leading-none pl-[0.3em]">
              LYÆUS
            </span>
          </Link>

          {/* Right: rest of nav + cart */}
          <div className="flex flex-1 items-center justify-end gap-6">
            <ul className="hidden items-center gap-7 lg:flex">
              {nav.slice(3).map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `eyebrow link-quiet text-ivory/80 hover:text-goldlight transition-colors ${
                        isActive ? "text-goldlight" : ""
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <button
              onClick={openCart}
              className="eyebrow text-ivory/80 hover:text-goldlight transition-colors"
              aria-label={`Open cart, ${count} items`}
            >
              Cart<span className="text-gold"> · {count}</span>
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-goldlight"
              aria-label="Open menu"
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
                <path d="M3 7h18M3 12h18M3 17h18" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
