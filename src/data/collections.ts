import { PRODUCTS, inCategory, type CategoryKey, type Product } from "./products";

export type Collection = {
  slug: string;
  name: string;
  eyebrow: string;
  intro: string;
  story: string[];
  cover: string; // product slug whose image is the cover
  match: (p: Product) => boolean;
  sourceCount?: number;
};

const cats = (...c: CategoryKey[]) => (p: Product) => c.some((k) => inCategory(p, k));

export const COLLECTIONS: Collection[] = [
  {
    slug: "living-room",
    name: "Living Room",
    eyebrow: "Collection I",
    intro: "Live like royalty in your own home.",
    story: [
      "Let your living room be a grand statement of luxury and timelessness — a place where history's elegance meets modern comfort, designed exclusively for the very, very important.",
      "Sofas, statement chairs, middle tables and cabinets, from the French grace of Le Marais to the gilded drama of our Versace-styled suites.",
    ],
    cover: "le-marais-living-room-set",
    match: cats("living-room"),
    sourceCount: 136,
  },
  {
    slug: "bedroom",
    name: "Bedroom",
    eyebrow: "Collection II",
    intro: "Private rooms, dressed with ceremony.",
    story: [
      "Beds, armoires, bergères and dressing mirrors composed as complete suites — classical silhouettes for the most personal room in the house.",
      "Explore Le Marais and Trianon bedroom collections, historic royal beds and The Dignitary's Den.",
    ],
    cover: "le-marais-bedroom-collection-2",
    match: cats("bedroom"),
    sourceCount: 72,
  },
  {
    slug: "dining",
    name: "Dining",
    eyebrow: "Collection III",
    intro: "Tables set for occasions worth remembering.",
    story: [
      "Dining suites built around the long table — Biedermeier restraint, Le Marais refinement and the unmistakable presence of the Versace Royal sets.",
      "Every suite can be discussed with our team for seating count, finish and upholstery.",
    ],
    cover: "le-marais-dining-room-set",
    match: cats("dining"),
    sourceCount: 57,
  },
  {
    slug: "office",
    name: "Office",
    eyebrow: "Collection IV",
    intro: "Executive rooms with authority.",
    story: [
      "Executive desks, bureaux plats, writing desks and complete office ensembles for leaders who receive guests as often as they sign papers.",
      "From the Louis XVI Writing Desk to the Gilt Bronze Executive Desk and cigar essentials.",
    ],
    cover: "versace-office-set",
    match: cats("office"),
    sourceCount: 27,
  },
  {
    slug: "antiques",
    name: "Antiques & Reproductions",
    eyebrow: "Heritage",
    intro: "Antique and reproduction furniture, in the European tradition.",
    story: [
      "Jamila Home's roots are in antique and reproduction furniture — pieces named for the forms and makers of the great cabinetmaking traditions: cabriole legs, acanthus carving, Gillow, Biedermeier, the bergère and the armoire.",
      "Each piece is best experienced in person. Our showroom team can walk you through provenance, finish and care.",
    ],
    cover: "biedermeier-royal-set",
    match: (p) => p.style === "Antique" || p.style === "Biedermeier" || p.style === "Louis XVI",
  },
  {
    slug: "classical",
    name: "Thrones & Classical",
    eyebrow: "Statement",
    intro: "Seats of honour and French classical composition.",
    story: [
      "Thrones, gilt seats and classical suites made for ceremony — formal receptions, photo studios, palaces and the grandest private rooms.",
      "Alongside them, the French classical lines of Le Marais and Trianon.",
    ],
    cover: "imperial-seat",
    match: (p) => p.category === "thrones" || p.style === "French Classical",
  },
  {
    slug: "decor",
    name: "Décor & Lighting",
    eyebrow: "Collection V",
    intro: "The finishing light, reflection and display.",
    story: [
      "Chandeliers, mirrors, vitrines and home bars — the pieces that complete a room and catch the eye first.",
      "Visit Jamila Decor on Aggrey Street to see the lighting collection in person.",
    ],
    cover: "starlight-of-serenity",
    match: cats("chandeliers", "mirrors", "vitrines"),
    sourceCount: 79,
  },
  {
    slug: "taxidermy",
    name: "Taxidermy",
    eyebrow: "Collection VI",
    intro: "Untamed beauty, officially certified.",
    story: [
      "Explore the untamed beauty where nature roars with life — curated statement taxidermy for grand residences and executive spaces.",
      "We provide official certificates for completed taxidermy work, ensuring authenticity and compliance with relevant regulations.",
    ],
    cover: "into-the-wild",
    match: cats("taxidermy"),
  },
];

export const getCollection = (slug: string) => COLLECTIONS.find((c) => c.slug === slug);
export const productsIn = (c: Collection) => PRODUCTS.filter(c.match);

/** Furniture styles evidenced on jamilahome.com (about page + product names). */
export const STYLE_STORIES = [
  { name: "Louis XVI", era: "France · late 18th c.", text: "Straight fluted legs, laurel and ribbon ornament — neoclassical order after rococo exuberance. Seen in our Louis XVI Writing Desk.", slug: "the-louis-xvi-writing-desk" },
  { name: "Biedermeier", era: "Central Europe · 1815–1848", text: "Clean, architectural forms and warm figured veneers. Interpreted in our Biedermeier dining sets.", slug: "biedermeier-royal-set-ii" },
  { name: "Regency", era: "England · early 19th c.", text: "Elegant, classical restraint for dining rooms and libraries — a cornerstone of the Jamila Home Antiques tradition.", slug: "gillow" },
  { name: "French Classical", era: "Le Marais · Trianon", text: "Carved frames, gilding and upholstered grace, gathered in the Le Marais and Trianon collections.", slug: "le-marais-collection" },
] as const;
