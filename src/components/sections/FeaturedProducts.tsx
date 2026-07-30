import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Heading, Overline } from "@/components/ui/Typography";
import { ProductCard } from "@/components/commerce/ProductCard";
import { getFeatured } from "@/data/products";
import { stagger, fadeUp, viewportOnce } from "@/lib/motion";

export function FeaturedProducts() {
  const featured = getFeatured();
  return (
    <section className="bg-sand/50 py-20 lg:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <Overline>This week's pick</Overline>
            <Heading className="mt-3">Fresh off the farm</Heading>
          </motion.div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:gap-2.5 transition-all"
          >
            View all produce
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4"
        >
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
