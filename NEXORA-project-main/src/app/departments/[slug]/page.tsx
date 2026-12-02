import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductBrowser from "@/components/products/ProductBrowser";
import { departments, getDepartment, formatCategory } from "@/lib/departments";
import { getDepartmentProducts } from "@/lib/api";

export function generateStaticParams() { return departments.map((department) => ({ slug: department.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const department = getDepartment(slug);
  return { title: department?.name ?? "Department not found", description: department?.description };
}
export const revalidate = 300;

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const department = getDepartment(slug);
  if (!department) notFound();
  const products = await getDepartmentProducts(slug);
  return <><Navbar /><main>
    <section className="department-hero site-container">
      <div className="department-hero-copy"><Link href="/" className="back-link"><ArrowLeft size={14} /> All departments</Link><p className="eyebrow-line"><span /> {department.eyebrow}</p><h1>{department.name}</h1><p>{department.description}</p><div className="department-category-list">{department.categories.map((category) => <span key={category}>{formatCategory(category)}</span>)}</div><a href="#department-products" className="primary-button mt-8">Explore the collection <ArrowRight size={16} /></a></div>
      <div className="department-hero-image"><Image src={department.image} alt={department.name} fill priority sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" /><span>{department.shortName.toUpperCase()} / NEXORA</span></div>
    </section>
    <section id="department-products" className="site-container department-products-section"><div className="section-heading"><div><p className="eyebrow-line"><span /> {department.shortName.toUpperCase()} COLLECTION</p><h2>{department.intro}</h2><p>{products.length} products across {department.categories.length} specialist categories.</p></div></div><ProductBrowser products={products} categories={department.categories} /></section>
  </main><Footer /></>;
}
