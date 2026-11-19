import type { Metadata } from "next";
import Link from "next/link";
import { shopCategories } from "@/data/shopCategories";
import CategoryContinuation from "@/components/CategoryContinuation";
import "./categories.css";

export const metadata: Metadata = {
  title: "Shop by Category | Nandi Farms",
  description: "Explore Nandi Farms products by category.",
};

export default function CategoriesPage() {
  return (
    <>
    <main className="category-page">
      <header className="category-page-header">
        <Link href="/" className="category-page-logo" aria-label="Nandi Farms home">
          {/* Existing brand artwork and category images are from the farm site. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nandi-motion/nandi-logo.png" alt="Nandi Farms" />
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/">Our farm</Link>
          <Link href="/shop">Shop all</Link>
          <Link href="/categories" aria-current="page">Shop</Link>
        </nav>
      </header>
      <section className="category-page-content" aria-labelledby="category-title">
        <div className="category-page-intro">
          <div>
            <h1 id="category-title">{shopCategories.title}</h1>
            <p>{shopCategories.subtitle}</p>
          </div>
          <Link href="/shop" className="category-see-all">See All <span aria-hidden="true">›</span></Link>
        </div>
        <div className="category-page-grid">
          {shopCategories.categories.map((category) => (
            <Link className="category-page-card" href={category.href} key={category.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={category.image} alt="" />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
    <CategoryContinuation />
    </>
  );
}
