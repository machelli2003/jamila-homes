import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, Search, X } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { CATEGORY_LABELS, PRODUCTS, thumb } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { SmartImage } from "@/components/ui/SmartImage";
import { SITE } from "@/config/site";
import { waLink } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

function useEsc(open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const on = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", on);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", on);
      document.body.style.overflow = "";
    };
  }, [open, close]);
}

export function BagDrawer() {
  const { bagOpen, setBagOpen, bagItems, setQty, removeFromBag } = useShop();
  const close = () => setBagOpen(false);
  useEsc(bagOpen, close);

  return (
    <AnimatePresence>
      {bagOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-[70] bg-espresso/50 backdrop-blur-[2px]" />
          <motion.aside
            role="dialog"
            aria-label="Selection bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease }}
            className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-md flex-col bg-ivory"
          >
            <div className="flex items-center justify-between border-b border-espresso/10 px-7 py-6">
              <div>
                <p className="eyebrow text-taupe">Your selection</p>
                <p className="mt-1 font-serif text-2xl">{bagItems.length} {bagItems.length === 1 ? "piece" : "pieces"}</p>
              </div>
              <button onClick={close} aria-label="Close bag" className="p-2"><X size={20} strokeWidth={1.2} /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6">
              {bagItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-3xl italic">Your selection is empty</p>
                  <p className="mt-3 max-w-xs text-[14px] text-taupe">Add pieces you love and request a private quotation from our team.</p>
                  <Link to="/shop" onClick={close} className="btn-dark mt-8">Explore the catalogue</Link>
                </div>
              ) : (
                <ul className="space-y-6">
                  {bagItems.map(({ product, qty }) => (
                    <motion.li layout key={product.slug} className="flex gap-5">
                      <Link to={`/product/${product.slug}`} onClick={close} className="w-24 shrink-0">
                        <SmartImage src={thumb(product)} alt={product.name} className="aspect-[4/5]" />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <p className="eyebrow text-[9.5px] text-taupe">{CATEGORY_LABELS[product.category]}</p>
                        <p className="mt-1 font-serif text-lg leading-tight">{product.name}</p>
                        <p className="mt-1 text-[12px] text-gold-deep">Price on request</p>
                        <div className="mt-auto flex items-center justify-between pt-3">
                          <div className="flex items-center border border-espresso/15">
                            <button onClick={() => setQty(product.slug, qty - 1)} aria-label="Decrease" className="p-2"><Minus size={12} /></button>
                            <span className="w-7 text-center text-[13px]">{qty}</span>
                            <button onClick={() => setQty(product.slug, qty + 1)} aria-label="Increase" className="p-2"><Plus size={12} /></button>
                          </div>
                          <button onClick={() => removeFromBag(product.slug)} className="text-[11px] uppercase tracking-[0.2em] text-taupe hover:text-espresso">Remove</button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {bagItems.length > 0 && (
              <div className="space-y-3 border-t border-espresso/10 px-7 py-6">
                <p className="text-[13px] leading-relaxed text-taupe">Jamila Home prices are quoted personally. Submit your selection and a consultant will respond with pricing, availability and delivery.</p>
                <Link to="/checkout" onClick={close} className="btn-dark w-full">Request quotation <ArrowRight size={14} /></Link>
                <a
                  href={waLink(`Hello Jamila Home, I'd like a quotation for:\n${bagItems.map((l) => `• ${l.product.name} × ${l.qty}`).join("\n")}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-line w-full"
                >
                  Send via WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useShop();
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const nav = useNavigate();
  const close = () => setSearchOpen(false);
  useEsc(searchOpen, close);

  useEffect(() => {
    if (searchOpen) setTimeout(() => input.current?.focus(), 250);
    else setQ("");
  }, [searchOpen]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return PRODUCTS.filter((p) => [p.name, p.line, p.style, CATEGORY_LABELS[p.category]].some((f) => f?.toLowerCase().includes(t))).slice(0, 8);
  }, [q]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-ivory/[0.98] backdrop-blur"
          role="dialog"
          aria-label="Search"
        >
          <div className="container-lux py-8">
            <div className="flex justify-end">
              <button onClick={close} aria-label="Close search" className="p-2"><X size={22} strokeWidth={1.2} /></button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                nav(`/shop?q=${encodeURIComponent(q)}`);
                close();
              }}
              className="mx-auto mt-10 max-w-4xl"
            >
              <label htmlFor="site-search" className="eyebrow text-gold-deep">Search the collection</label>
              <div className="mt-4 flex items-center gap-4 border-b border-espresso/25 pb-4 focus-within:border-gold">
                <Search size={26} strokeWidth={1} className="text-taupe" />
                <input
                  ref={input}
                  id="site-search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Throne, Le Marais, chandelier…"
                  className="w-full bg-transparent font-serif text-4xl font-light placeholder:text-taupe/40 focus:outline-none sm:text-5xl"
                />
              </div>
            </form>

            <div className="mx-auto mt-12 max-w-4xl">
              {q && results.length === 0 && <p className="font-serif text-2xl italic text-taupe">No pieces match “{q}”. Try a collection name, or ask our team.</p>}
              {results.length > 0 && (
                <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                  {results.map((p, i) => (
                    <motion.li key={p.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                      <Link to={`/product/${p.slug}`} onClick={close} className="group block">
                        <SmartImage src={thumb(p)} alt={p.name} className="aspect-square" imgClassName="group-hover:scale-105" />
                        <p className="mt-3 font-serif text-lg leading-tight">{p.name}</p>
                        <p className="eyebrow mt-1 text-[9.5px] text-taupe">{CATEGORY_LABELS[p.category]}</p>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              )}
              {!q && (
                <div>
                  <p className="eyebrow text-taupe">Popular</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {["Le Marais", "Throne", "Versace", "Biedermeier", "Chandelier", "Vitrine", "Desk", "Mirror"].map((t) => (
                      <button key={t} onClick={() => setQ(t)} className="border border-espresso/15 px-4 py-2 text-[13px] transition hover:border-gold hover:text-gold-deep">{t}</button>
                    ))}
                  </div>
                  <p className="eyebrow mt-12 text-taupe">Collections</p>
                  <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                    {COLLECTIONS.map((c) => (
                      <Link key={c.slug} to={`/collections/${c.slug}`} onClick={close} className="font-serif text-2xl hover:text-gold">{c.name}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toast() {
  const { toast } = useShop();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          role="status"
          className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 bg-espresso px-6 py-3.5 text-[12px] uppercase tracking-[0.2em] text-ivory shadow-2xl"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={waLink("Hello Jamila Home, I'd like some assistance.")}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat on WhatsApp ${SITE.whatsapp.display}`}
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-espresso text-ivory shadow-xl transition hover:bg-gold"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
        <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.8-1.6-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.8.5-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
      </svg>
    </a>
  );
}
