import { useState } from "react";

// ImageFrame — the heart of the art direction.
//
// Every editorial image on the site is a "slot": it tries to load a real
// reference crop from /public/assets, and if that file is absent it falls
// back to a painterly CSS ground (see index.css .canvas-*). Either way the
// image is seated in shadow with grain + vignette so it reads as old-master
// oil on canvas. This makes the build visually complete with OR without the
// real paintings — drop files into /public/assets to upgrade in place.
//
// `shape` masks the frame: rectangle, arch (fresco fragment), or medallion
// (circular cameo) — the antique framing language from the brief.

export default function ImageFrame({
  src,
  canvas = "canvas-bacchanal",
  alt = "",
  shape = "rect",
  className = "",
  overlay = "soft",
  children,
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const showImage = src && !errored;

  const radius =
    shape === "medallion"
      ? "rounded-full"
      : shape === "arch"
      ? "rounded-t-[50%_22%] rounded-b-md"
      : "rounded-sm";

  const overlayClass =
    overlay === "strong"
      ? "bg-ink/60"
      : overlay === "soft"
      ? "bg-ink/25"
      : overlay === "none"
      ? "bg-transparent"
      : "bg-ink/40";

  return (
    <div
      className={`relative overflow-hidden grain vignette ${radius} ${canvas} ${className}`}
    >
      {showImage && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-ritual ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* readability overlay */}
      <div className={`absolute inset-0 ${overlayClass}`} />

      {/* gold hairline inner frame */}
      <div
        className={`pointer-events-none absolute inset-[10px] border border-gold/30 ${radius}`}
        aria-hidden="true"
      />

      {/* slot content (captions, titles) */}
      {children && <div className="relative z-10 h-full w-full">{children}</div>}
    </div>
  );
}
