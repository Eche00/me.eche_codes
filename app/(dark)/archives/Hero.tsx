"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Six_Caps } from "next/font/google";
import { motion, useAnimationControls, type Variants } from "framer-motion";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });

// Laptop screens shown in the overlay (frames only, no card text)
const LAPTOPS = [
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC5lbMjxiArMpGBSPXB2x9qaZ1DJlSJd1reGaq11f7ckEd9RZjNhBLKusXvPxdPCHr_uTOuzQ485sCEwCVSqHVxbkBlNapMBKlWtTr6K0ShvL4dE5taWR--5-npAavu7ZIm-hf5FWMkf5ldOdc4F09ItwQ4zzf38rvVo85AOFdEG_S-e8RYugjRvpqoq3_djNeRqjbAFYwl-pliJRT6Gp0-Td5QrUTrcUyKo1QHlSmrZ6Pv5sGRFHodWCI",
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrASUefWqqB5fyzK4BeYucVjc1WxuY8jIpDOBLEqwXmt1SadIfhYwwppNUpdQMspW2RUzGlgJ2wFQFU9G1dvRETvRZibs9wW_Y4BNZOH1QHroCpDCRrhlSWx6jznSrIUslthiMJEjiTxAnFWC0eBmOA8Y5hG1mOxXjDbVQMKfHCdYoi3J9Bm63Mle-OLudrGFRGlOm-xzamCgMFy8Gpv_P_caOW-RkoCvpBwozfY2N8QUgUL1UIT",
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC9LyoUchMaM1EsZUZQDha8XnYpn9PZrY_PxxI_zG-4LSw-RM4F2FPLVCsP1prQDZ-G8X46liZmRHAJJ-8ixghPaTzT7HDLy1D4mHW2rzzGcKUINEJ-fWBcAB133uMeQK_wF6ENhBlFW5fIf8Kps0CjlFibgCN23aJNc1rE8lPU_BPCFcVMOsEEVgoKIGzAArTT5pjbHkAxLNM-d9fvy6UvmjMETpbyjpsK3XsQDQibBDP2xWHNY2mc8iurPA",
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrAJSQW3hSJthxAiqkg-Hrnwfb4fDnr0uoISHicdqEhRKq4XRMXS_OAWFyalLoHbPmOmctfYrnFUYcCsXQ8q8PNF1QNw5I1b6FEvIb_0s2P0ID_ZgTIseCxl7vnyKB7IxT49HMPOY3HfhclpkLIG7iIlV9mxrdoRyJDeT31iVsEsEuFcMC7AAVQbnkIyRbG9OZXYQvnH4f60UOf2m0lvcZQJYd6u2N1-cypwAYW6md5YCWpDOkqJVN-9Xg",
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrAJSQW3hSJthxAiqkg-Hrnwfb4fDnr0uoISHicdqEhRKq4XRMXS_OAWFyalLoHbPmOmctfYrnFUYcCsXQ8q8PNF1QNw5I1b6FEvIb_0s2P0ID_ZgTIseCxl7vnyKB7IxT49HMPOY3HfhclpkLIG7iIlV9mxrdoRyJDeT31iVsEsEuFcMC7AAVQbnkIyRbG9OZXYQvnH4f60UOf2m0lvcZQJYd6u2N1-cypwAYW6md5YCWpDOkqJVN-9Xg",
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrAJSQW3hSJthxAiqkg-Hrnwfb4fDnr0uoISHicdqEhRKq4XRMXS_OAWFyalLoHbPmOmctfYrnFUYcCsXQ8q8PNF1QNw5I1b6FEvIb_0s2P0ID_ZgTIseCxl7vnyKB7IxT49HMPOY3HfhclpkLIG7iIlV9mxrdoRyJDeT31iVsEsEuFcMC7AAVQbnkIyRbG9OZXYQvnH4f60UOf2m0lvcZQJYd6u2N1-cypwAYW6md5YCWpDOkqJVN-9Xg",
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrAJSQW3hSJthxAiqkg-Hrnwfb4fDnr0uoISHicdqEhRKq4XRMXS_OAWFyalLoHbPmOmctfYrnFUYcCsXQ8q8PNF1QNw5I1b6FEvIb_0s2P0ID_ZgTIseCxl7vnyKB7IxT49HMPOY3HfhclpkLIG7iIlV9mxrdoRyJDeT31iVsEsEuFcMC7AAVQbnkIyRbG9OZXYQvnH4f60UOf2m0lvcZQJYd6u2N1-cypwAYW6md5YCWpDOkqJVN-9Xg",
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrAJSQW3hSJthxAiqkg-Hrnwfb4fDnr0uoISHicdqEhRKq4XRMXS_OAWFyalLoHbPmOmctfYrnFUYcCsXQ8q8PNF1QNw5I1b6FEvIb_0s2P0ID_ZgTIseCxl7vnyKB7IxT49HMPOY3HfhclpkLIG7iIlV9mxrdoRyJDeT31iVsEsEuFcMC7AAVQbnkIyRbG9OZXYQvnH4f60UOf2m0lvcZQJYd6u2N1-cypwAYW6md5YCWpDOkqJVN-9Xg",
  },
  {
    img: "https://lh3.googleusercontent.com/aida/ALJJyrAJSQW3hSJthxAiqkg-Hrnwfb4fDnr0uoISHicdqEhRKq4XRMXS_OAWFyalLoHbPmOmctfYrnFUYcCsXQ8q8PNF1QNw5I1b6FEvIb_0s2P0ID_ZgTIseCxl7vnyKB7IxT49HMPOY3HfhclpkLIG7iIlV9mxrdoRyJDeT31iVsEsEuFcMC7AAVQbnkIyRbG9OZXYQvnH4f60UOf2m0lvcZQJYd6u2N1-cypwAYW6md5YCWpDOkqJVN-9Xg",
  },
];

