import { Link } from "react-router";

const features = [
  {
    name: "Shopping Cart",
    path: "/shopping-cart",
  },
  {
    name: "Checkout Flow",
    path: "/checkout-flow",
  },
  {
    name: "Api Integration",
    path: "/api-integration",
  },
  {
    name: "Form Handling",
    path: "/form-handling",
  },
  {
    name: "Data Table",
    path: "/data-table",
  },
  {
    name: "Authentication",
    path: "/authentication",
  },
  {
    name: "File Upload",
    path: "/file-upload",
  },
  {
    name: "Dashboard",
    path: "/dashboard",
  },
];

function Sidebar() {
  return (
    <aside className="w-64 border-r border-gray-300 p-4">
      <span className="mb-4 font-bold text-md">FEATURES (Interactive Lab)</span>
      <nav className="flex flex-col gap-1">
        {features.map((feature) => (
          <Link
            key={feature.path}
            to={feature.path}
            className="rounded-lg p-3 py-1.5 text-sm hover:bg-gray-400"
          >
            {feature.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
