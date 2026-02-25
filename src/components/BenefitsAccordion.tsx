import { useState } from "react";
import { Section } from "../data";

type BenefitsAccordionProps = {
  sections: Section[];
};

export const BenefitsAccordion = ({ sections }: BenefitsAccordionProps) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [expandedSubsections, setExpandedSubsections] = useState<Set<string>>(new Set());

  const toggleSection = (section: Section) => {
    const isExpanded = expandedSections.has(section.id);
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (isExpanded) {
        next.delete(section.id);
      } else {
        next.add(section.id);
      }
      return next;
    });
    if (isExpanded && section.subsections?.length) {
      setExpandedSubsections((prev) => {
        const subsectionIds = new Set(section.subsections!.map((s) => s.id));
        const next = new Set(prev);
        subsectionIds.forEach((id) => next.delete(id));
        return next;
      });
    }
  };

  const toggleSubsection = (subsectionId: string) => {
    setExpandedSubsections(prev => {
      const newSet = new Set(prev);
      if (prev.has(subsectionId)) {
        newSet.delete(subsectionId);
      } else {
        newSet.add(subsectionId);
      }
      return newSet;
    });
  };

  return (
    <aside className="benefits-accordion-container">
    <div className="benefits-accordion">
      {sections.map(section => (
        <div key={section.id} className="benefits-section">
          <button onClick={() => toggleSection(section)} className="benefits-section-title">
            {section.title}
            {expandedSections.has(section.id) ? "-" : "+"}
          </button>
          {expandedSections.has(section.id) && <div>{section.content}</div>}
          {expandedSections.has(section.id) && section.subsections?.map((subsection) => (
            <div key={subsection.id} className="benefits-subsection">
              <button onClick={() => toggleSubsection(subsection.id)} className="benefits-subsection-title">
                {subsection.title}
                {expandedSubsections.has(subsection.id) ? "-" : "+"}
              </button>
              {expandedSubsections.has(subsection.id) && <div>{subsection.content}</div>}
            </div>
          ))}
        </div>
      ))}
    </div>
      </aside>
  );
};
