import { Link } from "react-router-dom";
import { useShop } from "@/context/ShopContext";
import { getProduct } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { ProductCard } from "@/components/ui/ProductCard";
import { waLink } from "@/lib/utils";

export default function Wishlist() {
  const { wishlist, addToBag } = useShop();
  const items = wishlist.map(getProduct).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];
  return (
    <>
      <PageHero eyebrow="Wishlist" title={<>Pieces you <em>admire</em></>} text={items.length ? `${items.length} saved ${items.length === 1 ? "piece" : "pieces"}. Saved on this device.` : undefined} />
      <section className="container-lux pb-32">
        {items.length === 0 ? (
          <div className="border-t border-espresso/10 py-24 text-center">
            <p className="font-serif text-3xl italic">Nothing saved yet.</p>
            <p className="mt-3 text-[14px] text-taupe">Tap the heart on any piece to keep it here.</p>
            <Link to="/shop" className="btn-dark mt-8">Explore the catalogue</Link>
          </div>
        ) : (
          <>
            <div className="mb-12 flex flex-wrap gap-3">
              <button onClick={() => items.forEach((p) => addToBag(p.slug))} className="btn-dark">Add all to selection</button>
              <a href={waLink(`Hello Jamila Home, I'd like details on these pieces:\n${items.map((p) => `• ${p.name}`).join("\n")}`)} target="_blank" rel="noreferrer" className="btn-line">Share list on WhatsApp</a>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
              {items.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </div>
          </>
        )}
      </section>
    </>
  );
}
