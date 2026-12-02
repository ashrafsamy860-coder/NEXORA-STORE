"use client";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types/product";
import ProductGrid from "./ProductGrid";
import { formatCategory } from "@/lib/departments";
const PAGE_SIZE = 12;
export default function ProductBrowser({ products, categories, initialCategory = "", initialQuery = "" }: { products: Product[]; categories: string[]; initialCategory?: string; initialQuery?: string }) {
 const [query, setQuery] = useState(initialQuery); const [category, setCategory] = useState(initialCategory); const [sort, setSort] = useState("featured"); const [page, setPage] = useState(1);
 const visible = useMemo(() => {
  let result = products.filter(p => p.title.toLowerCase().includes(query.trim().toLowerCase()) || p.description.toLowerCase().includes(query.trim().toLowerCase()));
  if (category) result = result.filter(p => p.category === category);
  return [...result].sort((a,b) => sort === "price-low" ? a.price-b.price : sort === "price-high" ? b.price-a.price : sort === "rating" ? b.rating-a.rating : 0);
 }, [products, query, category, sort]);
 const pages=Math.max(1,Math.ceil(visible.length/PAGE_SIZE)); const current=Math.min(page,pages); const shown=visible.slice((current-1)*PAGE_SIZE,current*PAGE_SIZE);
 const updateQuery=(v:string)=>{setQuery(v);setPage(1)}; const updateCategory=(v:string)=>{setCategory(v);setPage(1)};
 return <div>
  <div className="mb-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
   <label className="search-field"><Search size={18}/><input value={query} onChange={e => updateQuery(e.target.value)} placeholder="Search products..." aria-label="Search products"/></label>
   <div className="flex flex-col gap-3 sm:flex-row">
    <label className="filter-field"><SlidersHorizontal size={16}/><select value={category} onChange={e => updateCategory(e.target.value)}><option value="">All categories</option>{categories.map(c => <option key={c} value={c}>{formatCategory(c)}</option>)}</select></label>
    <label className="filter-field"><select value={sort} onChange={e => {setSort(e.target.value);setPage(1)}}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label>
   </div>
  </div>
  <div className="mb-5 flex items-center justify-between text-xs text-stone-500"><span>{visible.length} products {visible.length>0&&` · Showing ${(current-1)*PAGE_SIZE+1}–${Math.min(current*PAGE_SIZE,visible.length)}`}</span>{(category||query)&&<button onClick={() => {updateQuery("");updateCategory("")}} className="font-semibold text-[#8b7552]">Clear filters ×</button>}</div>
  {shown.length > 0 ? <ProductGrid products={shown}/> : <div className="empty-state"><div><p className="text-sm font-bold text-stone-800">No products found</p><p className="mt-2 text-xs text-stone-500">Try another search or clear your filters.</p><button onClick={() => {updateQuery("");updateCategory("")}} className="mt-5 text-xs font-bold text-[#8b7552]">Clear filters</button></div></div>}
  {visible.length>PAGE_SIZE&&<nav aria-label="Product pagination" className="mt-10 flex items-center justify-center gap-3"><button disabled={current===1} onClick={()=>setPage(p=>Math.max(1,p-1))} className="icon-button disabled:opacity-30" aria-label="Previous page"><ChevronLeft size={18}/></button><span className="text-xs text-stone-500">Page {current} of {pages}</span><button disabled={current===pages} onClick={()=>setPage(p=>Math.min(pages,p+1))} className="icon-button disabled:opacity-30" aria-label="Next page"><ChevronRight size={18}/></button></nav>}
 </div>;
}
