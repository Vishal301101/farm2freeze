import { cn } from "@/lib/utils";

/**
 * Typography does most of the visual work. Never set font sizes ad-hoc
 * in a screen — compose from these variants.
 */

export function Display({
  className,
  children,
  as: Tag = "h1",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      className={cn(
        "font-display text-4xl leading-[1.05] font-medium sm:text-5xl lg:text-6xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Heading({
  className,
  children,
  as: Tag = "h2",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <Tag
      className={cn("font-display text-3xl leading-tight font-medium sm:text-4xl", className)}
    >
      {children}
    </Tag>
  );
}

export function Subheading({
  className,
  children,
  as: Tag = "h3",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "h3" | "h4";
}) {
  return (
    <Tag className={cn("font-display text-xl font-medium sm:text-2xl", className)}>
      {children}
    </Tag>
  );
}

export function Lead({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p className={cn("text-lg leading-relaxed text-stone sm:text-xl", className)}>
      {children}
    </p>
  );
}

export function Body({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <p className={cn("text-base leading-relaxed text-stone", className)}>{children}</p>;
}

export function Overline({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "text-xs font-semibold tracking-[0.14em] text-brand-600 uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}
