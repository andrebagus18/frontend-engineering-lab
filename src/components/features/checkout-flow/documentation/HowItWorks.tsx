const steps = [
  {
    number: "01",
    title: "Fetch Products",
    description:
      "Retrieve product data from the DummyJSON API when the page loads.",
  },
  {
    number: "02",
    title: "Display Product Catalog",
    description:
      "Render the retrieved products using reusable ProductCard components.",
  },
  {
    number: "03",
    title: "Add to Cart",
    description:
      "Add a selected product to the cart. If the product already exists, increase its quantity.",
  },
  {
    number: "04",
    title: "Manage Quantity",
    description:
      "Allow users to increase or decrease the quantity of each cart item.",
  },
  {
    number: "05",
    title: "Remove Items",
    description:
      "Remove individual products from the cart when they are no longer needed.",
  },
  {
    number: "06",
    title: "Calculate Total",
    description:
      "Calculate the subtotal based on product prices and their quantities.",
  },
];

function HowItWorks() {
  return (
    <section id="how-works" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">How It Works</h2>
        <p className="mt-2 text-sm text-gray-500">
          Explore the step-by-step process of how the shopping cart works.
        </p>
      </div>
      <div className="space-y-5">
        {steps.map((step) => (
          <div key={step.number} className="flex gap-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-sm font-semibold text-purple-700">
              {step.number}
            </div>
            <div>
              <h3 className="font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
