"use client";

import Link from "next/link";
import { Six_Caps } from "next/font/google";
import { motion, type Variants } from "framer-motion";
import Logo from "./Logo";
import { useIntro } from "./Blank";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });

const EASE = [0.16, 1, 0.3, 1] as const;

// The whole page zooms in from the corner the logo shrinks into,
// then its children play their own animations one after another.
const page: Variants = { hidden: { scale: 0.8, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 1, ease: EASE, when: "beforeChildren", staggerChildren: 0.12 } } };

const letter: Variants = { hidden: { y: 120, opacity: 0, rotateX: -50 }, show: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 0.9, ease: EASE } } };

const title: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

const blurIn: Variants = { hidden: { opacity: 0, y: 20, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } } };

const row: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };

const fade: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

// One signature move per letter: E, C, H, E
const letterHover = [
  { y: -22, rotate: -3 }, // E lifts
  { scale: 1.07, rotate: 6 }, // C tilts and grows
  { skewX: -8, y: -14 }, // H leans
  { x: 14, rotate: 4 }, // last E nudges sideways
];
function Hero() {
  const { done } = useIntro();

  return (
    <section className="relative mx-auto max-w-[90%]">
      {/* Landing spot for the intro logo (outside the scaled wrapper so the shrink stays clean) */}
      <div className="absolute left-0 top-8 z-50">{done && <Logo className="h-10 w-10" />}</div>

      <motion.div variants={page} initial="hidden" animate={done ? "show" : "hidden"} style={{ transformOrigin: "top left" }} className="flex min-h-[82vh] flex-col justify-between py-8 md:justify-end">
        <div className="mt-24 flex flex-col items-center justify-center gap-4 py-16 text-center md:mt-16 md:justify-baseline">
          <motion.h1 variants={title} aria-label="ECHE" style={{ perspective: 800 }} className={`${sixCaps.className} text-[120px] uppercase leading-[112px] tracking-[1px] text-white md:text-[280px] md:leading-[264px] md:tracking-[4px]`}>
            {"ECHE".split("").map((char, i) => (
              <motion.span
                key={i}
                variants={letter}
                aria-hidden="true"
                whileHover={{ ...letterHover[i], transition: { type: "spring", stiffness: 260, damping: 14 } }}
                whileTap={letterHover[i]}
                className="inline-block cursor-default [-webkit-text-stroke:1.5px_transparent] transition-[color,-webkit-text-stroke-color] duration-300 ease-out hover:text-transparent hover:[-webkit-text-stroke-color:white] md:[-webkit-text-stroke-width:2.5px]">
                {char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p variants={blurIn} className="max-w-prose text-pretty text-lg leading-7 text-[#A1A1AA]">
            Hey! I&apos;m Eche, I just build amazing stuff fast & secure with a touch of magic.
          </motion.p>
        </div>

        <motion.div variants={row} className="flex w-full items-center justify-between gap-4">
          <motion.div variants={fade}>
            <Link href="#projects" className="inline-flex items-center gap-2 text-[15px] leading-6 text-white transition-opacity duration-150 ease-out hover:opacity-70">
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
                animate={done ? { y: [0, 4, 0] } : { y: 0 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 2 }}>
                <path d="M8 2.5v11" />
                <path d="M3.5 9 8 13.5 12.5 9" />
              </motion.svg>
            </Link>
          </motion.div>

          <motion.div variants={fade}>
            <Link href="#projects" className="text-[15px] leading-6 text-[#A1A1AA] transition-colors duration-150 ease-out hover:text-white">
              Featured Projects
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;

/* ------------------------------------------------------------------
   app/page.tsx  (this file stays a server component)

   import Blank from "@/components/Blank";
   import Hero from "@/components/Hero";

   export default function Page() {
     return (
       <Blank>
         <Hero />
       </Blank>
     );
   }
------------------------------------------------------------------- */
