import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { HERO_MEDIA, SERVICES, SHOWROOMS } from "@/config/site";
import { COLLECTIONS, STYLE_STORIES, productsIn } from "@/data/collections";
import { PRODUCTS, SOURCE_TOTAL, fullImage, getProduct, thumb, uploadedAt } from "@/data/products";
import { SmartImage } from "@/components/ui/SmartImage";
import { ProductCard } from "@/components/ui/ProductCard";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { pad } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.5, delay, ease }}>
        {children}
      </motion.span>
    </span>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-espresso text-ivory">
      <motion.div style={{ y }} className="absolute inset-0">
        {!videoFailed && (
          <video
            ref={video}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            aria-hidden
          >
            {HERO_MEDIA.sources.map((s, i, all) => (
              <source
                key={s.src}
                src={s.src}
                type={s.type}
                // the browser falls through sources in order; only the last failing means no video at all
                onError={i === all.length - 1 ? () => setVideoFailed(true) : undefined}
              />
            ))}
          </video>
        )}
      </motion.div>

      {/* veils */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(20,16,13,0.45)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#1a1512]/90 via-[#1a1512]/45 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#1a1512]/60 to-transparent" />

      <motion.div style={{ opacity: fade }} className="relative flex h-full flex-col items-center justify-end pb-14 text-center sm:pb-20">
        <div className="container-lux flex flex-col items-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.2, ease }} className="eyebrow text-[11px] font-medium text-ivory drop-shadow-sm">
            Jamila Home · Accra
          </motion.p>
          <h1 className="display mt-3 text-4xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl">
            <Line delay={0.35}>Where Timeless Elegance Meets Exceptional Living</Line>
          </h1>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.8, ease }} className="mt-5">
            <Link to="/collections" className="link-lux text-[12px] font-medium uppercase tracking-[0.28em] text-ivory drop-shadow-sm">
              Explore
            </Link>
          </motion.div>
        </div>

        {!videoFailed && (
          <button onClick={toggle} className="absolute bottom-6 right-6 flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-ivory/60 hover:text-ivory sm:right-10" aria-label={playing ? "Pause film" : "Play film"}>
            {playing ? <Pause size={11} /> : <Play size={11} />}
          </button>
        )}
      </motion.div>
    </section>
  );
}

