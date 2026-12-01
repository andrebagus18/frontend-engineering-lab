import { Link, NavLink } from "react-router";
import {
  ShoppingCart,
  CreditCard,
  Plug,
  FileText,
  Table,
  ShieldCheck,
  Upload,
  LayoutDashboard,
  Info,
  Package,
  LucideCodeXml,
  CodeXml,
  ExternalLink,
  Send,
} from "lucide-react";

const started = [
  {
    name: "Introduction",
    path: "/introduction",
    icon: Info,
  },
  {
    name: "Project Overview",
    path: "/project-overview",
    icon: Package,
  },
];
const features = [
  {
    name: "Shopping Cart",
    path: "/shopping-cart",
    icon: ShoppingCart,
  },
  {
    name: "Checkout Flow",
    path: "/checkout-flow",
    icon: CreditCard,
  },
  {
    name: "Api Integration",
    path: "/api-integration",
    icon: Plug,
  },
  {
    name: "Form Handling",
    path: "/form-handling",
    icon: FileText,
  },
  {
    name: "Data Table",
    path: "/data-table",
    icon: Table,
  },
  {
    name: "Authentication",
    path: "/authentication",
    icon: ShieldCheck,
  },
  {
    name: "File Upload",
    path: "/file-upload",
    icon: Upload,
  },
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
];

function Sidebar() {
  return (
    <aside className="w-64 border-r border-gray-300 shrink-0 px-4 py-6">
      <section>
        <h2 className="mb-2 px-3 text-sm font-bold uppercase tracking-wide">
          Getting Started
        </h2>
        <nav className="flex flex-col gap-1 ml-4">
          {started.map((start) => {
            const Icon = start.icon;
            return (
              <NavLink
                key={start.path}
                to={start.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-1 text-sm transition-colors ${isActive ? "bg-purple-100 text-purple-700 font-semibold" : "text-gray-700 hover:bg-gray-100"}`
                }
              >
                <Icon size={18} />
                <span>{start.name}</span>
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
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <NavLink
                key={feature.path}
                to={feature.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-1 text-sm transition-colors ${isActive ? "bg-purple-100 text-purple-700 font-semibold" : "text-gray-700 hover:bg-gray-100"}`
                }
              >
                <Icon size={18} />
                <span>{feature.name}</span>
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
