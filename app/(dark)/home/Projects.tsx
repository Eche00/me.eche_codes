"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Six_Caps, Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

/* ---------- Icons ---------- */
const ICONS = { back: "M19 12H5M12 19l-7-7 7-7", forward: "M5 12h14M12 5l7 7-7 7", outward: "M7 17L17 7M8 7h9v9" } as const;

function Icon({ name, className = "h-[18px] w-[18px]" }: { name: keyof typeof ICONS; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={ICONS[name]} />
    </svg>
  );
}

/* ---------- Content ---------- */
const PROJECTS = [
  {
    tag: "Fullstack",
    meta: "2026 · Next.js",
    title: "PayPulse",
    desc: "Real-time merchant settlement dashboard and webhook monitoring suite for African fintech teams.",
    alt: "PayPulse merchant settlement dashboard",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrBTJJNkhpO2Nh8qR0MX4WEc1rpi-BXy7h9tXSbkLKpX921zDxhv7mESHEVM49xvidH7JWHMnYainzDTBjP6B0B9xb6w648fzSUMPj8-1pS8c56CpqKJx6aqEPD869ER9Ut5URTOlWneHSHscRIQINo393oERkVwkGqSI6DqYhdvAnSnHpTktNWx7rb6AStHvMyOnXfd6ThYvhRVZTk4Xw3Um5vulPxRCZAw1oFPtBsN6BEU1oyydV173Wk",
  },
  {
    tag: "UI's",
    meta: "2025 · Framer",
    title: "Kora Studio",
    desc: "Editorial portfolio and case-study system built with fluid grid typography and smooth motion.",
    alt: "Kora Studio architectural portfolio website",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrASUefWqqB5fyzK4BeYucVjc1WxuY8jIpDOBLEqwXmt1SadIfhYwwppNUpdQMspW2RUzGlgJ2wFQFU9G1dvRETvRZibs9wW_Y4BNZOH1QHroCpDCRrhlSWx6jznSrIUslthiMJEjiTxAnFWC0eBmOA8Y5hG1mOxXjDbVQMKfHCdYoi3J9Bm63Mle-OLudrGFRGlOm-xzamCgMFy8Gpv_P_caOW-RkoCvpBwozfY2N8QUgUL1UIT",
  },
  {
    tag: "UI's",
    meta: "2025 · TypeScript",
    title: "NairaTrack",
    desc: "High-contrast personal finance & FX rate tracker crafted for fast daily logging.",
    alt: "NairaTrack expense and FX tracker interface",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC9LyoUchMaM1EsZUZQDha8XnYpn9PZrY_PxxI_zG-4LSw-RM4F2FPLVCsP1prQDZ-G8X46liZmRHAJJ-8ixghPaTzT7HDLy1D4mHW2rzzGcKUINEJ-fWBcAB133uMeQK_wF6ENhBlFW5fIf8Kps0CjlFibgCN23aJNc1rE8lPU_BPCFcVMOsEEVgoKIGzAArTT5pjbHkAxLNM-d9fvy6UvmjMETpbyjpsK3XsQDQibBDP2xWHNY2mc8iurPA",
  },
  {
    tag: "UI's",
    meta: "2025 · TypeScript",
    title: "NairaTrack",
    desc: "High-contrast personal finance & FX rate tracker crafted for fast daily logging.",
    alt: "NairaTrack expense and FX tracker interface",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC9LyoUchMaM1EsZUZQDha8XnYpn9PZrY_PxxI_zG-4LSw-RM4F2FPLVCsP1prQDZ-G8X46liZmRHAJJ-8ixghPaTzT7HDLy1D4mHW2rzzGcKUINEJ-fWBcAB133uMeQK_wF6ENhBlFW5fIf8Kps0CjlFibgCN23aJNc1rE8lPU_BPCFcVMOsEEVgoKIGzAArTT5pjbHkAxLNM-d9fvy6UvmjMETpbyjpsK3XsQDQibBDP2xWHNY2mc8iurPA",
  },
  {
    tag: "UI's",
    meta: "2025 · TypeScript",
    title: "NairaTrack",
    desc: "High-contrast personal finance & FX rate tracker crafted for fast daily logging.",
    alt: "NairaTrack expense and FX tracker interface",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC9LyoUchMaM1EsZUZQDha8XnYpn9PZrY_PxxI_zG-4LSw-RM4F2FPLVCsP1prQDZ-G8X46liZmRHAJJ-8ixghPaTzT7HDLy1D4mHW2rzzGcKUINEJ-fWBcAB133uMeQK_wF6ENhBlFW5fIf8Kps0CjlFibgCN23aJNc1rE8lPU_BPCFcVMOsEEVgoKIGzAArTT5pjbHkAxLNM-d9fvy6UvmjMETpbyjpsK3XsQDQibBDP2xWHNY2mc8iurPA",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");
const clamp = (n: number) => Math.min(1, Math.max(0, n));

function Projects() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0); // 0 → 1 across the whole track
  const [shift, setShift] = useState(0); // px the track is translated

  // Matches `sticky top-24` (6rem)
  const STICKY_TOP = 96;

  const update = useCallback(() => {
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!runway || !sticky || !viewport || !track) return;

    const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);

    // Vertical scroll through the runway drives the horizontal pan (all screen sizes)
    const distance = Math.max(1, runway.offsetHeight - sticky.offsetHeight);
    const p = clamp((STICKY_TOP - runway.getBoundingClientRect().top) / distance);

    setShift(p * maxShift);
    setProgress(p);
    setActive(Math.round(p * (PROJECTS.length - 1)));
  }, []);

  useEffect(() => {
    let raf = 0;
    const onChange = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [update]);

  // Prev / next buttons: scroll the page to the position of that card
  const goToStep = (step: number) => {
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    if (!runway || !sticky) return;

    const target = Math.min(PROJECTS.length - 1, Math.max(0, step));
    const distance = Math.max(1, runway.offsetHeight - sticky.offsetHeight);
    const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
    const top = runwayTop - STICKY_TOP + (target / (PROJECTS.length - 1)) * distance;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section id="projects" className="ml-auto max-w-[95%] scroll-mt-24 py-8">
      {/* Scroll runway: scrolling down pans the cards horizontally */}
      <div ref={runwayRef} className="relative h-[160vh] md:h-[130vh] py-8">
        <div ref={stickyRef} className="sticky top-24 flex flex-col gap-6">
          {/* Horizontal track */}
          <div ref={viewportRef} className="overflow-hidden py-2">
            <div ref={trackRef} style={{ transform: `translate3d(-${shift}px, 0, 0)` }} className="flex items-start gap-6 pb-12 will-change-transform transition-transform duration-150 ease-out">
              {PROJECTS.map((p, i) => (
                <article
                  key={p.title}
                  className={`flex w-[85vw] shrink-0 flex-col justify-between gap-4 rounded-xl border bg-[#141414]/75 p-6 backdrop-blur-sm sm:w-[440px] lg:w-[520px] ${i === 1 ? "md:mt-12" : ""} ${i === active ? "border-white" : "border-[#2E2E32]"}`}>
                  <header className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className={`${sourceCode.className} text-xs leading-4 tracking-[0.75px] tabular-nums ${i === active ? "text-[#84CC16]" : "text-[#A1A1AA]"}`}>{pad(i + 1)}</span>
                      <span className={`${sourceCode.className} inline-flex items-center rounded-full border border-[#2E2E32] px-4 py-1 text-xs uppercase leading-4 tracking-[0.75px] text-white`}>{p.tag}</span>
                    </div>
                    <span className={`${sourceCode.className} text-xs leading-4 tracking-[0.75px] tabular-nums text-[#A1A1AA]`}>{p.meta}</span>
                  </header>

                  {/* Laptop frame */}
                  <div className="flex w-full flex-col items-center">
                    <div className="flex w-[94%] flex-col items-center gap-1.5 rounded-t-xl border border-[#2E2E32] bg-[#0C0C0C] p-2 pb-2.5">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#2E2E32]" />
                      <div className="relative aspect-video w-full overflow-hidden rounded-[4px] border border-[#2E2E32] bg-[#1A1A1A]">
                        <Image src={p.img} alt={p.alt} fill unoptimized sizes="(min-width: 1024px) 520px, 85vw" className="object-cover" />
                      </div>
                    </div>
                    <div className="flex h-2.5 w-full items-start justify-center rounded-b-xl border-x border-b border-[#2E2E32] bg-[#1A1A1A]">
                      <div className="h-1 w-12 rounded-b-[4px] bg-[#2E2E32]" />
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <h3 className={`${sixCaps.className} text-[32px] uppercase leading-9 tracking-[1px] text-white md:text-[84px] md:leading-[84px] md:tracking-[2px]`}>{p.title}</h3>
                      <p className="text-pretty text-[15px] leading-6 text-[#A1A1AA]">{p.desc}</p>
                    </div>
                    <Link href="#contact" aria-label={`Inspect ${p.title}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2E2E32] text-white transition-colors duration-150 ease-out hover:border-white">
                      <Icon name="outward" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Manifesto & CTA */}
      <div className="flex flex-col justify-between gap-8 pt-16 md:flex-row md:items-end sm:pr-20 pr-5">
        <h2 className={`${sixCaps.className} max-w-3xl text-balance text-[32px] uppercase leading-9 tracking-[1px] text-white md:text-[84px] md:leading-[84px] md:tracking-[2px]`}>
          Crafting websites where the elegance of design intersects with the science of clean code.
        </h2>
        <Link
          href="/projects"
          className={`${sourceCode.className} inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium leading-5 tracking-[0.5px] text-[#0C0C0C] transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}>
          See More Projects
          <Icon name="forward" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}

export default Projects;
