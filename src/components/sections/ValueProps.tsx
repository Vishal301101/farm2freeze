import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Sprout, Truck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Subheading, Body } from "@/components/ui/Typography";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const values = [
  {
    icon: Sprout,
    title: "Picked at its peak",
    body: "We harvest to order, so produce reaches you at the height of its freshness — never cold-stored for weeks.",
  },
  {
    icon: ShieldCheck,
    title: "Grown transparently",
    body: "Every basket shows the farm, the farmer and the harvest date. You always know exactly where your food comes from.",
  },
  {
    icon: Leaf,
    title: "Chemical-free",
    body: "No synthetic pesticides, no artificial ripening. Just food grown the way it should be.",
  },
  {
    icon: Truck,
    title: "Delivered weekly",
    body: "A predictable, flexible delivery that fits your week. Pause, skip or change your basket any time.",
  },
];

export function ValueProps() {
  return (
    <section className="py-8 lg:py-12">
      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {values.map((v) => (
            <motion.div
              key={v.title}
              variants={fadeUp}
              className="rounded-2xl border border-line bg-surface p-6 shadow-soft"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                <v.icon className="size-5" />
              </span>
              <Subheading className="mt-5 text-lg">{v.title}</Subheading>
              <Body className="mt-2 text-sm">{v.body}</Body>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
