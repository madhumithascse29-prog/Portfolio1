import React from "react";

export default function About() {
  return (
    <section id="about" data-scroll>
      <div className="container">
        <div className="about-glow-card">
          <h2 className="section-title">About Me</h2>
          <p style={{ marginBottom: "1rem" }}>
            I'm a Computer Science student with a strong foundation in Java, Python, and
            modern web technologies, and a growing focus on cloud platforms and applied
            AI. I enjoy working across the stack — from designing intuitive interfaces to
            building the logic that powers them — and I'm especially drawn to projects
            where clean architecture and thoughtful design come together.
          </p>
          <p style={{ marginBottom: "1rem" }}>
            My project work spans object-oriented systems like banking and library
            management applications, full-stack tools built with Python and Flask, and
            UI/UX design work in Figma and Canva. I've also earned Microsoft Applied
            Skills certifications in Azure storage and Power Apps, along with certifications
            in Java, Python, and AI tools — reflecting a continuous effort to stay current
            with the technologies shaping the industry.
          </p>
          <p style={{ marginBottom: "1.5rem" }}>
            I approach software development with a simple belief: good code should be as
            thoughtful about the person using it as it is about the problem it solves.
            I'm always looking for opportunities to build things that are both technically
            sound and genuinely useful.
          </p>
          <div className="competencies">
            <span className="comp-tag">Java / OOP</span>
            <span className="comp-tag">Python</span>
            <span className="comp-tag">Microsoft Azure</span>
            <span className="comp-tag">Power Apps</span>
            <span className="comp-tag">UI/UX (Figma/Canva)</span>
            <span className="comp-tag">Responsive Web</span>
            <span className="comp-tag">SQL & Databases</span>
            <span className="comp-tag">Applied AI Tools</span>
          </div>
        </div>
      </div>
    </section>
  );
}