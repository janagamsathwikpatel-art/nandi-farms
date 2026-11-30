"use client";

import { useState } from "react";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import NandiHeader from "@/components/NandiHeader";
import AboutLedgerTrioSheets from "@/components/AboutLedgerTrioSheets";
import "./about.css";

export default function AboutPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);

  return (
    <div className="about-page">
      <div className="about-header-shell"><NandiHeader /></div>

      <main>
        {/* Dribbble Concept C: Three-Pillar Ledger Trio with Full Page Slide-Up Sheets on Scroll */}
        <AboutLedgerTrioSheets />
      </main>

      <NandiFarmsFooter
        onOpenContact={() => setIsContactOpen(true)}
        onOpenSubscription={() => setIsSubModalOpen(true)}
      />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <MilkSubscriptionModal isOpen={isSubModalOpen} onClose={() => setIsSubModalOpen(false)} />
    </div>
  );
}
