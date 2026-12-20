"use client";

import { Six_Caps } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import NavWord from "./NavWord";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "My Archives", href: "/archives" },
  { label: "Contact", href: "/contact" },
];
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });

const EASE = [0.16, 1, 0.3, 1] as const;
const CLOSE_EASE = [0.7, 0, 0.2, 1] as const;

// The circle grows from the hamburger button (top right, 44px above the overlay's top edge)
const ORIGIN = "92% -44px";
const CLOSED = `circle(0vmax at ${ORIGIN})`;
const OPEN = `circle(150vmax at ${ORIGIN})`;

// Full motion: circle reveal, then the links rise in one after another
const menu: Variants = { hidden: { clipPath: CLOSED }, show: { clipPath: OPEN, transition: { duration: 0.8, ease: EASE } }, exit: { clipPath: CLOSED, transition: { duration: 0.6, ease: CLOSE_EASE, delay: 0.15 } } };

const list: Variants = { hidden: {}, show: { transition: { delayChildren: 0.3, staggerChildren: 0.08 } }, exit: { transition: { staggerChildren: 0.04, staggerDirection: -1 } } };

const item: Variants = {
  hidden: { y: 70, opacity: 0, rotateX: -50, filter: "blur(8px)" },
  show: { y: 0, opacity: 1, rotateX: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
  exit: { y: -30, opacity: 0, filter: "blur(6px)", transition: { duration: 0.3 } },
};

// Reduced motion: a simple fade, no movement
const menuReduced: Variants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } }, exit: { opacity: 0, transition: { duration: 0.2 } } };
const itemReduced: Variants = { hidden: {}, show: {}, exit: {} };

export default function HeaderLight() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  // Close the menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close menu on Escape and lock body scroll while it's open
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the menu if the viewport grows to the desktop layout
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed top-0 left-0 w-full  z-50  text-black">
      <div aria-hidden="true" className="absolute inset-0 -z-10 backdrop-blur-md" />
      {/* bg-[#0C0C0C]/65 */}
      <div className="mx-auto flex w-full max-w-[90%] items-center justify-between gap-6 py-6">
        {/* Logo */}
        <Link href="/" aria-label="eche_codes, home" onClick={() => setOpen(false)} className="inline-flex items-baseline gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">
          <span className="text-2xl font-semibold leading-8 tracking-tight">eche_codes</span>
          <span role="img" aria-label="Available for work" className="inline-block h-2 w-2 rounded-full bg-[#84CC16]" />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ label, href }, i) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`${sixCaps.className} text-[24px] uppercase leading-6 tracking-[2px] [-webkit-text-stroke:0.6px_currentColor] transition-all duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                  active ? "text-black" : "text-[#A1A1AA] hover:text-black"
                }`}>
                <NavWord label={label} index={i} tone="light" />
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black md:hidden">
          <span className="relative block h-2 w-5" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-full bg-black transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-full bg-black transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
          </span>
        </button>
      </div>

      {/* Mobile menu: AnimatePresence keeps it mounted long enough to play the closing animation */}
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" key="mobile-nav" variants={reduce ? menuReduced : menu} initial="hidden" animate="show" exit="exit" className="fixed inset-x-0 bottom-0 top-[88px] z-50 bg-white md:hidden">
            <motion.nav aria-label="Mobile navigation" variants={list} style={{ perspective: 800 }} className="relative z-30 mx-auto flex w-full max-w-[85%] flex-col items-center py-4 text-center">
              {NAV_LINKS.map(({ label, href }, i) => {
                const active = isActive(href);
                return (
                  <motion.div key={href} variants={reduce ? itemReduced : item}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={`${sixCaps.className} block py-5 text-[72px] uppercase leading-none tracking-[2px] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
                        active ? "text-black" : "text-[#A1A1AA] hover:text-black"
                      }`}>
                      <NavWord label={label} index={i} tone="light" size="lg" />
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
