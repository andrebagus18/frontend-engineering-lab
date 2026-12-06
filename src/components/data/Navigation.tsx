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
} from "lucide-react";

export const navigationItems = [
  {
    section: "Getting Started",
    name: "Introduction",
    path: "/introduction",
    desc: "Welcome to Frontend Engineering Lab. Explore practical frontend engineering concepts through interactive demonstrations and documentation.",
    icon: Info,
    sections: [
      { id: "about-project", title: "About the Project" },
      { id: "learning-objectives", title: "Learning Objectives" },
      { id: "interactive-features", title: "Interactive Features" },
      { id: "getting-started", title: "Getting Started" },
    ],
    concepts: [
      "React",
      "TypeScript",
      "Components",
      "Routing",
      "State Management",
    ],
  },
  {
    section: "Getting Started",
    name: "Project Overview",
    path: "/project-overview",
    desc: `Frontend Engineering Lab is designed to provide hands-on experience with essential frontend engineering concepts.
    The project focuses on building practical interactive features
    while understanding component architecture, state management, data
    handling, and application workflows.`,
    icon: Package,
    sections: [
      { id: "project-scope", title: "Project Scope" },
      { id: "application-architecture", title: "Architecture" },
      { id: "project-structure", title: "Project Structure" },
      { id: "development-approach", title: "Development" },
    ],
    concepts: ["Architecture", "Atomic Design", "Feature Based", "Routing"],
  },
  {
    section: "Features",
    name: "Shopping Cart",
    path: "/shopping-cart",
    desc: "Build a cart with product listing, quantity management, and price calculation.",
    icon: ShoppingCart,
    sections: [
      { id: "overview", title: "Overview" },
      { id: "how-works", title: "How It Works" },
      { id: "code-example", title: "Code Example" },
      { id: "data-flow", title: "Data Flow" },
      { id: "edge-cases", title: "Edge Cases" },
    ],
    concepts: [
      "State management (useState)",
      "Quantity & stock validation",
      "Price calculation (reduce)",
      "Component composition",
      "Typescript type",
    ],
    stacks: ["React", "Typescript", "Tailwind CSS"],
  },
  {
    section: "Features",
    name: "Checkout Flow",
    path: "/checkout-flow",
    icon: CreditCard,
  },
  {
    section: "Features",
    name: "Api Integration",
    path: "/api-integration",
    icon: Plug,
  },
  {
    section: "Features",
    name: "Form Handling",
    path: "/form-handling",
    icon: FileText,
  },
  {
    section: "Features",
    name: "Data Table",
    path: "/data-table",
    icon: Table,
  },
  {
    section: "Features",
    name: "Authentication",
    path: "/authentication",
    icon: ShieldCheck,
  },
  {
    section: "Features",
    name: "File Upload",
    path: "/file-upload",
    icon: Upload,
  },
  {
    section: "Features",
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
];
