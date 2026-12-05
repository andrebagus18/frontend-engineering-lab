type RightSidebarProps = {
  sections: {
    id: string;
    title: string;
  }[];
  concepts: string[];
};

function RightSidebar({ sections, concepts }: RightSidebarProps) {
  return (
    <aside className="hidden w-60 shrink-0 border-l border-gray-200 px-5 py-8 xl:block">
      {/* On This Page */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900">On This Page</h3>
        <nav className="mt-4 space-y-3">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="block text-sm text-gray-500 transition-colors hover:text-purple-600"
            >
              {section.title}
            </a>
          ))}
        </nav>
      </div>

      {/* Key Concepts */}
      <div className="mt-10">
        <h3 className="text-sm font-semibold text-gray-900">Key Concepts</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {concepts.map((concept) => (
            <span
              key={concept}
              className="rounded-md bg-gray-100 px-2.5 py-1 text-xs text-gray-600"
            >
              {concept}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default RightSidebar;
