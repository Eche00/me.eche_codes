import { Six_Caps, Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

const STACK = ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Framer"];

const ROLES = [{ title: "Software Engineer" }, { title: "Web Developer" }, { title: "LMS,CRM,SAAS Builder" }, { title: "Front-End Developer" }, { title: "Full-Stack Developer" }];

const pad = (n: number) => String(n).padStart(2, "0");

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[90%] scroll-mt-24 py-16">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <span className={`${sourceCode.className} text-xs uppercase leading-4 tracking-[0.75px] text-[#A1A1AA]`}>My Skills</span>
          <p className="text-pretty text-[15px] leading-6 text-[#A1A1AA]">Focused on modern frontend architecture, reliable backend APIs, and crisp design implementation.</p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {STACK.map((s) => (
              <li key={s} className={`${sourceCode.className} inline-flex items-center rounded-full border border-[#2E2E32] bg-[#141414]/75 px-4 py-1 text-xs leading-4 tracking-[0.75px] text-white backdrop-blur-sm`}>
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col lg:col-span-8">
          {ROLES.map((r, i) => (
            <div key={r.title} className={`flex flex-col justify-between gap-2 border-b border-[#2E2E32] py-6 sm:flex-row sm:items-baseline ${i === 0 ? "border-t" : ""}`}>
              <div className="flex items-baseline gap-4">
                <span className={`${sourceCode.className} text-xs leading-4 tracking-[0.75px] tabular-nums ${i === 0 ? "text-[#84CC16]" : "text-[#A1A1AA]"}`}>{pad(i + 1)}</span>
                <h3 className={`${sixCaps.className} text-[32px] uppercase leading-9 tracking-[1px] text-white md:text-[84px] md:leading-[84px] md:tracking-[2px]`}>{r.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
