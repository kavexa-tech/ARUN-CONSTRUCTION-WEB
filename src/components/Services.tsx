
import { House, Building2, PencilRuler, HardHat } from "lucide-react";

const services = [
  {
    icon: House,
    title: "Residential Construction",
    description:
      "Quality building solutions for residential projects, with attention to craftsmanship and structural quality.",
  },
  {
    icon: Building2,
    title: "Commercial Construction",
    description:
      "Professional construction solutions for commercial spaces, focused on quality and reliable execution.",
  },
  {
    icon: PencilRuler,
    title: "Planning & Design",
    description:
      "Thoughtful planning and innovative design to help transform your vision into reality.",
  },
  {
    icon: HardHat,
    title: "Project Execution",
    description:
      "Reliable project execution from the initial planning stage through project completion.",
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <div className="about-label">WHAT WE DO</div>
        <h2>Our Construction Services</h2>
        <p className="services-intro">
          Delivering quality construction solutions with
          professional expertise and reliable execution.
        </p>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={service.title}>
                <Icon size={35} />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
