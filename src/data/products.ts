export type Category =
  | "Leafy Greens"
  | "Vegetables"
  | "Fruits"
  | "Herbs"
  | "Dairy & Eggs";

export type BadgeKind = "Organic" | "Fresh" | "Best Seller" | "Seasonal" | "Limited";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  /** e.g. "per 500g", "per bunch" */
  unit: string;
  /** Emoji motif used by the local, always-rendering visual. */
  emoji: string;
  /** Two-stop gradient (tailwind color tokens) for the produce visual. */
  gradient: [string, string];
  /** Optional real photograph. Falls back to the local visual on error. */
  image?: string;
  badges: BadgeKind[];
  rating: number;
  reviews: number;
  farmId: string;
  harvest: string;
  shortDescription: string;
  description: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "p-spinach",
    slug: "baby-spinach",
    name: "Baby Spinach",
    category: "Leafy Greens",
    price: 60,
    unit: "per 250g",
    emoji: "🥬",
    gradient: ["#d6ebdd", "#7dbd94"],
    badges: ["Organic", "Fresh"],
    rating: 4.8,
    reviews: 214,
    farmId: "greenvalley",
    harvest: "Harvested this morning",
    shortDescription: "Tender, mild leaves picked young.",
    description:
      "Grown without chemical pesticides and picked young for a tender, mild flavour. Washed thrice in spring water and packed within hours of harvest so it reaches you as if straight from the field.",
    featured: true,
  },
  {
    id: "p-tomato",
    slug: "vine-tomatoes",
    name: "Vine Tomatoes",
    category: "Vegetables",
    price: 45,
    unit: "per 500g",
    emoji: "🍅",
    gradient: ["#f6d3c4", "#d97b5a"],
    badges: ["Fresh", "Best Seller"],
    rating: 4.7,
    reviews: 398,
    farmId: "sunfields",
    harvest: "Harvested 1 day ago",
    shortDescription: "Ripened on the vine for deep flavour.",
    description:
      "Left to ripen fully on the vine, these tomatoes carry a deep, sweet-tart flavour you simply cannot get from cold-stored fruit. Perfect for salads, sauces and everyday cooking.",
    featured: true,
  },
  {
    id: "p-carrot",
    slug: "heirloom-carrots",
    name: "Heirloom Carrots",
    category: "Vegetables",
    price: 55,
    unit: "per 500g",
    emoji: "🥕",
    gradient: ["#f7ddbf", "#e39b4a"],
    badges: ["Organic"],
    rating: 4.6,
    reviews: 142,
    farmId: "greenvalley",
    harvest: "Harvested 1 day ago",
    shortDescription: "Crisp, naturally sweet, pulled fresh.",
    description:
      "Pulled fresh from mineral-rich soil, our heirloom carrots are crisp and naturally sweet. Great roasted, grated raw, or juiced.",
    featured: true,
  },
  {
    id: "p-strawberry",
    slug: "hill-strawberries",
    name: "Hill Strawberries",
    category: "Fruits",
    price: 180,
    unit: "per 200g",
    emoji: "🍓",
    gradient: ["#f8cdd4", "#d5556a"],
    badges: ["Seasonal", "Limited"],
    rating: 4.9,
    reviews: 176,
    farmId: "riverbend",
    harvest: "Harvested this morning",
    shortDescription: "Fragrant berries from cool hill farms.",
    description:
      "Grown on cool hill slopes and hand-picked at peak ripeness, these strawberries are intensely fragrant and sweet. A short season — enjoy them while they last.",
    featured: true,
  },
  {
    id: "p-kale",
    slug: "curly-kale",
    name: "Curly Kale",
    category: "Leafy Greens",
    price: 70,
    unit: "per bunch",
    emoji: "🥬",
    gradient: ["#cfe6d3", "#4c9d6c"],
    badges: ["Organic", "Fresh"],
    rating: 4.5,
    reviews: 88,
    farmId: "greenvalley",
    harvest: "Harvested this morning",
    shortDescription: "Robust, nutrient-dense leaves.",
    description:
      "Robust and nutrient-dense, our curly kale is grown slowly for a fuller flavour. Massage with a little oil for salads, or crisp it into chips.",
  },
  {
    id: "p-avocado",
    slug: "hass-avocado",
    name: "Hass Avocado",
    category: "Fruits",
    price: 90,
    unit: "each",
    emoji: "🥑",
    gradient: ["#dbe7c4", "#6f8f3f"],
    badges: ["Best Seller"],
    rating: 4.7,
    reviews: 305,
    farmId: "sunfields",
    harvest: "Ripened to order",
    shortDescription: "Buttery, ripened to perfect timing.",
    description:
      "Creamy, buttery Hass avocados, ripened to arrive ready to eat within a day or two. Ideal for toast, salads and smoothies.",
  },
  {
    id: "p-broccoli",
    slug: "green-broccoli",
    name: "Green Broccoli",
    category: "Vegetables",
    price: 65,
    unit: "per 400g",
    emoji: "🥦",
    gradient: ["#d3e7cf", "#3f8a52"],
    badges: ["Fresh"],
    rating: 4.4,
    reviews: 121,
    farmId: "greenvalley",
    harvest: "Harvested 1 day ago",
    shortDescription: "Tight, deep-green florets.",
    description:
      "Cut with tight, deep-green florets and a tender stalk. Steamed, roasted or stir-fried, it holds its bite and colour.",
  },
  {
    id: "p-basil",
    slug: "fresh-basil",
    name: "Fresh Basil",
    category: "Herbs",
    price: 40,
    unit: "per bunch",
    emoji: "🌿",
    gradient: ["#d9ecd2", "#4c9d6c"],
    badges: ["Organic", "Fresh"],
    rating: 4.8,
    reviews: 97,
    farmId: "sunfields",
    harvest: "Harvested this morning",
    shortDescription: "Aromatic leaves, cut to order.",
    description:
      "Intensely aromatic basil, cut to order so the leaves reach you fragrant and unbruised. Perfect for pesto, pasta and salads.",
  },
  {
    id: "p-banana",
    slug: "hill-bananas",
    name: "Hill Bananas",
    category: "Fruits",
    price: 50,
    unit: "per dozen",
    emoji: "🍌",
    gradient: ["#f6ecc4", "#d9b64a"],
    badges: ["Fresh"],
    rating: 4.5,
    reviews: 210,
    farmId: "riverbend",
    harvest: "Harvested 2 days ago",
    shortDescription: "Small, sweet, naturally ripened.",
    description:
      "Small, sweet hill bananas ripened naturally without chemicals. A wholesome everyday snack for the whole family.",
  },
  {
    id: "p-eggs",
    slug: "free-range-eggs",
    name: "Free-Range Eggs",
    category: "Dairy & Eggs",
    price: 110,
    unit: "per 6",
    emoji: "🥚",
    gradient: ["#f4ecdd", "#cdb98f"],
    badges: ["Best Seller"],
    rating: 4.9,
    reviews: 421,
    farmId: "meadowmilk",
    harvest: "Collected daily",
    shortDescription: "From genuinely free-roaming hens.",
    description:
      "Laid by genuinely free-roaming hens on open pasture. Rich, golden yolks and firm whites — a breakfast staple you can trust.",
  },
  {
    id: "p-milk",
    slug: "farm-milk",
    name: "Grass-Fed Milk",
    category: "Dairy & Eggs",
    price: 80,
    unit: "per litre",
    emoji: "🥛",
    gradient: ["#eef1f4", "#c3cdd6"],
    badges: ["Fresh", "Best Seller"],
    rating: 4.8,
    reviews: 512,
    farmId: "meadowmilk",
    harvest: "Bottled every morning",
    shortDescription: "Whole milk from grass-fed cows.",
    description:
      "Whole milk from grass-fed cows, gently pasteurised and bottled every morning. Creamy, honest and free from additives.",
  },
  {
    id: "p-mint",
    slug: "garden-mint",
    name: "Garden Mint",
    category: "Herbs",
    price: 35,
    unit: "per bunch",
    emoji: "🌱",
    gradient: ["#d9ecd2", "#5aa06a"],
    badges: ["Organic"],
    rating: 4.6,
    reviews: 64,
    farmId: "sunfields",
    harvest: "Harvested this morning",
    shortDescription: "Cool, fragrant, freshly cut.",
    description:
      "Cool and fragrant, our garden mint is freshly cut for chutneys, teas and summer drinks.",
  },
];

