import React from "react";

export default function Hero({ scrollToSection }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <div className="badge"> Open to Internships & Opportunities</div>
          <h1 className="hero-title">Madhumitha S</h1>
          <p className="hero-role">
            Computer Science Student · Full-Stack Developer · UI/UX Enthusiast
          </p>
          <p className="hero-description">
            I build clean, user-focused applications by combining strong fundamentals in
            Java and Python with modern web development and design. From full-stack
            projects to cloud certifications in Azure and Power Apps, I'm focused on
            turning ideas into software that's both reliable and genuinely easy to use.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">6+</span>
              <span className="hero-stat-label">Projects Built</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">8</span>
              <span className="hero-stat-label">Certifications</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">3+</span>
              <span className="hero-stat-label">Languages</span>
            </div>
          </div>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollToSection("projects")}>
               Explore Work
            </button>
            <button className="btn-outline" onClick={() => scrollToSection("contact")}>
               Let's Talk
            </button>
          </div>
        </div>
        <div className="hero-avatar">
          <div className="avatar-ring"></div>
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F21279a2e18be435182848c1da9bcb524%2F9f918f2a5d4642e4bb927a3f7f644837?format=webp&width=800&height=1200"
            alt="Madhumitha"
            className="avatar-img"
          />
        </div>
      </div>
    </section>
  );
}