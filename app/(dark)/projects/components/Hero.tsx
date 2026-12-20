"use client";

import Link from "next/link";
import { useState } from "react";
import { Six_Caps, Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

type Filter = "all" | "ui" | "fullstack";

// Pass onFilterChange to drive the project grid from these tabs
function Hero({ onFilterChange }: { onFilterChange?: (filter: Filter) => void }) {
  const [filter, setFilter] = useState<Filter>("all");

  const select = (next: Filter) => {
    setFilter(next);
    onFilterChange?.(next);
  };

  return (
    <section className="mx-auto flex min-h-[82vh] max-w-[90%] flex-col md:justify-end justify-between py-8 ">
      <div className="flex flex-col items-center md:justify-baseline justify-center gap-4 py-16 md:mt-16 mt-24 text-center ">
        <h1 className={`${sixCaps.className} text-[120px] uppercase leading-[112px] tracking-[1px] text-white md:text-[280px] md:leading-[264px] md:tracking-[4px]`}>PROJECTS</h1>
        <p className="max-w-prose text-pretty text-lg leading-7 text-[#A1A1AA]">Explore projects that highlight my skills in crafting digital interfaces and fullstack systems.</p>
      </div>

      <div className="flex w-full justify-between gap-4 pt-6 flex-row sm:items-center">
        <Link href="#work-grid" className="inline-flex items-center gap-2 text-[15px] leading-6 text-white transition-opacity duration-150 ease-out hover:opacity-70">
          Scroll to Explore
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 2.5v11" />
            <path d="M3.5 9 8 13.5 12.5 9" />
          </svg>
        </Link>

        {/* Category filter bar: All | UI's | Fullstack */}
        <div role="tablist" aria-label="Filter projects by type" className="flex items-center gap-2">
          <button
            type="button"
            role="tab"
            className={`${sourceCode.className} rounded-full border px-4 py-1 text-xs leading-4 tracking-[0.75px] transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white border-transparent text-[#A1A1AA] hover:text-white`}>
            ARCHIVE
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
