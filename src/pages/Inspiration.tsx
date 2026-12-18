import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CATEGORY_LABELS, fullImage, getProduct, thumb, type Product } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/** Every image here is an official Jamila Home product photograph. */
const BOARDS: { theme: string; slugs: string[] }[] = [
  { theme: "Living rooms", slugs: ["le-marais-living-room-set", "versace-4", "le-marais-collection", "versace-2", "acanthus"] },
  { theme: "Dining", slugs: ["le-marais-dining-room-set", "exquisite-dining-room-set", "biedermeier-royal-set-ii", "versace-royal-5"] },
  { theme: "Bedrooms", slugs: ["le-marais-bedroom-collection-2", "historic-royal-bed", "23800", "the-dignitarys-den"] },
  { theme: "Executive", slugs: ["versace-office-set", "gilt-bronze-executive-desk", "heritage-executive-office-set", "the-louis-xvi-writing-desk"] },
  { theme: "Thrones", slugs: ["imperial-seat", "red-imperial-throne", "queens-radiance", "monarchs-pinnacle"] },
  { theme: "Light & display", slugs: ["starlight-of-serenity", "le-marais-vitrine", "royal-mirror", "dome-of-dignity", "the-ultimate-home-bar"] },
];

export default function Inspiration() {
  const [theme, setTheme] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const items: Product[] = (theme === "All" ? BOARDS : BOARDS.filter((b) => b.theme === theme))
    .flatMap((b) => b.slugs)
    .map((s) => getProduct(s)!)
    .filter(Boolean);
  const hero = getProduct("versace-3")!;

  return (
    <>
      <PageHero eyebrow="Inspiration" title={<>Rooms worth <em>living in</em></>} text="Interiors and arrangements from the Jamila Home collections." image={fullImage(hero)} />
      <section className="container-lux py-16">
        <div className="no-scrollbar flex gap-6 overflow-x-auto border-b border-espresso/10 pb-4">
          {["All", ...BOARDS.map((b) => b.theme)].map((t) => (
            <button key={t} onClick={() => setTheme(t)} className={cn("eyebrow shrink-0 pb-2 text-[11px] transition", theme === t ? "border-b border-gold text-espresso" : "text-taupe hover:text-espresso")}>
              {t}
            </button>
          ))}
        </div>
        <motion.div layout className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {items.map((p, i) => (
            <Reveal key={`${theme}-${p.slug}`} delay={(i % 3) * 0.06} className="mb-5 break-inside-avoid">
              <button onClick={() => setOpen(i)} className="group relative block w-full text-left" aria-label={`Open ${p.name}`}>
                <SmartImage src={fullImage(p)} fallback={thumb(p)} alt={p.name} className={i % 3 === 1 ? "aspect-[3/4]" : i % 3 === 2 ? "aspect-square" : "aspect-[4/5]"} imgClassName="group-hover:scale-[1.04]" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/70 to-transparent p-5 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="eyebrow text-[9.5px] text-gold">{CATEGORY_LABELS[p.category]}</span>
                  <span className="mt-1 block font-serif text-2xl">{p.name}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </motion.div>
      </section>

      <AnimatePresence>
        {open !== null && items[open] && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex flex-col bg-espresso/97 text-ivory" role="dialog" aria-label="Gallery">
            <div className="flex items-center justify-between p-5">
              <span className="text-[11px] tracking-[0.3em]">{open + 1} / {items.length}</span>
              <button onClick={() => setOpen(null)} aria-label="Close"><X size={24} strokeWidth={1.2} /></button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-14">
              <button onClick={() => setOpen((open - 1 + items.length) % items.length)} className="absolute left-3 p-3" aria-label="Previous"><ChevronLeft size={28} strokeWidth={1} /></button>
              <AnimatePresence mode="wait">
                <motion.img key={items[open].slug} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.5 }} src={fullImage(items[open])} onError={(e) => ((e.target as HTMLImageElement).src = thumb(items[open]))} alt={items[open].name} className="max-h-[72vh] max-w-full object-contain" />
              </AnimatePresence>
              <button onClick={() => setOpen((open + 1) % items.length)} className="absolute right-3 p-3" aria-label="Next"><ChevronRight size={28} strokeWidth={1} /></button>
            </div>
            <div className="p-6 text-center">
              <p className="font-serif text-3xl">{items[open].name}</p>
              <Link to={`/product/${items[open].slug}`} onClick={() => setOpen(null)} className="link-lux eyebrow mt-3 inline-block text-[10px] text-gold">View the piece</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
