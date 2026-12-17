import { navigationItems } from "../data/Navigation";
import { ChevronRight } from "lucide-react";
import { useLocation } from "react-router";

function NavHeader() {
  const { pathname } = useLocation();
  const activeTab = navigationItems.find((item) => item.path === pathname);

  return (
    <header className="mb-6">
      <span className="flex items-center text-md font-semibold tracking-wider text-gray-400">
        {activeTab?.section} <ChevronRight size={18} className="mx-2" />{" "}
        <span className="text-purple-600">{activeTab?.name}</span>
      </span>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-gray-900">
        {activeTab?.name}
      </h1>
      <p className="mt-2 max-w-3xl text-base text-gray-600">
        {activeTab?.desc}
      </p>
      {activeTab?.stacks && (
        <div className="flex gap-2 mt-2">
          {activeTab?.stacks.map((stack) => (
            <span
              key={stack}
              className="font-semibold text-sm rounded-xl bg-blue-100 px-2.5 py-1 text-blue-600"
            >
              {stack}
            </span>
          ))}
        </div>
      )}
    </header>
  );
}

export default NavHeader;
