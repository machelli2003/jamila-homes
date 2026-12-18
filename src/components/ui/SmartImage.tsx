import { useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
};

/** Lazy image with shimmer placeholder, fallback source, and a graceful empty state. */
export function SmartImage({ src, fallback, alt, className, imgClassName, eager }: Props) {
  const [current, setCurrent] = useState(src);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-sand", !loaded && !failed && "img-shimmer", className)}>
      {!failed && (
        <img
          src={current}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (fallback && current !== fallback) setCurrent(fallback);
            else setFailed(true);
          }}
          className={cn(
            "h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[var(--ease-lux)]",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
        />
      )}
      {failed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sand to-ivory text-taupe">
          <span className="font-serif text-3xl italic text-gold">J</span>
          <span className="eyebrow text-[9px]">Image on request</span>
        </div>
      )}
    </div>
  );
}
