const flowItems = [
  {
    title: "DummyJSON API",
    description: "Provides product data.",
    type: "source",
  },
  {
    title: "productService.ts",
    description: "Fetches and returns product data.",
    type: "service",
  },
  {
    title: "ShoppingCartPage",
    description: "Manages products and cart state.",
    type: "state",
  },
  {
    title: "ProductCatalog",
    description: "Displays products and handles add-to-cart actions.",
    type: "component",
  },
  {
    title: "CartPanel",
    description: "Displays cart items, quantities, and subtotal.",
    type: "component",
  },
];

function DataFlow() {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Data Flow</h2>
        <p className="mt-2 text-sm text-gray-500">
          Understand how data moves through the shopping cart application.
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 p-5">
        {flowItems.map((item, index) => (
          <div key={item.title}>
            <div className="rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold">{item.title}</h3>
                <span className="rounded-full bg-purple-50 px-2 py-1 text-xs text-purple-700">
                  {item.type}
                </span>
              </div>

              <p className="mt-2 text-sm text-gray-500">{item.description}</p>
            </div>

            {index < flowItems.length - 1 && (
              <div className="flex justify-center py-3">
                <span className="text-gray-400">↓</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div>
        <h3 className="font-semibold">Main Data Responsibilities</h3>

        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-500">
          <li>
            <strong>Products:</strong> Stores the product catalog retrieved from
            the API.
          </li>
          <li>
            <strong>Cart Items:</strong> Stores selected products and their
            quantities.
          </li>
          <li>
            <strong>Subtotal:</strong> Derived from cart items and their prices.
          </li>
        </ul>
      </div>
    </section>
  );
}

export default DataFlow;
