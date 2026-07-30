import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Heading, Lead, Overline, Body } from "@/components/ui/Typography";
import { farms } from "@/data/farms";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function FarmStory() {
  const list = Object.values(farms);
  return (
    <section id="farms" className="scroll-mt-24 py-20 lg:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-last lg:order-first"
        >
          <div
            className="aspect-[4/5] rounded-3xl shadow-lift"
            style={{
              background:
                "linear-gradient(160deg, #eef6f0 0%, #7dbd94 55%, #195737 100%)",
            }}
          >
            <span className="flex h-full items-center justify-center text-8xl">🌄</span>
          </div>
          <div className="absolute -right-4 bottom-8 max-w-[220px] rounded-2xl border border-line bg-surface/95 p-4 shadow-lift backdrop-blur">
            <p className="font-display text-2xl font-semibold text-ink">Since 1989</p>
            <Body className="mt-1 text-sm">
              Working with family farms who've cared for their land for generations.
            </Body>
          </div>
        </motion.div>

        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <Overline>Our farms</Overline>
            <Heading className="mt-3">Real farms. Real farmers. Real food.</Heading>
            <Lead className="mt-4">
              We partner directly with a small network of farms who share our belief
              that food should be grown with patience and honesty — never rushed, never
              compromised.
            </Lead>
          </motion.div>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-8 space-y-3"
          >
            {list.map((farm) => (
              <motion.li
                key={farm.id}
                variants={fadeUp}
                className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-soft"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-2xl">
                  {farm.emoji}
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-ink">{farm.name}</p>
                  <p className="flex items-center gap-1 text-xs text-mist">
                    <MapPin className="size-3" />
                    {farm.location} · {farm.practice}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
}
