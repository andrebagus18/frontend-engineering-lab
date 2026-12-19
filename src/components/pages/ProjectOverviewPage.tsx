import NavHeader from "../molecules/NavHeader";

function ProjectOverviewPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="p-6 overflow-y-scroll h-150 scrollbar-none scroll-smooth scroll-pt-4">
        <NavHeader />
        <section id="project-scope" className="mb-6">
          <h2 className="text-xl font-semibold text-slate-200">
            Project Scope
          </h2>
          <p className="mt-2 text-slate-500">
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
                className="rounded-lg border border-blue-500/30 p-4"
              >
                <span className="font-medium text-slate-200">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Application Architecture */}
        <section id="application-architecture" className="mb-6">
          <h2 className="text-xl font-semibold text-slate-200">
            Application Architecture
          </h2>
          <p className="mt-2 text-slate-500">
            The application uses a shared layout and feature-based organization.
            Shared components handle the global interface, while each feature
            manages its own implementation.
          </p>
          <div className="mt-5 rounded-xl border border-gray-200 p-5">
            <div className="space-y-3 text-sm">
              <div className="rounded-lg bg-blue-900/30 p-3 font-medium text-blue-500">
                Application Root
              </div>
              <div className="pl-5 text-slate-500">↓</div>
              <div className="rounded-lg bg-blue-900/30 p-3 font-medium text-blue-500">
                Shared Layout
              </div>
              <div className="pl-5 text-gray-500">↓</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-blue-500/30 p-3 text-blue-500 bg-blue-900/10">
                  **Shared Components**
                  <p className="mt-1 text-xs text-slate-500">
                    Header, Sidebars, Layout
                  </p>
                </div>
                <div className="rounded-lg border border-blue-500/30 p-3 text-blue-500 bg-blue-900/10">
                  **Feature Modules**
                  <p className="mt-1 text-xs text-slate-500">
                    Shopping Cart, Dashboard, etc.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Structure */}
        <section id="project-structure" className="mb-6">
          <h2 className="text-xl font-semibold text-slate-200">
            Project Structure
          </h2>
          <p className="mt-2 text-slate-500">
            The source code is organized into directories based on component
            responsibility and application features.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-blue-950/10 border border-blue-500/30 p-5 text-sm text-slate-200">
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
          <h2 className="text-xl font-semibold text-slate-200">
            Development Approach
          </h2>
          <div className="mt-2 space-y-2 text-slate-500">
            <p>
              <strong className="text-slate-200">Atomic Design: </strong>{" "}
              Organize shared UI components based on their responsibilities.
            </p>
            <p>
              <strong className="text-slate-200">
                Feature-Based Architecture:
              </strong>{" "}
              Keep feature-specific components and logic inside their respective
              feature directories.
            </p>
            <p>
              <strong className="text-slate-200">
                Incremental Development:
              </strong>{" "}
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
