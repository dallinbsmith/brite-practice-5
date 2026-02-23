import { useState } from "react";
import { Section } from "../data";

type BenefitsAccordionProps = {
  sections: Section[];
};

export const BenefitsAccordion = ({ sections }: BenefitsAccordionProps) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
 

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (prev.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  return (
    <aside className="benefits-accordion-container">
    <div className="benefits-accordion">
      {sections.map(section => (
        <div key={section.id} className="benefits-section">
          <button onClick={() => toggleSection(section.id)} className="benefits-section-title">
            {section.title}
            {expandedSections.has(section.id) ? "-" : "+"}
          </button>
          {expandedSections.has(section.id) && <div>{section.content}</div>}
          {section.subsections && section.subsections.map(subsection => (
            <div key={subsection.id} className="benefits-subsection">
              <button onClick={() => toggleSection(subsection.id)} className="benefits-subsection-title">
                {subsection.title}
                {expandedSections.has(subsection.id) ? "-" : "+"}
              </button>
              {expandedSections.has(subsection.id) && <div>{subsection.content}</div>}
            </div>
          ))}
        </div>
      ))}
    </div>
      </aside>
  );
};
