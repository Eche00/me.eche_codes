import Image from "next/image";
import { Six_Caps, Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

function MeetEche() {
  return (
    <section id="meet-eche" className="relative flex min-h-[85vh] w-full scroll-mt-24 items-end overflow-hidden border-b border-[#D4D4D8] bg-[#0C0C0C]">
      {/* Full-bleed portrait */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <Image src="/meet_eche.png" alt="" fill priority unoptimized sizes="100vw" className="object-cover object-bottom" />
      </div>

      {/* Blurred, violet-faded bottom half */}
      <div
        aria-hidden="true"
        style={{ WebkitMaskImage: "linear-gradient(to top, black 45%, transparent 100%)", maskImage: "linear-gradient(to top, black 45%, transparent 100%)" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0C0C0C] via-[#312E81]/85 to-transparent backdrop-blur-md"
      />

      <div className="relative z-10 mx-auto w-full max-w-[90%] pb-8 pt-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#84CC16]" />
            <span className={`${sourceCode.className} text-xs uppercase leading-4 tracking-widest text-white`}>Meet Eche</span>
          </div>
          <h2 className={`${sixCaps.className} text-balance text-[32px] uppercase leading-9 tracking-[1px] text-white md:text-[84px] md:leading-[84px] md:tracking-[2px]`}>Innovating through impactful engineering.</h2>
          <p className="max-w-3xl text-pretty text-lg leading-7 text-[#A1A1AA]">
            Over the past four years, I&apos;ve worked with startups, product studios, and independent founders to turn complex ideas into fast, maintainable web software—combining clean frontend architecture with thoughtful design systems.
          </p>
        </div>
      </div>
    </section>
  );
}

export default MeetEche;
