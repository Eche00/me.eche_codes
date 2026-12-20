import Image from "next/image";
import { Six_Caps, Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

const SERVICES = [
  { title: "Frontend Development", desc: "I craft responsive, dynamic web applications using React, Next.js, TypeScript, and Tailwind CSS for seamless user experiences." },
  { title: "Full-Stack Web Apps", desc: "From REST APIs to database architecture with Node.js and PostgreSQL, I build reliable end-to-end products ready to scale." },
  { title: "Framer & Interactive UI", desc: "I translate Figma designs into interactive marketing sites with smooth, intentional motion and crisp typography." },
  { title: "Performance & SEO", desc: "I audit Core Web Vitals, accessibility, and semantic markup so every launch loads fast and ranks cleanly." },
];

const GLOW =
  "https://lh3.googleusercontent.com/aida/ALJJyrC37DjcRT0ArozCA8AClV0ytdgQFvKCKDSTcjz0HaoMX42ILTPKUeG2WE-wDAfzDhzvDasDSBZ-XyWmNgGn-hgE479MqlazQ9Q-6XRGYaLQmvUcPl9D5ASZUnsDNksv1Tb0VNh_uMsdH66v_lqY1k1JyA2q7YEkHocjTF1y5DpboVotVqh7R_MCUNNFdNPhLEtMfH6cW5HMvqIZaoh4vve8Nz_XD9XqWD4meLmRCkhBTp_eQRQGv-CnYZ909tE";

function Services() {
  return (
    <section id="services" className="mx-auto max-w-[90%] scroll-mt-24 py-16">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-2 lg:col-span-4">
          <span className={`${sourceCode.className} text-xs uppercase leading-4 tracking-[0.75px] text-[#A1A1AA]`}>What I do</span>
          <h2 className={`${sixCaps.className} text-[32px] uppercase leading-9 tracking-[1px] text-black md:text-[84px] md:leading-[84px] md:tracking-[2px]`}>My services</h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:col-span-8">
          {SERVICES.map((s) => (
            <article key={s.title} className="relative flex h-full flex-col gap-2 overflow-hidden rounded-xl border border-[#312E81] bg-[#0C0C0C] p-6">
              <div className="absolute inset-0 bg-gradient-to-b from-[#312E81] via-[#312E81]/55 to-[#0C0C0C]/90 z-10" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#312E81]/25 via-[#0C0C0C]/65 to-[#0C0C0C]/90" />
              <h3 className="relative z-10 text-lg font-medium leading-[26px] text-white">{s.title}</h3>
              <p className="relative z-10 text-pretty text-[15px] leading-6 text-[#A1A1AA]">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
