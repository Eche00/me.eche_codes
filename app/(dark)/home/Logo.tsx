"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Hand-drawn lowercase "e" in a 320x320 box.
// Swap this path for your real logo path if you have one (keep the 320x320 viewBox).
export const E_PATH = "M64 176H256C256 96 208 64 160 64C104 64 64 109 64 168C64 232 104 264 163 264C205 264 237 245 253 216";

type LogoProps = {
  className?: string;
  /** Draw the stroke from nothing (used by the intro). */
  draw?: boolean;
  onDrawn?: () => void;
  children?: ReactNode;
};

export default function Logo({ className, draw = false, onDrawn, children }: LogoProps) {
  return (
    // layoutId is what lets the big intro logo glide + shrink into the small one in the Hero
    <motion.div layoutId="logo" className={className}>
      <svg viewBox="0 0 320 320" fill="none" className="h-full w-full" aria-hidden="true">
        <motion.path
          d={E_PATH}
          stroke="white"
          strokeWidth={14}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={draw ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.4, ease: "easeInOut" }}
          onAnimationComplete={onDrawn}
        />
      </svg>
      {children}
    </motion.div>
  );
}
