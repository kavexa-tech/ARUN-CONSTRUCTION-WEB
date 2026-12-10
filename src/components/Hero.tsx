
"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  "Residential",
  "Commercial",
  "Industrial",
  "Turnkey Projects",
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.span
            className="hero-tag"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="hero-tag-line" />
            BUILD <span>|</span> DESIGN <span>|</span> DELIVER
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            Crafting Spaces.
            <br />
            <span>Building Legacies.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
          >
            Thoughtfully designed. Precisely built. From beautiful homes
            to modern commercial spaces, we bring your vision to life
            with quality craftsmanship and lasting value.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
          >
            <a href="#projects" className="btn-primary">
              Explore Our Projects
              <ArrowRight size={18} />
            </a>

            <a href="#contact" className="btn-secondary">
              Start Your Project
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          <motion.div
            className="hero-features"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            {features.map((feature, index) => (
              <motion.span
                key={feature}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 1.1 + index * 0.15,
                }}
              >
                <span className="feature-dot" />
                {feature}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <span />
          SCROLL TO EXPLORE
        </motion.div>

        <div className="hero-index">
          <span>01</span>
          <span className="hero-index-line" />
          <span>ARUN CONSTRUCTIONS</span>
        </div>
      </div>
    </section>
  );
}
