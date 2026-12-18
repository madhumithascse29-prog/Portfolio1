import React from "react";

export default function Navbar({ isDark, toggleTheme, scrollToSection, openContactForm }) {
  return (
    <nav>
      <div className="container nav-container">
        <div className="nav-brand" onClick={() => scrollToSection("home")}>
          Madhumitha Senthilkumar<span style={{ color: "var(--accent)" }}>.</span>
        </div>
        <ul className="nav-links">
          <li><button onClick={() => scrollToSection("home")}>Home</button></li>
          <li><button onClick={() => scrollToSection("about")}>About</button></li>
          <li><button onClick={() => scrollToSection("skills")}>Skills</button></li>
          <li><button onClick={() => scrollToSection("projects")}>Projects</button></li>
          <li><button onClick={() => scrollToSection("certificates")}>Certificates</button></li>
          <li><button onClick={() => scrollToSection("contact")}>Contact</button></li>
        </ul>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme}>
            {isDark ? "☀️ Light" : "🌙 Dark"}
          </button>
          <button className="cta-button" onClick={openContactForm}>
            Get in touch
          </button>
        </div>
      </div>
    </nav>
  );
}