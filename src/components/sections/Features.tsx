import { Truck, Clock, RotateCcw, Wallet, Headset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { HScroll } from "@/components/ui/HScroll";

const features = [
  { icon: Truck, title: "Free delivery", body: "On all orders over ₹499" },
  { icon: Clock, title: "24-hour dispatch", body: "Harvested the morning we deliver" },
  { icon: RotateCcw, title: "Easy replacements", body: "For anything not perfectly fresh" },
  { icon: Wallet, title: "All payment modes", body: "UPI, cards, wallets & COD" },
  { icon: Headset, title: "Real support", body: "7am–10pm, Monday to Saturday" },
];

export function Features() {
  return (
    <section className="pb-4 pt-2">
      <Container>
        <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-4 sm:p-6">
          <HScroll ariaLabel="Why shop with us" itemClassName="w-56 sm:w-auto sm:flex-1">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={
                  "flex items-center gap-3 px-2 sm:px-4 " +
                  (i < features.length - 1 ? "sm:border-r sm:border-brand-100" : "")
                }
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-brand-600 shadow-soft">
                  <f.icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{f.title}</p>
                  <p className="text-xs text-stone">{f.body}</p>
                </div>
              </div>
            ))}
          </HScroll>
        </div>
      </Container>
    </section>
  );
}
