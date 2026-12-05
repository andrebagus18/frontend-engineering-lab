import NavHeader from "../molecules/NavHeader";

function ProjectOverviewPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="p-6 overflow-y-scroll h-150 scrollbar-none scroll-smooth scroll-pt-4">
        {/* Page Header */}
        <NavHeader />

        {/* Project Scope */}
        <section id="project-scope" className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Project Scope</h2>
          <p className="mt-2 text-gray-600">
            The application consists of eight independent interactive features:
          </p>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              "Shopping Cart",
              "Checkout Flow",
              "API Integration",
              "Form Handling",
              "Data Table",
              "Authentication",
              "File Upload",
              "Dashboard",
            ].map((feature) => (
              <div
                key={feature}
                className="rounded-lg border border-gray-200 p-4"
              >
                <span className="font-medium text-gray-800">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Application Architecture */}
        <section id="application-architecture" className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Application Architecture
          </h2>
          <p className="mt-2 text-gray-600">
            The application uses a shared layout and feature-based organization.
            Shared components handle the global interface, while each feature
            manages its own implementation.
          </p>
          <div className="mt-5 rounded-xl border border-gray-200 p-5">
            <div className="space-y-3 text-sm">
              <div className="rounded-lg bg-purple-50 p-3 font-medium text-purple-700">
                Application Root
              </div>
              <div className="pl-5 text-gray-500">↓</div>
              <div className="rounded-lg bg-gray-100 p-3 font-medium text-gray-800">
                Shared Layout
              </div>
              <div className="pl-5 text-gray-500">↓</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-gray-200 p-3">
                  **Shared Components**
                  <p className="mt-1 text-xs text-gray-500">
                    Header, Sidebars, Layout
                  </p>
                </div>
                <div className="rounded-lg border border-gray-200 p-3">
                  **Feature Modules**
                  <p className="mt-1 text-xs text-gray-500">
                    Shopping Cart, Dashboard, etc.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Structure */}
        <section id="project-structure" className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Project Structure
          </h2>
          <p className="mt-2 text-gray-600">
            The source code is organized into directories based on component
            responsibility and application features.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-gray-950 p-5 text-sm text-gray-100">
            {`src/
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
├── features/
│   ├── shopping-cart/
│   ├── checkout-flow/
│   ├── api-integration/
│   └── ...
├── pages/
├── App.tsx
└── main.tsx`}
          </pre>
        </section>

        {/* Development Approach */}
        <section id="development-approach" className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900">
            Development Approach
          </h2>
          <div className="mt-2 space-y-2 text-gray-600">
            <p>
              <strong>Atomic Design:</strong> Organize shared UI components
              based on their responsibilities.
            </p>

            <p>
              <strong>Feature-Based Architecture:</strong>
              Keep feature-specific components and logic inside their respective
              feature directories.
            </p>

            <p>
              <strong>Incremental Development:</strong>
              Complete one feature at a time, from UI implementation to
              interactive behavior and documentation.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ProjectOverviewPage;
