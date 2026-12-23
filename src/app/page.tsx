import type { Metadata } from "next";
import PageLoader from "@/components/PageLoader";
import PureDawnHero from "@/components/PureDawnHero";
import MilkSubscriptionPlans from "@/components/MilkSubscriptionPlans";
import TrendingSection from "@/components/TrendingSection";
import ShopByCategoryRow from "@/components/ShopByCategoryRow";
import SeasonalFruitOffers from "@/components/SeasonalFruitOffers";
import HomeStorefrontSections from "@/components/HomeStorefrontSections";
import HomeFooter from "@/components/nandi-motion/HomeFooter";
import FloatingProduceSides from "@/components/FloatingProduceSides";

export const metadata: Metadata = {
  title: "Nandi Farms — Goodness, from the ground up.",
  description:
    "Follow the Nandi Farms story: morning milk, a colourful harvest and good eggs, grown with care and rooted in nature.",
};

export default function Home() {
  return (
    <div>
      <PageLoader />
      <FloatingProduceSides />
      <main>
        <PureDawnHero />
        <MilkSubscriptionPlans />
        <TrendingSection />
        <ShopByCategoryRow />
        <SeasonalFruitOffers />
        <HomeStorefrontSections />
      </main>
      <HomeFooter />
    </div>
  );
}
