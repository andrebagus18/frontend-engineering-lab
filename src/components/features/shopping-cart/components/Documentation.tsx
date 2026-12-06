import Overview from "../../../features/shopping-cart/documentation/Overview";
import HowItWorks from "../../../features/shopping-cart/documentation/HowItWorks";
import DataFlow from "../../../features/shopping-cart/documentation/DataFlow";
import EdgeCases from "../../../features/shopping-cart/documentation/EdgeCases";
import CodeExample from "../../../features/shopping-cart/documentation/CodeExample";
import {
  BookOpenText,
  ListChevronsUpDown,
  CodeXml,
  Workflow,
  GraphRing,
} from "lucide-react";
import { useState } from "react";
const tabs = [
  { id: "overview", label: "Overview", icon: BookOpenText },
  { id: "how-works", label: "How it Works", icon: ListChevronsUpDown },
  { id: "code-example", label: "Code Example", icon: CodeXml },
  { id: "data-flow", label: "Data Flow", icon: Workflow },
  { id: "edge-cases", label: "Edge Cases", icon: GraphRing },
];

function Documentation() {
  const [tabActive, setTabActive] = useState("overview");

  return (
    <section
      id="documentation"
      className="mt-4 rounded-lg border border-gray-200"
    >
      <div className="flex gap-3 border-b border-gray-300">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tabActive === tab.id;
          return (
            <button
              type="button"
              onClick={() => setTabActive(tab.id)}
              key={tab.id}
              className={`flex items-center font-semibold text-sm gap-2 px-4 py-2 cursor-pointer ${isActive ? "border-b-2 border-blue-600 text-blue-700" : "border-transparent text-gray-500 hover:text-blue-600"}`}
            >
              <Icon size={16} /> {tab.label}
            </button>
          );
        })}
      </div>
      <div className="px-4 py-2 h-40">
        {tabActive === "overview" && <Overview />}
        {tabActive === "how-works" && <HowItWorks />}
        {tabActive === "code-example" && <CodeExample />}
        {tabActive === "data-flow" && <DataFlow />}
        {tabActive === "edge-cases" && <EdgeCases />}
      </div>
    </section>
  );
}

export default Documentation;
