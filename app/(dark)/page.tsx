import React from "react";
import Hero from "./home/Hero";
import Projects from "./home/Projects";
import Skills from "./home/Skills";
import Discover from "./home/Discover";
import ContactEche from "./home/ContactEche";

function page() {
  return (
    <div className="w-full">
      <div className="fixed inset-0 bg-gradient-to-b from-[#312E81] via-[#312E81]/55 to-[#0C0C0C]/90 z-10" />
      <section className="relative z-20">
        <Hero />
        <Projects />
        <Skills />
        <Discover />
        <ContactEche />
      </section>
    </div>
  );
}

export default page;
