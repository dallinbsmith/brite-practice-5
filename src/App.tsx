import { BenefitsAccordion } from "./components/BenefitsAccordion";
import { benefitsGuide } from "./data";

export const App = () => {
  return (
    <div className="app">
      <h1>Benefits Guide</h1>
      <p>Click on each section to learn more about your benefits.</p>
      <BenefitsAccordion sections={benefitsGuide} />
    </div>
  );
};
