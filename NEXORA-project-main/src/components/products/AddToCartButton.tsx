"use client";
import { ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types/product";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/features/cart/cartSlice";
export default function AddToCartButton({ product, compact = false }: { product: Product; compact?: boolean }) {
 const dispatch = useAppDispatch(); const [added, setAdded] = useState(false);
 return <button disabled={product.stock < 1} onClick={() => { dispatch(addToCart(product)); setAdded(true); window.setTimeout(() => setAdded(false), 1300); }} className={compact ? "add-icon" : "primary-button w-full"}>
  {added ? <Check size={17}/> : <ShoppingBag size={17}/>}<span>{product.stock < 1 ? "Out of stock" : added ? "Added to bag" : compact ? "Add" : "Add to bag"}</span>
 </button>;
}
