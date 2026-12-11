import { CircleCheck } from "lucide-react";

type RightSidebarProps = {
  sections: {
    id: string;
    title: string;
  }[];
  concepts: string[];
  tabActive: string;
  setTabActive: (tab: string) => void;
};

function RightSidebar({
  sections,
  concepts,
  tabActive,
  setTabActive,
}: RightSidebarProps) {
  return (
    <aside className="hidden w-60 shrink-0 border-l border-gray-200 px-3 py-8 xl:block">
      {/* On This Page */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900">On This Page</h3>
        <nav className="mt-2 space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setTabActive(section.id)}
              className="block text-sm text-gray-900 transition-colors hover:text-blue-600 cursor-pointer"
            >
              {section.title}
            </button>
          ))}
        </nav>
      </div>

      {/* Key Concepts */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-gray-900">Key Concepts</h3>
        <div className="mt-2 flex flex-col gap-2">
          {concepts.map((concept) => (
            <span
              key={concept}
              className="text-sm flex items-center gap-2 text-gray-900"
            >
              <CircleCheck size={14} className="text-green-500" /> {concept}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default RightSidebar;
