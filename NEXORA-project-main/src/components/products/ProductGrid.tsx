import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";
export default function ProductGrid({ products }: { products: Product[] }) {
 if (!products.length) return <div className="empty-state"><p className="text-lg font-semibold">No products found</p><p className="mt-2 text-sm text-stone-500">Try changing your search or filters.</p></div>;
 return <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4"><>{products.map(product => <ProductCard key={product.id} product={product}/>)}</></div>;
}
