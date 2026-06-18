// LYÆUS — site-wide content: navigation, manifesto, journal, notes guide.

export const nav = [
  { label: "The Collection", to: "/collection" },
  { label: "Discovery", to: "/discovery" },
  { label: "Mythology", to: "/about" },
  { label: "The Ritual", to: "/ritual" },
  { label: "Journal", to: "/journal" },
  { label: "Consultation", to: "/contact" },
];

export const manifesto = {
  eyebrow: "Maison de Parfum · Founded in the Grove",
  title: "Perfume as offering.",
  body: [
    "LYÆUS — the loosener, the one who frees — is the name the ancients gave the god of wine when the careful self fell away and the true one stepped forward.",
    "We compose in that register. Each fragrance is built not as a product but as an offering: wine-dark, golden, and made to be worn close to the skin, where myth becomes scent.",
    "Drawn from the Bacchanal — the sacred revel of satyrs and nymphs, of marble and torchlight, of figs split open and wine poured on warm stone — the house holds to one belief: that pleasure, taken seriously, is a form of devotion.",
  ],
};

export const taglines = [
  "Wine-dark, golden, immortal.",
  "Perfume composed as an offering.",
  "Enter the grove.",
  "The vine made flesh.",
];

// The four-part Ritual / Notes guide
export const ritualSteps = [
  {
    n: "I",
    title: "The Anointing",
    body:
      "An extrait is not sprayed; it is placed. Touch the stopper to the pulse — the throat, the inner wrist, the warm hollow behind the ear — where the body's heat will lift the composition slowly through the evening.",
  },
  {
    n: "II",
    title: "The Waiting",
    body:
      "Give the offering a moment to open. The top notes are the procession; the heart is the feast; the base is what remains on the altar at dawn. Do not judge a fragrance by its first minute.",
  },
  {
    n: "III",
    title: "The Pairing",
    body:
      "Wear LIBER to a long table and candlelight. Wear ORACVLVM alone, before something that matters. NYSA belongs to morning and open windows. Let the hour choose the god.",
  },
  {
    n: "IV",
    title: "The Keeping",
    body:
      "Light is the enemy of myth. Keep each flacon in its box, away from heat and sun. An extrait, well kept, will deepen for years — as a good vintage does.",
  },
];

// Olfactive families used across the house — the "notes guide"
export const noteFamilies = [
  {
    name: "Wine & Fruit",
    canvas: "canvas-wine",
    notes: ["Bacchic Wine Accord", "Black Fig", "Davana", "Mirabelle"],
    text: "The fruit of the vine and the tree — split, ripened, fermented. The sweetness that the whole feast is poured around.",
  },
  {
    name: "Resin & Smoke",
    canvas: "canvas-dusk",
    notes: ["Frankincense", "Myrrh", "Labdanum", "Guaiac"],
    text: "What rises from the altar. The sacred, vaporous spine of the house — cool, grey, and devotional.",
  },
  {
    name: "Green & Grove",
    canvas: "canvas-grove",
    notes: ["Fig Leaf", "Laurel", "Ivy", "Cypress", "Vetiver"],
    text: "Leaf-shadow and crushed stem. The cool, living green of the sacred wood that raised the god.",
  },
  {
    name: "Skin & Leather",
    canvas: "canvas-bacchanal",
    notes: ["Leather", "Castoreum", "Tobacco", "Oud", "Amber"],
    text: "The animal warmth of the dance. Where the composition stops being a perfume and becomes a presence.",
  },
];

export const journal = [
  {
    id: "on-the-wine-dark",
    title: "On the Wine-Dark",
    kicker: "Note · Composition",
    date: "Vintage MMXXV",
    excerpt:
      "Homer called the sea wine-dark — oînops, wine-faced. We borrowed the word for a colour that is less about red than about depth: the look of something seen by torchlight, half in shadow.",
    canvas: "canvas-wine",
    image: "/assets/painting-bacchanal-feast.jpg",
  },
  {
    id: "the-grove-as-place",
    title: "The Grove as a State of Mind",
    kicker: "Essay · Mythology",
    date: "Vintage MMXXV",
    excerpt:
      "Nysa was never on any map. The grove that raised the god is a place you enter by changing — by letting the careful self fall away. Every fragrance in the house is a door to it.",
    canvas: "canvas-grove",
    image: "/assets/painting-grove-foliage.jpg",
  },
  {
    id: "smoke-and-prayer",
    title: "Smoke, and the Shape of a Prayer",
    kicker: "Note · Ingredients",
    date: "Vintage MMXXV",
    excerpt:
      "Frankincense was worth its weight in gold because it did something no other substance could: it made the invisible visible. Smoke is a prayer you can see leave the body.",
    canvas: "canvas-dusk",
    image: "/assets/painting-altar-smoke.jpg",
  },
];

export const craftsmanship = [
  {
    title: "Small-batch extrait",
    text: "Each composition is macerated for no fewer than eight weeks and poured in batches of a few hundred. Concentrations run from 20% to 26% — extrait strength, built to last on skin from dusk past midnight.",
  },
  {
    title: "Naturals at the core",
    text: "Turkish rose, Somali frankincense, Haitian vetiver, real beeswax absolute. We build around naturals and use synthetics only where they make a note truer, never cheaper.",
  },
  {
    title: "The flacon",
    text: "Weighted glass tinted to each fragrance's colour, an oxidized-gold collar, and a label printed letterpress on cotton parchment. Refills are offered for every full bottle, returned to the house.",
  },
];
