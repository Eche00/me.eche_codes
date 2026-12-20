import Image from "next/image";
import Link from "next/link";
import { Six_Caps, Source_Code_Pro } from "next/font/google";

// next/font loaders must be declared at module scope
const sixCaps = Six_Caps({ weight: "400", subsets: ["latin"] });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"] });

type Filter = "all" | "ui" | "fullstack";

const PROJECTS: { id: string; category: Exclude<Filter, "all">; tag: string; meta: string; title: string; alt: string; img: string }[] = [
  {
    id: "01",
    category: "fullstack",
    tag: "Fullstack",
    meta: "2026",
    title: "PayPulse",
    alt: "PayPulse merchant settlement dashboard",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC5lbMjxiArMpGBSPXB2x9qaZ1DJlSJd1reGaq11f7ckEd9RZjNhBLKusXvPxdPCHr_uTOuzQ485sCEwCVSqHVxbkBlNapMBKlWtTr6K0ShvL4dE5taWR--5-npAavu7ZIm-hf5FWMkf5ldOdc4F09ItwQ4zzf38rvVo85AOFdEG_S-e8RYugjRvpqoq3_djNeRqjbAFYwl-pliJRT6Gp0-Td5QrUTrcUyKo1QHlSmrZ6Pv5sGRFHodWCI",
  },
  {
    id: "02",
    category: "ui",
    tag: "UI's",
    meta: "2025",
    title: "Kora Studio",
    alt: "Kora Studio editorial portfolio website",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrASUefWqqB5fyzK4BeYucVjc1WxuY8jIpDOBLEqwXmt1SadIfhYwwppNUpdQMspW2RUzGlgJ2wFQFU9G1dvRETvRZibs9wW_Y4BNZOH1QHroCpDCRrhlSWx6jznSrIUslthiMJEjiTxAnFWC0eBmOA8Y5hG1mOxXjDbVQMKfHCdYoi3J9Bm63Mle-OLudrGFRGlOm-xzamCgMFy8Gpv_P_caOW-RkoCvpBwozfY2N8QUgUL1UIT",
  },
  {
    id: "03",
    category: "ui",
    tag: "UI's",
    meta: "2025",
    title: "NairaTrack",
    alt: "NairaTrack expense and FX tracker UI",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC9LyoUchMaM1EsZUZQDha8XnYpn9PZrY_PxxI_zG-4LSw-RM4F2FPLVCsP1prQDZ-G8X46liZmRHAJJ-8ixghPaTzT7HDLy1D4mHW2rzzGcKUINEJ-fWBcAB133uMeQK_wF6ENhBlFW5fIf8Kps0CjlFibgCN23aJNc1rE8lPU_BPCFcVMOsEEVgoKIGzAArTT5pjbHkAxLNM-d9fvy6UvmjMETpbyjpsK3XsQDQibBDP2xWHNY2mc8iurPA",
  },
  {
    id: "04",
    category: "fullstack",
    tag: "Fullstack",
    meta: "2024",
    title: "DevVault",
    alt: "DevVault CLI and web snippet manager",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrAJSQW3hSJthxAiqkg-Hrnwfb4fDnr0uoISHicdqEhRKq4XRMXS_OAWFyalLoHbPmOmctfYrnFUYcCsXQ8q8PNF1QNw5I1b6FEvIb_0s2P0ID_ZgTIseCxl7vnyKB7IxT49HMPOY3HfhclpkLIG7iIlV9mxrdoRyJDeT31iVsEsEuFcMC7AAVQbnkIyRbG9OZXYQvnH4f60UOf2m0lvcZQJYd6u2N1-cypwAYW6md5YCWpDOkqJVN-9Xg",
  },
];

// Pass the active tab from the hero as `filter` to show only that category
function Projects({ filter = "all" }: { filter?: Filter }) {
  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work-grid" className="mx-auto max-w-[90%] scroll-mt-24 border-b border-[#2E2E32] py-16">
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:pb-10">
        {visible.map((p, i) => (
          <article
            key={p.id}
            data-category={p.category}
            // Every right-hand card is pushed down to create the staggered layout
            className={`flex flex-col justify-between gap-4 rounded-xl border border-[#D4D4D8] bg-white p-6 ${i % 2 === 1 ? "md:mt-10" : ""}`}>
            <header className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className={`${sourceCode.className} inline-flex items-center rounded-full border border-[#D4D4D8] px-4 py-1 text-xs uppercase leading-4 tracking-[0.75px] text-[#0C0C0C]`}>{p.tag}</span>
              </div>
              <span className={`${sourceCode.className} text-xs leading-4 tracking-[0.75px] tabular-nums text-[#52525B]`}>{p.meta}</span>
            </header>

            {/* Laptop frame */}
            <div className="flex w-full flex-col items-center">
              <div className="flex w-[94%] flex-col items-center gap-1.5 rounded-t-xl border border-[#0C0C0C] bg-[#0C0C0C] p-2 pb-2.5">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#2E2E32]" />
                <div className="relative aspect-video w-full overflow-hidden rounded-[4px] border border-[#2E2E32] bg-[#1A1A1A]">
                  <Image src={p.img} alt={p.alt} fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
              </div>
              <div className="flex h-2.5 w-full items-start justify-center rounded-b-xl border-x border-b border-[#0C0C0C] bg-[#1A1A1A]">
                <div className="h-1 w-12 rounded-b-[4px] bg-[#2E2E32]" />
              </div>
            </div>

            <div className="flex items-end justify-between gap-4 pt-1">
              <div className="flex flex-col gap-1">
                <h2 className={`${sixCaps.className} text-[32px] uppercase leading-9 tracking-[1px] text-[#0C0C0C] md:text-[84px] md:leading-[84px] md:tracking-[2px]`}>{p.title}</h2>
              </div>
              <Link
                href="#contact"
                aria-label={`Inspect ${p.title}`}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4D4D8] text-[#0C0C0C] transition-colors duration-150 ease-out hover:border-[#0C0C0C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C0C0C]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
                  <path d="M7 17L17 7M8 7h9v9" />
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
