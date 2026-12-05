import NavHeader from "../molecules/NavHeader";
import { NavLink } from "react-router";

function IntroductionPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="p-6 overflow-y-scroll h-150 scrollbar-none scroll-smooth scroll-pt-4">
        {/* Page Header */}
        <NavHeader />

        {/* About the Project */}
        <section
          id="about-project"
          className="rounded-xl border border-gray-200 p-4"
        >
          <h2 className="text-xl font-semibold text-gray-900">
            What is Frontend Engineering Lab?
          </h2>
          <div className="mt-2 space-y-2 text-gray-600">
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

        {/* Learning Objectives */}
        <section id="learning-objectives" className="mt-6">
          <h2 className="text-xl font-semibold text-gray-900">
            What You Will Learn?
          </h2>
          <p className="mt-2 text-gray-600">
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
                className="rounded-xl border border-gray-200 p-5"
              >
                <h3 className="font-semibold text-gray-900">{item.title}</h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Features */}
        <section id="interactive-features" className="mt-12">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Explore Interactive Features
            </h2>

            <p className="mt-3 text-gray-600">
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
                className="group rounded-xl border border-gray-200 p-5 transition-colors hover:border-purple-300 hover:bg-purple-50/50"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-purple-700">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {feature.description}
                </p>

                <span className="mt-4 inline-block text-sm font-medium text-purple-600">
                  Explore feature →
                </span>
              </NavLink>
            ))}
          </div>
        </section>

        {/* Getting Started */}
        <section id="getting-started" className="mt-12 mb-10">
          <h2 className="text-xl font-semibold text-gray-900">
            Getting Started
          </h2>
          <p className="mt-3 text-gray-600">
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
              <div key={item.step} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-sm font-semibold text-purple-700">
                  {item.step}
                </span>

                <div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>

                  <p className="mt-1 text-sm leading-6 text-gray-600">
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
