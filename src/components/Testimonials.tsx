
"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    name: "Customer Review 1",
    role: "Residential Project",
    message:
      "Add genuine customer feedback about construction quality and service here.",
  },
  {
    name: "Customer Review 2",
    role: "Commercial Project",
    message:
      "Add genuine customer feedback about project management and timely completion here.",
  },
  {
    name: "Customer Review 3",
    role: "Building Project",
    message:
      "Add genuine customer feedback about the overall experience here.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextReview = () => {
    setActiveIndex((current) => (current + 1) % reviews.length);
  };

  const previousReview = () => {
    setActiveIndex(
      (current) => (current - 1 + reviews.length) % reviews.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextReview, 5000);
    return () => clearInterval(timer);
  }, []);

  const review = reviews[activeIndex];

  return (
    <section className="testimonials-section" id="reviews">
      <div className="testimonials-container">
        <span className="section-label">CUSTOMER REVIEWS</span>

        <h2>What Our Customers Say</h2>

        <p className="testimonials-intro">
          Our customers' trust inspires us to build better every day.
        </p>

        <div className="testimonials-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              className="testimonial-card"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              <div className="review-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} />
                ))}
              </div>

              <p className="review-message">{review.message}</p>

              <h3>{review.name}</h3>
              <span>{review.role}</span>

              <small>Sample review — replace with genuine feedback</small>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="testimonial-controls">
          <button
            onClick={previousReview}
            aria-label="Previous review"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="testimonial-dots">
            {reviews.map((item, index) => (
              <button
                key={item.name}
                className={activeIndex === index ? "active" : ""}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show review ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextReview}
            aria-label="Next review"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
