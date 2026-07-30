import { Hero } from "@/components/sections/Hero";
import { BannerCarousel } from "@/components/sections/BannerCarousel";
import { Features } from "@/components/sections/Features";
import { CategoryRail } from "@/components/sections/CategoryRail";
import { ProductRail } from "@/components/sections/ProductRail";
import { ValueProps } from "@/components/sections/ValueProps";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { FarmStory } from "@/components/sections/FarmStory";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTASection } from "@/components/sections/CTASection";
import { products } from "@/data/products";

export default function Home() {
  const bestSellers = [...products].sort((a, b) => b.reviews - a.reviews);
  const seasonal = products.filter((p) =>
    p.badges.includes("Seasonal") || p.badges.includes("Fresh"),
  );

  return (
    <>
      <Hero />
      <BannerCarousel />
      <Features />
      <CategoryRail />
      <ProductRail
        eyebrow="Most loved"
        title="Best sellers"
        products={bestSellers}
        tone="sand"
      />
      <FeaturedProducts />
      <ValueProps />
      <HowItWorks />
      <ProductRail eyebrow="In season now" title="Fresh this week" products={seasonal} />
      <FarmStory />
      <Testimonials />
      <CTASection />
    </>
  );
}
