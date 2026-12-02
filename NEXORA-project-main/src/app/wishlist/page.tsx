"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductGrid from "@/components/products/ProductGrid";
import { useAppSelector } from "@/store/hooks";
import type { Product, ProductsResponse } from "@/types/product";

export default function WishlistPage() {
  const ids = useAppSelector((state) => state.wishlist.ids);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadWishlist() {
      if (ids.length === 0) {
        setProducts([]);
        setFailed(false);
        setLoading(false);
        return;
      }

      setLoading(true);
      setFailed(false);
      try {
        // Match the full catalog limit used by the shop and department pages.
        const response = await fetch("https://dummyjson.com/products?limit=194", {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Wishlist products could not be loaded.");
        const data = (await response.json()) as ProductsResponse;
        if (active) setProducts(data.products.filter((product) => ids.includes(product.id)));
      } catch {
        if (active && !controller.signal.aborted) {
          setFailed(true);
          setProducts([]);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadWishlist();
    return () => {
      active = false;
      controller.abort();
    };
  }, [ids, retry]);

  return (
    <>
      <Navbar />
      <main className="site-container min-h-[500px] py-12">
        <p className="section-kicker">SAVED FOR LATER</p>
        <h1 className="section-title mt-3">Your wishlist</h1>
        <p className="mb-9 mt-2 text-sm text-stone-500">A collection of things you have your eye on.</p>
        {loading ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4" aria-label="Loading wishlist" aria-busy="true">
            {Array.from({ length: 4 }, (_, index) => <div key={index} className="aspect-[4/5] animate-pulse bg-stone-100" />)}
          </div>
        ) : failed ? (
          <div className="empty-state">
            <h2 className="text-lg font-bold">We couldn&apos;t load your saved products.</h2>
            <p className="mt-2 text-sm text-stone-500">Check your internet connection and try again.</p>
            <button className="mt-5 text-xs font-bold text-[#8b7552]" onClick={() => setRetry((value) => value + 1)}>
              Refresh the page to retry
            </button>
          </div>
        ) : products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="empty-state">
            <h2 className="text-lg font-bold">Nothing saved just yet.</h2>
            <p className="mt-2 text-sm text-stone-500">Tap the heart on a product to keep it close.</p>
            <Link href="/products" className="primary-button mx-auto mt-6">Explore products</Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
