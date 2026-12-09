
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    src: "/images/residential.jpg",
    title: "Residential Construction",
  },
  {
    src: "/images/commercial.png",
    title: "Commercial Construction",
  },
  {
    src: "/images/planning.png",
    title: "Planning & Design",
  },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeGallery = () => setSelectedIndex(null);

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % galleryImages.length
    );
  };

  const showPrevious = () => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current - 1 + galleryImages.length) % galleryImages.length
    );
  };

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        <motion.span
          className="section-label"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          OUR GALLERY
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Work in Pictures
        </motion.h2>

        <p className="gallery-intro">
          Explore our construction work and design approach.
        </p>

        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <motion.button
              type="button"
              className="gallery-card"
              key={item.title}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${item.title}`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="gallery-image-wrap">
                <motion.img
                  src={item.src}
                  alt={item.title}
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 0.5 }}
                />

                <motion.span
                  className="gallery-zoom"
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                >
                  <ZoomIn size={24} />
                </motion.span>
              </div>

              <div className="gallery-caption">
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeGallery}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={closeGallery}
              aria-label="Close image"
            >
              <X size={28} />
            </button>

            <button
              type="button"
              className="lightbox-arrow lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={30} />
            </button>

            <motion.div
              className="lightbox-content"
              key={selectedIndex}
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={galleryImages[selectedIndex].src}
                alt={galleryImages[selectedIndex].title}
              />

              <h3>{galleryImages[selectedIndex].title}</h3>

              <p>
                {selectedIndex + 1} / {galleryImages.length}
              </p>
            </motion.div>

            <button
              type="button"
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
