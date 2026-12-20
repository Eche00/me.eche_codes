import { Six_Caps, Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

function ArchiveCta() {
  return (
    <section id="contact" className="mx-auto max-w-[90%] scroll-mt-24 py-16">
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-[#D4D4D8] bg-white px-6 py-16 text-center">
        <span className={`${sourceCode.className} text-xs uppercase leading-4 tracking-[0.75px] text-[#52525B]`}>Showcasing a collection of past projects and creative works</span>

        <h2 className={`${sixCaps.className} text-[32px] uppercase leading-9 tracking-[1px] text-[#0C0C0C] md:text-[180px] md:leading-[164px] md:tracking-[4px]`}>The Archive</h2>

        <a
          href="mailto:hello@echecodes.dev"
          className={`${sourceCode.className} inline-flex items-center justify-center gap-2 rounded-full bg-[#0C0C0C] px-8 py-3 text-sm leading-5 tracking-[0.5px] text-white transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C0C0C]`}>
          Start a Project
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export default ArchiveCta;
