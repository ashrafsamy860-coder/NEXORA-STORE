import { prisma } from "@/lib/prisma";
import { departments } from "@/lib/departments";
import type { Product, ProductsResponse } from "@/types/product";

function toProduct(record: {
  id: number; title: string; description: string; category: string;
  price: { toNumber(): number }; discountPercentage: { toNumber(): number };
  rating: { toNumber(): number }; stock: number; brand: string | null;
  thumbnail: string; images: unknown;
}): Product {
  const images = Array.isArray(record.images)
    ? record.images.filter((image): image is string => typeof image === "string")
    : [];
  return {
    id: record.id, title: record.title, description: record.description,
    category: record.category, price: record.price.toNumber(),
    discountPercentage: record.discountPercentage.toNumber(),
    rating: record.rating.toNumber(), stock: record.stock,
    ...(record.brand ? { brand: record.brand } : {}),
    thumbnail: record.thumbnail, images: images.length ? images : [record.thumbnail],
  };
}

export async function getProducts(limit = 194): Promise<ProductsResponse> {
  const safeLimit = Math.min(Math.max(Math.trunc(limit), 1), 500);
  const [records, total] = await Promise.all([
    prisma.product.findMany({ where: { isActive: true }, orderBy: { id: "asc" }, take: safeLimit }),
    prisma.product.count({ where: { isActive: true } }),
  ]);
  return { products: records.map(toProduct), total, skip: 0, limit: safeLimit };
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const perDepartment = Math.ceil(limit / departments.length);
  const groups = await Promise.all(departments.map((department) =>
    prisma.product.findMany({
      where: { isActive: true, category: { in: department.categories } },
      orderBy: [{ rating: "desc" }, { id: "asc" }],
      take: perDepartment,
      select: {
        id: true, title: true, description: true, category: true, price: true,
        discountPercentage: true, rating: true, stock: true, brand: true,
        thumbnail: true, images: true,
      },
    }),
  ));
  return Array.from({ length: perDepartment }, (_, index) =>
    groups.map((group) => group[index]).filter((product) => product !== undefined),
  ).flat().slice(0, limit).map(toProduct);
}

export async function getProduct(id: string): Promise<Product | null> {
  const productId = Number(id);
  if (!Number.isSafeInteger(productId) || productId <= 0) return null;
  const record = await prisma.product.findFirst({ where: { id: productId, isActive: true } });
  return record ? toProduct(record) : null;
}

export async function getCategories(): Promise<string[]> {
  const rows = await prisma.product.findMany({
    where: { isActive: true }, distinct: ["category"], orderBy: { category: "asc" },
    select: { category: true },
  });
  return rows.map((row) => row.category);
}

export async function getDepartmentProducts(slug: string): Promise<Product[]> {
  const department = departments.find((item) => item.slug === slug);
  if (!department) return [];
  const records = await prisma.product.findMany({
    where: { isActive: true, category: { in: department.categories } },
    orderBy: { id: "asc" },
  });
  return records.map(toProduct);
}
