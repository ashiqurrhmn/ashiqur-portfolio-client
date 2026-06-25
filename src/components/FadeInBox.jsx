"use client";

import { motion } from "framer-motion";

export default function FadeInBox({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      style={{ willChange: "transform, opacity" }}
      transition={{ 
        duration: 1.2, 
        ease: [0.22, 1, 0.36, 1], 
        delay 
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
