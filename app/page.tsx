"use client";

import Image from "next/image";
import { useState } from "react";

const logoHorizontalBlack =
  "/Texas Tailored Concrete_Final Files/Black/Horizontal_Black/TexasTailoredConcrete_Horizontal_Black.png";

const logoStackedBlack =
  "/Texas Tailored Concrete_Final Files/Black/Stacked_Black/TexasTailoredConcrete_StackedLogo_Black.png";

const logoIconBlack =
  "/Texas Tailored Concrete_Final Files/Black/Black_Icon/TexasTailoredConcrete_Icon_Black.png";

const services = [
  "Driveway Repair",
  "Curb Repair",
  "Sidewalks",
  "Patios",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="nav-logo">
          <Image
            src={logoHorizontalBlack}
            alt="Texas Tailored Concrete"
            width={280}
            height={80}
            priority
          />
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

<div className={`nav-menu ${menuOpen ? "open" : ""}`}>
  <a href="#services">What We Do</a>
  <a href="#quote">Get a Quote</a>
  <a href="/career">Careers</a>
  <a href="tel:+15125555555" className="nav-cta">
    Call Now
  </a>
</div>
      </nav>

      <section className="hero">
        <div className="hero-bg-mark">
          <Image
            src={logoIconBlack}
            alt=""
            width={500}
            height={500}
            priority
          />
        </div>

        <div className="hero-content">
          <div className="hero-logo reveal">
            <Image
              src={logoStackedBlack}
              alt="Texas Tailored Concrete"
              width={520}
              height={420}
              priority
            />
          </div>

          <p className="hero-kicker reveal delay-1">
            Built clean. Finished right.
          </p>

          <h1 className="reveal delay-2">
            Concrete work tailored for Texas homes and properties.
          </h1>

          <p className="hero-text reveal delay-3">
            Driveway repair, curb repair, sidewalks, and patios with a clean,
            simple process from quote to finish.
          </p>

          <div className="hero-actions reveal delay-4">
            <a href="tel:+15125555555" className="primary-button">
              Call Me for a Quote
            </a>
            <a href="#services" className="secondary-button">
              View Services
            </a>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-header reveal">
          <p className="section-kicker">What We Do</p>
          <h2>Simple concrete services for everyday property needs.</h2>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <article
              className={`service-card reveal delay-${index + 1}`}
              key={service}
            >
              <span>0{index + 1}</span>
              <h3>{service}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="quote-section" id="quote">
        <div className="quote-card reveal">
          <Image
            src={logoIconBlack}
            alt=""
            width={90}
            height={90}
            className="quote-icon"
          />

          <p className="section-kicker">Ready for a quote?</p>
          <h2>Call Texas Tailored Concrete.</h2>
          <p>
            Tell us what you need repaired or poured, and we’ll help you figure
            out the next step.
          </p>

          <a href="tel:+15125555555" className="primary-button">
            Call Me for a Quote
          </a>
        </div>
      </section>
    </main>
  );
}