function Statement() {
  return (
    <section className="container-lux py-28 lg:py-40">
      <Reveal className="mx-auto max-w-5xl text-center">
        <svg viewBox="0 0 60 12" className="mx-auto h-3 w-16 text-gold" aria-hidden>
          <path d="M0 6h22M38 6h22M30 1l5 5-5 5-5-5z" stroke="currentColor" fill="none" strokeWidth="1" />
        </svg>
        <p className="display mt-10 text-[34px] leading-[1.15] sm:text-5xl lg:text-[64px]">
          Exclusive distributor and manufacturer of <em className="text-gold-deep">antique and reproduction furniture</em>.
        </p>
      </Reveal>
      <div className="mx-auto mt-20 grid max-w-4xl grid-cols-1 gap-10 border-t border-espresso/10 pt-12 text-center sm:grid-cols-3">
        {[
          [String(SOURCE_TOTAL), "Pieces in the catalogue"],
          ["3,200 m²", "Marble flagship showroom"],
          [pad(SHOWROOMS.length), "Addresses across Accra"],
        ].map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.1}>
            <p className="font-serif text-5xl font-light text-espresso">{n}</p>
            <p className="eyebrow mt-3 text-[10px] text-taupe">{l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CollectionsGrid() {
  const layout = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];
  const list = COLLECTIONS.filter((c) => c.slug !== "classical");
  const list6 = [...list.slice(0, 5), COLLECTIONS.find((c) => c.slug === "classical")!].slice(0, 6);

  return (
    <section className="container-lux pb-28 lg:pb-40">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="The Collections" title={<>Rooms composed <em>with intent</em></>} />
        <Reveal><Link to="/collections" className="link-lux eyebrow text-[11px]">All collections</Link></Reveal>
      </div>
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {list6.map((c, i) => {
          const cover = getProduct(c.cover)!;
          return (
            <Reveal key={c.slug} delay={(i % 3) * 0.08} className={layout[i]}>
              <Link to={`/collections/${c.slug}`} className="group relative block h-full overflow-hidden">
                <SmartImage
                  src={fullImage(cover)}
                  fallback={thumb(cover)}
                  alt={c.name}
                  className={i === 0 ? "aspect-[4/5] h-full lg:aspect-auto lg:min-h-[720px]" : "aspect-[4/3]"}
                  imgClassName="group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent transition-opacity duration-700 group-hover:from-espresso/90" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-ivory lg:p-8">
                  <div>
                    <p className="eyebrow text-[10px] text-gold">{pad(i + 1)} — {c.eyebrow}</p>
                    <h3 className={`display mt-3 ${i === 0 ? "text-5xl lg:text-6xl" : "text-3xl lg:text-4xl"}`}>{c.name}</h3>
                    <p className="mt-2 max-h-0 max-w-sm overflow-hidden text-[13.5px] text-ivory/75 opacity-0 transition-all duration-700 group-hover:max-h-20 group-hover:opacity-100">{c.intro}</p>
                  </div>
                  <ArrowUpRight size={22} strokeWidth={1} className="shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function LeMarais() {
  const pieces = PRODUCTS.filter((p) => p.line === "Le Marais");
  const [active, setActive] = useState(pieces[0]);
  return (
    <section className="bg-sand/60 py-28 lg:py-40">
      <div className="container-lux grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="lg:sticky lg:top-28">
          <motion.div key={active.slug} initial={{ opacity: 0.4, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease }}>
            <SmartImage src={fullImage(active)} fallback={thumb(active)} alt={active.name} className="aspect-[4/5]" />
          </motion.div>
        </div>
        <div>
          <SectionHeading
            eyebrow="Featured Collection"
            title={<>Le Marais</>}
            text="Carved frames, gilded detail and upholstered grace across living, dining and bedroom suites."
          />
          <ul className="mt-14 border-t border-espresso/15">
            {pieces.map((p, i) => (
              <li key={p.slug} className="border-b border-espresso/15">
                <Link
                  to={`/product/${p.slug}`}
                  onMouseEnter={() => setActive(p)}
                  onFocus={() => setActive(p)}
                  className="group flex items-center justify-between py-6"
                >
                  <span className="flex items-baseline gap-6">
                    <span className="text-[11px] text-taupe">{pad(i + 1)}</span>
                    <span className={`font-serif text-2xl transition-colors sm:text-3xl ${active.slug === p.slug ? "text-gold-deep" : ""}`}>{p.name}</span>
                  </span>
                  <ArrowRight size={16} strokeWidth={1.2} className="-translate-x-3 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/shop?line=Le%20Marais" className="btn-dark mt-12">View the collection</Link>
        </div>
      </div>
    </section>
  );
}

function Thrones() {
  const thrones = productsIn(COLLECTIONS.find((c) => c.slug === "classical")!).filter((p) => p.category === "thrones");
  const loop = [...thrones, ...thrones];
  return (
    <section className="overflow-hidden bg-espresso py-28 text-ivory lg:py-40">
      <div className="container-lux flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading light eyebrow="Seats of Honour" title={<>The Throne <em>Room</em></>} text="Imperial seats and royal thrones for grand rooms and ceremonies." />
        <Reveal><Link to="/shop?category=thrones" className="btn-line-light">All thrones</Link></Reveal>
      </div>
      <div className="mt-16 overflow-hidden">
        <motion.div
          className="flex w-max gap-6 px-5 sm:px-8 lg:px-14"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 45, ease: "linear", repeat: Infinity }}
        >
          {loop.map((p, i) => (
            <Link key={`${p.slug}-${i}`} to={`/product/${p.slug}`} className="group w-[72vw] shrink-0 sm:w-[42vw] lg:w-[24vw]">
              <SmartImage src={thumb(p)} alt={p.name} className="aspect-[3/4]" imgClassName="group-hover:scale-105" />
              <div className="mt-5 flex items-baseline justify-between">
                <h3 className="font-serif text-2xl">{p.name}</h3>
                <span className="text-[11px] text-ivory/75">{pad((i % thrones.length) + 1)}</span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Heritage() {
  return (
    <section className="container-lux py-28 lg:py-40">
      <SectionHeading align="center" eyebrow="Heritage & Style" title={<>A vocabulary of <em>centuries</em></>} />
      <div className="mt-20 grid gap-px bg-espresso/10 sm:grid-cols-2 lg:grid-cols-4">
        {STYLE_STORIES.map((s, i) => {
          const p = getProduct(s.slug)!;
          return (
            <Reveal key={s.name} delay={i * 0.08} className="bg-ivory">
              <Link to={`/product/${p.slug}`} className="group block p-6 lg:p-8">
                <SmartImage src={thumb(p)} alt={p.name} className="aspect-square" imgClassName="grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105" />
                <p className="eyebrow mt-7 text-[10px] text-gold-deep">{s.era}</p>
                <h3 className="mt-2 font-serif text-3xl">{s.name}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-taupe">{s.text}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function NewArrivals() {
  const latest = [...PRODUCTS].sort((a, b) => uploadedAt(b).localeCompare(uploadedAt(a))).slice(0, 8);
  return (
    <section className="container-lux pb-28 lg:pb-40">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="Latest Designs" title={<>Recently <em>arrived</em></>} />
        <Reveal><Link to="/shop?sort=newest" className="link-lux eyebrow text-[11px]">Shop the catalogue</Link></Reveal>
      </div>
      <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
        {latest.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
      </div>
    </section>
  );
}

function Promises() {
  return (
    <section className="border-y border-espresso/10 bg-ivory">
      <div className="container-lux grid grid-cols-2 lg:grid-cols-6">
        {SERVICES.map((s, i) => (
          <Reveal key={s.key} delay={i * 0.05} className="border-b border-espresso/10 px-2 py-8 text-center sm:py-10 lg:border-b-0 [&:not(:last-child)]:lg:border-r">
            <p className="font-serif text-xl">{s.title}</p>
            <p className="mx-auto mt-2 max-w-[200px] text-[12.5px] leading-relaxed text-taupe">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BespokeCta() {
  const img = getProduct("historic-royal-bed")!;
  return (
    <section className="grid lg:grid-cols-2">
      <SmartImage src={fullImage(img)} fallback={thumb(img)} alt="" className="aspect-[4/3] lg:aspect-auto lg:min-h-[640px]" />
      <div className="flex items-center bg-espresso px-6 py-20 text-ivory sm:px-12 lg:px-20">
        <div className="max-w-md">
          <p className="eyebrow text-gold">Bespoke</p>
          <h2 className="display mt-6 text-5xl lg:text-6xl">Made to your <em>measure</em></h2>
          <p className="mt-6 text-[15px] leading-relaxed text-ivory/70">Proportions, finish and upholstery — tailored to your space.</p>
          <Link to="/bespoke" className="btn-gold mt-10">Begin a custom order</Link>
        </div>
      </div>
    </section>
  );
}

function ShowroomsTeaser() {
  return (
    <section className="container-lux py-28 lg:py-40">
      <SectionHeading eyebrow="Visit Us" title={<>Four addresses, <em>one standard</em></>} />
      <div className="mt-16 grid gap-px bg-espresso/10 sm:grid-cols-2 lg:grid-cols-4">
        {SHOWROOMS.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.08} className="bg-ivory p-8">
            <p className="text-[11px] text-taupe">{pad(i + 1)}</p>
            <h3 className="mt-6 font-serif text-3xl">{s.name}</h3>
            <p className="eyebrow mt-1 text-[10px] text-gold-deep">{s.label}</p>
            <p className="mt-6 text-[14px] text-taupe">{s.address}<br />{s.area}</p>
            <a href={s.directions} target="_blank" rel="noreferrer" className="link-lux eyebrow mt-8 inline-block text-[10px]">Directions</a>
          </Reveal>
        ))}
      </div>
      <div className="mt-12 text-center"><Link to="/showrooms" className="btn-line">Plan your visit</Link></div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <CollectionsGrid />
      <LeMarais />
      <Thrones />
      <Heritage />
      <NewArrivals />
      <Promises />
      <BespokeCta />
      <ShowroomsTeaser />
    </>
  );
}
