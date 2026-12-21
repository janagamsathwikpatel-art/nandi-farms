"use client";

import { useState } from "react";
import DawnAtelierSubscriptions from "@/components/DawnAtelierSubscriptions";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";

export default function SubscriptionsPageClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{ days: number; milk: "Cow Milk" | "Buffalo Milk"; size: "500 ml" | "1 L"; total: number; daily: number } | null>(null);

  return (
    <>
      <DawnAtelierSubscriptions onOpenModal={(days, milk, size, total, daily) => { setSelectedPlan({ days, milk, size, total, daily }); setModalOpen(true); }} />
      <MilkSubscriptionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPlan={selectedPlan}
      />
    </>
  );
}
