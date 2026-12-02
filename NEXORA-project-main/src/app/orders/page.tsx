"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { PackageCheck, ShoppingBag } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

type SavedOrder = {
  id: string; createdAt: string;
  customer: { name: string; email: string; phone: string; address: string };
  items: { id: number; title: string; price: number; quantity: number; thumbnail: string }[];
  subtotal: number; shipping: number; total: number; status: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<SavedOrder[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem("nexora-orders") || "[]");
      if (Array.isArray(parsed)) setOrders(parsed as SavedOrder[]);
    } catch {
      setOrders([]);
    } finally {
      setReady(true);
    }
  }, []);

  return <><Navbar /><main className="site-container min-h-[560px] py-12"><p className="section-kicker">YOUR ACTIVITY</p><h1 className="section-title mt-3">Order history</h1><p className="mt-2 text-sm text-stone-500">Secure account-based order history is being added. This page currently shows legacy demo orders saved in this browser only.</p>{!ready ? <div className="py-20 text-center text-sm text-stone-500">Loading orders…</div> : orders.length === 0 ? <div className="empty-state mt-8"><PackageCheck className="mx-auto text-[#8b7552]" size={36} /><h2 className="mt-4 text-xl font-bold">No orders yet</h2><p className="mt-2 text-sm text-stone-500">Your completed demo orders will appear here.</p><Link href="/products" className="primary-button mx-auto mt-6"><ShoppingBag size={16} /> Explore products</Link></div> : <div className="mt-8 space-y-5">{orders.map((order) => <article key={order.id} className="rounded-2xl border border-stone-100 p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4"><div><p className="text-xs text-stone-400">Order reference</p><h2 className="mt-1 font-bold">{order.id}</h2><p className="mt-1 text-xs text-stone-500">{new Date(order.createdAt).toLocaleString()}</p></div><span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700">Demo · Not paid</span></div><div className="mt-4 space-y-3">{order.items.map((item) => <div key={item.id} className="flex items-center gap-3"><div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-stone-50"><Image src={item.thumbnail} alt={item.title} fill sizes="56px" className="object-contain p-1" /></div><div className="min-w-0 flex-1"><p className="line-clamp-1 text-sm font-semibold">{item.title}</p><p className="text-xs text-stone-500">Qty {item.quantity}</p></div><p className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</p></div>)}</div><div className="mt-5 flex justify-between border-t border-stone-100 pt-4 text-sm"><span className="text-stone-500">Total (including shipping)</span><strong>${Number(order.total).toFixed(2)}</strong></div><details className="mt-4 text-xs text-stone-500"><summary className="cursor-pointer font-semibold text-stone-700">Delivery details</summary><p className="mt-3">{order.customer.name}</p><p>{order.customer.email} · {order.customer.phone}</p><p className="mt-1">{order.customer.address}</p></details></article>)}</div>}</main><Footer /></>;
}
