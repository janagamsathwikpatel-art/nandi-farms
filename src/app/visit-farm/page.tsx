"use client";

import { useState } from "react";
import Link from "next/link";
import NandiHeader from "@/components/NandiHeader";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import "./visit-farm.css";

const farmPhotos = [
  { src: "/images/visit-farm/orchard-rows.jpg", alt: "Rows of young trees on the farm", label: "The orchard", kind: "wide" },
  { src: "/images/visit-farm/papaya-tree.jpg", alt: "A papaya tree in the orchard", label: "Among the trees", kind: "" },
  { src: "/images/visit-farm/mango-blossom.jpg", alt: "Flowering branches on the farm", label: "A growing season", kind: "" },
  { src: "/images/visit-farm/papaya-fruit.jpg", alt: "Papayas growing on the tree", label: "Fruit on the tree", kind: "" },
  { src: "/images/visit-farm/garden-beds.jpg", alt: "Vegetable beds on the farm", label: "Across the fields", kind: "wide" },
  { src: "/images/visit-farm/cabbage-field.jpg", alt: "Cabbages growing in the field", label: "In the garden", kind: "" },
  { src: "/images/visit-farm/tomato-plant.jpg", alt: "Tomatoes growing on a plant", label: "Small details", kind: "" },
  { src: "/images/visit-farm/spring-onions.jpg", alt: "Rows of spring onions", label: "Rooted in the soil", kind: "" },
  { src: "/images/visit-farm/leafy-crops.jpg", alt: "Fresh leafy crops in the field", label: "Growing greens", kind: "" },
  { src: "/images/visit-farm/mango-leaves.jpg", alt: "Leaves on a farm tree", label: "Under the canopy", kind: "" },
  { src: "/images/visit-farm/young-fruit.jpg", alt: "Young fruit growing on a branch", label: "The next harvest", kind: "" },
];

export default function VisitFarmPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);

  return <div className="visit-farm-page">
    <NandiHeader />
    <main>
      <section className="visit-farm-hero" aria-labelledby="visit-farm-title">
        <img src="/images/visit-farm/orchard-rows.jpg" alt="Rows of trees at the farm" width="1600" height="1066" />
        <div className="visit-farm-hero__content">
          <span className="visit-farm-eyebrow">NANDI FARMS · A PHOTO JOURNEY</span>
          <h1 id="visit-farm-title">A Day at<br /><em>Nandi Farms</em></h1>
          <p>Come closer to the land, the animals and the everyday moments behind our story.</p>
          <a href="#farm-journey" className="visit-farm-hero__link">Explore the farm <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section id="farm-journey" className="visit-farm-intro" aria-labelledby="visit-farm-intro-title">
        <span className="visit-farm-eyebrow">01 · ROOTED IN THE LAND</span>
        <h2 id="visit-farm-intro-title">Every field has a story.</h2>
        <p>Take a look around the trees, garden beds and growing crops in photographs from the farm.</p>
      </section>

      <section className="visit-farm-feature" aria-label="Life around the orchard">
        <figure className="visit-farm-feature__main">
          <img src="/images/visit-farm/orchard-rows.jpg" alt="View down the farm orchard rows" width="1600" height="1066" loading="lazy" />
          <figcaption><span>THE ORCHARD</span><strong>A walk between the trees</strong></figcaption>
        </figure>
        <div className="visit-farm-feature__side">
          <figure><img src="/images/visit-farm/papaya-tree.jpg" alt="Papaya tree in the orchard" width="1600" height="1066" loading="lazy" /><figcaption>Among the trees</figcaption></figure>
          <figure><img src="/images/visit-farm/papaya-fruit.jpg" alt="Papayas growing on a tree" width="1600" height="1066" loading="lazy" /><figcaption>Fruit on the branch</figcaption></figure>
        </div>
      </section>

      <section className="visit-farm-animals" aria-labelledby="visit-farm-animals-title">
        <div className="visit-farm-animals__heading"><span className="visit-farm-eyebrow">02 · LIFE ON THE FARM</span><h2 id="visit-farm-animals-title">Meet the animals.</h2><p>Our family story began with one cow and one buffalo. The animals remain at the heart of how we tell it.</p></div>
        <div className="visit-farm-animals__photos">
          <figure><img src="/images/laxmi-first-cow.jpg" alt="Cow pictured in the Nandi Farms story" width="900" height="680" loading="lazy" /><figcaption>The cow at the beginning of our story</figcaption></figure>
          <figure><img src="/images/visit-farm/farm-goat.jpg" alt="A goat beneath a tree on the farm" width="1600" height="1066" loading="lazy" /><figcaption>Another moment from the farm</figcaption></figure>
          <figure><img src="/images/journey/farm_milking.jpg" alt="Farm milk collection scene" width="1024" height="577" loading="lazy" /><figcaption>Milk, from the farm onward</figcaption></figure>
        </div>
      </section>

      <section className="visit-farm-gallery" aria-labelledby="visit-farm-gallery-title">
        <div className="visit-farm-gallery__heading"><span className="visit-farm-eyebrow">03 · THE FARM IN PICTURES</span><h2 id="visit-farm-gallery-title">Look a little closer.</h2><p>Scenes from the orchard and fields, captured as they grow and change.</p></div>
        <div className="visit-farm-gallery__grid">
          {farmPhotos.map((photo, index) => <figure className={photo.kind === "wide" ? "visit-farm-gallery__wide" : ""} key={photo.src}>
            <img src={photo.src} alt={photo.alt} width="1600" height="1066" loading="lazy" />
            <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{photo.label}</figcaption>
          </figure>)}
        </div>
      </section>

      <section className="visit-farm-closing" aria-label="Our promise">
        <span className="visit-farm-eyebrow">THE NANDI FARMS STORY</span>
        <p>Started for Family.<br /><em>Grown for Every Family.</em></p>
        <Link href="/about">Read our story <span aria-hidden="true">→</span></Link>
      </section>
    </main>
    <NandiFarmsFooter onOpenContact={() => setIsContactOpen(true)} onOpenSubscription={() => setIsSubModalOpen(true)} />
    <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    <MilkSubscriptionModal isOpen={isSubModalOpen} onClose={() => setIsSubModalOpen(false)} />
  </div>;
}
