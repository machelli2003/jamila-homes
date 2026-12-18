import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct, type Product } from "@/data/products";
import { storage } from "@/lib/utils";

type BagLine = { slug: string; qty: number; note?: string };

type ShopState = {
  bag: BagLine[];
  bagItems: (BagLine & { product: Product })[];
  bagCount: number;
  addToBag: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  removeFromBag: (slug: string) => void;
  clearBag: () => void;
  wishlist: string[];
  toggleWish: (slug: string) => void;
  isWished: (slug: string) => boolean;
  bagOpen: boolean;
  setBagOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  toast: string | null;
};

const Ctx = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagLine[]>(() => storage.get("jh.bag", []));
  const [wishlist, setWishlist] = useState<string[]>(() => storage.get("jh.wish", []));
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    storage.set("jh.bag", bag);
  }, [bag]);
  useEffect(() => {
    storage.set("jh.wish", wishlist);
  }, [wishlist]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const value = useMemo<ShopState>(() => {
    const bagItems = bag
      .map((l) => ({ ...l, product: getProduct(l.slug)! }))
      .filter((l) => l.product);
    return {
      bag,
      bagItems,
      bagCount: bag.reduce((n, l) => n + l.qty, 0),
      addToBag: (slug, qty = 1) => {
        setBag((b) => {
          const ex = b.find((l) => l.slug === slug);
          return ex ? b.map((l) => (l.slug === slug ? { ...l, qty: l.qty + qty } : l)) : [...b, { slug, qty }];
        });
        setBagOpen(true);
      },
      setQty: (slug, qty) => setBag((b) => b.map((l) => (l.slug === slug ? { ...l, qty: Math.max(1, Math.min(20, qty)) } : l))),
      removeFromBag: (slug) => setBag((b) => b.filter((l) => l.slug !== slug)),
      clearBag: () => setBag([]),
      wishlist,
      toggleWish: (slug) =>
        setWishlist((w) => {
          const on = w.includes(slug);
          setToast(on ? "Removed from your wishlist" : "Saved to your wishlist");
          return on ? w.filter((s) => s !== slug) : [...w, slug];
        }),
      isWished: (slug) => wishlist.includes(slug),
      bagOpen,
      setBagOpen,
      searchOpen,
      setSearchOpen,
      toast,
    };
  }, [bag, wishlist, bagOpen, searchOpen, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useShop = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useShop outside ShopProvider");
  return c;
};
