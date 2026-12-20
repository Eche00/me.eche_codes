"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Six_Caps, Source_Code_Pro } from "next/font/google";
import { motion, useAnimationControls, type Variants } from "framer-motion";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

type Filter = "all" | "ui" | "fullstack";

const EASE = [0.16, 1, 0.3, 1] as const;

// The page zooms in on load, then its children play their own animations one after another.
const page: Variants = { hidden: { scale: 0.9, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.9, ease: EASE, when: "beforeChildren", staggerChildren: 0.12 } } };

const title: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };

const letter: Variants = { hidden: { y: 120, opacity: 0, rotateX: -50 }, show: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 0.9, ease: EASE } } };

const blurIn: Variants = { hidden: { opacity: 0, y: 20, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } } };

const row: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };

const fade: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

// Letter hover moves. P R O J E C T S cycle through these, so neighbours never move the same way
const letterHover = [
  { y: -22, rotate: -3 }, // lifts
  { scale: 1.07, rotate: 6 }, // tilts and grows
  { skewX: -8, y: -14 }, // leans
  { x: 14, rotate: 4 }, // nudges sideways
];

// Pass onFilterChange to drive the project grid from these tabs
function Hero({ onFilterChange }: { onFilterChange?: (filter: Filter) => void }) {
  const [filter, setFilter] = useState<Filter>("all");
  const controls = useAnimationControls();

  // Runs on every visit to this page: snap everything back to hidden, then play the full sequence again
  useEffect(() => {
    controls.set("hidden");
    controls.start("show");
  }, [controls]);

  const select = (next: Filter) => {
    setFilter(next);
    onFilterChange?.(next);
  };

  return (
    <section className="mx-auto max-w-[90%]">
      <motion.div variants={page} initial="hidden" animate={controls} style={{ transformOrigin: "top center" }} className="flex min-h-[82vh] flex-col justify-between py-8 md:justify-end">
        <div className="mt-24 flex flex-col items-center justify-center gap-4 py-16 text-center md:mt-16 md:justify-baseline">
          <motion.h1
            variants={title}
            aria-label="PROJECTS"
            style={{ perspective: 800 }}
            className={`${sixCaps.className} whitespace-nowrap text-[120px] uppercase leading-[112px] tracking-[1px] text-white md:text-[280px] md:leading-[264px] md:tracking-[4px]`}>
            {"PROJECTS".split("").map((char, i) => (
              <motion.span
                key={i}
                variants={letter}
                aria-hidden="true"
                whileHover={{ ...letterHover[i % letterHover.length], transition: { type: "spring", stiffness: 260, damping: 14 } }}
                whileTap={letterHover[i % letterHover.length]}
                className="inline-block cursor-default [-webkit-text-stroke:1.5px_transparent] transition-[color,-webkit-text-stroke-color] duration-300 ease-out hover:text-transparent hover:[-webkit-text-stroke-color:white] md:[-webkit-text-stroke-width:2.5px]">
                {char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p variants={blurIn} className="max-w-prose text-pretty text-lg leading-7 text-[#A1A1AA]">
            Explore projects that highlight my skills in crafting digital interfaces and fullstack systems.
          </motion.p>
        </div>

        <motion.div variants={row} className="flex w-full flex-row justify-between gap-4 pt-6 sm:items-center">
          <motion.div variants={fade}>
            <Link href="#work-grid" className="inline-flex items-center gap-2 text-[15px] leading-6 text-white transition-opacity duration-150 ease-out hover:opacity-70">
              Scroll to Explore
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 2 }}>
                <path d="M8 2.5v11" />
                <path d="M3.5 9 8 13.5 12.5 9" />
              </motion.svg>
            </Link>
          </motion.div>

          {/* Category filter bar: All | UI's | Fullstack */}
          <motion.div variants={fade} role="tablist" aria-label="Filter projects by type" className="flex items-center gap-2">
            <motion.button
              type="button"
              role="tab"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 16 }}
              className={`${sourceCode.className} rounded-full border border-transparent px-4 py-1 text-xs leading-4 tracking-[0.75px] text-[#A1A1AA] transition-colors duration-150 ease-out hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}>
              ARCHIVE
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
