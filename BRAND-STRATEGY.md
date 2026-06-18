# LYÆUS — Brand Strategy & Design System

*A niche fragrance house drawn from Bacchanalian myth.*

---

## 1 · Brand Strategy

### Name
**LYÆUS** *(li-AY-us)* — recommended.
An epithet of Dionysus/Bacchus meaning **"the loosener" / "he who releases."** Not the god of drunkenness but of *release* — the falling-away of the guarded self. It is the exact thing a great perfume does, which makes the name a thesis, not a decoration. Rare, ownable, pronounceable, and free of "Greek-goddess" cliché.

**Alternatives considered (god-name register):**
- **LIBER** — Roman god of the vine ("the free one"); strong but reads near "library." *(Kept, repurposed as the flagship fragrance.)*
- **THYRSVS** — the ivy-wound staff of the revel; concrete and ownable. *(Kept as a fragrance.)*
- **BROMIA** — from Bromios, "the roarer"; powerful but harsher.
- **OENONE / NYSA** — softer, place-and-nymph register; beautiful but less authoritative as a house. *(NYSA kept as a fragrance.)*

### Meaning & mythology
LYÆUS composes in the register of the **Bacchanal** — the sanctioned sacred hour when mortals stepped close to the divine through wine, music, and the dark. The house treats that hour as its entire subject: each fragrance is a *relic* carried out of the grove and onto the skin.

### Positioning
A museum-grade niche extrait house — the cultural depth of a private salon, the composition quality of a $250–$600 niche brand, with a single distinct territory (Bacchanalian myth) that no mainstream luxury house owns.

### Brand personality
Poetic · intelligent · sensual · classical · controlled · expensive. Never gimmicky, never cosplay.

### Target customer
The fragrance collector and cultured aesthete (30–55, global) who reads, travels to exhibitions, already knows the niche canon, and wants scent with intellectual and mythological depth — not celebrity or logo.

### Price positioning
Extrait de Parfum, $245–$520 (50–100 ml); $44–$56 altar vials; $95 discovery set credited toward purchase. Refills offered.

### Brand promise
*That pleasure, taken seriously, is a form of devotion.*

### Tagline options
1. **Wine-dark, golden, immortal.** *(primary)*
2. Perfume composed as an offering.
3. Enter the grove.
4. The vine made flesh.

### Manifesto (short)
> LYÆUS — the loosener — is the name the ancients gave the god of wine when the careful self fell away and the true one stepped forward. We compose in that register. Each fragrance is built not as a product but as an offering: wine-dark, golden, and worn close to the skin, where myth becomes scent. Drawn from the Bacchanal — satyrs and nymphs, marble and torchlight, figs split open and wine poured on warm stone — the house holds to one belief: that pleasure, taken seriously, is a form of devotion.

### Tone of voice
Classical and sensual but restrained. Short sentences. Vocabulary of *ritual, offering, grove, marble, nectar, smoke, skin, dusk, laurel, god, feast, relic, altar, golden fruit*. Banned: "smell like a goddess," "unleash your inner god," "luxury redefined," flat "timeless elegance."

---

## 2 · Visual Identity System

**Palette (extracted from the reference paintings)**
| Role | Colour | Hex |
|---|---|---|
| Ground / smoky charcoal | Ink | `#14110D` |
| Deep umber shadow | Umber | `#2A1C12` |
| Aged wine red | Wine | `#5E1A1C` |
| Oxidized gold | Gold | `#B0894C` |
| Candlelit gold | Goldlight | `#D9BC7E` |
| Parchment | Ivory | `#EFE6D2` |
| Marble white | Marble | `#E9E6DD` |
| Laurel / cypress | Laurel | `#46553A` |
| Lapis drapery | Lapis | `#2B4061` |

**Metallic treatment:** oxidized, matte-leaning gold (never shiny chrome). Gold used as hairline rules, inner frames, and gradient text on the wordmark only.

**Texture:** film-grain overlay + radial vignette on every surface to simulate aged varnish/oil on canvas. Painterly radial-gradient "grounds" stand in for / sit behind imagery.

**Typography:** Cormorant Garamond (display, light), EB Garamond (body), Jost (uppercase labels/eyebrows at wide tracking). Editorial scale with generous whitespace.

**Logo / monogram:** wordmark **LYÆUS** in light Cormorant with the Æ ligature and 0.18–0.3em tracking, set in gold gradient. Monogram: a lambda (Λ) drawn as a chalice inside a double ring — vine-seed dot above.

**Ornament system:** vine/laurel divider, laurel sprig marker, hairline gold rules. Used sparingly.

**Image treatment:** detailed *crops* of old-master paintings, masked in three antique shapes — **rectangle**, **arch** (fresco fragment), **medallion** (circular cameo) — each seated in shadow with a gold inner frame, grain, and vignette. Dark overlays guarantee text contrast.

**Bottle / packaging / label:** weighted glass tinted to each fragrance's colour; oxidized-gold collar; letterpress label on cotton parchment; parchment-lined boxes; refill service.

---

## 3 · The Collection (6 offerings)

| Fragrance | Myth | Family | Key notes | From |
|---|---|---|---|---|
| **LIBER** | Bacchus / the vine | Wine·Fig·Oud | Black fig, wine accord → oud, tobacco leather | $52 |
| **ARIADNE** | The crowned bride of Naxos | Rose·Saffron·Amber | Saffron, salt, Turkish rose → white amber | $52 |
| **THYRSUS** | The satyr's wand | Ivy·Pine·Leather | Ivy, galbanum, pine → leather, vetiver | $50 |
| **NYSA** | The sacred grove | Fig leaf·Laurel·Myrrh | Fig leaf, laurel → vetiver, myrrh, cedar | $44 |
| **ORACVLVM** | The altar smoke | Incense·Myrrh·Rose | Frankincense, dark rose → myrrh, guaiac | $56 |
| **MELISSA** | The honey nymph | Honey·Fig·Amber | Bitter orange, fig → raw honey, tonka, amber | $48 |

Full poetic copy, hero lines, mood tags, label colours and pricing live in `src/data/fragrances.js`.

---

## 4 · Sitemap

Home · Collection · Fragrance (product) · Discovery Set · About/Mythology ·
Ritual & Notes Guide · Journal · Private Consultation · Cart drawer · Footer · 404.

## 5 · Homepage section plan
Hero (parallax + candlelight) → Brand intro/manifesto → Featured three → Mythology (full-bleed) → Collection-as-chapters editorial → Craftsmanship → Marble/drapery editorial → Ritual (compact) → LIBER spotlight → Private List invitation → Footer.

## 6 · UI components
Navigation, MobileNav, Hero, BrandIntro, FeaturedFragrances, ProductCard, FragranceNotes, MythologySection, EditorialImageBlock, CollectionGrid, RitualStory, Craftsmanship, NewsletterInvite, Footer, CartDrawer, ImageFrame, ScrollReveal, Ornament (Monogram/VineDivider/LaurelMark).

## 7 · UX & motion
Slow scroll-triggered reveals (1.1s, ease `cubic-bezier(0.16,1,0.3,1)`), hero parallax + candlelight flicker, image scale on hover, draw-on link underlines, high contrast between dark antique and ivory editorial sections. All motion respects `prefers-reduced-motion`. Keyboard-accessible nav, focus rings, semantic landmarks, alt text, lazy-loaded responsive images.
