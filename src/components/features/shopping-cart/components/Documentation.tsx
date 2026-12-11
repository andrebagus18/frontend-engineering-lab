import Overview from "../../../features/shopping-cart/documentation/Overview";
import HowItWorks from "../../../features/shopping-cart/documentation/HowItWorks";
import DataFlow from "../../../features/shopping-cart/documentation/DataFlow";
import EdgeCases from "../../../features/shopping-cart/documentation/EdgeCases";
import CodeExample from "../../../features/shopping-cart/documentation/CodeExample";

// const tabs = [
//   { id: "overview", label: "Overview",  },
//   { id: "how-works", label: "How it Works" },
//   { id: "code-example", label: "Code Example" },
//   { id: "data-flow", label: "Data Flow" },
//   { id: "edge-cases", label: "Edge Cases" },
// ];
type DocumentationProps = {
  tabActive: string;
  setTabActive: (tab: string) => void;
  sections: {
    id: string;
    title: string;
    icon: React.ElementType;
  }[];
};

function Documentation({
  tabActive,
  setTabActive,
  sections,
}: DocumentationProps) {
  return (
    <section
      id="documentation"
      className="mt-4 rounded-lg border border-gray-200"
    >
      <div className="flex gap-3 border-b border-gray-300">
        {sections.map((item) => {
          const Icon = item.icon;
          const isActive = tabActive === item.id;
          return (
            <button
              type="button"
              onClick={() => setTabActive(item.id)}
              key={item.id}
              className={`flex items-center font-semibold text-sm gap-2 px-4 py-2 cursor-pointer ${isActive ? "border-b-2 border-blue-600 text-blue-700" : "border-transparent text-gray-500 hover:text-blue-600"}`}
            >
              <Icon size={16} /> {item.title}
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
