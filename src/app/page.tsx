import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import PureDawnHero from "@/components/PureDawnHero";
import HomeFooter from "@/components/nandi-motion/HomeFooter";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-motion-sans",
  display: "swap",
});
const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-motion-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nandi Farms — Goodness, from the ground up.",
  description:
    "Follow the Nandi Farms story: morning milk, a colourful harvest and good eggs, grown with care and rooted in nature.",
};

export default function Home() {
  return (
    <div className={`${sans.variable} ${serif.variable}`}>
      <main>
        <PureDawnHero />
      </main>
      <HomeFooter />
    </div>
  );
}
