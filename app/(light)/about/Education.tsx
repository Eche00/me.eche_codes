import { Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

const CREDENTIALS = [
  {
    heading: "Education",
    items: [
      { title: "B.Sc. Computer Science", by: "University of Lagos", when: "2019 - 2023" },
      { title: "Full-Stack Web Engineering", by: "AltSchool Africa", when: "2022 - 2023" },
    ],
  },
  {
    heading: "Certifications",
    items: [
      { title: "Meta Front-End Developer", by: "Coursera", when: "2024" },
      { title: "TypeScript & Modern React", by: "Frontend Masters", when: "2023" },
    ],
  },
];

function Education() {
  return (
    <section className="mx-auto max-w-[90%]  py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {CREDENTIALS.map((group) => (
          <div key={group.heading} className="flex flex-col gap-6">
            <span className={`${sourceCode.className} text-xs uppercase leading-4 tracking-[0.75px] text-[#A1A1AA]`}>{group.heading}</span>
            <div className="flex flex-col">
              {group.items.map((item, i) => (
                <div key={item.title} className={`flex items-baseline justify-between gap-4 border-b border-[#2E2E32] py-4 ${i === 0 ? "border-t" : ""}`}>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-medium leading-[26px] text-black">{item.title}</h3>
                    <p className="text-[15px] leading-6 text-[#A1A1AA]">{item.by}</p>
                  </div>
                  <span className={`${sourceCode.className} text-xs leading-4 tracking-[0.75px] tabular-nums text-[#A1A1AA]`}>{item.when}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
