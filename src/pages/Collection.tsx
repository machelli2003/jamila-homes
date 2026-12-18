import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { COLLECTIONS, getCollection, productsIn } from "@/data/collections";
import { fullImage, getProduct } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CatalogueGrid } from "./Shop";
import NotFound from "./NotFound";

export default function CollectionPage() {
  const { slug = "" } = useParams();
  const c = getCollection(slug);
  const base = useMemo(() => (c ? productsIn(c) : []), [c]);

  useEffect(() => {
    if (c) document.title = `${c.name} — Jamila Home`;
  }, [c]);

  if (!c) return <NotFound />;
  const cover = getProduct(c.cover)!;
  const idx = COLLECTIONS.findIndex((x) => x.slug === c.slug);
  const next = COLLECTIONS[(idx + 1) % COLLECTIONS.length];

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.name} text={c.intro} image={fullImage(cover)} />
      <section className="container-lux grid gap-10 py-24 lg:grid-cols-[1fr_1.4fr] lg:py-32">
        <Reveal>
          <p className="eyebrow text-gold-deep">The story</p>
          {c.sourceCount && <p className="mt-6 font-serif text-6xl font-light">{c.sourceCount}<span className="ml-3 align-middle font-sans text-[11px] uppercase tracking-[0.24em] text-taupe">pieces in the full catalogue</span></p>}
        </Reveal>
        <Reveal delay={0.1}>
          {c.story.map((s, i) => (
            <p key={i} className={i === 0 ? "font-serif text-3xl leading-snug lg:text-4xl" : "mt-6 max-w-xl text-[15px] leading-relaxed text-taupe"}>{s}</p>
          ))}
        </Reveal>
      </section>
      <CatalogueGrid key={c.slug} base={base} hide={c.slug === "decor" ? [] : ["category"]} />
      {c.slug === "taxidermy" && (
        <section className="container-lux pb-24">
          <p className="eyebrow text-gold-deep">Authenticity & Compliance</p>
          <h2 className="display mt-3 text-3xl lg:text-4xl">Official Taxidermy Certificates</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <img
              src="https://jamilahome.com/wp-content/uploads/2026/02/CERTIFICATE-1_page-0001-scaled.jpg"
              alt="Official Taxidermy Certificate"
              className="w-full border border-espresso/10 bg-sand object-cover"
              loading="lazy"
            />
            <img
              src="https://jamilahome.com/wp-content/uploads/2026/08/CERTIFICATE-NEW-100.jpg"
              alt="Official Taxidermy Compliance Certificate"
              className="w-full border border-espresso/10 bg-sand object-cover"
              loading="lazy"
            />
          </div>
        </section>
      )}
      <Link to={`/collections/${next.slug}`} className="group block border-t border-espresso/10 bg-sand/50">
        <div className="container-lux flex items-center justify-between py-16">
          <span className="eyebrow text-taupe">Next collection</span>
          <span className="display text-4xl transition-colors group-hover:text-gold-deep sm:text-6xl">{next.name} →</span>
        </div>
      </Link>
    </>
  );
}
