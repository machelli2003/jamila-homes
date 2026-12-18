import { useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { SHOWROOMS, SITE } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { cn, mapEmbed, pad, telLink } from "@/lib/utils";

export default function Showrooms() {
  const [active, setActive] = useState(SHOWROOMS[0]);
  return (
    <>
      <PageHero eyebrow="Our Showrooms" title={<>Four addresses <em>in Accra</em></>} text="See, touch and sit. Every collection is best experienced in person — our consultants will guide you." />
      <section className="container-lux pb-16">
        <div className="aspect-[16/9] overflow-hidden bg-sand sm:aspect-[21/9]">
          <img
            src="https://jamilahome.com/wp-content/uploads/2025/09/NEW-BUILDING1.jpg"
            alt="Jamila Home Flagship Showroom in Accra"
            className="h-full w-full object-cover"
          />
        </div>
      </section>
      <section className="container-lux grid gap-10 pb-32 lg:grid-cols-[1fr_1.3fr]">
        <ul className="border-t border-espresso/10">
          {SHOWROOMS.map((s, i) => (
            <li key={s.id} className="border-b border-espresso/10">
              <button onClick={() => setActive(s)} aria-pressed={active.id === s.id} className={cn("w-full py-8 text-left transition-colors", active.id === s.id ? "text-espresso" : "text-taupe hover:text-espresso")}>
                <div className="flex items-baseline gap-6">
                  <span className="text-[11px]">{pad(i + 1)}</span>
                  <div className="flex-1">
                    <p className="font-serif text-3xl">{s.name} <span className="eyebrow ml-2 align-middle text-[10px] text-gold-deep">{s.label}</span></p>
                    <p className="mt-2 text-[14px]">{s.address}, {s.area}</p>
                  </div>
                </div>
              </button>
              {active.id === s.id && (
                <Reveal y={10} className="pb-8 sm:pl-12">
                  <p className="text-[14px] text-taupe">{s.note}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={s.directions} target="_blank" rel="noreferrer" className="btn-dark"><MapPin size={14} /> Directions</a>
                    <a href={telLink(SITE.phones[0])} className="btn-line"><Phone size={14} /> Call</a>
                  </div>
                </Reveal>
              )}
            </li>
          ))}
          <li className="pt-8 text-[13px] leading-relaxed text-taupe">
            Opening hours are confirmed by phone — call {SITE.phones.join(", ")} before your visit.
          </li>
        </ul>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="aspect-[4/3] overflow-hidden bg-sand lg:aspect-[5/6]">
            <iframe
              key={active.id}
              title={`Map — ${active.name} ${active.label}`}
              src={mapEmbed(active.embedQuery)}
              className="h-full w-full grayscale-[60%] sepia-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
