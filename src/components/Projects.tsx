
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Residential Construction",
    category: "RESIDENTIAL",
    description: "Building quality spaces designed for comfortable living.",
    image: "/images/residential.jpg",
  },
  {
    number: "02",
    title: "Commercial Construction",
    category: "COMMERCIAL",
    description: "Professional building solutions for commercial spaces.",
    image: "/images/commercial.png",
  },
  {
    number: "03",
    title: "Planning & Design",
    category: "DESIGN",
    description: "Thoughtful planning and innovative design solutions.",
    image: "/images/planning.png",
  },
];

const filters = ["ALL", "RESIDENTIAL", "COMMERCIAL", "DESIGN"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const filteredProjects =
    activeFilter === "ALL"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <main className="projects-page" id="projects">

      <section className="projects-page-header">
        <div className="projects-page-container">
          <span className="about-label">OUR PORTFOLIO</span>
          <h1>Our Projects. <span>Our Commitment.</span></h1>
          <p>
            Explore our construction expertise and the quality
            that goes into every project.
          </p>
        </div>
      </section>

      <section className="projects-page-content">
        <div className="projects-page-container">

          <div className="projects-heading">
            <div>
              <span className="about-label">WHAT WE HAVE BUILT</span>
              <h2>Projects & Expertise</h2>
            </div>

            <p>
              Every project reflects our commitment to quality,
              craftsmanship and reliable execution.
            </p>
          </div>

          <div className="project-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={
                  activeFilter === filter
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter === "ALL" ? "All Projects" : filter}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-visual">
                  <img
                    src={project.image}
                    alt={project.title}
                  />
                  <span>{project.number}</span>
                </div>

                <div className="project-info">
                  <small>{project.category}</small>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <a href="/#contact">
                    Enquire Now <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="projects-total">
            <h2>150+ Projects Completed</h2>
            <p>
              Built on quality, strengthened by experience
              and driven by trust.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}
