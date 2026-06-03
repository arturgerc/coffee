export type ProductCategory = "Coffee" | "Apparel" | "Accessories";
export type CategoryFilter = ProductCategory | "All";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: string;
  description: string;
  image: string;
  accent: string;
  featured?: boolean;
};

export const categories: CategoryFilter[] = [
  "All",
  "Coffee",
  "Apparel",
  "Accessories",
];

export const products: Product[] = [
  {
    id: "midnight-espresso",
    name: "Midnight Espresso",
    category: "Coffee",
    price: "$22",
    description:
      "Deep cocoa, black cherry, and a polished crema profile for late builders.",
    image: "/images/midnight-espresso.svg",
    accent: "#d8b56a",
    featured: true,
  },
  {
    id: "morning-filter-blend",
    name: "Morning Filter Blend",
    category: "Coffee",
    price: "$20",
    description:
      "Clean citrus, soft almond, and a bright finish made for slow starts.",
    image: "/images/morning-filter.svg",
    accent: "#8ea58c",
    featured: true,
  },
  {
    id: "cream-hoodie",
    name: "Cream Hoodie",
    category: "Apparel",
    price: "$88",
    description:
      "Heavyweight fleece with a quiet chest mark and an easy studio fit.",
    image: "/images/cream-hoodie.svg",
    accent: "#ead7b8",
    featured: true,
  },
  {
    id: "ceramic-travel-cup",
    name: "Ceramic Travel Cup",
    category: "Accessories",
    price: "$34",
    description:
      "Double-wall ceramic feel with a leak-resistant lid for daily movement.",
    image: "/images/ceramic-travel-cup.svg",
    accent: "#b76e4f",
    featured: true,
  },
  {
    id: "studio-cold-brew",
    name: "Studio Cold Brew",
    category: "Coffee",
    price: "$24",
    description:
      "A low-acid concentrate with notes of date, cacao, and toasted grain.",
    image: "/images/studio-cold-brew.svg",
    accent: "#5f7a66",
  },
  {
    id: "society-overshirt",
    name: "Society Overshirt",
    category: "Apparel",
    price: "$96",
    description:
      "A structured cotton twill layer with matte hardware and clean pockets.",
    image: "/images/society-overshirt.svg",
    accent: "#7f654e",
  },
  {
    id: "canvas-day-tote",
    name: "Canvas Day Tote",
    category: "Accessories",
    price: "$42",
    description:
      "A structured carryall sized for beans, a laptop, and one extra layer.",
    image: "/images/canvas-day-tote.svg",
    accent: "#d8c6a5",
  },
  {
    id: "brass-scoop-set",
    name: "Brass Scoop Set",
    category: "Accessories",
    price: "$28",
    description:
      "Two brushed measuring scoops with balanced weight and soft gold finish.",
    image: "/images/brass-scoop.svg",
    accent: "#d8b56a",
  },
];

export const featuredProducts = products.filter((product) => product.featured);
