import React from "react";
import LogoMarquee from "../LogoMarquee/LogoMarquee";

// Import logos from assets
import logo1 from "../../assets/logo1.jpg";
import logo2 from "../../assets/logo2.jpg";
import logo3 from "../../assets/logo3.jpg";
import logo4 from "../../assets/logo4.jpg";
import logo5 from "../../assets/logo5.jpg";
import logo6 from "../../assets/logo6.jpg";
import logo7 from "../../assets/logo7.jpg";



export default function PartnersSection() {
  const logos = [
    { src: logo1, alt: "Logo 1" },
    { src: logo2, alt: "Logo 2" },
    { src: logo3, alt: "Logo 3" },
    { src: logo4, alt: "Logo 4" },
    { src: logo5, alt: "Logo 5" },
    { src: logo6, alt: "Logo 6" },
    { src: logo7, alt: "Logo 7" },
  ];

  return (
    <section style={{ marginTop: "40px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "12px", color: "var(--color-text)" }}>
        Our Partners
      </h1>
      <p style={{ textAlign: "center", margin: 0, color: "var(--color-muted)" }}>
        Trusted by hiring teams and tech communities
      </p>
      <div style={{ marginTop: "16px", background: "var(--color-surface)", padding: "12px 0", borderRadius: "12px" }}>
        <LogoMarquee logos={logos} speed={15} height="80px" />
      </div>
    </section>
  );
}
