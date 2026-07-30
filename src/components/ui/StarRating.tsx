import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  value,
  reviews,
  className,
}: {
  value: number;
  reviews?: number;
  className?: string;
}) {
  const rounded = Math.round(value);
  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      aria-label={`Rated ${value} out of 5${reviews ? ` from ${reviews} reviews` : ""}`}
    >
      <div className="flex" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "size-3.5",
              i < rounded ? "fill-harvest-500 text-harvest-500" : "text-line",
            )}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-stone">
        {value.toFixed(1)}
        {reviews != null && <span className="text-mist"> ({reviews})</span>}
      </span>
    </div>
  );
}
