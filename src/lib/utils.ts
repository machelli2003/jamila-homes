import { SITE } from "@/config/site";

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;

export const mailLink = (to: string, subject: string, body: string) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const telLink = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export const mapEmbed = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const v = localStorage.getItem(key);
      return v ? (JSON.parse(v) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable — state stays in memory */
    }
  },
};

export const pad = (n: number) => String(n).padStart(2, "0");
