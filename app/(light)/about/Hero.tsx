import Link from "next/link";
import { Six_Caps } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });

function Hero() {
  return (
    <section className="mx-auto flex min-h-[82vh] max-w-[90%] flex-col md:justify-end justify-between py-8 ">
      <div className="flex flex-col items-center md:justify-baseline justify-center gap-4 py-16 md:mt-16 mt-24 text-center ">
        <h1 className={`${sixCaps.className} text-[120px] uppercase leading-[112px] tracking-[1px] text-black md:text-[280px] md:leading-[264px] md:tracking-[4px]`}>WHO IS ECHE ?</h1>
        <p className="max-w-prose text-pretty text-lg leading-7 text-[#A1A1AA]">
          {" "}
          I&apos;m a developer, a lifelong learner, and an obsessive builder of clean web systems. When I&apos;m not shipping features or refining UI details, I&apos;m creating fast, accessible digital experiences.
        </p>
      </div>

      <div className="w-full flex items-center justify-between gap-4">
        <Link href="#projects" className="inline-flex items-center gap-2 text-[15px] leading-6 text-black transition-opacity duration-150 ease-out hover:opacity-70">
          Scroll to Explore
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 2.5v11" />
            <path d="M3.5 9 8 13.5 12.5 9" />
          </svg>
        </Link>
        <Link href="#meet_eche" className="text-[15px] leading-6 text-[#A1A1AA] transition-colors duration-150 ease-out hover:text-black">
          Meet Eche
        </Link>
      </div>
    </section>
  );
}

export default Hero;
