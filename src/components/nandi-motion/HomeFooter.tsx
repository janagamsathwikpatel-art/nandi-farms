"use client";

import { useState } from "react";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";

export default function HomeFooter() {
  const [contactOpen, setContactOpen] = useState(false);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);

  return (
    <div style={{ position: "relative", zIndex: 40 }}>
      <NandiFarmsFooter
        onOpenContact={() => setContactOpen(true)}
        onOpenSubscription={() => setSubscriptionOpen(true)}
      />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <MilkSubscriptionModal isOpen={subscriptionOpen} onClose={() => setSubscriptionOpen(false)} />
    </div>
  );
}
