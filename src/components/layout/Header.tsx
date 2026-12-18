import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { NAV, SITE } from "@/config/site";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS, thumb } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn, telLink } from "@/lib/utils";

const DARK_HERO = (path: string) =>
  path === "/" || path.startsWith("/collections/") || path === "/about" || path === "/inspiration" || path === "/bespoke";

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" aria-label="Jamila Home — home" className={cn("flex flex-col items-center leading-none", light ? "text-ivory" : "text-espresso")}>
      <span className="font-serif text-[26px] font-normal tracking-[0.34em] sm:text-[30px]">JAMILA</span>
      <span className="mt-1 text-[8.5px] uppercase tracking-[0.62em] text-gold">Home · Accra</span>
    </Link>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const { bagCount, wishlist, setBagOpen, setSearchOpen } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setMobile(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const transparent = DARK_HERO(pathname) && !scrolled && !mega;
  const tone = transparent ? "text-ivory" : "text-espresso";
  const megaFeature = PRODUCTS.find((p) => p.slug === "le-marais-collection")!;

  const iconBtn = "relative flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-60";

  return (
    <>
      <header
        onMouseLeave={() => setMega(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background,color,box-shadow,padding] duration-700",
          transparent ? "bg-transparent py-6" : "bg-ivory/95 py-3 shadow-[0_1px_0_rgba(41,35,31,0.08)] backdrop-blur-md",
          tone,
        )}
      >
        <div className="container-lux grid grid-cols-[1fr_auto_1fr] items-center gap-6">
          {/* left: nav */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            <button
              onMouseEnter={() => setMega(true)}
              onClick={() => setMega((m) => !m)}
              aria-expanded={mega}
              className="eyebrow link-lux text-[10.5px]"
            >
              Collections
            </button>
            {NAV.slice(0, 4).map((n) => (
              <NavLink key={n.to} to={n.to} onMouseEnter={() => setMega(false)} className={({ isActive }) => cn("eyebrow link-lux text-[10.5px]", isActive && "text-gold")}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <button className={cn(iconBtn, "lg:hidden")} onClick={() => setMobile(true)} aria-label="Open menu">
            <Menu size={20} strokeWidth={1.3} />
          </button>

          <Logo light={transparent} />

          {/* right: nav + icons */}
          <div className="flex items-center justify-end gap-7">
            <nav className="hidden items-center gap-7 xl:flex" aria-label="Secondary">
              {NAV.slice(4).map((n) => (
                <NavLink key={n.to} to={n.to} className={({ isActive }) => cn("eyebrow link-lux text-[10.5px]", isActive && "text-gold")}>
                  {n.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center">
              <button className={iconBtn} onClick={() => setSearchOpen(true)} aria-label="Search">
                <Search size={18} strokeWidth={1.3} />
              </button>
              <Link to="/account" className={cn(iconBtn, "hidden sm:flex")} aria-label="Account">
                <User size={18} strokeWidth={1.3} />
              </Link>
              <Link to="/wishlist" className={cn(iconBtn, "hidden sm:flex")} aria-label={`Wishlist, ${wishlist.length} items`}>
                <Heart size={18} strokeWidth={1.3} />
                {wishlist.length > 0 && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-gold" />}
              </Link>
              <button className={iconBtn} onClick={() => setBagOpen(true)} aria-label={`Selection bag, ${bagCount} items`}>
                <ShoppingBag size={18} strokeWidth={1.3} />
                <AnimatePresence>
                  {bagCount > 0 && (
                    <motion.span
                      key={bagCount}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-normal text-white"
                    >
                      {bagCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* mega menu */}
        <AnimatePresence>
          {mega && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-t border-espresso/10 bg-ivory text-espresso shadow-[0_30px_60px_-30px_rgba(41,35,31,0.35)] lg:block"
            >
              <div className="container-lux grid grid-cols-[1fr_1fr_1.1fr] gap-12 py-12">
                <div>
                  <p className="eyebrow text-taupe">Collections</p>
                  <ul className="mt-6 space-y-3">
                    {COLLECTIONS.map((c) => (
                      <li key={c.slug}>
                        <Link to={`/collections/${c.slug}`} className="font-serif text-2xl transition-colors hover:text-gold">
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow text-taupe">Explore</p>
                  <ul className="mt-6 space-y-3 text-[14px]">
                    {[
                      ["The full catalogue", "/shop"],
                      ["Thrones", "/shop?category=thrones"],
                      ["Chandeliers", "/shop?category=chandeliers"],
                      ["Mirrors", "/shop?category=mirrors"],
                      ["Vitrines & home bars", "/shop?category=vitrines"],
                      ["Inspiration", "/inspiration"],
                      ["Bespoke furniture", "/bespoke"],
                      ["Our showrooms", "/showrooms"],
                    ].map(([l, to]) => (
                      <li key={to}>
                        <Link to={to} className="link-lux">{l}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link to={`/product/${megaFeature.slug}`} className="group relative block">
                  <SmartImage src={thumb(megaFeature)} alt={megaFeature.name} className="aspect-[5/4]" imgClassName="group-hover:scale-105" />
                  <div className="mt-4 flex items-baseline justify-between">
                    <span className="font-serif text-xl">The Le Marais Collection</span>
                    <span className="eyebrow text-[10px] text-gold-deep">Discover</span>
                  </div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-espresso text-ivory"
          >
            <div className="container-lux flex items-center justify-between py-5">
              <Logo light />
              <button onClick={() => setMobile(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center">
                <X size={22} strokeWidth={1.2} />
              </button>
            </div>
            <nav className="container-lux mt-8 flex flex-col gap-1" aria-label="Mobile">
              {[{ label: "Home", to: "/" }, { label: "Catalogue", to: "/shop" }, ...NAV, { label: "Showrooms", to: "/showrooms" }, { label: "Bespoke", to: "/bespoke" }, { label: "Wishlist", to: "/wishlist" }].map((n, i) => (
                <motion.div key={n.to} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.04 }}>
                  <Link to={n.to} className="block py-1.5 font-serif text-4xl font-light">{n.label}</Link>
                </motion.div>
              ))}
            </nav>
            <div className="container-lux mt-auto space-y-1 py-10 text-[13px] text-ivory/60">
              <a href={telLink(SITE.phones[0])} className="block">{SITE.phones[0]}</a>
              <a href={`mailto:${SITE.emails.general}`} className="block">{SITE.emails.general}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
