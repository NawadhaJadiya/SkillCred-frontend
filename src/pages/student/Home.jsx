import React from "react";
import "./Home.css";
import coverImage from "../../assets/cover-image.jpg"; 
import PartnersSection from "../../components/PartnersSection/PartnersSection";

export default function Home() {
  return (
    <div className="home-body">
      <header className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              Showcase real skills.
              <span className="text-gradient"> Land real opportunities.</span>
            </h1>
            <p className="hero-subtitle">
              Verified assessments that highlight what you can do. Students prove skills.
              Recruiters hire faster—with confidence.
            </p>
            <div className="hero-cta">
              <a href="/student/register" className="btn btn-primary">Get Started</a>
              <a href="/recruiter/register" className="btn btn-outline">For Recruiters</a>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-card">
              <img src={coverImage} alt="Skill verification" className="hero-img" />
              <div className="hero-card-badge">Verified • In-Demand Tech Skills</div>
            </div>
            <div className="hero-blur" aria-hidden="true" />
          </div>
        </div>
      </header>

      <PartnersSection />
    </div>
  );
}





