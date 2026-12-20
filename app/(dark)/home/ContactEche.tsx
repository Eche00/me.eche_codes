import { Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

const CONTACTS = [
  { title: "hello@echecodes.dev", label: "Email", href: "mailto:hello@echecodes.dev" },
  { title: "@eche_codes", label: "X (Twitter) / GitHub", href: "https://x.com/eche_codes" },
  { title: "Eche Codes", label: "LinkedIn", href: "https://linkedin.com/in/eche-codes" },
];

function ContactEche() {
  return (
    <section id="contact" className="mx-auto max-w-[90%] scroll-mt-24 py-16">
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {CONTACTS.map((c) => {
          const external = c.href.startsWith("http");
          return (
            <a
              key={c.href}
              href={c.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex h-full items-center justify-between gap-4 rounded-xl border border-[#2E2E32] bg-[#141414]/75 p-6 backdrop-blur-sm transition-colors duration-150 ease-out hover:bg-[#1A1A1A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="break-words text-lg font-medium leading-[26px] text-white">{c.title}</h3>
                <p className={`${sourceCode.className} text-xs leading-4 tracking-[0.75px] text-[#A1A1AA]`}>{c.label}</p>
              </div>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px] shrink-0 text-white">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default ContactEche;
