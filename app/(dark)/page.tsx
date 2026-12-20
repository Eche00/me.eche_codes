import React from "react";
import Hero from "./home/Hero";
import Projects from "./home/Projects";
import Skills from "./home/Skills";
import Discover from "./home/Discover";
import ContactEche from "./home/ContactEche";
import Blank from "./home/Blank";

function page() {
  return (
    <Blank>
      <div className="w-full">
        <section className="relative z-20">
          <Hero />
          <Projects />
          <Skills />
          <Discover />
          <ContactEche />
        </section>
      </div>
    </Blank>
  );
}

export default page;
