import { SHOWROOMS, SITE } from "@/config/site";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { telLink, waLink } from "@/lib/utils";

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={<>We'd be <em>delighted</em> to hear from you</>} text="Enquiries, quotations, viewings and after-sales care — our team responds personally." />
      <section className="container-lux grid gap-16 pb-32 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <div className="min-w-0 space-y-12">
          <Reveal>
            <p className="label">Telephone</p>
            <ul className="mt-4 space-y-1 font-serif text-2xl">
              {SITE.phones.map((p) => <li key={p}><a href={telLink(p)} className="link-lux">{p}</a></li>)}
            </ul>
          </Reveal>
          <Reveal>
            <p className="label">WhatsApp</p>
            <a href={waLink("Hello Jamila Home,")} target="_blank" rel="noreferrer" className="link-lux mt-4 inline-block font-serif text-2xl">{SITE.whatsapp.display}</a>
          </Reveal>
          <Reveal>
            <p className="label">Email</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {[
                ["General", SITE.emails.general],
                ["Sales", SITE.emails.sales],
                ["Customer service", SITE.emails.customerService],
                ["Maintenance", SITE.emails.maintenance],
              ].map(([l, e]) => (
                <li key={e} className="flex flex-col sm:flex-row sm:gap-4"><span className="text-taupe sm:w-36 sm:shrink-0">{l}</span><a href={`mailto:${e}`} className="link-lux break-all">{e}</a></li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <p className="label">Showrooms</p>
            <ul className="mt-4 space-y-4 text-[15px]">
              {SHOWROOMS.map((s) => (
                <li key={s.id}>
                  <span className="font-serif text-xl">{s.name} · {s.label}</span><br />
                  <span className="text-taupe">{s.address}, {s.area}</span> — <a href={s.directions} target="_blank" rel="noreferrer" className="link-lux text-[12px] uppercase tracking-[0.2em]">Directions</a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="bg-sand/50 p-6 sm:p-10 lg:p-14">
          <p className="eyebrow text-gold-deep">Send an enquiry</p>
          <h2 className="display mt-4 text-4xl">How can we help?</h2>
          <div className="mt-10">
            <EnquiryForm
              subject="Website enquiry — Jamila Home"
              fields={[
                { name: "name", label: "Full name", required: true, half: true },
                { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, half: true },
                { name: "email", label: "Email", type: "email", required: true, half: true },
                { name: "topic", label: "Topic", options: ["Product enquiry", "Quotation", "Showroom viewing", "Custom order", "Delivery & after-sales", "Other"], half: true },
                { name: "message", label: "Message", textarea: true, required: true },
              ]}
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
