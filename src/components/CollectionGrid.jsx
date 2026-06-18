import { fragrances } from "../data/fragrances.js";
import ProductCard from "./ProductCard.jsx";
import ScrollReveal from "./ScrollReveal.jsx";

// The full pantheon grid. Used on the Collection page.
export default function CollectionGrid({ items = fragrances }) {
  return (
    <div className="grid gap-10 sm:gap-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f, i) => (
        <ScrollReveal key={f.id} delay={(i % 3) * 0.1}>
          <ProductCard f={f} index={i} />
        </ScrollReveal>
      ))}
    </div>
  );
}
