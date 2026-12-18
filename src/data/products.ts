/**
 * Product data — curated from the live jamilahome.com WooCommerce catalogue
 * (588 items at time of research). Names, slugs, categories and images are the
 * client's own. No prices, stock levels, dimensions or materials are published
 * on the source site, so none are invented here. `details` exists only where the
 * source product page actually describes the piece.
 *
 * To extend: copy any product from jamilahome.com/shop/ — slug = the URL slug,
 * img = path after /wp-content/uploads/.
 */

export type CategoryKey =
  | "living-room"
  | "bedroom"
  | "dining"
  | "office"
  | "thrones"
  | "vitrines"
  | "chandeliers"
  | "mirrors"
  | "taxidermy";

export type Product = {
  slug: string;
  name: string;
  category: CategoryKey;
  also?: CategoryKey[];
  line?: string;
  style?: string;
  img: string;
  summary?: string;
  details?: [string, string][];
  idealFor?: string[];
};

export const UPLOADS = "https://jamilahome.com/wp-content/uploads/";

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  "living-room": "Living Room",
  bedroom: "Bedroom",
  dining: "Dining Room",
  office: "Office",
  thrones: "Thrones",
  vitrines: "Vitrines & Home Bars",
  chandeliers: "Chandeliers",
  mirrors: "Mirrors",
  taxidermy: "Taxidermy",
};

/** Item counts per category on the live catalogue (for context, not inventory). */
export const SOURCE_COUNTS: Partial<Record<CategoryKey, number>> = {
  "living-room": 136,
  bedroom: 72,
  dining: 57,
  office: 27,
  chandeliers: 55,
  vitrines: 13,
  mirrors: 11,
  thrones: 10,
};
export const SOURCE_TOTAL = 588;

const W23 = "2023/11/WhatsApp-Image-2023-11-18-at-";
const W23D = "2023/12/WhatsApp-Image-2023-12-02-at-";
const W24 = "2024/06/WhatsApp-Image-2024-06-07-at-";

const p = (
  slug: string,
  name: string,
  category: CategoryKey,
  img: string,
  extra: Partial<Product> = {},
): Product => ({ slug, name, category, img, ...extra });

