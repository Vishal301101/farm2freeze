import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function QuantityStepper({
  value,
  onChange,
  size = "md",
  className,
}: {
  value: number;
  onChange: (next: number) => void;
  size?: "sm" | "md";
  className?: string;
}) {
  const btn =
    "flex items-center justify-center rounded-full text-ink transition-colors hover:bg-brand-50 disabled:opacity-40 disabled:hover:bg-transparent";
  const dim = size === "sm" ? "size-8" : "size-10";
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1",
        className,
      )}
    >
      <button
        type="button"
        className={cn(btn, dim)}
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        aria-label="Decrease quantity"
      >
        <Minus className="size-4" />
      </button>
      <span
        className="min-w-6 text-center text-sm font-semibold tabular-nums"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={cn(btn, dim)}
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
