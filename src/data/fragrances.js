// LYÆUS — the collection.
// Six compositions, each an offering drawn from the Bacchanal.
// Pricing sits in the $245–$520 niche extrait range. The `canvas`
// field maps to a painterly CSS ground in index.css; the `image`
// field is the slot for a real reference crop (see /public/assets).

export const fragrances = [
  {
    id: "liber",
    name: "LIBER",
    subtitle: "The Free One · after Bacchus",
    family: "Ambrée — Wine & Fig & Oud",
    concentration: "Extrait de Parfum · 24%",
    myth:
      "Liber, the Roman god of the vine and of release — Bacchus crowned in ivy, who looses the knot of the careful self. The first offering of the house, poured wine-dark from the krater.",
    poem:
      "Wine spilled across warm stone at dusk; the god enters the grove and the air grows heavier with fruit and smoke.",
    description:
      "The wine-dark heart of LYÆUS. Crushed black fig and a drop of vintage from the altar open over resinous oud and tanned leather, until the whole composition smoulders like a feast burning low. Worn close to the skin, it is unmistakably an offering.",
    hero:
      "Poured from the krater at the hour the torches are lit — fig, wine, and oud, the god made wearable.",
    phrase: "The vine made flesh.",
    mood: ["Wine-dark", "Resinous", "Nocturnal"],
    notes: {
      top: ["Black Fig", "Bergamot", "Bacchic Wine Accord"],
      heart: ["Davana", "Iris Root", "Fig Leaf"],
      base: ["Oud", "Tobacco Leather", "Labdanum", "Vanilla Bourbon"],
    },
    color: { name: "Wine-dark glass & oxidized gold", hex: "#5E1A1C" },
    accent: "#B0894C",
    canvas: "canvas-wine",
    image: "/assets/painting-bacchanal-feast.jpg",
    featured: true,
    prices: [
      { size: "10 ml", label: "Altar vial", price: 52 },
      { size: "50 ml", label: "Extrait", price: 285 },
      { size: "100 ml", label: "Extrait", price: 460 },
    ],
  },
  {
    id: "ariadne",
    name: "ARIADNE",
    subtitle: "The Crowned · the abandoned bride",
    family: "Floral Ambrée — Rose & Saffron & Amber",
    concentration: "Extrait de Parfum · 22%",
    myth:
      "Left sleeping on the shore of Naxos, Ariadne wakes to find a god where a mortal had stood. Her grief turns to a crown of stars. A fragrance of bittersweet ascent.",
    poem:
      "Salt on the wind, a thread let go, and then — gold. Sorrow refined into something that glitters and will not break.",
    description:
      "A rose held between tears and triumph. Saffron and a thread of salt open the composition like sea air at dawn; Turkish rose and orris give it a marble coolness, before white amber and benzoin warm it into the constellation she becomes.",
    hero:
      "Grief refined into gold — saffron, rose, and a crown of amber, worn by the woman a god could not leave behind.",
    phrase: "She woke, and was crowned.",
    mood: ["Bittersweet", "Luminous", "Regal"],
    notes: {
      top: ["Saffron", "Sea Salt Accord", "Pink Pepper"],
      heart: ["Turkish Rose", "Orris Butter", "Magnolia"],
      base: ["White Amber", "Benzoin", "Sandalwood", "Ambrette"],
    },
    color: { name: "Lapis drapery blue & gold leaf", hex: "#2B4061" },
    accent: "#D9BC7E",
    canvas: "canvas-lapis",
    image: "/assets/painting-ariadne-drapery.jpg",
    featured: true,
    prices: [
      { size: "10 ml", label: "Altar vial", price: 52 },
      { size: "50 ml", label: "Extrait", price: 295 },
      { size: "100 ml", label: "Extrait", price: 475 },
    ],
  },
  {
    id: "thyrsus",
    name: "THYRSUS",
    subtitle: "The Wand of the Revel · the satyr's relic",
    family: "Woody Leather — Ivy & Pine & Smoke",
    concentration: "Extrait de Parfum · 25%",
    myth:
      "The thyrsus: a staff of fennel wound with ivy, tipped with a pine-cone, carried by satyrs into the wild dance. Struck against the earth, it brought forth wine and honey.",
    poem:
      "Bare feet on bruised herbs, resin under the nails, the animal warmth of bodies that have danced past nightfall.",
    description:
      "The untamed pulse of the Bacchanal. Crushed ivy and galbanum bleed green over Mediterranean pine and clary sage, then the floor drops to castoreum-warm leather, smoke, and earth. The most carnal composition in the house — a relic of the dance.",
    hero:
      "Ivy, pine resin, and warm leather struck from the earth — the wild half of the god, for the skin that wants it.",
    phrase: "Strike the earth; the wild answers.",
    mood: ["Untamed", "Green", "Animalic"],
    notes: {
      top: ["Ivy Leaf", "Galbanum", "Black Pepper"],
      heart: ["Pine Resin", "Clary Sage", "Cypress"],
      base: ["Leather", "Castoreum Accord", "Vetiver", "Oakmoss"],
    },
    color: { name: "Laurel green & smoked bronze", hex: "#46553A" },
    accent: "#B0894C",
    canvas: "canvas-grove",
    image: "/assets/painting-satyr-revel.jpg",
    featured: true,
    prices: [
      { size: "10 ml", label: "Altar vial", price: 50 },
      { size: "50 ml", label: "Extrait", price: 265 },
      { size: "100 ml", label: "Extrait", price: 430 },
    ],
  },
  {
    id: "nysa",
    name: "NYSA",
    subtitle: "The Sacred Grove · where the god was raised",
    family: "Green Woody — Fig Leaf & Laurel & Myrrh",
    concentration: "Eau de Parfum · 20%",
    myth:
      "Nysa, the hidden mountain grove where nymphs raised the infant god among vines and shade. A green sanctuary, cool with leaf-shadow and old resin.",
    poem:
      "Dappled light through a canopy, sap on a broken stem, the quiet of a place that has kept a secret for an age.",
    description:
      "A walk into the grove at the cool of the day. Fig leaf and crushed laurel breathe green and milky over cypress and tomato leaf, settling into vetiver, myrrh, and pale cedar — the scent of sacred shade and the patience of growing things.",
    hero:
      "Fig leaf, laurel, and resin in the cool of the grove — the green sanctuary that raised a god.",
    phrase: "Shade kept for a god.",
    mood: ["Verdant", "Serene", "Resinous"],
    notes: {
      top: ["Fig Leaf", "Laurel", "Tomato Leaf"],
      heart: ["Cypress", "Violet Leaf", "Mastic"],
      base: ["Vetiver", "Myrrh", "Pale Cedar", "Moss"],
    },
    color: { name: "Verde antico & parchment", hex: "#313E29" },
    accent: "#D9BC7E",
    canvas: "canvas-grove",
    image: "/assets/painting-grove-foliage.jpg",
    featured: false,
    prices: [
      { size: "10 ml", label: "Altar vial", price: 44 },
      { size: "50 ml", label: "Eau de Parfum", price: 245 },
      { size: "100 ml", label: "Eau de Parfum", price: 390 },
    ],
  },
  {
    id: "oraculum",
    name: "ORACVLVM",
    subtitle: "The Prophetic Smoke · incense of the altar",
    family: "Incense Resinous — Frankincense & Myrrh & Rose",
    concentration: "Extrait de Parfum · 26%",
    myth:
      "Before the feast, the offering: smoke rising from the altar, the priestess reading the gods in its drift. A fragrance of threshold and trance.",
    poem:
      "Cool stone, a coal touched to resin, the slow grey rope of smoke that carries a prayer out of the body.",
    description:
      "The most sacred composition of the house. Frankincense and elemi rise cold and silvered over a still, dark rose and saffron, then deepen into myrrh, guaiac, and ambergris — incense as a state of mind. Worn for ritual, not for company.",
    hero:
      "Frankincense, myrrh, and a still dark rose — the grey smoke that carries the prayer. An offering, not a perfume.",
    phrase: "Smoke that reads the gods.",
    mood: ["Sacred", "Smoky", "Meditative"],
    notes: {
      top: ["Frankincense", "Elemi", "Saffron"],
      heart: ["Dark Rose", "Incense Absolute", "Cistus"],
      base: ["Myrrh", "Guaiac Wood", "Ambergris Accord", "Olibanum"],
    },
    color: { name: "Smoked charcoal & oxidized gold", hex: "#14110D" },
    accent: "#B0894C",
    canvas: "canvas-dusk",
    image: "/assets/painting-altar-smoke.jpg",
    featured: false,
    prices: [
      { size: "10 ml", label: "Altar vial", price: 56 },
      { size: "50 ml", label: "Extrait", price: 320 },
      { size: "100 ml", label: "Extrait", price: 520 },
    ],
  },
  {
    id: "melissa",
    name: "MELISSA",
    subtitle: "The Honey Nymph · golden fruit & comb",
    family: "Gourmand Solaire — Honey & Fig & Amber",
    concentration: "Extrait de Parfum · 22%",
    myth:
      "Melissa, the nymph who first gave honey to mortals — the golden surplus of the grove, the sweetness the feast is built upon. Warm, edible, unhurried light.",
    poem:
      "Honeycomb broken in the sun, ripe fruit gone soft, the drowsy gold of an afternoon that refuses to end.",
    description:
      "The golden hour of the collection. Bitter orange and ripe fig open over a true raw-honey accord and beeswax, warmed all the way down by labdanum, tonka, and amber. Sweet, yes — but with the patience and depth of something poured slowly.",
    hero:
      "Raw honey, ripe fig, and amber — the golden surplus of the grove, worn warm against the skin.",
    phrase: "The grove's golden surplus.",
    mood: ["Golden", "Honeyed", "Warm"],
    notes: {
      top: ["Bitter Orange", "Ripe Fig", "Mirabelle"],
      heart: ["Raw Honey Accord", "Beeswax", "Orange Blossom"],
      base: ["Labdanum", "Tonka Bean", "Amber", "Sandalwood"],
    },
    color: { name: "Golden amber glass & honey", hex: "#B0894C" },
    accent: "#D9BC7E",
    canvas: "canvas-dusk",
    image: "/assets/painting-cherub-golden.jpg",
    featured: false,
    prices: [
      { size: "10 ml", label: "Altar vial", price: 48 },
      { size: "50 ml", label: "Extrait", price: 275 },
      { size: "100 ml", label: "Extrait", price: 445 },
    ],
  },
];

export const getFragrance = (id) => fragrances.find((f) => f.id === id);

export const featured = fragrances.filter((f) => f.featured);

// The Discovery Set — the house's invitation.
export const discoverySet = {
  id: "the-six-offerings",
  name: "The Six Offerings",
  subtitle: "Discovery Set",
  price: 95,
  appliedCredit: 95,
  description:
    "All six compositions in 2 ml altar vials, presented in a parchment-lined case with the ritual of each. The whole pantheon, before you choose which god to keep. Your $95 is credited in full toward any full bottle.",
  contents: fragrances.map((f) => ({ id: f.id, name: f.name, subtitle: f.subtitle })),
  image: "/assets/painting-bacchanal-wide.jpg",
};
