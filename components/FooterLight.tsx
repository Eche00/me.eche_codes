import Link from "next/link";
import { Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

function FooterLight() {
  return (
    <footer className="sticky bottom-0 left-0 w-full z-50">
      <div className="mx-auto flex w-full max-w-[90%] flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <Link
          href="#top"
          className={`${sourceCode.className} inline-flex items-center gap-1 text-xs uppercase leading-4 tracking-[0.75px] text-black transition-opacity duration-150 ease-out hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
          Back Top
        </Link>

        <p className={`${sourceCode.className} text-xs leading-4 tracking-[0.75px] tabular-nums text-[#A1A1AA]`}>2026 © Eche_codes</p>

        <a
          href="mailto:hello@echecodes.dev"
          className={`${sourceCode.className} text-xs uppercase leading-4 tracking-[0.75px] text-black underline underline-offset-4 transition-opacity duration-150 ease-out hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black`}>
          Contact Me
        </a>
      </div>
    </footer>
  );
}

export default FooterLight;
