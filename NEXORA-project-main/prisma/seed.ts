
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const API = "https://dummyjson.com/products?limit=0";

type ApiProduct = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
};

type SupplementalProduct = Pick<
  ApiProduct,
  "category" | "title" | "description" | "price"
>;

const supplementalProducts: SupplementalProduct[] = [
  { category: "beauty", title: "Daily Glow Face Serum", description: "A lightweight daily serum for a fresh, dewy-looking finish.", price: 18.99 },
  { category: "beauty", title: "Soft Matte Lip Colour", description: "Comfortable colour with a smooth, soft-matte finish.", price: 12.5 },
  { category: "beauty", title: "Luminous Cheek Palette", description: "A blendable palette for a natural-looking touch of colour.", price: 21 },
  { category: "beauty", title: "Everyday Eye Define Set", description: "Easy-to-use essentials for a simple day-to-evening look.", price: 16.75 },
  { category: "beauty", title: "Velvet Finish Compact", description: "A travel-friendly compact for quick touch-ups throughout the day.", price: 14.25 },
  { category: "beauty", title: "Nourishing Lip Care Duo", description: "A simple lip-care pair made for daily comfort and moisture.", price: 9.99 },
  { category: "fragrances", title: "Amber Woods Eau de Parfum", description: "A warm, gently spiced fragrance for everyday wear.", price: 42 },
  { category: "fragrances", title: "Citrus Bloom Eau de Toilette", description: "Bright citrus notes meet a light, floral finish.", price: 36.5 },
  { category: "fragrances", title: "Soft Musk Body Mist", description: "A light, fresh mist with a soft musk base.", price: 19.5 },
  { category: "fragrances", title: "Coastal Air Eau de Parfum", description: "A clean, airy scent inspired by fresh coastal mornings.", price: 39 },
  { category: "fragrances", title: "Rose Petal Fragrance", description: "A modern floral fragrance with a delicate rose note.", price: 34.75 },
  { category: "fragrances", title: "Evening Cedar Cologne", description: "A grounded cedarwood scent with a crisp, polished finish.", price: 44 },
  { category: "skin-care", title: "Gentle Daily Face Cleanser", description: "A mild daily cleanser that leaves skin feeling comfortable.", price: 13.5 },
  { category: "skin-care", title: "Hydrating Barrier Cream", description: "A rich but lightweight moisturiser for everyday use.", price: 22 },
  { category: "skin-care", title: "Daily Mineral Sunscreen SPF 30", description: "A lightweight mineral sunscreen for daily outdoor routines.", price: 17.99 },
  { category: "skin-care", title: "Overnight Renewal Moisturiser", description: "A nourishing night cream for a soft, rested-looking finish.", price: 24.5 },
  { category: "skin-care", title: "Cooling Eye Gel", description: "A refreshing eye gel with a smooth, quick-absorbing texture.", price: 15 },
  { category: "sports-accessories", title: "Performance Training Gloves", description: "Lightweight training gloves with a secure, comfortable grip.", price: 18.99 },
  { category: "sports-accessories", title: "Everyday Running Belt", description: "A low-profile belt for carrying small essentials on a run.", price: 16.5 },
  { category: "sports-accessories", title: "Insulated Sports Bottle", description: "A reusable bottle designed to keep drinks close during training.", price: 24 },
  { category: "sports-accessories", title: "Quick-Dry Training Towel", description: "A compact, quick-drying towel for gym and travel bags.", price: 12 },
  { category: "sports-accessories", title: "Adjustable Yoga Strap", description: "A durable stretch strap to support everyday mobility routines.", price: 14.5 },
  { category: "sports-accessories", title: "Compact Resistance Bands Set", description: "A versatile set of resistance bands for at-home workouts.", price: 21.99 },
  { category: "sports-accessories", title: "Lightweight Sports Cap", description: "A breathable cap for training sessions and time outdoors.", price: 19 },
  { category: "sports-accessories", title: "Reflective Running Armband", description: "A comfortable reflective armband for carrying a phone on the move.", price: 13.75 },
  { category: "sports-accessories", title: "Cushioned Training Socks", description: "Soft, supportive socks made for everyday training comfort.", price: 11 },
  { category: "sports-accessories", title: "Foam Recovery Roller", description: "A textured roller for post-workout stretching and recovery routines.", price: 28 },
  { category: "sports-accessories", title: "Grip Strength Trainer", description: "A compact hand-strength trainer with adjustable resistance.", price: 15.5 },
  { category: "sports-accessories", title: "Foldable Sports Duffel", description: "A lightweight duffel that packs away neatly between workouts.", price: 32 },
  { category: "sports-accessories", title: "Reflective Running Waist Pack", description: "A secure, low-bounce pack for keys and essentials on the go.", price: 22.5 },
];

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is missing. Add the PostgreSQL connection string to the Vercel project Environment Variables."
    );
  }

  console.log("Importing the demo catalogue from DummyJSON…");

  const response = await fetch(API, {
    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) {
    throw new Error(
      `Catalogue request failed: ${response.status} ${response.statusText}`
    );
  }

  const payload: { products?: ApiProduct[] } = await response.json();

  if (!Array.isArray(payload.products) || payload.products.length === 0) {
    throw new Error(
      "DummyJSON returned an empty or invalid product catalogue; refusing to deploy an empty storefront."
    );
  }

  // Validate products before using them.
  const products = payload.products;

  // Create supplemental products using existing category images.
  const supplemental = supplementalProducts.map(
    (product, index): ApiProduct => {
      const categoryProducts = products.filter(
        (item) => item.category === product.category
      );

      if (categoryProducts.length === 0) {
        throw new Error(
          `No image template available for category "${product.category}".`
        );
      }

      const template = categoryProducts[index % categoryProducts.length];

      return {
        ...template,
        ...product,
        id: 1001 + index,
        discountPercentage: 0,
        rating: 4.5,
        stock: 30,
        brand: "NEXORA",
      };
    }
  );

  // Combine original and supplemental products.
  const catalogue = [...products, ...supplemental];

  console.log(`Preparing ${catalogue.length} products for database...`);

  // Insert or update products in batches.
  for (let offset = 0; offset < catalogue.length; offset += 25) {
    const batch = catalogue.slice(offset, offset + 25);

    await Promise.all(
      batch.map((item) =>
        prisma.product.upsert({
          where: {
            id: item.id,
          },
          update: {
            title: item.title,
            description: item.description,
            category: item.category,
            price: item.price,
            discountPercentage: item.discountPercentage,
            rating: item.rating,
            stock: item.stock,
            brand: item.brand,
            thumbnail: item.thumbnail,
            images: item.images,
            isActive: true,
          },
          create: {
            id: item.id,
            title: item.title,
            description: item.description,
            category: item.category,
            price: item.price,
            discountPercentage: item.discountPercentage,
            rating: item.rating,
            stock: item.stock,
            brand: item.brand,
            thumbnail: item.thumbnail,
            images: item.images,
          },
        })
      )
    );

    console.log(
      `Imported batch ${Math.floor(offset / 25) + 1}: ${batch.length} products`
    );
  }

  const activeCount = await prisma.product.count({
    where: {
      isActive: true,
    },
  });

  if (activeCount === 0) {
    throw new Error(
      "Seed completed but the database still contains no active products."
    );
  }

  console.log(
    `Imported ${products.length} catalogue products and ${supplemental.length} demo additions. Active products in database: ${activeCount}.`
  );
}

main()
  .catch((error) => {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
