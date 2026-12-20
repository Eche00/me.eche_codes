import Link from "next/link";
import { Six_Caps } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });

function Hero() {
  return (
    <section className="mx-auto flex min-h-[82vh] max-w-[90%] flex-col md:justify-end justify-between py-8 ">
      <div className="flex flex-col items-center md:justify-baseline justify-center gap-4 py-16 md:mt-16 mt-24 text-center ">
        <h1 className={`${sixCaps.className} text-[120px] uppercase leading-[112px] tracking-[1px] text-white md:text-[280px] md:leading-[264px] md:tracking-[4px]`}>ECHE</h1>
        <p className="max-w-prose text-pretty text-lg leading-7 text-[#A1A1AA]">Hey! I&apos;m Eche, I just build amazing stuff fast & secure with a touch of magic.</p>
      </div>

      <div className="w-full flex items-center justify-between gap-4">
        <Link href="#projects" className="inline-flex items-center gap-2 text-[15px] leading-6 text-white transition-opacity duration-150 ease-out hover:opacity-70">
          Scroll to Explore
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 2.5v11" />
            <path d="M3.5 9 8 13.5 12.5 9" />
          </svg>
        </Link>
        <Link href="#projects" className="text-[15px] leading-6 text-[#A1A1AA] transition-colors duration-150 ease-out hover:text-white">
          Featured Projects
        </Link>
      </div>
    </section>
  );
}

export default Hero;
