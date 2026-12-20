import Image from "next/image";
import { Six_Caps, Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

// Replace with your portrait: a file in /public (e.g. "/eche.jpg") or a remote URL
const PORTRAIT = "/eche.jpg";

function Discover() {
  return (
    <section id="about" className=" scroll-mt-24 border-y border-[#2E2E32] py-16">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 mx-auto max-w-[90%]">
        <div className="flex flex-col gap-2 lg:col-span-6">
          <span className={`${sourceCode.className} text-xs uppercase leading-4 tracking-[0.75px] text-[#A1A1AA]`}>Discover the story behind the creator</span>
          <h2 className={`${sixCaps.className} text-balance text-[32px] uppercase leading-9 tracking-[1px] text-white md:text-[84px] md:leading-[84px] md:tracking-[2px]`}>Who is Eche?</h2>
        </div>

        <div className="flex items-center gap-6 lg:col-span-6">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#2E2E32]">
            <Image src={PORTRAIT} alt="Portrait of Eche" fill unoptimized sizes="80px" className="object-cover object-[50%_60%]" />
          </div>
          <p className="max-w-prose text-pretty text-[15px] leading-6 text-[#A1A1AA]">
            I&apos;m a software engineer who cares just as much about visual clarity as system reliability. Over the last four years, I&apos;ve partnered with startups and creative teams to ship fast web apps, custom storefronts, and maintainable
            component libraries.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Discover;
