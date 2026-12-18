import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Minus, Plus, X, ZoomIn } from "lucide-react";
import { CATEGORY_LABELS, fullImage, getProduct, relatedProducts, thumb } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { SmartImage } from "@/components/ui/SmartImage";
import { ProductCard } from "@/components/ui/ProductCard";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { SITE } from "@/config/site";
import { cn, waLink } from "@/lib/utils";
import NotFound from "./NotFound";

/** One source photo per product exists on jamilahome.com — the gallery presents it whole and as detail crops. */
const VIEWS = [
  { label: "Full view", pos: "50% 50%", zoom: 1 },
  { label: "Detail — upper", pos: "50% 20%", zoom: 1.9 },
  { label: "Detail — centre", pos: "40% 55%", zoom: 2.2 },
  { label: "Detail — base", pos: "60% 85%", zoom: 1.9 },
];

function Accordion({ title, children, open: initial = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(initial);
  return (
    <div className="border-b border-espresso/10">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between py-5 text-left">
        <span className="eyebrow text-[11px]">{title}</span>
        <span className="text-xl font-light">{open ? "−" : "+"}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45 }} className="overflow-hidden">
            <div className="pb-6 text-[14px] leading-relaxed text-taupe">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductPage() {
  const { slug = "" } = useParams();
  const product = getProduct(slug);
  const { addToBag, toggleWish, isWished } = useShop();
  const [view, setView] = useState(0);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [enquire, setEnquire] = useState(false);

  useEffect(() => {
    setView(0);
    setQty(1);
    setEnquire(false);
    if (product) document.title = `${product.name} — Jamila Home`;
  }, [slug, product]);

  if (!product) return <NotFound />;
  const src = fullImage(product);
  const fb = thumb(product);
  const wished = isWished(product.slug);
  const pageUrl = typeof window !== "undefined" ? window.location.href : "";
  const v = VIEWS[view];

  return (
    <>
      <div className="container-lux pt-28 lg:pt-32">
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.22em] text-taupe">
          <Link to="/" className="hover:text-espresso">Home</Link> <span className="mx-2">/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-espresso">{CATEGORY_LABELS[product.category]}</Link> <span className="mx-2">/</span>
          <span className="text-espresso">{product.name}</span>
        </nav>
      </div>

      <section className="container-lux grid gap-12 pb-24 pt-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        {/* gallery */}
        <div className="flex flex-col-reverse gap-4 lg:flex-row">
          <div className="no-scrollbar flex gap-3 overflow-x-auto lg:w-20 lg:flex-col">
            {VIEWS.map((vw, i) => (
              <button key={vw.label} onClick={() => setView(i)} aria-label={vw.label} aria-pressed={view === i} className={cn("w-20 shrink-0 overflow-hidden border transition", view === i ? "border-gold" : "border-transparent opacity-60 hover:opacity-100")}>
                <div className="aspect-[4/5] bg-sand bg-cover" style={{ backgroundImage: `url("${fb}")`, backgroundPosition: vw.pos, backgroundSize: `${vw.zoom * 100}%` }} />
              </button>
            ))}
          </div>
          <div className="relative flex-1">
            <button onClick={() => setZoom(true)} className="group relative block w-full cursor-zoom-in overflow-hidden" aria-label="Open full-screen image">
              <motion.div key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>
                <SmartImage
                  src={src}
                  fallback={fb}
                  alt={`${product.name} — ${v.label}`}
                  eager
                  className="pdp-zoom aspect-[4/5]"
                  imgClassName="transition-transform duration-[1400ms]"
                />
              </motion.div>
              <style>{`.pdp-zoom img{transform:scale(${v.zoom});transform-origin:${v.pos}}`}</style>
              <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-ivory/85 opacity-0 transition group-hover:opacity-100"><ZoomIn size={16} strokeWidth={1.3} /></span>
            </button>
          </div>
        </div>

        {/* info */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-gold-deep">{product.line ? `${product.line} · ` : ""}{CATEGORY_LABELS[product.category]}</p>
          <h1 className="display mt-4 text-5xl lg:text-6xl">{product.name}</h1>
          <p className="mt-5 font-serif text-2xl italic text-taupe">Price on request</p>

          <p className="mt-8 text-[15px] leading-relaxed text-espresso/80">
            {product.summary ??
              "Full specifications, finishes and dimensions for this piece are provided personally by our consultants. Request details below, or visit a Jamila Home showroom to see it in person."}
          </p>

          {product.details && (
            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-t border-espresso/10 pt-6 text-[14px]">
              {product.details.map(([k, val]) => (
                <div key={k} className="contents">
                  <dt className="text-taupe">{k}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>
          )}
          {product.idealFor && (
            <div className="mt-6 flex flex-wrap gap-2">
              {product.idealFor.map((t) => <span key={t} className="border border-espresso/15 px-3 py-1 text-[12px] text-taupe">{t}</span>)}
            </div>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            <div className="flex items-center border border-espresso/20" role="group" aria-label="Quantity">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-4" aria-label="Decrease quantity"><Minus size={13} /></button>
              <span className="w-8 text-center text-[14px]" aria-live="polite">{qty}</span>
              <button onClick={() => setQty(Math.min(20, qty + 1))} className="p-4" aria-label="Increase quantity"><Plus size={13} /></button>
            </div>
            <button onClick={() => addToBag(product.slug, qty)} className="btn-dark flex-1">Add to selection</button>
            <button onClick={() => toggleWish(product.slug)} aria-pressed={wished} aria-label="Save to wishlist" className="flex w-14 items-center justify-center border border-espresso/20 transition hover:border-gold">
              <Heart size={17} strokeWidth={1.3} className={wished ? "fill-gold text-gold" : ""} />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a href={waLink(`Hello Jamila Home, I'm interested in the ${product.name} (${CATEGORY_LABELS[product.category]}). Could you share price, availability and dimensions?\n${pageUrl}`)} target="_blank" rel="noreferrer" className="btn-gold">
              WhatsApp enquiry
            </a>
            <button onClick={() => setEnquire((e) => !e)} className="btn-line">{enquire ? "Close form" : "Enquire by email"}</button>
          </div>

          <AnimatePresence>
            {enquire && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="mt-6 bg-sand/50 p-6">
                  <EnquiryForm compact subject={`Enquiry: ${product.name}`} context={`Product: ${product.name} (${CATEGORY_LABELS[product.category]})`} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-10 border-t border-espresso/10">
            <Accordion title="Delivery" open>
              White-glove delivery from our showroom to your home, with worldwide shipping arranged on request. Your consultant will confirm timelines and costs with your quotation.
            </Accordion>
            <Accordion title="Customisation">
              Many pieces can be adapted — finish, upholstery and proportions. <Link to="/bespoke" className="text-espresso underline">Start a custom order</Link>.
            </Accordion>
            <Accordion title="See it in person">
              Visit any of our four Accra addresses, or call {SITE.phones[0]} to arrange a viewing. <Link to="/showrooms" className="text-espresso underline">Showrooms</Link>.
            </Accordion>
          </div>
          <p className="mt-6 text-[11px] text-taupe">
            Ref. {product.slug} · <a href={`${SITE.officialUrl}product/${product.slug}/`} target="_blank" rel="noreferrer" className="underline">Listing on jamilahome.com</a>
          </p>
        </div>
      </section>

      <section className="container-lux border-t border-espresso/10 py-24">
        <h2 className="display text-4xl lg:text-5xl">You may also <em>admire</em></h2>
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {relatedProducts(product).map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </section>

      <AnimatePresence>
        {zoom && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex items-center justify-center bg-espresso/95 p-4" onClick={() => setZoom(false)} role="dialog" aria-label="Image viewer">
            <button className="absolute right-5 top-5 text-ivory" aria-label="Close"><X size={26} strokeWidth={1.2} /></button>
            <motion.img initial={{ scale: 0.96 }} animate={{ scale: 1 }} src={src} onError={(e) => ((e.target as HTMLImageElement).src = fb)} alt={product.name} className="max-h-full max-w-full object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
