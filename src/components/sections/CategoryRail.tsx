import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Heading, Overline } from "@/components/ui/Typography";
import { HScroll } from "@/components/ui/HScroll";
import { categoryMeta } from "@/data/products";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function CategoryRail() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mb-8"
        >
          <Overline>Shop by category</Overline>
          <Heading className="mt-3">Find what you're craving</Heading>
        </motion.div>

        <HScroll ariaLabel="Product categories" itemClassName="w-44 sm:w-56">
          {categoryMeta.map((c) => (
            <Link
              key={c.name}
              to="/products"
              className="group block overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-shadow hover:shadow-lift"
            >
              <div
                className="relative aspect-[4/5] w-full overflow-hidden"
                style={{
                  backgroundImage: `radial-gradient(120% 120% at 30% 20%, ${c.gradient[0]}, ${c.gradient[1]})`,
                }}
              >
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4">
                  <p className="font-display text-lg font-semibold text-white">{c.name}</p>
                </div>
              </div>
            </Link>
          ))}
        </HScroll>
      </Container>
    </section>
  );
}
