import Overview from "./Overview";
import HowItWorks from "./HowItWorks";
import DataFlow from "./DataFLow";
import EdgeCases from "./EdgeCases";
import CodeExample from "./CodeExample";
import type { DocumentationData } from "./types/documentation.types";

type DocumentationProps = {
  tabActive: string;
  setTabActive: (tab: string) => void;
  sections: {
    id: string;
    title: string;
    icon: React.ElementType;
  }[];
  sectionCode: {
    title: string;
    description: string;
    code: string;
    language?: string;
  }[];
  data: DocumentationData;
};

function Documentation({
  tabActive,
  setTabActive,
  sections,
  sectionCode,
  data,
}: DocumentationProps) {
  return (
    <section
      id="documentation"
      className="mt-4 rounded-lg border border-blue-500"
    >
      <div className="flex gap-3 border-b border-gray-800">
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
      <div className="px-4 py-2 h-120 overflow-y-scroll scrollbar-none">
        {tabActive === "overview" && <Overview data={data.overview} />}
        {tabActive === "how-works" && <HowItWorks data={data.howitworks} />}
        {tabActive === "code-example" && (
          <CodeExample sectionCode={sectionCode} />
        )}
        {tabActive === "data-flow" && <DataFlow data={data.dataflow} />}
        {tabActive === "edge-cases" && <EdgeCases data={data.edgecases} />}
      </div>
    </section>
  );
}

export default Documentation;
