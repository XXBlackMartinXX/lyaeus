import { Link } from "react-router-dom";
import { nav } from "../data/site.js";
import { Monogram, VineDivider } from "./Ornament.jsx";

export default function Footer() {
  return (
    <footer className="relative bg-ink border-t border-gold/15 grain">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 py-16">
        <div className="flex flex-col items-center text-center">
          <Monogram size={48} className="text-gold" />
          <p className="display text-gilt text-4xl tracking-[0.3em] pl-[0.3em] mt-3">LYÆUS</p>
          <p className="font-serif italic text-ivory/55 mt-2">Perfume composed as an offering.</p>
          <VineDivider className="my-8 w-full max-w-md" />
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 text-center sm:text-left">
          <div>
            <h3 className="eyebrow text-goldlight mb-4">The House</h3>
            <ul className="space-y-2 font-serif text-ivory/65">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="link-quiet hover:text-goldlight">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-goldlight mb-4">Care</h3>
            <ul className="space-y-2 font-serif text-ivory/65">
              <li><Link to="/ritual" className="link-quiet hover:text-goldlight">The Ritual of Wearing</Link></li>
              <li><Link to="/contact" className="link-quiet hover:text-goldlight">Private Consultation</Link></li>
              <li><Link to="/contact" className="link-quiet hover:text-goldlight">Shipping & Returns</Link></li>
              <li><Link to="/contact" className="link-quiet hover:text-goldlight">Refill Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-goldlight mb-4">The Salon</h3>
            <ul className="space-y-2 font-serif text-ivory/65">
              <li>
                <a
                  href="#"
                  className="link-quiet hover:text-goldlight"
                  aria-label="Instagram"
                >
                  Instagram
                </a>
              </li>
              <li><Link to="/" className="link-quiet hover:text-goldlight">The Private List</Link></li>
              <li><Link to="/contact" className="link-quiet hover:text-goldlight">Ateliers & Stockists</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="eyebrow text-goldlight mb-4">The House Word</h3>
            <p className="font-serif text-ivory/60 leading-relaxed text-sm">
              LYÆUS — "the loosener." An epithet of the god of the vine, for the moment
              the careful self lets go.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 border-t border-gold/10 pt-6 sm:flex-row sm:justify-between">
          <p className="eyebrow text-ivory/35">© MMXXV LYÆUS · Maison de Parfum</p>
          <p className="eyebrow text-ivory/35">Wine-dark · Golden · Immortal</p>
        </div>
      </div>
    </footer>
  );
}
