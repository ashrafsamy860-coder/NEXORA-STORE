"use client";
import { useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { makeStore, type AppStore } from "@/store/store";
import { hydrateCart } from "@/features/cart/cartSlice";
import { hydrateWishlist } from "@/features/wishlist/wishlistSlice";

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) storeRef.current = makeStore();
  useEffect(() => {
    try {
      const cart = localStorage.getItem("nexora-cart");
      const wishlist = localStorage.getItem("nexora-wishlist");
      if (cart) storeRef.current?.dispatch(hydrateCart(JSON.parse(cart)));
      if (wishlist) storeRef.current?.dispatch(hydrateWishlist(JSON.parse(wishlist)));
    } catch { localStorage.removeItem("nexora-cart"); localStorage.removeItem("nexora-wishlist"); }
    const unsubscribe = storeRef.current!.subscribe(() => {
      const state = storeRef.current!.getState();
      localStorage.setItem("nexora-cart", JSON.stringify(state.cart.items));
      localStorage.setItem("nexora-wishlist", JSON.stringify(state.wishlist.ids));
    });
    return unsubscribe;
  }, []);
  return <Provider store={storeRef.current}>{children}</Provider>;
}
