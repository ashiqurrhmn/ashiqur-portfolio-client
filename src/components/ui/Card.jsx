"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function Card({ className, children, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("shadow-box", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn("", className)} {...props}>
      {children}
    </div>
  );
}
