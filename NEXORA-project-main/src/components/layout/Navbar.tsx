"use client";
import Link from "next/link";
import { Heart, Search, ShoppingBag, Menu, X, Store } from "lucide-react";
import { useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { departments } from "@/lib/departments";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const cartCount = useAppSelector((state) => state.cart.items.reduce((count, item) => count + item.quantity, 0));
  const wishCount = useAppSelector((state) => state.wishlist.ids.length);
  return (
    <header className="site-header sticky top-0 z-40">
      <div className="site-container flex h-[72px] items-center justify-between">
        <Link href="/" className="brand-mark" aria-label="NEXORA home"><span className="brand-symbol"><Store size={17} strokeWidth={1.8} /></span><span>NEXORA<span className="brand-period">.</span></span></Link>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
          <Link className="nav-link" href="/">Home</Link>
          <Link className="nav-link" href="/products">Shop all</Link>
          <Link className="nav-link" href="/orders">Orders</Link>
          {departments.map((department) => <Link className="nav-link" key={department.slug} href={`/departments/${department.slug}`}>{department.shortName}</Link>)}
        </nav>
        <div className="flex items-center gap-1.5">
          <Link aria-label="Browse products" href="/products" className="icon-button"><Search size={18} strokeWidth={1.7} /></Link>
          <Link aria-label="Wishlist" href="/wishlist" className="icon-button relative"><Heart size={18} strokeWidth={1.7} />{wishCount > 0 && <span className="count-dot">{wishCount}</span>}</Link>
          <Link aria-label="Shopping cart" href="/cart" className="icon-button relative"><ShoppingBag size={18} strokeWidth={1.7} />{cartCount > 0 && <span className="count-dot">{cartCount}</span>}</Link>
          <button aria-label="Toggle menu" onClick={() => setOpen(!open)} className="icon-button xl:hidden">{open ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </div>
      {open && <nav className="mobile-menu xl:hidden" aria-label="Mobile navigation"><Link onClick={() => setOpen(false)} href="/" className="mobile-link">Home</Link><Link onClick={() => setOpen(false)} href="/products" className="mobile-link">Shop all products</Link>{departments.map((department) => <Link onClick={() => setOpen(false)} key={department.slug} href={`/departments/${department.slug}`} className="mobile-link">{department.name}</Link>)}<Link onClick={() => setOpen(false)} href="/wishlist" className="mobile-link">Wishlist</Link><Link onClick={() => setOpen(false)} href="/orders" className="mobile-link">Demo orders</Link><Link onClick={() => setOpen(false)} href="/cart" className="mobile-link">Shopping bag</Link></nav>}
    </header>
  );
}
