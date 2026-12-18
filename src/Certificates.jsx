import React, { useState, useEffect } from "react";

const certificates = [
  {
    title: "Microsoft Applied Skills: Secure Storage for Azure Files and Azure Blob Storage",
    issuer: "Microsoft",
    date: "Earned 6 November 2025",
    image: "/certificates/microsoft-azure-storage.png",
  },
  {
    title: "Student Report Card Management System in Java",
    issuer: "Great Learning",
    date: "Completed 26 November 2025",
    image: "/certificates/great-learning-student-report-card-java.png",
  },
  {
    title: "Microsoft Applied Skills: Create and Manage Canvas Apps with Power Apps",
    issuer: "Microsoft",
    date: "Earned 5 November 2025",
    image: "/certificates/microsoft-power-apps.png",
  },
  {
    title: "Gemini Certified Student",
    issuer: "Google for Education",
    date: "Issued 03 March 2026",
    image: "/certificates/gemini-certified-student.png",
  },
  {
    title: "AI Tools and ChatGPT Workshop",
    issuer: "be10x",
    date: "Issued 3 March 2026",
    image: "/certificates/be10x-ai-tools-workshop.png",
  },
  {
    title: "Java Programming Fundamentals",
    issuer: "Infosys Springboard",
    date: "Completed 19 March 2026",
    image: "/certificates/infosys-java-programming-fundamentals.png",
  },
  {

    title: "Python Fundamentals",
    issuer: "Infosys Springboard",
    date: "Completed 19 March 2026",
    image: "/certificates/infosys-python-fundamentals.png",
  },
  {
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL — IIT Madras",
    date: "Jan–Apr 2026",
    image: "/certificates/nptel-joy-of-computing-python.png",
  },
];

export default function Certificates() {
  const [activeCert, setActiveCert] = useState(null);

  // Close on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="certificates" data-scroll>
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <p className="section-sub">
          Professional achievements and verified skills that validate my expertise.
        </p>

        <div className="certificates-grid">
          {certificates.map((c) => (
            <div className="cert-card" key={c.title}>
              <div className="cert-icon">{c.icon}</div>
              <h3 className="cert-title">{c.title}</h3>
              <p className="cert-issuer">{c.issuer}</p>
              <p className="cert-date">{c.date}</p>
              <button className="cert-view-btn" onClick={() => setActiveCert(c)}>
                🔍 View Certificate
              </button>
            </div>
          ))}
        </div>
      </div>

      {activeCert && (
        <div
          className="cert-modal"
          onClick={(e) => e.target === e.currentTarget && setActiveCert(null)}
        >
          <div className="cert-modal-content">
            <button
              className="cert-modal-close"
              onClick={() => setActiveCert(null)}
              aria-label="Close"
            >
              ✕
            </button>
            <img
              src={activeCert.image}
              alt={activeCert.title}
              className="cert-modal-image"
            />
            <div className="cert-modal-info">
              <h3>{activeCert.title}</h3>
              <p>{activeCert.issuer} — {activeCert.date}</p>
              <a href={activeCert.image} download className="cert-download-link">
                ⬇ Download
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}