import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Heading, Overline } from "@/components/ui/Typography";
import { StarRating } from "@/components/ui/StarRating";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const reviews = [
  {
    quote:
      "The difference in freshness is unreal. My kids actually ask for vegetables now. It genuinely feels like it came from a garden, not a warehouse.",
    name: "Ananya Rao",
    role: "Subscriber · Bengaluru",
  },
  {
    quote:
      "I love that I can see which farm my produce came from. The transparency makes me trust every basket that arrives.",
    name: "Rohit Mehta",
    role: "Subscriber · Pune",
  },
  {
    quote:
      "Predictable, calm, and always fresh. It's the one weekly delivery I never want to pause.",
    name: "Sneha Kulkarni",
    role: "Subscriber · Mumbai",
  },
];

export function Testimonials() {
  return (
    <section className="bg-brand-800 py-20 text-white lg:py-28">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="max-w-2xl"
        >
          <Overline className="text-brand-200">Loved by families</Overline>
          <Heading className="mt-3 text-white">
            The kind of fresh you can taste
          </Heading>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {reviews.map((r) => (
            <motion.figure
              key={r.name}
              variants={fadeUp}
              className="flex flex-col rounded-2xl bg-brand-700/60 p-7 ring-1 ring-white/10"
            >
              <StarRating value={5} className="[&_span]:text-brand-100" />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-brand-50">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <p className="font-medium text-white">{r.name}</p>
                <p className="text-sm text-brand-200">{r.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
