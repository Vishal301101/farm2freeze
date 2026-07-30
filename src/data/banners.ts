export interface Banner {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  image: string;
  /** Overlay tint so text stays readable over the photo. */
  tint: string;
}

export const banners: Banner[] = [
  {
    id: "harvest",
    eyebrow: "This week's harvest",
    title: "Farm fresh, sorted",
    subtitle: "Seasonal produce picked to order and delivered to your door.",
    cta: "Shop the harvest",
    href: "/products",
    image: "/images/banners/harvest.jpg",
    tint: "linear-gradient(90deg, rgba(18,56,37,0.82) 0%, rgba(18,56,37,0.55) 42%, rgba(18,56,37,0.05) 100%)",
  },
  {
    id: "fruit",
    eyebrow: "Peak season fruit",
    title: "Fresh fruit, delivered",
    subtitle: "Hand-picked at ripeness and never cold-stored for weeks.",
    cta: "Browse fruit",
    href: "/products",
    image: "/images/banners/fruit.jpg",
    tint: "linear-gradient(90deg, rgba(101,58,15,0.8) 0%, rgba(101,58,15,0.5) 42%, rgba(101,58,15,0.05) 100%)",
  },
  {
    id: "basket",
    eyebrow: "The Weekly Basket",
    title: "A box of fresh, every week",
    subtitle: "Build a flexible subscription around your household. Pause any time.",
    cta: "Start a subscription",
    href: "/subscription",
    image: "/images/banners/greens.jpg",
    tint: "linear-gradient(90deg, rgba(21,87,55,0.82) 0%, rgba(21,87,55,0.5) 42%, rgba(21,87,55,0.05) 100%)",
  },
];
