import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Leaf, Menu, ShoppingBasket, X } from "lucide-react";
import { useAppDispatch, useCartCount } from "@/store/hooks";
import { openCart } from "@/store/cartSlice";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";

const links = [
  { to: "/products", label: "Shop" },
  { to: "/subscription", label: "Weekly Basket" },
  { to: "/#how", label: "How it works" },
  { to: "/#farms", label: "Our farms" },
];

export function Navbar() {
  const dispatch = useAppDispatch();
  const count = useCartCount();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-line bg-cream/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link to="/" className="flex items-center gap-2" aria-label="Farm2Freeze home">
          <span className="flex size-9 items-center justify-center rounded-full bg-brand-600 text-white">
            <Leaf className="size-5" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            Farm2Freeze
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive && l.to.startsWith("/products")
                    ? "text-brand-700"
                    : "text-stone hover:text-ink",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/subscription"
            className={cn(buttonVariants({ variant: "primary", size: "sm" }), "hidden sm:inline-flex")}
          >
            Start a subscription
          </Link>

          <button
            onClick={() => dispatch(openCart())}
            className="relative flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand"
            aria-label={`Open basket, ${count} item${count === 1 ? "" : "s"}`}
          >
            <ShoppingBasket className="size-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-semibold text-white">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-sand lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="overflow-hidden border-t border-line bg-cream lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <Container className="flex flex-col gap-1 py-4">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-ink hover:bg-sand"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/subscription"
                onClick={() => setMobileOpen(false)}
                className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-2 w-full")}
              >
                Start a subscription
              </Link>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
