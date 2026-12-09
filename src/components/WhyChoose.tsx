
const reasons = [
  "Quality Construction & Workmanship",
  "Professional Project Management",
  "Modern Construction Techniques",
  "Reliable & Transparent Services",
  "Customer-Focused Approach",
  "Commitment to Timely Completion",
];

export default function WhyChoose() {
  return (
    <section className="why-section" id="why-choose">
      <div className="why-container">
        <span className="why-label">WHY CHOOSE US</span>
        <h2>
          Building with Quality.
          <span> Delivering with Trust.</span>
        </h2>
        <p className="why-intro">
          We combine experience, quality workmanship and reliable
          project execution to turn your vision into reality.
        </p>

        <div className="why-grid">
          {reasons.map((reason, index) => (
            <div className="why-card" key={reason}>
              <span className="why-number">
                0{index + 1}
              </span>
              <h3>{reason}</h3>
            </div>
          ))}
        </div>

        <div className="vision-mission">
          <div>
            <h3>Our Vision</h3>
            <p>
              To become a trusted name in construction through
              innovative, sustainable and high-quality solutions.
            </p>
          </div>
          <div>
            <h3>Our Mission</h3>
            <p>
              To transform client visions through expertise,
              quality workmanship, timely delivery and commitment
              to excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
