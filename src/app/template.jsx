"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Smooth depth-pop transition that plays on page refresh and route changes.
 * Next.js remounts templates for segment changes, so this shared wrapper
 * replays the entrance animation across site pages, /cv, and /dashboard.
 */
export default function Template({ children }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative h-full w-full overflow-x-clip">
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ x: "-130%", opacity: 0 }}
          animate={{ x: "130%", opacity: [0, 0.28, 0] }}
          transition={{
            duration: 0.72,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none fixed inset-y-0 left-0 z-[9998] w-1/2 bg-gradient-to-r from-transparent via-[#00f7ff]/20 to-transparent blur-2xl"
        />
      )}

      <motion.div
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : {
                opacity: 0,
                scale: 0.92,
                y: 28,
                rotateX: 7,
                filter: "blur(12px)",
              }
        }
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : {
                opacity: 1,
                scale: 1,
                y: 0,
                rotateX: 0,
                filter: "blur(0px)",
              }
        }
        transition={{
          duration: shouldReduceMotion ? 0.2 : 0.72,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          transformOrigin: "center top",
          transformPerspective: 1200,
          willChange: shouldReduceMotion
            ? "opacity"
            : "transform, opacity, filter",
        }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
