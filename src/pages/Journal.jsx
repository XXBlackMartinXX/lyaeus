import ImageFrame from "../components/ImageFrame.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import { VineDivider } from "../components/Ornament.jsx";
import { journal } from "../data/site.js";

export default function Journal() {
  return (
    <>
      <header className="relative pt-36 pb-16 text-center grain canvas-dusk vignette overflow-hidden">
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative mx-auto max-w-3xl px-6">
          <ScrollReveal>
            <p className="eyebrow text-goldlight/90">Stories from the Grove</p>
            <h1 className="display text-5xl sm:text-7xl text-gilt mt-4">The Journal</h1>
            <VineDivider className="my-8" />
            <p className="font-serif italic text-ivory/80 text-xl">
              Notes from the bench, fragments of myth, and the thinking behind the offerings.
            </p>
          </ScrollReveal>
        </div>
      </header>

      <section className="bg-ink grain py-20">
        <div className="mx-auto max-w-editorial px-5 sm:px-8 space-y-16">
          {journal.map((post, i) => (
            <ScrollReveal key={post.id} delay={(i % 2) * 0.1}>
              <article
                className={`grid items-center gap-8 lg:gap-14 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <ImageFrame
                  src={post.image}
                  canvas={post.canvas}
                  shape="arch"
                  alt={post.title}
                  overlay="soft"
                  className="aspect-[5/4]"
                />
                <div className="max-w-lg">
                  <p className="eyebrow text-gold/80">{post.kicker} · {post.date}</p>
                  <h2 className="display text-4xl sm:text-5xl text-ivory mt-3 leading-tight">{post.title}</h2>
                  <p className="font-serif text-ivory/75 text-lg leading-relaxed mt-5">{post.excerpt}</p>
                  <button className="eyebrow text-goldlight link-quiet mt-6">Read the full note →</button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
