"use client";

import { useState } from "react";
import MilkSubscriptionBanner from "@/components/MilkSubscriptionBanner";
import MilkSubscriptionPlans from "@/components/MilkSubscriptionPlans";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";

export default function SubscriptionsPageClient() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <MilkSubscriptionBanner onOpenModal={() => setModalOpen(true)} />
      <MilkSubscriptionPlans />
      <MilkSubscriptionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
