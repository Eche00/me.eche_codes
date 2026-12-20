"use client";

import { Six_Caps } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Archives", href: "/archives" },
  { label: "Contact", href: "/contact" },
];
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });

export default function HeaderDark() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const no_design = pathname === "/archives";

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
    <header className="fixed top-0 left-0 w-full  z-50  text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 backdrop-blur-md" />
      {/* bg-[#0C0C0C]/65 */}
      <div className="mx-auto flex w-full max-w-[90%] items-center justify-between gap-6 py-6">
        {/* Logo */}
        <Link href="/" aria-label="eche_codes, home" onClick={() => setOpen(false)} className="inline-flex items-baseline gap-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <span className="text-2xl font-semibold leading-8 tracking-tight">[eche]</span>
          <span role="img" aria-label="Available for work" className="inline-block h-2 w-2 rounded-full bg-[#84CC16]" />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(({ label, href }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`${sixCaps.className} text-[24px] uppercase leading-6 tracking-[2px] [-webkit-text-stroke:0.6px_currentColor] transition-all duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  active ? "text-white hover:opacity-70" : "text-[#A1A1AA] hover:text-white"
                }`}>
                {label}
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
          className="inline-flex h-10 w-10 items-center justify-center transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:hidden">
          <span className="relative block h-2 w-5" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-full bg-white transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-full bg-white transition-all duration-300 ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
          </span>
        </button>
      </div>

      <div id="mobile-nav" hidden={!open} className="fixed inset-x-0 bottom-0 top-[88px] z-50 bg-black md:hidden">
        {!no_design && <div className="absolute inset-0 bg-gradient-to-b from-[#312E81]/85 via-[#312E81]/55 to-[#0C0C0C]/90 z-10" />}
        <nav aria-label="Mobile navigation" className="mx-auto flex w-full max-w-[85%] flex-col py-4 relative z-30">
          {NAV_LINKS.map(({ label, href }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`${sixCaps.className} py-5 text-[72px] uppercase leading-none tracking-[2px] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  active ? "text-white" : "text-[#A1A1AA] hover:text-white"
                }`}>
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
