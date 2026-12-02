"use client";
import { Heart } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleWishlist } from "@/features/wishlist/wishlistSlice";
export default function WishlistButton({ id }: { id: number }) {
 const dispatch = useAppDispatch(); const active = useAppSelector(s => s.wishlist.ids.includes(id));
 return <button aria-label={active ? "Remove from wishlist" : "Add to wishlist"} onClick={() => dispatch(toggleWishlist(id))} className={`wishlist-button ${active ? "is-active" : ""}`}><Heart size={17} fill={active ? "currentColor" : "none"}/></button>;
}
