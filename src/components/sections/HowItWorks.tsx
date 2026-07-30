import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Heading, Lead, Overline, Subheading, Body } from "@/components/ui/Typography";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const steps = [
  {
    n: "01",
    title: "Choose your basket",
    body: "Pick a curated weekly basket or build your own from seasonal produce.",
    emoji: "🧺",
  },
  {
    n: "02",
    title: "We harvest to order",
    body: "Our farmers pick your produce the morning of dispatch — nothing sits in storage.",
    emoji: "🌱",
  },
  {
    n: "03",
    title: "Delivered to your door",
    body: "Fresh from the farm within 24 hours, on a day that suits your week.",
    emoji: "🚚",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="max-w-2xl"
        >
          <Overline>How it works</Overline>
          <Heading className="mt-3">From our soil to your kitchen in three simple steps</Heading>
          <Lead className="mt-4">
            No complicated process. Just fresh food, grown with care and delivered with
            precision.
          </Lead>
        </motion.div>

        <motion.ol
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-8 md:grid-cols-3"
        >
          {steps.map((s) => (
            <motion.li key={s.n} variants={fadeUp} className="relative">
              <div className="mb-6 flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-3xl">
                  {s.emoji}
                </span>
                <span className="font-display text-4xl font-semibold text-brand-100">
                  {s.n}
                </span>
              </div>
              <Subheading>{s.title}</Subheading>
              <Body className="mt-2">{s.body}</Body>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  );
}
