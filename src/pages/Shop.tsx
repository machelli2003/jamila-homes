import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORY_LABELS, LINES, PRODUCTS, SOURCE_COUNTS, SOURCE_TOTAL, STYLES, inCategory, uploadedAt, type CategoryKey, type Product } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { PageHero } from "@/components/ui/PageHero";
import { cn } from "@/lib/utils";

const SORTS = {
  featured: "Featured",
  newest: "Newest",
  az: "Name A–Z",
  za: "Name Z–A",
} as const;
type SortKey = keyof typeof SORTS;

export function applyFilters(list: Product[], params: URLSearchParams) {
  const q = params.get("q")?.trim().toLowerCase() ?? "";
  const cat = params.get("category") as CategoryKey | null;
  const line = params.get("line");
  const style = params.get("style");
  const sort = (params.get("sort") as SortKey) || "featured";

  let out = list.filter(
    (p) =>
      (!q || [p.name, p.line, p.style, CATEGORY_LABELS[p.category]].some((f) => f?.toLowerCase().includes(q))) &&
      (!cat || inCategory(p, cat)) &&
      (!line || p.line === line) &&
      (!style || p.style === style),
  );
  if (sort === "newest") out = [...out].sort((a, b) => uploadedAt(b).localeCompare(uploadedAt(a)));
  if (sort === "az") out = [...out].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") out = [...out].sort((a, b) => b.name.localeCompare(a.name));
  return out;
}

export function FilterPanel({ params, set, hide = [] }: { params: URLSearchParams; set: (k: string, v: string | null) => void; hide?: string[] }) {
  const group = (title: string, key: string, options: [string, string][]) => (
    <fieldset className="border-t border-espresso/10 py-6">
      <legend className="label">{title}</legend>
      <ul className="mt-4 space-y-2.5">
        {options.map(([value, label]) => {
          const active = params.get(key) === value;
          return (
            <li key={value}>
              <button onClick={() => set(key, active ? null : value)} aria-pressed={active} className={cn("group flex w-full items-center gap-3 text-left text-[14px] transition-colors", active ? "text-espresso" : "text-taupe hover:text-espresso")}>
                <span className={cn("h-2.5 w-2.5 border transition-colors", active ? "border-gold bg-gold" : "border-espresso/30 group-hover:border-espresso")} />
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );

  return (
    <div>
      {!hide.includes("category") &&
        group(
          "Furniture category",
          "category",
          (Object.keys(CATEGORY_LABELS) as CategoryKey[]).map((k) => [k, CATEGORY_LABELS[k]]),
        )}
      {!hide.includes("line") && group("Collection", "line", LINES.map((l) => [l, l]))}
      {!hide.includes("style") && group("Style", "style", STYLES.map((s) => [s, s]))}
      <p className="border-t border-espresso/10 pt-6 text-[12px] leading-relaxed text-taupe">
        Availability is confirmed personally by our showroom team — stock is not published online.
      </p>
    </div>
  );
}

export function useFilterParams() {
  const [params, setParams] = useSearchParams();
  const set = (k: string, v: string | null) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    setParams(next, { replace: true });
  };
  return { params, set, clear: () => setParams(new URLSearchParams(), { replace: true }) };
}

export function CatalogueGrid({ base, hide }: { base: Product[]; hide?: string[] }) {
  const { params, set, clear } = useFilterParams();
  const [drawer, setDrawer] = useState(false);
  const results = useMemo(() => applyFilters(base, params), [base, params]);
  const active = ["q", "category", "line", "style"].filter((k) => params.get(k));

  return (
    <section className="container-lux pb-32">
      <div className="sticky top-[64px] z-30 -mx-5 flex items-center justify-between gap-4 border-b border-espresso/10 bg-ivory/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-14 lg:px-14">
        <div className="flex items-center gap-4">
          <button onClick={() => setDrawer(true)} className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] lg:hidden">
            <SlidersHorizontal size={14} strokeWidth={1.3} /> Filter
          </button>
          <p className="text-[12px] text-taupe" aria-live="polite">{results.length} {results.length === 1 ? "piece" : "pieces"}</p>
          <div className="hidden flex-wrap gap-2 md:flex">
            {active.map((k) => (
              <button key={k} onClick={() => set(k, null)} className="flex items-center gap-1.5 border border-espresso/15 px-3 py-1 text-[12px] hover:border-gold">
                {k === "category" ? CATEGORY_LABELS[params.get(k) as CategoryKey] : k === "q" ? `“${params.get(k)}”` : params.get(k)}
                <X size={11} />
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em]">
          <span className="hidden sm:inline text-taupe">Sort</span>
          <select value={params.get("sort") ?? "featured"} onChange={(e) => set("sort", e.target.value === "featured" ? null : e.target.value)} className="cursor-pointer border-0 bg-transparent text-[11px] uppercase tracking-[0.2em] focus:outline-none">
            {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[230px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-36">
            <label className="label" htmlFor="cat-search">Search</label>
            <input id="cat-search" value={params.get("q") ?? ""} onChange={(e) => set("q", e.target.value || null)} placeholder="Name, collection…" className="field mb-4" />
            <FilterPanel params={params} set={set} hide={hide} />
            {active.length > 0 && <button onClick={clear} className="link-lux mt-6 text-[11px] uppercase tracking-[0.24em]">Clear all</button>}
          </div>
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-serif text-3xl italic">No pieces match these filters.</p>
              <button onClick={clear} className="btn-line mt-8">Reset filters</button>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-3 lg:gap-x-8">
              {results.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </motion.div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-[70] bg-espresso/50" />
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="fixed inset-x-0 bottom-0 z-[71] max-h-[85vh] overflow-y-auto bg-ivory px-6 pb-8 pt-6">
              <div className="flex items-center justify-between">
                <p className="font-serif text-2xl">Filter</p>
                <button onClick={() => setDrawer(false)} aria-label="Close filters"><X size={20} strokeWidth={1.2} /></button>
              </div>
              <input value={params.get("q") ?? ""} onChange={(e) => set("q", e.target.value || null)} placeholder="Search name, collection…" className="field my-4" aria-label="Search catalogue" />
              <FilterPanel params={params} set={set} hide={hide} />
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button onClick={clear} className="btn-line">Clear</button>
                <button onClick={() => setDrawer(false)} className="btn-dark">Show {results.length}</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

export default function Shop() {
  return (
    <>
      <PageHero
        eyebrow="The Catalogue"
        title={<>Every piece, <em>considered</em></>}
        text={`A curated selection from Jamila Home's catalogue of ${SOURCE_TOTAL} pieces — ${SOURCE_COUNTS["living-room"]} for the living room alone. Prices are provided on request by our consultants.`}
      />
      <CatalogueGrid base={PRODUCTS} />
    </>
  );
}
