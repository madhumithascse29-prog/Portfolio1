import React from "react";

const projects = [
  {
    img: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=800&q=80",
    alt: "College Management",
    title: " College Management System",
    desc: "Web-based college management system for managing students, faculty, courses, attendance, and academic information.",
    tags: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://madhumithascse29-prog.github.io/FutureTech-College-website/",
  },
  {
    img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
    alt: "Task Planner",
    title: "Task Planner",
    desc: "Interactive web-based task planner for organizing daily tasks, tracking progress, and improving productivity.",
    tags: ["HTML", "CSS", "JavaScript"],
    repoUrl: "https://madhumithascse29-prog.github.io/Task-Planner/",
  },
  {
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=400&fit=crop",
    alt: "Library Management",
    title: "Library Management System",
    desc: "Java + MySQL solution for cataloging, member management, and circulation. Demonstrates OOP patterns and JDBC integration.",
    tags: ["Java", "OOP", "JDBC"],
    repoUrl: "https://github.com/madhumithascse29-prog/Library_Management/blob/main/Library_Management.java",
  },
  {
    img: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=600&h=400&fit=crop",
    alt: "Banking System",
    title: "Secure Bank Account System",
    desc: "Robust backend with transaction logs, interest calculation, and user authentication. Built with Java and file handling.",
    tags: ["Java", "Security", "OOP"],
    repoUrl: "https://github.com/madhumithascse29-prog/Bank_Account/blob/main/BankAccount.java",
  },
  {
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
    alt: "Inventory Management",
    title: "Inventory Management",
    desc: "Full-stack web app using Python Flask & SQLite to track stock, orders, and supply chain analytics. Responsive UI.",
    tags: ["Python",  "Web Dev"],
    repoUrl: "https://github.com/madhumithascse29-prog/Inventory_System/blob/main/Inventory_System.java",
  },
  {
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    alt: "Quiz Application",
    title: "Quiz Application",
    desc: "Interactive Python quiz app for creating and taking quizzes with instant scoring and a simple user-friendly interface.",
    tags: ["Python", "Quiz App", "Python Programming"],
    repoUrl: "https://github.com/madhumithascse29-prog/MCQ_Quiz_App/blob/main/mcq%20quiz.py",
  },
  {
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    alt: "ATM System",
    title: "ATM Banking System",
    desc: "A simple ATM simulation built with Python, demonstrating core banking functionalities and user authentication.",
    tags: ["Python", "OOP", "Simulation"],
    repoUrl: "https://github.com/madhumithascse29-prog/ATM_Machine_Operation/blob/main/coding.py",
  },
  {
    img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80",
    alt: "Vehicle Hierarchy",
    title: "Vehicle Hierarchy System",
    desc: "A Java-based system for managing and organizing vehicle information with a clear hierarchical structure.",
    tags: ["Java", "OOP"],
    repoUrl: "https://github.com/madhumithascse29-prog/Vehicle_Hierarchy/blob/main/vehicle.java"
  }
];

export default function Projects() {
  return (
    <section id="projects" data-scroll>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-sub">
          Real-world applications that showcase my technical depth and creative direction.
        </p>
        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card-elegant" key={p.title}>
              <img src={p.img} alt={p.alt} className="project-img" />
              <div className="project-content">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                {p.repoUrl && (
                  <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="project-repo-link">
                    <span>View Project</span>
                    <span className="github-arrow"></span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}