import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${light ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>
      <h2 className={`display mt-5 text-4xl sm:text-5xl lg:text-6xl ${light ? "text-ivory" : ""}`}>{title}</h2>
      {text && <p className={`mt-6 text-[15px] leading-relaxed ${light ? "text-ivory/70" : "text-taupe"}`}>{text}</p>}
    </Reveal>
  );
}
