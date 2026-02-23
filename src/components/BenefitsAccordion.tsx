import { useState } from "react";
import { Section } from "../data";

type BenefitsAccordionProps = {
  sections: Section[];
};

export const BenefitsAccordion = ({ sections }: BenefitsAccordionProps) => {
  // TODO: Create state to track which sections are expanded
  // Hint: Consider using a Set or object to track multiple open sections

  // TODO: Create a function to toggle a section's expanded state

  return (
    <div className="benefits-accordion">
      {/* TODO: Map over sections and render each one
          - Clickable header with section title
          - Expand/collapse indicator (arrow, +/-, chevron, etc.)
          - Content area that shows/hides based on expanded state
          - If section has subsections, render them inside the content area
          - Subsections should also be expandable/collapsible
      */}
    </div>
  );
};
