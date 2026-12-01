import { Link } from "react-router";
import {
  ShoppingCart,
  CreditCard,
  Plug,
  FileText,
  Table,
  ShieldCheck,
  Upload,
  LayoutDashboard,
} from "lucide-react";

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
    <aside className="w-64 border-r border-gray-300 p-4">
      <span className="mb-4 font-bold text-md">FEATURES (Interactive Lab)</span>
      <nav className="flex flex-col gap-1">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.path}
              to={feature.path}
              className="rounded-lg flex gap-4 p-3 py-1.5 text-sm font-semibold hover:bg-gray-400 hover:font-bold"
            >
              <Icon size={16} />
              <span>{feature.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
