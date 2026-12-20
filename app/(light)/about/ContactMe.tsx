import Image from "next/image";
import { Six_Caps, Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

const GLOW =
  "https://lh3.googleusercontent.com/aida/ALJJyrC37DjcRT0ArozCA8AClV0ytdgQFvKCKDSTcjz0HaoMX42ILTPKUeG2WE-wDAfzDhzvDasDSBZ-XyWmNgGn-hgE479MqlazQ9Q-6XRGYaLQmvUcPl9D5ASZUnsDNksv1Tb0VNh_uMsdH66v_lqY1k1JyA2q7YEkHocjTF1y5DpboVotVqh7R_MCUNNFdNPhLEtMfH6cW5HMvqIZaoh4vve8Nz_XD9XqWD4meLmRCkhBTp_eQRQGv-CnYZ909tE";

function ContactMe() {
  return (
    <section id="connect" className="mx-auto max-w-[90%] scroll-mt-24 py-16">
      <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-2xl border border-[#312E81] bg-[#0C0C0C] px-6 py-16 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#312E81] via-[#312E81]/55 to-[#0C0C0C]/90 z-10" />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#312E81]/25 via-[#0C0C0C]/55 to-[#0C0C0C]/90" />

        <span className={`${sourceCode.className} relative z-10 text-xs uppercase leading-4 tracking-[0.75px] text-[#A1A1AA]`}>Let&apos;s connect and bring your ideas to life!</span>

        <h2 className={`${sixCaps.className} relative z-10 text-[32px] uppercase leading-9 tracking-[1px] text-white md:text-[180px] md:leading-[164px] md:tracking-[4px]`}>Contact me</h2>

        <a
          href="mailto:hello@echecodes.dev"
          className={`${sourceCode.className} relative z-10 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-sm leading-5 tracking-[0.5px] text-[#0C0C0C] transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}>
          me@echecodes.dev
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export default ContactMe;
