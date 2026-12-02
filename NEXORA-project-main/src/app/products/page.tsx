import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductBrowser from "@/components/products/ProductBrowser";
import { getProducts } from "@/lib/api";
import { departments } from "@/lib/departments";

export const metadata: Metadata = { title: "Shop all departments" };
export const revalidate = 300;

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  const [{ products }, params] = await Promise.all([getProducts(500), searchParams]);
  const allowedCategories = departments.flatMap((department) => department.categories);
  const shopProducts = products.filter((product) => allowedCategories.includes(product.category));
  const initialCategory = params.category && allowedCategories.includes(params.category) ? params.category : "";
  return <><Navbar /><main className="site-container min-h-[600px] py-12 sm:py-16"><div className="collection-intro"><p className="eyebrow-line"><span /> THE COMPLETE NEXORA COLLECTION</p><h1>Shop all products</h1><p>Browse every department in one place, or narrow your search to find exactly what you need.</p></div><ProductBrowser products={shopProducts} categories={allowedCategories} initialCategory={initialCategory} initialQuery={params.q ?? ""} /></main><Footer /></>;
}
