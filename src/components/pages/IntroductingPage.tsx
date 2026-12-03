function IntroductionPage() {
  return (
    <div className="mx-auto max-w-5xl">
      {/* Page Header */}
      <header className="mb-10">
        <span className="text-sm font-semibold uppercase tracking-wider text-purple-600">
          Getting Started
        </span>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
          Introduction
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600">
          Welcome to Frontend Engineering Lab. Explore practical frontend
          engineering concepts through interactive demonstrations and
          documentation.
        </p>
      </header>

      {/* About the Project */}
      <section className="rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900">
          What is Frontend Engineering Lab?
        </h2>

        <div className="mt-4 space-y-4 leading-7 text-gray-600">
          <p>
            Frontend Engineering Lab is a hands-on learning project designed to
            explore frontend engineering concepts through practical examples,
            interactive features, and structured documentation.
          </p>

          <p>
            Rather than simply reading about concepts, you can interact with
            each feature, explore its implementation, and understand how
            different parts of a frontend application work together.
          </p>
        </div>
      </section>

      {/* Learning Objectives */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">
          What You Will Learn
        </h2>

        <p className="mt-3 text-gray-600">
          Explore essential frontend engineering concepts through hands-on
          practice.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
    </div>
  );
}

export default IntroductionPage;
