import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Display, Body } from "@/components/ui/Typography";
import { Chip } from "@/components/ui/Chip";
import { Input } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { ProductCard } from "@/components/commerce/ProductCard";
import { categories, products, type Category } from "@/data/products";
import { stagger } from "@/lib/motion";

type Sort = "featured" | "price-asc" | "price-desc" | "rating";

const sorts: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top rated" },
];

export default function Products() {
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  // Simulate an async fetch so loading states are demonstrable.
  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) => active === "All" || p.category === active,
    );
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }
    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    }
  }, [active, query, sort]);

  return (
    <>
      {/* Page header */}
      <section className="border-b border-line bg-sand/40 py-14 lg:py-16">
        <Container>
          <Display as="h1">Fresh produce</Display>
          <Body className="mt-3 max-w-xl">
            Everything on this page was grown by a farm we know, and picked to order.
            Browse the harvest and build your basket.
          </Body>
        </Container>
      </section>

      <Container className="py-10">
        {/* Controls */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <Chip active={active === "All"} onClick={() => setActive("All")}>
              All
            </Chip>
            {categories.map((c) => (
              <Chip key={c} active={active === c} onClick={() => setActive(c)}>
                {c}
              </Chip>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="w-full sm:w-64">
              <Input
                aria-label="Search produce"
                placeholder="Search produce…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                icon={<Search className="size-4" />}
                className="h-11"
              />
            </div>
            <div className="relative">
              <label htmlFor="sort" className="sr-only">
                Sort products
              </label>
              <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mist" />
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-11 rounded-xl border border-line bg-surface pl-10 pr-8 text-sm text-ink focus:border-brand-500 focus:ring-4 focus:ring-brand-100 focus:outline-none"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mt-4 text-sm text-mist">
          {loading ? "Loading fresh produce…" : `${filtered.length} items`}
        </div>

        {loading ? (
          <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            className="mt-10"
            icon={<Search className="size-7" />}
            title="Nothing matches just yet"
            description="Try a different category or clear your search to see the full harvest."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setActive("All");
                  setQuery("");
                }}
              >
                Clear filters
              </Button>
            }
          />
        ) : (
          <motion.div
            key={`${active}-${sort}-${query}`}
            variants={stagger}
            initial="hidden"
            animate="show"
            className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4"
          >
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </motion.div>
        )}
      </Container>
    </>
  );
}
