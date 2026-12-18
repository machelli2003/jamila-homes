import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { SmartImage } from "./SmartImage";

export function PageHero({ eyebrow, title, text, image, children }: { eyebrow: string; title: ReactNode; text?: string; image?: string; children?: ReactNode }) {
  if (!image)
    return (
      <section className="container-lux pb-14 pt-36 lg:pb-20 lg:pt-44">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="eyebrow text-gold-deep">
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="display mt-6 max-w-4xl text-5xl sm:text-6xl lg:text-8xl"
        >
          {title}
        </motion.h1>
        {text && <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-taupe">{text}</p>}
        {children}
      </section>
    );

  return (
    <section className="relative flex min-h-[54vh] items-end overflow-hidden bg-espresso text-ivory sm:min-h-[68vh] lg:min-h-[78vh]">
      <SmartImage src={image} alt="" eager className="absolute inset-0" imgClassName="animate-drift opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/20" />
      <div className="container-lux relative pb-10 pt-28 sm:pb-16 sm:pt-36 lg:pb-24 lg:pt-40">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="display mt-4 max-w-4xl text-4xl sm:mt-6 sm:text-6xl lg:text-8xl"
        >
          {title}
        </motion.h1>
        {text && <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-ivory/80 sm:mt-8 sm:text-[15px]">{text}</p>}
        {children}
      </div>
    </section>
  );
}
