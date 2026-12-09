
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Residential Construction",
    category: "RESIDENTIAL",
    description: "Building quality spaces designed for comfortable living.",
  },
  {
    number: "02",
    title: "Commercial Construction",
    category: "COMMERCIAL",
    description: "Professional building solutions for commercial spaces.",
  },
  {
    number: "03",
    title: "Planning & Design",
    category: "DESIGN",
    description: "Thoughtful planning and innovative design solutions.",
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
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="about-label">OUR WORK</div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Projects & Expertise
        </motion.h2>

        <p className="projects-intro">
          Every project reflects our focus on quality,
          craftsmanship and reliable execution.
        </p>

        <div className="project-filters">
          {filters.map((filter) => (
            <motion.button
              key={filter}
              whileTap={{ scale: 0.94 }}
              className={
                activeFilter === filter
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter === "ALL" ? "All Projects" : filter}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className="project-card"
                key={project.number}
              >
                <motion.div
                  className={`project-visual visual-${project.number}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <span>{project.number}</span>
                </motion.div>

                <div className="project-info">
                  <small>{project.category}</small>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <motion.a
                    href="#contact"
                    aria-label={`Enquire about ${project.title}`}
                    whileHover={{ x: 5 }}
                  >
                    Enquire <ArrowUpRight size={17} />
                  </motion.a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
