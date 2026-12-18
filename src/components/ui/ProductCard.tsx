import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORY_LABELS, fullImage, thumb, type Product } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { SmartImage } from "./SmartImage";
import { cn } from "@/lib/utils";

export function ProductCard({ product, index = 0, large }: { product: Product; index?: number; large?: boolean }) {
  const { toggleWish, isWished } = useShop();
  const wished = isWished(product.slug);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <Link to={`/product/${product.slug}`} className="relative block" aria-label={`View ${product.name}`}>
        <SmartImage
          src={large ? fullImage(product) : thumb(product)}
          fallback={thumb(product)}
          alt={product.name}
          className={cn(large ? "aspect-[3/4]" : "aspect-[4/5]")}
          imgClassName="group-hover:scale-[1.045]"
        />
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-espresso/40 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <span className="mb-6 translate-y-3 border border-white/60 px-5 py-2.5 text-[10px] uppercase tracking-[0.3em] text-white transition-transform duration-500 group-hover:translate-y-0">
            View details
          </span>
        </div>
      </Link>

      <button
        onClick={() => toggleWish(product.slug)}
        aria-pressed={wished}
        aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-ivory/85 backdrop-blur transition hover:bg-ivory"
      >
        <motion.span key={String(wished)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 14 }}>
          <Heart size={15} strokeWidth={1.4} className={wished ? "fill-gold text-gold" : "text-espresso"} />
        </motion.span>
      </button>

      <div className="mt-4 min-w-0">
        <p className="eyebrow text-[9.5px] text-taupe sm:text-[10px]">{product.line ?? CATEGORY_LABELS[product.category]}</p>
        <h3 className="mt-1.5 font-serif text-[19px] leading-tight sm:text-[22px]">
          <Link to={`/product/${product.slug}`} className="link-lux">{product.name}</Link>
        </h3>
        <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.18em] text-gold-deep">Price on request</p>
      </div>
    </motion.article>
  );
}