// Vertical position of each laptop, repeating: top, bottom, center, top, bottom, center...
const POSITIONS = ["items-start", "items-end", "items-center"];

// One loop set holds 6 laptops (two full top/bottom/center cycles). The images repeat across the slots.
const PER_SET = 6;
const COPIES = 3; // identical sets laid end to end so the loop never shows a gap
const SPEED = 3; // px the laptops move per px of page scroll (this page only scrolls a little, so keep it high)

const EASE = [0.16, 1, 0.3, 1] as const;

// The text content zooms in on load, then its children play their own animations one after another.
const page: Variants = { hidden: { scale: 0.9, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.9, ease: EASE, when: "beforeChildren", staggerChildren: 0.12 } } };

const title: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };

const letter: Variants = { hidden: { y: 120, opacity: 0, rotateX: -50 }, show: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 0.9, ease: EASE } } };

const blurIn: Variants = { hidden: { opacity: 0, y: 20, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } } };

const row: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };

const fade: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

// The whole laptop set glides in from the right
const laptopsIn: Variants = { hidden: { x: "40vw", opacity: 0 }, show: { x: 0, opacity: 1, transition: { duration: 1.4, ease: EASE, delay: 0.2 } } };

function ArchiveHero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const wheelExtra = useRef(0); // used only when the page is too short to scroll
  const [shift, setShift] = useState(0); // px the track is moved to the left
  const controls = useAnimationControls();

  // Runs on every visit to this page: snap everything back to hidden, then play the full sequence again.
  // The same controls drive the text and the laptops' entrance.
  useEffect(() => {
    controls.set("hidden");
    controls.start("show");
  }, [controls]);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const setWidth = track.scrollWidth / COPIES;
    if (!setWidth) return;

    const scrolled = Math.max(window.scrollY, document.documentElement.scrollTop, document.body.scrollTop);
    const travelled = scrolled * SPEED + wheelExtra.current;
    // Wrapping by one set's width makes the loop endless in both directions
    setShift(((travelled % setWidth) + setWidth) % setWidth);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onChange = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    // Fallback: if the page is too short to scroll, the mouse wheel moves the laptops instead
    const onWheel = (e: WheelEvent) => {
      if (document.documentElement.scrollHeight > window.innerHeight + 1) return;
      wheelExtra.current += e.deltaY * SPEED;
      onChange();
    };

    update();
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onChange);
    };
  }, [update]);

  // Built once so scrolling only updates the transform, not the laptops themselves
  const laptops = useMemo(
    () =>
      Array.from({ length: COPIES }).flatMap((_, c) =>
        Array.from({ length: PER_SET }).map((__, i) => (
          <div key={`${c}-${i}`} className={`flex h-full shrink-0 pr-8 ${POSITIONS[i % POSITIONS.length]}`}>
            <div className="flex w-[60vw] flex-col items-center sm:w-[320px] lg:w-[420px]">
              <div className="flex w-[94%] flex-col items-center gap-1.5 rounded-t-xl border border-[#2E2E32] bg-[#0C0C0C] p-2 pb-2.5">
                <span className="h-1 w-1 rounded-full bg-[#2E2E32]" />
                <div className="relative aspect-video w-full overflow-hidden rounded-[4px] border border-[#2E2E32] bg-[#1A1A1A]">
                  <Image src={LAPTOPS[i % LAPTOPS.length].img} alt="" fill unoptimized loading="eager" sizes="(min-width: 1024px) 420px, (min-width: 640px) 320px, 60vw" className="object-cover" />
                </div>
              </div>
              <div className="flex h-2.5 w-full items-start justify-center rounded-b-xl border-x border-b border-[#2E2E32] bg-[#1A1A1A]">
                <div className="h-1 w-12 rounded-b-[4px] bg-[#2E2E32]" />
              </div>
            </div>
          </div>
        )),
      ),
    [],
  );

  return (
    <div className=" overflow-hidden fixed inset-0">
      {/* Overlay: laptops travelling right to left across the hero, looping with scroll */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {/* Entrance: the whole set glides in from the right. It's a separate element from the track,
            so it never fights with the scroll-driven transform below and scrolling works during the entrance. */}
        <motion.div className="h-full w-full" variants={laptopsIn} initial="hidden" animate={controls}>
          <div ref={trackRef} style={{ transform: `translate3d(-${shift}px, 0, 0)` }} className="flex h-full w-max py-24 will-change-transform">
            {laptops}
          </div>
        </motion.div>
      </div>

      <section className="mx-auto max-w-[90%]">
        <motion.div variants={page} initial="hidden" animate={controls} style={{ transformOrigin: "top center" }} className="flex min-h-[82vh] flex-col justify-between py-8 md:justify-end">
          <div className="mt-42 flex flex-col items-center justify-center gap-4 py-16 text-center md:mt-16 md:justify-baseline">
            <motion.h1
              variants={title}
              aria-label="ARCHIVES"
              style={{ perspective: 800 }}
              className={`${sixCaps.className} whitespace-nowrap text-[120px] uppercase leading-[112px] tracking-[1px] text-white md:text-[280px] md:leading-[264px] md:tracking-[4px]`}>
              {"ARCHIVES".split("").map((char, i) => (
                <motion.span key={i} variants={letter} aria-hidden="true" className="inline-block">
                  {char}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p variants={blurIn} className="max-w-prose text-pretty text-lg leading-7 text-[#A1A1AA]">
              A look back at the other projects, experiments, and client work I&apos;ve built along the way.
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
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 2 }}>
                  <path d="M8 2.5v11" />
                  <path d="M3.5 9 8 13.5 12.5 9" />
                </motion.svg>
              </Link>
            </motion.div>

            <motion.div variants={fade}>
              <Link href="#projects" className="text-[15px] leading-6 text-[#A1A1AA] transition-colors duration-150 ease-out hover:text-white">
                All Projects
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

export default ArchiveHero;
