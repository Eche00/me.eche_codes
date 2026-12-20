"use client";

import FooterDark from "@/components/FooterDark";
import HeaderDark from "@/components/HeaderDark";
import React from "react";
import { usePathname } from "next/navigation";

export default function DarkLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const no_design = pathname === "/archives";

  return (
    <section className="bg-black">
      <HeaderDark />
      <div className="relative z-10 min-h-screen pt-20">{children}</div>
      {!no_design && (
        <div className="relative z-20">
          <FooterDark />
        </div>
      )}
    </section>
  );
}
