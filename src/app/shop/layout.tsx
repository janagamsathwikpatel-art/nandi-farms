import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { nandiFarmFonts } from "@/components/nandiFarmFonts";
import { farmAssets, milkPlansUrl } from "@/data/nandi-shop";
import "./shop.css";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`shop-page ${nandiFarmFonts}`}>
      <header className="shop-header">
        <Link href="/" className="shop-brand">
          <Image
            src={`${farmAssets}/nandi-farms-logo.png`}
            width={260}
            height={260}
            alt="Nandi Farms home"
            loading="eager"
          />
        </Link>
        <Link className="shop-go-back" href="/categories">
          Go Back
        </Link>
      </header>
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
