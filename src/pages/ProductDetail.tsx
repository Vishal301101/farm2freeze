import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Leaf,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Display, Heading, Body, Overline } from "@/components/ui/Typography";
import { Badge, toneFor } from "@/components/ui/Badge";
import { Button, buttonVariants } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { ProduceImage } from "@/components/ui/ProduceImage";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProductCard } from "@/components/commerce/ProductCard";
import { getProductBySlug, getRelated } from "@/data/products";
import { farms } from "@/data/farms";
import { useAppDispatch } from "@/store/hooks";
import { addToCart, openCart } from "@/store/cartSlice";
import { formatINR } from "@/lib/utils";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const trust = [
  { icon: Leaf, label: "Chemical-free" },
  { icon: ShieldCheck, label: "Quality checked" },
  { icon: Truck, label: "24-hr delivery" },
];

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <Container className="py-24">
        <EmptyState
          icon={<Leaf className="size-7" />}
          title="We couldn't find that produce"
          description="It may be out of season. Let's get you back to the fresh harvest."
          action={
            <Link to="/products" className={buttonVariants({ variant: "primary" })}>
              Browse produce
            </Link>
          }
        />
      </Container>
    );
  }

  const farm = farms[product.farmId];
  const related = getRelated(product);

  function handleAdd(openDrawer = false) {
    dispatch(addToCart({ product: product!, qty }));
    setAdded(true);
    if (openDrawer) dispatch(openCart());
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <Container className="py-8 lg:py-12">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-stone hover:text-ink"
      >
        <ArrowLeft className="size-4" />
        Back
      </button>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProduceImage
            product={product}
            className="aspect-square w-full rounded-3xl shadow-soft"
          />
          <div className="mt-4 grid grid-cols-3 gap-3">
            {trust.map((t) => (
              <div
                key={t.label}
                className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-surface p-4 text-center"
              >
                <t.icon className="size-5 text-brand-600" />
                <span className="text-xs font-medium text-stone">{t.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Details */}
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2">
            {product.badges.map((b) => (
              <Badge key={b} tone={toneFor(b)}>
                {b}
              </Badge>
            ))}
          </motion.div>

          <motion.div variants={fadeUp}>
            <Overline className="mt-4 block">{product.category}</Overline>
            <Display as="h1" className="mt-2 text-4xl sm:text-5xl">
              {product.name}
            </Display>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-4">
            <StarRating value={product.rating} reviews={product.reviews} />
          </motion.div>

          <motion.p variants={fadeUp} className="mt-5">
            <span className="font-display text-3xl font-semibold text-ink">
              {formatINR(product.price)}
            </span>
            <span className="ml-2 text-sm text-mist">{product.unit}</span>
          </motion.p>

          <motion.div variants={fadeUp}>
            <Body className="mt-5 max-w-prose">{product.description}</Body>
          </motion.div>

          {/* Farm provenance — trust before selling */}
          <motion.div
            variants={fadeUp}
            className="mt-6 flex items-center gap-4 rounded-2xl border border-line bg-brand-50/60 p-4"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-surface text-2xl shadow-soft">
              {farm?.emoji}
            </span>
            <div>
              <p className="font-medium text-ink">{farm?.name}</p>
              <p className="flex flex-wrap items-center gap-x-2 text-xs text-stone">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3" /> {farm?.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="size-3" /> {product.harvest}
                </span>
              </p>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <QuantityStepper value={qty} onChange={setQty} />
            <Button size="lg" onClick={() => handleAdd(false)} className="min-w-44">
              {added ? (
                <>
                  <Check className="size-5" /> Added
                </>
              ) : (
                `Add ${qty} to basket`
              )}
            </Button>
            <Button size="lg" variant="outline" onClick={() => handleAdd(true)}>
              Buy now
            </Button>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-4 text-sm text-mist">
            Free delivery on orders over {formatINR(499)} · Pause or cancel any time
          </motion.p>
        </motion.div>
      </div>

      {/* Related */}
      <section className="mt-24">
        <Heading className="text-2xl sm:text-3xl">You might also like</Heading>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-3"
        >
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </motion.div>
      </section>
    </Container>
  );
}
