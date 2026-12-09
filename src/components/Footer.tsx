
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>ARUN <span>CONSTRUCTION</span></h2>
          <p>Building Excellence. Creating Trust.</p>
          <p>
            Delivering quality residential and commercial
            construction with trust, experience and excellence
            since 1999.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#gallery">Gallery</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><Phone size={17} /> 9976666514</p>
          <p><Mail size={17} /> Arunconstructions@gmail.com</p>
          <p>
            <MapPin size={17} />
            Government Boys Higher Secondary School,
            Kadathur - 635303
          </p>
          <a
            href="https://wa.me/919952680996"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp"
          >
            Chat on WhatsApp <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ARUN CONSTRUCTION. All Rights Reserved.</p>
        <p>Building Trust Since 1999.</p>
      </div>
    </footer>
  );
}
