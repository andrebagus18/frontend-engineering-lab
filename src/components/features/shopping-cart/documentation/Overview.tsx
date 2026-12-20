function Overview() {
  return (
    <section id="overview" className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900">Overview</h3>
        <p className="mt-2 leading-relaxed text-gray-600">
          Shopping Cart is a feature that allows users to collect and manage
          selected products before proceeding to checkout. Users can add
          products to their cart, adjust item quantities, remove products, and
          review their total payment. The cart data is stored in sessionStorage
          to maintain cart information during the current browser tab session.
        </p>
      </div>
      <div>
        <h3 className="mb-3 text-lg font-bold text-gray-900">Key Concepts</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
            <h4 className="font-semibold text-indigo-800">
              State Management (useState)
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              Manage cart items and their quantities.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
            <h4 className="font-semibold text-emerald-800">
              Array Methods (find, map, filter){" "}
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              Find products, update quantities, and remove cart items.
            </p>
          </div>
          <div className="rounded-xl border border-violet-100 bg-violet-50 p-4">
            <h4 className="font-semibold text-violet-800">
              Derived State (reduce){" "}
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              Calculate total items and total payment dynamically.
            </p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
            <h4 className="font-semibold text-amber-800">Session Storage</h4>
            <p className="mt-1 text-sm text-gray-600">
              Persist cart data during the current browser tab session.
            </p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-sky-50 p-4">
            <h4 className="font-semibold text-sky-800">
              Component Composition
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              Separate cart functionality into reusable components.
            </p>
          </div>
          <div className="rounded-xl border border-rose-100 bg-rose-50 p-4">
            <h4 className="font-semibold text-rose-800">TypeScript Types</h4>
            <p className="mt-1 text-sm text-gray-600">
              Define product and cart item structures.
            </p>
          </div>
          <div className="rounded-xl border border-rose-100 bg-rose-50 p-4">
            <h4 className="font-semibold text-rose-800">
              Conditional Rendering
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              Display different UI states depending on whether the cart is
              empty.
            </p>
          </div>
          <div className="rounded-xl border border-rose-100 bg-rose-50 p-4">
            <h4 className="font-semibold text-rose-800">
              Programmatic Navigation
            </h4>
            <p className="mt-1 text-sm text-gray-600">
              Navigate users to Checkout Flow when the cart contains products.
            </p>
          </div>
        </div>
      </div>
      <div>
        <h3 className="mb-3 text-lg font-bold text-gray-900">Main Features</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>✓ Add products to the shopping cart.</li>
          <li>
            ✓ Automatically increase quantity when an existing product is added
            again.
          </li>
          <li>✓ Increase and decrease product quantities.</li>
          <li>✓ Remove individual products from the cart.</li>
          <li>✓ Display the total number of items.</li>
          <li>✓ Calculate subtotal and total payment dynamically.</li>
          <li>✓ Persist cart data using sessionStorage.</li>
          <li>✓ Prevent checkout navigation when the cart is empty.</li>
        </ul>
      </div>
    </section>
  );
}

export default Overview;
