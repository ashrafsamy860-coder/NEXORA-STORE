import Link from "next/link";
import { Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { departments } from "@/lib/departments";

export default function Footer() {
  return <footer className="site-footer mt-24 text-white">
    <div className="site-container grid gap-12 py-14 md:grid-cols-[1.35fr_1fr_1fr_1fr]">
      <div><Link href="/" className="brand-mark brand-mark-footer">NEXORA<span className="brand-period">.</span></Link><p className="mt-4 max-w-xs text-sm leading-7 text-white/55">One destination. Five considered departments. Discover products for the way you dress, work, move and live.</p><div className="mt-6 flex gap-3"><a aria-label="Instagram" href="https://instagram.com" className="social-link"><Instagram size={17}/></a><a aria-label="Facebook" href="https://facebook.com" className="social-link"><Facebook size={17}/></a></div></div>
      <div><h3 className="footer-title">Departments</h3><div className="footer-links">{departments.map((department) => <Link key={department.slug} href={`/departments/${department.slug}`}>{department.name}</Link>)}</div></div>
      <div><h3 className="footer-title">Customer care</h3><div className="footer-links"><Link href="/products">All products</Link><Link href="/cart">Shopping bag</Link><Link href="/wishlist">Wishlist</Link><Link href="/checkout">Checkout</Link><Link href="/contact">Contact</Link><Link href="/shipping-returns">Shipping & returns</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/about">About NEXORA</Link></div></div>
      <div><h3 className="footer-title">The NEXORA edit</h3><p className="mt-4 text-sm leading-6 text-white/55">A clearer way to shop the things you use, wear and love.</p><Link href="/products" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#d4c6a8]">Explore all products <ArrowUpRight size={16}/></Link></div>
    </div>
    <div className="border-t border-white/10"><div className="site-container flex flex-col justify-between gap-3 py-5 text-xs text-white/40 sm:flex-row"><span>© {new Date().getFullYear()} NEXORA STORE. All rights reserved.</span><span>One store. Five ways to discover.</span></div></div>
  </footer>;
}
