
"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, MapPin, Mail } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "home" },
  { name: "About Us", href: "about-us" },
  { name: "Services", href: "services" },
  { name: "Projects", href: "projects" },
  { name: "Gallery", href: "gallery" },
  { name: "Contact", href: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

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

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="topbar">
        <div className="topbar-inner">
          <span>
            <MapPin size={13} />
            Kadathur, Dharmapuri - 635303
          </span>

          <span>
            <Mail size={13} />
            Arunconstrutions@gmail.com
          </span>

          <span className="topbar-message">
            Building Trust | Creating Spaces
          </span>
        </div>
      </div>

      <nav className="nav-container">
        <a
          href="#home"
          className="logo"
          onClick={() => setOpen(false)}
          aria-label="Arun Constructions Home"
        >
          <Image
            src="/images/arun-constructions-logo.png"
            alt="ARUN CONSTRUCTIONS logo"
            width={100}
            height={75}
            className="logo-image"
            priority
          />

          <div className="logo-text">
            <h2>ARUN</h2>
            <span>CONSTRUCTIONS</span>
          </div>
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
            Get a Quote
            <ArrowUpRight size={17} />
          </motion.a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>
    </header>
  );
}
