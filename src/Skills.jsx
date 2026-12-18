import React from "react";

const skillGroups = [
  { title: "💻 Programming", items: [
    { name: "Java (Advanced)", stars: "★★★★★" },
    { name: "Python", stars: "★★★★☆" },
    { name: "JavaScript/TS", stars: "★★★☆☆" },
    { name: "HTML5/CSS3", stars: "★★★★☆" },
  ]},
  { title: "🎨 UI/UX & Design", items: [
    { name: "Figma", stars: "★★★★☆" },
    { name: "Canva Pro", stars: "★★★★★" },
    { name: "Wireframing", stars: "★★★★☆" },
    { name: "Design Systems", stars: "★★★☆☆" },
  ]},
  { title: "⚙️ Web & Tools", items: [
    { name: "React", stars: "★★★☆☆" },
    { name: "Frontend Development", stars: "★★★★★" },
    { name: "Git/GitHub", stars: "★★★★☆" },
    { name: "Responsive Design", stars: "★★★★★" },
  ]},
];

export default function Skills() {
  return (
    <section id="skills" data-scroll>
      <div className="container">
        <h2 className="section-title">Technical Arsenal</h2>
        <p className="section-sub">
          Languages, frameworks & design tools that empower me to build robust digital solutions.
        </p>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card-modern" key={group.title}>
              <h3 style={{ marginBottom: "1rem" }}>{group.title}</h3>
              {group.items.map((item) => (
                <div className="skill-item" key={item.name}>
                  <span>{item.name}</span>
                  <span className="stars">{item.stars}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}