"use client";

import { motion } from "framer-motion";

/**
 * Smooth zoom-in transition that plays on every route change.
 *
 * Next.js automatically gives a `template.jsx` a unique key per segment,
 * so this component remounts — and replays its entry animation — whenever
 * the user navigates to a new page. This is the single, shared transition
 * for every route (site pages, /cv, and /dashboard).
 */
export default function Template({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: "transform, opacity" }}
      className="h-full w-full"
    >
      {children}
    </motion.div>
  );
}
