import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Heading, Overline } from "@/components/ui/Typography";
import { HScroll } from "@/components/ui/HScroll";
import { ProductCard } from "@/components/commerce/ProductCard";
import type { Product } from "@/data/products";
import { fadeUp, viewportOnce } from "@/lib/motion";

/** A horizontally scrollable row of products, e.g. "Best sellers". */
export function ProductRail({
  eyebrow,
  title,
  products,
  viewAllHref = "/products",
  tone = "default",
}: {
  eyebrow: string;
  title: string;
  products: Product[];
  viewAllHref?: string;
  tone?: "default" | "sand";
}) {
  return (
    <section className={tone === "sand" ? "bg-sand/50 py-16 lg:py-20" : "py-16 lg:py-20"}>
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
            <Overline>{eyebrow}</Overline>
            <Heading className="mt-3">{title}</Heading>
          </motion.div>
          <Link
            to={viewAllHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-all hover:gap-2.5"
          >
            View all
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <HScroll ariaLabel={title} itemClassName="w-[220px] sm:w-[250px]">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </HScroll>
      </Container>
    </section>
  );
}
