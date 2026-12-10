import type { Metadata } from "next";
import NandiHeader from "@/components/NandiHeader";
import SubscriptionsPageClient from "@/components/SubscriptionsPageClient";
import HomeFooter from "@/components/nandi-motion/HomeFooter";

export const metadata: Metadata = {
  title: "Milk Subscriptions | Nandi Farms",
  description:
    "Subscribe to fresh A2 Cow Milk and Buffalo Milk plans delivered chilled in glass bottles before sunrise.",
};

export default function SubscriptionsPage() {
  return (
    <div className="min-h-screen bg-[#faf5ea]">
      <NandiHeader />
      <main className="pt-[88px] sm:pt-[100px]">
        <SubscriptionsPageClient />
      </main>
      <HomeFooter />
    </div>
  );
}
