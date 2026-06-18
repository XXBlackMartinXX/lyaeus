/** @type {import('tailwindcss').Config} */
// LYÆUS design tokens — palette extracted from the Bacchanal reference paintings:
// umber shadow, oxidized gold, parchment ivory, wine-dark red, laurel green,
// lapis drapery blue, marble white, candlelight warmth.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14110D",        // smoky charcoal / near-black ground
        umber: "#2A1C12",      // deep umber shadow
        umberlight: "#3C2A1B",
        wine: "#5E1A1C",       // aged wine red
        winedeep: "#3F1213",
        gold: "#B0894C",       // oxidized gold
        goldlight: "#D9BC7E",  // candlelit gold highlight
        goldpale: "#E7D6AC",
        ivory: "#EFE6D2",      // parchment ivory
        ivorydeep: "#E2D4B8",
        marble: "#E9E6DD",     // marble white
        laurel: "#46553A",     // laurel / cypress green
        laureldeep: "#313E29",
        lapis: "#2B4061",      // lapis drapery blue
        lapisdeep: "#1B2B45",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        serif: ['"EB Garamond"', "serif"],
        sans: ["Jost", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        ritual: "0.42em",
        wide2: "0.22em",
      },
      maxWidth: {
        editorial: "78rem",
      },
      transitionTimingFunction: {
        ritual: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        shimmer: {
          "0%,100%": { opacity: "0.55", transform: "translateY(0)" },
          "50%": { opacity: "0.9", transform: "translateY(-2px)" },
        },
        grainshift: {
          "0%,100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-1.5%, 1%)" },
        },
      },
      animation: {
        shimmer: "shimmer 6s ease-in-out infinite",
        grain: "grainshift 8s steps(6) infinite",
      },
    },
  },
  plugins: [],
};
