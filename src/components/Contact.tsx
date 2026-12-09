
"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">GET IN TOUCH</span>

          <h2>Let's Build Something Great Together.</h2>

          <p>
            Have a construction project in mind?
            Contact us to discuss your requirements.
          </p>

          <motion.div
            className="contact-item"
            whileHover={{ x: 8 }}
          >
            <Phone />
            <div>
              <h3>Phone</h3>
              <p>
                <a href="tel:9976666514">9976666514</a>
              </p>
            </div>
          </motion.div>

          <motion.div
            className="contact-item"
            whileHover={{ x: 8 }}
          >
            <Mail />
            <div>
              <h3>Email</h3>
              <p>
                <a href="mailto:Arunconstructions@gmail.com">
                  Arunconstructions@gmail.com
                </a>
              </p>
            </div>
          </motion.div>

          <motion.div
            className="contact-item"
            whileHover={{ x: 8 }}
          >
            <MapPin />
            <div>
              <h3>Location</h3>
              <p>
                Government Boys Higher Secondary School,
                Kadathur - 635303.
              </p>
            </div>
          </motion.div>

          <motion.a
            href="https://wa.me/919952680996"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-whatsapp"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <MessageCircle size={20} />
            Chat with Us on WhatsApp
          </motion.a>
        </motion.div>

        <motion.form
          className="contact-form"
          action="https://formsubmit.co/Arunconstructions@gmail.com"
          method="POST"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h3>Send Us an Enquiry</h3>

          <input
            type="hidden"
            name="_subject"
            value="New Enquiry - Arun Construction Website"
          />

          <input
            type="hidden"
            name="_template"
            value="table"
          />

          <motion.input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            whileFocus={{ scale: 1.01 }}
          />

          <motion.input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            whileFocus={{ scale: 1.01 }}
          />

          <motion.input
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            required
            whileFocus={{ scale: 1.01 }}
          />

          <motion.input
            type="text"
            name="subject"
            placeholder="Subject"
            whileFocus={{ scale: 1.01 }}
          />

          <motion.textarea
            name="message"
            placeholder="Tell us about your project..."
            rows={5}
            required
            whileFocus={{ scale: 1.01 }}
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Send Enquiry <Send size={17} />
          </motion.button>

          <small>
            We will contact you regarding your enquiry.
          </small>
        </motion.form>

      </div>
    </section>
  );
}
