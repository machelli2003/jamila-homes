import { Link } from "react-router-dom";
import { useShop } from "@/context/ShopContext";
import { PageHero } from "@/components/ui/PageHero";

export default function Account() {
  const { wishlist, bagCount } = useShop();
  return (
    <>
      <PageHero eyebrow="Client Account" title={<>Your <em>Jamila Home</em></>} text="Private client accounts — order history, saved rooms and consultant messages — are part of the full build. In this concept, your wishlist and selection are kept on this device." />
      <section className="container-lux grid gap-px bg-espresso/10 pb-px sm:grid-cols-3">
        {[
          ["Wishlist", `${wishlist.length} saved`, "/wishlist"],
          ["Selection", `${bagCount} pieces`, "/checkout"],
          ["Bespoke requests", "Start a commission", "/bespoke"],
        ].map(([t, s, to]) => (
          <Link key={t} to={to} className="group bg-ivory p-10 transition hover:bg-sand/40">
            <p className="font-serif text-3xl">{t}</p>
            <p className="mt-2 text-[14px] text-taupe">{s}</p>
            <p className="link-lux eyebrow mt-8 inline-block text-[10px]">Open</p>
          </Link>
        ))}
      </section>
      <div className="h-32" />
    </>
  );
}
