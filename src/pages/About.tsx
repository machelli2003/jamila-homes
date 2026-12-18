import { Link } from "react-router-dom";
import { SERVICES } from "@/config/site";
import { STYLE_STORIES } from "@/data/collections";
import { fullImage, getProduct, thumb } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export default function About() {
  const hero = getProduct("le-marais-collection")!;
  const a = getProduct("exquisite-dining-room-set")!;
  const b = getProduct("imperial-seat")!;
  return (
    <>
      <PageHero eyebrow="About Jamila Home" title={<>An Expression of <em>Timeless Luxury</em></>} image={fullImage(hero)} />

      <section className="container-lux grid gap-16 py-28 lg:grid-cols-2 lg:gap-24 lg:py-40">
        <Reveal>
          <p className="display text-4xl leading-tight lg:text-5xl">
            Jamila Home celebrates the art of exceptional living through exquisite furniture, carefully selected décor and distinctive interior pieces.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 text-[15px] leading-relaxed text-taupe">
          <p>With a passion for craftsmanship, classical design and refined aesthetics, we bring together furniture and lifestyle products that transform ordinary spaces into extraordinary environments.</p>
          <p>From elegant living rooms to sophisticated dining spaces and executive interiors, every collection reflects a commitment to beauty, character and quality.</p>
          <p>Jamila Home is the exclusive distributor and manufacturer of its premium lifestyle products. Specialising in antique and reproduction furniture, we serve discerning clients who seek refined design and dependable service — backed by customer support and after-sales care.</p>
        </Reveal>
      </section>

      <section className="container-lux grid gap-6 pb-28 sm:grid-cols-2 lg:pb-40">
        <Reveal><SmartImage src={fullImage(a)} fallback={thumb(a)} alt={a.name} className="aspect-[4/3]" /></Reveal>
        <Reveal delay={0.1} className="sm:mt-24"><SmartImage src={fullImage(b)} fallback={thumb(b)} alt={b.name} className="aspect-[4/3]" /></Reveal>
      </section>

      <section className="bg-espresso py-28 text-ivory lg:py-40">
        <div className="container-lux grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading light eyebrow="The Showroom" title={<>A marble house for <em>heirlooms</em></>} />
          <Reveal delay={0.1} className="space-y-6 text-[15px] leading-relaxed text-ivory/70">
            <p>Our flagship at 13 Westland Boulevard, West Legon, is a 3,200-square-metre marble edifice dedicated to antique furniture, interior and exterior décor, wallpapers and ceiling design.</p>
            <p>Our staff are interior and exterior designers with specialist skills in prestigious décor — on hand to help you compose a single room or an entire residence.</p>
            <Link to="/showrooms" className="btn-line-light mt-4">Visit our showrooms</Link>
          </Reveal>
        </div>
      </section>

      <section className="container-lux py-28 lg:py-40">
        <SectionHeading align="center" eyebrow="Our Traditions" title={<>Styles we <em>speak</em></>} text="Windsor chairs, Regency, Victorian and Art Deco pieces sit alongside our French classical and Biedermeier collections." />
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STYLE_STORIES.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.08} className="border-t border-gold pt-6">
              <p className="eyebrow text-[10px] text-taupe">{s.era}</p>
              <h3 className="mt-3 font-serif text-3xl">{s.name}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-taupe">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-espresso/10 bg-sand/40 py-28">
        <div className="container-lux">
          <SectionHeading eyebrow="Our Promise" title={<>What we <em>provide</em></>} />
          <div className="mt-14 grid gap-px bg-espresso/10 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.key} delay={i * 0.05} className="bg-ivory p-8 lg:p-10">
                <p className="text-[11px] text-gold-deep">0{i + 1}</p>
                <h3 className="mt-6 font-serif text-3xl">{s.title}</h3>
                <p className="mt-3 text-[14px] text-taupe">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
