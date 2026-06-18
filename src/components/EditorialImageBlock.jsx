import ImageFrame from "./ImageFrame.jsx";
import ScrollReveal from "./ScrollReveal.jsx";

// A reusable split editorial block: a framed painting crop beside set text.
// `reverse` flips the order; `shape` chooses the antique mask.
export default function EditorialImageBlock({
  eyebrow,
  title,
  body,
  src,
  canvas = "canvas-marble",
  shape = "arch",
  reverse = false,
  children,
  imageAlt = "",
}) {
  return (
    <div
      className={`grid items-center gap-10 lg:gap-16 lg:grid-cols-2 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <ScrollReveal>
        <ImageFrame
          src={src}
          canvas={canvas}
          shape={shape}
          alt={imageAlt}
          overlay="soft"
          className="aspect-[4/5]"
        />
      </ScrollReveal>

      <ScrollReveal delay={0.15}>
        <div className="max-w-lg">
          {eyebrow && <p className="eyebrow text-gold/80 mb-4">{eyebrow}</p>}
          {title && (
            <h2 className="display text-4xl sm:text-5xl text-ivory leading-tight mb-6">
              {title}
            </h2>
          )}
          {Array.isArray(body)
            ? body.map((p, i) => (
                <p key={i} className="font-serif text-ivory/75 text-lg leading-relaxed mb-4">
                  {p}
                </p>
              ))
            : body && (
                <p className="font-serif text-ivory/75 text-lg leading-relaxed mb-4">{body}</p>
              )}
          {children}
        </div>
      </ScrollReveal>
    </div>
  );
}
