# Practice 5: Benefits Guide Accordion

## Scenario
You're building an accordion component for a benefits guide. Each section can expand/collapse to show its content, and some sections have nested subsections.

## Your Task
Complete the `BenefitsAccordion` component to:

1. **Render sections** - Display each section title as a clickable header
2. **Toggle expand/collapse** - Clicking a section header toggles its content visibility
3. **Handle nested sections** - Render subsections within their parent sections
4. **Track open sections** - Allow multiple sections to be open simultaneously

## Data Structure
```typescript
type Section = {
  id: string;
  title: string;
  content: string;
  subsections?: {
    id: string;
    title: string;
    content: string;
  }[];
};
```

## Acceptance Criteria
- [ ] All section titles render as clickable headers
- [ ] Clicking a header toggles content visibility
- [ ] Expanded sections show their content
- [ ] Subsections render within their parent sections
- [ ] Subsections have their own expand/collapse behavior
- [ ] Visual indicator shows expanded/collapsed state (arrow, +/-, etc.)

## Time Estimate
~45 minutes
# brite-practice-5
