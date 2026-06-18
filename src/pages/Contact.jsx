import { useState } from "react";
import ScrollReveal from "../components/ScrollReveal.jsx";
import ImageFrame from "../components/ImageFrame.jsx";
import { VineDivider } from "../components/Ornament.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section className="relative pt-28 pb-24">
      <div className="mx-auto max-w-editorial px-5 sm:px-8 grid gap-12 lg:gap-16 lg:grid-cols-2 items-start">
        <ScrollReveal>
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-gold/80">By Appointment</p>
            <h1 className="display text-5xl sm:text-7xl text-gilt mt-3">Private Consultation</h1>
            <VineDivider className="my-7 max-w-xs" />
            <p className="font-serif text-ivory/80 text-lg leading-relaxed">
              For those who would rather be guided than browse. Sit with the perfumer — in person
              at the atelier, or by correspondence — and let us read you to your god. We will
              consider your hours, your skin, and the rooms you move through, and compose a
              recommendation from the six.
            </p>
            <div className="mt-8">
              <ImageFrame
                src="/assets/painting-marble-skin.jpg"
                canvas="canvas-marble"
                shape="arch"
                alt="The atelier — marble and candlelight"
                overlay="soft"
                className="aspect-[5/4]"
              />
            </div>
            <div className="mt-8 space-y-2 font-serif text-ivory/70">
              <p><span className="eyebrow text-gold/70">The Atelier</span><br/>14 Rue des Bacchanales · Paris II</p>
              <p><span className="eyebrow text-gold/70">Correspondence</span><br/>salon@lyaeus.parfum</p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="border border-gold/20 bg-umber/40 p-8 sm:p-10">
            {sent ? (
              <div className="text-center py-16">
                <VineDivider className="mb-6" />
                <h2 className="display text-3xl text-goldlight">Your request is received.</h2>
                <p className="font-serif italic text-ivory/70 mt-3">
                  The house will write to you within two days. Until then — enter the grove.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="space-y-5"
              >
                <h2 className="display text-3xl text-ivory">Request the perfumer</h2>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" id="name" />
                  <Field label="Email" id="email" type="email" />
                </div>
                <Field label="The hours you keep (day / evening / both)" id="hours" />
                <div>
                  <label htmlFor="message" className="eyebrow text-ivory/55 block mb-2">
                    What are you looking for?
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full bg-ink/40 border border-gold/25 text-ivory placeholder-ivory/30 px-4 py-3 font-serif focus:border-gold outline-none transition-colors"
                    placeholder="The mood, the memory, the god you think you might be…"
                  />
                </div>
                <div>
                  <span className="eyebrow text-ivory/55 block mb-2">Preferred manner</span>
                  <div className="flex flex-wrap gap-3">
                    {["At the atelier", "By correspondence", "Video"].map((opt) => (
                      <label key={opt} className="flex items-center gap-2 border border-gold/25 px-4 py-2 cursor-pointer hover:border-gold/60 transition-colors">
                        <input type="radio" name="manner" className="accent-gold" defaultChecked={opt === "By correspondence"} />
                        <span className="font-serif text-ivory/75 text-sm">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gold text-ink eyebrow py-4 hover:bg-goldlight transition-colors duration-500"
                >
                  Request the Consultation
                </button>
                <p className="font-serif text-xs text-ivory/40 text-center">
                  A complimentary discovery vial accompanies every consultation.
                </p>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Field({ label, id, type = "text" }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow text-ivory/55 block mb-2">{label}</label>
      <input
        id={id}
        type={type}
        className="w-full bg-ink/40 border border-gold/25 text-ivory placeholder-ivory/30 px-4 py-3 font-serif focus:border-gold outline-none transition-colors"
      />
    </div>
  );
}
