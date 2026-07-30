import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sprout } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Display, Lead } from "@/components/ui/Typography";
import { buttonVariants } from "@/components/ui/Button";
import { fadeUp, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* soft natural backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 60% at 80% 0%, #eef6f0 0%, transparent 55%), radial-gradient(70% 60% at 0% 20%, #f6eccf55 0%, transparent 50%)",
        }}
      />
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-semibold tracking-wide text-brand-700">
              <Sprout className="size-4" />
              Harvested to order · Delivered weekly
            </span>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Display className="mt-6">
              Farm fresh.
              <br />
              Delivered every week.
            </Display>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Lead className="mt-6 max-w-lg">
              Produce picked at its peak and brought straight from our farms to your
              kitchen — chosen for freshness, grown with transparency, and never
              anything less than the best.
            </Lead>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/subscription" className={buttonVariants({ variant: "primary", size: "xl" })}>
              Build your weekly basket
              <ArrowRight className="size-5" />
            </Link>
            <Link
              to="/products"
              className={cn(buttonVariants({ variant: "ghost", size: "xl" }), "text-stone")}
            >
              Browse produce
            </Link>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8"
          >
            {[
              ["12+", "partner farms"],
              ["24 hrs", "farm to door"],
              ["100%", "chemical-free"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-semibold text-ink">{n}</dt>
                <dd className="mt-1 text-xs text-stone">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Editorial visual composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/images/products/kale.jpg"
              alt="Fresh leafy greens"
              className="aspect-[3/4] w-full rounded-3xl object-cover shadow-lift"
            />
            <div className="mt-10 grid gap-4">
              <img
                src="/images/products/tomato.jpg"
                alt="Vine tomatoes"
                className="aspect-square w-full rounded-3xl object-cover shadow-soft"
              />
              <img
                src="/images/products/strawberry.jpg"
                alt="Fresh strawberries"
                className="aspect-square w-full rounded-3xl object-cover shadow-soft"
              />
            </div>
          </div>

          <div className="absolute -bottom-5 left-6 flex items-center gap-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-lift backdrop-blur">
            <span className="flex size-9 items-center justify-center rounded-full bg-brand-50 text-lg">🌾</span>
            <div>
              <p className="text-sm font-semibold text-ink">Harvested this morning</p>
              <p className="text-xs text-mist">Green Valley Farms, Nashik</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
