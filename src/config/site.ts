/**
 * Jamila Home — verified business details.
 * Sourced from jamilahome.com (home, /about-us/, /contact/) and the brand's
 * public Facebook page. Opening hours are NOT published anywhere — keep null
 * until confirmed with the client.
 */

export const SITE = {
  name: "Jamila Home",
  tagline: "Home of executive VVIP world class furniture",
  officialUrl: "https://jamilahome.com/",
  description:
    "Jamila Home is the epitome of luxury living — an exclusive distributor and manufacturer of premium lifestyle products, specialising in antique and reproduction furniture.",
  phones: ["+233 302 437 227", "+233 302 437 228", "+233 302 437 229", "+233 302 437 230"],
  whatsapp: { display: "+233 20 555 5525", number: "233205555525" },
  emails: {
    general: "info@jamilahome.com",
    sales: "sales@jamilahome.com",
    customerService: "customerservice@jamilahome.com",
    maintenance: "maintenance@jamilahome.com",
  },
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/jamilahomeltd" },
    { label: "Facebook", href: "https://www.facebook.com/jamilahomeltd" },
    { label: "X / Twitter", href: "https://twitter.com/JamilaHomea" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/jamila-home" },
  ],
  openingHours: null as string | null,
  credit: { label: "Machellix", href: "#" },
};

/**
 * Landing hero media.
 * Drop your final film at /public/videos/hero.mp4 (H.264, 1920×1080, ~10–20s, muted loop).
 * The second source is the brand's existing showroom clip from jamilahome.com.
 * If neither loads, the poster image is shown with a slow drift.
 */
export const HERO_MEDIA = {
  sources: [
    { src: "/videos/hero.mp4", type: "video/mp4" },
    { src: "https://jamilahome.com/wp-content/uploads/2026/07/SOFA1.mov", type: "video/mp4" },
  ],
  poster: "https://jamilahome.com/wp-content/uploads/2024/11/Le-Marais-Collection-05.jpg",
};

export type Showroom = {
  id: string;
  name: string;
  label: string;
  address: string;
  area: string;
  directions: string;
  embedQuery: string;
  note: string;
};

export const SHOWROOMS: Showroom[] = [
  {
    id: "showroom-1",
    name: "Jamila Home",
    label: "Showroom I",
    address: "13 Westland Boulevard",
    area: "West Legon, Accra",
    directions: "https://maps.app.goo.gl/LcH4Wx2NRUhndiq36",
    embedQuery: "Jamila Home, 13 Westland Boulevard, West Legon, Accra",
    note: "The flagship marble showroom — antique, reproduction and executive collections.",
  },
  {
    id: "showroom-2",
    name: "Jamila Home",
    label: "Showroom II",
    address: "Adjacent Shell Dome",
    area: "Accra",
    directions: "https://www.google.com/maps/@5.6364932,-0.2160863,19z",
    embedQuery: "5.6364932,-0.2160863",
    note: "Our second showroom for living, dining and bedroom collections.",
  },
  {
    id: "decor",
    name: "Jamila Decor",
    label: "Décor House",
    address: "Aggrey Street",
    area: "Accra",
    directions: "https://maps.app.goo.gl/YACDVqkKFPk6SwAs8",
    embedQuery: "Aggrey Street, Accra",
    note: "Chandeliers, mirrors, vases and decorative statement pieces.",
  },
  {
    id: "express",
    name: "Jamila Express",
    label: "Express",
    address: "AMIR Complex, Aggrey Street",
    area: "Accra",
    directions: "https://maps.app.goo.gl/jCcFnzpczmWd17ZZ6",
    embedQuery: "AMIR Complex, Aggrey Street, Accra",
    note: "A convenient city-centre point for enquiries and selections.",
  },
];

export const SERVICES = [
  { key: "support", title: "Customer Support", text: "Dedicated assistance before, during and after your purchase." },
  { key: "custom", title: "Custom Orders", text: "Pieces made to your proportions, finishes and upholstery." },
  { key: "protection", title: "Buyer Protection", text: "Clear terms and after-sales care on every order." },
  { key: "delivery", title: "White-Glove Delivery", text: "Exceptional care from our showroom to your home." },
  { key: "shipping", title: "Worldwide Shipping", text: "Shipping arranged beyond Ghana on request." },
  { key: "crafted", title: "Sustainably Crafted", text: "Ethical sourcing and eco-conscious materials in every creation." },
] as const;

export const NAV = [
  { label: "Living Room", to: "/collections/living-room" },
  { label: "Bedroom", to: "/collections/bedroom" },
  { label: "Dining", to: "/collections/dining" },
  { label: "Office", to: "/collections/office" },
  { label: "Décor", to: "/collections/decor" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];
