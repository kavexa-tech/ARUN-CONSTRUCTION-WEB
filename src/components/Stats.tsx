
"use client";

import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { value: 27, suffix: "+", label: "Years of Experience" },
  { value: 150, suffix: "+", label: "Completed Projects" },
  { value: 7, suffix: "+", label: "Ongoing Projects" },
  { value: 280, suffix: "+", label: "Happy Customers" },
  { value: 60, suffix: "+", label: "Skilled Employees" },
  { value: 8.5, suffix: " Lakh", label: "Sq. Ft. Delivered" },
];

function CountUp({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);

  const display = useTransform(count, (latest) => {
    const formatted =
      value % 1 === 0
        ? Math.round(latest).toString()
        : latest.toFixed(1);

    return formatted + suffix;
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 2,
        ease: "easeOut",
      });

      return () => controls.stop();
    }
  }, [isInView, count, value]);

  return <motion.h3 ref={ref}>{display}</motion.h3>;
}

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-container">
        <span className="section-label">OUR ACHIEVEMENTS</span>
        <h2>Building Trust Through Experience</h2>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              className="stat-card"
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <CountUp
                value={stat.value}
                suffix={stat.suffix}
              />
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
