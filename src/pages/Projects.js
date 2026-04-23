import React from 'react';
import './Projects.css';

/* ── ADD YOUR PROJECTS HERE ── */
const PROJECTS = [
  {
    title: "Email Spam Detection",
    description: "•	Built a spam detection model with a group using Naïve Bayes classifier and Word2Vec embeddings to classify emails. This ensures that the user doesn't receive spam e-mails in their inbox.",
    techStack: ["Python", "Naïve Bayes", "Word2Vec"],
    githubLink: "https://github.com/your-username/project-one",
    liveLink: "" // optional — leave "" if no live demo
  },
  {
    title: "Project Two Title",
    description: "Another project description here. Explain what you built, why you built it, and what you learned from it.",
    techStack: ["Python", "Flask", "HTML"],
    githubLink: "https://github.com/your-username/project-two",
    liveLink: ""
  },
  // Add more projects by copying one block above and pasting here
];
/* ───────────────────────────── */

function Projects() {
  return (
    <div className="projects-page">
      <div className="projects-header">
        <h1 className="projects-title">My Projects</h1>
        <p className="projects-subtitle">Things I've built and am proud of</p>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project, i) => (
          <div key={i} className="project-card">

            {/* Card number — purely decorative */}
            <span className="card-number">0{i + 1}</span>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>

            {/* Tech tags */}
            <div className="tech-stack">
              {project.techStack.map((tech, j) => (
                <span key={j} className="tech-tag">{tech}</span>
              ))}
            </div>

            {/* Links */}
            <div className="project-links">
              <a
                href={project.githubLink}
                target="_blank"       // opens in new tab
                rel="noreferrer"      // security: prevents new tab from accessing your page
                className="btn-github"
              >
                GitHub →
              </a>
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-live"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
