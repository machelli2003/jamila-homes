import { Link } from "react-router-dom";
import { COLLECTIONS, productsIn } from "@/data/collections";
import { fullImage, getProduct, thumb } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { pad } from "@/lib/utils";

export default function CollectionsIndex() {
  return (
    <>
      <PageHero eyebrow="Collections" title={<>Seven worlds of <em>Jamila Home</em></>} text="From the living room to the executive suite — each collection is a complete point of view on how a room should feel." />
      <section className="container-lux space-y-24 pb-32 lg:space-y-36">
        {COLLECTIONS.map((c, i) => {
          const cover = getProduct(c.cover)!;
          const count = productsIn(c).length;
          return (
            <Reveal key={c.slug}>
              <Link to={`/collections/${c.slug}`} className={`group grid items-center gap-10 lg:grid-cols-12 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <SmartImage src={fullImage(cover)} fallback={thumb(cover)} alt={c.name} className="aspect-[4/3] lg:col-span-7" imgClassName="group-hover:scale-[1.04]" />
                <div className="lg:col-span-5 lg:px-8">
                  <p className="eyebrow text-gold-deep">{pad(i + 1)} — {c.eyebrow}</p>
                  <h2 className="display mt-5 text-5xl lg:text-7xl">{c.name}</h2>
                  <p className="mt-6 max-w-md text-[15px] leading-relaxed text-taupe">{c.story[0]}</p>
                  <p className="mt-8 flex items-center gap-6 text-[11px] uppercase tracking-[0.28em]">
                    <span className="link-lux">Explore</span>
                    <span className="text-taupe">{count} curated{c.sourceCount ? ` · ${c.sourceCount} in catalogue` : ""}</span>
                  </p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </section>
    </>
  );
}
