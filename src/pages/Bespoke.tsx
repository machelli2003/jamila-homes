import { useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { fullImage, getProduct } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/config/site";

const STEPS = [
  ["Describe", "Share the piece, the room and how it will be used — with reference images if you have them."],
  ["Consult", "A Jamila Home designer reviews proportions, finishes and upholstery with you."],
  ["Quote", "You receive a personal quotation with timeline and delivery options."],
  ["Deliver", "White-glove delivery and placement in your home."],
];

function ReferenceImages() {
  const [files, setFiles] = useState<{ name: string; url: string }[]>([]);
  return (
    <div>
      <p className="label">Reference images (optional)</p>
      <div className="mt-3 flex flex-wrap gap-3">
        {files.map((f, i) => (
          <div key={f.url} className="relative h-20 w-20">
            <img src={f.url} alt={f.name} className="h-full w-full object-cover" />
            <button type="button" onClick={() => setFiles((x) => x.filter((_, j) => j !== i))} aria-label={`Remove ${f.name}`} className="absolute -right-2 -top-2 rounded-full bg-espresso p-1 text-ivory"><X size={10} /></button>
          </div>
        ))}
        {files.length < 6 && (
          <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-espresso/30 text-taupe transition hover:border-gold hover:text-gold-deep">
            <ImagePlus size={18} strokeWidth={1.2} />
            <span className="text-[9px] uppercase tracking-[0.2em]">Add</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => {
                const added = Array.from(e.target.files ?? []).slice(0, 6 - files.length).map((f) => ({ name: f.name, url: URL.createObjectURL(f) }));
                setFiles((x) => [...x, ...added]);
                e.target.value = "";
              }}
            />
          </label>
        )}
      </div>
      {files.length > 0 && (
        <p className="mt-2 text-[12px] text-taupe">Previewed here only — please attach these images when your email or WhatsApp message opens, or send them to {SITE.emails.sales}.</p>
      )}
    </div>
  );
}

export default function Bespoke() {
  const hero = getProduct("gilt-bronze-executive-desk")!;
  return (
    <>
      <PageHero eyebrow="Custom Orders" title={<>Bespoke, <em>by Jamila Home</em></>} text="Furniture made to your measure — from a single throne to a complete residence." image={fullImage(hero)} />
      <section className="container-lux grid gap-px bg-espresso/10 py-px sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.08} className="bg-ivory p-8 lg:p-10">
            <p className="font-serif text-5xl font-light text-gold">0{i + 1}</p>
            <h3 className="mt-6 font-serif text-3xl">{t}</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-taupe">{d}</p>
          </Reveal>
        ))}
      </section>
      <section className="container-lux grid gap-16 py-28 lg:grid-cols-[1fr_1.5fr] lg:py-36">
        <Reveal>
          <p className="eyebrow text-gold-deep">Your commission</p>
          <h2 className="display mt-5 text-5xl">Tell us what you <em>imagine</em></h2>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-taupe">The more you share — dimensions, colours, the period you love — the more precisely we can respond.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <EnquiryForm
            to={SITE.emails.sales}
            subject="Custom furniture enquiry — Jamila Home"
            submitLabel="Request consultation"
            fields={[
              { name: "name", label: "Full name", required: true, half: true },
              { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true, half: true },
              { name: "room", label: "Room", options: ["Living room", "Bedroom", "Dining room", "Office", "Entrance / hall", "Outdoor", "Whole residence"], half: true },
              { name: "piece", label: "Type of piece", required: true, placeholder: "e.g. 10-seater dining set, throne chair, wardrobe…", half: true },
              { name: "style", label: "Preferred style", options: ["French classical", "Versace-inspired", "Biedermeier", "Regency / Victorian", "Art Deco", "Not sure — advise me"], half: true },
              { name: "dimensions", label: "Approximate dimensions", placeholder: "Room size or piece size, if known" },
              { name: "timeline", label: "Timeline", options: ["As soon as possible", "1–3 months", "3–6 months", "Flexible"], half: true },
              { name: "delivery", label: "Delivery location", placeholder: "City / country", half: true },
              { name: "message", label: "Describe your piece", textarea: true, required: true },
            ]}
            extra={<ReferenceImages />}
          />
        </Reveal>
      </section>
    </>
  );
}