export const PRODUCTS: Product[] = [
  // ——— Thrones ———
  p("imperial-seat", "Imperial Seat", "thrones", "2025/05/imperial-seat-500x500.jpg", {
    line: "Imperial",
    style: "Regal",
    summary:
      "A commanding seat with a high, crested backrest, hand-carved detailing and deep red velvet upholstery — made to tell a story of prestige.",
    details: [
      ["Frame", "Solid hardwood"],
      ["Detailing", "Hand-carved, gold-accented trim"],
      ["Backrest", "High back with regal crest"],
      ["Upholstery", "Deep red velvet"],
      ["Legs", "Lion-claw feet"],
    ],
    idealFor: ["Formal rooms", "Photo studios", "Ceremonial events"],
  }),
  p("red-imperial-throne", "Red Imperial Throne", "thrones", "2025/05/red-imperial-500x500.jpg", {
    line: "Imperial",
    style: "Regal",
    summary:
      "A throne-style accent chair in crimson velvet with ornate carving and plush cushioning — a regal centrepiece for any formal setting.",
    details: [
      ["Frame", "Solid wood"],
      ["Upholstery", "Crimson velvet"],
      ["Decoration", "Ornate carvings"],
      ["Cushioning", "Plush"],
    ],
    idealFor: ["Formal living rooms", "Photo studios", "Events"],
  }),
  p("queens-radiance", "Queen's Radiance", "thrones", `${W23}13.24.07-500x500.jpeg`, { style: "Regal" }),
  p("crowned-glory", "Crowned Glory", "thrones", `${W23}13.23.39-4-500x500.jpeg`, { style: "Regal" }),
  p("dynasty-perch", "Dynasty Perch", "thrones", `${W23}13.19.04-2-500x500.jpeg`, { style: "Regal" }),
  p("monarchs-pinnacle", "Monarch's Pinnacle", "thrones", `${W23}13.19.00-2-500x500.jpeg`, { style: "Regal" }),
  p("regal-eminence", "Regal Eminence", "thrones", `${W23}12.09.59-4-500x500.jpeg`, { style: "Regal" }),
  p("imperial-crest", "Imperial Crest", "thrones", `${W23}12.09.59-2-500x500.jpeg`, { line: "Imperial", style: "Regal" }),
  p("edwardian-imperial-seat", "Imperial Gilt Seat", "thrones", "2023/11/K2-e1699969815594-500x500.png", { line: "Imperial", style: "Regal" }),
  p("arthurs-legacy-chair", "Royal Throne Chair", "thrones", "2023/11/K1-500x500.png", { style: "Regal" }),

  // ——— Dining ———
  p("exquisite-dining-room-set", "Exquisite Dining Room Set", "dining", "2025/05/exquisite-dining-500x500.jpg"),
  p("le-marais-dining-room-set-ii", "Le Marais Dining Room Set II", "dining", "2024/11/001f5b3a-fcfa-4052-a7d0-092cd061a287-500x500.jpg", { line: "Le Marais", style: "French Classical" }),
  p("le-marais-dining-room-set", "Le Marais Dining Room Set", "dining", "2024/11/Le-Marais-Collection-500x500.jpg", { line: "Le Marais", style: "French Classical" }),
  p("le-marais-dining", "Le Marais Dining", "dining", "2024/11/Le-Marais-Collection-001-500x500.jpg", { line: "Le Marais", style: "French Classical" }),
  p("versace-royal-5", "Versace Royal", "dining", "2024/11/daining-set-4-500x500.jpg", { line: "Versace", style: "Versace" }),
  p("versace-royal-4", "Versace Royal", "dining", "2024/11/daining-set-3-500x500.jpg", { line: "Versace", style: "Versace" }),
  p("treasured-trove-2", "Versace Royal", "dining", "2024/11/daining-set-2-500x500.jpg", { line: "Versace", style: "Versace" }),
  p("biedermeier-royal-set-ii", "Biedermeier Royal Set II", "dining", "2024/11/daining-set-2-1-500x500.jpg", { line: "Biedermeier", style: "Biedermeier" }),
  p("biedermeier-royal-set", "Biedermeier Royal Set", "dining", "2024/11/daining-set-1-1-500x500.jpg", { line: "Biedermeier", style: "Biedermeier" }),
  p("biedermeier-set", "Biedermeier Set", "dining", "2024/11/daining-set-1-500x500.jpg", { line: "Biedermeier", style: "Biedermeier" }),
  p("antiquity-emporium-2", "Antiquity Emporium", "dining", "2024/11/daining-set-500x500.jpg", { style: "Antique" }),
  p("cabochon", "Cabochon", "dining", `${W24}2.05.43-PM1-500x500.jpeg`, { style: "Antique" }),

  // ——— Living room ———
  p("le-marais-collection", "Le Marais Collection", "living-room", "2024/11/Le-Marais-Collection-06-500x500.jpg", { line: "Le Marais", style: "French Classical" }),
  p("le-marais-living-room-set", "Le Marais Living Room Set", "living-room", "2024/11/Le-Marais-Collection-05-500x500.jpg", { line: "Le Marais", style: "French Classical" }),
  p("versace-4", "Versace", "living-room", "2024/11/living-room-5-500x500.jpg", { line: "Versace", style: "Versace" }),
  p("versace-3", "Versace", "living-room", "2024/11/living-room-4-500x500.jpg", { line: "Versace", style: "Versace" }),
  p("versace-2", "Versace", "living-room", "2024/11/living-room-2-500x500.jpg", { line: "Versace", style: "Versace" }),
  p("versace", "Versace", "living-room", "2024/11/living-room-1-500x500.jpg", { line: "Versace", style: "Versace" }),
  p("cabriole-leg", "Cabriole Leg", "living-room", `${W24}2.08.08-PM-500x500.jpeg`, { style: "Antique" }),
  p("braiding", "Braiding", "living-room", `${W24}2.08.10-PM-500x500.jpeg`, { style: "Antique" }),
  p("biedermeier-3", "Biedermeier", "living-room", `${W24}2.05.40-PM-500x500.jpeg`, { line: "Biedermeier", style: "Biedermeier" }),
  p("gillow-2", "Gillow", "living-room", `${W24}2.06.41-PM-3-500x500.jpeg`, { style: "Antique" }),
  p("gillow", "Gillow", "living-room", `${W24}2.06.41-PM1-500x500.jpeg`, { style: "Antique" }),
  p("acanthus", "Acanthus", "living-room", `${W24}2.06.42-PM-500x500.jpeg`, { style: "Antique" }),

  // ——— Bedroom ———
  p("le-marais-bedroom-collection-2", "Le Marais Bedroom Collection", "bedroom", "2024/11/Le-Marais-Collection-04-500x500.jpg", { line: "Le Marais", style: "French Classical" }),
  p("le-marais-bedroom-collection", "Le Marais Bedroom Collection", "bedroom", "2024/11/Le-Marais-Collection-03-500x500.jpg", { line: "Le Marais", style: "French Classical" }),
  p("bergere", "Bergère", "bedroom", `${W24}2.06.31-PM-500x500.jpeg`, { style: "Antique" }),
  p("armoire", "Armoire", "bedroom", `${W24}2.06.33-PM-500x500.jpeg`, { also: ["mirrors"], style: "Antique" }),
  p("historic-royal-bed", "Historic Royal Bed", "bedroom", `${W24}2.06.37-PM2-1-500x500.jpeg`, { style: "Regal" }),
  p("imperial-indulgence-i", "Imperial Indulgence I", "bedroom", "2024/05/WhatsApp-Image-2024-05-24-at-11.23.48-AM1-500x500.jpeg", { line: "Imperial" }),
  p("imperial-indulgence-3", "Imperial Indulgence", "bedroom", "2024/05/Screenshot-2024-05-24-at-17-33-04-PowerPoint-Presentation-TRIANON.pdf-500x500.png", { line: "Trianon", style: "French Classical" }),
  p("23800", "Trianon Bedroom Set", "bedroom", "2024/05/Screenshot-2024-05-24-at-17-32-32-PowerPoint-Presentation-TRIANON.pdf-500x500.png", { line: "Trianon", style: "French Classical" }),
  p("timeless-elegance-collection", "Timeless Elegance Collection", "bedroom", "2024/02/d2cf286d-c3bf-4884-862e-779c4f5f2740-500x480.jpeg"),
  p("the-esquires-estate", "The Dignitary's Den", "bedroom", `${W23}13.46.09-500x500.jpeg`, { line: "The Dignitary's Den" }),
  p("the-dignitarys-den", "The Dignitary's Den", "bedroom", `${W23}13.46.09-1-500x500.jpeg`, { line: "The Dignitary's Den" }),
  p("the-kings-keep", "The Dignitary's Den (Black)", "bedroom", `${W23}13.46.08-5-500x500.jpeg`, { line: "The Dignitary's Den" }),
  p("the-thanes-threshold", "The Countess's Chamber", "bedroom", `${W23}13.45.17-3-500x500.jpeg`),

  // ——— Office ———
  p("versace-office-set", "Versace Office Set", "office", "2024/11/office-500x500.jpg", { line: "Versace", style: "Versace" }),
  p("gilt-bronze-executive-desk", "Gilt Bronze Executive Desk", "office", "2024/02/c0ecef26-80f8-4060-93f9-6dd582d13534-500x500.jpeg", { style: "French Classical" }),
  p("bureau-plat", "Bureau Plat", "office", "2024/02/dd4b8169-fcbb-4d63-b902-6f00f7eb3b74-500x500.jpeg", { style: "French Classical" }),
  p("the-louis-xvi-writing-desk", "The Louis XVI Writing Desk", "office", "2024/02/a7381dc0-9eec-49e9-8de1-70224b862e32-500x500.jpeg", { style: "Louis XVI" }),
  p("classic-office", "Classic Office", "office", "2024/02/04df566a-4fc3-40ea-9270-0d39e3b91af5-500x480.jpeg"),
  p("renaissance-office-ensemble", "Renaissance Office Ensemble", "office", "2024/02/444488a1-a71d-4342-8dc4-5a90e98338f3-500x480.jpg"),
  p("heritage-executive-office-set", "Heritage Executive Office Set", "office", "2024/02/f6522158-8d29-40a7-be6f-ff524b8f5b68-500x480.jpg"),
  p("cigarmaster-sorter", "CigarMaster Sorter", "office", "2024/02/51-500x500.png"),
  p("kings-keystone", "King's Keystone", "office", `${W23}13.47.35-1-500x500.jpeg`),
  p("noble-nirvana", "Noble Nirvana", "office", `${W23}13.24.08-3-500x500.jpeg`),
  p("elite-eminence", "Elite Eminence", "office", `${W23}13.23.36-1-500x500.jpeg`),
  p("imperial-intellect-emporium", "Imperial Intellect Emporium", "office", `${W23}13.23.35-5-500x500.jpeg`, { line: "Imperial" }),

  // ——— Vitrines & home bars ———
  p("le-marais-vitrine", "Le Marais Vitrine", "vitrines", "2024/11/Le-Marais-Collection-07-500x500.jpg", { line: "Le Marais", style: "French Classical" }),
  p("versace-royal-vetrin", "Versace Royal Vetrin", "vitrines", "2024/05/Versace-Royal-Drop-scaled-500x500.jpg", { line: "Versace", style: "Versace" }),
  p("cozy-corner", "Cozy Corner", "vitrines", "2024/05/TRIANON-4-scaled-500x500.jpg", { line: "Trianon", style: "French Classical" }),
  p("the-ultimate-home-bar", "The Ultimate Home Bar", "vitrines", "2024/02/f89c7ab0-6163-4267-8b91-3d7dc0f0fa02-500x500.jpeg"),
  p("amber-alcove", "Amber Alcove", "vitrines", `${W23}14.01.08-1-500x500.jpeg`),
  p("unity-urn", "Unity Urn", "vitrines", `${W23}14.01.06-2-500x500.jpeg`),
  p("mosaic-module", "Mosaic Module", "vitrines", `${W23}14.01.06-1-500x500.jpeg`),
  p("kismet-keep", "Kismet Keep", "vitrines", `${W23}14.01.05-500x500.jpeg`),
  p("divine-display", "Divine Display", "vitrines", `${W23}13.47.37-1-455x500.jpeg`),
  p("deluxe-display", "Deluxe Display", "vitrines", `${W23}13.23.37-1-500x500.jpeg`),
  p("elegance-exhibit", "Elegance Exhibit", "vitrines", `${W23}13.20.58-1-500x500.jpeg`),
  p("showcase-sanctuary", "Showcase Sanctuary", "vitrines", `${W23}14.14.52-5-500x500.jpeg`),

  // ——— Chandeliers ———
  p("utopia-of-unity", "Utopia of Unity", "chandeliers", `${W23D}19.13.55-2-500x500.jpeg`),
  p("starlight-of-serenity", "Starlight of Serenity", "chandeliers", `${W23D}19.13.54-5-500x500.jpeg`),
  p("zephyr-of-zenith", "Zephyr of Zenith", "chandeliers", `${W23D}19.13.51-3-500x500.jpeg`),
  p("quill-of-quality", "Quill of Quality", "chandeliers", `${W23D}19.13.51-1-500x500.jpeg`),
  p("shassa", "Shassa", "chandeliers", `${W23D}19.13.50-4-500x500.jpeg`),
  p("dome-of-dignity", "Dome of Dignity", "chandeliers", `${W23D}19.13.50-3-500x500.jpeg`),
  p("louis-lxv-small", "Louis LXV Small", "chandeliers", `${W23D}19.13.50-2-500x500.jpeg`),
  p("chalice-of-charm", "Chalice of Charm", "chandeliers", `${W23D}19.13.50-1-500x500.jpeg`),
  p("merayega", "Merayega", "chandeliers", `${W23}13.47.34-500x500.jpeg`),
  p("marmoura", "Marmoura", "chandeliers", `${W23}13.47.34-3-500x500.jpeg`),
  p("marwaha-special", "Marwaha Special", "chandeliers", `${W23}13.47.34-2-500x500.jpeg`),
  p("mervat-small", "Mervat Small", "chandeliers", `${W23}13.47.33-5-500x500.jpeg`),

  // ——— Mirrors ———
  p("sphinx-mirror", "Sphinx Mirror", "mirrors", "2024/05/Screenshot-2024-05-24-at-17-35-01-PowerPoint-Presentation-TRIANON.pdf-500x500.png", { line: "Trianon", style: "French Classical" }),
  p("royal-mirror", "Royal Mirror", "mirrors", "2024/05/Royal-Bar-scaled-500x500.jpg"),
  p("23819", "Fine Furnishing Console Mirror", "mirrors", "2024/05/TRIANON-5-scaled-500x500.jpg", { line: "Trianon", style: "French Classical" }),
  p("luxurious-mirror-ensemble-with-artistic-flair", "Luxurious Mirror Ensemble with Artistic Flair", "mirrors", "2024/02/8459f97e-4dd6-4c3c-9686-d4a4e5e17c01-500x500.jpeg"),
  p("blissful-behold", "Blissful Behold", "mirrors", `${W23D}19.13.51-4-500x500.jpeg`),
  p("nebula-nook", "Nebula Nook", "mirrors", `${W23}13.23.39-2-500x500.jpeg`),
  p("regalia-reflect", "Regalia Reflect", "mirrors", `${W23}13.23.38-500x500.jpeg`),
  p("supreme-sight", "Supreme Sight", "mirrors", `${W23}13.23.38-4-500x500.jpeg`),
  p("imperial-image", "Imperial Image", "mirrors", `${W23}13.23.37-5-500x500.jpeg`, { line: "Imperial" }),

  // ——— Newest Featured (jamilahome.com) ———
  p("into-the-wild", "Into The Wild", "taxidermy", "2026/08/2UUUU.jpg", {
    style: "Taxidermy",
    summary: "Explore the untamed beauty where nature roars with life — accompanied by official authenticity and compliance certificates.",
  }),
  p("rule-with-courage", "Rule With Courage", "office", "2026/08/2TTT.jpg", {
    style: "Executive",
    summary: "This office set elevates the status of your office, making it perfect for all important meetings.",
  }),
  p("the-red-room", "The Red Room", "dining", "2026/08/2WWWWW.jpg", {
    style: "Luxury Dining",
    summary: "This offers the best dining experience at the highest level.",
  }),
  p("golden-diner", "Golden Diner", "dining", "2025/05/8c5d7e80-69bd-45ee-a87f-280c02b547f2.jpg", {
    line: "Versace",
    style: "Versace",
    summary: "This Versace dining set increases the level of sophistication of your dining experience.",
  }),
  p("royal-blue-dining-set", "Royal Blue Dining Set", "dining", "2025/05/7360d4ff-31ca-480d-857b-1c0358fd70d2.jpg", {
    line: "Versace",
    style: "Versace",
    summary: "Experience the blue themed royal Versace set.",
  }),
];

/** Upload year, read from the image path — used for "Newest" sorting. */
export const uploadedAt = (p: Product) => p.img.slice(0, 7);

export const thumb = (p: Product) => UPLOADS + p.img;
export const fullImage = (p: Product) => UPLOADS + p.img.replace(/-\d+x\d+(?=\.(jpe?g|png)$)/i, "");

export const getProduct = (slug: string) => PRODUCTS.find((x) => x.slug === slug);

export const inCategory = (p: Product, c: CategoryKey) => p.category === c || !!p.also?.includes(c);

export const LINES = Array.from(new Set(PRODUCTS.map((p) => p.line).filter(Boolean))) as string[];
export const STYLES = Array.from(new Set(PRODUCTS.map((p) => p.style).filter(Boolean))) as string[];

export function relatedProducts(p: Product, n = 4): Product[] {
  const sameLine = p.line ? PRODUCTS.filter((x) => x.slug !== p.slug && x.line === p.line) : [];
  const sameCat = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category && !sameLine.includes(x));
  return [...sameLine, ...sameCat].slice(0, n);
}
