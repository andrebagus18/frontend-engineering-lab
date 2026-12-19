import NavHeader from "../molecules/NavHeader";
import { NavLink } from "react-router";

function IntroductionPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="p-6 overflow-y-scroll h-150 scrollbar-none scroll-smooth scroll-pt-4">
        <NavHeader />
        <section
          id="about-project"
          className="rounded-xl border border-blue-500/30 p-4"
        >
          <h2 className="text-xl font-semibold text-slate-200">
            What is Frontend Engineering Lab?
          </h2>
          <div className="mt-2 space-y-2 text-slate-500">
            <p>
              Frontend Engineering Lab is a hands-on learning project designed
              to explore frontend engineering concepts through practical
              examples, interactive features, and structured documentation.
            </p>
            <p>
              Rather than simply reading about concepts, you can interact with
              each feature, explore its implementation, and understand how
              different parts of a frontend application work together.
            </p>
          </div>
        </section>
        <section id="learning-objectives" className="mt-6">
          <h2 className="text-xl font-semibold text-slate-200">
            What You Will Learn?
          </h2>
          <p className="mt-2 text-slate-500">
            Explore essential frontend engineering concepts through hands-on
            practice.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                title: "Component Architecture",
                description: "Reusable components and component organization.",
              },
              {
                title: "State Management",
                description: "Managing state and handling user interactions.",
              },
              {
                title: "Data Handling",
                description: "Working with arrays, objects, and dynamic data.",
              },
              {
                title: "API Integration",
                description: "Fetching data and handling API responses.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-blue-500/30 p-5"
              >
                <h3 className="font-semibold text-slate-200">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section id="interactive-features" className="mt-12">
          <div>
            <h2 className="text-xl font-semibold text-slate-200">
              Explore Interactive Features
            </h2>
            <p className="mt-3 text-slate-500">
              Put your frontend knowledge into practice with these interactive
              demonstrations.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                title: "Shopping Cart",
                description: "Product selection, quantity and cart management.",
                path: "/shopping-cart",
              },
              {
                title: "Checkout Flow",
                description: "Customer information and payment process.",
                path: "/checkout-flow",
              },
              {
                title: "API Integration",
                description: "HTTP requests and API response handling.",
                path: "/api-integration",
              },
              {
                title: "Form Handling",
                description: "Controlled inputs and form validation.",
                path: "/form-handling",
              },
              {
                title: "Data Table",
                description: "Search, sorting, filtering and pagination.",
                path: "/data-table",
              },
              {
                title: "Authentication",
                description: "Login state and protected routes.",
                path: "/authentication",
              },
              {
                title: "File Upload",
                description: "File selection, validation and preview.",
                path: "/file-upload",
              },
              {
                title: "Dashboard",
                description: "Dynamic statistics and data visualization.",
                path: "/dashboard",
              },
            ].map((feature) => (
              <NavLink
                key={feature.path}
                to={feature.path}
                className="group rounded-xl border border-blue-500/30 p-5 transition-colors hover:border-blue-500 hover:bg-blue-500/10"
              >
                <h3 className="font-semibold text-slate-200 group-hover:text-blue-500">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 group-hover:text-white">
                  {feature.description}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-blue-500">
                  Explore feature →
                </span>
              </NavLink>
            ))}
          </div>
        </section>
        <section id="getting-started" className="mt-6 mb-10">
          <h2 className="text-xl font-semibold text-slate-200">
            Getting Started
          </h2>
          <p className="mt-3 text-slate-500">
            Ready to explore? Follow these simple steps to get started with
            Frontend Engineering Lab.
          </p>
          <div className="mt-6 space-y-5">
            {[
              {
                step: "01",
                title: "Choose a Feature",
                description:
                  "Select one of the interactive features from the left sidebar or feature cards.",
              },
              {
                step: "02",
                title: "Explore the Demo",
                description:
                  "Interact with the demo and experiment with different inputs and actions.",
              },
              {
                step: "03",
                title: "Read the Documentation",
                description:
                  "Understand the implementation, data flow, and key concepts behind each feature.",
              },
              {
                step: "04",
                title: "Learn by Experimenting",
                description:
                  "Modify values, test different scenarios, and observe how the application responds.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-center">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-700/20 text-sm font-semibold text-blue-500 border-blue-500/30 border">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-200">{item.title}</h3>
                  <p className="text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default IntroductionPage;
