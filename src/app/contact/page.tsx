import Image from "next/image";
import HomeFooter from "@/components/nandi-motion/HomeFooter";
import NandiHeader from "@/components/NandiHeader";
import "./contact.css";

export default function ContactPage() {
  return (
    <div className="contact-page">
      <NandiHeader />

      <main className="contact-main">
        <div className="contact-intro">
          <p className="contact-eyebrow">Contact us</p>
          <h1>Let’s start a conversation.</h1>
          <p>We’d love to hear from you—whether it’s a question, feedback or just a note about Nandi Farms.</p>
        </div>

        <div className="contact-content">
          <div className="contact-art">
            <Image src="/images/about-story-still-life.png" alt="A bottle of milk with fresh vegetables" width={1536} height={1024} priority />
          </div>
          <section className="contact-form" aria-label="Contact form" aria-describedby="contact-form-status">
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" />
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" placeholder="Your email" autoComplete="email" />
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" placeholder="Your message" rows={4} />
            <button type="button" disabled>Send message <span aria-hidden="true">↗</span></button>
            <p id="contact-form-status" className="contact-form-status">Messaging is not available yet. Contact details will be added soon.</p>
          </section>
        </div>

        <div className="contact-details" aria-label="Contact details">
          <div><h2>Phone number</h2><p>Coming soon</p></div>
          <div><h2>Email address</h2><p>Coming soon</p></div>
          <div><h2>Farm address</h2><p>Coming soon</p></div>
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
