import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { farms } from "@/data/farms";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/cartSlice";
import { cn, formatINR } from "@/lib/utils";
import { fadeUp } from "@/lib/motion";
import { ProduceImage } from "@/components/ui/ProduceImage";
import { Badge, toneFor } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";

export function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);
  const farm = farms[product.farmId];

  function handleAdd() {
    dispatch(addToCart({ product }));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <motion.article
      variants={fadeUp}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-soft transition-shadow duration-200 hover:shadow-lift"
    >
      <Link
        to={`/products/${product.slug}`}
        className="relative block"
        aria-label={`View ${product.name}`}
      >
        <ProduceImage
          product={product}
          className="aspect-[4/3] w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        {product.badges.length > 0 && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {product.badges.slice(0, 2).map((b) => (
              <Badge key={b} tone={toneFor(b)}>
                {b}
              </Badge>
            ))}
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium text-mist">{farm?.name}</p>
        <Link to={`/products/${product.slug}`}>
          <h3 className="mt-0.5 font-display text-lg font-medium text-ink transition-colors group-hover:text-brand-700">
            {product.name}
          </h3>
        </Link>
        <div className="mt-1.5">
          <StarRating value={product.rating} reviews={product.reviews} />
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <span className="font-display text-xl font-semibold text-ink">
              {formatINR(product.price)}
            </span>
            <span className="ml-1 text-xs text-mist">{product.unit}</span>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to basket`}
            className={cn(
              "flex size-11 items-center justify-center rounded-full text-white shadow-soft transition-all duration-200 active:scale-95",
              added ? "bg-brand-500" : "bg-primary hover:bg-primary-hover",
            )}
          >
            {added ? <Check className="size-5" /> : <Plus className="size-5" />}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
