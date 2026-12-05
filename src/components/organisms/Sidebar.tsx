import { NavLink } from "react-router";
import { CodeXml, ExternalLink, Send } from "lucide-react";
import { navigationItems } from "../atoms/Navigation";

function Sidebar() {
  const startedFilter = navigationItems.filter(
    (item) => item.section === "Getting Started",
  );
  const featuresFilter = navigationItems.filter(
    (item) => item.section === "Features",
  );

  return (
    <aside className="w-64 border-r border-gray-300 shrink-0 px-4 py-6">
      <section>
        <h2 className="mb-2 px-3 text-sm font-bold uppercase tracking-wide">
          Getting Started
        </h2>
        <nav className="flex flex-col gap-1 ml-4">
          {startedFilter.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-1 text-sm transition-colors ${isActive ? "bg-purple-100 text-purple-700 font-semibold" : "text-gray-700 hover:bg-gray-100"}`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </section>

      <div className="border-t border-gray-300 my-6"></div>

      <section>
        <h2 className="mb-2 px-3 text-sm font-bold tracking-wide">
          FEATURES (Interactive Lab)
        </h2>
        <nav className="flex flex-col gap-1 ml-4">
          {featuresFilter.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-1 text-sm transition-colors ${isActive ? "bg-purple-100 text-purple-700 font-semibold" : "text-gray-700 hover:bg-gray-100"}`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </section>

      <div className="border-t border-gray-300 my-6"></div>

      <section>
        <h2 className="mb-2 px-3 text-sm font-bold uppercase tracking-wide">
          Resources
        </h2>
        <div className="flex flex-col gap-1 ml-4">
          <div className="flex items-center gap-3 rounded-lg px-3 py-1 text-sm text-gray-700">
            <CodeXml size={18} />
            <span>Source Code</span>
            <ExternalLink size={14} className="ml-auto" />
          </div>
          <div className="flex items-center gap-3 rounded-lg px-3 py-1 text-sm text-gray-700">
            <Send size={18} />
            <span>Deployment (Live)</span>
            <ExternalLink size={14} className="ml-auto" />
          </div>
        </div>
      </section>
    </aside>
  );
}

export default Sidebar;
