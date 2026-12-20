import { Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

const EXPERIENCE = [
  { period: "2024 - Present", role: "Senior Frontend Engineer", company: "PayPulse" },
  { period: "2023 - Present", role: "Full-Stack Web Developer", company: "Kora Studio" },
  { period: "2022 - 2024", role: "UI & TypeScript Engineer", company: "NairaTrack" },
  { period: "2021 - 2022", role: "Frontend Developer", company: "Independent / Upwork" },
];

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[90%] scroll-mt-24 py-16">
      <div className="flex items-baseline justify-between gap-4 border-b border-[#2E2E32]/50 pb-6">
        <span className={`${sourceCode.className} text-xs uppercase leading-4 tracking-[0.75px] text-[#A1A1AA]`}>Experience</span>
        <span className={`${sourceCode.className} text-xs uppercase leading-4 tracking-[0.75px] tabular-nums text-[#A1A1AA]`}>2021 — Present</span>
      </div>

      <div className="flex flex-col">
        {EXPERIENCE.map((e) => (
          <div key={`${e.company}-${e.period}`} className="grid w-full grid-cols-1 items-center gap-4 border-b-[1px] border-[#2E2E32]/50 py-6 md:grid-cols-12">
            <span className={`${sourceCode.className} text-sm uppercase leading-5 tracking-[0.5px] tabular-nums text-[#A1A1AA] md:col-span-4`}>{e.period}</span>
            <h3 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-black md:col-span-5">{e.role}</h3>
            <span className="text-[15px] leading-6 text-[#A1A1AA] md:col-span-3 md:text-right">{e.company}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
