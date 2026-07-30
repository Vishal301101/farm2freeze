import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide",
  {
    variants: {
      tone: {
        organic: "bg-brand-100 text-brand-800",
        fresh: "bg-brand-50 text-brand-700 border border-brand-100",
        best: "bg-harvest-100 text-harvest-600",
        seasonal: "bg-sand text-stone border border-line",
        limited: "bg-[#f6e0d9] text-[#a5432c]",
      },
    },
    defaultVariants: { tone: "fresh" },
  },
);

export interface BadgeProps extends VariantProps<typeof badgeVariants> {
  className?: string;
  children: React.ReactNode;
}

export function Badge({ tone, className, children }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)}>{children}</span>;
}

/** Maps a product BadgeKind to its visual tone. */
export function toneFor(kind: string): NonNullable<BadgeProps["tone"]> {
  switch (kind) {
    case "Organic":
      return "organic";
    case "Best Seller":
      return "best";
    case "Seasonal":
      return "seasonal";
    case "Limited":
      return "limited";
    default:
      return "fresh";
  }
}
