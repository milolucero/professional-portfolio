"use client";

import React from "react";
import SectionHeading from "@/components/section-heading";
import { educationData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { useTheme } from "@/context/theme-context";

export default function Education() {
  const { ref } = useSectionInView("Experience");
  const { theme } = useTheme();

  return (
    <div>
      <h2>Education</h2>
      <p>University of Manitoba</p>
      <p>Computer Science</p>
      <p>2019 - 2023</p>
    </div>
  );
}
