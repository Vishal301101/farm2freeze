import { cn } from "@/lib/utils";
import { Subheading, Body } from "./Typography";

/** Every empty module gets one of these — never a blank screen. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface/60 px-6 py-16 text-center",
        className,
      )}
    >
      {icon && (
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-brand-50 text-3xl text-brand-600">
          {icon}
        </div>
      )}
      <Subheading className="text-ink">{title}</Subheading>
      {description && <Body className="mt-2 max-w-sm">{description}</Body>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
