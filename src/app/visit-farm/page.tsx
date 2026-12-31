"use client";

import { useState } from "react";
import NandiHeader from "@/components/NandiHeader";
import NandiFarmsFooter from "@/components/NandiFarmsFooter";
import ContactModal from "@/components/ContactModal";
import MilkSubscriptionModal from "@/components/MilkSubscriptionModal";
import "./visit-farm.css";

const chapters = [
  { number: "1", title: "Explore the land", description: "Walk through thriving orchards, vegetables and seasonal crops.", image: "/images/visit-farm/papaya-tree.jpg", alt: "Papaya growing on the farm", caption: "Papaya — a tropical favourite growing naturally on the farm." },
  { number: "2", title: "Meet the animals", description: "Get to know our farm animals and the care they receive each day.", image: "/images/visit-farm/concept-cow-feeding.png", alt: "Illustration of a cow being fed", caption: "Every animal receives thoughtful care each day." },
  { number: "3", title: "See the care", description: "Discover how soil, water, plants and animals work together in harmony.", image: "/images/visit-farm/cabbage-field.jpg", alt: "Cabbage growing on the farm", caption: "Cabbage — fresh, nutritious and grown with care." },
];

const moments = [
  { title: "The Orchard", caption: "Young orchard trees thriving in rich, living soil.", image: "/images/visit-farm/orchard-rows.jpg", alt: "Rows of young orchard trees" },
  { title: "Mango in Bloom", caption: "Mango in bloom — the promise of nature’s next harvest.", image: "/images/visit-farm/mango-blossom.jpg", alt: "Mango blossoms" },
  { title: "Mango Fruits", caption: "Growing strong, healthy mangoes.", image: "/images/visit-farm/young-fruit.jpg", alt: "Young fruit growing on a tree" },
  { title: "Farm Animal Care", caption: "Gentle grooming and daily care for healthy, happy animals.", image: "/images/visit-farm/concept-cow-grooming.png", alt: "Illustration of a cow receiving gentle grooming" },
  { title: "Feeding Time", caption: "Wholesome, nutrient-rich feed that keeps our animals strong.", image: "/images/visit-farm/concept-buffalo-feeding.png", alt: "Illustration of a buffalo being fed" },
  { title: "Water & Comfort", caption: "Clean water and a calm, comfortable environment.", image: "/images/visit-farm/concept-buffalo-water.png", alt: "Illustration of a buffalo drinking water" },
  { title: "Our Farm Animals", caption: "A healthy farm family, nurtured with care.", image: "/images/laxmi-first-cow.jpg", alt: "Cow from the Nandi Farms story" },
  { title: "Growing Together", caption: "Vegetables growing in a balanced farm ecosystem.", image: "/images/visit-farm/garden-beds.jpg", alt: "Vegetable beds on the farm" },
  { title: "Farm Fields", caption: "Tomato — a vibrant crop from our fields.", image: "/images/visit-farm/tomato-plant.jpg", alt: "Tomatoes growing on the farm" },
  { title: "Life on the Farm", caption: "Our farm animals — part of a healthy, natural cycle.", image: "/images/visit-farm/farm-goat.jpg", alt: "Goat at the farm" },
];

export default function VisitFarmPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSubModalOpen, setIsSubModalOpen] = useState(false);
  return <div className="visit-farm-page">
    <NandiHeader />
    <main className="visit-farm-main">
      <header className="visit-farm-heading">
        <p className="visit-farm-brand">Nandi Farms</p>
        <p className="visit-farm-kicker">Visit the Farm</p>
        <h1>A Day at Nandi Farms</h1>
        <p className="visit-farm-subtitle">Come closer to the care behind every morning</p>
        <span className="visit-farm-flourish" aria-hidden="true">❧</span>
      </header>
      <figure className="visit-farm-lead">
        <img src="/images/visit-farm/orchard-rows.jpg" alt="Young trees and crops growing in the farm orchard" width="1600" height="1066" />
        <figcaption>Our orchard — young trees, healthy crops and a continuously growing farm ecosystem.</figcaption>
      </figure>
      <section className="visit-farm-chapters" aria-label="Explore the farm">
        {chapters.map((chapter) => <article className="visit-farm-chapter" key={chapter.number}>
          <span className="visit-farm-chapter__number">{chapter.number}</span>
          <h2>{chapter.title}</h2>
          <p>{chapter.description}</p>
          <figure><img src={chapter.image} alt={chapter.alt} width="900" height="650" loading="lazy" /><figcaption>{chapter.caption}</figcaption></figure>
        </article>)}
      </section>
      <section className="visit-farm-gallery" aria-labelledby="visit-farm-gallery-title">
        <div className="visit-farm-gallery__heading">
          <span className="visit-farm-flourish" aria-hidden="true">❧</span>
          <h2 id="visit-farm-gallery-title">The Farm Experience in Pictures</h2>
          <p>Moments from our living, growing farm — trees, crops, animals and the everyday care that keeps it all thriving.</p>
        </div>
        <div className="visit-farm-gallery__grid">
          {moments.map((moment, index) => <figure className={`visit-farm-moment visit-farm-moment--${index + 1}`} key={moment.title}>
            <span className="visit-farm-moment__label">Ch. {index + 1} &nbsp; {moment.title}</span>
            <img src={moment.image} alt={moment.alt} width="900" height="650" loading="lazy" />
            <figcaption>{moment.caption}</figcaption>
          </figure>)}
        </div>
      </section>
      <p className="visit-farm-tagline">Started for Family. Grown for Every Family.</p>
    </main>
    <NandiFarmsFooter onOpenContact={() => setIsContactOpen(true)} onOpenSubscription={() => setIsSubModalOpen(true)} />
    <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    <MilkSubscriptionModal isOpen={isSubModalOpen} onClose={() => setIsSubModalOpen(false)} />
  </div>;
}
