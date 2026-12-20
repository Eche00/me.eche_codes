import React from "react";
import Hero from "./Hero";
import MeetEche from "./MeetEche";
import Experience from "./Experience";
import Services from "./Services";
import Education from "./Education";
import ContactMe from "./ContactMe";

function page() {
  return (
    <div className="w-full">
      <Hero />
      <MeetEche />
      <Experience />
      <Services />
      <Education />
      <ContactMe />
    </div>
  );
}

export default page;
