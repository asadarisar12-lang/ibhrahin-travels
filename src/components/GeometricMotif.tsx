import React from "react";
import { motion } from "motion/react";

interface GeometricDividerProps {
  className?: string;
}

/**
 * Animated 8-fold Islamic geometric hairline ornament in brushed gold.
 */
export const GeometricDivider: React.FC<GeometricDividerProps> = ({
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.88 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D4A94E]/35 to-[#D4A94E]/75" />
      <motion.svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        initial={{ rotate: -22 }}
        whileInView={{ rotate: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="shrink-0 text-[#D4A94E]"
      >
        <rect
          x="6.5"
          y="6.5"
          width="19"
          height="19"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <rect
          x="6.5"
          y="6.5"
          width="19"
          height="19"
          transform="rotate(45 16 16)"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <circle
          cx="16"
          cy="16"
          r="3"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.9"
        />
      </motion.svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D4A94E]/35 to-[#D4A94E]/75" />
    </motion.div>
  );
};

export const GeometricPatternBackdrop: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      width="100%"
      height="100%"
    >
      <defs>
        <pattern
          id="ebrahim-octagram-grid"
          width="72"
          height="72"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M36 6 L44 28 L66 36 L44 44 L36 66 L28 44 L6 36 L28 28 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.65"
          />
          <rect
            x="18"
            y="18"
            width="36"
            height="36"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.45"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#ebrahim-octagram-grid)" />
    </svg>
  );
};
