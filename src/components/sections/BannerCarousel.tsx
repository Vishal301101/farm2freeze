import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";
import { banners } from "@/data/banners";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5000;

export function BannerCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = (i + banners.length) % banners.length;
    const slide = track.children[clamped] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    setIndex(clamped);
  }, []);

  // Autoplay, paused on hover/focus and when the tab is hidden.
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => goTo(index + 1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [index, paused, goTo]);

  // Keep the active dot in sync when the user scrolls/swipes manually.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      setIndex(i);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="pt-6 lg:pt-8" aria-roledescription="carousel" aria-label="Promotions">
      <Container>
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-3xl"
          >
            {banners.map((b, i) => (
              <div
                key={b.id}
                className="relative w-full shrink-0 snap-start"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${banners.length}`}
              >
                <div className="relative h-[260px] overflow-hidden sm:h-[340px] lg:h-[420px]">
                  <img
                    src={b.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0" style={{ background: b.tint }} />
                  <div className="relative flex h-full items-center">
                    <div className="max-w-xl px-7 sm:px-12 lg:px-16">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
                        {b.eyebrow}
                      </span>
                      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                        {b.title}
                      </h2>
                      <p className="mt-3 max-w-md text-sm text-white/85 sm:text-base">
                        {b.subtitle}
                      </p>
                      <Link
                        to={b.href}
                        className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "mt-6")}
                      >
                        {b.cta}
                        <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Arrows */}
          <button
            onClick={() => goTo(index - 1)}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink shadow-lift backdrop-blur transition hover:bg-white lg:size-12"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            onClick={() => goTo(index + 1)}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink shadow-lift backdrop-blur transition hover:bg-white lg:size-12"
          >
            <ChevronRight className="size-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {banners.map((b, i) => (
              <button
                key={b.id}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === index ? "w-7 bg-white" : "w-2 bg-white/55 hover:bg-white/80",
                )}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
