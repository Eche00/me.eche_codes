import React from "react";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ArchiveCta from "./components/ArchiveCta";

function page() {
  return (
    <div className="w-full">
      <Hero />
      <Projects />
      <ArchiveCta />
    </div>
  );
}

export default page;
