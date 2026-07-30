import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Leaf, Pause, RefreshCw, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Display, Heading, Lead, Overline, Subheading, Body } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProduceImage } from "@/components/ui/ProduceImage";
import { products } from "@/data/products";
import { useAppDispatch } from "@/store/hooks";
import { addToCart, openCart } from "@/store/cartSlice";
import { cn, formatINR } from "@/lib/utils";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

type Frequency = "weekly" | "fortnightly";

const sizes = [
  { id: "small", name: "Solo", serves: "1–2 people", items: 6, price: 549, popular: false },
  { id: "family", name: "Family", serves: "3–4 people", items: 10, price: 899, popular: true },
  { id: "large", name: "Feast", serves: "5+ people", items: 15, price: 1299, popular: false },
] as const;

type SizeId = (typeof sizes)[number]["id"];

const perks = [
  { icon: RefreshCw, label: "Flexible delivery", body: "Choose your day and change it any week." },
  { icon: Pause, label: "Pause any time", body: "Going away? Skip a week in one tap." },
  { icon: Leaf, label: "Always seasonal", body: "Curated from whatever's freshest that week." },
];

export default function Subscription() {
  const dispatch = useAppDispatch();
  const [frequency, setFrequency] = useState<Frequency>("weekly");
  const [size, setSize] = useState<SizeId>("family");
  const [extras, setExtras] = useState<Record<string, boolean>>({});

  const selectedSize = sizes.find((s) => s.id === size)!;
  const basketPreview = products.slice(0, selectedSize.items > 10 ? 6 : 4);
  const extraProducts = products.slice(6);

  const total = useMemo(() => {
    const extrasTotal = extraProducts
      .filter((p) => extras[p.id])
      .reduce((sum, p) => sum + p.price, 0);
    return selectedSize.price + extrasTotal;
  }, [selectedSize, extras, extraProducts]);

  function startSubscription() {
    // Seed the basket with the chosen extras and open the drawer.
    extraProducts
      .filter((p) => extras[p.id])
      .forEach((p) => dispatch(addToCart({ product: p })));
    dispatch(openCart());
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(70% 60% at 85% 0%, #eef6f0 0%, transparent 55%)",
          }}
        />
        <Container className="py-16 text-center lg:py-20">
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">
              <Sparkles className="size-4" /> The Weekly Basket
            </span>
            <Display className="mx-auto mt-6 max-w-3xl">
              A box of fresh, delivered on your schedule
            </Display>
            <Lead className="mx-auto mt-5 max-w-xl">
              Build a subscription around your household. Curated each week from the
              season's best — flexible, transparent, and always farm fresh.
            </Lead>
          </motion.div>
        </Container>
      </section>

      <Container className="py-14">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          {/* Configurator */}
          <div className="space-y-12">
            {/* Frequency */}
            <div>
              <Overline>Step 1</Overline>
              <Heading className="mt-2 text-2xl sm:text-3xl">How often?</Heading>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {(
                  [
                    { id: "weekly", label: "Every week", note: "Most popular" },
                    { id: "fortnightly", label: "Every 2 weeks", note: "Lighter routine" },
                  ] as const
                ).map((opt) => {
                  const activeOpt = frequency === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => setFrequency(opt.id)}
                      aria-pressed={activeOpt}
                      className={cn(
                        "rounded-2xl border p-5 text-left transition-all duration-200",
                        activeOpt
                          ? "border-brand-600 bg-brand-50 shadow-soft ring-1 ring-brand-600"
                          : "border-line bg-surface hover:border-brand-300",
                      )}
                    >
                      <span className="flex items-center justify-between">
                        <span className="font-display text-lg font-medium text-ink">
                          {opt.label}
                        </span>
                        <span
                          className={cn(
                            "flex size-5 items-center justify-center rounded-full border",
                            activeOpt ? "border-brand-600 bg-brand-600 text-white" : "border-line",
                          )}
                        >
                          {activeOpt && <Check className="size-3.5" />}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-mist">{opt.note}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size */}
            <div>
              <Overline>Step 2</Overline>
              <Heading className="mt-2 text-2xl sm:text-3xl">Choose your size</Heading>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {sizes.map((s) => {
                  const activeSize = size === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setSize(s.id)}
                      aria-pressed={activeSize}
                      className={cn(
                        "relative rounded-2xl border p-5 text-left transition-all duration-200",
                        activeSize
                          ? "border-brand-600 bg-brand-50 shadow-soft ring-1 ring-brand-600"
                          : "border-line bg-surface hover:border-brand-300",
                      )}
                    >
                      {s.popular && (
                        <span className="absolute right-4 top-4">
                          <Badge tone="best">Popular</Badge>
                        </span>
                      )}
                      <p className="font-display text-xl font-semibold text-ink">{s.name}</p>
                      <p className="mt-1 text-sm text-mist">{s.serves}</p>
                      <p className="mt-4 font-display text-2xl font-semibold text-brand-700">
                        {formatINR(s.price)}
                      </p>
                      <p className="text-xs text-mist">{s.items} items · per delivery</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preview */}
            <div>
              <Overline>This week's basket</Overline>
              <Heading className="mt-2 text-2xl sm:text-3xl">What's inside</Heading>
              <Body className="mt-2">
                A sample of what your {selectedSize.name} basket could hold this week —
                the exact mix follows the season.
              </Body>
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4"
              >
                {basketPreview.map((p) => (
                  <motion.div
                    key={p.id}
                    variants={fadeUp}
                    className="rounded-2xl border border-line bg-surface p-3 text-center"
                  >
                    <ProduceImage product={p} className="aspect-square w-full rounded-xl" />
                    <p className="mt-3 text-sm font-medium text-ink">{p.name}</p>
                    <p className="text-xs text-mist">{p.unit}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Extras */}
            <div>
              <Overline>Step 3 · Optional</Overline>
              <Heading className="mt-2 text-2xl sm:text-3xl">Add a few extras</Heading>
              <Body className="mt-2">Top up your basket with anything else you love.</Body>
              <div className="mt-5 space-y-3">
                {extraProducts.map((p) => {
                  const on = !!extras[p.id];
                  return (
                    <label
                      key={p.id}
                      className={cn(
                        "flex cursor-pointer items-center gap-4 rounded-2xl border p-3 transition-colors",
                        on ? "border-brand-600 bg-brand-50" : "border-line bg-surface hover:border-brand-300",
                      )}
                    >
                      <ProduceImage product={p} className="size-14 shrink-0 rounded-xl" />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-ink">{p.name}</p>
                        <p className="text-xs text-mist">
                          {formatINR(p.price)} · {p.unit}
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={on}
                        onChange={() => setExtras((e) => ({ ...e, [p.id]: !e[p.id] }))}
                      />
                      <span
                        className={cn(
                          "flex size-7 items-center justify-center rounded-full border transition-colors",
                          on ? "border-brand-600 bg-brand-600 text-white" : "border-line text-transparent",
                        )}
                        aria-hidden
                      >
                        <Check className="size-4" />
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky summary */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-3xl border border-line bg-surface p-6 shadow-soft">
              <Subheading>Your subscription</Subheading>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-stone">Frequency</dt>
                  <dd className="font-medium text-ink capitalize">{frequency}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-stone">Basket</dt>
                  <dd className="font-medium text-ink">
                    {selectedSize.name} · {selectedSize.items} items
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-stone">Extras</dt>
                  <dd className="font-medium text-ink">
                    {extraProducts.filter((p) => extras[p.id]).length}
                  </dd>
                </div>
              </dl>

              <div className="my-5 border-t border-line" />

              <div className="flex items-end justify-between">
                <span className="text-stone">Per delivery</span>
                <span className="font-display text-3xl font-semibold text-ink">
                  {formatINR(total)}
                </span>
              </div>

              <Button size="lg" className="mt-6 w-full" onClick={startSubscription}>
                Start subscription
              </Button>
              <p className="mt-3 text-center text-xs text-mist">
                No commitment · Pause or cancel any time
              </p>

              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {perks.map((perk) => (
                  <li key={perk.label} className="flex gap-3">
                    <perk.icon className="mt-0.5 size-4 shrink-0 text-brand-600" />
                    <div>
                      <p className="text-sm font-medium text-ink">{perk.label}</p>
                      <p className="text-xs text-mist">{perk.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
