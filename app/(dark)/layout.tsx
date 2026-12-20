"use client";

import FooterDark from "@/components/FooterDark";
import HeaderDark from "@/components/HeaderDark";
import React, { Suspense } from "react";
import { usePathname } from "next/navigation";

function DarkFooter() {
  const pathname = usePathname();
  if (pathname === "/archives") return null;

  return (
    <div>
      <FooterDark />
    </div>
  );
}

export default function DarkLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-black">
      <Suspense fallback={null}>
        <HeaderDark />
      </Suspense>
      <div className="relative z-10 min-h-screen pt-20">{children}</div>
      <Suspense fallback={null}>
        <DarkFooter />
      </Suspense>
    </section>
  );
}
