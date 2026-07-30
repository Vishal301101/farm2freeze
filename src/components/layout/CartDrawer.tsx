import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBasket, X } from "lucide-react";
import { useAppDispatch, useAppSelector, useCartTotal } from "@/store/hooks";
import { closeCart, removeFromCart, setQty } from "@/store/cartSlice";
import { formatINR } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/Button";
import { ProduceImage } from "@/components/ui/ProduceImage";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { EmptyState } from "@/components/ui/EmptyState";

export function CartDrawer() {
  const dispatch = useAppDispatch();
  const { lines, isOpen } = useAppSelector((s) => s.cart);
  const total = useCartTotal();

  // Lock background scroll and support ESC to close.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dispatch(closeCart());
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, dispatch]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => dispatch(closeCart())}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream shadow-lift sm:rounded-l-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Your basket"
            aria-modal="true"
          >
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-xl font-medium">Your basket</h2>
              <button
                onClick={() => dispatch(closeCart())}
                className="flex size-10 items-center justify-center rounded-full text-stone hover:bg-sand"
                aria-label="Close basket"
              >
                <X className="size-5" />
              </button>
            </header>

            {lines.length === 0 ? (
              <div className="flex flex-1 items-center p-5">
                <EmptyState
                  className="w-full border-none bg-transparent"
                  icon={<ShoppingBasket className="size-7" />}
                  title="Your basket is empty"
                  description="Let's fill it with something fresh from the farm."
                  action={
                    <Link
                      to="/products"
                      onClick={() => dispatch(closeCart())}
                      className={buttonVariants({ variant: "primary", size: "md" })}
                    >
                      Browse produce
                    </Link>
                  }
                />
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                  {lines.map((line) => (
                    <div key={line.product.id} className="flex gap-3">
                      <ProduceImage
                        product={line.product}
                        className="size-20 shrink-0 rounded-xl"
                      />
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <div>
                            <p className="font-medium text-ink">{line.product.name}</p>
                            <p className="text-xs text-mist">{line.product.unit}</p>
                          </div>
                          <button
                            onClick={() => dispatch(removeFromCart(line.product.id))}
                            className="text-xs text-mist hover:text-[var(--color-danger)]"
                          >
                            Remove
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <QuantityStepper
                            size="sm"
                            value={line.qty}
                            onChange={(qty) =>
                              dispatch(setQty({ id: line.product.id, qty }))
                            }
                          />
                          <span className="font-semibold text-ink">
                            {formatINR(line.product.price * line.qty)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <footer className="border-t border-line bg-surface px-5 py-5">
                  <div className="mb-1 flex items-center justify-between text-sm text-stone">
                    <span>Subtotal</span>
                    <span className="font-semibold text-ink">{formatINR(total)}</span>
                  </div>
                  <p className="mb-4 text-xs text-mist">
                    Delivery calculated at checkout · Free over {formatINR(499)}
                  </p>
                  <Button size="lg" className="w-full">
                    Checkout
                  </Button>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
