import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DepartmentCard from "@/components/departments/DepartmentCard";
import ProductGrid from "@/components/products/ProductGrid";
import { departments } from "@/lib/departments";
import { getFeaturedProducts } from "@/lib/api";

export const revalidate = 300;

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts(8);

  return <><Navbar /><main>
    <section className="site-container home-hero">
      <div className="home-hero-copy">
        <p className="eyebrow-line"><span /> THE NEXORA DEPARTMENTS</p>
        <h1>Good things,<br /><em>well found.</em></h1>
        <p className="home-hero-description">A more considered way to shop. Explore five dedicated departments, each curated around the things you wear, use and love.</p>
        <div className="mt-8 flex flex-wrap items-center gap-5"><Link href="#departments" className="primary-button">Explore departments <ArrowRight size={16} /></Link><Link href="/products" className="text-link">Shop everything <ArrowUpRight size={16} /></Link></div>
        <div className="hero-footnote"><span>01 — 05</span><span>Fashion · Technology · Home · Beauty · Sport</span></div>
      </div>
      <div className="home-hero-visual">
        <div className="hero-mosaic">
          <Link href="/departments/fashion" className="mosaic-tile mosaic-fashion"><Image src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85" alt="Fashion department" fill priority sizes="(max-width: 900px) 50vw, 25vw" className="object-cover" /><span>01 / FASHION</span></Link>
          <Link href="/departments/tech" className="mosaic-tile mosaic-tech"><Image src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&q=85" alt="Technology department" fill sizes="(max-width: 900px) 50vw, 25vw" className="object-cover" /><span>02 / TECHNOLOGY</span></Link>
          <Link href="/departments/home-living" className="mosaic-tile mosaic-home"><Image src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85" alt="Home and living department" fill sizes="(max-width: 900px) 50vw, 25vw" className="object-cover" /><span>03 / HOME</span></Link>
          <Link href="/departments/beauty" className="mosaic-tile mosaic-beauty"><Image src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=85" alt="Beauty department" fill sizes="(max-width: 900px) 50vw, 25vw" className="object-cover" /><span>04 / BEAUTY</span></Link>
          <Link href="/departments/sports-lifestyle" className="mosaic-tile mosaic-sports"><Image src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=85" alt="Sports and lifestyle department" fill sizes="(max-width: 900px) 50vw, 25vw" className="object-cover" /><span>05 / SPORT</span></Link>
        </div>
        <div className="hero-vertical-label">A BETTER WAY TO DISCOVER</div>
      </div>
    </section>

    <section id="departments" className="site-container departments-section">
      <div className="section-heading"><div><p className="eyebrow-line"><span /> FIVE WAYS TO DISCOVER</p><h2>Shop by department</h2><p>Every category has its own point of view. Start with what you came for.</p></div><span className="heading-index">N° 01 / 05</span></div>
      <div className="department-grid">{departments.map((department, index) => <DepartmentCard key={department.slug} department={department} index={index} />)}</div>
    </section>

    <section className="featured-section">
      <div className="site-container py-16 sm:py-20"><div className="section-heading"><div><p className="eyebrow-line"><span /> THE CURRENT SELECTION</p><h2>Worth a closer look</h2><p>A cross-section of finds from across the NEXORA departments.</p></div><Link href="/products" className="text-link hidden sm:inline-flex">View all products <ArrowUpRight size={16} /></Link></div><ProductGrid products={featuredProducts} /><Link href="/products" className="primary-button mt-9 sm:hidden">View all products <ArrowRight size={16} /></Link></div>
    </section>

    <section className="site-container service-row"><div><span>01</span><strong>Thoughtful departments</strong><p>Clear categories, easier discovery.</p></div><div><span>02</span><strong>One simple checkout</strong><p>Your bag works across every department.</p></div><div><span>03</span><strong>Saved in one place</strong><p>Keep your favourites close.</p></div></section>
  </main><Footer /></>;
}
