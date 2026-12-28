import type { Exhibit } from "./exhibit-types";

// Editorial additions reviewed in the original websites on 27 December 2026.
// Preview files are actual browser screenshots; provenance lives in docs/website-preview-credits.md.
type Discovery = Pick<Exhibit, "id" | "title" | "category" | "room" | "accession" | "summary" | "paragraphs" | "curatorNote" | "creator" | "originalUrl" | "accessNote" | "mission" | "related" | "references"> & { credit: string; alt: string; date?: string };

const records: Discovery[] = [
  {
    id: "silk", title: "Silk", category: "design", room: "visual", accession: "WEB-016",
    summary: "A tiny drawing becomes a glowing, symmetrical creature.",
    creator: { name: "Yuri Vishnevsky", website: "https://weavesilk.com/" },
    originalUrl: "https://weavesilk.com/",
    paragraphs: [
      "Drag across the dark canvas and watch fine, luminous threads follow your movement. Silk turns a few strokes into mirrored patterns; its controls let you change colors and symmetry.",
      "Made by Yuri Vishnevsky, this is a drawing toy rather than an AI image generator. Your own gestures are the starting point.",
    ],
    curatorNote: "A website can simply give you something to play with. There is no right picture to make.",
    mission: "Draw three slow strokes, then change the symmetry or color and add one more. What does the shape remind you of?",
    accessNote: "JavaScript and a canvas-capable browser required. Drawing works best with a pointer or touch. Optional sound is not needed.",
    related: [
      { id: "randoma11y", reason: "Keep playing with color: compare a palette for contrast as well as appearance." },
      { id: "paper-mono", reason: "Move from glowing gestures to a type specimen you can rearrange." },
    ],
    references: [
      { title: "Silk: drawing controls and creator credit", url: "https://weavesilk.com/" },
      { title: "License linked by Silk for shared art", url: "https://creativecommons.org/licenses/by/3.0/deed.en_US" },
    ],
    credit: "Silk by Yuri Vishnevsky. Screenshot of strokes drawn in the original website; shared art: CC BY 3.0.",
    alt: "Silk in the real browser: blue and green mirrored light trails drawn on its black canvas.",
  },
  {
    id: "earth-nullschool", title: "earth", category: "science", room: "maps", accession: "WEB-017",
    summary: "Watch the atmosphere move around a spinning globe.",
    creator: { name: "Cameron Beccario / Nullschool Technologies", website: "https://earth.nullschool.net/about.html" },
    originalUrl: "https://earth.nullschool.net/",
    paragraphs: [
      "earth makes modeled wind, weather, and ocean conditions explorable on a globe. Rotate the planet, open the earth menu, and change the height, overlay, or projection to see a different pattern.",
      "Created by Cameron Beccario, the project credits the scientific agencies and models behind its layers. These are modeled conditions, not a live camera view of the planet.",
    ],
    curatorNote: "Weather stops looking like a number beside a city. A curl of wind over an ocean becomes something you can follow across a whole hemisphere.",
    mission: "Rotate the globe to find a curl in the wind. Open the earth menu and compare Surface with 250 hPa. Does the pattern stay in the same place?",
    accessNote: "JavaScript, graphics support, and data downloads required. Layers have different update times and model limitations; consult the original source for dates and interpretation.",
    related: [
      { id: "onezoom", reason: "Change scale again: follow branching life instead of moving air." },
      { id: "radio-garden", reason: "Explore the same globe through local broadcasts instead of weather models." },
    ],
    references: [{ title: "About earth: creator, data, controls and limitations", url: "https://earth.nullschool.net/about.html" }],
    credit: "earth / Cameron Beccario and Nullschool Technologies. Wind data: GFS / NCEP / US National Weather Service. Editorial interface screenshot.",
    alt: "The actual earth website showing a blue globe with green wind patterns over Africa, Asia, and the Indian Ocean.",
  },
  {
    id: "slow-roads", title: "Slow Roads", category: "culture", room: "signals", accession: "WEB-018",
    summary: "A quiet road trip with nowhere you need to arrive.",
    creator: { name: "Anslo / Topograph Interactive", website: "https://topograph.io/slowroads" },
    originalUrl: "https://slowroads.io/",
    paragraphs: [
      "Slow Roads is a browser driving game through procedurally generated scenery. Start a drive, follow a winding road, or use its autodrive control and watch the landscape unfold.",
      "Anslo describes beginning it as a hobby project combining scenic landscape generation with a simple escape. The browser edition remains freely available; the separate Steam edition has additional features.",
    ],
    curatorNote: "A small browser tab can become a change of pace. Instead of a score or a finish line, the reward is the view around the next bend.",
    mission: "Begin a drive and try Autodrive. Spend a minute noticing the roadside, then change the world or style and find a view you would stop for.",
    accessNote: "The free web edition loaded and rendered during review. Requires JavaScript and WebGL; graphics performance varies by device. Paid desktop editions are separate.",
    related: [
      { id: "window-swap", reason: "After a moving virtual landscape, borrow a still moment from somebody else's real window." },
      { id: "lax-space", reason: "See another way of turning a browser into a place to wander." },
    ],
    references: [
      { title: "Official game, creator background and web-edition details", url: "https://slowroads.io/" },
      { title: "Official developer and press kit", url: "https://topograph.io/slowroads" },
    ],
    credit: "Slow Roads by Anslo / Topograph Interactive. Unmodified game screenshot; site labels the work CC BY-NC-ND 4.0.",
    alt: "A real Slow Roads gameplay screenshot: a white car on a winding road between grassy hills and trees.",
  },
  {
    id: "evolution-of-trust", title: "The Evolution of Trust", category: "culture", room: "visual", accession: "WEB-019",
    summary: "Can a tiny game explain why we trust each other?", date: "July 2017",
    creator: { name: "Nicky Case", website: "https://ncase.me/trust/" },
    originalUrl: "https://ncase.me/trust/",
    paragraphs: [
      "Play through a sequence of choices about cooperating or cheating, then see how different strategies behave over repeated encounters. Nicky Case's illustrated interactive makes the rules visible as you try them.",
      "Published in July 2017, it is an explorable explanation of game theory and cooperation. Treat its characters as a simplified model to experiment with, rather than a complete explanation of real people.",
    ],
    curatorNote: "You get to test an idea before accepting it. The little coin machine makes abstract incentives much easier to question.",
    mission: "Play the first coin-machine choices. Predict the payoff before choosing Cooperate or Cheat, then see what changes when encounters repeat.",
    accessNote: "JavaScript required. The original estimates about 30 minutes for the full experience; start with one section if you prefer. Sound can be switched off. Fan translations are linked by the creator.",
    related: [
      { id: "the-pudding", reason: "Follow another explanation that lets you investigate an idea visually." },
      { id: "zooniverse", reason: "Take observation and careful choices into a real volunteer-research project." },
    ],
    references: [
      { title: "Original interactive and creator credit", url: "https://ncase.me/trust/" },
      { title: "Creator repository and CC0 dedication", url: "https://github.com/ncase/trust" },
    ],
    credit: "The Evolution of Trust by Nicky Case. Game interface screenshot; project dedicated to the public domain under CC0.",
    alt: "The actual Evolution of Trust game showing two hand-drawn characters, a coin machine, and Cheat and Cooperate choices.",
  },
];

export const playfulDiscoveries: Exhibit[] = records.map(({ credit, alt, ...record }) => ({
  ...record,
  slug: record.id,
  permanent: false,
  dateLabel: "CURRENT DISCOVERY",
  collection: record.title,
  status: "OPEN WEB",
  detailCategory: record.category,
  date: record.date ?? "",
  detailTitle: record.title,
  source: record.creator!.name,
  availability: "available",
  verifiedOn: "2026-12-27",
  artwork: {
    kind: "screenshot", credit,
    preview: { src: `/site-previews/${record.id}.jpg`, alt, sourceUrl: record.originalUrl!, capturedOn: "2026-12-27", width: 1280, height: 720 },
  },
}));
