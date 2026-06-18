# LYÆUS — Maison de Parfum

A complete concept website for a fictional niche fragrance house drawn from
Bacchanalian myth — Greek/Roman antiquity, the sacred revel, old-master oil
painting, marble, wine, oxidized gold. Built as a real, runnable codebase.

> *Born from the shadowed groves of ancient revels — wine-dark, golden, and immortal.*

## Stack
- **React 18** + **Vite 5** (fast dev server, simple build)
- **Tailwind CSS 3** with custom design tokens (palette drawn from the paintings)
- **Framer Motion** for slow, restrained reveals & parallax
- **React Router 6** for the multi-page experience
- Component-based architecture, fully responsive, no backend required

## Run it

```bash
cd lyaeus
npm install
npm run dev      # opens http://localhost:5173
```

Build for production:

```bash
npm run build
npm run preview
```

## Pages
`/` Home · `/collection` · `/fragrance/:id` (product) · `/discovery` ·
`/about` (mythology) · `/ritual` (ritual + notes guide) · `/journal` ·
`/contact` (private consultation) · 404.

## Images
Every image is a **slot** that falls back to a painterly gradient ground, so the
site is visually complete out of the box. To use your reference paintings, drop
files into `public/assets/` — see **`public/assets/README.md`** for the exact
filename → painting map and crop guidance.

## Project structure
```
src/
  components/   Hero, Navigation, MobileNav, ProductCard, FragranceNotes,
                MythologySection, EditorialImageBlock, CollectionGrid,
                RitualStory, Craftsmanship, NewsletterInvite, Footer,
                CartDrawer, ImageFrame, ScrollReveal, Ornament
  pages/        Home, Collection, Product, DiscoverySet, About, Ritual,
                Journal, Contact, NotFound
  context/      CartContext (in-memory cart + drawer)
  data/         fragrances.js (the 6 compositions), site.js (nav/manifesto/
                ritual/notes/journal/craftsmanship)
  index.css     global atmosphere: grain, vignette, painterly grounds, type
tailwind.config.js   design tokens (colors, fonts, motion)
```

## Design tokens (palette extracted from the references)
`ink #14110D` · `umber #2A1C12` · `wine #5E1A1C` · `gold #B0894C` ·
`goldlight #D9BC7E` · `ivory #EFE6D2` · `marble #E9E6DD` · `laurel #46553A` ·
`lapis #2B4061`. Type: Cormorant Garamond (display), EB Garamond (text),
Jost (labels/eyebrows).

*A concept project. LYÆUS is a fictional brand; pricing and copy are illustrative.*
