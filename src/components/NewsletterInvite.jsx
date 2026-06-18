import { useState } from "react";
import ImageFrame from "./ImageFrame.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import { VineDivider } from "./Ornament.jsx";

// "Private Salon" invitation — exclusive in tone, not a generic signup.
export default function NewsletterInvite() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (email.trim()) setSent(true);
  };

  return (
    <section className="relative isolate overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0 -z-10">
        <ImageFrame
          src="/assets/painting-drapery-detail.jpg"
          canvas="canvas-lapis"
          alt="Drapery and gold detail from an old-master Bacchanal"
          overlay="strong"
          className="h-full w-full !rounded-none"
        />
        <div className="absolute inset-0 bg-ink/60" />
      </div>

      <div className="mx-auto max-w-xl px-6 text-center">
        <ScrollReveal>
          <p className="eyebrow text-goldlight/90">By Invitation</p>
          <h2 className="display text-4xl sm:text-6xl text-ivory mt-4">The Private List</h2>
          <VineDivider className="my-8" />
          <p className="font-serif text-ivory/80 text-lg leading-relaxed">
            A quiet correspondence. First access to limited extraits, the perfumer's notes
            from the bench, and invitations to the house's seasonal rites. No noise — only
            the offering.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          {sent ? (
            <p className="font-serif italic text-goldlight text-xl mt-10">
              You are received. Watch for word from the grove.
            </p>
          ) : (
            <form onSubmit={submit} className="mt-10 flex flex-col sm:flex-row gap-3">
              <label htmlFor="salon-email" className="sr-only">Email address</label>
              <input
                id="salon-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-ink/40 border border-gold/30 text-ivory placeholder-ivory/40 px-5 py-4 font-serif focus:border-gold outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-gold text-ink eyebrow px-8 py-4 hover:bg-goldlight transition-colors duration-500"
              >
                Request Entry
              </button>
            </form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
