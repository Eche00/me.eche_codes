"use client";

import FooterLight from "@/components/FooterLight";
import HeaderLight from "@/components/HeaderLight";
import React from "react";

export default function LightLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-white">
      <HeaderLight />
      <div className=" min-h-screen pt-20 relative z-10">{children}</div>
      <div className="z-20">
        <FooterLight />
      </div>
    </section>
  );
}
