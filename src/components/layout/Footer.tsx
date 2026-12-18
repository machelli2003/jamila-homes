import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SHOWROOMS, SITE } from "@/config/site";
import { COLLECTIONS } from "@/data/collections";
import { Logo } from "./Header";
import { telLink } from "@/lib/utils";

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <footer className="bg-espresso text-ivory">
      <div className="container-lux border-b border-ivory/10 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow text-gold">The Jamila Letter</p>
            <h2 className="display mt-5 max-w-lg text-4xl sm:text-5xl">New arrivals, collections and private showroom previews.</h2>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (/^\S+@\S+\.\S+$/.test(email)) setDone(true);
            }}
            className="self-end"
          >
            {done ? (
              <p className="font-serif text-2xl italic text-gold">Thank you — you're on the list.<span className="mt-2 block font-sans text-[11px] not-italic tracking-wide text-ivory/40">Demo: no data was stored or sent.</span></p>
            ) : (
              <>
                <label htmlFor="nl" className="eyebrow text-ivory/50">Email address</label>
                <div className="mt-3 flex border-b border-ivory/30 focus-within:border-gold">
                  <input id="nl" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full bg-transparent py-3 text-[15px] placeholder:text-ivory/30 focus:outline-none" />
                  <button aria-label="Subscribe" className="px-2 text-gold transition hover:translate-x-1"><ArrowRight size={20} strokeWidth={1.2} /></button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>

      <div className="container-lux grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <div className="w-fit"><Logo light /></div>
          <p className="mt-8 max-w-xs text-[13.5px] leading-relaxed text-ivory/55">{SITE.description}</p>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {SITE.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="eyebrow link-lux text-[10px] text-ivory/70">{s.label}</a>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow text-[10px] text-gold">Collections</p>
          <ul className="mt-6 space-y-2.5 text-[13.5px] text-ivory/70">
            {COLLECTIONS.map((c) => <li key={c.slug}><Link to={`/collections/${c.slug}`} className="hover:text-ivory">{c.name}</Link></li>)}
            <li><Link to="/shop" className="hover:text-ivory">Full catalogue</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-[10px] text-gold">Client care</p>
          <ul className="mt-6 space-y-2.5 text-[13.5px] text-ivory/70">
            {[["About Jamila Home", "/about"], ["Bespoke furniture", "/bespoke"], ["Showrooms", "/showrooms"], ["Inspiration", "/inspiration"], ["Contact", "/contact"], ["Wishlist", "/wishlist"]].map(([l, to]) => (
              <li key={to}><Link to={to} className="hover:text-ivory">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-[10px] text-gold">Visit & contact</p>
          <ul className="mt-6 space-y-3 text-[13.5px] text-ivory/70">
            {SHOWROOMS.map((s) => (
              <li key={s.id}><span className="text-ivory">{s.name}</span> {s.label !== "Express" && s.label !== "Décor House" ? `· ${s.label}` : ""}<br />{s.address}, {s.area}</li>
            ))}
          </ul>
          <div className="mt-6 space-y-1 text-[13.5px]">
            <a href={telLink(SITE.phones[0])} className="block text-ivory hover:text-gold">{SITE.phones[0]}</a>
            <a href={`mailto:${SITE.emails.general}`} className="block text-ivory hover:text-gold">{SITE.emails.general}</a>
          </div>
        </div>
      </div>

      <div className="container-lux flex flex-col gap-3 border-t border-ivory/10 py-7 text-[11px] tracking-wide text-ivory/40 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Jamila Home. All rights reserved.</p>
        <p>Redesign concept — not the official website. Product imagery © Jamila Home, from <a className="underline hover:text-ivory" href={SITE.officialUrl} target="_blank" rel="noreferrer">jamilahome.com</a>.</p>
        <p>Designed by <span className="text-gold">Machellix</span></p>
      </div>
    </footer>
  );
}
