import { cn } from "@/lib/utils";

/** Selectable filter chip. */
export function Chip({
  active,
  children,
  onClick,
}: {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
        active
          ? "border-brand-600 bg-brand-600 text-white shadow-soft"
          : "border-line bg-surface text-stone hover:border-brand-300 hover:text-brand-700",
      )}
    >
      {children}
    </button>
  );
}
