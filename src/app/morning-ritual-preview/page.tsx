import Link from "next/link";
import "./morning-ritual.css";

export default function MorningRitualPreview() {
  return (
    <main className="ritual-preview">
      <div className="ritual-preview__top"><span>CONCEPT PREVIEW · MORNING RITUAL</span><Link href="/">Back to current homepage ↗</Link></div>
      <section className="ritual-hero" aria-labelledby="ritual-title">
        <div className="ritual-hero__light" aria-hidden="true" />
        <div className="ritual-hero__ribbon" aria-hidden="true" />
        <div className="ritual-hero__bottle-wrap"><img src="/images/goldie/nandi-bottle-v2.png" alt="Nandi Farms fresh milk bottle" /></div>
        <div className="ritual-hero__copy">
          <p>FROM OUR FARM TO YOUR MORNING</p>
          <h1 id="ritual-title">The Pure<br /><em>Morning Ritual</em></h1>
          <span>Fresh milk, delivered with care before your day begins.</span>
          <Link href="/shop/milk">Shop Milk <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <p className="ritual-preview__note">Local concept preview · sunlight, bottle highlight, milk ribbon, then text reveal · motion plays once</p>
    </main>
  );
}