// Attach real photography (stored under public/images/products).
// Kept as a map so swapping any single photo is a one-line change, and the
// ProduceImage component still falls back to the gradient visual on error.
const productImages: Record<string, string> = {
  "p-spinach": "/images/products/spinach.jpg",
  "p-tomato": "/images/products/tomato.jpg",
  "p-carrot": "/images/products/carrot.jpg",
  "p-strawberry": "/images/products/strawberry.jpg",
  "p-kale": "/images/products/kale.jpg",
  "p-avocado": "/images/products/avocado.jpg",
  "p-broccoli": "/images/products/broccoli.jpg",
  "p-basil": "/images/products/basil.jpg",
  "p-banana": "/images/products/banana.jpg",
  "p-eggs": "/images/products/eggs.jpg",
  "p-milk": "/images/products/milk.jpg",
  "p-mint": "/images/products/mint.jpg",
};
products.forEach((p) => {
  p.image = productImages[p.id];
});

export const categories: Category[] = [
  "Leafy Greens",
  "Vegetables",
  "Fruits",
  "Herbs",
  "Dairy & Eggs",
];

export interface CategoryMeta {
  name: Category;
  image: string;
  gradient: [string, string];
  emoji: string;
}

export const categoryMeta: CategoryMeta[] = [
  { name: "Fruits", image: "/images/categories/fruits.jpg", gradient: ["#f8cdd4", "#d5556a"], emoji: "🍓" },
  { name: "Vegetables", image: "/images/categories/vegetables.jpg", gradient: ["#d3e7cf", "#3f8a52"], emoji: "🥦" },
  { name: "Leafy Greens", image: "/images/products/spinach.jpg", gradient: ["#d6ebdd", "#4c9d6c"], emoji: "🥬" },
  { name: "Herbs", image: "/images/categories/herbs.jpg", gradient: ["#d9ecd2", "#4c9d6c"], emoji: "🌿" },
  { name: "Dairy & Eggs", image: "/images/categories/dairy.jpg", gradient: ["#eef1f4", "#c3cdd6"], emoji: "🥚" },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeatured() {
  return products.filter((p) => p.featured);
}

export function getRelated(product: Product, count = 3) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, count);
}
