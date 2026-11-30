import type { ReactNode } from "react";
import Link from "next/link";
import { nandiFarmFonts } from "@/components/nandiFarmFonts";
import { milkPlansUrl } from "@/data/nandi-shop";
import NandiHeader from "@/components/NandiHeader";
import "./shop.css";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`shop-page ${nandiFarmFonts}`}>
      <NandiHeader />
      <div className="shop-back-row">
        <Link className="shop-go-back" href="/categories">
          Go Back
        </Link>
      </div>
      <main className="shop-main" id="shop-main">
        {children}
      </main>
      <footer className="shop-footer">
        <p>
          <strong>Nandi Farms</strong>
          <span>From our family to yours.</span>
        </p>
        <nav aria-label="Footer navigation">
          <Link href="/about">Our farm</Link>
          <Link href="/shop">Shop by category</Link>
          <Link href={milkPlansUrl}>Milk plans</Link>
        </nav>
      </footer>
    </div>
  );
}
