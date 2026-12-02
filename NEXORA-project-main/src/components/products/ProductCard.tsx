import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { Product } from "@/types/product";
import { formatCategory } from "@/lib/departments";
import AddToCartButton from "./AddToCartButton";
import WishlistButton from "./WishlistButton";
export default function ProductCard({ product }: { product: Product }) {
 const price = product.price * (1 - product.discountPercentage / 100);
 return <article className="product-card group min-w-0">
  <div className="product-image-wrap">
   <Link href={`/products/${product.id}`} className="relative block aspect-[4/4.6] overflow-hidden rounded-none bg-[#f1f0eb]">
    <Image src={product.thumbnail} alt={product.title} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-contain p-5 transition duration-500 group-hover:scale-105" />
   </Link>
   {product.discountPercentage > 0 && <span className="product-badge">-{Math.round(product.discountPercentage)}%</span>}
   <div className="absolute right-3 top-3"><WishlistButton id={product.id}/></div>
  </div>
  <div className="pt-4">
   <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#8b7552]">{formatCategory(product.category)}</p>
   <Link href={`/products/${product.id}`} className="mt-1 block truncate text-[14px] font-semibold text-stone-800 hover:text-[#8b7552]">{product.title}</Link>
   <div className="mt-2 flex items-center gap-1 text-xs text-amber-500"><Star size={13} fill="currentColor"/><span className="font-semibold text-stone-600">{product.rating.toFixed(1)}</span></div>
   <div className="mt-3 flex items-center justify-between gap-2"><div><span className="font-bold text-stone-900">${price.toFixed(2)}</span><span className="ml-2 text-xs text-stone-400 line-through">${product.price.toFixed(2)}</span></div><AddToCartButton product={product} compact/></div>
  </div>
 </article>;
}
