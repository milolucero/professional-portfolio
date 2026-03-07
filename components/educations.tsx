"use client";

import React from "react";
import SectionHeading from "./section-heading";

import { educationData } from "@/lib/data";
import Education from "@/components/education";
import { useSectionInView } from "@/lib/hooks";

export default function Educations() {
  const { ref } = useSectionInView("Education");

  return (
    <section ref={ref} id="education" className="scroll-mt-28 mb-28 sm:mb-40">
      <SectionHeading>Education</SectionHeading>
      <div>
        {educationData.map((education, index) => (
          <Education {...education} key={index} />
        ))}
      </div>
    </section>
  );
}
