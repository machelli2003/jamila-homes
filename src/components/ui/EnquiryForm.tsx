import { useState } from "react";
import { Check } from "lucide-react";
import { SITE } from "@/config/site";
import { cn, mailLink, waLink } from "@/lib/utils";

type Field = { name: string; label: string; type?: string; required?: boolean; textarea?: boolean; placeholder?: string; half?: boolean; options?: string[] };

const DEFAULT_FIELDS: Field[] = [
  { name: "name", label: "Full name", required: true, half: true },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, half: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "message", label: "Your message", textarea: true, required: true, placeholder: "Tell us about your space, timeline or the pieces you're considering…" },
];

/**
 * Enquiry form — validates in the browser, then hands the composed message to the
 * customer's email app (mailto) or WhatsApp. Nothing is stored or sent by this demo.
 * Swap `deliver` for an API call when a backend is connected.
 */
export function EnquiryForm({
  subject,
  context,
  fields = DEFAULT_FIELDS,
  to = SITE.emails.general,
  compact,
  submitLabel = "Send enquiry",
  extra,
}: {
  subject: string;
  context?: string;
  fields?: Field[];
  to?: string;
  compact?: boolean;
  submitLabel?: string;
  extra?: React.ReactNode;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<null | "email" | "whatsapp">(null);

  const validate = () => {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = (values[f.name] ?? "").trim();
      if (f.required && !v) e[f.name] = "Required";
      else if (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v)) e[f.name] = "Enter a valid email";
      else if (f.type === "tel" && v && v.replace(/\D/g, "").length < 9) e[f.name] = "Enter a valid number";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const body = () =>
    [context, ...fields.map((f) => `${f.label}: ${values[f.name] ?? ""}`)].filter(Boolean).join("\n");

  const deliver = (via: "email" | "whatsapp") => {
    if (!validate()) return;
    const url = via === "email" ? mailLink(to, subject, body()) : waLink(`${subject}\n\n${body()}`);
    window.open(url, via === "email" ? "_self" : "_blank");
    setSent(via);
  };

  if (sent)
    return (
      <div className="py-6 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold text-white"><Check size={20} /></span>
        <p className="mt-5 font-serif text-3xl">Thank you{values.name ? `, ${values.name.split(" ")[0]}` : ""}.</p>
        <p className="mx-auto mt-3 max-w-sm text-[14px] text-taupe">
          Your message has been prepared in {sent === "email" ? "your email app" : "WhatsApp"}. Send it there and a Jamila Home consultant will respond personally.
        </p>
        <button onClick={() => setSent(null)} className="link-lux mt-6 text-[11px] uppercase tracking-[0.24em]">Edit enquiry</button>
      </div>
    );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        deliver("email");
      }}
      className={cn("grid gap-x-6", compact ? "gap-y-4" : "gap-y-7", "sm:grid-cols-2")}
    >
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const common = {
          id,
          name: f.name,
          value: values[f.name] ?? "",
          placeholder: f.placeholder,
          "aria-invalid": !!errors[f.name],
          "aria-describedby": errors[f.name] ? `${id}-err` : undefined,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setValues((v) => ({ ...v, [f.name]: e.target.value })),
          className: cn("field", errors[f.name] && "border-red-700/60"),
        };
        return (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <label htmlFor={id} className="label">{f.label}{f.required && " *"}</label>
            {f.textarea ? (
              <textarea rows={compact ? 3 : 5} {...common} />
            ) : f.options ? (
              <select {...common}>
                <option value="">Select…</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input type={f.type ?? "text"} {...common} />
            )}
            {errors[f.name] && <p id={`${id}-err`} className="mt-1.5 text-[12px] text-red-800">{errors[f.name]}</p>}
          </div>
        );
      })}
      {extra && <div className="sm:col-span-2">{extra}</div>}
      <div className="flex flex-col gap-3 pt-2 sm:col-span-2 sm:flex-row">
        <button type="submit" className="btn-dark flex-1">{submitLabel}</button>
        <button type="button" onClick={() => deliver("whatsapp")} className="btn-line flex-1">Send via WhatsApp</button>
      </div>
      <p className="text-[11px] leading-relaxed text-taupe sm:col-span-2">
        Concept demo: your message opens in your own email or WhatsApp app — nothing is stored on this site.
      </p>
    </form>
  );
}
