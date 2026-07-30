import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All produce", to: "/products" },
      { label: "Weekly basket", to: "/subscription" },
      { label: "Fruits", to: "/products" },
      { label: "Leafy greens", to: "/products" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our farms", to: "/#farms" },
      { label: "How it works", to: "/#how" },
      { label: "Sustainability", to: "/" },
      { label: "Careers", to: "/" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help centre", to: "/" },
      { label: "Delivery areas", to: "/" },
      { label: "Contact us", to: "/" },
      { label: "Track order", to: "/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-600 text-white">
                <Leaf className="size-5" />
              </span>
              <span className="font-display text-xl font-semibold text-ink">Farm2Freeze</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone">
              Farm-fresh produce, delivered to your home every week. Direct from the
              farm — chosen for freshness, transparency and quality.
            </p>
            <form
              className="mt-6 flex max-w-sm items-start gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                type="email"
                aria-label="Email address"
                placeholder="you@example.com"
                className="h-11"
              />
              <Button type="submit" className="shrink-0">
                Subscribe
              </Button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-sm font-semibold text-ink">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-stone transition-colors hover:text-brand-700"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-mist sm:flex-row">
          <p>© {new Date().getFullYear()} Farm2Freeze. Grown with care.</p>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-stone">Privacy</Link>
            <Link to="/" className="hover:text-stone">Terms</Link>
            <Link to="/" className="hover:text-stone">Cookies</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
