import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Info } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { CATEGORY_LABELS, thumb } from "@/data/products";
import { PageHero } from "@/components/ui/PageHero";
import { SmartImage } from "@/components/ui/SmartImage";
import { SITE } from "@/config/site";
import { mailLink, waLink } from "@/lib/utils";

/**
 * Quotation checkout. Jamila Home does not publish prices or take online payment,
 * so this flow collects the client's selection and details and hands them to the
 * sales team via WhatsApp or email. No payment is processed.
 */
export default function Checkout() {
  const { bagItems, clearBag } = useShop();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [ref] = useState(() => `JH-${Date.now().toString(36).toUpperCase().slice(-6)}`);
  const [f, setF] = useState({ name: "", phone: "", email: "", city: "Accra", delivery: "White-glove delivery", notes: "" });
  const [err, setErr] = useState("");

  const summary = () =>
    [
      `Quotation request ${ref}`,
      ...bagItems.map((l) => `• ${l.product.name} (${CATEGORY_LABELS[l.product.category]}) × ${l.qty}`),
      "",
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Email: ${f.email}`,
      `Delivery: ${f.delivery} — ${f.city}`,
      f.notes ? `Notes: ${f.notes}` : null,
    ]
      .filter((x) => x !== null)
      .join("\n");

  const send = (via: "wa" | "email") => {
    const url = via === "wa" ? waLink(summary()) : mailLink(SITE.emails.sales, `Quotation request ${ref}`, summary());
    window.open(url, via === "wa" ? "_blank" : "_self");
    setStep(3);
    clearBag();
  };

  if (bagItems.length === 0 && step !== 3)
    return (
      <>
        <PageHero eyebrow="Quotation" title={<>Your selection is <em>empty</em></>} />
        <div className="container-lux pb-32"><Link to="/shop" className="btn-dark">Explore the catalogue</Link></div>
      </>
    );

  return (
    <>
      <PageHero eyebrow={`Step ${step} of 3`} title={step === 3 ? <>Thank you, <em>{f.name.split(" ")[0]}</em></> : <>Request your <em>quotation</em></>} />
      <section className="container-lux pb-32">
        <div className="mb-10 flex items-start gap-3 border border-gold/40 bg-gold/5 p-4 text-[13px] leading-relaxed">
          <Info size={16} className="mt-0.5 shrink-0 text-gold-deep" />
          <p>Concept demo — no payment is taken online. Jamila Home quotes each order personally; this flow sends your selection to the sales team by WhatsApp or email.</p>
        </div>

        {step === 3 ? (
          <div className="max-w-xl">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white"><Check /></span>
            <p className="mt-6 font-serif text-3xl">Reference {ref}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-taupe">Your request has been prepared in your messaging app. Once sent, a consultant will reply with pricing, availability and delivery details.</p>
            <Link to="/shop" className="btn-dark mt-10">Continue browsing</Link>
          </div>
        ) : (
          <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <div>
              {step === 1 ? (
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!f.name.trim() || f.phone.replace(/\D/g, "").length < 9 || !/^\S+@\S+\.\S+$/.test(f.email)) {
                      setErr("Please add your name, a valid phone number and email.");
                      return;
                    }
                    setErr("");
                    setStep(2);
                  }}
                  className="grid gap-7 sm:grid-cols-2"
                >
                  {([
                    ["name", "Full name", "text"],
                    ["phone", "Phone / WhatsApp", "tel"],
                    ["email", "Email", "email"],
                    ["city", "City / country", "text"],
                  ] as const).map(([k, l, t]) => (
                    <div key={k}>
                      <label htmlFor={`co-${k}`} className="label">{l} *</label>
                      <input id={`co-${k}`} type={t} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="field" />
                    </div>
                  ))}
                  <fieldset className="sm:col-span-2">
                    <legend className="label">Delivery preference</legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {["White-glove delivery", "Showroom collection", "International shipping"].map((d) => (
                        <label key={d} className={`cursor-pointer border p-4 text-[14px] transition ${f.delivery === d ? "border-gold bg-gold/5" : "border-espresso/15 hover:border-espresso/40"}`}>
                          <input type="radio" name="delivery" className="sr-only" checked={f.delivery === d} onChange={() => setF({ ...f, delivery: d })} />
                          {d}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="sm:col-span-2">
                    <label htmlFor="co-notes" className="label">Notes</label>
                    <textarea id="co-notes" rows={3} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} className="field" placeholder="Finishes, upholstery, timing…" />
                  </div>
                  {err && <p className="text-[13px] text-red-800 sm:col-span-2" role="alert">{err}</p>}
                  <button className="btn-dark sm:col-span-2">Review request</button>
                </form>
              ) : (
                <div>
                  <p className="label">Review</p>
                  <pre className="mt-4 whitespace-pre-wrap bg-sand/50 p-6 font-sans text-[14px] leading-relaxed">{summary()}</pre>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <button onClick={() => send("wa")} className="btn-gold">Send via WhatsApp</button>
                    <button onClick={() => send("email")} className="btn-dark">Send by email</button>
                  </div>
                  <button onClick={() => setStep(1)} className="link-lux mt-6 text-[11px] uppercase tracking-[0.24em]">Edit details</button>
                </div>
              )}
            </div>

            <aside className="self-start bg-sand/40 p-8">
              <p className="label">Your selection</p>
              <ul className="mt-6 space-y-5">
                {bagItems.map(({ product, qty }) => (
                  <li key={product.slug} className="flex items-center gap-4">
                    <SmartImage src={thumb(product)} alt={product.name} className="h-20 w-16 shrink-0" />
                    <div className="flex-1">
                      <p className="font-serif text-lg leading-tight">{product.name}</p>
                      <p className="text-[12px] text-taupe">Qty {qty}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex justify-between border-t border-espresso/10 pt-5 text-[14px]">
                <span>Total</span>
                <span className="font-serif text-lg italic text-gold-deep">Quoted personally</span>
              </div>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
