import { BenefitsAccordion } from "./components/BenefitsAccordion";
import { benefitsGuide } from "./data";

export const App = () => {
  return (
    <div className="app flex flex-col md:flex-row gap-6 md:gap-8 p-4 md:p-6 max-w-6xl mx-auto">
      <BenefitsAccordion sections={benefitsGuide} />
      <main className="flex-1 min-w-0">
        <h1 className="text-2xl font-bold mb-2">Benefits Guide</h1>
        <p className="text-gray-600 mb-6">Click on each section to learn more about your benefits.</p>
      </main>
    </div>
  );
};
