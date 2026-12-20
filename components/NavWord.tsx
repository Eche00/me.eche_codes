"use client";

import { motion, useReducedMotion } from "framer-motion";

type Move = { x?: number; y?: number; scale?: number; rotate?: number; skewX?: number };

type Tone = "light" | "dark";
type Size = "sm" | "lg";

// One signature move for the whole word, per route (Home, About, Projects, My Archives, Contact)
const WORD_MOVES: Move[] = [{ y: -3 }, { x: 5 }, { scale: 1.06 }, { rotate: -2 }, { skewX: -8 }];

// Each letter adds its own move on top. They cycle, so neighbouring letters never move the same way
const LETTER_MOVES: Move[] = [
  { y: -6, rotate: -4 },
  { scale: 1.2, rotate: 5 },
  { skewX: -10, y: -4 },
  { x: 3, rotate: 4 },
];

// Tailwind needs full class names, so every variant is spelled out
// Outline on every letter when the word is hovered
const OUTLINE: Record<Tone, Record<Size, string>> = {
  dark: { sm: "group-hover:[-webkit-text-stroke:1px_white]", lg: "group-hover:[-webkit-text-stroke:2px_white]" },
  light: { sm: "group-hover:[-webkit-text-stroke:1px_black]", lg: "group-hover:[-webkit-text-stroke:2px_black]" },
};

// Scales a move up for big text (the mobile menu is 72px)
const amplify = (move: Move, k: number): Move => {
  const out: Move = {};
  (Object.keys(move) as (keyof Move)[]).forEach((key) => {
    const v = move[key];
    if (v === undefined) return;
    out[key] = key === "scale" ? 1 + (v - 1) * k : v * k;
  });
  return out;
};

const spring = { type: "spring", stiffness: 300, damping: 16 } as const;

type Props = { label: string; index: number; tone: Tone; size?: Size };

export default function NavWord({ label, index, tone, size = "sm" }: Props) {
  const reduce = useReducedMotion();
  const k = size === "lg" ? 2.5 : 1;
  const word: Move = reduce ? {} : amplify(WORD_MOVES[index % WORD_MOVES.length], k);
  const outline = OUTLINE[tone][size];

  return (
    // The word is the single hover target. It passes the "hover" state down,
    // so every letter animates at the same moment.
    <motion.span className="group inline-flex" initial="rest" animate="rest" whileHover="hover" whileTap="hover" variants={{ rest: {}, hover: { ...word, transition: spring } }}>
      <span className="sr-only">{label}</span>
      {label.split("").map((char, i) => {
        if (char === " ") return <span key={i} aria-hidden="true" className="inline-block w-[0.35em]" />;

        const letter: Move = reduce ? {} : amplify(LETTER_MOVES[i % LETTER_MOVES.length], k);

        return (
          <motion.span key={i} aria-hidden="true" variants={{ rest: {}, hover: { ...letter, transition: spring } }} className={`inline-block transition-all duration-200 group-hover:text-transparent ${outline}`}>
            {char}
          </motion.span>
        );
      })}
    </motion.span>
  );
}
