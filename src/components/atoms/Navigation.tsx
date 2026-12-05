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
  },
  {
    section: "Getting Started",
    name: "Project Overview",
    path: "/project-overview",
    icon: Package,
  },
  {
    section: "Features",
    name: "Shopping Cart",
    path: "/shopping-cart",
    icon: ShoppingCart,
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
