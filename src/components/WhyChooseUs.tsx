
import {
  Award,
  ClipboardCheck,
  Building2,
  Handshake,
  Users,
  Clock3,
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Quality Construction & Workmanship",
    description:
      "We focus on quality craftsmanship and attention to detail in every project.",
  },
  {
    icon: ClipboardCheck,
    title: "Professional Project Management",
    description:
      "Careful planning and organized execution help keep projects on track.",
  },
  {
    icon: Building2,
    title: "Modern Construction Techniques",
    description:
      "We use modern construction techniques to deliver reliable building solutions.",
  },
  {
    icon: Handshake,
    title: "Reliable & Transparent Services",
    description:
      "We value clear communication and transparent service throughout the project.",
  },
  {
    icon: Users,
    title: "Customer-Focused Approach",
    description:
      "We understand client requirements and work to bring their vision to life.",
  },
  {
    icon: Clock3,
    title: "Commitment to Timely Completion",
    description:
      "We are committed to completing projects within the agreed timelines.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-container">
        <div className="why-heading">
          <span className="section-label">WHY CHOOSE US</span>
          <h2>
            Building Trust Through <span>Quality.</span>
          </h2>
          <p>
            Our commitment to quality, professional execution and customer
            satisfaction makes us a reliable construction partner.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <div className="why-card" key={reason.title}>
                <div className="why-icon">
                  <Icon size={28} strokeWidth={1.7} />
                </div>
                <span className="why-number">
                  0{index + 1}
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
