export type Department = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  intro: string;
  categories: string[];
  image: string;
  accent: string;
  countLabel: string;
};

export const departments: Department[] = [
  {
    slug: "fashion",
    name: "Fashion & Accessories",
    shortName: "Fashion",
    eyebrow: "STYLE, YOUR WAY",
    description: "Clothing, shoes and finishing touches chosen to make getting dressed feel effortless.",
    intro: "Build a wardrobe around pieces you will actually reach for.",
    categories: ["mens-shirts", "mens-shoes", "mens-watches", "tops", "womens-bags", "womens-dresses", "womens-jewellery", "womens-shoes", "womens-watches", "sunglasses"],
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=85",
    accent: "#e9e1d8",
    countLabel: "Clothing, shoes & accessories",
  },
  {
    slug: "tech",
    name: "Tech & Electronics",
    shortName: "Technology",
    eyebrow: "MADE TO CONNECT",
    description: "Everyday technology, useful accessories and devices that make work and play simpler.",
    intro: "Explore practical tech for the way you live, create and connect.",
    categories: ["laptops", "smartphones", "tablets", "mobile-accessories"],
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=85",
    accent: "#dce5e6",
    countLabel: "Devices & accessories",
  },
  {
    slug: "home-living",
    name: "Home & Living",
    shortName: "Home & Living",
    eyebrow: "ROOM TO FEEL AT HOME",
    description: "Furniture, thoughtful decor and useful kitchen pieces for a home that feels like yours.",
    intro: "Small details, considered spaces and everyday comfort.",
    categories: ["furniture", "home-decoration", "kitchen-accessories"],
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=85",
    accent: "#e7e3d8",
    countLabel: "Furniture, decor & kitchen",
  },
  {
    slug: "beauty",
    name: "Beauty & Personal Care",
    shortName: "Beauty",
    eyebrow: "A MOMENT FOR YOU",
    description: "Beauty, fragrance and personal-care essentials for the routines that make you feel good.",
    intro: "Discover everyday care and little moments of self-expression.",
    categories: ["beauty", "fragrances", "skin-care"],
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&q=85",
    accent: "#eee0df",
    countLabel: "Beauty, fragrance & care",
  },
  {
    slug: "sports-lifestyle",
    name: "Sports & Lifestyle",
    shortName: "Sports",
    eyebrow: "MOVE WITH PURPOSE",
    description: "Useful sports and active-lifestyle accessories to support movement, training and time outdoors.",
    intro: "Gear up for the activities that keep you moving.",
    categories: ["sports-accessories"],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=85",
    accent: "#dfe6dc",
    countLabel: "Sports & active essentials",
  },
];

export function getDepartment(slug: string) {
  return departments.find((department) => department.slug === slug);
}

export function getDepartmentForCategory(category: string) {
  return departments.find((department) => department.categories.includes(category));
}

export function formatCategory(category: string) {
  return category.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}
