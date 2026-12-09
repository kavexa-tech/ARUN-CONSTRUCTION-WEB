
"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const phoneNumber = "919952680996";

  const message = encodeURIComponent(
    "Hello ARUN CONSTRUCTIONS, I would like to enquire about your construction services."
  );

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
      aria-label="Contact ARUN CONSTRUCTIONS on WhatsApp"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
    >
      <MessageCircle size={28} />
      <span>Chat with us</span>
    </motion.a>
  );
}
