import { Link } from "react-router-dom";
import { VineDivider, Monogram } from "../components/Ornament.jsx";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center grain canvas-dusk vignette overflow-hidden">
      <div className="absolute inset-0 bg-ink/60" />
      <div className="relative text-center px-6">
        <Monogram size={56} className="text-gold mx-auto" />
        <h1 className="display text-7xl text-gilt mt-6">Lost in the Grove</h1>
        <VineDivider className="my-7" />
        <p className="font-serif italic text-ivory/75 text-xl max-w-md mx-auto">
          This path leads nowhere the god has been. Return to the light of the feast.
        </p>
        <Link
          to="/"
          className="inline-block mt-8 bg-gold text-ink eyebrow px-9 py-4 hover:bg-goldlight transition-colors duration-500"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
