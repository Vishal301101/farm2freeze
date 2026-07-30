import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Display, Lead } from "@/components/ui/Typography";
import { buttonVariants } from "@/components/ui/Button";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function CTASection() {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-3xl bg-brand-600 px-8 py-16 text-center text-white shadow-lift lg:px-16 lg:py-20"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(60% 80% at 15% 10%, #ffffff33 0%, transparent 50%), radial-gradient(50% 70% at 90% 90%, #c9a24b40 0%, transparent 50%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <Display as="h2" className="text-white">
              Eat fresher, every week
            </Display>
            <Lead className="mx-auto mt-5 max-w-xl text-brand-50">
              Start your weekly basket today. Flexible, transparent, and always farm
              fresh — pause or cancel any time.
            </Lead>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                to="/subscription"
                className={buttonVariants({ variant: "secondary", size: "xl" })}
              >
                Start your subscription
                <ArrowRight className="size-5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
