import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/products";

/**
 * Always-rendering produce visual. Uses a natural gradient + motif so the
 * demo never shows a broken image. If a real photograph is supplied via
 * `product.image`, it is used and gracefully falls back on error — so
 * swapping in authentic farm photography later is a one-field change.
 */
export function ProduceImage({
  product,
  className,
  motifClassName,
}: {
  product: Product;
  className?: string;
  motifClassName?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showPhoto = product.image && !failed;

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={
        showPhoto
          ? undefined
          : {
              backgroundImage: `radial-gradient(120% 120% at 30% 20%, ${product.gradient[0]} 0%, ${product.gradient[1]} 100%)`,
            }
      }
      role="img"
      aria-label={product.name}
    >
      {showPhoto ? (
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.35),transparent_60%)]" />
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center text-[28%] drop-shadow-sm select-none",
              motifClassName,
            )}
            aria-hidden
          >
            {product.emoji}
          </span>
        </>
      )}
    </div>
  );
}
