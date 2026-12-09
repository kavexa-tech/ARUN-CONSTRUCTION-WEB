
"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "home" },
  { name: "About Us", href: "about" },
  { name: "Services", href: "services" },
  { name: "Projects", href: "projects" },
  { name: "Gallery", href: "gallery" },
  { name: "Contact", href: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: "-20% 0px -55% 0px",
      }
    );

    navLinks.forEach((link) => {
      const section = document.getElementById(link.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar">
      <div className="topbar">
        <span>📍 Kadathur, Dharmapuri - 635303</span>
        <span>✉ info@arunconstructions.com</span>
        <span>Building Trust | Creating Spaces</span>
      </div>

      <nav className="nav-container">
        <a
          href="#home"
          className="logo"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/arun-constructions-logo.png"
            alt="ARUN CONSTRUCTIONS"
            width={100}
            height={75}
            className="logo-image"
            priority
          />
          <h2>ARUN CONSTRUCTION</h2>
        </a>

        <div className={`nav-links ${open ? "active" : ""}`}>
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={`#${link.href}`}
              className={
                activeSection === link.href ? "active" : ""
              }
              onClick={() => setOpen(false)}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              aria-current={
                activeSection === link.href ? "location" : undefined
              }
            >
              {link.name}
            </motion.a>
          ))}

          <motion.a
            href="#contact"
            className="nav-quote"
            onClick={() => setOpen(false)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Get a Quote <ArrowUpRight size={17} />
          </motion.a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}
